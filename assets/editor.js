(()=>{var Ml="170";var Wf=0,fh=1,Xf=2;var Tu=1,bl=2,ci=3,zi=0,en=1,ze=2,Li=0,Cs=1,Eo=2,dh=3,ph=4,qf=5,Qi=100,Yf=101,Zf=102,$f=103,jf=104,Jf=200,Kf=201,Qf=202,td=203,nc=204,ic=205,ed=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,cd=213,ld=214,sc=0,rc=1,oc=2,Ds=3,ac=4,cc=5,lc=6,hc=7,Sl=0,hd=1,ud=2,Di=0,fd=1,dd=2,pd=3,wl=4,md=5,gd=6,xd=7;var Au=300,zs=301,Us=302,uc=303,fc=304,Xo=306,di=1e3,li=1001,dc=1002,En=1003,vd=1004;var Wr=1005;var Jn=1006,wa=1007;var hi=1008;var pi=1009,Ru=1010,Cu=1011,_r=1012,El=1013,ns=1014,Kn=1015,as=1016,Tl=1017,Al=1018,Ns=1020,Pu=35902,Iu=1021,Lu=1022,Vn=1023,Du=1024,zu=1025,Ps=1026,Fs=1027,Rl=1028,Cl=1029,Uu=1030,Pl=1031;var Il=1033,_o=33776,Mo=33777,bo=33778,So=33779,pc=35840,mc=35841,gc=35842,xc=35843,vc=36196,yc=37492,_c=37496,Mc=37808,bc=37809,Sc=37810,wc=37811,Ec=37812,Tc=37813,Ac=37814,Rc=37815,Cc=37816,Pc=37817,Ic=37818,Lc=37819,Dc=37820,zc=37821,wo=36492,Uc=36494,Nc=36495,Nu=36283,Fc=36284,kc=36285,Oc=36286;var To=2300,Bc=2301,Ea=2302,mh=2400,gh=2401,xh=2402;var yd=3200,Ll=3201;var Dl=0,_d=1,Ii="",ye="srgb",qs="srgb-linear",qo="linear",ve="srgb";var fs=7680;var vh=519,Md=512,bd=513,Sd=514,Fu=515,wd=516,Ed=517,Td=518,Ad=519,yh=35044,ku=35048;var _h="300 es",ui=2e3,Ao=2001,Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ta=Math.PI/180,Hc=180/Math.PI;function Cr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[s&255]+Qe[s>>8&255]+Qe[s>>16&255]+Qe[s>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function gn(s,t,e){return Math.max(t,Math.min(e,s))}function Rd(s,t){return(s%t+t)%t}function Aa(s,t,e){return(1-e)*s+e*t}function lr(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function mn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ne=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ee=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],m=n[5],d=n[8],x=i[0],g=i[3],f=i[6],v=i[1],y=i[4],_=i[7],A=i[2],M=i[5],w=i[8];return r[0]=o*x+a*v+l*A,r[3]=o*g+a*y+l*M,r[6]=o*f+a*_+l*w,r[1]=c*x+h*v+u*A,r[4]=c*g+h*y+u*M,r[7]=c*f+h*_+u*w,r[2]=p*x+m*v+d*A,r[5]=p*g+m*y+d*M,r[8]=p*f+m*_+d*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,m=c*r-o*l,d=e*u+n*p+i*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=p*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ra.makeScale(t,e)),this}rotate(t){return this.premultiply(Ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ra=new ee;function Ou(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ro(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cd(){let s=Ro("canvas");return s.style.display="block",s}var Mh={};function xr(s){s in Mh||(Mh[s]=!0,console.warn(s))}function Pd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Id(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ld(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var pe={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?qo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function fi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bh=[.64,.33,.3,.6,.15,.06],Sh=[.2126,.7152,.0722],wh=[.3127,.329],Eh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pe.define({[qs]:{primaries:bh,whitePoint:wh,transfer:qo,toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:Sh,workingColorSpaceConfig:{unpackColorSpace:ye},outputColorSpaceConfig:{drawingBufferColorSpace:ye}},[ye]:{primaries:bh,whitePoint:wh,transfer:ve,toXYZ:Eh,fromXYZ:Th,luminanceCoefficients:Sh,outputColorSpaceConfig:{drawingBufferColorSpace:ye}}});var ds,Vc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ds===void 0&&(ds=Ro("canvas")),ds.width=t.width,ds.height=t.height;let n=ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dd=0,Co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ca(i[o].image)):r.push(Ca(i[o]))}else r=Ca(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ca(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zd=0,xn=class s extends Ui{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=li,i=li,r=Jn,o=hi,a=Vn,l=pi,c=s.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Cr(),this.name="",this.source=new Co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Au;xn.DEFAULT_ANISOTROPY=1;var be=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],m=l[5],d=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(m+1)/2,A=(f+1)/2,M=(h+p)/4,w=(u+x)/4,E=(d+g)/4;return y>_&&y>A?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=w/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=E/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=w/r,i=E/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-d)*(g-d)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(u-x)/v,this.z=(p-h)/v,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends Ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Gc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends xn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ne=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],m=r[o+1],d=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=d,t[e+3]=x;return}if(u!==x||l!==p||c!==m||h!==d){let g=1-a,f=l*p+c*m+h*d+u*x,v=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let A=Math.sqrt(y),M=Math.atan2(A,f*v);g=Math.sin(g*M)/A,a=Math.sin(a*M)/A}let _=a*v;if(l=l*g+p*_,c=c*g+m*_,h=h*g+d*_,u=u*g+x*_,g===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],p=r[o+1],m=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*m-c*p,t[e+1]=l*d+h*p+c*u-a*m,t[e+2]=c*d+h*m+a*p-l*u,t[e+3]=h*d-a*u-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),p=l(n/2),m=l(i/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*m*d,this._y=c*m*u-p*h*d,this._z=c*h*d+p*m*u,this._w=c*h*u-p*m*d;break;case"YXZ":this._x=p*h*u+c*m*d,this._y=c*m*u-p*h*d,this._z=c*h*d-p*m*u,this._w=c*h*u+p*m*d;break;case"ZXY":this._x=p*h*u-c*m*d,this._y=c*m*u+p*h*d,this._z=c*h*d+p*m*u,this._w=c*h*u-p*m*d;break;case"ZYX":this._x=p*h*u-c*m*d,this._y=c*m*u+p*h*d,this._z=c*h*d-p*m*u,this._w=c*h*u+p*m*d;break;case"YZX":this._x=p*h*u+c*m*d,this._y=c*m*u+p*h*d,this._z=c*h*d-p*m*u,this._w=c*h*u-p*m*d;break;case"XZY":this._x=p*h*u-c*m*d,this._y=c*m*u-p*h*d,this._z=c*h*d+p*m*u,this._w=c*h*u+p*m*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-i)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-i)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pa.copy(this).projectOnVector(t),this.sub(Pa)}reflect(t){return this.sub(Pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pa=new q,Ah=new Ne,mi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xr.copy(n.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),qr.subVectors(this.max,hr),ps.subVectors(t.a,hr),ms.subVectors(t.b,hr),gs.subVectors(t.c,hr),Ei.subVectors(ms,ps),Ti.subVectors(gs,ms),qi.subVectors(ps,gs);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-qi.z,qi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,qi.z,0,-qi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-qi.y,qi.x,0];return!Ia(e,ps,ms,gs,qr)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,ps,ms,gs,qr))?!1:(Yr.crossVectors(Ei,Ti),e=[Yr.x,Yr.y,Yr.z],Ia(e,ps,ms,gs,qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ii=[new q,new q,new q,new q,new q,new q,new q,new q],kn=new q,Xr=new mi,ps=new q,ms=new q,gs=new q,Ei=new q,Ti=new q,qi=new q,hr=new q,qr=new q,Yr=new q,Yi=new q;function Ia(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Yi.fromArray(s,r);let a=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ud=new mi,ur=new q,La=new q,Cn=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ud.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ur,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(La)),this.expandByPoint(ur.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},si=new q,Da=new q,Zr=new q,Ai=new q,za=new q,$r=new q,Ua=new q,ks=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Da.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(Da);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zr),a=Ai.dot(this.direction),l=-Ai.dot(Zr),c=Ai.lengthSq(),h=Math.abs(1-o*o),u,p,m,d;if(h>0)if(u=o*l-a,p=o*a-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let x=1/h;u*=x,p*=x,m=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Da).addScaledVector(Zr,p),m}intersectSphere(t,e){si.subVectors(t.center,this.origin);let n=si.dot(this.direction),i=si.dot(si)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,i,r){za.subVectors(e,t),$r.subVectors(n,t),Ua.crossVectors(za,$r);let o=this.direction.dot(Ua),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);let l=a*this.direction.dot($r.crossVectors(Ai,$r));if(l<0)return null;let c=a*this.direction.dot(za.cross(Ai));if(c<0||l+c>o)return null;let h=-a*Ai.dot(Ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,p,m,d,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,p,m,d,x,g)}set(t,e,n,i,r,o,a,l,c,h,u,p,m,d,x,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=m,f[7]=d,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/xs.setFromMatrixColumn(t,0).length(),r=1/xs.setFromMatrixColumn(t,1).length(),o=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,m=o*u,d=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+d*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=d+m*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,m=l*u,d=c*h,x=c*u;e[0]=p+x*a,e[4]=d*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-d,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,m=l*u,d=c*h,x=c*u;e[0]=p-x*a,e[4]=-o*u,e[8]=d+m*a,e[1]=m+d*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,m=o*u,d=a*h,x=a*u;e[0]=l*h,e[4]=d*c-m,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=m*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,m=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=x-p*u,e[8]=d*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+d,e[10]=p-x*u}else if(t.order==="XZY"){let p=o*l,m=o*c,d=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=m*u-d,e[2]=d*u-m,e[6]=a*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Fd)}lookAt(t,e,n){let i=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ri.crossVectors(n,Sn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ri.crossVectors(n,Sn)),Ri.normalize(),jr.crossVectors(Sn,Ri),i[0]=Ri.x,i[4]=jr.x,i[8]=Sn.x,i[1]=Ri.y,i[5]=jr.y,i[9]=Sn.y,i[2]=Ri.z,i[6]=jr.z,i[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],m=n[13],d=n[2],x=n[6],g=n[10],f=n[14],v=n[3],y=n[7],_=n[11],A=n[15],M=i[0],w=i[4],E=i[8],S=i[12],b=i[1],C=i[5],N=i[9],I=i[13],R=i[2],F=i[6],P=i[10],L=i[14],T=i[3],k=i[7],W=i[11],X=i[15];return r[0]=o*M+a*b+l*R+c*T,r[4]=o*w+a*C+l*F+c*k,r[8]=o*E+a*N+l*P+c*W,r[12]=o*S+a*I+l*L+c*X,r[1]=h*M+u*b+p*R+m*T,r[5]=h*w+u*C+p*F+m*k,r[9]=h*E+u*N+p*P+m*W,r[13]=h*S+u*I+p*L+m*X,r[2]=d*M+x*b+g*R+f*T,r[6]=d*w+x*C+g*F+f*k,r[10]=d*E+x*N+g*P+f*W,r[14]=d*S+x*I+g*L+f*X,r[3]=v*M+y*b+_*R+A*T,r[7]=v*w+y*C+_*F+A*k,r[11]=v*E+y*N+_*P+A*W,r[15]=v*S+y*I+_*L+A*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],m=t[14],d=t[3],x=t[7],g=t[11],f=t[15];return d*(+r*l*u-i*c*u-r*a*p+n*c*p+i*a*m-n*l*m)+x*(+e*l*m-e*c*p+r*o*p-i*o*m+i*c*h-r*l*h)+g*(+e*c*u-e*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+f*(-i*a*h-e*l*u+e*a*p+i*o*u-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],m=t[11],d=t[12],x=t[13],g=t[14],f=t[15],v=u*g*c-x*p*c+x*l*m-a*g*m-u*l*f+a*p*f,y=d*p*c-h*g*c-d*l*m+o*g*m+h*l*f-o*p*f,_=h*x*c-d*u*c+d*a*m-o*x*m-h*a*f+o*u*f,A=d*u*l-h*x*l-d*a*p+o*x*p+h*a*g-o*u*g,M=e*v+n*y+i*_+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=v*w,t[1]=(x*p*r-u*g*r-x*i*m+n*g*m+u*i*f-n*p*f)*w,t[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*f+n*l*f)*w,t[3]=(u*l*r-a*p*r-u*i*c+n*p*c+a*i*m-n*l*m)*w,t[4]=y*w,t[5]=(h*g*r-d*p*r+d*i*m-e*g*m-h*i*f+e*p*f)*w,t[6]=(d*l*r-o*g*r-d*i*c+e*g*c+o*i*f-e*l*f)*w,t[7]=(o*p*r-h*l*r+h*i*c-e*p*c-o*i*m+e*l*m)*w,t[8]=_*w,t[9]=(d*u*r-h*x*r-d*n*m+e*x*m+h*n*f-e*u*f)*w,t[10]=(o*x*r-d*a*r+d*n*c-e*x*c-o*n*f+e*a*f)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*m-e*a*m)*w,t[12]=A*w,t[13]=(h*x*i-d*u*i+d*n*p-e*x*p-h*n*g+e*u*g)*w,t[14]=(d*a*i-o*x*i-d*n*l+e*x*l+o*n*g-e*a*g)*w,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*p+e*a*p)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,m=r*h,d=r*u,x=o*h,g=o*u,f=a*u,v=l*c,y=l*h,_=l*u,A=n.x,M=n.y,w=n.z;return i[0]=(1-(x+f))*A,i[1]=(m+_)*A,i[2]=(d-y)*A,i[3]=0,i[4]=(m-_)*M,i[5]=(1-(p+f))*M,i[6]=(g+v)*M,i[7]=0,i[8]=(d+y)*w,i[9]=(g-v)*w,i[10]=(1-(p+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=xs.set(i[0],i[1],i[2]).length(),o=xs.set(i[4],i[5],i[6]).length(),a=xs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],On.copy(this);let c=1/r,h=1/o,u=1/a;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ui){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),m,d;if(a===ui)m=-(o+r)/(o-r),d=-2*o*r/(o-r);else if(a===Ao)m=-o/(o-r),d=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ui){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),p=(e+t)*c,m=(n+i)*h,d,x;if(a===ui)d=(o+r)*u,x=-2*u;else if(a===Ao)d=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xs=new q,On=new ie,Nd=new q(0,0,0),Fd=new q(1,1,1),Ri=new q,jr=new q,Sn=new q,Rh=new ie,Ch=new Ne,Xe=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(gn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kd=0,Ph=new q,vs=new Ne,ri=new ie,Jr=new q,fr=new q,Od=new q,Bd=new Ne,Ih=new q(1,0,0),Lh=new q(0,1,0),Dh=new q(0,0,1),zh={type:"added"},Hd={type:"removed"},ys={type:"childadded",child:null},Na={type:"childremoved",child:null},Ze=class s extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new q,e=new Xe,n=new Ne,i=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new ee}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(fr,Jr,this.up):ri.lookAt(Jr,fr,this.up),this.quaternion.setFromRotationMatrix(ri),i&&(ri.extractRotation(i.matrixWorld),vs.setFromRotationMatrix(ri),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zh),ys.child=t,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zh),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),m=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ze.DEFAULT_UP=new q(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new q,oi=new q,Fa=new q,ai=new q,_s=new q,Ms=new q,Uh=new q,ka=new q,Oa=new q,Ba=new q,Ha=new be,Va=new be,Ga=new be,ts=class s{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Bn.subVectors(t,e),i.cross(Bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Bn.subVectors(i,e),oi.subVectors(n,e),Fa.subVectors(t,e);let o=Bn.dot(Bn),a=Bn.dot(oi),l=Bn.dot(Fa),c=oi.dot(oi),h=oi.dot(Fa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,m=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ha.setScalar(0),Va.setScalar(0),Ga.setScalar(0),Ha.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,n),Ga.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ha,r.x),o.addScaledVector(Va,r.y),o.addScaledVector(Ga,r.z),o}static isFrontFacing(t,e,n,i){return Bn.subVectors(n,e),oi.subVectors(t,e),Bn.cross(oi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Bn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;_s.subVectors(i,n),Ms.subVectors(r,n),ka.subVectors(t,n);let l=_s.dot(ka),c=Ms.dot(ka);if(l<=0&&c<=0)return e.copy(n);Oa.subVectors(t,i);let h=_s.dot(Oa),u=Ms.dot(Oa);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(_s,o);Ba.subVectors(t,r);let m=_s.dot(Ba),d=Ms.dot(Ba);if(d>=0&&m<=d)return e.copy(r);let x=m*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Ms,a);let g=h*d-m*u;if(g<=0&&u-h>=0&&m-d>=0)return Uh.subVectors(r,i),a=(u-h)/(u-h+(m-d)),e.copy(i).addScaledVector(Uh,a);let f=1/(g+x+p);return o=x*f,a=p*f,e.copy(n).addScaledVector(_s,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Wa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=pe.workingColorSpace){if(t=Rd(t,1),e=gn(e,0,1),n=gn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wa(o,r,t+1/3),this.g=Wa(o,r,t),this.b=Wa(o,r,t-1/3)}return pe.toWorkingColorSpace(this,i),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let n=Bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return pe.fromWorkingColorSpace(tn.copy(this),t),Math.round(gn(tn.r*255,0,255))*65536+Math.round(gn(tn.g*255,0,255))*256+Math.round(gn(tn.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,i=tn.g,r=tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=ye){pe.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,i=tn.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL(Kr);let n=Aa(Ci.h,Kr.h,e),i=Aa(Ci.s,Kr.s,e),r=Aa(Ci.l,Kr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new zt;zt.NAMES=Bu;var Vd=0,Wn=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Cr(),this.name="",this.blending=Cs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pe=class extends Wn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new q,Qr=new ne,Ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=lr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=lr(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=lr(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=lr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=lr(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),i=mn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),i=mn(i,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yh&&(t.usage=this.usage),t}};var Io=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lo=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var wt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gd=0,Rn=new ie,Xa=new Ze,bs=new q,wn=new mi,dr=new mi,We=new q,se=class s extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ou(t)?Lo:Io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return Xa.lookAt(t),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(wn.min,dr.min),wn.expandByPoint(We),We.addVectors(wn.max,dr.max),wn.expandByPoint(We)):(wn.expandByPoint(dr.min),wn.expandByPoint(dr.max))}wn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(t,c),We.add(bs)),i=Math.max(i,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new q,l[E]=new q;let c=new q,h=new q,u=new q,p=new ne,m=new ne,d=new ne,x=new q,g=new q;function f(E,S,b){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),d.fromBufferAttribute(r,b),h.sub(c),u.sub(c),m.sub(p),d.sub(p);let C=1/(m.x*d.y-d.x*m.y);isFinite(C)&&(x.copy(h).multiplyScalar(d.y).addScaledVector(u,-m.y).multiplyScalar(C),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-d.x).multiplyScalar(C),a[E].add(x),a[S].add(x),a[b].add(x),l[E].add(g),l[S].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,S=v.length;E<S;++E){let b=v[E],C=b.start,N=b.count;for(let I=C,R=C+N;I<R;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new q,_=new q,A=new q,M=new q;function w(E){A.fromBufferAttribute(i,E),M.copy(A);let S=a[E];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(M,S);let C=_.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,C)}for(let E=0,S=v.length;E<S;++E){let b=v[E],C=b.start,N=b.count;for(let I=C,R=C+N;I<R;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let i=new q,r=new q,o=new q,a=new q,l=new q,c=new q,h=new q,u=new q;if(t)for(let p=0,m=t.count;p<m;p+=3){let d=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),m=0,d=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let f=0;f<h;f++)p[d++]=c[m++]}return new Ue(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nh=new ie,Zi=new ks,to=new Cn,Fh=new q,eo=new q,no=new q,io=new q,qa=new q,so=new q,kh=new q,ro=new q,Zt=class extends Ze{constructor(t=new se,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(qa.fromBufferAttribute(u,t),o?so.addScaledVector(qa,h):so.addScaledVector(qa.sub(e),h))}e.add(so)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(to.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(to,Fh)===null||Zi.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Nh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=p.length;d<x;d++){let g=p[d],f=o[g.materialIndex],v=Math.max(g.start,m.start),y=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let _=v,A=y;_<A;_+=3){let M=a.getX(_),w=a.getX(_+1),E=a.getX(_+2);i=oo(this,f,t,n,c,h,u,M,w,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=d,f=x;g<f;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);i=oo(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,x=p.length;d<x;d++){let g=p[d],f=o[g.materialIndex],v=Math.max(g.start,m.start),y=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let _=v,A=y;_<A;_+=3){let M=_,w=_+1,E=_+2;i=oo(this,f,t,n,c,h,u,M,w,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=d,f=x;g<f;g+=3){let v=g,y=g+1,_=g+2;i=oo(this,o,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Wd(s,t,e,n,i,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===zi,a),l===null)return null;ro.copy(a),ro.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ro);return c<e.near||c>e.far?null:{distance:c,point:ro.clone(),object:s}}function oo(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,eo),s.getVertexPosition(l,no),s.getVertexPosition(c,io);let h=Wd(s,t,e,n,eo,no,io,kh);if(h){let u=new q;ts.getBarycoord(kh,eo,no,io,u),i&&(h.uv=ts.getInterpolatedAttribute(i,a,l,c,u,new ne)),r&&(h.uv1=ts.getInterpolatedAttribute(r,a,l,c,u,new ne)),o&&(h.normal=ts.getInterpolatedAttribute(o,a,l,c,u,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new q,materialIndex:0};ts.getNormal(eo,no,io,p.normal),h.face=p,h.barycoord=u}return h}var Tn=class s extends se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,m=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,i,o,2),d("x","z","y",1,-1,t,n,-e,i,o,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2));function d(x,g,f,v,y,_,A,M,w,E,S){let b=_/w,C=A/E,N=_/2,I=A/2,R=M/2,F=w+1,P=E+1,L=0,T=0,k=new q;for(let W=0;W<P;W++){let X=W*C-I;for(let K=0;K<F;K++){let Q=K*b-N;k[x]=Q*v,k[g]=X*y,k[f]=R,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[f]=M>0?1:-1,h.push(k.x,k.y,k.z),u.push(K/w),u.push(1-W/E),L+=1}}for(let W=0;W<E;W++)for(let X=0;X<w;X++){let K=p+X+F*W,Q=p+X+F*(W+1),B=p+(X+1)+F*(W+1),V=p+(X+1)+F*W;l.push(K,Q,V),l.push(Q,B,V),T+=6}a.addGroup(m,T,S),m+=T,p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Os(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function on(s){let t={};for(let e=0;e<s.length;e++){let n=Os(s[e]);for(let i in n)t[i]=n[i]}return t}function Xd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Hu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var qd={clone:Os,merge:on},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Wn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Do=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new q,Oh=new ne,Bh=new ne,an=class extends Do{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hc*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Oh,Bh),e.subVectors(Bh,Oh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=-90,ws=1,Xc=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(Ss,ws,t,e);i.layers=this.layers,this.add(i);let r=new an(Ss,ws,t,e);r.layers=this.layers,this.add(r);let o=new an(Ss,ws,t,e);o.layers=this.layers,this.add(o);let a=new an(Ss,ws,t,e);a.layers=this.layers,this.add(a);let l=new an(Ss,ws,t,e);l.layers=this.layers,this.add(l);let c=new an(Ss,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,p,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},zo=class extends xn{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qc=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new zo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Tn(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Li});r.uniforms.tEquirect.value=e;let o=new Zt(i,r),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=Jn),new Xc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Ya=new q,$d=new q,jd=new ee,Hn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ya.subVectors(n,e).cross($d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ya),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jd.getNormalMatrix(t),i=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new Cn,ao=new q,br=class{constructor(t=new Hn,e=new Hn,n=new Hn,i=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],p=i[7],m=i[8],d=i[9],x=i[10],g=i[11],f=i[12],v=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,p-c,g-m,_-f).normalize(),n[1].setComponents(l+r,p+c,g+m,_+f).normalize(),n[2].setComponents(l+o,p+h,g+d,_+v).normalize(),n[3].setComponents(l-o,p-h,g-d,_-v).normalize(),n[4].setComponents(l-a,p-u,g-x,_-y).normalize(),e===ui)n[5].setComponents(l+a,p+u,g+x,_+y).normalize();else if(e===Ao)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(t){return $i.center.set(0,0,0),$i.radius=.7071067811865476,$i.applyMatrix4(t.matrixWorld),this.intersectsSphere($i)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ao.x=i.normal.x>0?t.max.x:t.min.x,ao.y=i.normal.y>0?t.max.y:t.min.y,ao.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Jd(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=s.SHORT;else if(c instanceof Uint32Array)m=s.UNSIGNED_INT;else if(c instanceof Int32Array)m=s.INT;else if(c instanceof Int8Array)m=s.BYTE;else if(c instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((m,d)=>m.start-d.start);let p=0;for(let m=1;m<u.length;m++){let d=u[p],x=u[m];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++p,u[p]=x)}u.length=p+1;for(let m=0,d=u.length;m<d;m++){let x=u[m];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var In=class s extends se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,p=e/l,m=[],d=[],x=[],g=[];for(let f=0;f<h;f++){let v=f*p-o;for(let y=0;y<c;y++){let _=y*u-r;d.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){let y=v+c*f,_=v+c*(f+1),A=v+1+c*(f+1),M=v+1+c*f;m.push(y,_,M),m.push(_,A,M)}this.setIndex(m),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qd=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$p=`PhysicalMaterial material;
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
#endif`,jp=`struct PhysicalMaterial {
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
}`,Jp=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,om=`#define DISTANCE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,dm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,ym=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,Mm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,Sm=`#define TOON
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
}`,wm=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Kd,alphahash_pars_fragment:Qd,alphamap_fragment:tp,alphamap_pars_fragment:ep,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:op,batching_vertex:ap,begin_vertex:cp,beginnormal_vertex:lp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:fp,clipping_planes_fragment:dp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:xp,color_pars_fragment:vp,color_pars_vertex:yp,color_vertex:_p,common:Mp,cube_uv_reflection_fragment:bp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:wp,displacementmap_vertex:Ep,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ap,colorspace_fragment:Rp,colorspace_pars_fragment:Cp,envmap_fragment:Pp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Lp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:zp,fog_vertex:Up,fog_pars_vertex:Np,fog_fragment:Fp,fog_pars_fragment:kp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Gp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:Zp,lights_physical_fragment:$p,lights_physical_pars_fragment:jp,lights_fragment_begin:Jp,lights_fragment_maps:Kp,lights_fragment_end:Qp,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:o0,map_particle_pars_fragment:a0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:l0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:f0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:x0,normal_pars_vertex:v0,normal_vertex:y0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:w0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:z0,shadowmap_vertex:U0,shadowmask_pars_fragment:N0,skinbase_vertex:F0,skinning_pars_vertex:k0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:H0,specularmap_pars_fragment:V0,tonemapping_fragment:G0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:q0,uv_pars_fragment:Y0,uv_pars_vertex:Z0,uv_vertex:$0,worldpos_vertex:j0,background_vert:J0,background_frag:K0,backgroundCube_vert:Q0,backgroundCube_frag:tm,cube_vert:em,cube_frag:nm,depth_vert:im,depth_frag:sm,distanceRGBA_vert:rm,distanceRGBA_frag:om,equirect_vert:am,equirect_frag:cm,linedashed_vert:lm,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:fm,meshlambert_vert:dm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:xm,meshnormal_frag:vm,meshphong_vert:ym,meshphong_frag:_m,meshphysical_vert:Mm,meshphysical_frag:bm,meshtoon_vert:Sm,meshtoon_frag:wm,points_vert:Em,points_frag:Tm,shadow_vert:Am,shadow_frag:Rm,sprite_vert:Cm,sprite_frag:Pm},bt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},jn={basic:{uniforms:on([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:on([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new zt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:on([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:on([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:on([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new zt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:on([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:on([bt.points,bt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:on([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:on([bt.common,bt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:on([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:on([bt.sprite,bt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:on([bt.common,bt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:on([bt.lights,bt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};jn.physical={uniforms:on([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var co={r:0,b:0,g:0},ji=new Xe,Im=new ie;function Lm(s,t,e,n,i,r,o){let a=new zt(0),l=r===!0?0:1,c,h,u=null,p=0,m=null;function d(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=d(v);_===null?f(a,l):_&&_.isColor&&(f(_,1),y=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,y){let _=d(y);_&&(_.isCubeTexture||_.mapping===Xo)?(h===void 0&&(h=new Zt(new Tn(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:Os(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(ji)),h.material.toneMapped=pe.getTransfer(_.colorSpace)!==ve,(u!==_||p!==_.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,m=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Zt(new In(2,2),new Pn({name:"BackgroundMaterial",uniforms:Os(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=pe.getTransfer(_.colorSpace)!==ve,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,m=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,y){v.getRGB(co,Hu(s)),n.buffers.color.setClear(co.r,co.g,co.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:g}}function Dm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(b,C,N,I,R){let F=!1,P=u(I,N,C);r!==P&&(r=P,c(r.object)),F=m(b,I,N,R),F&&d(b,I,N,R),R!==null&&t.update(R,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(b,C,N,I),R!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,C,N){let I=N.wireframe===!0,R=n[b.id];R===void 0&&(R={},n[b.id]=R);let F=R[C.id];F===void 0&&(F={},R[C.id]=F);let P=F[I];return P===void 0&&(P=p(l()),F[I]=P),P}function p(b){let C=[],N=[],I=[];for(let R=0;R<e;R++)C[R]=0,N[R]=0,I[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:I,object:b,attributes:{},index:null}}function m(b,C,N,I){let R=r.attributes,F=C.attributes,P=0,L=N.getAttributes();for(let T in L)if(L[T].location>=0){let W=R[T],X=F[T];if(X===void 0&&(T==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),T==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),W===void 0||W.attribute!==X||X&&W.data!==X.data)return!0;P++}return r.attributesNum!==P||r.index!==I}function d(b,C,N,I){let R={},F=C.attributes,P=0,L=N.getAttributes();for(let T in L)if(L[T].location>=0){let W=F[T];W===void 0&&(T==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),T==="instanceColor"&&b.instanceColor&&(W=b.instanceColor));let X={};X.attribute=W,W&&W.data&&(X.data=W.data),R[T]=X,P++}r.attributes=R,r.attributesNum=P,r.index=I}function x(){let b=r.newAttributes;for(let C=0,N=b.length;C<N;C++)b[C]=0}function g(b){f(b,0)}function f(b,C){let N=r.newAttributes,I=r.enabledAttributes,R=r.attributeDivisors;N[b]=1,I[b]===0&&(s.enableVertexAttribArray(b),I[b]=1),R[b]!==C&&(s.vertexAttribDivisor(b,C),R[b]=C)}function v(){let b=r.newAttributes,C=r.enabledAttributes;for(let N=0,I=C.length;N<I;N++)C[N]!==b[N]&&(s.disableVertexAttribArray(N),C[N]=0)}function y(b,C,N,I,R,F,P){P===!0?s.vertexAttribIPointer(b,C,N,R,F):s.vertexAttribPointer(b,C,N,I,R,F)}function _(b,C,N,I){x();let R=I.attributes,F=N.getAttributes(),P=C.defaultAttributeValues;for(let L in F){let T=F[L];if(T.location>=0){let k=R[L];if(k===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let W=k.normalized,X=k.itemSize,K=t.get(k);if(K===void 0)continue;let Q=K.buffer,B=K.type,V=K.bytesPerElement,j=B===s.INT||B===s.UNSIGNED_INT||k.gpuType===El;if(k.isInterleavedBufferAttribute){let nt=k.data,lt=nt.stride,mt=k.offset;if(nt.isInstancedInterleavedBuffer){for(let ut=0;ut<T.locationSize;ut++)f(T.location+ut,nt.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ut=0;ut<T.locationSize;ut++)g(T.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let ut=0;ut<T.locationSize;ut++)y(T.location+ut,X/T.locationSize,B,W,lt*V,(mt+X/T.locationSize*ut)*V,j)}else{if(k.isInstancedBufferAttribute){for(let nt=0;nt<T.locationSize;nt++)f(T.location+nt,k.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let nt=0;nt<T.locationSize;nt++)g(T.location+nt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let nt=0;nt<T.locationSize;nt++)y(T.location+nt,X/T.locationSize,B,W,X*V,X/T.locationSize*nt*V,j)}}else if(P!==void 0){let W=P[L];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(T.location,W);break;case 3:s.vertexAttrib3fv(T.location,W);break;case 4:s.vertexAttrib4fv(T.location,W);break;default:s.vertexAttrib1fv(T.location,W)}}}}v()}function A(){E();for(let b in n){let C=n[b];for(let N in C){let I=C[N];for(let R in I)h(I[R].object),delete I[R];delete C[N]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let N in C){let I=C[N];for(let R in I)h(I[R].object),delete I[R];delete C[N]}delete n[b.id]}function w(b){for(let C in n){let N=n[C];if(N[b.id]===void 0)continue;let I=N[b.id];for(let R in I)h(I[R].object),delete I[R];delete N[b.id]}}function E(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function zm(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let d=0;d<u;d++)m+=h[d];e.update(m,n,1)}function l(c,h,u,p){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<c.length;d++)o(c[d],h[d],p[d]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x]*p[x];e.update(d,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Um(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==Vn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==pi&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Kn&&!E)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=d>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:M}}function Nm(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Hn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let m=u.length!==0||p||n!==0||i;return i=p,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,m){let d=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=s.get(u);if(!i||d===null||d.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,_=f.clippingState||null;l.value=_,_=h(d,p,y,m);for(let A=0;A!==y;++A)_[A]=e[A];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,m,d){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let f=m+x*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let y=0,_=m;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Fm(s){let t=new WeakMap;function e(o,a){return a===uc?o.mapping=zs:a===fc&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===uc||a===fc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qc(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bs=class extends Do{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},As=4,Hh=[.125,.215,.35,.446,.526,.582],es=20,Za=new Bs,Vh=new zt,$a=null,ja=0,Ja=0,Ka=!1,Ki=(1+Math.sqrt(5))/2,Es=1/Ki,Gh=[new q(-Ki,Es,0),new q(Ki,Es,0),new q(-Es,0,Ki),new q(Es,0,Ki),new q(0,Ki,-Es),new q(0,Ki,Es),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Hs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){$a=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($a,ja,Ja),this._renderer.xr.enabled=Ka,t.scissorTest=!1,lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$a=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:as,format:Vn,colorSpace:qs,depthBuffer:!1},i=Wh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=km(r)),this._blurMaterial=Om(r,t,e)}return i}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Za)}_sceneToCubeUV(t,e,n,i){let a=new an(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Vh),h.toneMapping=Di,h.autoClear=!1;let m=new Pe({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),d=new Zt(new Tn,m),x=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,x=!0):(m.color.copy(Vh),x=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):v===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let y=this._cubeSize;lo(i,v*y,f>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(d,a),h.render(t,a)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===zs||t.mapping===Us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;lo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Za)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gh[(i-r-1)%Gh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[i],c),p=c.uniforms,m=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*es-1),x=r/d,g=isFinite(r)?1+Math.floor(h*x):es;g>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${es}`);let f=[],v=0;for(let w=0;w<es;++w){let E=w/x,S=Math.exp(-E*E/2);f.push(S),w===0?v+=S:w<g&&(v+=2*S)}for(let w=0;w<f.length;w++)f[w]=f[w]/v;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=d,p.mipInt.value=y-n;let _=this._sizeLods[i],A=3*_*(i>y-As?i-y+As:0),M=4*(this._cubeSize-_);lo(e,A,M,3*_,2*_),l.setRenderTarget(e),l.render(u,Za)}};function km(s){let t=[],e=[],n=[],i=s,r=s-As+1+Hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-As?l=Hh[o-s+As-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,d=6,x=3,g=2,f=1,v=new Float32Array(x*d*m),y=new Float32Array(g*d*m),_=new Float32Array(f*d*m);for(let M=0;M<m;M++){let w=M%3*2/3-1,E=M>2?0:-1,S=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];v.set(S,x*d*M),y.set(p,g*d*M);let b=[M,M,M,M,M,M];_.set(b,f*d*M)}let A=new se;A.setAttribute("position",new Ue(v,x)),A.setAttribute("uv",new Ue(y,g)),A.setAttribute("faceIndex",new Ue(_,f)),t.push(A),i>As&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wh(s,t,e){let n=new Gn(s,t,e);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Om(s,t,e){let n=new Float32Array(es),i=new q(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Xh(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function qh(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function Bm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===uc||l===fc,h=l===zs||l===Us;if(c||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Hs(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&i(m)?(e===null&&(e=new Hs(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Hm(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vm(s,t,e,n){let i={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);for(let d in p.morphAttributes){let x=p.morphAttributes[d];for(let g=0,f=x.length;g<f;g++)t.remove(x[g])}p.removeEventListener("dispose",o),delete i[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)t.update(p[d],s.ARRAY_BUFFER);let m=u.morphAttributes;for(let d in m){let x=m[d];for(let g=0,f=x.length;g<f;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(u){let p=[],m=u.index,d=u.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let y=0,_=v.length;y<_;y+=3){let A=v[y+0],M=v[y+1],w=v[y+2];p.push(A,M,M,w,w,A)}}else if(d!==void 0){let v=d.array;x=d.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let A=y+0,M=y+1,w=y+2;p.push(A,M,M,w,w,A)}}else return;let g=new(Ou(p)?Lo:Io)(p,1);g.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let p=r.get(u);if(p){let m=u.index;m!==null&&p.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Gm(s,t,e){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){s.drawElements(n,m,r,p*o),e.update(m,n,1)}function c(p,m,d){d!==0&&(s.drawElementsInstanced(n,m,r,p*o,d),e.update(m,n,d))}function h(p,m,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,d);let g=0;for(let f=0;f<d;f++)g+=m[f];e.update(g,n,1)}function u(p,m,d,x){if(d===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/o,m[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,x,0,d);let f=0;for(let v=0;v<d;v++)f+=m[v]*x[v];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Xm(s,t,e){let n=new WeakMap,i=new be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;m===!0&&(y=1),d===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*A*4*u),w=new Po(M,_,A,u);w.type=Kn,w.needsUpdate=!0;let E=y*4;for(let b=0;b<u;b++){let C=g[b],N=f[b],I=v[b],R=_*A*4*b;for(let F=0;F<C.count;F++){let P=F*E;m===!0&&(i.fromBufferAttribute(C,F),M[R+P+0]=i.x,M[R+P+1]=i.y,M[R+P+2]=i.z,M[R+P+3]=0),d===!0&&(i.fromBufferAttribute(N,F),M[R+P+4]=i.x,M[R+P+5]=i.y,M[R+P+6]=i.z,M[R+P+7]=0),x===!0&&(i.fromBufferAttribute(I,F),M[R+P+8]=i.x,M[R+P+9]=i.y,M[R+P+10]=i.z,M[R+P+11]=I.itemSize===4?i.w:1)}}p={count:u,texture:w,size:new ne(_,A)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let d=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function qm(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Uo=class extends xn{constructor(t,e,n,i,r,o,a,l,c,h=Ps){if(h!==Ps&&h!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ps&&(n=ns),n===void 0&&h===Fs&&(n=Ns),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gu=new xn,Yh=new Uo(1,1),Wu=new Po,Xu=new Wc,qu=new zo,Zh=[],$h=[],jh=new Float32Array(16),Jh=new Float32Array(9),Kh=new Float32Array(4);function Ys(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Zh[i];if(r===void 0&&(r=new Float32Array(i),Zh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Yo(s,t){let e=$h[t];e===void 0&&(e=new Int32Array(t),$h[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Ym(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Zm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function $m(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function jm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function Jm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;Kh.set(n),s.uniformMatrix2fv(this.addr,!1,Kh),He(e,n)}}function Km(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;Jh.set(n),s.uniformMatrix3fv(this.addr,!1,Jh),He(e,n)}}function Qm(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;jh.set(n),s.uniformMatrix4fv(this.addr,!1,jh),He(e,n)}}function tg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function sg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function ag(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function cg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Yh.compareFunction=Fu,r=Yh):r=Gu,e.setTexture2D(t||r,i)}function lg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Xu,i)}function hg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||qu,i)}function ug(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Wu,i)}function fg(s){switch(s){case 5126:return Ym;case 35664:return Zm;case 35665:return $m;case 35666:return jm;case 35674:return Jm;case 35675:return Km;case 35676:return Qm;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return og;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}function dg(s,t){s.uniform1fv(this.addr,t)}function pg(s,t){let e=Ys(t,this.size,2);s.uniform2fv(this.addr,e)}function mg(s,t){let e=Ys(t,this.size,3);s.uniform3fv(this.addr,e)}function gg(s,t){let e=Ys(t,this.size,4);s.uniform4fv(this.addr,e)}function xg(s,t){let e=Ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function vg(s,t){let e=Ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function yg(s,t){let e=Ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function _g(s,t){s.uniform1iv(this.addr,t)}function Mg(s,t){s.uniform2iv(this.addr,t)}function bg(s,t){s.uniform3iv(this.addr,t)}function Sg(s,t){s.uniform4iv(this.addr,t)}function wg(s,t){s.uniform1uiv(this.addr,t)}function Eg(s,t){s.uniform2uiv(this.addr,t)}function Tg(s,t){s.uniform3uiv(this.addr,t)}function Ag(s,t){s.uniform4uiv(this.addr,t)}function Rg(s,t,e){let n=this.cache,i=t.length,r=Yo(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Gu,r[o])}function Cg(s,t,e){let n=this.cache,i=t.length,r=Yo(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Xu,r[o])}function Pg(s,t,e){let n=this.cache,i=t.length,r=Yo(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||qu,r[o])}function Ig(s,t,e){let n=this.cache,i=t.length,r=Yo(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Wu,r[o])}function Lg(s){switch(s){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return vg;case 35676:return yg;case 5124:case 35670:return _g;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}var Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fg(e.type)}},Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Qa=/(\w+)(\])?(\[|\.)?/g;function Qh(s,t){s.seq.push(t),s.map[t.id]=t}function Dg(s,t,e){let n=s.name,i=n.length;for(Qa.lastIndex=0;;){let r=Qa.exec(n),o=Qa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Qh(e,c===void 0?new Yc(a,s,t):new Zc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new $c(a),Qh(e,u)),e=u}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Dg(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function tu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var zg=37297,Ug=0;function Ng(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var eu=new ee;function Fg(s){pe._getMatrix(eu,pe.workingColorSpace,s);let t=`mat3( ${eu.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(s)){case qo:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Ng(s.getShaderSource(t),o)}else return i}function kg(s,t){let e=Fg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Og(s,t){let e;switch(t){case fd:e="Linear";break;case dd:e="Reinhard";break;case pd:e="Cineon";break;case wl:e="ACESFilmic";break;case gd:e="AgX";break;case xd:e="Neutral";break;case md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ho=new q;function Bg(){pe.getLuminanceCoefficients(ho);let s=ho.x.toFixed(4),t=ho.y.toFixed(4),e=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function Vg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function vr(s){return s!==""}function iu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function su(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(s){return s.replace(Wg,qg)}var Xg=new Map;function qg(s,t){let e=te[t];if(e===void 0){let n=Xg.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jc(e)}var Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(s){return s.replace(Yg,Zg)}function Zg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ou(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function $g(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===bl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ci&&(t="SHADOWMAP_TYPE_VSM"),t}function jg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case zs:case Us:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Us:t="ENVMAP_MODE_REFRACTION";break}return t}function Kg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Sl:t="ENVMAP_BLENDING_MULTIPLY";break;case hd:t="ENVMAP_BLENDING_MIX";break;case ud:t="ENVMAP_BLENDING_ADD";break}return t}function Qg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function tx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=$g(e),c=jg(e),h=Jg(e),u=Kg(e),p=Qg(e),m=Hg(e),d=Vg(r),x=i.createProgram(),g,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vr).join(`
`),f.length>0&&(f+=`
`)):(g=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),f=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?te.tonemapping_pars_fragment:"",e.toneMapping!==Di?Og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vr).join(`
`)),o=jc(o),o=iu(o,e),o=su(o,e),a=jc(a),a=iu(a,e),a=su(a,e),o=ru(o),a=ru(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=v+g+o,_=v+f+a,A=tu(i,i.VERTEX_SHADER,y),M=tu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,A),i.attachShader(x,M),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(C){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x).trim(),I=i.getShaderInfoLog(A).trim(),R=i.getShaderInfoLog(M).trim(),F=!0,P=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,M);else{let L=nu(i,A,"vertex"),T=nu(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+L+`
`+T)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||R==="")&&(P=!1);P&&(C.diagnostics={runnable:F,programLog:N,vertexShader:{log:I,prefix:g},fragmentShader:{log:R,prefix:f}})}i.deleteShader(A),i.deleteShader(M),E=new Ls(i,x),S=Gg(i,x)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,zg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=M,this}var ex=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kc(t),e.set(t,n)),n}},Kc=class{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}};function nx(s,t,e,n,i,r,o){let a=new Mr,l=new Jc,c=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,C,N,I){let R=N.fog,F=I.geometry,P=S.isMeshStandardMaterial?N.environment:null,L=(S.isMeshStandardMaterial?e:t).get(S.envMap||P),T=L&&L.mapping===Xo?L.image.height:null,k=d[S.type];S.precision!==null&&(m=i.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,X=W!==void 0?W.length:0,K=0;F.morphAttributes.position!==void 0&&(K=1),F.morphAttributes.normal!==void 0&&(K=2),F.morphAttributes.color!==void 0&&(K=3);let Q,B,V,j;if(k){let de=jn[k];Q=de.vertexShader,B=de.fragmentShader}else Q=S.vertexShader,B=S.fragmentShader,l.update(S),V=l.getVertexShaderID(S),j=l.getFragmentShaderID(S);let nt=s.getRenderTarget(),lt=s.state.buffers.depth.getReversed(),mt=I.isInstancedMesh===!0,ut=I.isBatchedMesh===!0,Pt=!!S.map,Ct=!!S.matcap,$t=!!L,Y=!!S.aoMap,le=!!S.lightMap,Ot=!!S.bumpMap,Gt=!!S.normalMap,kt=!!S.displacementMap,fe=!!S.emissiveMap,Ht=!!S.metalnessMap,O=!!S.roughnessMap,D=S.anisotropy>0,et=S.clearcoat>0,ht=S.dispersion>0,dt=S.iridescence>0,ct=S.sheen>0,Nt=S.transmission>0,Mt=D&&!!S.anisotropyMap,Tt=et&&!!S.clearcoatMap,he=et&&!!S.clearcoatNormalMap,xt=et&&!!S.clearcoatRoughnessMap,Rt=dt&&!!S.iridescenceMap,Wt=dt&&!!S.iridescenceThicknessMap,qt=ct&&!!S.sheenColorMap,It=ct&&!!S.sheenRoughnessMap,ae=!!S.specularMap,jt=!!S.specularColorMap,Vt=!!S.specularIntensityMap,Z=Nt&&!!S.transmissionMap,gt=Nt&&!!S.thicknessMap,at=!!S.gradientMap,ft=!!S.alphaMap,At=S.alphaTest>0,yt=!!S.alphaHash,Kt=!!S.extensions,Se=Di;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Se=s.toneMapping);let Re={shaderID:k,shaderType:S.type,shaderName:S.name,vertexShader:Q,fragmentShader:B,defines:S.defines,customVertexShaderID:V,customFragmentShaderID:j,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:ut,batchingColor:ut&&I._colorsTexture!==null,instancing:mt,instancingColor:mt&&I.instanceColor!==null,instancingMorph:mt&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:qs,alphaToCoverage:!!S.alphaToCoverage,map:Pt,matcap:Ct,envMap:$t,envMapMode:$t&&L.mapping,envMapCubeUVHeight:T,aoMap:Y,lightMap:le,bumpMap:Ot,normalMap:Gt,displacementMap:p&&kt,emissiveMap:fe,normalMapObjectSpace:Gt&&S.normalMapType===_d,normalMapTangentSpace:Gt&&S.normalMapType===Dl,metalnessMap:Ht,roughnessMap:O,anisotropy:D,anisotropyMap:Mt,clearcoat:et,clearcoatMap:Tt,clearcoatNormalMap:he,clearcoatRoughnessMap:xt,dispersion:ht,iridescence:dt,iridescenceMap:Rt,iridescenceThicknessMap:Wt,sheen:ct,sheenColorMap:qt,sheenRoughnessMap:It,specularMap:ae,specularColorMap:jt,specularIntensityMap:Vt,transmission:Nt,transmissionMap:Z,thicknessMap:gt,gradientMap:at,opaque:S.transparent===!1&&S.blending===Cs&&S.alphaToCoverage===!1,alphaMap:ft,alphaTest:At,alphaHash:yt,combine:S.combine,mapUv:Pt&&x(S.map.channel),aoMapUv:Y&&x(S.aoMap.channel),lightMapUv:le&&x(S.lightMap.channel),bumpMapUv:Ot&&x(S.bumpMap.channel),normalMapUv:Gt&&x(S.normalMap.channel),displacementMapUv:kt&&x(S.displacementMap.channel),emissiveMapUv:fe&&x(S.emissiveMap.channel),metalnessMapUv:Ht&&x(S.metalnessMap.channel),roughnessMapUv:O&&x(S.roughnessMap.channel),anisotropyMapUv:Mt&&x(S.anisotropyMap.channel),clearcoatMapUv:Tt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Wt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&x(S.sheenRoughnessMap.channel),specularMapUv:ae&&x(S.specularMap.channel),specularColorMapUv:jt&&x(S.specularColorMap.channel),specularIntensityMapUv:Vt&&x(S.specularIntensityMap.channel),transmissionMapUv:Z&&x(S.transmissionMap.channel),thicknessMapUv:gt&&x(S.thicknessMap.channel),alphaMapUv:ft&&x(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Gt||D),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Pt||ft),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:lt,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:Pt&&S.map.isVideoTexture===!0&&pe.getTransfer(S.map.colorSpace)===ve,decodeVideoTextureEmissive:fe&&S.emissiveMap.isVideoTexture===!0&&pe.getTransfer(S.emissiveMap.colorSpace)===ve,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ze,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&S.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function f(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)b.push(C),b.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=d[S.type],C;if(b){let N=jn[b];C=qd.clone(N.uniforms)}else C=S.uniforms;return C}function A(S,b){let C;for(let N=0,I=h.length;N<I;N++){let R=h[N];if(R.cacheKey===b){C=R,++C.usedTimes;break}}return C===void 0&&(C=new tx(s,b,S,r),h.push(C)),C}function M(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:_,acquireProgram:A,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:E}}function ix(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function sx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function au(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,p,m,d,x,g){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:m,groupOrder:d,renderOrder:u.renderOrder,z:x,group:g},s[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=m,f.groupOrder=d,f.renderOrder=u.renderOrder,f.z=x,f.group=g),t++,f}function a(u,p,m,d,x,g){let f=o(u,p,m,d,x,g);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):e.push(f)}function l(u,p,m,d,x,g){let f=o(u,p,m,d,x,g);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,p){e.length>1&&e.sort(u||sx),n.length>1&&n.sort(p||au),i.length>1&&i.sort(p||au)}function h(){for(let u=t,p=s.length;u<p;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function rx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new cu,s.set(n,[o])):i>=r.length?(o=new cu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ox(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new zt};break;case"SpotLight":e={position:new q,direction:new q,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[t.id]=e,e}}}function ax(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var cx=0;function lx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function hx(s){let t=new ox,e=ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let i=new q,r=new ie,o=new ie;function a(c){let h=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,d=0,x=0,g=0,f=0,v=0,y=0,_=0,A=0,M=0,w=0;c.sort(lx);for(let S=0,b=c.length;S<b;S++){let C=c[S],N=C.color,I=C.intensity,R=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=N.r*I,u+=N.g*I,p+=N.b*I;else if(C.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(C.sh.coefficients[P],I);w++}else if(C.isDirectionalLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let L=C.shadow,T=e.get(C);T.shadowIntensity=L.intensity,T.shadowBias=L.bias,T.shadowNormalBias=L.normalBias,T.shadowRadius=L.radius,T.shadowMapSize=L.mapSize,n.directionalShadow[m]=T,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=C.shadow.matrix,v++}n.directional[m]=P,m++}else if(C.isSpotLight){let P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(N).multiplyScalar(I),P.distance=R,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,n.spot[x]=P;let L=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,L.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[x]=L.matrix,C.castShadow){let T=e.get(C);T.shadowIntensity=L.intensity,T.shadowBias=L.bias,T.shadowNormalBias=L.normalBias,T.shadowRadius=L.radius,T.shadowMapSize=L.mapSize,n.spotShadow[x]=T,n.spotShadowMap[x]=F,_++}x++}else if(C.isRectAreaLight){let P=t.get(C);P.color.copy(N).multiplyScalar(I),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=P,g++}else if(C.isPointLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){let L=C.shadow,T=e.get(C);T.shadowIntensity=L.intensity,T.shadowBias=L.bias,T.shadowNormalBias=L.normalBias,T.shadowRadius=L.radius,T.shadowMapSize=L.mapSize,T.shadowCameraNear=L.camera.near,T.shadowCameraFar=L.camera.far,n.pointShadow[d]=T,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=C.shadow.matrix,y++}n.point[d]=P,d++}else if(C.isHemisphereLight){let P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(I),P.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[f]=P,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let E=n.hash;(E.directionalLength!==m||E.pointLength!==d||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==f||E.numDirectionalShadows!==v||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==A||E.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=d,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,E.directionalLength=m,E.pointLength=d,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=f,E.numDirectionalShadows=v,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=A,E.numLightProbes=w,n.version=cx++)}function l(c,h){let u=0,p=0,m=0,d=0,x=0,g=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){let y=c[f];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let _=n.rectArea[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),d++}else if(y.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function lu(s){let t=new hx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ux(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new lu(s),t.set(i,[a])):r>=o.length?(a=new lu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sr=class extends Wn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qc=class extends Wn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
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
}`;function px(s,t,e){let n=new br,i=new ne,r=new ne,o=new be,a=new Sr({depthPacking:Ll}),l=new Qc,c={},h=e.maxTextureSize,u={[zi]:en,[en]:zi,[ze]:ze},p=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:fx,fragmentShader:dx}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let d=new se;d.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let f=this.type;this.render=function(M,w,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Li),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=f!==ci&&this.type===ci,R=f===ci&&this.type!==ci;for(let F=0,P=M.length;F<P;F++){let L=M[F],T=L.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;i.copy(T.mapSize);let k=T.getFrameExtents();if(i.multiply(k),r.copy(T.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,T.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,T.mapSize.y=r.y)),T.map===null||I===!0||R===!0){let X=this.type!==ci?{minFilter:En,magFilter:En}:{};T.map!==null&&T.map.dispose(),T.map=new Gn(i.x,i.y,X),T.map.texture.name=L.name+".shadowMap",T.camera.updateProjectionMatrix()}s.setRenderTarget(T.map),s.clear();let W=T.getViewportCount();for(let X=0;X<W;X++){let K=T.getViewport(X);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(o),T.updateMatrices(L,X),n=T.getFrustum(),_(w,E,T.camera,L,this.type)}T.isPointLightShadow!==!0&&this.type===ci&&v(T,E),T.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(S,b,C)};function v(M,w){let E=t.update(x);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Gn(i.x,i.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(w,null,E,p,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(w,null,E,m,x,null)}function y(M,w,E,S){let b=null,C=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)b=C;else if(b=E.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let N=b.uuid,I=w.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let F=R[I];F===void 0&&(F=b.clone(),R[I]=F,w.addEventListener("dispose",A)),b=F}if(b.visible=w.visible,b.wireframe=w.wireframe,S===ci?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=s.properties.get(b);N.light=E}return b}function _(M,w,E,S,b){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===ci)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let I=t.update(M),R=M.material;if(Array.isArray(R)){let F=I.groups;for(let P=0,L=F.length;P<L;P++){let T=F[P],k=R[T.materialIndex];if(k&&k.visible){let W=y(M,k,S,b);M.onBeforeShadow(s,M,w,E,I,W,T),s.renderBufferDirect(E,null,I,W,M,T),M.onAfterShadow(s,M,w,E,I,W,T)}}}else if(R.visible){let F=y(M,R,S,b);M.onBeforeShadow(s,M,w,E,I,F,null),s.renderBufferDirect(E,null,I,F,M,null),M.onAfterShadow(s,M,w,E,I,F,null)}}let N=M.children;for(let I=0,R=N.length;I<R;I++)_(N[I],w,E,S,b)}function A(M){M.target.removeEventListener("dispose",A);for(let E in c){let S=c[E],b=M.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var mx={[sc]:rc,[oc]:lc,[ac]:hc,[Ds]:cc,[rc]:sc,[lc]:oc,[hc]:ac,[cc]:Ds};function gx(s,t){function e(){let Z=!1,gt=new be,at=null,ft=new be(0,0,0,0);return{setMask:function(At){at!==At&&!Z&&(s.colorMask(At,At,At,At),at=At)},setLocked:function(At){Z=At},setClear:function(At,yt,Kt,Se,Re){Re===!0&&(At*=Se,yt*=Se,Kt*=Se),gt.set(At,yt,Kt,Se),ft.equals(gt)===!1&&(s.clearColor(At,yt,Kt,Se),ft.copy(gt))},reset:function(){Z=!1,at=null,ft.set(-1,0,0,0)}}}function n(){let Z=!1,gt=!1,at=null,ft=null,At=null;return{setReversed:function(yt){if(gt!==yt){let Kt=t.get("EXT_clip_control");gt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT);let Se=At;At=null,this.setClear(Se)}gt=yt},getReversed:function(){return gt},setTest:function(yt){yt?nt(s.DEPTH_TEST):lt(s.DEPTH_TEST)},setMask:function(yt){at!==yt&&!Z&&(s.depthMask(yt),at=yt)},setFunc:function(yt){if(gt&&(yt=mx[yt]),ft!==yt){switch(yt){case sc:s.depthFunc(s.NEVER);break;case rc:s.depthFunc(s.ALWAYS);break;case oc:s.depthFunc(s.LESS);break;case Ds:s.depthFunc(s.LEQUAL);break;case ac:s.depthFunc(s.EQUAL);break;case cc:s.depthFunc(s.GEQUAL);break;case lc:s.depthFunc(s.GREATER);break;case hc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=yt}},setLocked:function(yt){Z=yt},setClear:function(yt){At!==yt&&(gt&&(yt=1-yt),s.clearDepth(yt),At=yt)},reset:function(){Z=!1,at=null,ft=null,At=null,gt=!1}}}function i(){let Z=!1,gt=null,at=null,ft=null,At=null,yt=null,Kt=null,Se=null,Re=null;return{setTest:function(de){Z||(de?nt(s.STENCIL_TEST):lt(s.STENCIL_TEST))},setMask:function(de){gt!==de&&!Z&&(s.stencilMask(de),gt=de)},setFunc:function(de,sn,rn){(at!==de||ft!==sn||At!==rn)&&(s.stencilFunc(de,sn,rn),at=de,ft=sn,At=rn)},setOp:function(de,sn,rn){(yt!==de||Kt!==sn||Se!==rn)&&(s.stencilOp(de,sn,rn),yt=de,Kt=sn,Se=rn)},setLocked:function(de){Z=de},setClear:function(de){Re!==de&&(s.clearStencil(de),Re=de)},reset:function(){Z=!1,gt=null,at=null,ft=null,At=null,yt=null,Kt=null,Se=null,Re=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,m=[],d=null,x=!1,g=null,f=null,v=null,y=null,_=null,A=null,M=null,w=new zt(0,0,0),E=0,S=!1,b=null,C=null,N=null,I=null,R=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,L=0,T=s.getParameter(s.VERSION);T.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(T)[1]),P=L>=1):T.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),P=L>=2);let k=null,W={},X=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),Q=new be().fromArray(X),B=new be().fromArray(K);function V(Z,gt,at,ft){let At=new Uint8Array(4),yt=s.createTexture();s.bindTexture(Z,yt),s.texParameteri(Z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<at;Kt++)Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(gt+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return yt}let j={};j[s.TEXTURE_2D]=V(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=V(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=V(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=V(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(s.DEPTH_TEST),o.setFunc(Ds),Ot(!1),Gt(fh),nt(s.CULL_FACE),Y(Li);function nt(Z){h[Z]!==!0&&(s.enable(Z),h[Z]=!0)}function lt(Z){h[Z]!==!1&&(s.disable(Z),h[Z]=!1)}function mt(Z,gt){return u[Z]!==gt?(s.bindFramebuffer(Z,gt),u[Z]=gt,Z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=gt),Z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function ut(Z,gt){let at=m,ft=!1;if(Z){at=p.get(gt),at===void 0&&(at=[],p.set(gt,at));let At=Z.textures;if(at.length!==At.length||at[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,Kt=At.length;yt<Kt;yt++)at[yt]=s.COLOR_ATTACHMENT0+yt;at.length=At.length,ft=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,ft=!0);ft&&s.drawBuffers(at)}function Pt(Z){return d!==Z?(s.useProgram(Z),d=Z,!0):!1}let Ct={[Qi]:s.FUNC_ADD,[Yf]:s.FUNC_SUBTRACT,[Zf]:s.FUNC_REVERSE_SUBTRACT};Ct[$f]=s.MIN,Ct[jf]=s.MAX;let $t={[Jf]:s.ZERO,[Kf]:s.ONE,[Qf]:s.SRC_COLOR,[nc]:s.SRC_ALPHA,[rd]:s.SRC_ALPHA_SATURATE,[id]:s.DST_COLOR,[ed]:s.DST_ALPHA,[td]:s.ONE_MINUS_SRC_COLOR,[ic]:s.ONE_MINUS_SRC_ALPHA,[sd]:s.ONE_MINUS_DST_COLOR,[nd]:s.ONE_MINUS_DST_ALPHA,[od]:s.CONSTANT_COLOR,[ad]:s.ONE_MINUS_CONSTANT_COLOR,[cd]:s.CONSTANT_ALPHA,[ld]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(Z,gt,at,ft,At,yt,Kt,Se,Re,de){if(Z===Li){x===!0&&(lt(s.BLEND),x=!1);return}if(x===!1&&(nt(s.BLEND),x=!0),Z!==qf){if(Z!==g||de!==S){if((f!==Qi||_!==Qi)&&(s.blendEquation(s.FUNC_ADD),f=Qi,_=Qi),de)switch(Z){case Cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Eo:s.blendFunc(s.ONE,s.ONE);break;case dh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ph:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Eo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case dh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ph:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}v=null,y=null,A=null,M=null,w.set(0,0,0),E=0,g=Z,S=de}return}At=At||gt,yt=yt||at,Kt=Kt||ft,(gt!==f||At!==_)&&(s.blendEquationSeparate(Ct[gt],Ct[At]),f=gt,_=At),(at!==v||ft!==y||yt!==A||Kt!==M)&&(s.blendFuncSeparate($t[at],$t[ft],$t[yt],$t[Kt]),v=at,y=ft,A=yt,M=Kt),(Se.equals(w)===!1||Re!==E)&&(s.blendColor(Se.r,Se.g,Se.b,Re),w.copy(Se),E=Re),g=Z,S=!1}function le(Z,gt){Z.side===ze?lt(s.CULL_FACE):nt(s.CULL_FACE);let at=Z.side===en;gt&&(at=!at),Ot(at),Z.blending===Cs&&Z.transparent===!1?Y(Li):Y(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ft=Z.stencilWrite;a.setTest(ft),ft&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),fe(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(Z){b!==Z&&(Z?s.frontFace(s.CW):s.frontFace(s.CCW),b=Z)}function Gt(Z){Z!==Wf?(nt(s.CULL_FACE),Z!==C&&(Z===fh?s.cullFace(s.BACK):Z===Xf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):lt(s.CULL_FACE),C=Z}function kt(Z){Z!==N&&(P&&s.lineWidth(Z),N=Z)}function fe(Z,gt,at){Z?(nt(s.POLYGON_OFFSET_FILL),(I!==gt||R!==at)&&(s.polygonOffset(gt,at),I=gt,R=at)):lt(s.POLYGON_OFFSET_FILL)}function Ht(Z){Z?nt(s.SCISSOR_TEST):lt(s.SCISSOR_TEST)}function O(Z){Z===void 0&&(Z=s.TEXTURE0+F-1),k!==Z&&(s.activeTexture(Z),k=Z)}function D(Z,gt,at){at===void 0&&(k===null?at=s.TEXTURE0+F-1:at=k);let ft=W[at];ft===void 0&&(ft={type:void 0,texture:void 0},W[at]=ft),(ft.type!==Z||ft.texture!==gt)&&(k!==at&&(s.activeTexture(at),k=at),s.bindTexture(Z,gt||j[Z]),ft.type=Z,ft.texture=gt)}function et(){let Z=W[k];Z!==void 0&&Z.type!==void 0&&(s.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ht(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function dt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ct(){try{s.texSubImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Nt(){try{s.texSubImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Tt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function he(){try{s.texStorage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function xt(){try{s.texStorage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Rt(){try{s.texImage2D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Wt(){try{s.texImage3D.apply(s,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function qt(Z){Q.equals(Z)===!1&&(s.scissor(Z.x,Z.y,Z.z,Z.w),Q.copy(Z))}function It(Z){B.equals(Z)===!1&&(s.viewport(Z.x,Z.y,Z.z,Z.w),B.copy(Z))}function ae(Z,gt){let at=c.get(gt);at===void 0&&(at=new WeakMap,c.set(gt,at));let ft=at.get(Z);ft===void 0&&(ft=s.getUniformBlockIndex(gt,Z.name),at.set(Z,ft))}function jt(Z,gt){let ft=c.get(gt).get(Z);l.get(gt)!==ft&&(s.uniformBlockBinding(gt,ft,Z.__bindingPointIndex),l.set(gt,ft))}function Vt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},k=null,W={},u={},p=new WeakMap,m=[],d=null,x=!1,g=null,f=null,v=null,y=null,_=null,A=null,M=null,w=new zt(0,0,0),E=0,S=!1,b=null,C=null,N=null,I=null,R=null,Q.set(0,0,s.canvas.width,s.canvas.height),B.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:lt,bindFramebuffer:mt,drawBuffers:ut,useProgram:Pt,setBlending:Y,setMaterial:le,setFlipSided:Ot,setCullFace:Gt,setLineWidth:kt,setPolygonOffset:fe,setScissorTest:Ht,activeTexture:O,bindTexture:D,unbindTexture:et,compressedTexImage2D:ht,compressedTexImage3D:dt,texImage2D:Rt,texImage3D:Wt,updateUBOMapping:ae,uniformBlockBinding:jt,texStorage2D:he,texStorage3D:xt,texSubImage2D:ct,texSubImage3D:Nt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Tt,scissor:qt,viewport:It,reset:Vt}}function hu(s,t,e,n){let i=xx(n);switch(e){case Iu:return s*t;case Du:return s*t;case zu:return s*t*2;case Rl:return s*t/i.components*i.byteLength;case Cl:return s*t/i.components*i.byteLength;case Uu:return s*t*2/i.components*i.byteLength;case Pl:return s*t*2/i.components*i.byteLength;case Lu:return s*t*3/i.components*i.byteLength;case Vn:return s*t*4/i.components*i.byteLength;case Il:return s*t*4/i.components*i.byteLength;case _o:case Mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mc:case xc:return Math.max(s,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(s,8)*Math.max(t,8)/2;case vc:case yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _c:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case wo:case Uc:case Nc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Nu:case Fc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case kc:case Oc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xx(s){switch(s){case pi:case Ru:return{byteLength:1,components:1};case _r:case Cu:case as:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case ns:case El:case Kn:return{byteLength:4,components:1};case Pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function vx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(O,D){return m?new OffscreenCanvas(O,D):Ro("canvas")}function x(O,D,et){let ht=1,dt=Ht(O);if((dt.width>et||dt.height>et)&&(ht=et/Math.max(dt.width,dt.height)),ht<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ct=Math.floor(ht*dt.width),Nt=Math.floor(ht*dt.height);u===void 0&&(u=d(ct,Nt));let Mt=D?d(ct,Nt):u;return Mt.width=ct,Mt.height=Nt,Mt.getContext("2d").drawImage(O,0,0,ct,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ct+"x"+Nt+")."),Mt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),O;return O}function g(O){return O.generateMipmaps}function f(O){s.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?s.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(O,D,et,ht,dt=!1){if(O!==null){if(s[O]!==void 0)return s[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ct=D;if(D===s.RED&&(et===s.FLOAT&&(ct=s.R32F),et===s.HALF_FLOAT&&(ct=s.R16F),et===s.UNSIGNED_BYTE&&(ct=s.R8)),D===s.RED_INTEGER&&(et===s.UNSIGNED_BYTE&&(ct=s.R8UI),et===s.UNSIGNED_SHORT&&(ct=s.R16UI),et===s.UNSIGNED_INT&&(ct=s.R32UI),et===s.BYTE&&(ct=s.R8I),et===s.SHORT&&(ct=s.R16I),et===s.INT&&(ct=s.R32I)),D===s.RG&&(et===s.FLOAT&&(ct=s.RG32F),et===s.HALF_FLOAT&&(ct=s.RG16F),et===s.UNSIGNED_BYTE&&(ct=s.RG8)),D===s.RG_INTEGER&&(et===s.UNSIGNED_BYTE&&(ct=s.RG8UI),et===s.UNSIGNED_SHORT&&(ct=s.RG16UI),et===s.UNSIGNED_INT&&(ct=s.RG32UI),et===s.BYTE&&(ct=s.RG8I),et===s.SHORT&&(ct=s.RG16I),et===s.INT&&(ct=s.RG32I)),D===s.RGB_INTEGER&&(et===s.UNSIGNED_BYTE&&(ct=s.RGB8UI),et===s.UNSIGNED_SHORT&&(ct=s.RGB16UI),et===s.UNSIGNED_INT&&(ct=s.RGB32UI),et===s.BYTE&&(ct=s.RGB8I),et===s.SHORT&&(ct=s.RGB16I),et===s.INT&&(ct=s.RGB32I)),D===s.RGBA_INTEGER&&(et===s.UNSIGNED_BYTE&&(ct=s.RGBA8UI),et===s.UNSIGNED_SHORT&&(ct=s.RGBA16UI),et===s.UNSIGNED_INT&&(ct=s.RGBA32UI),et===s.BYTE&&(ct=s.RGBA8I),et===s.SHORT&&(ct=s.RGBA16I),et===s.INT&&(ct=s.RGBA32I)),D===s.RGB&&et===s.UNSIGNED_INT_5_9_9_9_REV&&(ct=s.RGB9_E5),D===s.RGBA){let Nt=dt?qo:pe.getTransfer(ht);et===s.FLOAT&&(ct=s.RGBA32F),et===s.HALF_FLOAT&&(ct=s.RGBA16F),et===s.UNSIGNED_BYTE&&(ct=Nt===ve?s.SRGB8_ALPHA8:s.RGBA8),et===s.UNSIGNED_SHORT_4_4_4_4&&(ct=s.RGBA4),et===s.UNSIGNED_SHORT_5_5_5_1&&(ct=s.RGB5_A1)}return(ct===s.R16F||ct===s.R32F||ct===s.RG16F||ct===s.RG32F||ct===s.RGBA16F||ct===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(O,D){let et;return O?D===null||D===ns||D===Ns?et=s.DEPTH24_STENCIL8:D===Kn?et=s.DEPTH32F_STENCIL8:D===_r&&(et=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ns||D===Ns?et=s.DEPTH_COMPONENT24:D===Kn?et=s.DEPTH_COMPONENT32F:D===_r&&(et=s.DEPTH_COMPONENT16),et}function A(O,D){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==En&&O.minFilter!==Jn?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function M(O){let D=O.target;D.removeEventListener("dispose",M),E(D),D.isVideoTexture&&h.delete(D)}function w(O){let D=O.target;D.removeEventListener("dispose",w),b(D)}function E(O){let D=n.get(O);if(D.__webglInit===void 0)return;let et=O.source,ht=p.get(et);if(ht){let dt=ht[D.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&S(O),Object.keys(ht).length===0&&p.delete(et)}n.remove(O)}function S(O){let D=n.get(O);s.deleteTexture(D.__webglTexture);let et=O.source,ht=p.get(et);delete ht[D.__cacheKey],o.memory.textures--}function b(O){let D=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(D.__webglFramebuffer[ht]))for(let dt=0;dt<D.__webglFramebuffer[ht].length;dt++)s.deleteFramebuffer(D.__webglFramebuffer[ht][dt]);else s.deleteFramebuffer(D.__webglFramebuffer[ht]);D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer[ht])}else{if(Array.isArray(D.__webglFramebuffer))for(let ht=0;ht<D.__webglFramebuffer.length;ht++)s.deleteFramebuffer(D.__webglFramebuffer[ht]);else s.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&s.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&s.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ht=0;ht<D.__webglColorRenderbuffer.length;ht++)D.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(D.__webglColorRenderbuffer[ht]);D.__webglDepthRenderbuffer&&s.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let et=O.textures;for(let ht=0,dt=et.length;ht<dt;ht++){let ct=n.get(et[ht]);ct.__webglTexture&&(s.deleteTexture(ct.__webglTexture),o.memory.textures--),n.remove(et[ht])}n.remove(O)}let C=0;function N(){C=0}function I(){let O=C;return O>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+i.maxTextures),C+=1,O}function R(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function F(O,D){let et=n.get(O);if(O.isVideoTexture&&kt(O),O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){let ht=O.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(et,O,D);return}}e.bindTexture(s.TEXTURE_2D,et.__webglTexture,s.TEXTURE0+D)}function P(O,D){let et=n.get(O);if(O.version>0&&et.__version!==O.version){B(et,O,D);return}e.bindTexture(s.TEXTURE_2D_ARRAY,et.__webglTexture,s.TEXTURE0+D)}function L(O,D){let et=n.get(O);if(O.version>0&&et.__version!==O.version){B(et,O,D);return}e.bindTexture(s.TEXTURE_3D,et.__webglTexture,s.TEXTURE0+D)}function T(O,D){let et=n.get(O);if(O.version>0&&et.__version!==O.version){V(et,O,D);return}e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture,s.TEXTURE0+D)}let k={[di]:s.REPEAT,[li]:s.CLAMP_TO_EDGE,[dc]:s.MIRRORED_REPEAT},W={[En]:s.NEAREST,[vd]:s.NEAREST_MIPMAP_NEAREST,[Wr]:s.NEAREST_MIPMAP_LINEAR,[Jn]:s.LINEAR,[wa]:s.LINEAR_MIPMAP_NEAREST,[hi]:s.LINEAR_MIPMAP_LINEAR},X={[Md]:s.NEVER,[Ad]:s.ALWAYS,[bd]:s.LESS,[Fu]:s.LEQUAL,[Sd]:s.EQUAL,[Td]:s.GEQUAL,[wd]:s.GREATER,[Ed]:s.NOTEQUAL};function K(O,D){if(D.type===Kn&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===Jn||D.magFilter===wa||D.magFilter===Wr||D.magFilter===hi||D.minFilter===Jn||D.minFilter===wa||D.minFilter===Wr||D.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(O,s.TEXTURE_WRAP_S,k[D.wrapS]),s.texParameteri(O,s.TEXTURE_WRAP_T,k[D.wrapT]),(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)&&s.texParameteri(O,s.TEXTURE_WRAP_R,k[D.wrapR]),s.texParameteri(O,s.TEXTURE_MAG_FILTER,W[D.magFilter]),s.texParameteri(O,s.TEXTURE_MIN_FILTER,W[D.minFilter]),D.compareFunction&&(s.texParameteri(O,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(O,s.TEXTURE_COMPARE_FUNC,X[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===En||D.minFilter!==Wr&&D.minFilter!==hi||D.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(O,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function Q(O,D){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",M));let ht=D.source,dt=p.get(ht);dt===void 0&&(dt={},p.set(ht,dt));let ct=R(D);if(ct!==O.__cacheKey){dt[ct]===void 0&&(dt[ct]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,et=!0),dt[ct].usedTimes++;let Nt=dt[O.__cacheKey];Nt!==void 0&&(dt[O.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(D)),O.__cacheKey=ct,O.__webglTexture=dt[ct].texture}return et}function B(O,D,et){let ht=s.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ht=s.TEXTURE_3D);let dt=Q(O,D),ct=D.source;e.bindTexture(ht,O.__webglTexture,s.TEXTURE0+et);let Nt=n.get(ct);if(ct.version!==Nt.__version||dt===!0){e.activeTexture(s.TEXTURE0+et);let Mt=pe.getPrimaries(pe.workingColorSpace),Tt=D.colorSpace===Ii?null:pe.getPrimaries(D.colorSpace),he=D.colorSpace===Ii||Mt===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let xt=x(D.image,!1,i.maxTextureSize);xt=fe(D,xt);let Rt=r.convert(D.format,D.colorSpace),Wt=r.convert(D.type),qt=y(D.internalFormat,Rt,Wt,D.colorSpace,D.isVideoTexture);K(ht,D);let It,ae=D.mipmaps,jt=D.isVideoTexture!==!0,Vt=Nt.__version===void 0||dt===!0,Z=ct.dataReady,gt=A(D,xt);if(D.isDepthTexture)qt=_(D.format===Fs,D.type),Vt&&(jt?e.texStorage2D(s.TEXTURE_2D,1,qt,xt.width,xt.height):e.texImage2D(s.TEXTURE_2D,0,qt,xt.width,xt.height,0,Rt,Wt,null));else if(D.isDataTexture)if(ae.length>0){jt&&Vt&&e.texStorage2D(s.TEXTURE_2D,gt,qt,ae[0].width,ae[0].height);for(let at=0,ft=ae.length;at<ft;at++)It=ae[at],jt?Z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,It.width,It.height,Rt,Wt,It.data):e.texImage2D(s.TEXTURE_2D,at,qt,It.width,It.height,0,Rt,Wt,It.data);D.generateMipmaps=!1}else jt?(Vt&&e.texStorage2D(s.TEXTURE_2D,gt,qt,xt.width,xt.height),Z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt.width,xt.height,Rt,Wt,xt.data)):e.texImage2D(s.TEXTURE_2D,0,qt,xt.width,xt.height,0,Rt,Wt,xt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){jt&&Vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,qt,ae[0].width,ae[0].height,xt.depth);for(let at=0,ft=ae.length;at<ft;at++)if(It=ae[at],D.format!==Vn)if(Rt!==null)if(jt){if(Z)if(D.layerUpdates.size>0){let At=hu(It.width,It.height,D.format,D.type);for(let yt of D.layerUpdates){let Kt=It.data.subarray(yt*At/It.data.BYTES_PER_ELEMENT,(yt+1)*At/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,yt,It.width,It.height,1,Rt,Kt)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,It.width,It.height,xt.depth,Rt,It.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,qt,It.width,It.height,xt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?Z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,It.width,It.height,xt.depth,Rt,Wt,It.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,qt,It.width,It.height,xt.depth,0,Rt,Wt,It.data)}else{jt&&Vt&&e.texStorage2D(s.TEXTURE_2D,gt,qt,ae[0].width,ae[0].height);for(let at=0,ft=ae.length;at<ft;at++)It=ae[at],D.format!==Vn?Rt!==null?jt?Z&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,It.width,It.height,Rt,It.data):e.compressedTexImage2D(s.TEXTURE_2D,at,qt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?Z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,It.width,It.height,Rt,Wt,It.data):e.texImage2D(s.TEXTURE_2D,at,qt,It.width,It.height,0,Rt,Wt,It.data)}else if(D.isDataArrayTexture)if(jt){if(Vt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,qt,xt.width,xt.height,xt.depth),Z)if(D.layerUpdates.size>0){let at=hu(xt.width,xt.height,D.format,D.type);for(let ft of D.layerUpdates){let At=xt.data.subarray(ft*at/xt.data.BYTES_PER_ELEMENT,(ft+1)*at/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ft,xt.width,xt.height,1,Rt,Wt,At)}D.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Rt,Wt,xt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,qt,xt.width,xt.height,xt.depth,0,Rt,Wt,xt.data);else if(D.isData3DTexture)jt?(Vt&&e.texStorage3D(s.TEXTURE_3D,gt,qt,xt.width,xt.height,xt.depth),Z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Rt,Wt,xt.data)):e.texImage3D(s.TEXTURE_3D,0,qt,xt.width,xt.height,xt.depth,0,Rt,Wt,xt.data);else if(D.isFramebufferTexture){if(Vt)if(jt)e.texStorage2D(s.TEXTURE_2D,gt,qt,xt.width,xt.height);else{let at=xt.width,ft=xt.height;for(let At=0;At<gt;At++)e.texImage2D(s.TEXTURE_2D,At,qt,at,ft,0,Rt,Wt,null),at>>=1,ft>>=1}}else if(ae.length>0){if(jt&&Vt){let at=Ht(ae[0]);e.texStorage2D(s.TEXTURE_2D,gt,qt,at.width,at.height)}for(let at=0,ft=ae.length;at<ft;at++)It=ae[at],jt?Z&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Rt,Wt,It):e.texImage2D(s.TEXTURE_2D,at,qt,Rt,Wt,It);D.generateMipmaps=!1}else if(jt){if(Vt){let at=Ht(xt);e.texStorage2D(s.TEXTURE_2D,gt,qt,at.width,at.height)}Z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Rt,Wt,xt)}else e.texImage2D(s.TEXTURE_2D,0,qt,Rt,Wt,xt);g(D)&&f(ht),Nt.__version=ct.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function V(O,D,et){if(D.image.length!==6)return;let ht=Q(O,D),dt=D.source;e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+et);let ct=n.get(dt);if(dt.version!==ct.__version||ht===!0){e.activeTexture(s.TEXTURE0+et);let Nt=pe.getPrimaries(pe.workingColorSpace),Mt=D.colorSpace===Ii?null:pe.getPrimaries(D.colorSpace),Tt=D.colorSpace===Ii||Nt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,D.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,D.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let he=D.isCompressedTexture||D.image[0].isCompressedTexture,xt=D.image[0]&&D.image[0].isDataTexture,Rt=[];for(let ft=0;ft<6;ft++)!he&&!xt?Rt[ft]=x(D.image[ft],!0,i.maxCubemapSize):Rt[ft]=xt?D.image[ft].image:D.image[ft],Rt[ft]=fe(D,Rt[ft]);let Wt=Rt[0],qt=r.convert(D.format,D.colorSpace),It=r.convert(D.type),ae=y(D.internalFormat,qt,It,D.colorSpace),jt=D.isVideoTexture!==!0,Vt=ct.__version===void 0||ht===!0,Z=dt.dataReady,gt=A(D,Wt);K(s.TEXTURE_CUBE_MAP,D);let at;if(he){jt&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,ae,Wt.width,Wt.height);for(let ft=0;ft<6;ft++){at=Rt[ft].mipmaps;for(let At=0;At<at.length;At++){let yt=at[At];D.format!==Vn?qt!==null?jt?Z&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At,0,0,yt.width,yt.height,qt,yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At,ae,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At,0,0,yt.width,yt.height,qt,It,yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At,ae,yt.width,yt.height,0,qt,It,yt.data)}}}else{if(at=D.mipmaps,jt&&Vt){at.length>0&&gt++;let ft=Ht(Rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,ae,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(xt){jt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Rt[ft].width,Rt[ft].height,qt,It,Rt[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ae,Rt[ft].width,Rt[ft].height,0,qt,It,Rt[ft].data);for(let At=0;At<at.length;At++){let Kt=at[At].image[ft].image;jt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At+1,0,0,Kt.width,Kt.height,qt,It,Kt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At+1,ae,Kt.width,Kt.height,0,qt,It,Kt.data)}}else{jt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,qt,It,Rt[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ae,qt,It,Rt[ft]);for(let At=0;At<at.length;At++){let yt=at[At];jt?Z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At+1,0,0,qt,It,yt.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At+1,ae,qt,It,yt.image[ft])}}}g(D)&&f(s.TEXTURE_CUBE_MAP),ct.__version=dt.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function j(O,D,et,ht,dt,ct){let Nt=r.convert(et.format,et.colorSpace),Mt=r.convert(et.type),Tt=y(et.internalFormat,Nt,Mt,et.colorSpace),he=n.get(D),xt=n.get(et);if(xt.__renderTarget=D,!he.__hasExternalTextures){let Rt=Math.max(1,D.width>>ct),Wt=Math.max(1,D.height>>ct);dt===s.TEXTURE_3D||dt===s.TEXTURE_2D_ARRAY?e.texImage3D(dt,ct,Tt,Rt,Wt,D.depth,0,Nt,Mt,null):e.texImage2D(dt,ct,Tt,Rt,Wt,0,Nt,Mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,O),Gt(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,dt,xt.__webglTexture,0,Ot(D)):(dt===s.TEXTURE_2D||dt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,dt,xt.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(O,D,et){if(s.bindRenderbuffer(s.RENDERBUFFER,O),D.depthBuffer){let ht=D.depthTexture,dt=ht&&ht.isDepthTexture?ht.type:null,ct=_(D.stencilBuffer,dt),Nt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=Ot(D);Gt(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Mt,ct,D.width,D.height):et?s.renderbufferStorageMultisample(s.RENDERBUFFER,Mt,ct,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,ct,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Nt,s.RENDERBUFFER,O)}else{let ht=D.textures;for(let dt=0;dt<ht.length;dt++){let ct=ht[dt],Nt=r.convert(ct.format,ct.colorSpace),Mt=r.convert(ct.type),Tt=y(ct.internalFormat,Nt,Mt,ct.colorSpace),he=Ot(D);et&&Gt(D)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,Tt,D.width,D.height):Gt(D)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,Tt,D.width,D.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,D.width,D.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function lt(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(D.depthTexture);ht.__renderTarget=D,(!ht.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),F(D.depthTexture,0);let dt=ht.__webglTexture,ct=Ot(D);if(D.depthTexture.format===Ps)Gt(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,dt,0);else if(D.depthTexture.format===Fs)Gt(D)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function mt(O){let D=n.get(O),et=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){let ht=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ht){let dt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ht.removeEventListener("dispose",dt)};ht.addEventListener("dispose",dt),D.__depthDisposeCallback=dt}D.__boundDepthTexture=ht}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");lt(D.__webglFramebuffer,O)}else if(et){D.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer[ht]),D.__webglDepthbuffer[ht]===void 0)D.__webglDepthbuffer[ht]=s.createRenderbuffer(),nt(D.__webglDepthbuffer[ht],O,!1);else{let dt=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=D.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=s.createRenderbuffer(),nt(D.__webglDepthbuffer,O,!1);else{let ht=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=D.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(O,D,et){let ht=n.get(O);D!==void 0&&j(ht.__webglFramebuffer,O,O.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),et!==void 0&&mt(O)}function Pt(O){let D=O.texture,et=n.get(O),ht=n.get(D);O.addEventListener("dispose",w);let dt=O.textures,ct=O.isWebGLCubeRenderTarget===!0,Nt=dt.length>1;if(Nt||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=D.version,o.memory.textures++),ct){et.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(D.mipmaps&&D.mipmaps.length>0){et.__webglFramebuffer[Mt]=[];for(let Tt=0;Tt<D.mipmaps.length;Tt++)et.__webglFramebuffer[Mt][Tt]=s.createFramebuffer()}else et.__webglFramebuffer[Mt]=s.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){et.__webglFramebuffer=[];for(let Mt=0;Mt<D.mipmaps.length;Mt++)et.__webglFramebuffer[Mt]=s.createFramebuffer()}else et.__webglFramebuffer=s.createFramebuffer();if(Nt)for(let Mt=0,Tt=dt.length;Mt<Tt;Mt++){let he=n.get(dt[Mt]);he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture(),o.memory.textures++)}if(O.samples>0&&Gt(O)===!1){et.__webglMultisampledFramebuffer=s.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let Mt=0;Mt<dt.length;Mt++){let Tt=dt[Mt];et.__webglColorRenderbuffer[Mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,et.__webglColorRenderbuffer[Mt]);let he=r.convert(Tt.format,Tt.colorSpace),xt=r.convert(Tt.type),Rt=y(Tt.internalFormat,he,xt,Tt.colorSpace,O.isXRRenderTarget===!0),Wt=Ot(O);s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,Rt,O.width,O.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,et.__webglColorRenderbuffer[Mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(et.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),K(s.TEXTURE_CUBE_MAP,D);for(let Mt=0;Mt<6;Mt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Tt=0;Tt<D.mipmaps.length;Tt++)j(et.__webglFramebuffer[Mt][Tt],O,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Tt);else j(et.__webglFramebuffer[Mt],O,D,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);g(D)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Mt=0,Tt=dt.length;Mt<Tt;Mt++){let he=dt[Mt],xt=n.get(he);e.bindTexture(s.TEXTURE_2D,xt.__webglTexture),K(s.TEXTURE_2D,he),j(et.__webglFramebuffer,O,he,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,0),g(he)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let Mt=s.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Mt=O.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ht.__webglTexture),K(Mt,D),D.mipmaps&&D.mipmaps.length>0)for(let Tt=0;Tt<D.mipmaps.length;Tt++)j(et.__webglFramebuffer[Tt],O,D,s.COLOR_ATTACHMENT0,Mt,Tt);else j(et.__webglFramebuffer,O,D,s.COLOR_ATTACHMENT0,Mt,0);g(D)&&f(Mt),e.unbindTexture()}O.depthBuffer&&mt(O)}function Ct(O){let D=O.textures;for(let et=0,ht=D.length;et<ht;et++){let dt=D[et];if(g(dt)){let ct=v(O),Nt=n.get(dt).__webglTexture;e.bindTexture(ct,Nt),f(ct),e.unbindTexture()}}}let $t=[],Y=[];function le(O){if(O.samples>0){if(Gt(O)===!1){let D=O.textures,et=O.width,ht=O.height,dt=s.COLOR_BUFFER_BIT,ct=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Nt=n.get(O),Mt=D.length>1;if(Mt)for(let Tt=0;Tt<D.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Tt=0;Tt<D.length;Tt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(dt|=s.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(dt|=s.STENCIL_BUFFER_BIT)),Mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[Tt]);let he=n.get(D[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,et,ht,0,0,et,ht,dt,s.NEAREST),l===!0&&($t.length=0,Y.length=0,$t.push(s.COLOR_ATTACHMENT0+Tt),O.depthBuffer&&O.resolveDepthBuffer===!1&&($t.push(ct),Y.push(ct),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Y)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Mt)for(let Tt=0;Tt<D.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Nt.__webglColorRenderbuffer[Tt]);let he=n.get(D[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Nt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,he,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let D=O.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[D])}}}function Ot(O){return Math.min(i.maxSamples,O.samples)}function Gt(O){let D=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function kt(O){let D=o.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function fe(O,D){let et=O.colorSpace,ht=O.format,dt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==qs&&et!==Ii&&(pe.getTransfer(et)===ve?(ht!==Vn||dt!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),D}function Ht(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=N,this.setTexture2D=F,this.setTexture2DArray=P,this.setTexture3D=L,this.setTextureCube=T,this.rebindTextures=ut,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Gt}function yx(s,t){function e(n,i=Ii){let r,o=pe.getTransfer(i);if(n===pi)return s.UNSIGNED_BYTE;if(n===Tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return s.BYTE;if(n===Cu)return s.SHORT;if(n===_r)return s.UNSIGNED_SHORT;if(n===El)return s.INT;if(n===ns)return s.UNSIGNED_INT;if(n===Kn)return s.FLOAT;if(n===as)return s.HALF_FLOAT;if(n===Iu)return s.ALPHA;if(n===Lu)return s.RGB;if(n===Vn)return s.RGBA;if(n===Du)return s.LUMINANCE;if(n===zu)return s.LUMINANCE_ALPHA;if(n===Ps)return s.DEPTH_COMPONENT;if(n===Fs)return s.DEPTH_STENCIL;if(n===Rl)return s.RED;if(n===Cl)return s.RED_INTEGER;if(n===Uu)return s.RG;if(n===Pl)return s.RG_INTEGER;if(n===Il)return s.RGBA_INTEGER;if(n===_o||n===Mo||n===bo||n===So)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===yc||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===yc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_c)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Uc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nu||n===Fc||n===kc||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var tl=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,d=.005;c.inputState.pinching&&p>m+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`,el=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new xn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:Mx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends Ui{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,m=null,d=null,x=new el,g=e.getContextAttributes(),f=null,v=null,y=[],_=[],A=new ne,M=null,w=new an;w.viewport=new be;let E=new an;E.viewport=new be;let S=[w,E],b=new tl,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let V=y[B];return V===void 0&&(V=new yr,y[B]=V),V.getTargetRaySpace()},this.getControllerGrip=function(B){let V=y[B];return V===void 0&&(V=new yr,y[B]=V),V.getGripSpace()},this.getHand=function(B){let V=y[B];return V===void 0&&(V=new yr,y[B]=V),V.getHandSpace()};function I(B){let V=_.indexOf(B.inputSource);if(V===-1)return;let j=y[V];j!==void 0&&(j.update(B.inputSource,B.frame,c||o),j.dispatchEvent({type:B.type,data:B.inputSource}))}function R(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",F);for(let B=0;B<y.length;B++){let V=_[B];V!==null&&(_[B]=null,y[B].disconnect(V))}C=null,N=null,x.reset(),t.setRenderTarget(f),m=null,p=null,u=null,i=null,v=null,Q.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",R),i.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){let V={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,V),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Gn(m.framebufferWidth,m.framebufferHeight,{format:Vn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let V=null,j=null,nt=null;g.depth&&(nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=g.stencil?Fs:Ps,j=g.stencil?Ns:ns);let lt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=new XRWebGLBinding(i,e),p=u.createProjectionLayer(lt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Gn(p.textureWidth,p.textureHeight,{format:Vn,type:pi,depthTexture:new Uo(p.textureWidth,p.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Q.setContext(i),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(B){for(let V=0;V<B.removed.length;V++){let j=B.removed[V],nt=_.indexOf(j);nt>=0&&(_[nt]=null,y[nt].disconnect(j))}for(let V=0;V<B.added.length;V++){let j=B.added[V],nt=_.indexOf(j);if(nt===-1){for(let mt=0;mt<y.length;mt++)if(mt>=_.length){_.push(j),nt=mt;break}else if(_[mt]===null){_[mt]=j,nt=mt;break}if(nt===-1)break}let lt=y[nt];lt&&lt.connect(j)}}let P=new q,L=new q;function T(B,V,j){P.setFromMatrixPosition(V.matrixWorld),L.setFromMatrixPosition(j.matrixWorld);let nt=P.distanceTo(L),lt=V.projectionMatrix.elements,mt=j.projectionMatrix.elements,ut=lt[14]/(lt[10]-1),Pt=lt[14]/(lt[10]+1),Ct=(lt[9]+1)/lt[5],$t=(lt[9]-1)/lt[5],Y=(lt[8]-1)/lt[0],le=(mt[8]+1)/mt[0],Ot=ut*Y,Gt=ut*le,kt=nt/(-Y+le),fe=kt*-Y;if(V.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(fe),B.translateZ(kt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),lt[10]===-1)B.projectionMatrix.copy(V.projectionMatrix),B.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let Ht=ut+kt,O=Pt+kt,D=Ot-fe,et=Gt+(nt-fe),ht=Ct*Pt/O*Ht,dt=$t*Pt/O*Ht;B.projectionMatrix.makePerspective(D,et,ht,dt,Ht,O),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function k(B,V){V===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(V.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let V=B.near,j=B.far;x.texture!==null&&(x.depthNear>0&&(V=x.depthNear),x.depthFar>0&&(j=x.depthFar)),b.near=E.near=w.near=V,b.far=E.far=w.far=j,(C!==b.near||N!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,N=b.far),w.layers.mask=B.layers.mask|2,E.layers.mask=B.layers.mask|4,b.layers.mask=w.layers.mask|E.layers.mask;let nt=B.parent,lt=b.cameras;k(b,nt);for(let mt=0;mt<lt.length;mt++)k(lt[mt],nt);lt.length===2?T(b,w,E):b.projectionMatrix.copy(w.projectionMatrix),W(B,b,nt)};function W(B,V,j){j===null?B.matrix.copy(V.matrixWorld):(B.matrix.copy(j.matrixWorld),B.matrix.invert(),B.matrix.multiply(V.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(V.projectionMatrix),B.projectionMatrixInverse.copy(V.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Hc*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let X=null;function K(B,V){if(h=V.getViewerPose(c||o),d=V,h!==null){let j=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let nt=!1;j.length!==b.cameras.length&&(b.cameras.length=0,nt=!0);for(let mt=0;mt<j.length;mt++){let ut=j[mt],Pt=null;if(m!==null)Pt=m.getViewport(ut);else{let $t=u.getViewSubImage(p,ut);Pt=$t.viewport,mt===0&&(t.setRenderTargetTextures(v,$t.colorTexture,p.ignoreDepthValues?void 0:$t.depthStencilTexture),t.setRenderTarget(v))}let Ct=S[mt];Ct===void 0&&(Ct=new an,Ct.layers.enable(mt),Ct.viewport=new be,S[mt]=Ct),Ct.matrix.fromArray(ut.transform.matrix),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.projectionMatrix.fromArray(ut.projectionMatrix),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert(),Ct.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),mt===0&&(b.matrix.copy(Ct.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),nt===!0&&b.cameras.push(Ct)}let lt=i.enabledFeatures;if(lt&&lt.includes("depth-sensing")){let mt=u.getDepthInformation(j[0]);mt&&mt.isValid&&mt.texture&&x.init(t,mt,i.renderState)}}for(let j=0;j<y.length;j++){let nt=_[j],lt=y[j];nt!==null&&lt!==void 0&&lt.update(nt,V,c||o)}X&&X(B,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),d=null}let Q=new Vu;Q.setAnimationLoop(K),this.setAnimationLoop=function(B){X=B},this.dispose=function(){}}},Ji=new Xe,Sx=new ie;function wx(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Hu(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,v,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,_)):f.isMeshMatcapMaterial?(r(g,f),d(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,v,y):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===en&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===en&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let v=t.get(f),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,Ji.copy(_),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(Ji)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,y){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=y*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let v=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ex(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(d(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",g));let A=y.program;n.updateUBOMapping(v,A);let M=t.render.frame;r[v.id]!==M&&(p(v),r[v.id]=M)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),A=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let y=i[v.id],_=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,w=_.length;M<w;M++){let E=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,b=E.length;S<b;S++){let C=E[S];if(m(C,M,S,A)===!0){let N=C.__offset,I=Array.isArray(C.value)?C.value:[C.value],R=0;for(let F=0;F<I.length;F++){let P=I[F],L=x(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,s.bufferSubData(s.UNIFORM_BUFFER,N+R,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,R),R+=L.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(v,y,_,A){let M=v.value,w=y+"_"+_;if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:A[w]=M.clone(),!0;{let E=A[w];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[w]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function d(v){let y=v.uniforms,_=0,A=16;for(let w=0,E=y.length;w<E;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,C=S.length;b<C;b++){let N=S[b],I=Array.isArray(N.value)?N.value:[N.value];for(let R=0,F=I.length;R<F;R++){let P=I[R],L=x(P),T=_%A,k=T%L.boundary,W=T+k;_+=k,W!==0&&A-W<L.storage&&(_+=A-W),N.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=L.storage}}}let M=_%A;return M>0&&(_+=A-M),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function f(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}var No=class{constructor(t={}){let{canvas:e=Cd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let d=new Uint32Array(4),x=new Int32Array(4),g=null,f=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this.toneMapping=Di,this.toneMappingExposure=1;let _=this,A=!1,M=0,w=0,E=null,S=-1,b=null,C=new be,N=new be,I=null,R=new zt(0),F=0,P=e.width,L=e.height,T=1,k=null,W=null,X=new be(0,0,P,L),K=new be(0,0,P,L),Q=!1,B=new br,V=!1,j=!1,nt=new ie,lt=new ie,mt=new q,ut=new be,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function $t(){return E===null?T:1}let Y=n;function le(U,$){return e.getContext(U,$)}try{let U={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ml}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",yt,!1),Y===null){let $="webgl2";if(Y=le($,U),Y===null)throw le($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Ot,Gt,kt,fe,Ht,O,D,et,ht,dt,ct,Nt,Mt,Tt,he,xt,Rt,Wt,qt,It,ae,jt,Vt,Z;function gt(){Ot=new Hm(Y),Ot.init(),jt=new yx(Y,Ot),Gt=new Um(Y,Ot,t,jt),kt=new gx(Y,Ot),Gt.reverseDepthBuffer&&p&&kt.buffers.depth.setReversed(!0),fe=new Wm(Y),Ht=new ix,O=new vx(Y,Ot,kt,Ht,Gt,jt,fe),D=new Fm(_),et=new Bm(_),ht=new Jd(Y),Vt=new Dm(Y,ht),dt=new Vm(Y,ht,fe,Vt),ct=new qm(Y,dt,ht,fe),qt=new Xm(Y,Gt,O),xt=new Nm(Ht),Nt=new nx(_,D,et,Ot,Gt,Vt,xt),Mt=new wx(_,Ht),Tt=new rx,he=new ux(Ot),Wt=new Lm(_,D,et,kt,ct,m,l),Rt=new px(_,ct,Gt),Z=new Ex(Y,fe,Gt,kt),It=new zm(Y,Ot,fe),ae=new Gm(Y,Ot,fe),fe.programs=Nt.programs,_.capabilities=Gt,_.extensions=Ot,_.properties=Ht,_.renderLists=Tt,_.shadowMap=Rt,_.state=kt,_.info=fe}gt();let at=new nl(_,Y);this.xr=at,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let U=Ot.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Ot.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(U){U!==void 0&&(T=U,this.setSize(P,L,!1))},this.getSize=function(U){return U.set(P,L)},this.setSize=function(U,$,ot=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=U,L=$,e.width=Math.floor(U*T),e.height=Math.floor($*T),ot===!0&&(e.style.width=U+"px",e.style.height=$+"px"),this.setViewport(0,0,U,$)},this.getDrawingBufferSize=function(U){return U.set(P*T,L*T).floor()},this.setDrawingBufferSize=function(U,$,ot){P=U,L=$,T=ot,e.width=Math.floor(U*ot),e.height=Math.floor($*ot),this.setViewport(0,0,U,$)},this.getCurrentViewport=function(U){return U.copy(C)},this.getViewport=function(U){return U.copy(X)},this.setViewport=function(U,$,ot,st){U.isVector4?X.set(U.x,U.y,U.z,U.w):X.set(U,$,ot,st),kt.viewport(C.copy(X).multiplyScalar(T).round())},this.getScissor=function(U){return U.copy(K)},this.setScissor=function(U,$,ot,st){U.isVector4?K.set(U.x,U.y,U.z,U.w):K.set(U,$,ot,st),kt.scissor(N.copy(K).multiplyScalar(T).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(U){kt.setScissorTest(Q=U)},this.setOpaqueSort=function(U){k=U},this.setTransparentSort=function(U){W=U},this.getClearColor=function(U){return U.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor.apply(Wt,arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha.apply(Wt,arguments)},this.clear=function(U=!0,$=!0,ot=!0){let st=0;if(U){let J=!1;if(E!==null){let vt=E.texture.format;J=vt===Il||vt===Pl||vt===Cl}if(J){let vt=E.texture.type,St=vt===pi||vt===ns||vt===_r||vt===Ns||vt===Tl||vt===Al,Lt=Wt.getClearColor(),Ut=Wt.getClearAlpha(),Yt=Lt.r,Qt=Lt.g,Ft=Lt.b;St?(d[0]=Yt,d[1]=Qt,d[2]=Ft,d[3]=Ut,Y.clearBufferuiv(Y.COLOR,0,d)):(x[0]=Yt,x[1]=Qt,x[2]=Ft,x[3]=Ut,Y.clearBufferiv(Y.COLOR,0,x))}else st|=Y.COLOR_BUFFER_BIT}$&&(st|=Y.DEPTH_BUFFER_BIT),ot&&(st|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Tt.dispose(),he.dispose(),Ht.dispose(),D.dispose(),et.dispose(),ct.dispose(),Vt.dispose(),Z.dispose(),Nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",ti),at.removeEventListener("sessionend",ir),fn.stop()};function ft(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let U=fe.autoReset,$=Rt.enabled,ot=Rt.autoUpdate,st=Rt.needsUpdate,J=Rt.type;gt(),fe.autoReset=U,Rt.enabled=$,Rt.autoUpdate=ot,Rt.needsUpdate=st,Rt.type=J}function yt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Kt(U){let $=U.target;$.removeEventListener("dispose",Kt),Se($)}function Se(U){Re(U),Ht.remove(U)}function Re(U){let $=Ht.get(U).programs;$!==void 0&&($.forEach(function(ot){Nt.releaseProgram(ot)}),U.isShaderMaterial&&Nt.releaseShaderCache(U))}this.renderBufferDirect=function(U,$,ot,st,J,vt){$===null&&($=Pt);let St=J.isMesh&&J.matrixWorld.determinant()<0,Lt=Vr(U,$,ot,st,J);kt.setMaterial(st,St);let Ut=ot.index,Yt=1;if(st.wireframe===!0){if(Ut=dt.getWireframeAttribute(ot),Ut===void 0)return;Yt=2}let Qt=ot.drawRange,Ft=ot.attributes.position,ce=Qt.start*Yt,me=(Qt.start+Qt.count)*Yt;vt!==null&&(ce=Math.max(ce,vt.start*Yt),me=Math.min(me,(vt.start+vt.count)*Yt)),Ut!==null?(ce=Math.max(ce,0),me=Math.min(me,Ut.count)):Ft!=null&&(ce=Math.max(ce,0),me=Math.min(me,Ft.count));let ge=me-ce;if(ge<0||ge===1/0)return;Vt.setup(J,st,Lt,ot,Ut);let Ye,Jt=It;if(Ut!==null&&(Ye=ht.get(Ut),Jt=ae,Jt.setIndex(Ye)),J.isMesh)st.wireframe===!0?(kt.setLineWidth(st.wireframeLinewidth*$t()),Jt.setMode(Y.LINES)):Jt.setMode(Y.TRIANGLES);else if(J.isLine){let Bt=st.linewidth;Bt===void 0&&(Bt=1),kt.setLineWidth(Bt*$t()),J.isLineSegments?Jt.setMode(Y.LINES):J.isLineLoop?Jt.setMode(Y.LINE_LOOP):Jt.setMode(Y.LINE_STRIP)}else J.isPoints?Jt.setMode(Y.POINTS):J.isSprite&&Jt.setMode(Y.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Jt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))Jt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Bt=J._multiDrawStarts,Je=J._multiDrawCounts,oe=J._multiDrawCount,bn=Ut?ht.get(Ut).bytesPerElement:1,An=Ht.get(st).currentProgram.getUniforms();for(let Ve=0;Ve<oe;Ve++)An.setValue(Y,"_gl_DrawID",Ve),Jt.render(Bt[Ve]/bn,Je[Ve])}else if(J.isInstancedMesh)Jt.renderInstances(ce,ge,J.count);else if(ot.isInstancedBufferGeometry){let Bt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Je=Math.min(ot.instanceCount,Bt);Jt.renderInstances(ce,ge,Je)}else Jt.render(ce,ge)};function de(U,$,ot){U.transparent===!0&&U.side===ze&&U.forceSinglePass===!1?(U.side=en,U.needsUpdate=!0,Xi(U,$,ot),U.side=zi,U.needsUpdate=!0,Xi(U,$,ot),U.side=ze):Xi(U,$,ot)}this.compile=function(U,$,ot=null){ot===null&&(ot=U),f=he.get(ot),f.init($),y.push(f),ot.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),U!==ot&&U.traverseVisible(function(J){J.isLight&&J.layers.test($.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let st=new Set;return U.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let vt=J.material;if(vt)if(Array.isArray(vt))for(let St=0;St<vt.length;St++){let Lt=vt[St];de(Lt,ot,J),st.add(Lt)}else de(vt,ot,J),st.add(vt)}),y.pop(),f=null,st},this.compileAsync=function(U,$,ot=null){let st=this.compile(U,$,ot);return new Promise(J=>{function vt(){if(st.forEach(function(St){Ht.get(St).currentProgram.isReady()&&st.delete(St)}),st.size===0){J(U);return}setTimeout(vt,10)}Ot.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let sn=null;function rn(U){sn&&sn(U)}function ti(){fn.stop()}function ir(){fn.start()}let fn=new Vu;fn.setAnimationLoop(rn),typeof self<"u"&&fn.setContext(self),this.setAnimationLoop=function(U){sn=U,at.setAnimationLoop(U),U===null?fn.stop():fn.start()},at.addEventListener("sessionstart",ti),at.addEventListener("sessionend",ir),this.render=function(U,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera($),$=at.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,$,E),f=he.get(U,y.length),f.init($),y.push(f),lt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B.setFromProjectionMatrix(lt),j=this.localClippingEnabled,V=xt.init(this.clippingPlanes,j),g=Tt.get(U,v.length),g.init(),v.push(g),at.enabled===!0&&at.isPresenting===!0){let vt=_.xr.getDepthSensingMesh();vt!==null&&Si(vt,$,-1/0,_.sortObjects)}Si(U,$,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(k,W),Ct=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ct&&Wt.addToRenderList(g,U),this.info.render.frame++,V===!0&&xt.beginShadows();let ot=f.state.shadowsArray;Rt.render(ot,U,$),V===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=g.opaque,J=g.transmissive;if(f.setupLights(),$.isArrayCamera){let vt=$.cameras;if(J.length>0)for(let St=0,Lt=vt.length;St<Lt;St++){let Ut=vt[St];rr(st,J,U,Ut)}Ct&&Wt.render(U);for(let St=0,Lt=vt.length;St<Lt;St++){let Ut=vt[St];sr(g,U,Ut,Ut.viewport)}}else J.length>0&&rr(st,J,U,$),Ct&&Wt.render(U),sr(g,U,$);E!==null&&(O.updateMultisampleRenderTarget(E),O.updateRenderTargetMipmap(E)),U.isScene===!0&&U.onAfterRender(_,U,$),Vt.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(f=y[y.length-1],V===!0&&xt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Si(U,$,ot,st){if(U.visible===!1)return;if(U.layers.test($.layers)){if(U.isGroup)ot=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update($);else if(U.isLight)f.pushLight(U),U.castShadow&&f.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||B.intersectsSprite(U)){st&&ut.setFromMatrixPosition(U.matrixWorld).applyMatrix4(lt);let St=ct.update(U),Lt=U.material;Lt.visible&&g.push(U,St,Lt,ot,ut.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||B.intersectsObject(U))){let St=ct.update(U),Lt=U.material;if(st&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ut.copy(U.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ut.copy(St.boundingSphere.center)),ut.applyMatrix4(U.matrixWorld).applyMatrix4(lt)),Array.isArray(Lt)){let Ut=St.groups;for(let Yt=0,Qt=Ut.length;Yt<Qt;Yt++){let Ft=Ut[Yt],ce=Lt[Ft.materialIndex];ce&&ce.visible&&g.push(U,St,ce,ot,ut.z,Ft)}}else Lt.visible&&g.push(U,St,Lt,ot,ut.z,null)}}let vt=U.children;for(let St=0,Lt=vt.length;St<Lt;St++)Si(vt[St],$,ot,st)}function sr(U,$,ot,st){let J=U.opaque,vt=U.transmissive,St=U.transparent;f.setupLightsView(ot),V===!0&&xt.setGlobalState(_.clippingPlanes,ot),st&&kt.viewport(C.copy(st)),J.length>0&&hs(J,$,ot),vt.length>0&&hs(vt,$,ot),St.length>0&&hs(St,$,ot),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function rr(U,$,ot,st){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[st.id]===void 0&&(f.state.transmissionRenderTarget[st.id]=new Gn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?as:pi,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pe.workingColorSpace}));let vt=f.state.transmissionRenderTarget[st.id],St=st.viewport||C;vt.setSize(St.z,St.w);let Lt=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor(R),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Ct&&Wt.render(ot);let Ut=_.toneMapping;_.toneMapping=Di;let Yt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),f.setupLightsView(st),V===!0&&xt.setGlobalState(_.clippingPlanes,st),hs(U,ot,st),O.updateMultisampleRenderTarget(vt),O.updateRenderTargetMipmap(vt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ft=0,ce=$.length;Ft<ce;Ft++){let me=$[Ft],ge=me.object,Ye=me.geometry,Jt=me.material,Bt=me.group;if(Jt.side===ze&&ge.layers.test(st.layers)){let Je=Jt.side;Jt.side=en,Jt.needsUpdate=!0,or(ge,ot,st,Ye,Jt,Bt),Jt.side=Je,Jt.needsUpdate=!0,Qt=!0}}Qt===!0&&(O.updateMultisampleRenderTarget(vt),O.updateRenderTargetMipmap(vt))}_.setRenderTarget(Lt),_.setClearColor(R,F),Yt!==void 0&&(st.viewport=Yt),_.toneMapping=Ut}function hs(U,$,ot){let st=$.isScene===!0?$.overrideMaterial:null;for(let J=0,vt=U.length;J<vt;J++){let St=U[J],Lt=St.object,Ut=St.geometry,Yt=st===null?St.material:st,Qt=St.group;Lt.layers.test(ot.layers)&&or(Lt,$,ot,Ut,Yt,Qt)}}function or(U,$,ot,st,J,vt){U.onBeforeRender(_,$,ot,st,J,vt),U.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),J.onBeforeRender(_,$,ot,st,U,vt),J.transparent===!0&&J.side===ze&&J.forceSinglePass===!1?(J.side=en,J.needsUpdate=!0,_.renderBufferDirect(ot,$,st,J,U,vt),J.side=zi,J.needsUpdate=!0,_.renderBufferDirect(ot,$,st,J,U,vt),J.side=ze):_.renderBufferDirect(ot,$,st,J,U,vt),U.onAfterRender(_,$,ot,st,J,vt)}function Xi(U,$,ot){$.isScene!==!0&&($=Pt);let st=Ht.get(U),J=f.state.lights,vt=f.state.shadowsArray,St=J.state.version,Lt=Nt.getParameters(U,J.state,vt,$,ot),Ut=Nt.getProgramCacheKey(Lt),Yt=st.programs;st.environment=U.isMeshStandardMaterial?$.environment:null,st.fog=$.fog,st.envMap=(U.isMeshStandardMaterial?et:D).get(U.envMap||st.environment),st.envMapRotation=st.environment!==null&&U.envMap===null?$.environmentRotation:U.envMapRotation,Yt===void 0&&(U.addEventListener("dispose",Kt),Yt=new Map,st.programs=Yt);let Qt=Yt.get(Ut);if(Qt!==void 0){if(st.currentProgram===Qt&&st.lightsStateVersion===St)return ar(U,Lt),Qt}else Lt.uniforms=Nt.getUniforms(U),U.onBeforeCompile(Lt,_),Qt=Nt.acquireProgram(Lt,Ut),Yt.set(Ut,Qt),st.uniforms=Lt.uniforms;let Ft=st.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ft.clippingPlanes=xt.uniform),ar(U,Lt),st.needsLights=Gr(U),st.lightsStateVersion=St,st.needsLights&&(Ft.ambientLightColor.value=J.state.ambient,Ft.lightProbe.value=J.state.probe,Ft.directionalLights.value=J.state.directional,Ft.directionalLightShadows.value=J.state.directionalShadow,Ft.spotLights.value=J.state.spot,Ft.spotLightShadows.value=J.state.spotShadow,Ft.rectAreaLights.value=J.state.rectArea,Ft.ltc_1.value=J.state.rectAreaLTC1,Ft.ltc_2.value=J.state.rectAreaLTC2,Ft.pointLights.value=J.state.point,Ft.pointLightShadows.value=J.state.pointShadow,Ft.hemisphereLights.value=J.state.hemi,Ft.directionalShadowMap.value=J.state.directionalShadowMap,Ft.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ft.spotShadowMap.value=J.state.spotShadowMap,Ft.spotLightMatrix.value=J.state.spotLightMatrix,Ft.spotLightMap.value=J.state.spotLightMap,Ft.pointShadowMap.value=J.state.pointShadowMap,Ft.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=Qt,st.uniformsList=null,Qt}function Hr(U){if(U.uniformsList===null){let $=U.currentProgram.getUniforms();U.uniformsList=Ls.seqWithValue($.seq,U.uniforms)}return U.uniformsList}function ar(U,$){let ot=Ht.get(U);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function Vr(U,$,ot,st,J){$.isScene!==!0&&($=Pt),O.resetTextureUnits();let vt=$.fog,St=st.isMeshStandardMaterial?$.environment:null,Lt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:qs,Ut=(st.isMeshStandardMaterial?et:D).get(st.envMap||St),Yt=st.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Qt=!!ot.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Ft=!!ot.morphAttributes.position,ce=!!ot.morphAttributes.normal,me=!!ot.morphAttributes.color,ge=Di;st.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ge=_.toneMapping);let Ye=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Jt=Ye!==void 0?Ye.length:0,Bt=Ht.get(st),Je=f.state.lights;if(V===!0&&(j===!0||U!==b)){let pn=U===b&&st.id===S;xt.setState(st,U,pn)}let oe=!1;st.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Je.state.version||Bt.outputColorSpace!==Lt||J.isBatchedMesh&&Bt.batching===!1||!J.isBatchedMesh&&Bt.batching===!0||J.isBatchedMesh&&Bt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Bt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Bt.instancing===!1||!J.isInstancedMesh&&Bt.instancing===!0||J.isSkinnedMesh&&Bt.skinning===!1||!J.isSkinnedMesh&&Bt.skinning===!0||J.isInstancedMesh&&Bt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Bt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Bt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Bt.instancingMorph===!1&&J.morphTexture!==null||Bt.envMap!==Ut||st.fog===!0&&Bt.fog!==vt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==xt.numPlanes||Bt.numIntersection!==xt.numIntersection)||Bt.vertexAlphas!==Yt||Bt.vertexTangents!==Qt||Bt.morphTargets!==Ft||Bt.morphNormals!==ce||Bt.morphColors!==me||Bt.toneMapping!==ge||Bt.morphTargetsCount!==Jt)&&(oe=!0):(oe=!0,Bt.__version=st.version);let bn=Bt.currentProgram;oe===!0&&(bn=Xi(st,$,J));let An=!1,Ve=!1,wi=!1,xe=bn.getUniforms(),dn=Bt.uniforms;if(kt.useProgram(bn.program)&&(An=!0,Ve=!0,wi=!0),st.id!==S&&(S=st.id,Ve=!0),An||b!==U){kt.buffers.depth.getReversed()?(nt.copy(U.projectionMatrix),Id(nt),Ld(nt),xe.setValue(Y,"projectionMatrix",nt)):xe.setValue(Y,"projectionMatrix",U.projectionMatrix),xe.setValue(Y,"viewMatrix",U.matrixWorldInverse);let Un=xe.map.cameraPosition;Un!==void 0&&Un.setValue(Y,mt.setFromMatrixPosition(U.matrixWorld)),Gt.logarithmicDepthBuffer&&xe.setValue(Y,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&xe.setValue(Y,"isOrthographic",U.isOrthographicCamera===!0),b!==U&&(b=U,Ve=!0,wi=!0)}if(J.isSkinnedMesh){xe.setOptional(Y,J,"bindMatrix"),xe.setOptional(Y,J,"bindMatrixInverse");let pn=J.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),xe.setValue(Y,"boneTexture",pn.boneTexture,O))}J.isBatchedMesh&&(xe.setOptional(Y,J,"batchingTexture"),xe.setValue(Y,"batchingTexture",J._matricesTexture,O),xe.setOptional(Y,J,"batchingIdTexture"),xe.setValue(Y,"batchingIdTexture",J._indirectTexture,O),xe.setOptional(Y,J,"batchingColorTexture"),J._colorsTexture!==null&&xe.setValue(Y,"batchingColorTexture",J._colorsTexture,O));let ei=ot.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&qt.update(J,ot,bn),(Ve||Bt.receiveShadow!==J.receiveShadow)&&(Bt.receiveShadow=J.receiveShadow,xe.setValue(Y,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(dn.envMap.value=Ut,dn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&$.environment!==null&&(dn.envMapIntensity.value=$.environmentIntensity),Ve&&(xe.setValue(Y,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&us(dn,wi),vt&&st.fog===!0&&Mt.refreshFogUniforms(dn,vt),Mt.refreshMaterialUniforms(dn,st,T,L,f.state.transmissionRenderTarget[U.id]),Ls.upload(Y,Hr(Bt),dn,O)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ls.upload(Y,Hr(Bt),dn,O),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&xe.setValue(Y,"center",J.center),xe.setValue(Y,"modelViewMatrix",J.modelViewMatrix),xe.setValue(Y,"normalMatrix",J.normalMatrix),xe.setValue(Y,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let pn=st.uniformsGroups;for(let Un=0,Nn=pn.length;Un<Nn;Un++){let cr=pn[Un];Z.update(cr,bn),Z.bind(cr,bn)}}return bn}function us(U,$){U.ambientLightColor.needsUpdate=$,U.lightProbe.needsUpdate=$,U.directionalLights.needsUpdate=$,U.directionalLightShadows.needsUpdate=$,U.pointLights.needsUpdate=$,U.pointLightShadows.needsUpdate=$,U.spotLights.needsUpdate=$,U.spotLightShadows.needsUpdate=$,U.rectAreaLights.needsUpdate=$,U.hemisphereLights.needsUpdate=$}function Gr(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(U,$,ot){Ht.get(U.texture).__webglTexture=$,Ht.get(U.depthTexture).__webglTexture=ot;let st=Ht.get(U);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=ot===void 0,st.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,$){let ot=Ht.get(U);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(U,$=0,ot=0){E=U,M=$,w=ot;let st=!0,J=null,vt=!1,St=!1;if(U){let Ut=Ht.get(U);if(Ut.__useDefaultFramebuffer!==void 0)kt.bindFramebuffer(Y.FRAMEBUFFER,null),st=!1;else if(Ut.__webglFramebuffer===void 0)O.setupRenderTarget(U);else if(Ut.__hasExternalTextures)O.rebindTextures(U,Ht.get(U.texture).__webglTexture,Ht.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Ft=U.depthTexture;if(Ut.__boundDepthTexture!==Ft){if(Ft!==null&&Ht.has(Ft)&&(U.width!==Ft.image.width||U.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(U)}}let Yt=U.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(St=!0);let Qt=Ht.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Qt[$])?J=Qt[$][ot]:J=Qt[$],vt=!0):U.samples>0&&O.useMultisampledRTT(U)===!1?J=Ht.get(U).__webglMultisampledFramebuffer:Array.isArray(Qt)?J=Qt[ot]:J=Qt,C.copy(U.viewport),N.copy(U.scissor),I=U.scissorTest}else C.copy(X).multiplyScalar(T).floor(),N.copy(K).multiplyScalar(T).floor(),I=Q;if(kt.bindFramebuffer(Y.FRAMEBUFFER,J)&&st&&kt.drawBuffers(U,J),kt.viewport(C),kt.scissor(N),kt.setScissorTest(I),vt){let Ut=Ht.get(U.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ot)}else if(St){let Ut=Ht.get(U.texture),Yt=$||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ut.__webglTexture,ot||0,Yt)}S=-1},this.readRenderTargetPixels=function(U,$,ot,st,J,vt,St){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ht.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&St!==void 0&&(Lt=Lt[St]),Lt){kt.bindFramebuffer(Y.FRAMEBUFFER,Lt);try{let Ut=U.texture,Yt=Ut.format,Qt=Ut.type;if(!Gt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=U.width-st&&ot>=0&&ot<=U.height-J&&Y.readPixels($,ot,st,J,jt.convert(Yt),jt.convert(Qt),vt)}finally{let Ut=E!==null?Ht.get(E).__webglFramebuffer:null;kt.bindFramebuffer(Y.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(U,$,ot,st,J,vt,St){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ht.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&St!==void 0&&(Lt=Lt[St]),Lt){let Ut=U.texture,Yt=Ut.format,Qt=Ut.type;if(!Gt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=U.width-st&&ot>=0&&ot<=U.height-J){kt.bindFramebuffer(Y.FRAMEBUFFER,Lt);let Ft=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ft),Y.bufferData(Y.PIXEL_PACK_BUFFER,vt.byteLength,Y.STREAM_READ),Y.readPixels($,ot,st,J,jt.convert(Yt),jt.convert(Qt),0);let ce=E!==null?Ht.get(E).__webglFramebuffer:null;kt.bindFramebuffer(Y.FRAMEBUFFER,ce);let me=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Pd(Y,me,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ft),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,vt),Y.deleteBuffer(Ft),Y.deleteSync(me),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,$=null,ot=0){U.isTexture!==!0&&(xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,U=arguments[1]);let st=Math.pow(2,-ot),J=Math.floor(U.image.width*st),vt=Math.floor(U.image.height*st),St=$!==null?$.x:0,Lt=$!==null?$.y:0;O.setTexture2D(U,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ot,0,0,St,Lt,J,vt),kt.unbindTexture()},this.copyTextureToTexture=function(U,$,ot=null,st=null,J=0){U.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,U=arguments[1],$=arguments[2],J=arguments[3]||0,ot=null);let vt,St,Lt,Ut,Yt,Qt,Ft,ce,me,ge=U.isCompressedTexture?U.mipmaps[J]:U.image;ot!==null?(vt=ot.max.x-ot.min.x,St=ot.max.y-ot.min.y,Lt=ot.isBox3?ot.max.z-ot.min.z:1,Ut=ot.min.x,Yt=ot.min.y,Qt=ot.isBox3?ot.min.z:0):(vt=ge.width,St=ge.height,Lt=ge.depth||1,Ut=0,Yt=0,Qt=0),st!==null?(Ft=st.x,ce=st.y,me=st.z):(Ft=0,ce=0,me=0);let Ye=jt.convert($.format),Jt=jt.convert($.type),Bt;$.isData3DTexture?(O.setTexture3D($,0),Bt=Y.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(O.setTexture2DArray($,0),Bt=Y.TEXTURE_2D_ARRAY):(O.setTexture2D($,0),Bt=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,$.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,$.unpackAlignment);let Je=Y.getParameter(Y.UNPACK_ROW_LENGTH),oe=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),bn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),An=Y.getParameter(Y.UNPACK_SKIP_ROWS),Ve=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ge.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ge.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ut),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Yt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Qt);let wi=U.isDataArrayTexture||U.isData3DTexture,xe=$.isDataArrayTexture||$.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){let dn=Ht.get(U),ei=Ht.get($),pn=Ht.get(dn.__renderTarget),Un=Ht.get(ei.__renderTarget);kt.bindFramebuffer(Y.READ_FRAMEBUFFER,pn.__webglFramebuffer),kt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let Nn=0;Nn<Lt;Nn++)wi&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ht.get(U).__webglTexture,J,Qt+Nn),U.isDepthTexture?(xe&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ht.get($).__webglTexture,J,me+Nn),Y.blitFramebuffer(Ut,Yt,vt,St,Ft,ce,vt,St,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):xe?Y.copyTexSubImage3D(Bt,J,Ft,ce,me+Nn,Ut,Yt,vt,St):Y.copyTexSubImage2D(Bt,J,Ft,ce,me+Nn,Ut,Yt,vt,St);kt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),kt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else xe?U.isDataTexture||U.isData3DTexture?Y.texSubImage3D(Bt,J,Ft,ce,me,vt,St,Lt,Ye,Jt,ge.data):$.isCompressedArrayTexture?Y.compressedTexSubImage3D(Bt,J,Ft,ce,me,vt,St,Lt,Ye,ge.data):Y.texSubImage3D(Bt,J,Ft,ce,me,vt,St,Lt,Ye,Jt,ge):U.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,J,Ft,ce,vt,St,Ye,Jt,ge.data):U.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,J,Ft,ce,ge.width,ge.height,Ye,ge.data):Y.texSubImage2D(Y.TEXTURE_2D,J,Ft,ce,vt,St,Ye,Jt,ge);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Je),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,oe),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,bn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,An),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ve),J===0&&$.generateMipmaps&&Y.generateMipmap(Bt),kt.unbindTexture()},this.copyTextureToTexture3D=function(U,$,ot=null,st=null,J=0){return U.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,st=arguments[1]||null,U=arguments[2],$=arguments[3],J=arguments[4]||0),xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,$,ot,st,J)},this.initRenderTarget=function(U){Ht.get(U).__webglFramebuffer===void 0&&O.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?O.setTextureCube(U,0):U.isData3DTexture?O.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?O.setTexture2DArray(U,0):O.setTexture2D(U,0),kt.unbindTexture()},this.resetState=function(){M=0,w=0,E=null,kt.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}},Fo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ni=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var wr=class extends Wn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var il=class extends xn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=En,h=En,u,p){super(null,o,a,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class extends Ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new ie,uu=new ie,uo=[],fu=new mi,Tx=new ie,pr=new Zt,mr=new Cn,vn=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Tx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),fu.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ts),mr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ts),uu.multiplyMatrices(n,Ts),pr.matrixWorld=uu,pr.raycast(t,uo);for(let o=0,a=uo.length;o<a;o++){let l=uo[o];l.instanceId=r,l.object=this,e.push(l)}uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new il(new Float32Array(i*this.count),i,this.count,Rl,Kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var gi=class extends Wn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ko=new q,Oo=new q,du=new ie,gr=new ks,fo=new Cn,tc=new q,pu=new q,sl=class extends Ze{constructor(t=new se,e=new gi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ko.fromBufferAttribute(e,i-1),Oo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ko.distanceTo(Oo);t.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(i),fo.radius+=r,t.ray.intersectsSphere(fo)===!1)return;du.copy(i).invert(),gr.copy(t.ray).applyMatrix4(du);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=m,g=d-1;x<g;x+=c){let f=h.getX(x),v=h.getX(x+1),y=po(this,t,gr,l,f,v);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(d-1),g=h.getX(m),f=po(this,t,gr,l,x,g);f&&e.push(f)}}else{let m=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let x=m,g=d-1;x<g;x+=c){let f=po(this,t,gr,l,x,x+1);f&&e.push(f)}if(this.isLineLoop){let x=po(this,t,gr,l,d-1,m);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function po(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(ko.fromBufferAttribute(o,i),Oo.fromBufferAttribute(o,r),e.distanceSqToSegment(ko,Oo,tc,pu)>n)return;tc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(tc);if(!(l<t.near||l>t.far))return{distance:l,point:pu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var mu=new q,gu=new q,Fi=class extends sl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)mu.fromBufferAttribute(e,i),gu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mu.distanceTo(gu);t.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vs=class extends Wn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xu=new ie,rl=new ks,mo=new Cn,go=new q,Er=class extends Ze{constructor(t=new se,e=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(i),mo.radius+=r,t.ray.intersectsSphere(mo)===!1)return;xu.copy(i).invert(),rl.copy(t.ray).applyMatrix4(xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let d=p,x=m;d<x;d++){let g=c.getX(d);go.fromBufferAttribute(u,g),vu(go,g,l,i,t,e,this)}}else{let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let d=p,x=m;d<x;d++)go.fromBufferAttribute(u,d),vu(go,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vu(s,t,e,n,i,r,o){let a=rl.distanceSqToPoint(s);if(a<e){let l=new q;rl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var qe=class extends xn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gs=class s extends se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new q,h=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let m=n+u/e*i;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(a,3)),this.setAttribute("uv",new wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ln=class s extends se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],m=[],d=0,x=[],g=n/2,f=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(p,3)),this.setAttribute("uv",new wt(m,2));function v(){let _=new q,A=new q,M=0,w=(e-t)/n;for(let E=0;E<=r;E++){let S=[],b=E/r,C=b*(e-t)+t;for(let N=0;N<=i;N++){let I=N/i,R=I*l+a,F=Math.sin(R),P=Math.cos(R);A.x=C*F,A.y=-b*n+g,A.z=C*P,u.push(A.x,A.y,A.z),_.set(F,w,P).normalize(),p.push(_.x,_.y,_.z),m.push(I,1-b),S.push(d++)}x.push(S)}for(let E=0;E<i;E++)for(let S=0;S<r;S++){let b=x[S][E],C=x[S+1][E],N=x[S+1][E+1],I=x[S][E+1];(t>0||S!==0)&&(h.push(b,C,I),M+=3),(e>0||S!==r-1)&&(h.push(C,N,I),M+=3)}c.addGroup(f,M,0),f+=M}function y(_){let A=d,M=new ne,w=new q,E=0,S=_===!0?t:e,b=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*b,0),p.push(0,b,0),m.push(.5,.5),d++;let C=d;for(let N=0;N<=i;N++){let R=N/i*l+a,F=Math.cos(R),P=Math.sin(R);w.x=S*P,w.y=g*b,w.z=S*F,u.push(w.x,w.y,w.z),p.push(0,b,0),M.x=F*.5+.5,M.y=P*.5*b+.5,m.push(M.x,M.y),d++}for(let N=0;N<i;N++){let I=A+N,R=C+N;_===!0?h.push(R,R+1,I):h.push(R+1,R,I),E+=3}c.addGroup(f,E,_===!0?1:2),f+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ax={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Yu(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,p,m;if(n&&(r=Lx(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let d=e;d<i;d+=e)u=s[d],p=s[d+1],u<a&&(a=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Tr(r,o,e,a,l,m,0),o}};function Yu(s,t,e,n,i){let r,o;if(i===Gx(s,t,e,n)>0)for(r=t;r<e;r+=n)o=yu(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=yu(r,s[r],s[r+1],o);return o&&Zo(o,o.next)&&(Rr(o),o=o.next),o}function is(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Zo(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Tr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Fx(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Cx(s,n,i,r):Rx(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Rr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Px(is(s),t,e),Tr(s,t,e,n,i,r,2)):o===2&&Ix(s,t,e,n,i,r):Tr(is(s),t,e,n,i,r,1);break}}}function Rx(s){let t=s.prev,e=s,n=s.next;if(Ee(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,p=i>r?i>o?i:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=m&&Rs(i,a,r,l,o,c,d.x,d.y)&&Ee(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Cx(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ee(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,p=o.y,m=a<l?a<c?a:c:l<c?l:c,d=h<u?h<p?h:p:u<p?u:p,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>p?h:p:u>p?u:p,f=ol(m,d,t,e,n),v=ol(x,g,t,e,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=f&&_&&_.z<=v;){if(y.x>=m&&y.x<=x&&y.y>=d&&y.y<=g&&y!==i&&y!==o&&Rs(a,h,l,u,c,p,y.x,y.y)&&Ee(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=m&&_.x<=x&&_.y>=d&&_.y<=g&&_!==i&&_!==o&&Rs(a,h,l,u,c,p,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=x&&y.y>=d&&y.y<=g&&y!==i&&y!==o&&Rs(a,h,l,u,c,p,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=d&&_.y<=g&&_!==i&&_!==o&&Rs(a,h,l,u,c,p,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Px(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Zo(i,r)&&Zu(i,n,n.next,r)&&Ar(i,r)&&Ar(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Rr(n),Rr(n.next),n=s=r),n=n.next}while(n!==s);return is(n)}function Ix(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bx(o,a)){let l=$u(o,a);o=is(o,o.next),l=is(l,l.next),Tr(o,t,e,n,i,r,0),Tr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Lx(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Yu(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Ox(c));for(i.sort(Dx),r=0;r<i.length;r++)e=zx(i[r],e);return e}function Dx(s,t){return s.x-t.x}function zx(s,t){let e=Ux(s,t);if(!e)return t;let n=$u(e,s);return is(n,n.next),is(e,e.next)}function Ux(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,i=e.x<e.next.x?e:e.next,p===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Rs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ar(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Nx(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Nx(s,t){return Ee(s.prev,s,t.prev)<0&&Ee(t.next,s,s.next)<0}function Fx(s,t,e,n){let i=s;do i.z===0&&(i.z=ol(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,kx(i)}function kx(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function ol(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Ox(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Rs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Bx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Hx(s,t)&&(Ar(s,t)&&Ar(t,s)&&Vx(s,t)&&(Ee(s.prev,s,t.prev)||Ee(s,t.prev,t))||Zo(s,t)&&Ee(s.prev,s,s.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Zo(s,t){return s.x===t.x&&s.y===t.y}function Zu(s,t,e,n){let i=vo(Ee(s,t,e)),r=vo(Ee(s,t,n)),o=vo(Ee(e,n,s)),a=vo(Ee(e,n,t));return!!(i!==r&&o!==a||i===0&&xo(s,e,t)||r===0&&xo(s,n,t)||o===0&&xo(e,s,n)||a===0&&xo(e,t,n))}function xo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function vo(s){return s>0?1:s<0?-1:0}function Hx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Zu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ar(s,t){return Ee(s.prev,s,s.next)<0?Ee(s,t,s.next)>=0&&Ee(s,s.prev,t)>=0:Ee(s,t,s.prev)<0||Ee(s,s.next,t)<0}function Vx(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function $u(s,t){let e=new al(s.i,s.x,s.y),n=new al(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yu(s,t,e,n){let i=new al(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Rr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function al(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Gx(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ss=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];_u(t),Mu(n,t);let o=t.length;e.forEach(_u);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Mu(n,e[l]);let a=Ax.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _u(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Mu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ws=class s extends se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new q,p=new q,m=[],d=[],x=[],g=[];for(let f=0;f<=n;f++){let v=[],y=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let M=A/e;u.x=-t*Math.cos(i+M*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+M*r)*Math.sin(o+y*a),d.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),g.push(M+_,1-y),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let y=h[f][v+1],_=h[f][v],A=h[f+1][v],M=h[f+1][v+1];(f!==0||o>0)&&m.push(y,_,M),(f!==n-1||l<Math.PI)&&m.push(_,A,M)}this.setIndex(m),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dn=class extends Wn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Te=class extends Wn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function yo(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Xs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cl=class extends Xs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case gh:r=t,a=2*e-n;break;case xh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:o=t,l=2*n-e;break;case xh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,m=this._weightNext,d=(n-e)/(i-e),x=d*d,g=x*d,f=-p*g+2*p*x-p*d,v=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*d+1,y=(-1-m)*g+(1.5+m)*x+.5*d,_=m*g-m*x;for(let A=0;A!==a;++A)r[A]=f*o[h+A]+v*o[c+A]+y*o[l+A]+_*o[u+A];return r}},ll=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},hl=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Xn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yo(e,this.TimeBufferType),this.values=yo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:yo(t.times,Array),values:yo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case Bc:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Wx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,p=u-n,m=u+n;for(let d=0;d!==n;++d){let x=e[u+d];if(x!==e[p+d]||x!==e[m+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let m=0;m!==n;++m)e[p+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Bc;var rs=class extends Xn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=To;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Xn{};ul.prototype.ValueTypeName="color";var fl=class extends Xn{};fl.prototype.ValueTypeName="number";var dl=class extends Xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bo=class extends Xn{InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Xn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=To;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Xn{};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let m=c[u],d=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null}}},Xx=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:Xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ho=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Vo=class extends Ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ec=new ie,bu=new q,Su=new q,xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Su.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Su),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vl=class extends xl{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Go=class extends Ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new vl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xi=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ul="\\[\\]\\.:\\/",qx=new RegExp("["+Ul+"]","g"),Nl="[^"+Ul+"]",Yx="[^"+Ul.replace("\\.","")+"]",Zx=/((?:WC+[\/:])*)/.source.replace("WC",Nl),$x=/(WCOD+)?/.source.replace("WCOD",Yx),jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Kx=new RegExp("^"+Zx+$x+jx+Jx+"$"),Qx=["material","materials","bones","map"],yl=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qx,"")}static parseTrackName(t){let e=Kx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Qx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=yl;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var wu=new ie,Wo=class{constructor(t,e,n=0,i=1/0){this.ray=new ks(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wu),this}intersectObject(t,e=!0,n=[]){return _l(t,this,n,e),n.sort(Eu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)_l(t[i],this,n,e);return n.sort(Eu),n}};function Eu(s,t){return s.distance-t.distance}function _l(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)_l(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ml);var ki=class s{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(i=>({name:i[0],lon:i[1],lat:i[2],halt:!!i[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let i of this.stations)i.x=this.X(i.lon),i.z=this.Z(i.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,i=0;for(let r=0;r<t.length;r+=2)n+=t[r],i+=t[r+1],e.push([this.X(n),this.Z(i)]);return e}load(t,e,n,i){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(p=>{if(!p.ok)throw new Error("HTTP "+p.status);return p.json()}).then(p=>{r===this.gen&&(u.ok=1,i(this.add(p),p))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,i)=>{let r=t.g+i,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),p=Math.PI/180;for(let v=1;v<a;v++){let y=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(y*p)-93.5*Math.cos(3*y*p))/this.raw.kx,c[v]-c[v-1])}let m=h[a-1],d=v=>v/1e5*m,x=0,g=Float32Array.from(n.h,v=>(x+=v)/100);this.raw.h0||(this.raw.h0=Math.round(g[0]));for(let v=0;v<g.length;v++)g[v]-=this.raw.h0;let f={i:r,x:l,z:c,s:h,c:u,n:a,h:g,len:m,br:(n.br||[]).map(v=>v.map(d)),tu:(n.tu||[]).map(v=>v.map(d)),v:n.v.map(([v,y])=>[d(v),y]),main:n.m||0,el:!!n.el};if(this.edges[r]=f,this.list.push(f),e.push(f),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[y,_]of n.st)v.push({st:y,s:d(_)}),this.stations[y].on.push({e:r,s:d(_)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let y=Math.ceil((h[v]-h[v-1])/20),_=null;for(let A=0;A<=y;A++){let M=Math.floor((l[v-1]+(l[v]-l[v-1])*A/y)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*A/y)/this.cell);M!==_&&(_=M,this.grid.has(M)||this.grid.set(M,[]),this.grid.get(M).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let i=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-i;l<=r+i;l++)for(let c=o-i;c<=o+i;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let i=t[4]-t[2],r=t[5]-t[3],o=i*i+r*r||1e-9,a=((e-t[2])*i+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+i*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],i=n.c;if(e<=0)return 0;if(e>=i[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;i[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-i[r-1])/(i[r]-i[r-1]||1)}near(t,e,n,i=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==i){let a=s.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let i=this.edges[t],r=1,o=i.n-1;for(;r<o;){let c=r+o>>1;i.s[c]<e?r=c+1:o=c}let a=i.s[r]-i.s[r-1]||1e-9,l=(e-i.s[r-1])/a;return n.tx=(i.x[r]-i.x[r-1])/a,n.tz=(i.z[r]-i.z[r-1])/a,n.x=i.x[r-1]+(i.x[r]-i.x[r-1])*l,n.z=i.z[r-1]+(i.z[r]-i.z[r-1])*l,n}y(t,e){let n=this.edges[t],i=n.h.length-1,r=Math.max(0,Math.min(i-1e-6,e/n.len*i)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let i=n,r=null;for(let o of this.around(t,e,n)){let a=s.segDist(o,t,e);if(a<i){i=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,p=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*p)}}return r}limit(t,e){let n=this.edges[t].v,i=n[0][1];for(let r of n)r[0]<=e&&(i=r[1]);return i}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,i){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let p=this.links.get(u);if(p){let d=p.indexOf(h);d>=0&&this.state.set(u,d)}n&&n(p&&p.length>1||this.links.get(h).length>1),t.e=u>>1;let m=u&1;t.s=m?this.edges[t.e].len:0,t.d=(m?-1:1)*o,i&&i(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let i=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&i.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),p=this.links.get(u)||null;i.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:p}),l+=h;let m=this.next(u);if(m<0){i.open=m===-2;break}r=m>>1,a=m&1?-1:1,o=m&1?this.edges[r].len:0}return i}leftRight(t){let e=this.links.get(t),n=t>>1,i=t&1,r=this.edges[n],o=this.at(n,i?r.len:0),a=i?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),p=this.edges[h>>1],m=Math.min(30,p.len),d=this.at(h>>1,h&1?p.len-m:m);return{i:u,a:Math.atan2(l*(d.z-o.z)-c*(d.x-o.x),l*(d.x-o.x)+c*(d.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var Ie=s=>new zt(s),$o=[[-14,Ie("#04070f"),Ie("#0b1220"),Ie("#5b6fa8"),.42,.3],[-5,Ie("#122146"),Ie("#4a4a66"),Ie("#6f7fb5"),.45,.42],[1,Ie("#2c4f8c"),Ie("#e79a62"),Ie("#ff9a55"),1.7,.8],[10,Ie("#2f6bb5"),Ie("#dcc9a8"),Ie("#ffd09a"),2.8,1],[28,Ie("#2767b8"),Ie("#bcd3e6"),Ie("#fff0d8"),3.4,1.05],[65,Ie("#1f5fb4"),Ie("#b5d0e8"),Ie("#fffaf0"),3.8,1.15]],jo=class{constructor(t,e){this.scene=e,this.renderer=t,this.u={zen:{value:Ie("#2767b8")},hor:{value:Ie("#bcd3e6")},sunC:{value:Ie("#fff")},sun:{value:new q(0,1,0)},t:{value:0},night:{value:0},cloud:{value:.5},sivo:{value:0}},this.den=172,this.obl=.5,this.sivo=0,this.vis=4e4,this.biela=0;let n=new Pn({uniforms:this.u,side:en,depthWrite:!1,depthTest:!1,fog:!1,vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position,1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 zen,hor,sunC,sun; uniform float t,night,cloud,sivo;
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
      }`});this.dome=new Zt(new Ws(1,48,24),n),this.dome.frustumCulled=!1,this.dome.renderOrder=-1e3,e.add(this.dome),e.fog=new Fo(12375014,5e-5),this.sun=new Go(16777215,3),this.sun.castShadow=!0,this.hemi=new Vo(16777215,5925429,1),e.add(this.sun,this.sun.target,this.hemi);let i=this.sun.shadow;i.camera.near=1,i.camera.far=700,i.bias=-4e-4,i.normalBias=.05,this.pmrem=new Hs(t),this.envScene=new Ni,this.envDome=new Zt(this.dome.geometry,n),this.envDome.frustumCulled=!1,this.envScene.add(this.envDome);let r=new Zt(new Gs(50,24).rotateX(-Math.PI/2),new Pe({color:4872746}));r.position.y=-2,this.envGround=r,this.envScene.add(r),this.dir=new q}shadow(t,e){let n=this.sun.shadow,i=n.camera;this.half=e,n.mapSize.set(t,t),i.left=i.bottom=-e,i.right=i.top=e,i.updateProjectionMatrix(),n.map&&(n.map.dispose(),n.map=null),this.tiene=t>0,this.sun.castShadow=this.tiene&&this.sivo<.8}setHour(t){this.hour=t;let e=49.1*Math.PI/180,n=-23.44*Math.cos((this.den+10)/365*6.2832)*Math.PI/180,i=(t-(this.den>88&&this.den<299?12.72:11.72))*15*Math.PI/180,r=Math.sin(e)*Math.sin(n)+Math.cos(e)*Math.cos(n)*Math.cos(i),o=Math.asin(r),a=Math.atan2(Math.sin(i),Math.cos(i)*Math.sin(e)-Math.tan(n)*Math.cos(e)),l=o*180/Math.PI,c=1;for(;c<$o.length-1&&$o[c][0]<l;)c++;let h=$o[c-1],u=$o[c],p=Math.min(1,Math.max(0,(l-h[0])/(u[0]-h[0])));this.u.zen.value.lerpColors(h[1],u[1],p),this.u.hor.value.lerpColors(h[2],u[2],p),this.u.sunC.value.lerpColors(h[3],u[3],p);let m=this.sivo,d=(f,v)=>{let y=(f.r*.3+f.g*.59+f.b*.11)*v;f.r+=(y*.95-f.r)*m,f.g+=(y*.99-f.g)*m,f.b+=(y*1.06-f.b)*m};d(this.u.hor.value,.78),d(this.u.zen.value,1.55),this.u.sivo.value=m,this.u.cloud.value=this.obl;let x=Math.max(0,1-this.vis/5e3);this.u.zen.value.lerp(this.u.hor.value,x),this.scene.fog.density=Math.max(5e-5,1.73/this.vis);let g=l<-4?.7:Math.max(o,.035);this.dir.set(-Math.sin(a)*Math.cos(g),Math.sin(g),Math.cos(a)*Math.cos(g)).normalize(),this.u.sun.value.copy(this.dir),this.night=this.u.night.value=Math.min(1,Math.max(0,(2-l)/8)),this.sun.color.copy(this.u.sunC.value),this.sun.intensity=(h[4]+(u[4]-h[4])*p)*(1-.92*m),this.sun.castShadow=this.tiene&&m<.8,this.hemi.color.lerpColors(this.u.zen.value,this.u.hor.value,.6).lerp(this._n||(this._n=new zt(4279142)),this.night*.55),this.hemi.intensity=(h[5]+(u[5]-h[5])*p)*1.25*(1+.8*m+Math.max(0,1-Math.abs(l-13)/20)*.75+this.night*(1.5+this.biela*1.4)),this.hemi.groundColor.setHex(5925429).lerp(this._w||(this._w=new zt(11187396)),this.biela),this.scene.fog.color.copy(this.u.hor.value).lerp(this.u.zen.value,.22),this.envGround.material.color.setHex(4872746).lerp(this._w,this.biela*.8).multiplyScalar(.12+.88*(1-this.night)),this.env&&this.env.dispose(),this.env=this.pmrem.fromScene(this.envScene,0,.1,100),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.45}update(t,e){this.u.t.value+=e;let n=this.half*2/this.sun.shadow.mapSize.x*8,i=t.getWorldDirection(this._f||(this._f=new q)).setY(0).normalize(),r=Math.round((t.position.x+i.x*this.half*.7)/n)*n,o=Math.round((t.position.z+i.z*this.half*.7)/n)*n;this.sun.target.position.set(r,Math.round(t.position.y-2),o),this.sun.position.copy(this.dir).multiplyScalar(350).add(this.sun.target.position)}};var Qn={dom:"Dom",stanica:"Stani\u010Dn\xE1 budova",stoziar:"Trak\u010Dn\xFD sto\u017Eiar",znacka:"Zna\u010Dka pri trati",lampa:"Pouli\u010Dn\xE1 lampa",strom:"Strom",lavicka:"Lavi\u010Dka",lampast:"Lampa na n\xE1stupi\u0161ti",tabula:"Tabu\u013Ea s n\xE1zvom stanice",pristresok:"Pr\xEDstre\u0161ok",strecha:"Strecha n\xE1stupi\u0161\u0165a",zastavka:"Autobusov\xE1 zast\xE1vka",stlp:"Elektrick\xFD st\u013Ap",kontajner:"Kontajnery",most:"\u017Delezni\u010Dn\xFD most",cmost:"Cestn\xFD most",tunel:"Tunel",zarazadlo:"Zar\xE1\u017Eadlo",auto:"Zaparkovan\xE9 auto",balik:"Bal\xEDk slamy",nastupiste:"N\xE1stupi\u0161te",navestidlo:"N\xE1vestidlo",priecestie:"Priecestie",kolaj:"Ko\u013Eaj"},ju=["lavicka","lampast","tabula","pristresok","strecha"],Ju=["zastavka","stlp","kontajner"],Fl=["dom","stanica","stoziar","znacka","lampa","strom",...ju,...Ju],yn={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7},Zs=5e3,Jo=20,kl=s=>Math.floor(s[0]/1e7*Jo)+"_"+Math.floor(s[1]/1e7*Jo),Pr=class{constructor(t,e,n){this.net=t,this.zoz=e||{},this.url=n||"",this.stv=new Map,this.nastav([])}nastav(t){this.U=new Map,this.g=new Map;for(let e of t)this.pridaj(e)}bunky(t){let e=Math.max(2,t.r||0),n=e/72e3*1e7,i=e/111e3*1e7,r=[];for(let o=Math.floor((t.p[0]-n)/Zs);o<=Math.floor((t.p[0]+n)/Zs);o++)for(let a=Math.floor((t.p[1]-i)/Zs);a<=Math.floor((t.p[1]+i)/Zs);a++)r.push(o+","+a);return r}pridaj(t){this.odober(t.k),this.U.set(t.k,t);for(let e of this.bunky(t))this.g.has(e)||this.g.set(e,[]),this.g.get(e).push(t)}odober(t){let e=this.U.get(t);if(!e)return null;this.U.delete(t);for(let n of this.bunky(e)){let i=(this.g.get(n)||[]).filter(r=>r.k!==t);i.length?this.g.set(n,i):this.g.delete(n)}return e}gps(t,e){let n=this.net.raw;return[Math.round((n.lon+t/n.kx)*1e7),Math.round((n.lat-e/n.ky)*1e7)]}naj(t,e,n){if(!this.g.size)return null;let[i,r]=this.gps(e,n),o=this.g.get(Math.floor(i/Zs)+","+Math.floor(r/Zs));if(!o)return null;let a=this.net.raw;for(let l of o)if(l.t==="skry"&&l.d===t&&Math.hypot((l.p[0]-i)/1e7*a.kx,(l.p[1]-r)/1e7*a.ky)<=(l.r||1.6))return l;return null}skr(t,e,n){return!!this.naj(t,e,n)}load(t,e,n,i){let r=[];for(let o in this.zoz){if(this.stv.has(o))continue;let[a,l]=o.split("_").map(Number),c=this.net.X((a+.5)/Jo*1e7),h=this.net.Z((l+.5)/Jo*1e7);Math.max(Math.abs(c-t),Math.abs(h-e))>n+3e3||(this.stv.set(o,1),r.push(fetch(this.url+o+"?v="+this.zoz[o]).then(u=>{if(!u.ok)throw new Error(u.status);return u.json()}).then(u=>{for(let p of u)this.pridaj(p);i&&i(u)}).catch(()=>{setTimeout(()=>this.stv.delete(o),8e3)})))}return Promise.all(r)}};function Ol(s,t,e,n=1e9,i=0,r=0){for(let o of e){let a=s.net.X(o.p[0]),l=s.net.Z(o.p[1]);Math.hypot(a-i,l-r)<n&&t1(s,t,a,l,(o.r||1)+(ju.includes(o.d)?30:6))}t.okolie&&e.some(o=>Ju.includes(o.d))&&t.okolie.obnov()}function t1(s,t,e,n,i=2){for(let o=Math.floor((e-i)/200);o<=Math.floor((e+i)/200);o++)for(let a=Math.floor((n-i)/200);a<=Math.floor((n+i)/200);a++){let l=o+","+a,c=s.loaded.get(l);c&&(s.dispose(c),s.loaded.delete(l));let h=t.ch.get(l);h&&(t.drop(h),t.ch.delete(l))}t.trees.last=null}var Oi=new zt,_e=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,i,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}Oi.set(i);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Oi.r,Oi.g,Oi.b)}quad(t,e,n,i,r){this.tri(t,e,n,r),this.tri(t,n,i,r)}geo(t,e,n){let i=t.index?t.toNonIndexed():t;n&&(i=(i===t?t.clone():i).applyMatrix4(n));let r=i.attributes.position,o=i.attributes.normal;Oi.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(Oi.r,Oi.g,Oi.b);return this}box(t,e,n,i,r,o,a,l=0,c=0){return this.geo(new Tn(i,r,o),a,new ie().makeRotationFromEuler(new Xe(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,i,r=6){let o=new q(...t),a=new q(...e),l=a.clone().sub(o),c=l.length();return this.geo(new Ln(n,n,c,r),i,new ie().compose(o.add(a).multiplyScalar(.5),new Ne().setFromUnitVectors(new q(0,1,0),l.normalize()),new q(1,1,1)))}get empty(){return!this.p.length}build(){let t=new se;return t.setAttribute("position",new wt(this.p,3)),t.setAttribute("normal",new wt(this.n,3)),t.setAttribute("color",new wt(this.c,3)),t}};var Hl=(s,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,s(n.getContext("2d"),t,e);let i=new qe(n);return i.colorSpace=ye,i},Ir=Hl(s=>{let t=s.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,64,64)}),Ku=Hl((s,t,e)=>{for(let n=0;n<e;n++){let i=1-n/e,r=(.16+.34*i)*t,o=s.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-i,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),s.fillStyle=o,s.fillRect(0,n,t,1)}},64,128),e1=Hl((s,t,e)=>{for(let n=0;n<9;n++){let i=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;s.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,s.fillRect(i-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Bi=s=>({transparent:!0,depthWrite:!1,blending:Eo,fog:!1,...s}),vv=new wr(Bi({map:Ir,color:16773327})),yv=new wr(Bi({map:Ir,color:16722456})),_v=new Pe(Bi({map:Ku,side:ze})),Mv=new Pe(Bi({map:e1,side:ze,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),bv=(()=>{let s=[],t=[],e=[];for(let i of[-1,1]){let r=s.length/3;s.push(i*1.5,-.12,-11,i*1.5,-.12,11,i*5.6,-.5,11,i*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new se;return n.setAttribute("position",new wt(s,3)),n.setAttribute("uv",new wt(t,2)),n.setIndex(e),n})();var Sv=new q;function Qu(s,t){let e=new In(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new vn(e,new Pe(Bi({map:Ku,opacity:.5,side:ze,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let i=new se,r=new Float32Array(t*12),o=new Float32Array(t*12);i.setAttribute("position",new Ue(r,3)),i.setAttribute("color",new Ue(o,3)),i.setDrawRange(0,0);let a=new Vs({map:Ir,size:1.7,vertexColors:!0,...Bi({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new Er(i,a);l.frustumCulled=!1,s.add(n,l);let c=0,h=0;return{zac(u,p){c=h=0;for(let m of[n,l])m.position.set(u,0,p)},auto(u,p,m,d,x,g,f,v,y){if(c>=t)return;n.setMatrixAt(c++,u);let _=(v*x+y*g)/(Math.hypot(v,y)||1),A=_>0,M=A?1:-1,w=Math.min(1,Math.abs(_)*1.6);for(let E of[-.66,.66])r.set([p+x*f*M-g*E,m+(A?.66:.8),d+g*f*M+x*E],h*3),o.set(A?[w,w*.92,w*.74]:[w*.75,w*.08,w*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,i.setDrawRange(0,h),i.attributes.position.needsUpdate=i.attributes.color.needsUpdate=!0}}}var Ko=new Vs({map:Ir,color:16763267,size:6,...Bi({})});Ko.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var Bl=new Pe(Bi({map:Ir,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function Qo(s){let t=new Oe,e=new Float32Array(s.length*3),n=[],i=[],r=[],o=9;s.forEach(([h,u,p,m],d)=>{e.set([h,u,p],d*3);let x=n.length/3;Array.isArray(m[0])?n.push(...m[0],...m[1],...m[2],...m[3]):n.push(h-o,m[0]+.14,p-o,h+o,m[1]+.14,p-o,h+o,m[2]+.14,p+o,h-o,m[3]+.14,p+o),i.push(0,0,1,0,1,1,0,1),r.push(x,x+2,x+1,x,x+3,x+2)});let a=new se;a.setAttribute("position",new Ue(e,3));let l=new se;l.setAttribute("position",new wt(n,3)),l.setAttribute("uv",new wt(i,2)),l.setIndex(r);let c=new Zt(l,Bl);return c.renderOrder=1,t.add(new Er(a,Ko),c),t}function tf(s){let t=s>.35;Ko.visible=Bl.visible=t,Ko.opacity=Math.min(1,s*1.1),Bl.opacity=s*.95}var ef=s=>s<4.5?.05:s<7.5?.05+(s-4.5)/3*.35:s<15?.16:s<18?.16+(s-15)/3*.44:s<21.5?.6:.6-(s-21.5)/2.5*.52;function qn(s,t){this.x=s,this.y=t}qn.prototype={clone(){return new qn(this.x,this.y)},add(s){return this.clone()._add(s)},sub(s){return this.clone()._sub(s)},multByPoint(s){return this.clone()._multByPoint(s)},divByPoint(s){return this.clone()._divByPoint(s)},mult(s){return this.clone()._mult(s)},div(s){return this.clone()._div(s)},rotate(s){return this.clone()._rotate(s)},rotateAround(s,t){return this.clone()._rotateAround(s,t)},matMult(s){return this.clone()._matMult(s)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(s){return this.x===s.x&&this.y===s.y},dist(s){return Math.sqrt(this.distSqr(s))},distSqr(s){let t=s.x-this.x,e=s.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(s){return Math.atan2(this.y-s.y,this.x-s.x)},angleWith(s){return this.angleWithSep(s.x,s.y)},angleWithSep(s,t){return Math.atan2(this.x*t-this.y*s,this.x*s+this.y*t)},_matMult(s){let t=s[0]*this.x+s[1]*this.y,e=s[2]*this.x+s[3]*this.y;return this.x=t,this.y=e,this},_add(s){return this.x+=s.x,this.y+=s.y,this},_sub(s){return this.x-=s.x,this.y-=s.y,this},_mult(s){return this.x*=s,this.y*=s,this},_div(s){return this.x/=s,this.y/=s,this},_multByPoint(s){return this.x*=s.x,this.y*=s.y,this},_divByPoint(s){return this.x/=s.x,this.y/=s.y,this},_unit(){return this._div(this.mag()),this},_perp(){let s=this.y;return this.y=this.x,this.x=-s,this},_rotate(s){let t=Math.cos(s),e=Math.sin(s),n=t*this.x-e*this.y,i=e*this.x+t*this.y;return this.x=n,this.y=i,this},_rotateAround(s,t){let e=Math.cos(s),n=Math.sin(s),i=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=i,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:qn};qn.convert=function(s){if(s instanceof qn)return s;if(Array.isArray(s))return new qn(+s[0],+s[1]);if(s.x!==void 0&&s.y!==void 0)return new qn(+s.x,+s.y);throw new Error("Expected [x, y] or {x, y} point format")};var ta=class{constructor(t,e,n,i,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=i,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=i[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],i,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),i&&n.push(i),i=[new qn(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),i&&i.push(new qn(a,l));else if(r===7)i&&i.push(i[0].clone());else throw new Error(`unknown command ${r}`)}return i&&n.push(i),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,i=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(i<=0){let u=t.readVarint();if(n=u&7,i=u>>3,i===0)continue}if(i--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let i=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(p){return[(p.x+r)*360/i-180,360/Math.PI*Math.atan(Math.exp((1-(p.y+o)*2/i)*Math.PI))-90]}function c(p){return p.map(l)}let h;if(this.type===1){let p=[];for(let d of a)p.push(d[0]);let m=c(p);h=p.length===1?{type:"Point",coordinates:m[0]}:{type:"MultiPoint",coordinates:m}}else if(this.type===2){let p=a.map(c);h=p.length===1?{type:"LineString",coordinates:p[0]}:{type:"MultiLineString",coordinates:p}}else if(this.type===3){let p=n1(a),m=[];for(let d of p)m.push(d.map(c));h=m.length===1?{type:"Polygon",coordinates:m[0]}:{type:"MultiPolygon",coordinates:m}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};ta.types=["Unknown","Point","LineString","Polygon"];function n1(s){let t=s.length;if(t<=1)return[s];let e=[],n,i;for(let r=0;r<t;r++){let o=i1(s[r]);o!==0&&(i===void 0&&(i=o<0),i===o<0?(n&&e.push(n),n=[s[r]]):n&&n.push(s[r]))}return n&&e.push(n),e}function i1(s){let t=0;for(let e=0,n=s.length,i=n-1,r,o;e<n;i=e++)r=s[e],o=s[i],t+=(o.x-r.x)*(r.y+o.y);return t}var Vl=class{constructor(t,e){for(this.version=1,this.name="",this.extent=4096,this.length=0,this._pbf=t,this._keys=[],this._values=[],this._features=[],e===void 0&&(e=t.length);t.pos<e;){let n=t.readVarint();n===10?this.name=t.readString():n===18?(this._features.push(t.pos),t.skip(n)):n===26?this._keys.push(t.readString()):n===34?this._values.push(s1(t)):n===40?this.extent=t.readVarint():n===120?this.version=t.readVarint():t.skip(n)}this.length=this._features.length}feature(t){if(t<0||t>=this._features.length)throw new Error("feature index out of bounds");this._pbf.pos=this._features[t];let e=this._pbf.readVarint()+this._pbf.pos;return new ta(this._pbf,e,this.extent,this._keys,this._values)}};function s1(s){let t=null,e=s.readVarint()+s.pos;for(;s.pos<e;){let n=s.readVarint();t=n===10?s.readString():n===21?s.readFloat():n===25?s.readDouble():n===32?s.readVarint64():n===40?s.readVarint():n===48?s.readSVarint():n===56?s.readBoolean():(s.skip(n),null)}if(t==null)throw new Error("unknown feature value");return t}var ea=class{constructor(t,e=t.length){let n=Object.create(null);for(;t.pos<e;){let i=t.readVarint();if(i===26){let r=new Vl(t,t.readVarint()+t.pos);r.length&&(n[r.name]=r)}else t.skip(i)}this.layers=n}};var nf=23283064365386963e-26,r1=12,sf=typeof TextDecoder>"u"?null:new TextDecoder("utf-8"),Gl=0,na=1,Lr=2,ia=5,Dr=class{constructor(t=new Uint8Array(16)){this.buf=ArrayBuffer.isView(t)?t:new Uint8Array(t),this.dataView=new DataView(this.buf.buffer),this.pos=0,this.type=0,this.length=this.buf.length}readFields(t,e,n=this.length){for(;this.pos<n;){let i=this.readVarint(),r=i>>3,o=this.pos;this.type=i&7,t(r,e,this),this.pos===o&&this.skip(i)}return e}readMessage(t,e){return this.readFields(t,e,this.readVarint()+this.pos)}readFixed32(){let t=this.dataView.getUint32(this.pos,!0);return this.pos+=4,t}readSFixed32(){let t=this.dataView.getInt32(this.pos,!0);return this.pos+=4,t}readFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getUint32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readSFixed64(){let t=this.dataView.getUint32(this.pos,!0)+this.dataView.getInt32(this.pos+4,!0)*4294967296;return this.pos+=8,t}readFloat(){let t=this.dataView.getFloat32(this.pos,!0);return this.pos+=4,t}readDouble(){let t=this.dataView.getFloat64(this.pos,!0);return this.pos+=8,t}readVarint(t){let e=this.buf,n,i;return i=e[this.pos++],n=i&127,i<128||(i=e[this.pos++],n|=(i&127)<<7,i<128)||(i=e[this.pos++],n|=(i&127)<<14,i<128)||(i=e[this.pos++],n|=(i&127)<<21,i<128)?n:(i=e[this.pos],n|=(i&15)<<28,o1(n,t,this))}readVarint64(){return this.readVarint(!0)}readSVarint(){let t=this.readVarint();return t%2===1?(t+1)/-2:t/2}readBoolean(){return!!this.readVarint()}readString(){let t=this.readVarint()+this.pos,e=this.pos;return this.pos=t,t-e>=r1&&sf?sf.decode(this.buf.subarray(e,t)):y1(this.buf,e,t)}readBytes(){let t=this.readVarint()+this.pos,e=this.buf.subarray(this.pos,t);return this.pos=t,e}readPackedVarint(t=[],e){let n=this.readPackedEnd();for(;this.pos<n;)t.push(this.readVarint(e));return t}readPackedSVarint(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSVarint());return t}readPackedBoolean(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readBoolean());return t}readPackedFloat(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFloat());return t}readPackedDouble(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readDouble());return t}readPackedFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed32());return t}readPackedSFixed32(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed32());return t}readPackedFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readFixed64());return t}readPackedSFixed64(t=[]){let e=this.readPackedEnd();for(;this.pos<e;)t.push(this.readSFixed64());return t}readPackedEnd(){return this.type===Lr?this.readVarint()+this.pos:this.pos+1}skip(t){let e=t&7;if(e===Gl)for(;this.buf[this.pos++]>127;);else if(e===Lr)this.pos=this.readVarint()+this.pos;else if(e===ia)this.pos+=4;else if(e===na)this.pos+=8;else throw new Error(`Unimplemented type: ${e}`)}writeTag(t,e){this.writeVarint(t<<3|e)}realloc(t){let e=this.length||16;for(;e<this.pos+t;)e*=2;if(e!==this.length){let n=new Uint8Array(e);n.set(this.buf),this.buf=n,this.dataView=new DataView(n.buffer),this.length=e}}finish(){return this.length=this.pos,this.pos=0,this.buf.subarray(0,this.length)}writeFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeSFixed32(t){this.realloc(4),this.dataView.setInt32(this.pos,t,!0),this.pos+=4}writeFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*nf),!0),this.pos+=8}writeSFixed64(t){this.realloc(8),this.dataView.setInt32(this.pos,t&-1,!0),this.dataView.setInt32(this.pos+4,Math.floor(t*nf),!0),this.pos+=8}writeVarint(t){if(t=+t||0,t>268435455||t<0){a1(t,this);return}this.realloc(4),this.buf[this.pos++]=t&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=(t>>>=7)&127|(t>127?128:0),!(t<=127)&&(this.buf[this.pos++]=t>>>7&127)))}writeSVarint(t){this.writeVarint(t<0?-t*2-1:t*2)}writeBoolean(t){this.writeVarint(+t)}writeString(t){t=String(t),this.realloc(t.length*4),this.pos++;let e=this.pos;this.pos=_1(this.buf,t,this.pos);let n=this.pos-e;n>=128&&rf(e,n,this),this.pos=e-1,this.writeVarint(n),this.pos+=n}writeFloat(t){this.realloc(4),this.dataView.setFloat32(this.pos,t,!0),this.pos+=4}writeDouble(t){this.realloc(8),this.dataView.setFloat64(this.pos,t,!0),this.pos+=8}writeBytes(t){let e=t.length;this.writeVarint(e),this.realloc(e);for(let n=0;n<e;n++)this.buf[this.pos++]=t[n]}writeRawMessage(t,e){this.pos++;let n=this.pos;t(e,this);let i=this.pos-n;i>=128&&rf(n,i,this),this.pos=n-1,this.writeVarint(i),this.pos+=i}writeMessage(t,e,n){this.writeTag(t,Lr),this.writeRawMessage(e,n)}writePackedVarint(t,e){e.length&&this.writeMessage(t,h1,e)}writePackedSVarint(t,e){e.length&&this.writeMessage(t,u1,e)}writePackedBoolean(t,e){e.length&&this.writeMessage(t,p1,e)}writePackedFloat(t,e){e.length&&this.writeMessage(t,f1,e)}writePackedDouble(t,e){e.length&&this.writeMessage(t,d1,e)}writePackedFixed32(t,e){e.length&&this.writeMessage(t,m1,e)}writePackedSFixed32(t,e){e.length&&this.writeMessage(t,g1,e)}writePackedFixed64(t,e){e.length&&this.writeMessage(t,x1,e)}writePackedSFixed64(t,e){e.length&&this.writeMessage(t,v1,e)}writeBytesField(t,e){this.writeTag(t,Lr),this.writeBytes(e)}writeFixed32Field(t,e){this.writeTag(t,ia),this.writeFixed32(e)}writeSFixed32Field(t,e){this.writeTag(t,ia),this.writeSFixed32(e)}writeFixed64Field(t,e){this.writeTag(t,na),this.writeFixed64(e)}writeSFixed64Field(t,e){this.writeTag(t,na),this.writeSFixed64(e)}writeVarintField(t,e){this.writeTag(t,Gl),this.writeVarint(e)}writeSVarintField(t,e){this.writeTag(t,Gl),this.writeSVarint(e)}writeStringField(t,e){this.writeTag(t,Lr),this.writeString(e)}writeFloatField(t,e){this.writeTag(t,ia),this.writeFloat(e)}writeDoubleField(t,e){this.writeTag(t,na),this.writeDouble(e)}writeBooleanField(t,e){this.writeVarintField(t,+e)}};function o1(s,t,e){let n=e.buf,i,r;if(r=n[e.pos++],i=(r&112)>>4,r<128||(r=n[e.pos++],i|=(r&127)<<3,r<128)||(r=n[e.pos++],i|=(r&127)<<10,r<128)||(r=n[e.pos++],i|=(r&127)<<17,r<128)||(r=n[e.pos++],i|=(r&127)<<24,r<128)||(r=n[e.pos++],i|=(r&1)<<31,r<128))return $s(s,i,t);throw new Error("Expected varint not more than 10 bytes")}function $s(s,t,e){return e?t*4294967296+(s>>>0):(t>>>0)*4294967296+(s>>>0)}function a1(s,t){let e,n;if(s>=0?(e=s%4294967296|0,n=s/4294967296|0):(e=~(-s%4294967296),n=~(-s/4294967296),e^4294967295?e=e+1|0:(e=0,n=n+1|0)),s>=18446744073709552e3||s<-18446744073709552e3)throw new Error("Given varint doesn't fit into 10 bytes");t.realloc(10),c1(e,n,t),l1(n,t)}function c1(s,t,e){e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos++]=s&127|128,s>>>=7,e.buf[e.pos]=s&127}function l1(s,t){let e=(s&7)<<4;t.buf[t.pos++]|=e|((s>>>=3)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127|((s>>>=7)?128:0),s&&(t.buf[t.pos++]=s&127)))))}function rf(s,t,e){let n=t<=16383?1:t<=2097151?2:t<=268435455?3:Math.floor(Math.log(t)/(Math.LN2*7));e.realloc(n);for(let i=e.pos-1;i>=s;i--)e.buf[i+n]=e.buf[i]}function h1(s,t){for(let e=0;e<s.length;e++)t.writeVarint(s[e])}function u1(s,t){for(let e=0;e<s.length;e++)t.writeSVarint(s[e])}function f1(s,t){for(let e=0;e<s.length;e++)t.writeFloat(s[e])}function d1(s,t){for(let e=0;e<s.length;e++)t.writeDouble(s[e])}function p1(s,t){for(let e=0;e<s.length;e++)t.writeBoolean(s[e])}function m1(s,t){for(let e=0;e<s.length;e++)t.writeFixed32(s[e])}function g1(s,t){for(let e=0;e<s.length;e++)t.writeSFixed32(s[e])}function x1(s,t){for(let e=0;e<s.length;e++)t.writeFixed64(s[e])}function v1(s,t){for(let e=0;e<s.length;e++)t.writeSFixed64(s[e])}function y1(s,t,e){let n="",i=t;for(;i<e;){let r=s[i],o=null,a=r>239?4:r>223?3:r>191?2:1;if(i+a>e)break;let l,c,h;a===1?r<128&&(o=r):a===2?(l=s[i+1],(l&192)===128&&(o=(r&31)<<6|l&63,o<=127&&(o=null))):a===3?(l=s[i+1],c=s[i+2],(l&192)===128&&(c&192)===128&&(o=(r&15)<<12|(l&63)<<6|c&63,(o<=2047||o>=55296&&o<=57343)&&(o=null))):a===4&&(l=s[i+1],c=s[i+2],h=s[i+3],(l&192)===128&&(c&192)===128&&(h&192)===128&&(o=(r&15)<<18|(l&63)<<12|(c&63)<<6|h&63,(o<=65535||o>=1114112)&&(o=null))),o===null?(o=65533,a=1):o>65535&&(o-=65536,n+=String.fromCharCode(o>>>10&1023|55296),o=56320|o&1023),n+=String.fromCharCode(o),i+=a}return n}function _1(s,t,e){for(let n=0,i,r;n<t.length;n++){if(i=t.charCodeAt(n),i>55295&&i<57344)if(r)if(i<56320){s[e++]=239,s[e++]=191,s[e++]=189,r=i;continue}else i=r-55296<<10|i-56320|65536,r=null;else{i>56319||n+1===t.length?(s[e++]=239,s[e++]=191,s[e++]=189):r=i;continue}else r&&(s[e++]=239,s[e++]=191,s[e++]=189,r=null);i<128?s[e++]=i:(i<2048?s[e++]=i>>6|192:(i<65536?s[e++]=i>>12|224:(s[e++]=i>>18|240,s[e++]=i>>12&63|128),s[e++]=i>>6&63|128),s[e++]=i&63|128)}return e}var M1="https://tiles.openfreemap.org/planet",b1="https://tiles.mapterhorn.com",S1={landcover:1,landuse:1,water:1,waterway:1,transportation:1,building:1,poi:1},sa=class{constructor(t){this.lat0=t.lat,this.lon0=t.lon,this.kx=t.kx,this.ky=t.ky,this.h0=t.h0,this.v=new Map,this.d=new Map,this.bytes=0,this.fail=0,this.tpl=fetch(M1).then(e=>e.json()).then(e=>e.tiles[0]).catch(()=>null)}tx(t,e){return(this.lon0+t/this.kx+180)/360*2**e}ty(t,e){let n=(this.lat0-t/this.ky)*Math.PI/180;return(1-Math.asinh(Math.tan(n))/Math.PI)/2*2**e}mx(t,e){return(t/2**e*360-180-this.lon0)*this.kx}mz(t,e){return-(Math.atan(Math.sinh(Math.PI*(1-2*t/2**e)))*180/Math.PI-this.lat0)*this.ky}get(t,e,n,i,r){let o=n+"/"+i+"/"+r,a=t.get(o);if(!a){a={ok:0,x:i,y:r,z:n,at:performance.now()},t.set(o,a);let l=c=>this[e](n,i,r).then(h=>{a.data=h,a.ok=1}).catch(h=>{if(c<2&&!/404/.test(h.message))return new Promise(u=>setTimeout(u,1500*(c+1))).then(()=>l(c+1));a.ok=-1,this.fail++});a.p=l(0)}return a}vec(t,e,n){return this.get(this.v,"loadVec",t,e,n)}dem(t,e,n){return this.get(this.d,"loadDem",t,e,n)}async loadDem(t,e,n){let i=await fetch(`${b1}/${t}/${e}/${n}.webp`);if(!i.ok&&t===14){let p=this.dem(12,e>>2,n>>2);if(await p.p,p.ok!==1)throw new Error("404");let m=p.data.h,d=(e&3)*128,x=(n&3)*128;return{up:1,at:(g,f)=>{let v=Math.min(510.99,d+g/4),y=Math.min(510.99,x+f/4),_=Math.floor(v),A=Math.floor(y),M=v-_,w=y-A,E=A*512+_;return(m[E]*(1-M)+m[E+1]*M)*(1-w)+(m[E+512]*(1-M)+m[E+513]*M)*w}}}if(!i.ok)throw new Error("HTTP "+i.status);let r=await i.blob();this.bytes+=r.size;let o=await createImageBitmap(r,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),a=o.width,l=document.createElement("canvas");l.width=l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(o,0,0),o.close();let h=c.getImageData(0,0,a,a).data,u=new Float32Array(a*a);for(let p=0;p<u.length;p++)u[p]=h[p*4]*256+h[p*4+1]+h[p*4+2]/256-32768-this.h0;if(t===14)for(let p=0;p<2;p++){let m=new Float32Array(a),d=p?a:1,x=p?1:a;for(let g=0;g<a;g++){for(let f=0;f<a;f++)m[f]=u[g*x+f*d];for(let f=0;f<a;f++){let v=y=>m[y<0?0:y>=a?a-1:y];u[g*x+f*d]=(v(f-3)+v(f-2)*2+v(f-1)*3+m[f]*4+v(f+1)*3+v(f+2)*2+v(f+3))/16}}}return{n:a,h:u}}async loadVec(t,e,n){let i=await this.tpl;if(!i)throw new Error("404 mapa");let r=await fetch(i.replace("{z}",t).replace("{x}",e).replace("{y}",n));if(!r.ok)throw new Error("HTTP "+r.status);let o=await r.arrayBuffer();this.bytes+=o.byteLength;let a=new ea(new Dr(o)),l={};for(let c of Object.keys(a.layers)){if(!S1[c])continue;let h=a.layers[c],u=l[c]=[],p=h.extent;for(let m=0;m<h.length;m++){let d=h.feature(m),x=d.properties;if(!(c==="poi"&&x.class!=="place_of_worship"))for(let g of w1(d.loadGeometry(),d.type)){let f=1e9,v=-1e9,y=1e9,_=-1e9,A=g.map(M=>{let w=new Float32Array(M.length*2);return M.forEach((E,S)=>{let b=this.mx(e+E.x/p,t),C=this.mz(n+E.y/p,t);w[2*S]=b,w[2*S+1]=C,b<f&&(f=b),b>v&&(v=b),C<y&&(y=C),C>_&&(_=C)}),w});u.push({t:d.type,c:x.class||"",s:x.subclass||"",b:x.brunnel||"",h:x.render_height||0,o:Math.sign(x.oneway||0),r:A,x0:f,x1:v,z0:y,z1:_})}}await new Promise(m=>setTimeout(m))}return l}prune(t,e,n){for(let i of[this.v,this.d])for(let[r,o]of i)o.z===14&&o.ok&&Math.max(Math.abs(o.x+.5-this.tx(t,14)),Math.abs(o.y+.5-this.ty(e,14)))>n&&i.delete(r)}};function w1(s,t){if(t!==3)return s.map(n=>[n]);let e=[];for(let n of s){let i=0;for(let r=0;r<n.length-1;r++)i+=n[r].x*n[r+1].y-n[r+1].x*n[r].y;i>0||!e.length?e.push([n]):e[e.length-1].push(n)}return e}function vi(s){if(s.path)return s.path;let t=s.path=new Path2D;for(let e of s.r){t.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)t.lineTo(e[n],e[n+1]);s.t===3&&t.closePath()}return t}var Xl={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},Hi=Xl.leto,af=()=>"juh",cf=s=>{af=s},E1=[0,1,4,-1,4,5,-1,7,-1,8,-1,0,5,-1],T1=[0,1,2,3,2,5,6,7,8,2,6,0],lf=s=>{Hi=Xl[s]||Xl.leto},Wl={residential:"#6d7b40",industrial:"#85827a",commercial:"#8a877e",retail:"#8a877e",quarry:"#a39a88",cemetery:"#62774a",school:"#788347",hospital:"#788347",kindergarten:"#788347",pitch:"#4c8a37",stadium:"#4c8a37",playground:"#8a8a55",railway:"#7d7566",bus_station:"#6a6a6a",dam:"#8e8c84",track:"#a5613f",military:"#6b7a45",parking:"#5a5b5d",parking_strk:"#918a7c"},Ae={motorway:11,trunk:9,primary:8,secondary:7,tertiary:6.5,minor:5.4,service:4,track:2.8,path:1.6,chodnik:1.9},of={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e",chodnik:"#8d8b86"};function hf(s,t,e,n,i,r,o,a,l){let c=e/r,h=g=>{g.setTransform(1,0,0,1,0,0),g.globalAlpha=1};h(s),h(t),s.fillStyle="#5d7a2f",s.fillRect(0,0,e,e),t.fillStyle="#ff0000",t.fillRect(0,0,e,e),s.setTransform(c,0,0,c,-n*c,-i*c),t.setTransform(c,0,0,c,-n*c,-i*c),s.lineCap=t.lineCap="round",s.lineJoin=t.lineJoin="round";let u=(g,f)=>{for(let v of o)for(let y of v[g]||[])y.x1>n-8&&y.x0<n+r+8&&y.z1>i-8&&y.z0<i+r+8&&f(y)},p=(g,f,v)=>{let y=vi(g);s.fillStyle=f,s.fill(y,"evenodd"),v&&(t.fillStyle=v,t.fill(y,"evenodd"))};u("landuse",g=>{g.t===3&&Wl[g.c]&&p(g,Wl[g.c],g.c==="residential"||g.c==="cemetery"||g.c==="school"?"#d00000":"#000000")});let m=g=>u("landcover",f=>{f.t!==3||(f.c==="wood"?2:f.c==="farmland"?0:1)!==g||(f.c==="wood"?p(f,"#3b4423","#0000ff"):f.c==="farmland"?Zl(s,t,f,n,i,r,l):f.c==="rock"||f.c==="sand"?p(f,"#94907f","#000000"):f.c==="wetland"?p(f,"#5b6b35","#c80000"):p(f,"#5d7a2f","#ff0000"))});m(0),m(1),m(2),u("landuse",g=>{g.t===3&&(g.c==="pitch"||g.c==="quarry"||g.c==="parking"||g.c==="parking_strk")&&p(g,Wl[g.c],"#000000")});let d=(g,f,v,y,_)=>{let A=vi(g);_&&s.setLineDash(_),s.strokeStyle=v,s.lineWidth=f,s.stroke(A),s.setLineDash([]),y&&(t.strokeStyle=y,t.lineWidth=f,t.stroke(A))};u("waterway",g=>{if(g.t!==2||g.b==="tunnel")return;let f=g.c==="river"?9:g.c==="canal"?5:g.c==="stream"?2.4:1.4;d(g,f+3,"#56682f","#000000"),d(g,f,"#2f4a4a","#00ff00")}),u("water",g=>{g.t===3&&g.b!=="tunnel"&&p(g,"#2f4a4a","#00ff00")});for(let[g]of a){s.strokeStyle="#7c745f",t.strokeStyle="#000000",s.lineWidth=t.lineWidth=9;for(let f of[s,t])f.beginPath(),f.moveTo(g[0],g[1]),f.lineTo(g[2],g[3]),f.stroke()}let x=[];u("transportation",g=>{g.t===2&&Ae[g.c]&&!g.b&&x.push(g)}),x.sort((g,f)=>Ae[g.c]-Ae[f.c]);for(let g of x){let f=Ae[g.c];f<2&&!l||d(g,f+(f>3?2:1),f>3?"#80795f":"#6f7440","#000000")}for(let g of x){let f=Ae[g.c];d(g,f,of[g.c],"#000000"),l&&g.c==="track"&&d(g,.7,"#6d7a3a"),l&&f>=6.5&&(d(g,f-.5,"#c9c8c0"),d(g,f-.9,of[g.c]),d(g,.16,"#d8d7cf",null,f>9?[6,12]:[3,6]))}u("building",g=>{if(g.t===3){let f=vi(g);s.strokeStyle="#7f7a68",s.lineWidth=1.6,s.stroke(f),s.fillStyle="#6b675c",s.fill(f),t.fillStyle=t.strokeStyle="#000000",t.lineWidth=2.4,t.stroke(f),t.fill(f)}})}function ql(s){if(s.an!==void 0)return s.an;let t=s.r[0],e=0,n=0;for(let i=2;i<t.length;i+=2){let r=t[i]-t[i-2],o=t[i+1]-t[i-1],a=r*r+o*o;a>e&&(e=a,n=Math.atan2(o,r))}return s.an=Math.round(n/.2618)*.2618}function Yl(s,t,e,n){let i=(s.mi=s.mi||af(s.r[0][0],s.r[0][1]))==="juh"?T1:E1,r=ql(s),o=Math.cos(r),a=Math.sin(r),l=430,c=88,h=[],u=1e9,p=-1e9,m=1e9,d=-1e9;for(let[x,g]of[[t,e],[t+n,e],[t,e+n],[t+n,e+n]]){let f=x*o+g*a,v=-x*a+g*o;u=Math.min(u,f),p=Math.max(p,f),m=Math.min(m,v),d=Math.max(d,v)}for(let x=Math.floor(m/c);x*c<d;x++){let g=Me(x,7)%300;for(let f=Math.floor((u-g)/l);f*l+g<p;f++){let v=Me(f,x);h.push({x:f*l+g,z:x*c,h:v,id:i[v%i.length],L:l,W:c,ca:o,sa:a,u0:u,u1:p,v0:m,v1:d})}}return h}function Zl(s,t,e,n,i,r,o){let a=Yl(e,n,i,r),l=vi(e);if(!a.length)return;let{ca:c,sa:h}=a[0];t.fillStyle="#000000",t.fill(l,"evenodd"),s.save(),s.clip(l,"evenodd"),t.save(),t.clip(l,"evenodd"),s.transform(c,h,-h,c,0,0),t.transform(c,h,-h,c,0,0);for(let{x:u,z:p,h:m,id:d,L:x,W:g,u0:f,u1:v,v0:y,v1:_}of a){if(d<0){s.fillStyle="#5d7a2f",s.fillRect(u,p,x+.3,g+.3),t.fillStyle="#ff0000",t.fillRect(u,p,x+.3,g+.3);continue}let A=Hi[d],M=Math.max(u,f),w=Math.min(u+x,v),E=Math.max(p,y-2),S=Math.min(p+g,_+2);s.fillStyle=A[0],s.fillRect(u,p,x+.3,g+.3),A[1]&&(t.fillStyle=`rgb(${64+d*8},0,0)`,t.fillRect(u+1,p+1.6,x-2,g-1.6));let b=()=>{s.fillStyle="#5d7a2f",s.fillRect(M,p,w-M,1.6),s.fillRect(u,E,1,S-E),t.fillStyle="#ff0000",t.fillRect(M,p,w-M,1.6),t.fillRect(u,E,1,S-E)};if(w<=M)continue;if(!o){b();continue}for(let L=0;L<16;L++){let T=Me(m%9973+L*31,L*17+5),k=u+T%x,W=p+(T>>>9)%g,X=9+(T>>>16)%26;if(!(k+X*2<M||k-X*2>w)){s.fillStyle=T&1?"rgba(30,22,8,.075)":"rgba(255,240,190,.07)";for(let K of[1,.72,.45])s.beginPath(),s.ellipse(k,W,X*2*K,X*.8*K,0,0,6.3),s.fill()}}let C=A[1]===0||A[3]===.75,N=C?.9:.6,I=u+9,R=u+x-9,F=Math.max(M,I),P=Math.min(w,R);s.fillStyle=A[1]===0?"rgba(24,16,8,.34)":C?"rgba(48,36,16,.36)":"rgba(40,34,14,.15)";for(let L=p+1.6;L<p+g;L+=N)L>E&&L<S&&s.fillRect(F,L,Math.max(0,P-F),N*.45);if(A[1]===0){s.fillStyle="rgba(190,160,120,.13)";for(let L=p+2.05;L<p+g;L+=N)L>E&&L<S&&s.fillRect(F,L,Math.max(0,P-F),N*.3);s.fillStyle="rgba(20,14,8,.18)";for(let L=p+1.6;L<p+g;L+=9)L>E-1&&L<S&&s.fillRect(F,L,Math.max(0,P-F),.7)}s.fillStyle="rgba(36,28,12,.22)";for(let[L,T]of[[u,I],[R,u+x]])for(let k=Math.max(L,M-1);k<Math.min(T,w);k+=N)s.fillRect(k,E,N*.45,S-E);if(A[1]){s.fillStyle="rgba(70,54,28,.5)";for(let L=p+13;L<p+g;L+=24)for(let T of[0,1.9])s.fillRect(F,L+T,Math.max(0,P-F),.5)}b()}s.restore(),t.restore()}var js={uSn:{value:new ne(9999,0)},uAlt:{value:0},uRok:{value:new q(0,0,0)},uMok:{value:0},uKraj:{value:0}},yi=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function Vi(s,t,e,n){let i=s.onBeforeCompile;return s.customProgramCacheKey=()=>"sneh-"+t,s.onBeforeCompile=(r,o)=>{i&&i.call(s,r,o),Object.assign(r.uniforms,js),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+yi).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},s}var hn=-.6;function _n(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Me=(s,t)=>(Math.imul(s,73856093)^Math.imul(t,19349663))>>>0,Mn=`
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
}`;function df(s,t,e,n=!0){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new qe(i);return n&&(r.colorSpace=ye),r.anisotropy=8,r}function pf(){let s=_n(7),t=df(512,512,(e,n)=>{e.fillStyle="#b4b4b4",e.fillRect(0,0,n,n);for(let i=0;i<16e3;i++){let r=s()*n,o=s()*n,a=4+s()*12,l=s()*6.28,c=90+s()*165|0;e.strokeStyle=`rgba(${c},${c},${c*.9|0},.55)`,e.lineWidth=.8+s();for(let h of[0,-n,n])for(let u of[0,-n,n])r+h<-14||r+h>n+14||o+u<-14||o+u>n+14||(e.beginPath(),e.moveTo(r+h,o+u),e.lineTo(r+h+Math.cos(l)*a,o+u+Math.sin(l)*a),e.stroke())}},!1);return t.wrapS=t.wrapT=di,t}var ra=class{constructor(t,e,n,i){this.scene=t,this.net=e,this.blocked=n,this.land=i,this.T=24,this.tiles=new Map,this.pool=[],this.density=4,this.R=3;let r=[],o=[],a=_n(3);for(let l=0;l<7;l++){let c=a()*6.28,h=a()*.2,u=Math.cos(c)*h,p=Math.sin(c)*h,m=a()*6.28,d=.012+a()*.012,x=.55+a()*.45,g=.1+a()*.16,f=Math.cos(m)*d,v=Math.sin(m)*d,y=-Math.sin(m)*g,_=Math.cos(m)*g,A=[[u-f,0,p-v],[u+f,0,p+v],[u-f*.8+y*.3,.55*x,p-v*.8+_*.3],[u+f*.8+y*.3,.55*x,p+v*.8+_*.3],[u+y,x,p+_]];for(let M of[0,1,2,2,1,3,2,3,4])r.push(...A[M]),o.push(A[M][1])}this.base={pos:new wt(r,3),nor:new wt(r.map((l,c)=>c%3===1?1:0),3)},this.u={uT:{value:0},uR:{value:60}},this.rok(),Object.assign(this.u,js),this.mat=new Te({side:ze}),this.mat.onBeforeCompile=l=>{Object.assign(l.uniforms,this.u),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 inst; attribute float ih; attribute vec3 ic; uniform float uT,uR; varying vec3 vG;`+Mn+yi).replace("#include <begin_vertex>",`float ca=cos(inst.z),sa=sin(inst.z); vec3 transformed=vec3(position.x*ca-position.z*sa,position.y,position.x*sa+position.z*ca);
          vec2 wb=(modelMatrix*vec4(inst.x,0.0,inst.y,1.0)).xz; float dd=distance(wb,cameraPosition.xz);
          float sk=sneh(vec3(wb.x,ih,wb.y),1.0), sc=inst.w*(1.0-smoothstep(uR*0.62,uR,dd))*(1.0-0.5*sk)*(ic.x<0.0?1.0-0.35*uRok.x:1.0); transformed*=vec3(1.0,0.34,1.0)*sc;
          float wi=sin(uT*1.7+wb.x*0.35+wb.y*0.21)*0.5+sin(uT*3.9+wb.x*1.3)*0.2; transformed.xz+=vec2(wi,wi*0.6)*position.y*position.y*0.12*sc;
          transformed.xz+=inst.xy; transformed.y+=ih; float fl=mtH(floor(wb*7.0)); vG=ic.x<0.0?meadow(wb)*(0.55+1.15*position.y):ic*(0.5+0.75*position.y); if(uRok.x+uRok.y<0.5&&ic.x<0.0&&position.y>0.72&&fl>0.955&&mtN(wb*0.05)>0.48) vG=fl>0.985?vec3(0.75,0.74,0.7):fl>0.968?vec3(0.72,0.55,0.05):vec3(0.42,0.2,0.5); vG=mix(vG,SNF,sk*0.45);`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.0,1.0,0.0);"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <color_fragment>","diffuseColor.rgb=vG;").replace("#include <normal_fragment_begin>",te.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}rok(){let t=new zt;this.crops=Hi.map(([e,n,i])=>n?[...t.set(i||e).toArray().map(r=>r*1.12),n]:null)}clear(){for(let t of this.tiles.values())this.scene.remove(t),t.geometry.dispose();this.tiles.clear()}set(t,e){this.clear(),this.density=t,this.R=e,this.u.uR.value=e*this.T}build(t,e){let n=this.T,i=_n(Me(t,e)),r=Math.round(n*n*this.density),o=new Float32Array(r*4),a=new Float32Array(r),l=new Float32Array(r*3),c=0,h=0,u=t*n,p=e*n,m=this.net.around(u+n/2,p+n/2,n).filter(_=>ki.segDist(_,u+n/2,p+n/2)<n*.75+4),d=this.blocked(u+n/2,p+n/2,n),x=this.land.riadky(u+n/2,p+n/2),g=Math.cos(x||0),f=Math.sin(x||0);for(let _=0;_<r;_++){let A=i()*n,M=i()*n,w=i()*6.28,E=.6+i()*.8,S=!0;if(x!==null){let N=this.land.at(u+A,p+M),I=N&&N[1]>=60&&N[1]<140?Math.round((N[1]-64)/8):-1,R=I>=0&&Hi[I]&&Hi[I][3];if(R){let F=u+A,P=p+M,L=F*g+P*f,T=Math.round((-F*f+P*g)/R)*R+(i()-.5)*R*.22;A=L*g-T*f-u,M=L*f+T*g-p}}for(let N of m)if(ki.segDist(N,u+A,p+M)<3){S=!1;break}S&&d&&(S=!d(u+A,p+M));let b=S?this.land.at(u+A,p+M):null,C=b&&b[1]>=60&&b[1]<140?this.crops[Math.round((b[1]-64)/8)]:null;if(b&&(b[1]>150||C)){let N=c/4;a[N]=b[0],h=b[0],C?(l[3*N]=C[0],l[3*N+1]=C[1],l[3*N+2]=C[2]):l[3*N]=-1,o[c++]=A,o[c++]=M,o[c++]=w,o[c++]=C?E*C[3]:E}}let v=new xi;v.setAttribute("position",this.base.pos),v.setAttribute("normal",this.base.nor),v.setAttribute("inst",new cn(o.subarray(0,c),4)),v.setAttribute("ic",new cn(l.subarray(0,c/4*3),3)),v.setAttribute("ih",new cn(a.subarray(0,c/4),1)),v.instanceCount=c/4,v.boundingSphere=new Cn(new q(n/2,h,n/2),n*1.1);let y=new Zt(v,this.mat);return y.position.set(u,-.03,p),y.receiveShadow=!0,y.visible=c>0,y}update(t,e){if(this.u.uT.value+=e,!this.density)return;let n=Math.floor(t.x/this.T),i=Math.floor(t.z/this.T),r=0;if(t.y-this.land.y(t.x,t.z,t.y)>40){for(let o of this.tiles.values())o.visible=!1;return}for(let o=0;o<=this.R&&r<2;o++)for(let a=-o;a<=o&&r<2;a++)for(let l=-o;l<=o&&r<2;l++){if(Math.max(Math.abs(a),Math.abs(l))!==o)continue;let c=n+a+","+(i+l);if(!this.tiles.has(c)&&this.land.at((n+a+.5)*this.T,(i+l+.5)*this.T)){let h=this.build(n+a,i+l);this.tiles.set(c,h),this.scene.add(h),r++}}for(let[o,a]of this.tiles){let[l,c]=o.split(",").map(Number);Math.max(Math.abs(l-n),Math.abs(c-i))>this.R+1&&(this.scene.remove(a),a.geometry.dispose(),this.tiles.delete(o))}}};function Js(s,t){let e=_n(s==="needle"||s==="mak"?11:23);return df(256,256,(n,i)=>{if(n.clearRect(0,0,i,i),s==="needle"||s==="mak"){let r=s==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let p=a+Math.cos(c)*h,m=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(p,m),n.stroke(),r)for(let d=0;d<h/1.6;d++){let x=d/(h/1.6),g=a+(p-a)*x,f=l+(m-l)*x,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let y of[-1,1]){let _=c+y*(.7+e()*.4),A=9+e()*7;n.beginPath(),n.moveTo(g,f),n.lineTo(g+Math.cos(_)*A,f+Math.sin(_)*A),n.stroke()}}if(u<1)for(let d=1;d<9;d++)for(let x of[-1,1])o(a+(p-a)*d/9,l+(m-l)*d/9,c+x*.85,h*.42*(1.1-d/9),u+1)};o(6,i/2,0,i-24,0)}else if(s==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*i*.3,l=i/2+Math.cos(o)*a,c=i/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let p=e()*6.28,m=i*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(p)*m,c+Math.sin(p)*m),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,p=a+Math.sin(l)*c,m=.8+e()*.4;if(n.strokeStyle=`rgb(${122*m|0},${108*m|0},${94*m|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,p),n.stroke(),c>16)for(let d=0;d<3;d++){let x=.35+e()*.65;r(o+(u-o)*x,a+(p-a)*x,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(i/2,i/2,o/5*6.28+e()*.5,i*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*i*.43,c=i/2+Math.cos(a)*l,h=i/2+Math.sin(a)*l,u=.65+e()*.6,p=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let m=r[e()*r.length|0];n.fillStyle=`rgb(${m[0]*u|0},${m[1]*u|0},${m[2]*u|0})`,n.beginPath(),n.ellipse(0,0,p,p*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-p,0),n.lineTo(p,0),n.stroke(),n.restore()}}})}var Ks=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,i,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof i=="function"?i(c):i;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new se;return t.setAttribute("position",new wt(this.p,3)),t.setAttribute("normal",new wt(this.n,3)),t.setAttribute("uv",new wt(this.uv,2)),t.setAttribute("color",new wt(this.c,3)),t.setIndex(this.i),t}},ue=(s,t,e)=>new q(s,t,e);function zr(s,t={}){let e=_n(s),n=t.H||15,i=new Ks;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,p=a*(.8+e()*.35),m=-.28-o*.22+e()*.12,d=ue(Math.cos(u)*Math.cos(m),Math.sin(m),Math.sin(u)*Math.cos(m)),x=ue(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),g=.75+e()*.3,f=ue(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();i.quad(d.clone().multiplyScalar(p/2).add(ue(0,r,0)),d.multiplyScalar(p/2),x.multiplyScalar(p*.36*g),f,[v,v,v])}}return i.quad(ue(0,n-.5,0),ue(0,.8,0),ue(.3,0,0),ue(0,1,0),[1,1,1]),i.quad(ue(0,n-.5,0),ue(0,.8,0),ue(0,0,.3),ue(0,1,0),[1,1,1]),{leaf:i.geo(),trunk:new Ln(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function _i(s,t,e,n={}){let i=_n(s),r=new Ks,o=[],a=(n.t||[1,1,1]).map(m=>m*1.3),[l,c]=n.y||[.42,.36];for(let m=0;m<(n.n||9);m++){let d=i()*6.28,x=m?e*.27*(.5+i()*.7):0;o.push([ue(Math.cos(d)*x,t*(l+i()*c),Math.sin(d)*x),e*(.2+i()*.1)*(n.b||1)])}let h=ue(0,t*.56,0),u=n;if(n.vis)for(let m=0;m<90;m++){let d=i()*6.28,x=e*(.28+i()*.2),g=ue(Math.cos(d)*x,t*(.2+i()*.4),Math.sin(d)*x),f=.7+i()*.35;r.quad(g,ue(-Math.sin(d)*.45,0,Math.cos(d)*.45),ue(Math.cos(d)*.12,1.25,Math.sin(d)*.12),ue(Math.cos(d),.5,Math.sin(d)).normalize(),[f*a[0],f*a[1],f*a[2]])}for(let[m,d]of o)for(let x=0;x<(u.f||44);x++){let g=ue(i()-.5,i()-.42,i()-.5).normalize(),f=m.clone().addScaledVector(g,d*(.72+i()*.35)),v=.62+i()*.5,y=ue(i()-.5,i()-.5,i()-.5).cross(g).normalize(),_=g.clone().cross(y).normalize().addScaledVector(g,(i()-.5)*.9).normalize(),A=.62+.55*Math.min(1,f.distanceTo(h)/(e*.46));r.quad(f,y.multiplyScalar(v),_.multiplyScalar(v),f.clone().sub(h).normalize().lerp(g,.4).add(ue(0,.25,0)).normalize(),[A*(.92+i()*.16)*a[0],A*a[1],A*.9*a[2]])}let p=u.k||1;return{leaf:r.geo(),trunk:new Ln(.13*p,.3*p,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function A1(s){let t=_n(s),e=16,n=new Ks,i=[],r=new _e,o=a=>ue(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new Ln(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new ie().compose(l.add(c).multiplyScalar(.5),new Ne().setFromUnitVectors(ue(0,1,0),h.normalize()),ue(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),p=ue(Math.cos(c)*u,h+.5,Math.sin(c)*u),m=1.45-l*.35+t()*.2;i.push([p,m]);let d=o(h-.55);u&&r.rod([d.x,d.y,d.z],[p.x*.85,p.y-.2,p.z*.85],.05,16777215,5)}for(let[a,l]of i)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,p=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),m=ue(Math.cos(h)*p,Math.min(1,u),Math.sin(h)*p),d=a.clone().add(ue(m.x*l,m.y*l*.52,m.z*l).multiplyScalar(.62+t()*.4)),x=.4+t()*.2,g=ue(t()-.5,t()-.5,t()-.5).cross(m).normalize(),f=m.clone().cross(g).normalize().addScaledVector(m,(t()-.5)*1.1).normalize(),v=.6+.42*(m.y*.5+.5)+t()*.12;n.quad(d,g.multiplyScalar(x),f.multiplyScalar(x),m.clone().add(ue(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var R1=s=>{let t=_i(s,11.5,5.4);return t.trunk=new Ln(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function C1(s){let t=_n(s),e=new Ks;for(let n=0;n<150;n++){let i=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=ue(Math.cos(i)*r*.4,1,Math.sin(i)*r*.4).normalize(),l=ue(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(ue(Math.cos(i)*r,o,Math.sin(i)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new Ln(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var uf=[2,3,4,6,8,9,10,11,15].map(s=>"dr=="+s+".0").join("||"),mf="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",P1="smoothstep(uNr-46.0,uNr-8.0,distance(";function ff(s,t,e){let n=s.onBeforeCompile,i=s.customProgramCacheKey;return s.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":i.call(s)),s.onBeforeCompile=(r,o)=>{n&&n.call(s,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${P1}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+mf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},s}var oa=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new q(1e9,0,0)},uHole:{value:0}};let n={needle:Js("needle"),leaf:Js("leaf"),tuft:Js("tuft"),mak:Js("mak")},i=r=>ff(new Te({color:r||5062451}),this.u,"kmen");this.types=[zr(1),zr(2),_i(5,11,8.5),_i(8,8,7),_i(9,2.2,2.8),A1(3),R1(12),zr(21),_i(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),_i(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),_i(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),_i(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),zr(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),C1(41),zr(43,{H:18,w:2.7,e:.55,bark:7828330}),_i(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new Te({map:n[r.tex],alphaTest:.42,side:ze,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",te.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},Vi(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,Mn),ff(o,this.u,"list");let a=(l,c)=>{let h=new vn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,i(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:Js("leaf",t),mak:Js("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let i=this.types.length,r=new Gn(192*i,512,{type:as,generateMipmaps:!0,minFilter:hi,samples:4}),o=new zt;this.kresliAtlas=()=>{let m=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((d,x)=>{let g=new Ni,f=new Bs(-d.W/2,d.W/2,d.H,0,.1,60);f.position.set(0,0,30),g.add(new Zt(d.leaf,new Pe({map:d.map,alphaTest:.35,side:ze,vertexColors:!0})),new Zt(d.trunk,new Pe({color:d.bark||5062451}))),r.viewport.set(x*192+6,0,180,512),r.scissor.set(x*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(g,f)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,m)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[m,d]of[[1,0],[0,1]]){let x=a.length/3;for(let[g,f]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(m*g/2,f,d*g/2);let v=ue(m*g*.6,.35+f*.6,d*g*.6).normalize();l.push(v.x,v.y,v.z),c.push(g/2+.5,f)}h.push(x,x+1,x+2,x,x+2,x+3)}this.quad={p:new wt(a,3),n:new wt(l,3),uv:new wt(c,2),ix:h};let u=this.impM=new Te({map:r.texture,alphaTest:.3,side:ze}),p=this.types.map(m=>`vec2(${m.W.toFixed(2)},${m.H.toFixed(2)})`).join(",");u.onBeforeCompile=m=>{Object.assign(m.uniforms,this.u,js),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
${Mn}${yi}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${i}]=vec2[${i}](${p});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${i}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+uf+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+uf+")?0.34:0.52)*(0.45+0.55*position.y); }"),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+mf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",te.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let i=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let p=Math.floor((Math.min(t.z,n[2])-h)/r);p<=Math.floor((Math.max(t.z,n[2])+h)/r);p++){let m=e.ch.get(u+","+p);if(!(!m||!m.trees))for(let d of m.trees){let x=this.types[d[3]],g=x.W*d[4]*.5+1,f=((d[0]-t.x)*o+(d[2]-t.z)*l)/c;f=f<0?0:f>1?1:f,Math.hypot(t.x+o*f-d[0],t.z+l*f-d[2])<g&&t.y+a*f<d[1]+x.H*d[4]+.5&&i.add(d)}}return i}impostors(t,e,n,i){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new Cn,l=1e9,c=-1e9;t.forEach((u,p)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],p*4),o.set([u[3],u[5],u[6]],p*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new xi;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new cn(r,4)),h.setAttribute("ib",new cn(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,i&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new Zt(h,i?this.farM:this.impM)}update(t,e,n){let i=n?this.between(t,e,n):null,r=i?i.size+":"+[...i].reduce((f,v)=>f+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new ie,c=new Ne,h=ue(0,1,0),u=ue(0,0,0),p=ue(1,1,1),m=new zt,d=this.types.map(()=>0),x=Math.floor(t.x/a)*a,g=Math.floor(t.z/a)*a;for(let f=Math.floor((t.x-o)/a);f<=Math.floor((t.x+o)/a);f++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let y=e.ch.get(f+","+v);if(!(!y||!y.trees))for(let _ of y.trees){if(i&&i.has(_)||Math.hypot(_[0]-t.x,_[2]-t.z)>=o||d[_[3]]>=this.CAP)continue;let A=this.types[_[3]],M=d[_[3]]++;c.setFromAxisAngle(h,_[5]),u.set(_[0]-x,_[1],_[2]-g),p.setScalar(_[4]),l.compose(u,c,p),m.setScalar(_[6]),A.leafM.setMatrixAt(M,l),A.leafM.setColorAt(M,m),A.trunkM.setMatrixAt(M,l)}}this.types.forEach((f,v)=>{for(let y of[f.leafM,f.trunkM])y.count=d[v],y.visible=d[v]>0,y.position.set(x,0,g),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var Jl="0123456789/-,.abcdefABCDEFGHIJKL",Gi=8,$l=null;function gf(){if($l)return $l;let s=document.createElement("canvas"),t=64,e=96;s.width=t*Gi,s.height=e*4;let n=s.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...Jl].forEach((r,o)=>n.fillText(r,(o%Gi+.5)*t,(Math.floor(o/Gi)+.55)*e,t-6));let i=new qe(s);return i.anisotropy=8,$l=new Te({alphaMap:i,alphaTest:.4,vertexColors:!0})}var aa=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,i,r,o=9){t=[...String(t)].filter(u=>Jl.includes(u));let a=i*.6;a*t.length>o&&(i*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new zt(r);t.forEach((u,p)=>{let m=Jl.indexOf(u),d=(p-t.length/2)*a,x=d+a,g=m%Gi/Gi,f=1-Math.floor(m/Gi)/4,v=[[d,-i/2,g,f-.25],[x,-i/2,g+1/Gi,f-.25],[x,i/2,g+1/Gi,f],[d,i/2,g,f]];for(let y of[0,1,2,0,2,3]){let[_,A,M,w]=v[y];this.p.push(e[0]+n[0]*_,e[1]+A,e[2]+n[1]*_),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(M,w)}})}get empty(){return!this.p.length}build(){let t=new se;for(let[e,n,i]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new wt(n,i));return t}},Qs=15856108,Mi=1447962,jl=9278102,I1=12854813,L1=15909376;function D1(s,t,e,n,i,r=2.45){for(let o of[1,-1]){let a=t-i*r*o,l=e+n*r*o;if(s.net.near(a,l,5)<r-.2)continue;let c=s.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function xf(s,t,e,n,i,r){let o=e.t==="km",a=D1(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-i,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],p=Math.atan2(-e.fx,-e.fz),m=(f,v,y)=>[l+u[0]*f-e.fx*(y+.05),h+v,c+u[1]*f-e.fz*(y+.05)],d=(f,v=.035,y=jl)=>s.rod([l,h+hn-.2,c],[l,h+f,c],v,y,6),x=(f,v,y,_)=>o?s.box(l,h+f,c,v,y,.075,_,p):s.box(...m(0,f,0),v,y,.03,_,p),g=(f,v,y,_,A)=>t.text(f,m(0,v,.025),u,y,_,A);if(o){let f=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),y=v===0;d(y?1:.75);let _=y?1.15:.9,A=Math.max(.3,String(f).length*.15+.08);x(_,A,.52,Qs);for(let M of[1,-1]){let w=.042*M,E=[u[0]*M,u[1]*M],S=[l-e.fx*w,0,c-e.fz*w];t.text(f,[S[0],h+_+.12,S[2]],E,.24,Mi,A-.05),t.text(v,[S[0],h+_-.13,S[2]],E,.2,Mi)}return}if(e.t==="v"){d(2.35),x(2.1,.5,.62,Mi),s.box(...m(0,2.1,.006),.44,.56,.03,Qs,p),g(e.v,2.1,.36,Mi,.4);return}if(e.t==="w"){d(1.95);let f=(v,y,_)=>s.tri(m(-v,2.1+v*.62,y),m(0,2.1-v*1,y),m(v,2.1+v*.62,y),_);f(.52,.03,Mi),f(.44,.036,L1),s.tri(m(.52,2.42,0),m(0,1.58,0),m(-.52,2.42,0),jl),t.text(e.v,m(0,2.17,.045),u,.26,Mi,.46);return}if(e.t==="k"){for(let f=0;f<6;f++)s.rod([l,h+hn+f*.42,c],[l,h+hn+(f+1)*.42,c],.075,f%2?Qs:I1,8);return}if(e.t==="z"){d(1.75),x(1.75,1.5,.46,Mi),s.box(...m(0,1.75,.006),1.44,.4,.03,Qs,p);for(let f of[-.42,0,.42]){let v=(y,_)=>m(f+y,1.75+_,.026);s.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),Mi)}return}if(e.t==="s"){d(1.5,.05,Qs);let f=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let y=f*v,_=.62,A=Math.cos(y)*_,M=Math.sin(y)*_,w=.055*v,E=(S,b)=>[l+u[0]*S*v-e.fx*w,h+1.35+b,c+u[1]*S*v-e.fz*w];s.quad(E(0,-.13),E(A,M-.13),E(A,M+.13),E(0,.13),Qs),s.quad(E(0,.13),E(A,M+.13),E(A,M-.13),E(0,-.13),jl),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(w+.012*v),h+1.35+M*.48,c+u[1]*.3*v-e.fz*(w+.012*v)],[u[0]*v,u[1]*v],.19,Mi)}}}function vf(s,t,e,n,i){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=i,u=[-h[1],h[0]],p=Math.atan2(-h[1],h[0]),m=(d,x,g)=>[o+h[0]*d+u[0]*x,l+g,a+h[1]*d+u[1]*x];if(e.n&&n%6===2){let x=Math.max(.5,e.n.length*.26+.16);s.box(...m(0,0,3),x,.52,.07,1196175,p);for(let g of[1,-1])t.text(e.n,m(0,.045*g,3),[-h[0]*g,-h[1]*g],.36,16777215,x-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&i.je("pristresok",2.1,2.8)){let x=Math.min(1.5,c-1),g=i.vol*(c/2-x/2-.12);for(let f of[-1.9,1.9])for(let v of[-x/2,x/2])s.rod(m(g+v,f,0),m(g+v,f,2.35),.04,5991024);s.box(...m(g,0,2.42),x+.35,.08,4.2,4082256,p).box(...m(g+(i.vol||1)*x/2,0,1.25),.03,1.8,3.8,10466491,p).box(...m(g+(i.vol||1)*(x/2-.3),0,.45),.4,.05,3,9067052,p);for(let f of[-1.9,1.9])s.box(...m(g,f,1.25),x,1.8,.03,10466491,p)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&i.je("strecha",i.L/2,4.2)){let d=c-.5;s.box(...m(0,0,3.75),d,.12,i.L+.05,7173240,p).box(...m(0,0,3.62),.24,.16,i.L+.05,5002072,p);for(let x of[-1,1])s.box(...m(x*d/2,0,3.7),.05,.3,i.L+.05,5002072,p);n%2&&s.rod(m(0,0,0),m(0,0,3.7),.1,5002072,8)}}var tr=(s,t,e)=>{let n=!1;for(let i=0,r=s.length-1;i<s.length;r=i++)s[i][1]>e!=s[r][1]>e&&t<(s[r][0]-s[i][0])*(e-s[i][1])/(s[r][1]-s[i][1])+s[i][0]&&(n=!n);return n},un=200,z1=new q(0,1,0);function Kl(s,t,e){return s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},s}function U1(){let s=_n(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=s()*t,a=s()*t,l=4+s()*6,c=5+(s()*3|0),h=s()*6.28,u=92+s()*88,p=s()*16,m=[];for(let d=0;d<c;d++){let x=h+d/c*6.28,g=l*(.7+s()*.45);m.push([Math.cos(x)*g,Math.sin(x)*g*.85])}for(let d of[0,-t,t])for(let x of[0,-t,t]){let g=o+d,f=a+x;if(g<-12||g>t+12||f<-12||f>t+12)continue;let v=(y,_,A)=>{n.beginPath(),m.forEach((M,w)=>w?n.lineTo(g+M[0]*A+y,f+M[1]*A+_):n.moveTo(g+M[0]*A+y,f+M[1]*A+_)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+p|0},${u+p*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let i=new qe(e);return i.wrapS=i.wrapT=di,i.anisotropy=12,i.colorSpace=ye,i}function Ur(s,t={}){let e=t.w||1024,n=t.h||192,i=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(s).width>e*.9);r.fillText(s,e/2,n*.53);let a=new qe(i);return a.colorSpace=ye,a.anisotropy=8,new Dn({map:a,roughness:.5})}var ca=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new Te({map:U1()}),top:new Dn({color:12172480,metalness:.95,roughness:.28}),side:Kl(new Dn({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:Kl(new Te({color:16777215}),2.5,.28),stat:Kl(new Dn({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new Pe({vertexColors:!0,fog:!1}),wire:new gi({color:2762790}),mast:new Dn({vertexColors:!0,roughness:.6,metalness:.35})},Vi(this.m.ballast,"lozko",.62,Mn),Vi(this.m.sleeper,"podval",.5,Mn),Vi(this.m.stat,"stanica",.92,Mn),this.sleeperG=new Tn(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new _e,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map}obj(t,e,n,i,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:i,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,i){let r=Math.floor(t/un)+","+Math.floor(e/un);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(i);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,i=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let p=o.s[u]-o.s[u-1],m=Math.ceil(p/25),d=[];for(let x=1;x<m;x++)d.push(x/m);for(let x of[...o.br,...o.tu])for(let g of x){let f=(g-o.s[u-1])/p;f>.001&&f<.999&&d.push(f)}d.sort((x,g)=>x-g);for(let x of d)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*x,o.z[u-1]+(o.z[u]-o.z[u-1])*x,o.s[u-1]+p*x])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,p)=>u.some(m=>p>=m[0]-.05&&p<=m[1]+.05);a.forEach((u,p)=>{let m=a[Math.max(0,p-1)],d=a[Math.min(a.length-1,p+1)],x=Math.hypot(d[0]-m[0],d[1]-m[1])||1;u.push((d[0]-m[0])/x,(d[1]-m[1])/x,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,p]of[[o.br,"decks"],[o.tu,"tubes"]])for(let m of u)for(let d=m[0],x=Math.max(1,Math.ceil((m[1]-m[0])/180)),g=0;g<x;g++){let f=d+(m[1]-d)*g/x,v=d+(m[1]-d)*(g+1)/x,y=n.at(o.i,(f+v)/2);i(y.x,y.z,p,{e:o.i,a:f,b:v,p0:g===0,p1:g===x-1,L:m[1]-m[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let p=(a[u][0]+a[u-1][0])/2,m=(a[u][1]+a[u-1][1])/2,d=Math.floor(p/un)+","+Math.floor(m/un);d!==h&&(h=d,c={e:o.i,pts:[a[u-1]]},i(p,m,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let p=n.at(o.i,u?o.len:0),m=u?1:-1;i(p.x,p.z,"stops",{y:n.y(o.i,u?o.len:0),x:p.x,z:p.z,fx:p.tx*m,fz:p.tz*m})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}i(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),i(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),p=n.at(o,u);i(p.x,p.z,"zn",{t:c,v:h,x:p.x,z:p.z,y:n.y(o,u),fx:p.tx*l,fz:p.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,p=n.zc(o,h),m=n.at(o,p);u>=0&&i(m.x,m.z,"zn",{t:"km",v:u,x:m.x,z:m.z,y:n.y(o,p),fx:m.tx,fz:m.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)this.wait.push(["b",o]);return this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let p=0;p<l.length;p+=2)h.push([...l[p],...l[p+1],n.yNear((l[p][0]+l[p+1][0])/2,(l[p][1]+l[p+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let p=1;p<h.length;p++){let m=h[p-1],d=h[p];p%6===2&&this.lamps.push([(m[0]+m[2])/2,(m[1]+m[3])/2,m[4]]),i((m[0]+d[2])/2,(m[1]+d[3])/2,"plats",{p:u,i:p})}}else{let h=l.reduce((p,m)=>[p[0]+m[0]/l.length,p[1]+m[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(p=>Math.hypot(p[0]-h[0],p[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),i(h[0],h[1],"blds",u)}return!1}),r}podBudovou(t,e){let n=t.map(u=>u[0]),i=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...i),h=Math.max(...i);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let p=Math.floor(c/o);p<=Math.floor(h/o);p++)for(let[m,,d,x,g,f]of r.grid.get(u+","+p)||[]){let v=Math.ceil(Math.hypot(g-d,f-x)/3)||1;for(let y=0;y<=v;y++)if(tr(t,d+(g-d)*y/v,x+(f-x)*y/v)){let _=r.edges[m];if(_.tu.length){let A=1e9,M=0;for(let w=0;w<_.n;w++){let E=Math.hypot(_.x[w]-d,_.z[w]-x);E<A&&(A=E,M=_.s[w])}if(_.tu.some(w=>M>=w[0]-5&&M<=w[1]+5))continue}if(!e||_.main||!tr(t,_.x[0],_.z[0])&&!tr(t,_.x[_.n-1],_.z[_.n-1]))return!0}}return!1}blocked(t,e,n){let i=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!i.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(Math.hypot(c.c[0]-o,c.c[1]-a)<c.r+l)return!0;for(let c of i)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],p=c.rows[h],m=(u[0]+u[2])/2,d=(u[1]+u[3])/2,x=(p[0]+p[2])/2,g=(p[1]+p[3])/2,f=x-m,v=g-d,y=f*f+v*v,_=Math.max(0,Math.min(1,((o-m)*f+(a-d)*v)/y));if(Math.hypot(m+f*_-o,d+v*_-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,i,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[p,m,d,x]of e){let g=Math.hypot(d-p,x-m),f=-(x-m)/g,v=(d-p)/g,y=o.length/3;u.pts.forEach((_,A)=>{let M=-_[4],w=_[3];for(let[E,S]of[[p,m],[d,x]])o.push(_[0]-n+M*E,S+_[5],_[1]-i+w*E),a.push(M*f,v,w*f),r&&l.push((_[0]-n+M*E)/2.5,(_[1]-i+w*E)/2.5);if(A){let E=y+A*2;c.push(E-2,E-1,E,E-1,E+1,E)}})}let h=new se;return h.setAttribute("position",new wt(o,3)),h.setAttribute("normal",new wt(a,3)),r&&h.setAttribute("uv",new wt(l,2)),h.setIndex(c),h}build(t){let e={},n=d=>{let x=this.vrstvy?d:"vse";return e[x]||(e[x]={b:new _e,glow:new _e,glowN:new _e,T:new aa,LA:[],v:d})},i=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*un,l=o*un,c=new Oe;c.position.set(a,0,l);let h=(d,x,g,f=!0)=>{let v=new Zt(d,x);return v.castShadow=g,v.receiveShadow=f,c.add(v),v},u=(d,x)=>{let g=n(d),f=c.children.length;if(this.T=g.T,this.LA=g.LA,x(g.b,g.glow,g.glowN),this.vrstvy)for(let v=f;v<c.children.length;v++)c.children[v].traverse(y=>y.layers.set(yn[d]))};this.ED=this.vrstvy?c.userData.ed=[]:null,i.runs.length&&u("kolaje",()=>{h(this.sweep(i.runs,[[-3.1,hn-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,hn-.05]],a,l,!0),this.m.ballast,!1);let d=.7535,x=[],g=[];for(let S of[-d,d])x.push([S-.036,0,S+.036,0]),g.push([S-.036,-.045,S-.036,0],[S-.012,-.15,S-.012,-.045],[S-.072,-.17,S-.012,-.145],[S+.036,0,S+.036,-.045],[S+.012,-.045,S+.012,-.15],[S+.012,-.145,S+.072,-.17]);h(this.sweep(i.runs,x,a,l),this.m.top,!1),h(this.sweep(i.runs,g,a,l),this.m.side,!1);let f=[],v=new Ne,y=new ie,_=new q(1,1,1),A=new q;for(let S of i.runs){let b=this.net.edges[S.e];for(let C=1;C<S.pts.length;C++){let N=S.pts[C-1],I=S.pts[C],R=I[2]-N[2],F=Math.atan2(I[0]-N[0],I[1]-N[1]);for(let P=Math.ceil(N[2]/.61)*.61;P<I[2];P+=.61){let L=(P-N[2])/R;f.push([N[0]+(I[0]-N[0])*L-a,N[5]+(I[5]-N[5])*L-.002*(S.e%6),N[1]+(I[1]-N[1])*L-l,F,b.main,Math.atan2(N[5]-I[5],R)])}}}let M=new vn(this.sleeperG,this.m.sleeper,f.length),w=new zt(9276035),E=new Xe(0,0,0,"YXZ");f.forEach((S,b)=>{v.setFromEuler(E.set(S[5],S[3],0)),y.compose(A.set(S[0],S[1],S[2]),v,_),M.setMatrixAt(b,y),M.setColorAt(b,w)}),M.receiveShadow=!0,M.computeBoundingSphere(),c.add(M),c.userData.sleepers=M}),i.runs.length&&u("trakcia",()=>this.catenary(i.runs,c,a,l));let p=this.SL||[];this.SL=null,u("kolaje",d=>{for(let x of i.decks)this.deck(d,x,a,l);for(let x of i.tubes)this.tube(c,x,a,l);for(let x of i.cross)this.crossing(d,x,a,l)}),u("stanice",(d,x,g)=>{for(let f of i.plats)this.platform(d,g,c,f,a,l)});let m=(d,x,g)=>u(d,(f,v,y)=>{let _=[f,v,y].map(M=>M.p.length),A=c.children.length;g(f,v,y),[f,v,y].forEach((M,w)=>{for(let E=_[w]+1;E<M.p.length;E+=3)M.p[E]+=x});for(let M=A;M<c.children.length;M++)c.children[M].position.y+=x});for(let d of i.blds)this.obj("stanica",d.c[0],d.c[1],d.y+(d.nad?7.3:-1),d.r,d.l*3.5+2,{pts:d.pts,st:d.st})||m("stanice",d.y,(x,g,f)=>this.building(x,f,c,d,a,l));for(let d of i.sigs)this.obj("navestidlo",d.x-d.fz*2.36,d.z+d.fx*2.36,d.y,.7,d.dwarf?1:5.6,{kind:d.kind,ref:d.ref}),m("navestidla",d.y,(x,g)=>this.signal(x,g,d,a,l));for(let d of i.stops)this.obj("zarazadlo",d.x,d.z,d.y-.5,1.6,2);for(let[d,x]of[[i.decks,"most"],[i.tubes,"tunel"]])for(let g of d){let f=this.net.at(g.e,(g.a+g.b)/2);this.obj(x,f.x,f.z,this.net.y(g.e,(g.a+g.b)/2)-1.8,2.6,x==="most"?1.6:8,{dl:g.L})}for(let d of i.stops)m("kolaje",d.y,x=>this.buffer(x,d,a,l));u("trakcia",(d,x,g)=>{for(let[f,v,y,_,A,M,w]of p)d.rod([f,v+M-.35,y],[f+_*w,v+M,y+A*w],.035,7041654,5).box(f+_*w,v+M,y+A*w,.7,.1,.28,3817540,Math.atan2(-A,_)),g.box(f+_*w,v+M-.07,y+A*w,.55,.04,.2,16769710,Math.atan2(-A,_))}),u("navestidla",d=>{for(let x of i.zn)xf(d,this.T,x,this,a,l)}),c.userData.lamps=[];for(let d of Object.values(e))u(d.v,()=>{if(d.LA.length&&c.add(Qo(d.LA.map(x=>[x[0],x[1],x[2],x[4]||[0,0,0,0].fill(x[3]-.14)]))),d.T.empty||h(d.T.build(),gf(),!1),d.b.empty||h(d.b.build(),this.m.stat,!0),d.glow.empty||h(d.glow.build(),this.m.glow,!1,!1),!d.glowN.empty){let x=h(d.glowN.build(),this.m.glow,!1,!1);x.visible=this.night>.4,c.userData.lamps.push(x)}});return this.ED=null,c}lampaStoziar(t,e,n,i,r,o,a){let l=Me(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let g of this.net.stations){let f=Math.hypot(g.x-t,g.z-e);f<c&&(c=f,h=g.halt)}let u=this.crossings.some(g=>Math.hypot(g.x-t,g.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let p=7.4,m=1.5,d=t-o,x=e-a;(this.SL||(this.SL=[])).push([d,n,x,i,r,p,m]),this.LA.push([d+i*m,n+p-.12,x+r*m,n-.17])}catenary(t,e,n,i){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],p=Math.max(1,Math.round(u/l)),m=u/p,d=h.len/p,x=y=>a.zc(c.e,y*m),g=c.pts[0][2],f=c.pts[c.pts.length-1][2],v=y=>{let _=a.at(c.e,x(y)),A=y===0||y===p?0:y%2?.2:-.2;return{x:_.x,z:_.z,rx:-_.tz,rz:_.tx,zz:A,y:a.y(c.e,x(y))}};for(let y=0;y<p;y++){let _=x(y+.5);if(_<g||_>=f)continue;let A=v(y),M=v(y+1),w=(C,N)=>{let I=x(y+C),R=a.at(c.e,I),F=A.zz+(M.zz-A.zz)*C;return[R.x-R.tz*F-n,N+a.y(c.e,I),R.z+R.tx*F-i]},E=8,S=w(0,5.52),b=w(0,6.95);for(let C=1;C<=E;C++){let N=C/E,I=w(N,5.52),R=6.95-1*4*N*(1-N),F=w(N,d<25?6.95:R);o.push(...S,...I,...b,...F),C<E&&d>=25&&o.push(...I,...F),S=I,b=F}if(y>0||d>40)for(let C of c.e%2?[1,-1]:[-1,1]){let N=A.x+A.rx*3.15*C,I=A.z+A.rz*3.15*C;if(h.tu.some(F=>x(y)>F[0]-1&&x(y)<F[1]+1)||a.near(N,I,6)<2.45)continue;let R=this.blocked(N,I,4);if(!(R&&R(N,I,-.3))){if(this.obj("stoziar",N,I,A.y-.6,.7,8.2))break;r.push([N-n,I-i,Math.atan2(-A.rz*C,A.rx*C),A.y]),this.lampaStoziar(N,I,A.y,-A.rx*C,-A.rz*C,n,i);break}}}}if(o.length){let c=new se;c.setAttribute("position",new wt(o,3));let h=new Fi(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new vn(this.mastG,this.m.mast,r.length),h=new ie,u=new Ne;r.forEach((p,m)=>{u.setFromAxisAngle(z1,p[2]),h.compose(new q(p[0],p[3],p[1]),u,new q(1,1,1)),c.setMatrixAt(m,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,i){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=f=>r.near(c.x-c.tz*f*4.4,c.z+c.tx*f*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],p=[[0,6.7],[2.5,6.7]],m=new _e,d=[...h(-1)?p:u].reverse().map(([f,v])=>[-f,v]).concat((h(1)?p:u).slice(1));for(let f=0;f<=a;f++){let v=e.a+o*f/a,y=r.at(e.e,v);l.push({x:y.x-n,z:y.z-i,y:r.y(e.e,v),rx:-y.tz,rz:y.tx,tx:y.tx,tz:y.tz})}let x=(f,v,y,_=0)=>[f.x+f.rx*v+f.tx*_,f.y+y,f.z+f.rz*v+f.tz*_];for(let f=1;f<=a;f++){let v=l[f-1],y=l[f];for(let _=1;_<d.length;_++)m.quad(x(v,...d[_-1]),x(v,...d[_]),x(y,...d[_]),x(y,...d[_-1]),f%2?2828583:3157547);m.quad(x(v,-3.3,-.62),x(y,-3.3,-.62),x(y,3.3,-.62),x(v,3.3,-.62),2499359)}for(let[f,v,y]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let _=1;_<d.length;_++){let A=b=>{let C=b[1]>5?1.9:1.2;return[b[0]*(1+1.3/Math.max(3.3,Math.abs(b[0])+.01)*(Math.abs(b[0])>1?1:.4)),b[1]>0?b[1]+(b[1]>4?C:0):b[1]-1]},M=d[_-1],w=d[_],E=A(M),S=A(w);m.quad(x(f,...M,y),x(f,...w,y),x(f,...S,y),x(f,...E,y),10130308),m.quad(x(f,...E,y),x(f,...S,y),x(f,...S,-y*3),x(f,...E,-y*3),9077880),m.quad(x(f,...M,y),x(f,...w,y),x(f,...w,0),x(f,...M,0),6972762)}let g=new Zt(m.build(),this.m.tube||(this.m.tube=new Te({vertexColors:!0,side:ze})));g.castShadow=!0,t.add(g)}deck(t,e,n,i){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let d=0;d<=o;d++){let x=e.a+r*d/o,g=a.at(e.e,x);c.push({x:g.x-n,z:g.z-i,y:a.y(e.e,x),rx:-g.tz,rz:g.tx})}let h=(d,x,g)=>[d.x+d.rx*x,d.y+g,d.z+d.rz*x],u=9407362,p=5925468,m=r>14?-1.75:-1.25;for(let d=1;d<=o;d++){let x=c[d-1],g=c[d];t.quad(h(x,-l,-.5),h(x,l,-.5),h(g,l,-.5),h(g,-l,-.5),u),t.quad(h(x,l,m),h(x,-l,m),h(g,-l,m),h(g,l,m),u),t.quad(h(x,-l,m),h(x,-l,-.1),h(g,-l,-.1),h(g,-l,m),u),t.quad(h(x,l,-.1),h(x,l,m),h(g,l,m),h(g,l,-.1),u);for(let f of[-l,l])if(!(a.near(x.x+n+x.rx*f*1.7,x.z+i+x.rz*f*1.7,4,e.e)<2.6)){t.rod(h(x,f,-.1),h(x,f,1),.03,p,5);for(let y of[.5,1])t.rod(h(x,f,y),h(g,f,y),.024,p,5)}}for(let[d,x]of[[c[0],e.p0],[c[o],e.p1]])x&&t.box(d.x,d.y-3.4,d.z,5.4,5.6,1.2,10130826,Math.atan2(-d.rz,d.rx));if(r>34){let d=Math.round(r/24);for(let x=1;x<d;x++){let g=c[Math.round(o*x/d)];t.box(g.x,g.y-11,g.z,3.6,19,1.5,10130826,Math.atan2(-g.rz,g.rx))}}}crossing(t,e,n,i){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-i,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,p=e.track?8023382:5921371,m=(v,y,_)=>[a+c[0]*v+h[0]*y,o+_,l+c[1]*v+h[1]*y],d=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),x=1.9/d,g=7.5/d,f=[[-g,-.62],[-x,-.012],[x,-.012],[g,-.62]];for(let v=1;v<4;v++){let[y,_]=f[v-1],[A,M]=f[v];t.quad(m(y,u,_),m(A,u,M),m(A,-u,M),m(y,-u,_),p);for(let w of[-1,1]){let E=[m(y,u*w,_),m(A,u*w,M),m(A,u*w,M-.6),m(y,u*w,_-.6)];w>0&&E.reverse(),t.quad(...E,7235934)}}if(!e.track){for(let v of[-1,1]){let[y,,_]=m(-v*(5.2/d),(u+.9)*v,0),A=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(y+n,_+i,4)<2.6)){t.rod([y,o-.7,_],[y,o+2.4,_],.05,14211282);for(let M of[.6,-.6])t.geo(new Tn(1.15,.14,.03),15921386,new ie().makeRotationFromEuler(new Xe(0,A,M,"YXZ")).setPosition(y,o+2.35,_));e.sk=d}}e.sk=d}}platform(t,e,n,{p:i,i:r},o,a){let l=R=>[R[2],R[3],R[0],R[1],R[4]],c=l(i.rows[r-1]),h=l(i.rows[r]),u=.38+c[4],p=.38+h[4],m=[c[0]-o,c[1]-a],d=[c[2]-o,c[3]-a],x=[h[0]-o,h[1]-a],g=[h[2]-o,h[3]-a],f=(R,F,P)=>[R[0]+(F[0]-R[0])*P,R[1]+(F[1]-R[1])*P],v=(R,F)=>[R[0],F,R[1]],y=Math.hypot(d[0]-m[0],d[1]-m[1]),_=[[0,.16,12104874],[.16,.3,15329247],[.3,y-.3,7828590],[y-.3,y-.16,15329247],[y-.16,y,12104874]];for(let[R,F,P]of _)F>R&&t.quad(v(f(m,d,R/y),u),v(f(x,g,R/y),p),v(f(x,g,F/y),p),v(f(m,d,F/y),u),P);let A=hn-.1+Math.min(c[4],h[4]),M=10262413;t.quad(v(m,A),v(x,A),v(x,p),v(m,u),M),t.quad(v(d,u),v(g,p),v(g,A),v(d,A),M),r===1&&t.quad(v(m,u),v(d,u),v(d,A),v(m,A),M),r===i.rows.length-1&&t.quad(v(g,p),v(x,p),v(x,A),v(g,A),M);let w=(m[0]+d[0])/2,E=(m[1]+d[1])/2,S=(d[0]-m[0])/y,b=(d[1]-m[1])/y,C=Math.atan2(-b,S),N=i.rows.length,I=(R,F,P,L)=>!this.obj(R,w+o,E+a,u-.1,F,P,{st:i.st,...L});if(vf(t,this.T,i,r,{je:I,net:this.net,mx:w,mz:E,Y:u,W:y,a:[S,b],L:Math.hypot(x[0]-m[0],x[1]-m[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&I("lampast",.5,5)){let R=[w,E],F=(L,T,k)=>[R[0]+S*L-b*T,k,R[1]+b*L+S*T],P=y/2-.05;this.LA.push([w,5.1+c[4],E,0,[F(-P,-10,u+.03),F(P,-10,u+.03),F(P,10,u+.03),F(-P,10,u+.03)]],[w,5.1+c[4],E,c[4]-.17]),t.rod([w,u,E],[w,5.2+c[4],E],.055,5002072).box(w,5.22+c[4],E,Math.min(1.9,y),.07,.12,5002072,C);for(let L of[-1,1])e.box(w+S*L*.7,5.17+c[4],E+b*L*.7,.42,.04,.2,16773320,C)}if(r%6===4&&y>1.6&&I("lavicka",.95,.8)){t.box(w,u+.45,E,.42,.05,1.7,9067052,C);for(let R of[-.65,.65])t.box(w-b*R,u+.22,E+S*R,.36,.44,.06,3817283,C)}if((r===Math.max(1,Math.floor(N*.2))||r===Math.floor(N*.75))&&I("tabula",1.6,3)){let R=this.net.stations[i.st].name,F=(this.signM||(this.signM={}))[R]||(this.signM[R]=Ur(R)),P=3.1,L=-b,T=S;for(let k of[-1.3,1.3])t.rod([w+L*k,u,E+T*k],[w+L*k,2.95+c[4],E+T*k],.04,5002072);for(let k of[0,Math.PI]){let W=new Zt(this.signG||(this.signG=new In(3.1,.58)),F);W.position.set(w+(k?-S:S)*.045,2.6+c[4],E+(k?-b:b)*.045),W.rotation.y=Math.atan2(S,b)+k,n.add(W)}t.box(w,2.6+c[4],E,.07,.62,P+.06,864108,C)}}nadTratou(t,e,n,i,r,o){let a=i.pts.map(E=>[E[0]-r,E[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((E,S)=>{let b=a[(S+1)%a.length];l+=E[0]*b[1]-b[0]*E[1]}),l<0&&(a=a.reverse());let c=Math.max(1,i.l-1),h=7.35,u=h+1+c*3.6,p=13617336,m=5593434,d=9408394,x=a.map(E=>new ne(E[0],E[1])),g=0,f=null;for(let[E,S,b]of ss.triangulateShape(x,[])){let C=(R,F)=>[a[R][0],F,a[R][1]],N=(a[S][0]-a[E][0])*(a[b][1]-a[E][1])-(a[b][0]-a[E][0])*(a[S][1]-a[E][1]),I=N>0?[E,S,b]:[E,b,S];t.tri(C(I[0],h),C(I[1],h),C(I[2],h),d),t.tri(C(I[0],u),C(I[2],u),C(I[1],u),8224898)}a.forEach((E,S)=>{let b=a[(S+1)%a.length],C=Math.hypot(b[0]-E[0],b[1]-E[1]);if(C<.2)return;let N=(b[0]-E[0])/C,I=(b[1]-E[1])/C,R=I,F=-N,P=Math.atan2(-I,N),L=(T,k,W)=>[E[0]+N*T+R*W,k,E[1]+I*T+F*W];t.quad(L(C,h,0),L(0,h,0),L(0,u+.6,0),L(C,u+.6,0),p),t.box(...L(C/2,h+.35,.1),C+.2,.9,.24,m,P).box(...L(C/2,u+.5,0),C+.3,.3,.4,14999764,P);for(let T=0;T<c;T++){let k=h+2.7+T*3.6,W=Math.max(1,Math.floor(C/2.4));if(C<1.6)break;t.box(...L(C/2,k,.02),C-.5,2.2,.1,15328988,P);for(let X=0;X<W;X++){let K=(X+.5)*C/W;t.box(...L(K,k,.06),C/W-.24,2,.06,2503742,P),Me(X*5+T,S*11)%5<3&&e.box(...L(K,k,.08),C/W-.28,1.95,.04,16769188,P)}}C>g&&(g=C,f=[L,C,P,N,I])});let[,,,v,y]=f,_=[0,0];for(let E of a)_[0]+=E[0]/a.length,_[1]+=E[1]/a.length;let A=(E,S)=>this.net.near(E+r,S+o,8);for(let E=-14;E<=14;E++)for(let S=-14;S<=14;S++){let b=null;for(let C of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let N=_[0]+v*E*9-y*(S*7+C),I=_[1]+y*E*9+v*(S*7+C);if(!tr(a,N,I))continue;let R=A(N,I);R>2.35&&(!b||R>b[2])&&(b=[N,I,R])}b&&(t.box(b[0],h/2-.4,b[1],.55,h+.8,.55,10724252,Math.atan2(-y,v)),e.box(b[0]+v*4.5,h-.06,b[1]+y*4.5,1.3,.08,.22,16773327,Math.atan2(-y,v)))}let M=this.net.stations[i.st].name,w=Ur(M,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[E,S]of a.entries()){let b=a[(E+1)%a.length],C=Math.hypot(b[0]-S[0],b[1]-S[1]);if(C<14)continue;let N=(b[1]-S[1])/C,I=-(b[0]-S[0])/C,R=Math.min(12,C*.6),F=new Zt(new In(R,R*.1),w);F.position.set((S[0]+b[0])/2+N*.26,h+.4,(S[1]+b[1])/2+I*.26),F.scale.y=.75,F.rotation.y=Math.atan2(N,I),n.add(F)}}building(t,e,n,i,r,o){if(i.nad)return this.nadTratou(t,e,n,i,r,o);let a=i.pts.map(X=>[X[0]-r,X[1]-o]),l=0;a.forEach((X,K)=>{let Q=a[(K+1)%a.length];l+=X[0]*Q[1]-Q[0]*X[1]}),l<0&&(a=a.reverse());let c=Math.max(1,i.l),h=c*3.5+.5,u=hn-.1,p=14204806,m=9275002,d=0,x=1,g=0;a.forEach((X,K)=>{let Q=a[(K+1)%a.length],B=Math.hypot(Q[0]-X[0],Q[1]-X[1]),V=(Q[0]-X[0])/B,j=(Q[1]-X[1])/B,nt=j,lt=-V,mt=Math.atan2(-j,V);B>d&&(d=B,x=V,g=j);let ut=(Ct,$t,Y)=>[X[0]+V*Ct+nt*Y,$t,X[1]+j*Ct+lt*Y];t.quad(ut(B,.5,0),ut(0,.5,0),ut(0,h,0),ut(B,h,0),p),t.quad(ut(B,u,.08),ut(0,u,.08),ut(0,.5,.08),ut(B,.5,.08),m),t.quad(ut(B,.5,.08),ut(0,.5,.08),ut(0,.5,0),ut(B,.5,0),m),t.box(...ut(B/2,h-.12,.08),B+.16,.24,.16,15722191,mt);let Pt=Math.floor(B/2.9);for(let Ct=0;Ct<c;Ct++)for(let $t=0;$t<Pt;$t++){let Y=($t+.5)*B/Pt,le=2+Ct*3.5,Ot=Ct===0&&Pt>2&&$t===Pt>>1,Gt=Ot?2.5:1.65,kt=Ot?1.15:le;t.box(...ut(Y,kt,.03),1.32,Gt+.22,.1,Ot?5913122:15854816,mt);let fe=!Ot&&Me($t*7+Ct,K*13)%3===0;t.box(...ut(Y,kt+(Ot?.35:0),.07),Ot?.8:1.08,Ot?Gt*.55:Gt,.06,2042419,mt),Ot||t.box(...ut(Y,kt,.1),.06,Gt,.05,15854816,mt),fe&&e.box(...ut(Y,kt,.085),1.06,Gt-.03,.04,16766346,mt)}});let f=1e9,v=-1e9,y=1e9,_=-1e9;for(let X of a){let K=X[0]*x+X[1]*g,Q=-X[0]*g+X[1]*x;f=Math.min(f,K),v=Math.max(v,K),y=Math.min(y,Q),_=Math.max(_,Q)}let A=.6;f-=A,v+=A,y-=A,_+=A;let M=(_-y)/2,w=M*.62,E=Math.min((v-f)/2-.1,M),S=(X,K,Q)=>[X*x-K*g,Q,X*g+K*x],b=(y+_)/2,C=h-.02,N=8141608,I=S(f+E,b,C+w),R=S(v-E,b,C+w),F=S(f,y,C),P=S(v,y,C),L=S(v,_,C),T=S(f,_,C);if(M>11){for(let[X,K,Q]of ss.triangulateShape(a.map(B=>new ne(B[0],B[1])),[])){let B=(a[K][0]-a[X][0])*(a[Q][1]-a[X][1])-(a[Q][0]-a[X][0])*(a[K][1]-a[X][1]),V=j=>[a[j][0],h,a[j][1]];t.tri(V(X),B>0?V(Q):V(K),B>0?V(K):V(Q),8224898)}a.forEach((X,K)=>{let Q=a[(K+1)%a.length],B=Math.hypot(Q[0]-X[0],Q[1]-X[1]);B>.2&&t.box((X[0]+Q[0])/2,h+.3,(X[1]+Q[1])/2,B+.3,.7,.35,14998726,Math.atan2(X[1]-Q[1],Q[0]-X[0]))})}else t.quad(P,F,I,R,N),t.quad(T,L,R,I,N),t.tri(F,T,I,N),t.tri(L,P,R,N),t.quad(F,P,L,T,12168076);M<=11&&t.box(...S((f+v)/2+1.5,b+.8,C+w),.7,1.7,.7,9062968,Math.atan2(-g,x));let k=this.net.stations[i.st].name,W=Ur(k,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[X,K]of[[y+A,0],[_-A,Math.PI]]){let Q=new Zt(new In(Math.min(6,d*.6),Math.min(6,d*.6)*.1875),W),B=S((f+v)/2,X+(K?.2:-.2),c>1?3.75:h-.65);Q.position.set(...B),Q.rotation.y=Math.atan2(-g,x)+(K?0:Math.PI),n.add(Q)}}signal(t,e,n,i,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-i+o*2.36,h=n.z-r+a*2.36,u=2764080,p=(x,g,f=0)=>[c-n.fx*g+o*f,x,h-n.fz*g+a*f];if(n.dwarf||n.kind==="s"){let x=n.dwarf?.1:3.2;t.box(c,x/2-.4,h,.14,x+.6,.14,10133668,l).box(c,x+.25,h,.3,.55,.2,1382170,l),e.box(...p(x+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,hn,h],[c,4.3,h],.075,15263972,8).box(c,hn+.15,h,.5,.5,.5,10131344);for(let x=0;x<3;x++)t.rod([c,.6+x*1.2,h],[c,1.2+x*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let m=n.kind==="d"?2:4,d=.28*m+.2;t.box(c,4.3+d/2,h,.42,d,.22,1382170,l);for(let x=0;x<m;x++){let g=4.3+d-.24-x*.28;t.box(...p(g+.09,.19),.2,.02,.16,1382170,l),x===1?e.box(...p(g,.12),.15,.15,.02,4063098,l):t.box(...p(g,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,i){let r=e.x-n,o=e.z-i,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/un),i=Math.floor(t.x/un),r=Math.floor(t.z/un),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=i+l+","+(r+c),u=Math.hypot((i+l+.5)*un-t.x,(r+c+.5)*un-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/un)+","+Math.floor(l[1]/un);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+un/2-t.x,c.position.z+un/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var bi={podunaj:{l:[9,11,8,2,9,11,10,3],i:[5],p:.03,m:[8,11,8,15,3],v:[10,10,8,4],o:[15,15,3,2,8]},zahorie:{l:[9,11,6,9,2],i:[5,5,5,5,5,0],p:.72,m:[11,5,9,15],v:[10,8,4],o:[15,15,3,5]},juh:{l:[9,9,11,2,3,9],i:[5,5,14],p:.08,m:[11,15,9,3],v:[10,4,2,8],o:[15,15,3,2]},stred:{l:[9,9,9,2,3,6],i:[0,14,5,7,14,1],p:.32,m:[15,2,3,6],v:[10,4,2],o:[15,3,2,0]},spis:{l:[6,2,3,9],i:[5,12,0,5,7,12,1],p:.78,m:[6,3,5,15],v:[10,4,6],o:[15,3,12,0]},sever:{l:[6,2,3,9,6],i:[0,1,7,14,0,12,5,7],p:.72,m:[6,3,2,0],v:[10,4,6],o:[15,3,6,0]},hory:{l:[6,9,3],i:[0,1,7,0,14,12,7],p:.95,m:[0,6,12],v:[4,4,6],o:[0,12,6]},tatry:{l:[13],i:[13,13,13,12,13],p:1,m:[13],v:[13],o:[13]}};function yf(s,t,e,n=0){let i=e+n*70,r=t+n*.05,o=s-n*.03;return i>1520?bi.tatry:i>950?bi.hory:r<17.35&&o>48.2&&i<270?bi.zahorie:i<175&&(o<48.4&&r<19.3||r>21.3&&i<135)?bi.podunaj:i<340&&(o<48.75||r>20.9)?bi.juh:o>48.84&&r>20.05&&r<20.95&&i>430?bi.spis:o>48.93&&i>400||i>720?bi.sever:i<300?bi.juh:bi.stred}var _f=(s,t)=>s<48.62||t<17.9&&s<48.85||t>21.2&&s<48.95?"juh":"sever";var la=90,ha=14,N1={motorway:"#5a5b5e",trunk:"#5c5d60",primary:"#5e5f61",secondary:"#626263",tertiary:"#666665",minor:"#6d6c69",service:"#787570",track:"#84745a",path:"#93876e"},Nr=12170666,ua=10328462,Mf=8815226,fa=8358540,F1=11120819,Ql=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},th=new Map;function k1(s){if(th.has(s))return th.get(s);let t=Ae[s],e=t+2*bf(s),n=512/e,i=512,r=t>9?18:9,o=document.createElement("canvas");o.width=512,o.height=i;let a=o.getContext("2d"),l=N1[s]||"#6d6c69";if(a.fillStyle=l,a.fillRect(0,0,512,i),t>=6.5){a.fillStyle="#c9c8c0";for(let p of[-1,1])a.fillRect(256+p*(t/2-.35)*n-.1*n,0,.2*n,i);a.fillStyle="#d8d7cf",a.fillRect(256-.08*n,0,.16*n,i*(t>9?6/18:3/9))}let c=a.getImageData(0,0,512,i);for(let p=0;p<c.data.length;p+=4){let m=(Math.random()-.5)*11;for(let d=0;d<3;d++)c.data[p+d]+=m}a.putImageData(c,0,0);let h=new qe(o);h.wrapT=di,h.colorSpace=ye,h.anisotropy=8;let u=Vi(new Te({map:h}),"mostovka",.4,Mn);return u.userData.P=r,th.set(s,u),u}var bf=s=>Ae[s]>=6.5?.9:Ae[s]>=4?.45:.15,da=class{constructor(t){this.land=t,this.c=new Map}reset(){this.c.clear()}z(t){t=t.filter(d=>d.ok===1);let e=t.map(d=>d.x+"/"+d.y).sort().join(),n=this.c.get(e);if(n)return n;let i=[],r=this.land.t,o=[];for(let d of t)for(let x of d.data.transportation||[])x.t===2&&x.b==="bridge"&&Ae[x.c]&&o.push(x);if(o.length)for(let d of t){let x=r.mx(d.x,ha),g=r.mx(d.x+1,ha),f=r.mz(d.y,ha),v=r.mz(d.y+1,ha);for(let y of d.data.transportation||[]){if(y.t!==2||y.b==="tunnel"||!Ae[y.c])continue;let _=y.b==="bridge";if(!(!_&&!o.some(A=>y.x1>A.x0-110&&y.x0<A.x1+110&&y.z1>A.z0-110&&y.z0<A.z1+110)))for(let A of y.r){let M=[],w=()=>{M.length>1&&i.push({P:M,c:y.c,m:_}),M=[]};for(let E=2;E<A.length;E+=2){let S=A[E-2],b=A[E-1],C=A[E]-S,N=A[E+1]-b,I=0,R=1;for(let[F,P]of[[-C,S-x],[C,g-S],[-N,b-f],[N,v-b]])if(F===0)P<0&&(I=2);else{let L=P/F;F<0?I=Math.max(I,L):R=Math.min(R,L)}if(I>=R){w();continue}(I>0||!M.length)&&(w(),M.push([S+C*I,b+N*I])),M.push([S+C*R,b+N*R]),R<1&&w()}w()}}}let a=new Map,l=(d,x)=>Math.round(d/2)+","+Math.round(x/2);i.forEach(d=>{d.P=d.P.filter((x,g)=>!g||Math.hypot(x[0]-d.P[g-1][0],x[1]-d.P[g-1][1])>.05)});for(let d of i)if(d.P.length>1)for(let x of[0,1]){let g=x?d.P[d.P.length-1]:d.P[0],f=l(...g);a.has(f)||a.set(f,[]),a.get(f).push([d,x,g])}let c=d=>{let x=[],g=Math.round(d[0]/2),f=Math.round(d[1]/2);for(let v=-1;v<2;v++)for(let y=-1;y<2;y++)for(let _ of a.get(g+v+","+(f+y))||[])Math.hypot(_[2][0]-d[0],_[2][1]-d[1])<1.1&&x.push(_);return x},h=d=>{let x=d[d.length-1],g=d.length-2;for(;g>0&&Math.hypot(x[0]-d[g][0],x[1]-d[g][1])<4;)g--;let f=Math.hypot(x[0]-d[g][0],x[1]-d[g][1])||1;return[(x[0]-d[g][0])/f,(x[1]-d[g][1])/f]},u=(d,x)=>x?[...d.P].reverse():d.P,p=(d,x,g)=>{let[f,v]=h(d),y=null,_=.55;for(let[A,M]of c(d[d.length-1])){if(g.has(A))continue;let w=u(A,M),E=h([...w.slice(0,3)].reverse()),S=-(E[0]*f+E[1]*v)-(A.c===x?0:.2);S>_&&(_=S,y=[A,w])}return y};n=[];let m=new Set;for(let d of i){if(!d.m||m.has(d)||d.P.length<2)continue;m.add(d);let x=d.P;for(let v=0;v<2;v++){for(let y;(y=p(x,d.c,m))&&y[0].m&&y[0].c===d.c;)m.add(y[0]),x=x.concat(y[1].slice(1));x=[...x].reverse()}let g=v=>{let y=new Set(m),_=[v[v.length-1]],A=0,M=v;for(;A<la;){let w=p(M,d.c,y);if(!w)break;if(w[0].m){A/=2;break}y.add(w[0]),M=w[1];for(let E=1;E<M.length&&A<la;E++){let S=M[E-1],b=M[E],C=Math.hypot(b[0]-S[0],b[1]-S[1]);_.push(b),A+=C}}return{P:_,D:Math.min(la,A)}},f=this.novy(x,g([...x].reverse()),g(x),d.c);f&&n.push(f)}for(let d of n){d.pod=[];for(let x of i)if(!(x.m||Ae[x.c]<2.5))for(let g=1;g<x.P.length;g++){let f=x.P[g-1],v=x.P[g];if(!(Math.max(f[0],v[0])<d.x0||Math.min(f[0],v[0])>d.x1||Math.max(f[1],v[1])<d.z0||Math.min(f[1],v[1])>d.z1))for(let y=1;y<d.B.length;y++){let _=d.B[y-1],A=d.B[y],M=(v[0]-f[0])*(A[1]-_[1])-(v[1]-f[1])*(A[0]-_[0]);if(Math.abs(M)<1e-6)continue;let w=((_[0]-f[0])*(A[1]-_[1])-(_[1]-f[1])*(A[0]-_[0]))/M,E=((_[0]-f[0])*(v[1]-f[1])-(_[1]-f[1])*(v[0]-f[0]))/M,S=_[2]+(A[2]-_[2])*E;w<0||w>1||E<0||E>1||S<1.5||S>d.L-1.5||d.pod.push({x:f[0]+(v[0]-f[0])*w,z:f[1]+(v[1]-f[1])*w,s:S,w:Ae[x.c],P:x.P})}}}return this.c.size>60&&this.c.delete(this.c.keys().next().value),this.c.set(e,n),n}novy(t,e,n,i){let r=(m,d,x,g)=>{let f=[],v=0;for(let y=1;y<m.length;y++){let _=m[y-1],A=m[y],M=Math.hypot(A[0]-_[0],A[1]-_[1]),w=Math.ceil(M/5)||1;for(let E=1;E<=w;E++){let S=v+M*E/w;if(S>g+.01)return f;f.push([_[0]+(A[0]-_[0])*E/w,_[1]+(A[1]-_[1])*E/w,d+x*S])}v+=M}return f},o=[[t[0][0],t[0][1],0],...r(t,0,1,1e9)],a=o[o.length-1][2];if(a<3)return null;let l=r(e.P,0,-1,e.D).reverse(),c=r(n.P,a,1,n.D),h=[...l,...o,...c],u=h.map(m=>m[0]),p=h.map(m=>m[1]);return{c:i,w:Ae[i],L:a,La:e.D,Lb:n.D,B:o,V:h,na:l.length,nb:c.length,th:a<15?.9:a<45?1.25:1.7,x0:Math.min(...u)-32,x1:Math.max(...u)+32,z0:Math.min(...p)-32,z1:Math.max(...p)+32}}ter(t,e){let n=this.land.demGrid(t,e,1,2)[0],i=this.land.segs(t-30,e-30,t+30,e+30);return i.length?this.land.conform(t,e,n,i):n}profil(t){let e=this.land.segs(t.x0,t.z0,t.x1,t.z1);if(t.k===e.length)return t;t.k=e.length;let{V:n,L:i,na:r,w:o,th:a}=t,l=n.map(v=>this.ter(v[0],v[1])),c=(v,y)=>{let _=n.map((C,N)=>[y(C[2]),l[N]]).filter(C=>C[0]>=-.01),A=_.reduce((C,N)=>Math.abs(N[0])<Math.abs(C[0])?N:C)[1],M=_.filter(C=>C[0]>11&&C[0]<45);if(M.length<4){let C=_.reduce((N,I)=>Math.max(N,I[1]),A);return{e:v>8?C:A,g:0}}let w=M.length,E=M.reduce((C,N)=>C+N[0],0)/w,S=M.reduce((C,N)=>C+N[1],0)/w,b=M.reduce((C,N)=>C+(N[0]-E)*(N[1]-S),0)/M.reduce((C,N)=>C+(N[0]-E)**2,0);return b=Math.max(-.06,Math.min(.06,b)),{e:Math.max(S-b*E,A-.4),g:b}},h=c(t.La,v=>-v),u=c(t.Lb,v=>v-i),p=i>100?100/i:1,m=-h.g*p*i,d=u.g*p*i,x=v=>{let y=v/i,_=y*y,A=_*y;return(2*A-3*_+1)*h.e+(A-2*_+y)*m+(3*_-2*A)*u.e+(A-_)*d},g=0;for(let v of t.B)for(let y of e){if(y[6])continue;let _=y[2]-y[0],A=y[3]-y[1],M=Math.max(0,Math.min(1,((v[0]-y[0])*_+(v[1]-y[1])*A)/(_*_+A*A||1e-9)));if(Math.hypot(y[0]+_*M-v[0],y[1]+A*M-v[1])>o/2+3)continue;let w=y[4]+(y[5]-y[4])*M+6.3+a-x(v[2]);w<9&&(g=Math.max(g,w))}t.rez=[];for(let v of t.pod){let y=(v.w>=4?4.3:3.2)+a,_=this.ter(v.x,v.z),A=_+y-x(v.s)-g;A>2.2&&(g+=Math.min(5,A-2.2)),v.H=y,v.t=_}for(let v of t.pod){let y=x(v.s)+g-v.H;v.t>y+.05&&v.t<y+4&&t.rez.push({...v,y})}t.up=g;let f=(v,y,_,A)=>{let M=g*(1-Ql(0,Math.max(y,1),v));if(y<8)return _.e+g*(1-Math.min(1,v/Math.max(4,y)));let w=Ql(8,Math.min(34,y),v);return(_.e+_.g*v)*(1-w)+A*w+M};return t.Y=n.map((v,y)=>v[2]<0?f(-v[2],t.La,h,l[y]):v[2]>i?f(v[2]-i,t.Lb,u,l[y]):x(v[2])+g),t}okolo(t,e,n,i,r){return this.z(t).filter(o=>o.x1>e&&o.x0<i&&o.z1>n&&o.z0<r).map(o=>this.profil(o))}teren(t,e,n,i){let r=n;for(let o of i){if(t<o.x0||t>o.x1||e<o.z0||e>o.z1)continue;let{V:a,Y:l,L:c,w:h}=o,u=h/2+1.5,p=-1e9,m=1e9,d=1e9,x=0,g=1e9,f=!1;for(let v=1;v<a.length;v++){let y=a[v-1],_=a[v],A=_[0]-y[0],M=_[1]-y[1],w=A*A+M*M||1e-9,E=((t-y[0])*A+(e-y[1])*M)/w,S=y[2]>=-.01&&_[2]<=c+.01,b=E<0?0:E>1?1:E,C=Math.hypot(y[0]+A*b-t,y[1]+M*b-e);if(C>26)continue;let N=l[v-1]+(l[v]-l[v-1])*b,I=y[2]+(_[2]-y[2])*b;if(S){C<h/2+2.2&&E>=0&&E<=1&&(g=Math.min(g,N-.02-Math.min(o.th+.5,Math.max(0,Math.min(I,c-I)-Math.min(2.6,c*.2))*1.1)));continue}if(h<4)continue;let R=v<a.length-1&&Math.abs(_[2])<.01&&E>1,F=Math.abs(y[2]-c)<.01&&E<0;if(v===1&&E<0||v===a.length-1&&E>1)continue;let L;if(R||F){let X=(R?E-1:-E)*Math.sqrt(w),K=Math.sqrt(Math.max(0,C*C-X*X));L=Math.max(0,K-u)/1.6+Math.max(0,X-Math.min(2.6,c*.2))*1.1}else L=Math.max(0,C-u)/1.6;L<=0&&(f=!0);let T=I<0?-I:I-c,k=I<0?o.La:o.Lb,W=3*Ql(k-24,k,T);N-L-W>p&&(p=N-L-W),N+L+W<m&&(m=N+L+W),C<d&&(d=C,x=N)}if(f)return Math.max(p,Math.min(m,r));p>m?n=d<u+1?x:(p+m)/2:n=n<p?p:n>m?m:n,g<n&&(n=g);for(let v of o.rez){let y=1e9,_=0;if(Math.hypot(v.x-t,v.z-e)>60)continue;for(let M=1;M<v.P.length;M++){let w=v.P[M-1],E=v.P[M],S=E[0]-w[0],b=E[1]-w[1],C=Math.max(0,Math.min(1,((t-w[0])*S+(e-w[1])*b)/(S*S+b*b||1e-9))),N=w[0]+S*C,I=w[1]+b*C,R=Math.hypot(N-t,I-e);R<y&&(y=R,_=Math.hypot(N-v.x,I-v.z))}let A=v.y+Math.max(0,_-h/2-4)*.09+Math.max(0,y-v.w/2-1.4)*.95;A<n&&(n=A)}}return n}bod(t,e,n){let i=1e9,r=0,o=0,{V:a,Y:l}=t;for(let c=1;c<a.length;c++){let h=a[c-1],u=a[c],p=u[0]-h[0],m=u[1]-h[1],d=Math.max(0,Math.min(1,((e-h[0])*p+(n-h[1])*m)/(p*p+m*m||1e-9))),x=Math.hypot(h[0]+p*d-e,h[1]+m*d-n);x<i&&(i=x,r=l[c-1]+(l[c]-l[c-1])*d,o=h[2]+(u[2]-h[2])*d)}return[i,r,o]}vyska(t,e,n){let i=t.mo;if(!i||e<i.x0||e>i.x1||n<i.z0||n>i.z1){i=null;for(let a of this.c.values())for(let l of a)!i&&l.Y&&e>l.x0&&e<l.x1&&n>l.z0&&n<l.z1&&this.bod(l,e,n)[0]<1.5&&(i=l);t.mo=i}if(!i)return null;let[r,o]=this.bod(i,e,n);return r<4?o+.05:null}naMoste(t,e,n){return t.some(i=>e>i.x0&&e<i.x1&&n>i.z0&&n<i.z1&&this.bod(i,e,n)[0]<i.w/2+4.5)}kresli(t,e,n,i,r){let o=new _e,a=new Map,l=this.land.net;for(let h of e){let{V:u,Y:p,L:m,w:d,c:x,th:g}=h,f=d/2+bf(x),v=f+(d>=4?.55:.2),y=d>=8,_=d<4,A=_&&h.up>.8?Math.min(la,h.up*7):0,M=[];if(u.forEach((L,T)=>{let k=L[2]<0?-L[2]:L[2]>m?L[2]-m:0;if(k>.01&&k>A)return;let W=p[T];_&&k>.01&&(W=Math.max(this.ter(L[0],L[1])+.05,p[L[2]<0?h.na:u.length-1-h.nb]-k/7));let X=u[Math.max(0,T-1)],K=u[Math.min(u.length-1,T+1)],Q=Math.hypot(K[0]-X[0],K[1]-X[1])||1;M.push({x:L[0],z:L[1],y:W,s:L[2],tx:(K[0]-X[0])/Q,tz:(K[1]-X[1])/Q})}),M.length<2)continue;if(!A)for(let[L,T]of[[0,-1],[M.length-1,1]]){let k=M[L],W=M[L-T],X=(k.y-W.y)/(Math.abs(k.s-W.s)||1),K=1.1,Q={...k,x:k.x+k.tx*T*K,z:k.z+k.tz*T*K,y:k.y+Math.max(-.08,Math.min(.08,X))*K-.03,s:k.s+T*K};T<0?M.unshift(Q):M.push(Q)}let w=(L,T,k)=>[L.x-L.tz*T-n,L.y+k,L.z+L.tx*T-i],E=(L,T,k,W,X,K,Q)=>{let B=(V,j,nt)=>[V[0]+X*j*k,V[1]+nt*W,V[2]+K*j*k];o.quad(B(L,1,-1),B(T,1,-1),B(T,1,1),B(L,1,1),Q),o.quad(B(T,-1,-1),B(L,-1,-1),B(L,-1,1),B(T,-1,1),Q),o.quad(B(L,1,1),B(T,1,1),B(T,-1,1),B(L,-1,1),Q)},S=[[f,0],[f,.17],[v,.17],[v,-.42],[v-.28,-.42],[v-(_?.25:1.15),-(_?.5:.62)],[v-(_?.3:1.35),-(_?.55:g)]],b=[Nr,Nr,Nr,Mf,ua,ua],C=0,N=(L,T,k,W)=>{let X=-L.tz*k,K=L.tx*k,Q=Math.hypot(T.x-L.x,T.z-L.z),B=_?1.6:2.4;if(Q<.2)return;let V=(v-.16)*k,j=(nt,lt,mt)=>{let ut=w(L,lt,mt),Pt=w(T,lt,mt);return[ut[0]+(Pt[0]-ut[0])*nt,ut[1]+(Pt[1]-ut[1])*nt,ut[2]+(Pt[2]-ut[2])*nt]};if(W){for(let[lt,mt,ut]of[[1.22,.035,.035],[.78,.018,.02],[.42,.018,.02]])E(w(L,V,lt),w(T,V,lt),ut,mt,X,K,fa);let nt=Math.max(1,Math.round(Q/B));for(let lt=0;lt<nt;lt++){let mt=j((lt+.5)/nt,V,.7);o.box(mt[0],mt[1],mt[2],.06,1.05,.06,fa,Math.atan2(-L.tz,L.tx))}}if(y){let nt=(f-.18)*k;E(w(L,nt,.68),w(T,nt,.68),.045,.15,X,K,F1);let lt=Math.max(1,Math.round(Q/3));for(let mt=0;mt<lt;mt++){let ut=j((mt+.5)/lt,nt+.1*k,.36);o.box(ut[0],ut[1],ut[2],.1,.74,.07,fa,Math.atan2(-L.tz,L.tx))}}};for(let L=1;L<M.length;L++){let T=M[L-1],k=M[L],W=(T.x+k.x)/2,X=(T.z+k.z)/2,K=Math.hypot(k.x-T.x,k.z-T.z);if(C+=K,!r(W,X))continue;let Q=k1(x),B=a.get(x);B||a.set(x,B={p:[],n:[],u:[],m:Q});for(let[j,nt,lt]of[[T,-f,0],[T,f,0],[k,f,1],[T,-f,0],[k,f,1],[k,-f,1]])B.p.push(...w(j,nt,.045)),B.n.push(0,1,0),B.u.push(nt<0?0:1,(C-K+K*lt)/Q.userData.P);for(let j of[-1,1])for(let nt=1;nt<S.length;nt++){let[lt,mt]=S[nt-1],[ut,Pt]=S[nt],Ct=[w(T,lt*j,mt),w(k,lt*j,mt),w(k,ut*j,Pt),w(T,ut*j,Pt)];j>0&&Ct.reverse(),o.quad(...Ct,b[nt-1])}let V=S[S.length-1];o.quad(w(T,-V[0],V[1]),w(T,V[0],V[1]),w(k,V[0],V[1]),w(k,-V[0],V[1]),Mf);for(let j of[-1,1])N(T,k,j,!0)}if(y)for(let L=1;L<u.length;L++){let T=W=>{let X=u[Math.max(0,W-1)],K=u[Math.min(u.length-1,W+1)],Q=Math.hypot(K[0]-X[0],K[1]-X[1])||1;return{x:u[W][0],z:u[W][1],y:p[W],tx:(K[0]-X[0])/Q,tz:(K[1]-X[1])/Q}},k=(u[L-1][2]+u[L][2])/2;if((k<0&&k>-26||k>m&&k<m+26)&&r((u[L-1][0]+u[L][0])/2,(u[L-1][1]+u[L][1])/2))for(let W of[-1,1])N(T(L-1),T(L),W,!1)}let I=L=>{let T=1;for(;T<M.length-1&&M[T].s<L;)T++;let k=M[T-1],W=M[T],X=(L-k.s)/(W.s-k.s||1);return{x:k.x+(W.x-k.x)*X,z:k.z+(W.z-k.z)*X,y:k.y+(W.y-k.y)*X,tx:W.tx,tz:W.tz}};if(!A)for(let[L,T]of[[0,-1],[m,1]]){let k=I(L);if(!r(k.x,k.z))continue;let W=Math.atan2(-k.tz,k.tx),X=Math.max(1.5,Math.min(9,k.y-this.ter(k.x,k.z)+6)),K=1,Q=[k.x+k.tx*T*.35-n,k.z+k.tz*T*.35-i];if(o.box(Q[0],k.y-.4-X/2,Q[1],K,X,2*v-.1,ua,W),!_)for(let B of[-1,1]){let V=Math.min(5,1.8+X*.4),j=(v-.2)*B,nt=k.x+k.tx*T*(V/2+.6)-k.tz*j-n,lt=k.z+k.tz*T*(V/2+.6)+k.tx*j-i;o.box(nt,k.y-1.35,lt,V,3,.38,Nr,W)}}let R=A?M[0].s:0,F=A?M[M.length-1].s-R:m,P=F>24?Math.round(F/(m>150?34:19)):0;for(let L=1;L<P;L++){let T=null;for(let V of[0,2,-2,4,-4,6,-6,8,-8]){let j=I(R+F*L/P+V);if(!(l&&l.near(j.x,j.z,v+5)<(v>4?v*.55:1)+2.9||h.pod.some(nt=>Math.hypot(nt.x-j.x,nt.z-j.z)<nt.w/2+2.2))){T=j;break}}if(!T||!r(T.x,T.z))continue;let k=Math.atan2(-T.tz,T.tx),W=T.y-(_?.55:g),X=this.ter(T.x,T.z)-1.5;if(W-X<2)continue;if(_){o.rod([T.x-n,X,T.z-i],[T.x-n,W,T.z-i],.2,fa,8);continue}let Q=v-1.35;o.box(T.x-n,W-.45,T.z-i,1.3,.9,2*Q+.4,Nr,k);let B=v>4.2?v>6.8?[-.62,0,.62]:[-.55,.55]:[0];for(let V of B){let j=T.x-T.tz*V*Q-n,nt=T.z+T.tx*V*Q-i;o.rod([j,X,nt],[j,W-.8,nt],B.length>1?.5:.65,ua,14)}}}let c=(h,u)=>{let p=new Zt(h,u);p.castShadow=p.receiveShadow=!0,p.userData.most=1,t.add(p)};o.empty||c(o.build(),this.land.deckM);for(let h of a.values()){let u=new se;u.setAttribute("position",new wt(h.p,3)),u.setAttribute("normal",new wt(h.n,3)),u.setAttribute("uv",new wt(h.u,2)),c(u,h.m)}}};var Et=200,Sf=4.7,er=30,Yn=14,pa=150,Fe={uSun:{value:new q(0,1,0)},uSunC:{value:new zt},uZen:{value:new zt},uHor:{value:new zt},uT:{value:0},uNight:{value:0},uSvit:{value:.4},uHole:{value:0},uOsmK:{value:1},uCam:{value:new q},uDet:{value:null},...js,uFa:{value:null},uFb:{value:null},uFc:{value:new ne}},Rf="float cshade(vec2 p){ vec2 q=p*0.00085+vec2(uT*0.006,uT*0.0025); return mix(1.0,0.70,smoothstep(0.50,0.68,mtN(q)*0.65+mtN(q*2.7+7.0)*0.35)*(1.0-uNight)); }",Cf=`
vec3 waterCol(vec3 wp, vec3 vd){ vec2 q=wp.xz; float t=uT; vec2 n=vec2(mtN(q*0.9+t*0.7)-0.5,mtN(q*0.9+31.0-t*0.6)-0.5)*0.10+vec2(mtN(q*0.13+t*0.2)-0.5,mtN(q*0.13+9.0)-0.5)*0.08;
  vec3 N=normalize(vec3(n.x,1.0,n.y)), R=reflect(vd,N); float f=0.03+0.97*pow(1.0-max(dot(-vd,N),0.0),5.0);
  vec3 sk=mix(uHor,uZen,pow(clamp(R.y,0.0,1.0),0.6)); vec3 c=mix(vec3(0.018,0.045,0.045)*(1.0-uNight*0.9),sk,clamp(f,0.0,0.85));
  return c+uSunC*pow(max(dot(R,uSun),0.0),260.0)*6.0*(1.0-uNight); }`,eh="uniform vec3 uSun,uSunC,uZen,uHor,uCam; uniform float uT,uNight,uHole,uSvit; uniform sampler2D uDet;",O1=new be(1e7,1e7,1e7,1e7);function B1(s,t,e,n){let i=new Te({map:s}),r=[],o=[];for(let a=0;a<8;a++){let l=e[a];r.push(l?new be(l[0],l[1],l[2],l[3]):O1),o.push(l?Math.min(l[4],l[5]):1e6)}return i.userData.mask={value:t},i.onBeforeCompile=a=>{n&&(a.uniforms.uOsm={value:n}),Object.assign(a.uniforms,Fe,{uMask:i.userData.mask,uTa:{value:r},uTh:{value:o}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vNy=normal.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying float vNy; uniform sampler2D uMask; uniform vec4 uTa[8]; uniform float uTh[8];`+(n?" uniform sampler2D uOsm; uniform float uOsmK;":"")+eh+Mn+yi+Cf+Rf+" float gWater;").replace("#include <map_fragment>",`if(uTh[0]<1e5) for(int i=0;i<8;i++){ if(uTh[i]>1e5) break; vec2 a=uTa[i].xy,d=uTa[i].zw-a; float k=clamp(dot(vW.xz-a,d)/dot(d,d),-0.12,1.12); if(distance(a+d*k,vW.xz)<3.3 && vW.y>uTh[i]-1.2 && vW.y<uTh[i]+7.2) discard; }
        vec4 mk=texture2D(uMask,vMapUv); vec3 cc=texture2D(map,vMapUv).rgb; float gd=length(vViewPosition);
        float g1=texture2D(uDet,vW.xz/2.5).r, g2=texture2D(uDet,vW.zx/11.0).r, det=mix(g1*g2*2.1,1.0,smoothstep(40.0,500.0,gd)*0.75);
        float mr=smoothstep(0.6,0.9,mk.r), hard=(1.0-mr)*(1.0-mk.b); vec3 md=meadow(vW.xz); cc*=0.86+0.28*mtN(vW.xz*0.07);
        vec3 c0=texture2D(map,vMapUv).rgb; float ces=hard*(1.0-smoothstep(0.012,0.035,max(c0.r,max(c0.g,c0.b))-min(c0.r,min(c0.g,c0.b)))), pole=step(0.2,mk.r)*(1.0-step(0.56,mk.r));
        diffuseColor.rgb=mix(cc*mix(det,mix(0.9+0.2*g1,1.0,0.3),hard*0.75),mix(cc,md,0.82)*det,mr)*(1.0-0.28*uMok*hard);
        float sk=sneh(vW,vNy)*mix(1.0,0.22+0.3*smoothstep(0.45,0.7,g2),ces); sk*=mix(1.0,mix(0.62,1.0,smoothstep(0.55,1.15,det)),smoothstep(120.0,20.0,gd)*(0.35+0.65*pole));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF*(0.93+0.09*g2),sk)*cshade(vW.xz); gWater=smoothstep(0.45,0.6,mk.g);`+(n?" { vec4 os=texture2D(uOsm,vMapUv); float ok=uOsmK*os.a; diffuseColor.rgb=mix(diffuseColor.rgb,os.rgb,ok); gWater*=1.0-ok; }":"")).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gWater);
#include <opaque_fragment>`)},i}function H1(){let s=new Te;return s.onBeforeCompile=t=>{Object.assign(t.uniforms,Fe),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.0)).xyz; vN2=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vN2; uniform sampler2D uFa,uFb; uniform vec2 uFc;`+eh+Mn+yi+Cf+Rf+" float gW;").replace("#include <color_fragment>",`float dc=distance(vW.xz,uCam.xz); if(dc<uHole) discard; vec2 q=vW.xz-uFc; float al=vW.y+uAlt;
        vec2 ua=q/18000.0+0.5, ub=q/72000.0+0.5; ua.y=1.0-ua.y; ub.y=1.0-ub.y; float e=max(abs(q.x),abs(q.y)); vec3 fc=mix(texture2D(uFa,ua).rgb,texture2D(uFb,ub).rgb,smoothstep(8200.0,8900.0,e));
        gW=smoothstep(0.35,0.6,fc.b-max(fc.r,fc.g)); fc=mix(fc,vec3(0.03,0.06,0.06),gW);
        float n1=mtN(vW.xz*0.004),n2=mtN(vW.xz*0.017),n3=mtN(vW.xz*0.06),n4=mtN(vW.xz*0.19); float nn=n1*0.45+n2*0.3+n3*0.25, wd=1.0-smoothstep(0.035,0.07,fc.g); 
        fc*=mix(0.80+0.40*nn,0.55+0.95*mix(n4,n3,smoothstep(3000.0,9000.0,dc)),wd);
        { float g=dot(fc,vec3(0.3,0.6,0.1)), li=wd*smoothstep(0.42,0.6,n2*0.6+n3*0.4); fc=mix(fc,vec3(1.06,0.94,0.66)*g,uRok.x*(1.0-gW)*mix(0.45,li*0.8,wd)); fc=mix(fc,vec3(2.3,1.15,0.3)*g,uRok.y*li*0.8); fc=mix(fc,vec3(0.7,1.25,0.36)*g,uRok.z*(1.0-wd)*(1.0-gW)*0.35); }
        fc=mix(fc,vec3(0.14,0.155,0.055)*(0.7+0.6*nn),smoothstep(1480.0,1640.0,al+nn*160.0)*(1.0-gW)); float st=smoothstep(0.80,0.62,vN2.y);
        fc=mix(fc,vec3(0.23,0.225,0.21)*(0.55+0.9*n3),max(st*smoothstep(900.0,1500.0,al),smoothstep(1850.0,2150.0,al+nn*200.0))); fc=mix(fc,vec3(0.72,0.75,0.8),smoothstep(0.62,0.8,n2*0.5+n3*0.5)*smoothstep(2050.0,2350.0,al)*0.8); fc=mix(fc,SNF*(0.9+0.16*n3),snehN(nn*0.6+n4*0.4,vW.y)*mix(1.0,0.42+0.2*n4,wd)*mix(1.0,0.7,st)*(1.0-gW)); diffuseColor.rgb=fc*cshade(vW.xz);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,waterCol(vW,normalize(vW-cameraPosition)),gW);
#include <opaque_fragment>`)},s}function V1(){let s=[],t=[],e=[],n=(c,h,u,p,m)=>{let d=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],x=[p[0]-c[0],p[1]-c[1],p[2]-c[2]],g=[d[1]*x[2]-d[2]*x[1],d[2]*x[0]-d[0]*x[2],d[0]*x[1]-d[1]*x[0]],f=Math.hypot(...g)||1;for(let v of[c,h,u,c,u,p])s.push(...v),t.push(g[0]/f,g[1]/f,g[2]/f),e.push(m)};n([-5.5,0,4.2],[5.5,0,4.2],[5.5,4.6,4.2],[-5.5,4.6,4.2],0),n([5.5,0,-4.2],[-5.5,0,-4.2],[-5.5,4.6,-4.2],[5.5,4.6,-4.2],0),n([5.5,0,4.2],[5.5,0,-4.2],[5.5,4.6,-4.2],[5.5,4.6,4.2],0),n([-5.5,0,-4.2],[-5.5,0,4.2],[-5.5,4.6,4.2],[-5.5,4.6,-4.2],0),n([-5.5,4.6,4.2],[5.5,4.6,4.2],[5.5,7.6,0],[-5.5,7.6,0],1),n([5.5,4.6,-4.2],[-5.5,4.6,-4.2],[-5.5,7.6,0],[5.5,7.6,0],1),n([5.5,4.6,4.2],[5.5,4.6,-4.2],[5.5,7.6,0],[5.5,7.6,0],0),n([-5.5,4.6,-4.2],[-5.5,4.6,4.2],[-5.5,7.6,0],[-5.5,7.6,0],0);let l=new Te;return l.onBeforeCompile=c=>{Object.assign(c.uniforms,Fe),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 ia; attribute vec4 ib; attribute float ro; uniform float uHole,uNight,uSvit; uniform vec3 uCam; varying vec3 vC; varying float vL;`+Mn+yi).replace("#include <beginnormal_vertex>","float cr=cos(ia.w),sr=sin(ia.w); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec3 w0=(modelMatrix*vec4(ia.xyz,1.0)).xyz; vec3 t=position*vec3(ib.w,1.0,ib.w); vec3 transformed=vec3(t.x*cr-t.z*sr,t.y,t.x*sr+t.z*cr)+ia.xyz; if(distance(w0.xz,uCam.xz)<uHole) transformed=ia.xyz; vC=ro>0.5?vec3(0.25,0.08,0.05)*(0.7+ib.x*0.6):vec3(0.62,0.57,0.47)*(0.75+ib.y*0.4); if(ro>0.5) vC=mix(vC,SNF,sneh(w0,1.0)*0.9); vL=ro<0.5?step(1.0-uSvit*1.2,fract(ib.x*17.3+ib.y*5.7+normal.x*0.37+normal.z*0.21))*step(0.4,uNight):0.0;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vC; varying float vL;`).replace("#include <color_fragment>","diffuseColor.rgb=vC;").replace("#include <opaque_fragment>",`outgoingLight+=vec3(1.0,0.62,0.28)*0.42*vL;
#include <opaque_fragment>`)},{p:new wt(s,3),n:new wt(t,3),c:new wt(e,1),m:l}}function G1(){let s=new Te({vertexColors:!0});return s.onBeforeCompile=t=>{Object.assign(t.uniforms,Fe),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 wuv; varying vec3 vU; varying vec4 vWs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=wuv; vWs=vec4((modelMatrix*vec4(position,1.0)).xyz,normal.y);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vU; varying vec4 vWs;`+eh+Mn+yi+" float gLit; vec3 gCol=vec3(1.0,0.66,0.3);").replace("#include <color_fragment>",`#include <color_fragment>
        gLit=0.0; diffuseColor.rgb*=0.9+0.2*mtN(vU.xy*vec2(1.3,2.1)+vU.z);
        if(vU.z>0.5){ vec2 c=vec2(vU.x/2.9,(vU.y-0.35)/2.95), f=fract(c), id=floor(c); float fw=length(vViewPosition);
          if(id.y>=0.0){ float a=step(abs(f.x-0.5),0.21)*step(abs(f.y-0.5),0.24), b=step(abs(f.x-0.5),0.17)*step(abs(f.y-0.5),0.205); b*=1.0-step(abs(f.x-0.5),0.012)*step(fw,60.0);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.72),a); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.035,0.05,0.062),b); float hl=mtH(id+vU.z*7.3); gLit=b*step(1.0-uSvit,hl)*step(0.4,uNight); float fr=fract(hl*57.0); gCol=fr<0.62?vec3(1.0,0.66,0.3):fr<0.88?vec3(1.0,0.83,0.58):vec3(0.45,0.62,1.0)*(0.7+0.3*mtH(vec2(floor(uT*3.0),hl))); gCol*=0.6+0.7*fract(hl*131.0); gCol*=0.75+0.5*f.y; }
          diffuseColor.rgb*=mix(0.62,1.0,smoothstep(0.0,0.35,vU.y)); }
        else diffuseColor.rgb*=0.9+0.2*step(0.5,fract(vU.y*2.6));
        diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vWs.xyz,vWs.w)*0.95);`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,gCol*0.95,gLit);
#include <opaque_fragment>`)},s}var ma=class{constructor(t,e,n,i){this.scene=t,this.net=e,this.world=n,this.ch=new Map,this.range=1400,this.dens=1,Fe.uDet.value=i,this.wall=G1(),this.deckM=n.m.stat,this.seg=new Map,this.coarse=[],this.miss=999,this.cc=document.createElement("canvas"),this.cm=document.createElement("canvas"),this.jobs=0,this.farInit(),this.fh=V1(),this.extra=null,this.over=[],this.full=!1,this.mosty=new da(this)}origin(t){this.reset(),this.mosty.reset(),this.t=new sa(t),cf((e,n)=>_f(t.lat-n/t.ky,t.lon+e/t.kx)),this.seg=new Map,this.coarse=[],Fe.uAlt.value=t.h0,this.far.visible=!1;for(let e of[this.farT,this.farH])e&&(e.visible=!1);this.fC=this.fJob=null,this.miss=999}add(t){for(let e of t)for(let n=1;n<e.length;n++){let i=e[n-1],r=e[n],o=[i[0],i[1],r[0],r[1],i[5],r[5],i[6]&&i[6]===r[6]?i[6]:0],a=Math.floor((i[0]+r[0])/2/50)+","+Math.floor((i[1]+r[1])/2/50);this.seg.has(a)||this.seg.set(a,[]),this.seg.get(a).push(o),n%12===1&&this.coarse.push([i[0],i[1],i[5]])}}segs(t,e,n,i){let r=[],o=a=>Math.floor(a/50);for(let a=o(t)-1;a<=o(n)+1;a++)for(let l=o(e)-1;l<=o(i)+1;l++){let c=this.seg.get(a+","+l);c&&r.push(...c)}return r}conform(t,e,n,i,r){let o=-1e9,a=1e9,l=1e9,c=0;for(let h=0;h<i.length;h++){let u=i[h];if(u[6]===2)continue;let p=u[2]-u[0],m=u[3]-u[1],d=((t-u[0])*p+(e-u[1])*m)/(p*p+m*m||1e-9);d=d<0?0:d>1?1:d;let x=u[0]+p*d-t,g=u[1]+m*d-e,f=x*x+g*g;if(f>er*er)continue;let v=Math.sqrt(f),y=u[4]+(u[5]-u[4])*d+hn,_=Math.max(0,v-Sf)/1.6;if(u[6]){v<5&&y-1.3<a&&(a=y-1.3);continue}y-_>o&&(o=y-_),y+_<a&&(a=y+_),v<l&&(l=v,c=y)}if(r)for(let h of r){let u=Math.max(0,Math.hypot(t-h.c[0],e-h.c[1])-h.r-1.5),p=h.y+hn;u<12&&(o=Math.max(o,p-u/1.6),a=Math.min(a,p+u/1.6))}return o>a?l<Sf+1.5?c:(o+a)/2:n<o?o:n>a?a:n}demGrid(t,e,n,i){let r=this.t,o=new Float32Array(i*i),a=512,l=r.tx(t,Yn)*a-.5,c=r.tx(t+n*(i-1),Yn)*a-.5,h=r.ty(e,Yn)*a-.5,u=r.ty(e+n*(i-1),Yn)*a-.5,p=null,m=null,d=(x,g)=>{let f=Math.floor(x/a),v=Math.floor(g/a),y=f*65536+v;if(y!==p){p=y;let M=r.d.get(Yn+"/"+f+"/"+v);m=M&&M.ok===1?M.data:null}if(!m)return NaN;let _=x-f*a,A=g-v*a;return m.up?m.at(_,A):m.h[A*a+_]};for(let x=0;x<i;x++){let g=h+(u-h)*x/(i-1),f=Math.floor(g),v=g-f;for(let y=0;y<i;y++){let _=l+(c-l)*y/(i-1),A=Math.floor(_),M=_-A,w=(d(A,f)*(1-M)+d(A+1,f)*M)*(1-v)+(d(A,f+1)*(1-M)+d(A+1,f+1)*M)*v;if(w!==w){let E=t+n*y,S=e+n*x,b=1e18;w=0;for(let C of this.coarse){let N=(C[0]-E)**2+(C[1]-S)**2;N<b&&(b=N,w=C[2]+hn)}}o[x*i+y]=w}}return o}need(t,e){let n=this.t,i=Math.floor(n.tx(t*Et-pa,Yn)),r=Math.floor(n.tx(t*Et+Et+pa,Yn)),o=Math.floor(n.ty(e*Et-pa,Yn)),a=Math.floor(n.ty(e*Et+Et+pa,Yn)),l=[];for(let c=i;c<=r;c++)for(let h=o;h<=a;h++)l.push([n.vec(Yn,c,h),n.dem(Yn,c,h)]);return l}build(t,e,n){let i=this.need(t,e);if(i.some(([V,j])=>!V.ok||!j.ok))return null;let r=t*Et,o=e*Et,a=i.filter(([V])=>V.ok===1).map(([V])=>V.data).concat(this.extra?[this.extra]:[]),l=this.segs(r-er,o-er,r+Et+er,o+Et+er),c=t+","+e,h=this.ch.get(c),u=this.world.buildings.filter(V=>Math.abs(V.c[0]-r-Et/2)<Et/2+V.r+15&&Math.abs(V.c[1]-o-Et/2)<Et/2+V.r+15),p=this.bezCiest?[]:this.mosty.okolo(i.map(([V])=>V),r,o,r+Et,o+Et),m=new Oe;m.position.set(r,0,o);let d=(l.length||p.length)&&n<2?n?5:2.5:n===2?20:n||!this.full?10:5,x=Et/d+1,g=x+2,f=this.demGrid(r-d,o-d,d,g);if(d<6){let V=f.slice();for(let j=1;j<g-1;j++)for(let nt=1;nt<g-1;nt++){let lt=j*g+nt;V[lt]=(f[lt]*4+(f[lt-1]+f[lt+1]+f[lt-g]+f[lt+g])*2+f[lt-g-1]+f[lt-g+1]+f[lt+g-1]+f[lt+g+1])/16}f=V}if(p.length)for(let V=0;V<g;V++)for(let j=0;j<g;j++)f[V*g+j]=this.mosty.teren(r+(j-1)*d,o+(V-1)*d,f[V*g+j],p);if(l.length||u.length)for(let V=0;V<g;V++)for(let j=0;j<g;j++)f[V*g+j]=this.conform(r+(j-1)*d,o+(V-1)*d,f[V*g+j],l,u);let v=[],y=[],_=[],A=[],M=1e9,w=-1e9,E=(V,j,nt)=>{let lt=(j+1)*g+V+1,mt=f[lt],ut=f[lt-1]-f[lt+1],Pt=f[lt-g]-f[lt+g],Ct=Math.hypot(ut,2*d,Pt);v.push(V*d,mt-nt,j*d),y.push(ut/Ct,2*d/Ct,Pt/Ct),_.push(V*d/Et,1-j*d/Et),mt<M&&(M=mt),mt>w&&(w=mt)};for(let V=0;V<x;V++)for(let j=0;j<x;j++)E(j,V,0);for(let V=0;V<x-1;V++)for(let j=0;j<x-1;j++){let nt=V*x+j,lt=nt+1,mt=nt+x,ut=mt+1;j+V&1?A.push(nt,mt,lt,lt,mt,ut):A.push(nt,mt,ut,nt,ut,lt)}let S=n?9:4,b=V=>{let j=v.length/3;for(let nt=0;nt<x;nt++){let[lt,mt]=V(nt);if(E(lt,mt,0),E(lt,mt,S),nt){let ut=j+2*nt;A.push(ut-2,ut-1,ut,ut,ut-1,ut+1,ut-2,ut,ut-1,ut,ut+1,ut-1)}}};b(V=>[V,0]),b(V=>[V,x-1]),b(V=>[0,V]),b(V=>[x-1,V]);let C=new se;C.setAttribute("position",new wt(v,3)),C.setAttribute("normal",new wt(y,3)),C.setAttribute("uv",new wt(_,2)),C.setIndex(A);let N=(this.full?[1024,512,256]:[512,256,128])[n],I=V=>{let j=document.createElement("canvas");return j.width=j.height=V,j},R=I(N),F=I(N>>1),P=R.getContext("2d"),L=F.getContext("2d",{willReadFrequently:!0}),T=l.filter(V=>!V[6]).map(V=>[V]);L.setTransform(1,0,0,1,0,0),hf(P,W1(L,.5),N,r,o,Et,this.bezCiest?a.map(V=>({...V,transportation:[]})):a,T,n===0);let k=L.getImageData(0,0,N>>1,N>>1).data,W=(V,j)=>{let nt=new qe(V);return j&&(nt.colorSpace=ye),nt.anisotropy=8,nt.wrapS=nt.wrapT=li,nt},X=this.osm?this.osm(t,e,n):null,K=B1(W(R,!0),W(F,!1),this.mouths(l),X),Q=new Zt(C,K);Q.receiveShadow=!0,m.add(Q);let B={G:m,osm:X,cx:t,cz:e,lod:n,g:f,m:g,st:d,mk:k,ms:N>>1,mat:K,geo:C,mn:M,mx:w,trees:null,hs:[],po:a.flatMap(V=>(V.landcover||[]).filter(j=>j.t===3&&j.c==="farmland"&&j.x1>r&&j.x0<r+Et&&j.z1>o&&j.z0<o+Et).map(j=>({x0:j.x0,x1:j.x1,z0:j.z0,z1:j.z1,r:j.r[0],an:ql(j),f:j})))};return h?(B.trees=h.trees,B.imp=h.imp,B.bld=h.bld,B.hs=h.hs,B.lp=h.lp,B.bal=h.bal,B.mo=h.mo,h.imp&&m.add(h.imp),h.bld&&m.add(h.bld),this.drop(h,!0)):this.objects(B,a,l,u,p),this.ch.set(c,B),this.scene.add(m),B}drop(t,e){this.scene.remove(t.G),t.geo.dispose(),t.mat.map.dispose(),t.mat.userData.mask.value.dispose(),t.mat.dispose(),t.osm&&t.osm.dispose(),e||(t.imp&&t.imp.geometry.dispose(),t.bld&&t.bld.traverse(n=>{n.geometry&&n.geometry.dispose()}))}at(t,e){let n=Math.floor(t/Et),i=Math.floor(e/Et),r=this.ch.get(n+","+i);if(!r)return null;let o=(t-n*Et)/r.st+1,a=(e-i*Et)/r.st+1,l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c,p=r.g,m=r.m,d=c*m+l,x=(p[d]*(1-h)+p[d+1]*h)*(1-u)+(p[d+m]*(1-h)+p[d+m+1]*h)*u,g=r.ms,f=(Math.min(g-1,Math.floor((e-i*Et)/Et*g))*g+Math.min(g-1,Math.floor((t-n*Et)/Et*g)))*4;return[x,r.mk[f],r.mk[f+1],r.mk[f+2]]}riadky(t,e){let n=this.ch.get(Math.floor(t/Et)+","+Math.floor(e/Et));if(!n||!n.po)return null;let i=1e9,r=null;for(let o of n.po){if(t<o.x0-15||t>o.x1+15||e<o.z0-15||e>o.z1+15)continue;let a=o.r,l=!1;for(let h=0;h<a.length-2;h+=2)a[h+1]>e!=a[h+3]>e&&t<(a[h+2]-a[h])*(e-a[h+1])/(a[h+3]-a[h+1])+a[h]&&(l=!l);if(l)return o.an;let c=Math.hypot((o.x0+o.x1)/2-t,(o.z0+o.z1)/2-e);c<i&&(i=c,r=o.an)}return r}kraj(t,e,n){let i=this.t;return yf(i.lat0-e/i.ky,i.lon0+t/i.kx,n+i.h0,Math.sin(t*.0017+1.1)*.6+Math.cos(e*.0021+t*6e-4)*.4)}y(t,e,n=0){let i=this.at(t,e);return i?i[0]:n}objects(t,e,n,i,r=[]){let{cx:o,cz:a}=t,l=o*Et,c=a*Et,h=_n(Me(o,a)+5),u=o+","+a;this.ch.set(u,t);let p=(I,R)=>I>=l&&I<l+Et&&R>=c&&R<c+Et,m=[],d=(I,R,F)=>{for(let P of n){if(P[6]===2)continue;let L=P[2]-P[0],T=P[3]-P[1],k=((I-P[0])*L+(R-P[1])*T)/(L*L+T*T||1e-9);if(k=k<0?0:k>1?1:k,Math.hypot(P[0]+L*k-I,P[1]+T*k-R)<F)return!0}for(let P of i)if(Math.hypot(P.c[0]-I,P.c[1]-R)<P.r+5)return!0;return!1},x=(I,R,F,P,L)=>{if(!p(I,R))return;let T=this.at(I,R);if(T[2]>90||L&&T[1]<90||d(I,R,F===4?7.5:10))return;let k=h()*6.28,W=.78+h()*.4;this.up&&this.up.skr("strom",I,R)||r.length&&this.mosty.naMoste(r,I,R)||m.push([I,T[0]-.12,R,F,P,k,W])},g=7.4/Math.sqrt(this.dens),f=this.world.blocked(l+Et/2,c+Et/2,Et*.75);for(let I=0;I<Et/g;I++)for(let R=0;R<Et/g;R++){let F=l+(R+.1+h()*.8)*g,P=c+(I+.1+h()*.8)*g;if(!p(F,P)){h();continue}let L=this.at(F,P);if(L[3]<150)continue;let T=this.kraj(F,P,L[0]),k=(Math.sin(F*.006+1.3)+Math.cos(P*.0075))*.29+.5<T.p,W=this.at(F+(h()-.5)*14,P+(h()-.5)*14);W&&W[3]<100&&h()<.5?x(F,P,4,.7+h()*.8):x(F,P,h()<(k?.6+.4*T.p:.3*T.p)?T.i[h()*T.i.length|0]:T.l[h()*T.l.length|0],(k?.85:.8)+h()*.65)}if(h()<.45){let I=l+h()*Et,R=c+h()*Et,F=1+Math.floor(h()*h()*8),P=this.kraj(I,R,this.y(Math.min(l+Et-.1,I),Math.min(c+Et-.1,R))),L=P.m[h()*P.m.length|0];for(let T=0;T<F*2;T++){let k=h()*6.28,W=h()*(4+F*2.4);x(I+Math.cos(k)*W,R+Math.sin(k)*W,T<F?h()<.6?L:P.m[h()*P.m.length|0]:P.p===1?13:4,.6+h()*.6,!0)}}let v=[],y=this.kraj(l+100,c+100,this.y(l+100,c+100)),_=y.m[Me(o>>2,a>>2)%y.m.length];for(let I of t.po)for(let R of Yl(I.f,l,c,Et)){let F=(P,L)=>[P*R.ca-L*R.sa,P*R.sa+L*R.ca];for(let P=R.x+5;P<R.x+R.L;P+=9){let L=Me(Math.round(P),Math.round(R.z));if(L%100<(R.h%4?9:34)){let[T,k]=F(P,R.z+.6);p(T,k)&&this.at(T,k)[1]>60&&x(T,k,L%11?4:y.m[L%y.m.length],L%11?.5+L%70/100:.6+L%50/100)}}if(R.id>=0&&Hi[R.id][4]==="balik")for(let P=R.x+20;P<R.x+R.L-15;P+=34)for(let L=R.z+14;L<R.z+R.W-10;L+=26){let T=Me(Math.round(P)+3,Math.round(L));if(T%10>5)continue;let[k,W]=F(P+T%12,L+(T>>4)%9);p(k,W)&&Math.abs(this.at(k,W)[1]-64-R.id*8)<3&&!d(k,W,9)&&v.push([k,this.at(k,W)[0],W,T%314/100])}}let A=new Set;for(let I of e)for(let R of I.waterway||[])if(!(R.t!==2||R.b==="tunnel"||R.c==="drain"||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et))for(let F of R.r)for(let P=2;P<F.length;P+=2){let L=F[P]-F[P-2],T=F[P+1]-F[P-1],k=Math.hypot(L,T);for(let W=0;W<k;W+=7)for(let X of[-1,1]){let K=Me(Math.round(F[P-2]+W),Math.round(F[P-1])*X),Q=F[P-2]+L*W/k-T/k*X*(3.5+K%5+(R.c==="river"?14:0)),B=F[P-1]+T*W/k+L/k*X*(3.5+K%5+(R.c==="river"?14:0));K%10<6&&x(Q,B,K%3?4:y.v[(K>>>3)%y.v.length],.6+K%60/100)}}for(let I of e)for(let R of I.transportation||[]){if(R.t!==2||R.b||!(Ae[R.c]>=5&&Ae[R.c]<=8)||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et||Me(Math.round(R.r[0][0]/400),Math.round(R.r[0][1]/400))%5>1)continue;let F=Ae[R.c]/2+3.2;for(let P of R.r){let L=4;for(let T=2;T<P.length;T+=2){let k=P[T]-P[T-2],W=P[T+1]-P[T-1],X=Math.hypot(k,W)||1;for(;L<X;L+=_===8?9:14)for(let K of[-1,1]){let Q=P[T-2]+k*L/X-W/X*F*K,B=P[T-1]+W*L/X+k/X*F*K,V=Me(Math.round(Q),Math.round(B));V%8&&p(Q,B)&&this.at(Q,B)[3]<100&&x(Q,B,_,.7+V%35/100,!0)}L-=X}}}let M={p:[],n:[],c:[],u:[]},w=[];for(let I of e)for(let R of I.poi||[])w.push([R.r[0][0],R.r[0][1]]);for(let I of e)for(let R of I.building||[]){if(R.t!==3||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et)continue;let F=R.r[0],P=F.length/2-1;if(P<3)continue;let L=0,T=0;for(let Q=0;Q<P;Q++)L+=F[2*Q]/P,T+=F[2*Q+1]/P;if(!p(L,T))continue;let k=Math.round(L)+","+Math.round(T);if(A.has(k)||(A.add(k),this.world.buildings.some(Q=>Math.hypot(Q.c[0]-L,Q.c[1]-T)<Q.r+3)||d(L,T,5)||f&&f(L,T,1)))continue;{let Q=[];for(let B=0;B<P;B++)Q.push([F[2*B],F[2*B+1]]);if(this.world.podBudovou(Q,!0))continue}if(this.up&&this.up.skr("dom",L,T))continue;let W=this.over.find(Q=>Math.hypot(Q.x-L,Q.z-T)<5),X=Y1(M,F,P,W&&W.h?W.h:R.h||5,L,T,l,c,(Q,B)=>this.at(Math.min(l+Et-.01,Math.max(l,Q)),Math.min(c+Et-.01,Math.max(c,B)))[0],y,w.some(Q=>Q[0]>R.x0-3&&Q[0]<R.x1+3&&Q[1]>R.z0-3&&Q[1]<R.z1+3),W&&W.farba);X&&t.hs.push({g:F,n:P,ax:L,az:T,top:X,x0:R.x0,x1:R.x1,z0:R.z0,z1:R.z1});let K=Me(Math.round(L),Math.round(T));if(K%3===0&&m.length<4e3){let Q=K%628/100,B=11+K%7;x(L+Math.cos(Q)*B,T+Math.sin(Q)*B,K%5?y.o[(K>>>3)%y.o.length]:4,.5+K%40/100)}}t.bal=v;for(let[I,R,F,P]of v){let L=Math.cos(P),T=Math.sin(P),k=.72,W=.62,X=12,K=(B,V)=>{let j=B/X*6.2832,nt=Math.cos(j)*k;return[I-l+nt*L-V*W*T,R+k-.05+Math.sin(j)*k,F-c+nt*T+V*W*L]},Q=(B,V,j,nt,lt)=>{for(let mt of[B,V,j])M.p.push(...mt),M.n.push(...nt),M.c.push(...lt),M.u.push(0,.1,0)};for(let B=0;B<X;B++){let V=(B+.5)/X*6.2832,j=[Math.cos(V)*L,Math.sin(V),Math.cos(V)*T],nt=K(B,-1),lt=K(B+1,-1),mt=K(B+1,1),ut=K(B,1);Q(nt,mt,lt,j,[.5,.39,.17]),Q(nt,ut,mt,j,[.5,.39,.17]);for(let Pt of[-1,1]){let Ct=[I-l-Pt*W*T,R+k-.05,F-c+Pt*W*L],$t=K(B,Pt),Y=K(B+1,Pt);Pt>0?Q(Ct,$t,Y,[-T,0,L],[.42,.32,.14]):Q(Ct,Y,$t,[T,0,-L],[.42,.32,.14])}}}let E=[];for(let I of e)for(let R of I.transportation||[])if(!(R.t!==2||R.b||!(Ae[R.c]>=4&&Ae[R.c]<=8)||R.x1<l||R.x0>l+Et||R.z1<c||R.z0>c+Et))for(let F of R.r){let P=Me(Math.round(F[0]),Math.round(F[1]))%30;for(let L=2;L<F.length;L+=2){let T=F[L]-F[L-2],k=F[L+1]-F[L-1],W=Math.hypot(T,k)||1;for(;P<W&&E.length<36;P+=38){let X=Ae[R.c]/2+1.3,K=F[L-2]+T*P/W-k/W*X,Q=F[L-1]+k*P/W+T/W*X;!p(K,Q)||d(K,Q,6)||E.some(B=>Math.hypot(B[0]-K,B[2]-Q)<24)||!t.hs.some(B=>K>B.x0-34&&K<B.x1+34&&Q>B.z0-34&&Q<B.z1+34)||t.hs.some(B=>K>B.x0-.6&&K<B.x1+.6&&Q>B.z0-.6&&Q<B.z1+.6)||E.push([K,this.at(K,Q)[0],Q,k/W,-T/W])}P-=W}}let S=(I,R)=>this.at(Math.min(l+Et-.01,Math.max(l,I)),Math.min(c+Et-.01,Math.max(c,R)))[0],b=this.up?E.filter(I=>!this.up.skr("lampa",I[0],I[2])):E,C=(t.lp=b).map(([I,R,F,P,L])=>{let T=(K,Q,B,V,j,nt,lt)=>{let mt=Math.abs(j-Q)>1;for(let[ut,Pt]of mt?[[lt,0],[0,lt],[-lt,0],[0,-lt]]:[[0,1],[0,-1]]){let Ct=mt?[Math.sign(ut),0,Math.sign(Pt)]:[0,Pt,0],$t=mt?[[K+ut-Pt,Q,B+Pt+ut],[K+ut+Pt,Q,B+Pt-ut],[V+ut+Pt,j,nt+Pt-ut],[V+ut-Pt,j,nt+Pt+ut]]:[[K-L*lt,Q+Pt*lt,B+P*lt],[K+L*lt,Q+Pt*lt,B-P*lt],[V+L*lt,j+Pt*lt,nt-P*lt],[V-L*lt,j+Pt*lt,nt+P*lt]];for(let Y of[0,1,2,0,2,3,2,1,0,3,2,0]){let le=$t[Y];M.p.push(le[0]-l,le[1],le[2]-c),M.n.push(...Ct),M.c.push(.2,.21,.22),M.u.push(0,.1,0)}}};T(I,R-.3,F,I,R+6,F,.055),T(I,R+6,F,I+P*1.3,R+6.15,F+L*1.3,.09);let k=I+P*1.3,W=F+L*1.3,X=9;return[k-l,R+6.02,W-c,[S(k-X,W-X),S(k+X,W-X),S(k+X,W+X),S(k-X,W+X)]]}),N=new Oe;if(C.length&&N.add(Qo(C)),M.p.length){let I=new se;I.setAttribute("position",new wt(M.p,3)),I.setAttribute("normal",new wt(M.n,3)),I.setAttribute("color",new wt(M.c,3)),I.setAttribute("wuv",new wt(M.u,3));let R=new Zt(I,this.wall);R.castShadow=R.receiveShadow=!0,N.add(R)}r.length&&this.mosty.kresli(N,r,l,c,p),t.mo=r.filter(I=>{let R=I.B[I.B.length>>1];return p(R[0],R[1])}),N.children.length&&(t.bld=N,t.G.add(N)),t.trees=m,m.length&&(t.imp=this.trees.impostors(m,l,c),t.G.add(t.imp)),this.vrstvy&&(t.imp&&t.imp.layers.set(yn.stromy),t.bld&&t.bld.traverse(I=>I.layers.set(I.userData.most?0:yn.domy)))}mouths(t){let e=t.filter(a=>a[6]===2);if(!e.length)return e;let n=t.filter(a=>a[6]!==2),i=(a,l)=>n.some(c=>Math.hypot(c[0]-a,c[1]-l)<.5||Math.hypot(c[2]-a,c[3]-l)<.5),r=[];for(let a of e)i(a[0],a[1])&&r.push([a[0],a[1]]),i(a[2],a[3])&&r.push([a[2],a[3]]);let o=a=>Math.min(1e9,...r.map(l=>Math.hypot((a[0]+a[2])/2-l[0],(a[1]+a[3])/2-l[1])));return e.filter(a=>o(a)<130).sort((a,l)=>o(a)-o(l)).slice(0,8)}hit(t,e,n,i,r,o,a=1.3){let l=Math.min(t,i)-a,c=Math.max(t,i)+a,h=Math.min(n,o)-a,u=Math.max(n,o)+a,p=[];for(let x=Math.floor(l/Et);x<=Math.floor(c/Et);x++)for(let g=Math.floor(h/Et);g<=Math.floor(u/Et);g++){let f=this.ch.get(x+","+g);if(f)for(let v of f.hs)v.x1>l&&v.x0<c&&v.z1>h&&v.z0<u&&p.push(v)}for(let x of this.world.buildings)x.c[0]+x.r>l&&x.c[0]-x.r<c&&x.c[1]+x.r>h&&x.c[1]-x.r<u&&p.push(x.box||(x.box={g:x.pts.flat().concat(x.pts[0]),n:x.pts.length,top:x.y+Math.max(1,x.l)*3.5+5.5}));if(!p.length)return!1;let m=Math.hypot(i-t,r-e,o-n),d=Math.ceil(m/.8);for(let x=0;x<=d;x++){let g=x/d,f=t+(i-t)*g,v=e+(r-e)*g,y=n+(o-n)*g;for(let _ of p){if(v>_.top+.8)continue;let A=!1,M=!1,w=_.g;for(let E=0;E<_.n;E++){let S=w[2*E],b=w[2*E+1],C=w[2*E+2],N=w[2*E+3];b>y!=N>y&&f<(C-S)*(y-b)/(N-b)+S&&(A=!A);let I=C-S,R=N-b,F=Math.max(0,Math.min(1,((f-S)*I+(y-b)*R)/(I*I+R*R||1e-9)));Math.hypot(S+I*F-f,b+R*F-y)<a&&(M=!0)}if(A||M)return!0}}return!1}farInit(){let t=this.fN=401,e=new se,n=[];this.fU=new Float32Array(t);for(let i=0;i<t;i++){let r=i/(t-1)*2-1;this.fU[i]=Math.sign(r)*(7e3*Math.abs(r)+29e3*r*r)}e.setAttribute("position",new Ue(new Float32Array(t*t*3),3)),e.setAttribute("normal",new Ue(new Float32Array(t*t*3),3));for(let i=0;i<t-1;i++)for(let r=0;r<t-1;r++){let o=i*t+r;n.push(o,o+t,o+1,o+1,o+t,o+t+1)}e.setIndex(n),this.far=new Zt(e,H1()),this.far.frustumCulled=!1,this.far.visible=!1,this.scene.add(this.far),this.fC=null,this.fJob=null}farUpdate(t,e){if(this.fJob){let c=performance.now();for(;performance.now()-c<(this.fast?40:3);)if(this.fJob.next().done){this.fJob=null;break}return}let n=Math.round(t/1500)*1500,i=Math.round(e/1500)*1500;if(this.fC&&this.fC[0]===n&&this.fC[1]===i&&!this.fRe)return;let r=this.t,o=[],a=[],l=!1;for(let[c,h,u,p]of[[10,36e3,o,"dem"],[12,9e3,o,"dem"],[12,9e3,a,"vec"],[9,36e3,a,"vec"]])for(let m=Math.floor(r.tx(n-h,c));m<=Math.floor(r.tx(n+h,c));m++)for(let d=Math.floor(r.ty(i-h,c));d<=Math.floor(r.ty(i+h,c));d++){let x=r[p](c,m,d);u.push(x),x.ok||(l=!0)}l||(this.fC=[n,i],this.fRe=!1,this.fJob=this.farBuild(n,i,a))}*farBuild(t,e,n){let i=this.fN,r=this.fU,o=this.t,a={};for(let[M,w,E]of[[9,36e3,1024],[12,9e3,2048]]){let S=document.createElement("canvas");S.width=S.height=E;let b=S.getContext("2d",{willReadFrequently:!0}),C=E/(2*w),N={fill(){},save(){},restore(){},clip(){},transform(){},fillRect(){}};b.fillStyle="#5a7030",b.fillRect(0,0,E,E),b.setTransform(C,0,0,C,(w-t)*C,(w-e)*C);let I=P=>n.filter(L=>L.ok===1&&L.z===M).flatMap(L=>L.data[P]||[]),R=(P,L)=>{b.fillStyle=L,b.fill(vi(P),"evenodd")},F=0;for(let P of I("landuse"))P.t===3&&(P.c==="residential"?R(P,"#76784f"):(P.c==="industrial"||P.c==="quarry"||P.c==="commercial")&&R(P,"#98948a"));yield;for(let P of I("landcover"))P.t===3&&P.c==="farmland"&&(M===12?Zl(b,N,P,Math.max(t-w,P.x0),Math.max(e-w,P.z0),Math.min(2*w,Math.max(P.x1-P.x0,P.z1-P.z0)),!1):R(P,["#8a8a42","#96904c","#6f7f36"][Math.abs(Math.round(P.x0))%3]),++F%40===0&&(yield));yield;for(let P of I("landcover"))P.t===3&&(P.c==="wood"?R(P,"#2a3a1c"):P.c==="rock"&&R(P,"#8b877c"));if(yield,M===12){b.lineCap="round";for(let P of I("transportation"))P.t===2&&Ae[P.c]>=5&&P.b!=="tunnel"&&(b.strokeStyle="#77756e",b.lineWidth=Math.max(9,Ae[P.c]),b.stroke(vi(P)));for(let P of I("waterway"))P.t===2&&P.c==="river"&&(b.strokeStyle="#0000ff",b.lineWidth=12,b.stroke(vi(P)))}for(let P of I("water"))P.t===3&&R(P,"#0000ff");yield,a[M]={c:S,d:b.getImageData(0,0,E,E).data,R:w,S:E},yield}let l=(M,w,E)=>{let S=Math.min(M.S-1,Math.max(0,Math.floor((w-t+M.R)/(2*M.R)*M.S)));return(Math.min(M.S-1,Math.max(0,Math.floor((E-e+M.R)/(2*M.R)*M.S)))*M.S+S)*4},c=new Float32Array(i*i),h=new Float64Array(i),u=new Float64Array(i);for(let M=0;M<i;M++)h[M]=o.tx(t+r[M],10)*512-.5,u[M]=o.tx(t+r[M],12)*512-.5;let p=(M,w,E)=>{let S=Math.floor(w),b=Math.floor(E),C=w-S,N=E-b,I=(R,F)=>{let P=o.d.get(M+"/"+(R>>9)+"/"+(F>>9));return P&&P.ok===1?P.data.h[(F&511)*512+(R&511)]:NaN};return(I(S,b)*(1-C)+I(S+1,b)*C)*(1-N)+(I(S,b+1)*(1-C)+I(S+1,b+1)*C)*N};for(let M=0;M<i;M++){let w=e+r[M],E=o.ty(w,10)*512-.5,S=o.ty(w,12)*512-.5;for(let b=0;b<i;b++){let C=Math.abs(r[b])<8800&&Math.abs(r[M])<8800,N=C?p(12,u[b],S):p(10,h[b],E);N!==N&&(N=p(10,h[b],E)),N!==N&&(N=0);let I=C?a[12]:a[9],R=l(I,t+r[b],w);I.d[R]===42&&I.d[R+1]===58&&(N+=9+Me(b+t,M+e)%5),c[M*i+b]=N}M%6===5&&(yield)}let m=this.far.geometry,d=m.attributes.position.array.slice(),x=m.attributes.normal.array.slice();for(let M=0;M<i;M++){for(let w=0;w<i;w++){let E=M*i+w,S=Math.max(0,w-1),b=Math.min(i-1,w+1),C=Math.max(0,M-1),N=Math.min(i-1,M+1),I=(c[M*i+S]-c[M*i+b])/(r[b]-r[S]),R=(c[C*i+w]-c[N*i+w])/(r[N]-r[C]),F=Math.hypot(I,1,R),P=Math.hypot(r[w],r[M]);d[3*E]=r[w],d[3*E+1]=c[E]-2-P*P/12742e3,d[3*E+2]=r[M],x[3*E]=I/F,x[3*E+1]=1/F,x[3*E+2]=R/F}M%40===39&&(yield)}let g=[],f=(M,w)=>{let E=P=>{let L=Math.abs(P),T=(-7e3+Math.sqrt(7e3*7e3+4*29e3*L))/58e3;return(Math.sign(P)*T+1)/2*(i-1)},S=E(M),b=E(w),C=Math.min(i-2,Math.floor(S)),N=Math.min(i-2,Math.floor(b)),I=S-C,R=b-N,F=N*i+C;return(c[F]*(1-I)+c[F+1]*I)*(1-R)+(c[F+i]*(1-I)+c[F+i+1]*I)*R},v=this.full?7500:5500,y=this.full?34:40,_=[];if(this.dens>.6)for(let M=-Math.floor(v/y)*y;M<v;M+=y){for(let w=-Math.floor(v/y)*y;w<v;w+=y){let E=Me(Math.round((t+w)/y),Math.round((e+M)/y)),S=w+E%y,b=M+(E>>>8)%y,C=l(a[12],t+S,e+b),N=a[12].d,I=S*S+b*b;if(I>v*v)continue;if(N[C]===118&&N[C+1]===120){(E>>>6)%10<7&&_.push([S,f(S,b)-2.6-I/12742e3,b,(E>>>3)%628/100,(E>>>9)%100/100,(E>>>13)%100/100,.8+(E>>>17)%60/100]);continue}if(N[C]!==42||N[C+1]!==58||I>25e6&&E%2)continue;let R=f(S,b)-13-(S*S+b*b)/12742e3;g.push([t+S,R,e+b,(F=>(Math.sin((t+S)*.006+1.3)+Math.cos((e+b)*.0075))*.29+.5<F.p?F.i[(E>>>4)%F.i.length]:F.l[(E>>>4)%F.l.length])(this.kraj(t+S,e+b,R+13)),1.25+(E>>>12)%60/100,E%628/100,.7+(E>>>16)%30/100])}Math.round(M/y)%20===0&&(yield)}this.farT&&(this.scene.remove(this.farT),this.farT.geometry.dispose()),this.farT=this.trees.impostors(g,t,e,!0),this.farT.position.set(t,0,e),this.scene.add(this.farT),this.vrstvy&&this.farT.layers.set(yn.stromy),this.farH&&(this.scene.remove(this.farH),this.farH.geometry.dispose());{let M=new xi,w=new Float32Array(_.length*4),E=new Float32Array(_.length*4);_.forEach((S,b)=>{w.set(S.slice(0,4),b*4),E.set([S[4],S[5],0,S[6]],b*4)}),M.setAttribute("position",this.fh.p),M.setAttribute("normal",this.fh.n),M.setAttribute("ro",this.fh.c),M.setAttribute("ia",new cn(w,4)),M.setAttribute("ib",new cn(E,4)),M.instanceCount=_.length,this.farH=new Zt(M,this.fh.m),this.farH.frustumCulled=!1,this.farH.position.set(t,0,e),this.scene.add(this.farH)}let A=M=>{let w=new qe(M);return w.colorSpace=ye,w.anisotropy=8,w};for(let[M,w]of[[Fe.uFa,12],[Fe.uFb,9]])M.value&&M.value.dispose(),M.value=A(a[w].c);Fe.uFc.value.set(t,e),m.attributes.position.array.set(d),m.attributes.normal.array.set(x);for(let M of["position","normal"])m.attributes[M].needsUpdate=!0;this.far.position.set(t,0,e),this.far.visible=!0}lodOf(t,e){let n=this.full?[340,1e3]:[420,900],i=60;return e===0&&t<n[0]+i||t<n[0]?0:e===1&&t<n[1]+i||t<n[1]?1:2}eff(t,e,n){let i=n;for(let r of this.way||[]){if(r[2]>(this.ah||0))break;let o=Math.hypot(t-r[0],e-r[1]);o<420&&(i=Math.min(i,o+Math.max(0,r[2]-(this.full?850:500))))}return i}update(t,e,n,i){Fe.uT.value+=i,Fe.uSun.value.copy(n.dir),Fe.uSunC.value.copy(n.u.sunC.value),Fe.uZen.value.copy(n.u.zen.value),Fe.uHor.value.copy(n.u.hor.value),Fe.uNight.value=n.night,Fe.uSvit.value=ef(n.hour??12),tf(n.night),Fe.uCam.value.copy(t);let r=Math.ceil(this.range/Et)+1,o=Math.floor(e.x/Et),a=Math.floor(e.z/Et),l=[],c=this.range-40,h=0;for(let x=-r;x<=r;x++)for(let g=-r;g<=r;g++){let f=(o+x+.5)*Et,v=(a+g+.5)*Et,y=Math.hypot(f-e.x,v-e.z);if(y>this.range+100)continue;let _=this.ch.get(o+x+","+(a+g)),A=this.eff(f,v,y),M=this.lodOf(A,_?_.lod:-1);_?(_.G.visible=!0,_.lod!==M&&l.push([A+(M>_.lod?12e3:A<900?700:2500),o+x,a+g,M])):(h++,c=Math.min(c,Math.max(0,y-145)),l.push([A,o+x,a+g,M]))}let u=new Set;for(let x of this.way||[]){if(x[2]>this.ah){x[2]%900===0&&(this.t.vec(14,Math.floor(this.t.tx(x[0],14)),Math.floor(this.t.ty(x[1],14))),this.t.dem(14,Math.floor(this.t.tx(x[0],14)),Math.floor(this.t.ty(x[1],14))));continue}for(let g=-2;g<=2;g++)for(let f=-2;f<=2;f++){let v=Math.floor(x[0]/Et)+g,y=Math.floor(x[1]/Et)+f,_=v+","+y;if(u.has(_))continue;let A=Math.hypot((v+.5)*Et-e.x,(y+.5)*Et-e.z);if(A<=this.range+100)continue;u.add(_);let M=this.ch.get(_);M?M.G.visible=!1:l.push([A+1500,v,y,2])}}l.sort((x,g)=>x[0]-g[0]);let p=performance.now(),m=this.fast?60:5,d=0;for(let[,x,g,f]of l)if(this.build(x,g,f)&&d++,performance.now()-p>m)break;this.miss=h,Fe.uHole.value=Math.max(0,c),this.trees.u.uHole.value=Fe.uHole.value;for(let[x,g]of this.ch)Math.hypot((g.cx+.5)*Et-e.x,(g.cz+.5)*Et-e.z)>this.range+350&&!u.has(x)&&(this.drop(g),this.ch.delete(x));this.farUpdate(e.x,e.z),(this.pr=(this.pr||0)+i)>10&&(this.pr=0,this.t.prune(e.x,e.z,4.6)),d&&(this.trees.last=null)}osmKrytie(t){Fe.uOsmK.value=t}reset(){for(let t of this.ch.values())this.drop(t);this.ch.clear()}ready(t){return this.miss===0||this.miss<12}};function W1(s,t){let e=s.setTransform.bind(s),n=s.fillRect.bind(s),i=!0;return new Proxy(s,{get(r,o){if(o==="setTransform")return(l,c,h,u,p,m)=>{i=l===1&&p===0,e(l*t,c*t,h*t,u*t,p*t,m*t)};let a=r[o];return typeof a=="function"?a.bind(r):a},set(r,o,a){return r[o]=a,!0}})}var wf=[[.33,.1,.05],[.3,.085,.045],[.26,.09,.05],[.36,.13,.07],[.17,.1,.07]],X1=[[.1,.095,.09],[.13,.05,.035],[.07,.085,.075],[.16,.12,.09],[.24,.075,.045],[.09,.075,.065]],Ef=[[.7,.66,.54],[.74,.7,.62],[.68,.56,.34],[.62,.55,.4],[.72,.62,.44],[.56,.6,.5]],Tf=[[.62,.55,.4],[.66,.62,.54],[.55,.47,.33],[.6,.44,.32],[.5,.53,.44],[.68,.66,.6],[.58,.5,.42],[.45,.36,.28]],q1=[[.24,.075,.045],[.19,.06,.04],[.1,.095,.09],[.16,.09,.06],[.28,.1,.055]];function Y1(s,t,e,n,i,r,o,a,l,c,h,u){let p=Me(Math.round(i*2),Math.round(r*2)),m=1+p%97,d=u||(c.p>.7&&c.m[0]!==11&&p%6===0?[.24,.13,.07]:c.m[0]===11||c.p<.1?Ef[p%Ef.length]:Tf[p%Tf.length]),x=c.p>.7&&c.m[0]!==11,g=x?X1:c.p<.1||c.m[0]===11?wf:q1,f=g[(p>>>4)%g.length],v=0,y=1e9,_=-1e9,A=0,M=1,w=0;for(let F=0;F<e;F++){let P=t[2*F],L=t[2*F+1],T=t[2*F+2],k=t[2*F+3],W=Math.hypot(T-P,k-L),X=l(P,L);v+=P*k-T*L,y=Math.min(y,X),_=Math.max(_,X),W>A&&(A=W,M=(T-P)/W,w=(k-L)/W)}let E=v>0?1:-1;if(v=Math.abs(v)/2,v<8)return 0;let S=v<420&&n<=9&&e<=14,b=v<28?2.4:n<=5.01?S?3.3+p%3*1.3:4.5+p%3:S?n-1.5:n,C=y-.6,N=Math.max(_,y+.3)+b,I=(F,P,L,T,k,W,X)=>{let K=[P[0]-F[0],P[1]-F[1],P[2]-F[2]],Q=[L[0]-F[0],L[1]-F[1],L[2]-F[2]],B=[K[1]*Q[2]-K[2]*Q[1],K[2]*Q[0]-K[0]*Q[2],K[0]*Q[1]-K[1]*Q[0]],V=Math.hypot(...B)||1;for(let[j,nt]of[[F,k],[P,W],[L,X]])s.p.push(j[0]-o,j[1],j[2]-a),s.n.push(B[0]/V,B[1]/V,B[2]/V),s.c.push(...T),s.u.push(...nt)};for(let F=0;F<e;F++){let P=[t[2*F],t[2*F+1]],L=[t[2*F+2],t[2*F+3]];E>0&&([P,L]=[L,P]);let T=Math.hypot(L[0]-P[0],L[1]-P[1]),k=Math.max(1,Math.round(T/2.9))*2.9,W=C-_,X=v<28||T<2.2?0:m,K=[[P[0],C,P[1]],[L[0],C,L[1]],[L[0],N,L[1]],[P[0],N,P[1]]],Q=[[0,W,X],[k,W,X],[k,b,X],[0,b,X]];I(K[0],K[1],K[2],d,Q[0],Q[1],Q[2]),I(K[0],K[2],K[3],d,Q[0],Q[2],Q[3])}let R=[0,0,0];if(S){let F=1e9,P=-1e9,L=1e9,T=-1e9;for(let le=0;le<e;le++){let Ot=t[2*le]*M+t[2*le+1]*w,Gt=-t[2*le]*w+t[2*le+1]*M;F=Math.min(F,Ot),P=Math.max(P,Ot),L=Math.min(L,Gt),T=Math.max(T,Gt)}T-L>P-F&&([M,w]=[-w,M],[F,P,L,T]=[L,T,-P,-F]);let k=v<28?.25:.5,W=(T-L)/2*((x?.86:g===wf?.55:.62)+p%4*.09),X=(L+T)/2,K=(T-L)/2+k,Q=k*W/((T-L)/2),B=(le,Ot,Gt)=>[le*M-Ot*w,Gt,le*w+Ot*M],V=p%5===0?Math.min(K,(P-F)/2):0,j=B(F-(V?-V:k),X,N+W),nt=B(P+(V?-V:k),X,N+W),lt=B(F-k,X-K,N-Q),mt=B(P+k,X-K,N-Q),ut=B(F-k,X+K,N-Q),Pt=B(P+k,X+K,N-Q),Ct=[0,0,0],$t=[0,K,0];I(mt,lt,j,f,Ct,Ct,$t),I(mt,j,nt,f,Ct,$t,$t),I(ut,Pt,nt,f,Ct,Ct,$t),I(ut,nt,j,f,Ct,$t,$t);let Y=[.3,.27,.22];if(I(lt,mt,nt,Y,R,R,R),I(lt,nt,j,Y,R,R,R),I(Pt,ut,j,Y,R,R,R),I(Pt,j,nt,Y,R,R,R),V)I(lt,ut,j,f,Ct,Ct,$t),I(Pt,mt,nt,f,Ct,Ct,$t);else{let le=B(F,X-K+k,N),Ot=B(F,X+K-k,N),Gt=B(F,X,N+W-.02),kt=B(P,X-K+k,N),fe=B(P,X+K-k,N),Ht=B(P,X,N+W-.02);I(le,Ot,Gt,d,R,R,R),I(fe,kt,Ht,d,R,R,R)}if(v>60){let[le,,Ot]=B((F+P)/2+1.2,X+K*.35,0),Gt=N+W*.5;Af(I,le,Ot,.32,Gt,N+W+.7,[.3,.13,.09])}}else{let F=[];for(let L=0;L<e;L++)F.push(new ne(t[2*L],t[2*L+1]));let P=v>1500?[.3,.31,.32]:[.24,.235,.225];for(let L of ss.triangulateShape(F,[])){let T=L.map(W=>[F[W].x,N-.02,F[W].y]);(T[1][0]-T[0][0])*(T[2][2]-T[0][2])-(T[1][2]-T[0][2])*(T[2][0]-T[0][0])>0?I(T[0],T[2],T[1],P,R,R,R):I(T[0],T[1],T[2],P,R,R,R)}}if(h&&v>60){let[F,P]=[i+M*A*.42,r+w*A*.42],L=N+13;Af(I,F,P,2.4,C,L,[.68,.65,.56]);let T=2.8;for(let[k,W,X,K]of[[-T,-T,T,-T],[T,-T,T,T],[T,T,-T,T],[-T,T,-T,-T]])I([F+X,L,P+K],[F+k,L,P+W],[F,L+11,P],[.12,.17,.13],R,R,R)}return S?N+3.2:N}function Af(s,t,e,n,i,r,o){let a=[0,0,0];for(let[c,h,u,p]of[[-n,-n,n,-n],[n,-n,n,n],[n,n,-n,n],[-n,n,-n,-n]]){let m=[t+u,i,e+p],d=[t+c,i,e+h],x=[t+c,r,e+h],g=[t+u,r,e+p];s(m,d,x,o,a,a,a),s(m,x,g,o,a,a,a)}let l=(c,h)=>[t+c*n,r,e+h*n];s(l(-1,-1),l(-1,1),l(1,1),o,a,a,a),s(l(-1,-1),l(1,1),l(1,-1),o,a,a,a)}var Fr=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],ls=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],cs=16777215,zn=1054235,Z1=855310,Zn=1776670;function ga(s,t,e,n=.32){for(let i of[-1,1])for(let r of e)s.rod([i*(t-.2),n,r],[i*(t+.005),n,r],n,Z1,14),s.rod([i*(t+.005),n,r],[i*(t+.012),n,r],n*.6,9343636,10)}function nh(s,t,e,n,i=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],p=m=>e-i*Math.max(0,m-.9);s.quad([-p(c),c,l],[-p(u),u,h],[p(u),u,h],[p(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,p]=t[(l+1)%r],m=f=>a*(e-i*Math.max(0,f-.9)),d=[m(h),h,c],x=[m(p),p,u],g=[m(o[1]),o[1],o[0]];a>0?s.tri(g,d,x,n):s.tri(g,x,d,n)}}function Pf(s){let t=new _e,e=s?2.35:2.1,n=.88,i=s?e-.12:e-.35;nh(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,cs),nh(t,[[-1,.95],[-.32,1.42],[i-.55,1.46],[i,.98]],n-.03,cs,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(i-.14,1.01,o),r(i-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],zn):t.quad(...a,zn),t.box(o*(n-.05),1.18,.32,.06,.4,.06,cs),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,Zn)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],zn),t.quad([-.72,1.03,i+0],[.72,1.03,i+0],[.66,1.4,i-.52],[-.66,1.4,i-.52],zn),t.box(0,.36,-e,1.7,.16,.08,Zn).box(0,.36,e,1.7,.16,.08,Zn).box(0,.56,-e-.005,.8,.12,.03,Zn).box(0,.5,e+.01,.5,.11,.02,cs);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return ga(t,n,[-1.32,1.3]),t.build()}function $1(){let s=new _e,t=.98;nh(s,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,cs),s.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],zn);for(let e of[-1,1])s.box(e*.985,1.68,-1.05,.02,.56,.8,zn).box(e*1.08,1.45,-1.75,.16,.3,.1,Zn).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return s.box(0,.45,-2.8,1.9,.25,.1,Zn).box(0,.45,2.8,1.9,.2,.1,Zn),ga(s,t,[-1.85,1.75],.35),s.build()}function j1(){let s=new _e;s.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,Zn).box(0,1.75,-3.35,2.3,2.1,1.7,cs).box(0,2.15,-4.21,2.05,.85,.04,zn).box(0,.75,-4.2,2.3,.35,.12,Zn);for(let t of[-1,1])s.box(t*1.16,2.1,-3.55,.02,.7,.8,zn).box(t*1.3,2.1,-4.1,.2,.5,.12,Zn).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return ga(s,1.2,[-3.2,1.9,2.95],.48),s.build()}function J1(){let s=new _e,t=1.27;s.box(0,1.75,0,2.54,2.75,11.8,cs).box(0,.45,0,2.5,.2,11.7,Zn).box(0,1.95,-5.905,2.3,1.5,.03,zn).box(0,2.1,5.905,2.1,1.1,.03,zn).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)s.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,zn);s.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])s.box(1.28,1.6,e,.025,2.1,1.1,zn);return ga(s,t,[-3.3,2.7],.48),s.build()}var nr=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new Dn({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[Pf(!1),Pf(!0),$1(),j1(),J1()].map(o=>{let a=new vn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new zt(1,1,1)),t.add(a),a});let i=new _e;for(let o of[-1,1])i.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new _e;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[i,r].map(o=>{let a=new vn(o.build(),new Pe({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=Qu(t,e),this._m=new ie,this._q=new Ne,this._e=new Xe(0,0,0,"YXZ"),this._p=new q,this._1=new q(1,1,1),this._c=new zt}draw(t,e,n,i,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new q,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),i&&!c.off&&l<this.max*2){let p=Fr[c.k].l/2+.03,m=-Math.sin(c.a),d=-Math.cos(c.a),x=r?r.x-c.x:1,g=r?r.z-c.z:1;x*x+g*g<14e5&&(this._m.compose(a.set(c.x-e+m*p,c.y,c.z-n+d*p),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,m,d,p+.05,x,g));for(let[f,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+m*p*v,c.y+(c.k>1?.2:0),c.z-n+d*p*v),this._q,this._1),this.lm[f].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var K1={green:[.36,.47,.3],yellow:[.66,.56,.3],white:[.72,.71,.67],red:[.5,.2,.15],blue:[.3,.4,.55],brown:[.4,.3,.2],grey:[.5,.5,.49],gray:[.5,.5,.49],orange:[.68,.42,.22],pink:[.68,.5,.47],beige:[.66,.6,.48]},xa=class{constructor(t,e,n){Object.assign(this,{scene:t,net:e,land:n}),this.d=new Map,n.okolie=this,this.fl=new nr(t,60)}reset(){for(let t of this.d.values())t.G&&this.scene.remove(t.G);this.d.clear(),this.fl.clear(),this.land.extra=null,this.land.over=[]}near(t,e,n,i){let r=[];for(let o in t){if(this.d.has(o))continue;let a=this.net.stations.find(h=>h.name===o);if(!a||Math.hypot(a.x-e,a.z-n)>i)continue;let l={},c=this.net.gen;this.d.set(o,l),r.push(fetch(t[o]).then(h=>{if(!h.ok)throw new Error(h.status);return h.json()}).then(h=>{c===this.net.gen&&this.d.get(o)===l&&(l.d=h,this.prep(l,h))}).catch(()=>{l.bad=!0}))}return Promise.all(r)}obnov(){for(let t of this.d.values())t.G&&(this.scene.remove(t.G),t.G.traverse(e=>e.geometry&&e.geometry.dispose()),t.G=null,t.vr=0)}xy(t){return[this.net.X(t[0]),this.net.Z(t[1])]}prep(t,e){let n=this.land.extra||(this.land.extra={landuse:[],transportation:[]}),i=(r,o,a)=>{let l=new Float32Array(r.length*2),c=1e9,h=-1e9,u=1e9,p=-1e9;return r.forEach((m,d)=>{l[2*d]=m[0],l[2*d+1]=m[1],c=Math.min(c,m[0]),h=Math.max(h,m[0]),u=Math.min(u,m[1]),p=Math.max(p,m[1])}),{t:o,c:a,s:"",b:"",h:0,r:[l],x0:c,x1:h,z0:u,z1:p}};for(let r of e.parkoviska||[])n.landuse.push(i(r.p.map(o=>this.xy(o)),3,r.povrch==="strk"?"parking_strk":"parking"));for(let r of e.chodniky||[])n.transportation.push(i(r.p.map(o=>this.xy(o)),2,"chodnik"));for(let r of e.budovy||[]){let[o,a]=this.xy(r.p);this.land.over.push({x:o,z:a,farba:K1[r.farba],h:r.poschodia?r.poschodia*3:0})}}build(t){let e=t.d,n=this.net.stations.find(d=>d.name===e.nazov),i=t.G=new Oe,r=new _e,o=n.x,a=n.z,l=(d,x)=>this.land.y(d,x,0),c=[],h=d=>{let[x,g]=this.xy(d);return[x,l(x,g),g]};i.position.set(o,0,a),t.cars=[],t.ed=[];let u=(d,x,g,f,v,y)=>{let _=this.land.up&&this.land.up.skr(d,x,f);return _||t.ed.push({d,x,y:g-.2,z:f,r:v,h:y}),!_};for(let d of e.parkoviska||[]){let x=d.p.map(E=>this.xy(E)),g=x.length-1,f=0,v=[1,0],y=x[0];for(let E=0;E<g;E++){let S=x[E+1][0]-x[E][0],b=x[E+1][1]-x[E][1],C=Math.hypot(S,b);C>f&&(f=C,v=[S/C,b/C],y=x[E])}let _=[-v[1],v[0]],A=(E,S)=>{let b=!1;for(let C=0;C<g;C++){let[N,I]=x[C],[R,F]=x[C+1];I>S!=F>S&&E<(R-N)*(S-I)/(F-I)+N&&(b=!b)}return b},M=_n(Me(Math.round(x[0][0]),Math.round(x[0][1]))),w=0;for(let E of[1,-1])for(let S=3;S<60;S+=w++%2?11:5.6){let b=!1;for(let C=1.6;C<f-1;C+=2.75){let N=y[0]+v[0]*C+_[0]*S*E,I=y[1]+v[1]*C+_[1]*S*E,R=(F,P)=>A(N+v[0]*F+_[0]*P,I+v[1]*F+_[1]*P);if(R(1,2.3)&&R(-1,2.3)&&R(1,-2.3)&&R(-1,-2.3)){if(b=!0,d.povrch!=="strk")for(let F of[-1.37,1.37]){let P=[N+v[0]*F,I+v[1]*F],L=[_[0]*2.4,_[1]*2.4],T=[v[0]*.06,v[1]*.06],k=(X,K)=>{let Q=P[0]+L[0]*X+T[0]*K,B=P[1]+L[1]*X+T[1]*K;return[Q-o,l(Q,B)+.03,B-a]},W=[k(-1,-1),k(1,-1),k(1,1),k(-1,1)];r.quad(...W,14211282),r.quad(...W.reverse(),14211282)}if(M()<.62&&t.cars.length<55){let F=M();t.cars.push({k:F<.5?0:F<.9?1:2,x:N+(M()-.5)*.3,z:I+(M()-.5)*.5,y:l(N,I)+.02,a:Math.atan2(-_[0],-_[1])+(M()<.75?0:Math.PI)+(M()-.5)*.05,c:ls[M()*ls.length|0],off:!0})}}}if(!b&&S>14)break}}for(let d of e.zastavky||[]){let[x,g,f]=h(d.p);if(!u("zastavka",x,g,f,1.6,2.9))continue;let v=x-o,y=f-a;r.rod([v,g-.2,y],[v,g+2.7,y],.04,9409944).box(v,g+2.45,y,.5,.5,.04,15254044).box(v,g+1.5,y+.03,.42,.6,.03,15921900),r.box(v+1.9,g+.45,y,1.6,.06,.4,9067052).box(v+1.3,g+.2,y,.08,.5,.36,3817283).box(v+2.5,g+.2,y,.08,.5,.36,3817283)}let p=(e.stlpy||[]).map(d=>{let x=h(d.p);return u("stlp",x[0],x[1],x[2],.6,9.7)&&(r.rod([x[0]-o,x[1]-.5,x[2]-a],[x[0]-o,x[1]+9.5,x[2]-a],.13,9275259,8).box(x[0]-o,x[1]+9.1,x[2]-a,1.7,.1,.1,7040880),d.trafo&&r.box(x[0]-o,x[1]+6.4,x[2]-a,1,1.1,.8,8225670)),x});for(let d of e.vedenia||[]){let x=d.map(g=>this.xy(g));for(let g=1;g<x.length;g++)for(let f of[-.7,0,.7]){let v=x[g-1],y=x[g],_=l(v[0],v[1])+9.2,A=l(y[0],y[1])+9.2;if(Math.hypot(v[0]-o,v[1]-a)>900)continue;let M=null;for(let w=0;w<=8;w++){let E=w/8,S=[v[0]+(y[0]-v[0])*E+f-o,_+(A-_)*E-4*.9*E*(1-E),v[1]+(y[1]-v[1])*E-a];M&&c.push(...M,...S),M=S}}}for(let d of e.kontajnery||[]){let[x,g,f]=h(d);u("kontajner",x,g,f,2.2,1.6)&&[3111482,2843304,14200862].forEach((v,y)=>r.box(x-o+y*1.35,g+.65,f-a,1.15,1.3,1,v).box(x-o+y*1.35,g+1.34,f-a,1.2,.1,1.05,2829872))}for(let d of e.prechody||[]){let[x,g]=this.xy(d),f=this.net.yNear(x,g,6);if(f===null)continue;let v=this.net.around(x,g,6).sort((_,A)=>this.net.constructor.segDist(_,x,g)-this.net.constructor.segDist(A,x,g))[0],y=Math.atan2(v[4]-v[2],v[5]-v[3]);r.box(x-o,f-.09,g-a,1.36,.16,2.2,9407621,y);for(let _ of[-1.2,1.2])r.box(x-o+Math.cos(y)*_,f-.09,g-a-Math.sin(y)*_,.8,.16,2.2,9407621,y)}for(let d of e.budovy||[])if(d.n){let[x,g]=this.xy(d.p),f=null,v=12;for(let M of this.land.ch.values())for(let w of M.hs){let E=Math.hypot((w.x0+w.x1)/2-x,(w.z0+w.z1)/2-g);E<v&&(v=E,f=w)}if(!f)continue;let y=null;for(let M=0;M<f.n;M++){let w=[f.g[2*M],f.g[2*M+1]],E=[f.g[2*M+2],f.g[2*M+3]],S=Math.hypot(E[0]-w[0],E[1]-w[1]);if(S<5)continue;let b=(w[0]+E[0])/2,C=(w[1]+E[1])/2,N=(E[1]-w[1])/S,I=-(E[0]-w[0])/S;(b-(f.x0+f.x1)/2)*N+(C-(f.z0+f.z1)/2)*I<0&&(N=-N,I=-I);let R=this.land.at(b+N*6,C+I*6),F=S*.1+(R&&R[1]+R[2]+R[3]<200?5:0)+(Math.hypot(b-o,C-a)<Math.hypot(x-o,g-a)?1:0);(!y||F>y.sc)&&(y={sc:F,mx:b,mz:C,nx:N,nz:I,l:S})}if(!y)continue;let _=Math.min(y.l*.7,1.4+d.n.length*.17,6),A=new Zt(new In(_,_*.15+.25),Ur(d.n,{bg:"#f2efe4",fg:"#22301f",h:Math.round(1024*(_*.15+.25)/_)}));A.position.set(y.mx+y.nx*.14-o,l(y.mx+y.nx,y.mz+y.nz)+2.95,y.mz+y.nz*.14-a),A.rotation.y=Math.atan2(y.nx,y.nz),i.add(A)}let m=new Zt(r.build(),this.land.deckM);if(m.castShadow=m.receiveShadow=!0,i.add(m),c.length){let d=new se;d.setAttribute("position",new wt(c,3)),i.add(new Fi(d,new gi({color:2763304})))}for(let d of t.cars)t.ed.push({d:"auto",x:d.x,y:d.y,z:d.z,r:1.6,h:1.6});this.scene.add(i),this.fl.draw(t.cars,o,a,!1)}update(t){for(let[e,n]of this.d){if(!n.d)continue;let i=this.net.stations.find(o=>o.name===e),r=Math.hypot(i.x-t.x,i.z-t.z);!n.G&&r<2100&&[[0,0],[150,0],[-150,0],[0,150],[0,-150]].every(([o,a])=>this.land.at(i.x+o,i.z+a))?this.build(n):n.G&&(n.G.visible=r<2300)}}};var ih={motorway:[31,2.6,2.6],trunk:[25,2.2,2],primary:[21,1.8,1.7],secondary:[19,1.7,1.2],tertiary:[15,1.6,.9],minor:[10.5,1.4,.32],service:[6,1,.1]},kr=1e3,Q1=[0,900,1800],va=class{constructor(t,e,n,i,r){Object.assign(this,{scene:t,net:e,world:n,land:i,snd:r}),this.fl=new nr(t,230),this.max=90,this.reset();let o=new _e;for(let l=0;l<8;l++)o.box(-.3-l*.55-.27,0,0,.55,.11,.05,l%2?16052972:12854813);o.box(.35,0,0,.6,.22,.12,3027509),this.armG=o.build();let a=new _e;a.box(0,.45,0,.36,1.5,.36,12172477).box(0,1.24,0,.44,.08,.44,5593435),this.postG=a.build(),this.lampG=new Gs(.11,16),this.red=new Pe({color:16720914,fog:!1}),this.off=new Pe({color:2755850})}reset(){this.cars=[],this.lines=[],this.keys="";for(let t of this.groups||[])this.scene.remove(t.G);this.groups=[],this.gn=-1,this.t=0,this.fl&&this.fl.clear()}roads(t){this.C=this.spots(t);let e=this.land.t,n=[...e.v.values()].filter(l=>l.z===14&&l.ok===1),i=n.map(l=>l.x+"/"+l.y).sort().join()+"|"+this.world.crossings.length;if(i===this.keys&&Math.hypot(t.x-this.lx,t.z-this.lz)<250)return;this.keys=i,this.lx=t.x,this.lz=t.z;let r=new Map(this.lines.map(l=>[l.g,l])),o=[];for(let l of n)for(let c of l.data.transportation||[])if(!(c.t!==2||!ih[c.c]||c.b==="tunnel"||!this.C.some(h=>!(c.x1<h[0]-kr||c.x0>h[0]+kr||c.z1<h[1]-kr||c.z0>h[1]+kr))))for(let h of c.r){let u=r.get(h);if(!u){let p=h.length/2,m=[0];for(let d=1;d<p;d++)m.push(m[d-1]+Math.hypot(h[2*d]-h[2*d-2],h[2*d+1]-h[2*d-1]));if(m[p-1]<12)continue;u={g:h,n:p,s:m,len:m[p-1],c:c.c,k:ih[c.c],f:c,id:o.length}}u.x=[],o.push(u)}this.lines=o;for(let l of this.cars)o.includes(l.l)||(l.dead=!0);for(let l of this.groups)for(let c of o){let h=9,u=0;for(let p=1;p<c.n;p++){let m=c.g[2*p-2],d=c.g[2*p-1],x=c.g[2*p]-m,g=c.g[2*p+1]-d,f=Math.max(0,Math.min(1,((l.x-m)*x+(l.z-d)*g)/(x*x+g*g||1e-9))),v=Math.hypot(m+x*f-l.x,d+g*f-l.z);v<h&&(h=v,u=c.s[p-1]+(c.s[p]-c.s[p-1])*f)}h<7&&c.x.push({G:l,s:u})}this.W=[];let a=0;for(let l of o){let c=1e9;for(let h of this.way||[]){if(h[2]>2700)break;for(let u=0;u<l.n;u+=Math.max(1,l.n>>3))c=Math.min(c,Math.hypot(l.g[2*u]-h[0],l.g[2*u+1]-h[1]))}a+=l.len*l.k[2]*(c<350?2.6:1),this.W.push(a)}this.want=Math.min(this.max,Math.round(a/260))}spots(t){let e=[[t.x,t.z]];for(let n of Q1)if(n){let i=(this.way||[]).find(r=>r[2]===n);i&&e.push(i)}return e}inside(t,e,n=1){return this.C.some(i=>Math.hypot(t-i[0],e-i[1])<kr*n)}pt(t,e,n={}){let i=1;for(;i<t.n-1&&t.s[i]<e;)i++;let r=t.s[i]-t.s[i-1]||1e-9,o=(e-t.s[i-1])/r,a=t.g[2*i-2],l=t.g[2*i-1];return n.tx=(t.g[2*i]-a)/r,n.tz=(t.g[2*i+1]-l)/r,n.x=a+n.tx*r*o,n.z=l+n.tz*r*o,n}spawn(t,e,n,i,r){e.f.o&&(i=e.f.o);let o=Math.random(),a=e.k[0]>14?o<.42?0:o<.78?1:o<.88?2:o<.97?3:4:o<.5?0:o<.9?1:2,l={l:e,s:n,d:i,k:a,v:r??e.k[0]*.8,f:.85+Math.random()*.3,c:a===3?ls[Math.random()*6|0]:a===4?[15330028,2056090,12728860][Math.random()*3|0]:ls[Math.random()*ls.length|0],a:null,lp:e.f.o&&ih[e.c][1]>2&&Math.random()<.3?-1:1};return this.cars.push(l),l}fill(t,e){for(let n=0;n<24&&this.cars.length<this.want;n++){let i=Math.random()*this.W[this.W.length-1],r=this.lines[this.W.findIndex(h=>h>=i)];if(!r)return;let o=Math.random()*r.len,a=r.f.o||(Math.random()<.5?1:-1),l=this.pt(r,o),c=Math.hypot(l.x-t.x,l.z-t.z);!this.inside(l.x,l.z)||!e&&c<750||this.cars.some(h=>h.l===r&&h.d===a&&Math.abs(h.s-o)<16)||r.x.some(h=>Math.abs(h.s-o)<18)||this.spawn(t,r,o,a)}}crossings(){if(this.gn===this.world.crossings.length)return;this.gn=this.world.crossings.length;for(let n of this.groups)this.scene.remove(n.G);this.groups=[];let t=this.world.crossings.filter(n=>!n.track),e=new Set;for(let n of t){if(e.has(n))continue;let i=[n];e.add(n);for(let h=0;h<i.length;h++)for(let u of t)!e.has(u)&&Math.hypot(u.x-i[h].x,u.z-i[h].z)<14&&(e.add(u),i.push(u));let r=n.u,o=i.reduce((h,u)=>h+u.x,0)/i.length,a=i.reduce((h,u)=>h+u.z,0)/i.length,l=i.reduce((h,u)=>h+u.y,0)/i.length,c=i.map(h=>(h.x-o)*r[0]+(h.z-a)*r[1]);this.groups.push({m:i,u:r,x:o,z:a,y:l,a:Math.min(...c),b:Math.max(...c),w:n.w,bar:i.some(h=>h.bar),k:0,closed:!1,sk:Math.max(.45,Math.min(...i.map(h=>{let u=this.net.at(h.e,h.s);return Math.abs(-u.tx*r[1]+u.tz*r[0])})))})}this.keys=""}gear(t){let e=t.G=new Oe;e.position.set(t.x,t.y,t.z),t.arms=[],t.lamps=[];let n=[-t.u[1],t.u[0]],i=this.world.m.stat;for(let r of[-1,1]){let o=(r<0?t.a:t.b)+r*5.4/t.sk,a=t.w/2+.75,l=t.u[0]*o+n[0]*a*-r,c=t.u[1]*o+n[1]*a*-r,h=Math.atan2(t.u[0]*r,t.u[1]*r);if(this.net.near(t.x+l,t.z+c,4)<2.4)continue;if(t.bar){let p=new Zt(this.postG,i);p.position.set(l,-.35,c),p.rotation.y=h,p.castShadow=!0;let m=new Zt(this.armG,i),d=new Oe;d.position.set(l+t.u[0]*r*.24,.78,c+t.u[1]*r*.24),d.rotation.y=h+Math.PI,m.castShadow=!0,d.add(m),d.scale.setScalar(1),m.scale.x=Math.min(1.35,(t.w/2+.5)/4.4+.25),t.arms.push([m,1]),e.add(p,d)}for(let p of[-.16,.16]){let m=new Zt(this.lampG,this.off);m.position.set(l+t.u[0]*r*.26+n[0]*p+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.26+n[1]*p+(t.bar?n[1]*-r*.7:0)),m.rotation.y=h,t.lamps.push(m),e.add(m)}let u=new _e;u.rod([l+(t.bar?n[0]*-r*.7:0),-.7,c+(t.bar?n[1]*-r*.7:0)],[l+(t.bar?n[0]*-r*.7:0),2.4,c+(t.bar?n[1]*-r*.7:0)],.05,14211282).box(l+t.u[0]*r*.2+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.2+(t.bar?n[1]*-r*.7:0),.68,.4,.08,1513755,h),e.add(new Zt(u.build(),i))}this.scene.add(e)}guard(t,e,n){let i=new Map;for(let c of t.path){if(c.d0>1600)break;i.set(c.e,c)}let r=new Set([t.front.e,t.rear.e]),o=Math.abs(t.v),a=!1,l=t.ext&&t.ext.length?t.veh.concat(...t.ext.map(c=>c.veh)):t.veh;for(let c of this.groups){let h=Math.hypot(c.x-e.x,c.z-e.z);if(h>2200){c.G&&(this.scene.remove(c.G),c.G=null),c.closed=!1,c.k=0;continue}c.G||this.gear(c);let u=1e9,p=!1;for(let v of c.m){let y=i.get(v.e);if(y){let _=y.d0+(v.s-y.from)*y.sign;_>-2&&(u=Math.min(u,_))}}for(let v of t.ext||[])for(let y of c.m){let _=v.path.get(y.e);if(_&&v.v>.6){let A=_.d0+(y.s-_.from)*_.sign;A>-2&&A<Math.max(120,v.v*34)&&(p=!0)}}let d=l.some(v=>Math.hypot(v[0]-c.x,v[1]-c.z)<v[2]+(c.b-c.a))||p||u<1e8&&(o>.6?u<Math.max(120,o*34):u<(c.closed?260:45));d&&!c.closed?(c.closed=!0,(c.bar||o>.6)&&this.queue(c,e)):!d&&c.closed&&(c.closed=!1),c.k+=Math.max(-n/5,Math.min(n/7,(c.closed?1:0)-c.k));let x=c.k*c.k*(3-2*c.k);for(let[v]of c.arms)v.rotation.z=-(1-x)*1.45;let g=c.closed||c.k>.05,f=Math.floor(this.t*1.9)%2;c.lamps.forEach((v,y)=>{v.material=g&&y%2===f?this.red:this.off}),g&&h<60&&(a=Math.max(a||0,(1-h/60)**1.5))}a&&(this.bt=(this.bt||0)+n)>.52&&(this.bt=0,this.snd.bell(a*.5))}queue(t,e){if(!(Math.hypot(t.x-e.x,t.z-e.z)<200)){for(let n of this.lines)for(let i of n.x)if(i.G===t)for(let r of n.f.o?[n.f.o]:[1,-1]){let o=n.k[2]>.5?1+(Math.random()*4|0):Math.random()<.5?1:0;for(let a=0;a<o&&this.cars.length<220;a++){let l=(r>0?-t.a:t.b)+7.4/t.sk+2.2+a*7.4,c=i.s-r*(Math.abs(l)+0);c>2&&c<n.len-2&&!this.cars.some(h=>h.l===n&&h.d===r&&Math.abs(h.s-c)<6.6)&&this.spawn(e,n,c,r,0)}}}}hop(t){let e=t.l,n=this.pt(e,t.d>0?e.len:0),i=n.tx*t.d,r=n.tz*t.d,o=null;for(let a of this.lines){if(a===e&&e.len<60)continue;let l=a.f;if(!(n.x<l.x0-6||n.x>l.x1+6||n.z<l.z0-6||n.z>l.z1+6))for(let c=1;c<a.n;c++){let h=a.g[2*c-2],u=a.g[2*c-1],p=a.g[2*c]-h,m=a.g[2*c+1]-u,d=Math.hypot(p,m)||1e-9,x=Math.max(0,Math.min(1,((n.x-h)*p+(n.z-u)*m)/(d*d))),g=Math.hypot(h+p*x-n.x,u+m*x-n.z);if(g>5)continue;let f=a.s[c-1]+d*x;for(let v of[1,-1]){if(a.f.o&&a.f.o!==v||a===e&&Math.abs(f-(t.d>0?e.len:0))<8||(v>0?f>a.len-6:f<6))continue;let y=(p/d*i+m/d*r)*v;if(y<-.5)continue;let _=y+Math.random()*.9+a.k[2]*.15-g*.1;(!o||_>o.sc)&&(o={sc:_,q:a,s:f,d:v})}}}return o?(t.l=o.q,t.s=o.s,t.d=o.d,t.turn=1,!0):!1}ground(t,e){let n=t.l.f,i;if(n.b==="bridge"&&(i=this.land.mosty.vyska(n,e.x,e.z)),i=i??this.land.y(e.x,e.z,null),i===null)return null;for(let r of t.l.x){let o=t.s-r.s;if(Math.abs(o)>26)continue;let a=-1e9;for(let l of r.G.m){let c=Math.abs((e.x-l.x)*r.G.u[0]+(e.z-l.z)*r.G.u[1]),h=l.sk||1,u=1.9/h,p=7.5/h;c<p&&(a=Math.max(a,l.y-(c<u?.012:.012+(c-u)/(p-u)*.6)))}a>i&&(i=a)}return i+.02}update(t,e,n,i){if(this.t+=n,this.crossings(),this.roads(t),this.guard(e,t,n),!this.lines.length){this.fl.clear();return}this.fill(t,!this.cars.length);let r=new Map;for(let c of this.cars){let h=c.l.id*2+(c.d>0?1:0);r.has(h)||r.set(h,[]),r.get(h).push(c)}let o={},a={};for(let c of r.values())c.sort((h,u)=>(u.s-h.s)*h.d);for(let c of r.values())for(let h=0;h<c.length;h++){let u=c[h],p=u.l,m=1e9,d=0;if(h){let v=c[h-1];m=(v.s-u.s)*u.d-(Fr[v.k].l+Fr[u.k].l)/2,d=v.v}for(let v of p.x)if(v.G.closed){let y=u.d*1>0?-v.G.a:v.G.b,_=(v.s-u.s)*u.d-Math.abs(y)-6.9/v.G.sk-Fr[u.k].l/2;_>-3&&_<m&&(m=Math.max(0,_),d=0)}let x=p.k[0]*u.f*(u.turn>0?.45:1),g=2+u.v*1.2+u.v*(u.v-d)/4.5,f=1.7*(1-(u.v/x)**4-(m<200?(Math.max(2,g)/Math.max(.3,m))**2:0));u.v=Math.max(0,u.v+Math.max(-7,f)*n),u.turn>0&&(u.turn-=n*.6),u.s+=u.v*u.d*n,(u.s>p.len||u.s<0)&&(this.hop(u)||(u.dead=!0))}let l=[];for(let c of this.cars){if(c.dead)continue;if(this.pt(c.l,Math.max(0,Math.min(c.l.len,c.s)),o),!this.inside(o.x,o.z,1.15)){c.dead=!0;continue}let h=c.l.f.o&&c.l.k[1]<2?0:c.l.k[1]*(c.l.f.o?c.lp:1),u=o.tx*c.d,p=o.tz*c.d,m=o.x-p*h,d=o.z+u*h,x=Math.atan2(-u,-p),g=this.ground(c,o);if(g===null)continue;c.a===null&&(c.a=x,c.x=m,c.z=d,c.y=g);let f=x-c.a;for(;f>Math.PI;)f-=6.283185;for(;f<-Math.PI;)f+=6.283185;let v=1-Math.exp(-n*(2+c.v*.5));c.a+=f*v;let y=Math.hypot(m-c.x,d-c.z)>14?1:1-Math.exp(-n*7);c.x+=(m-c.x)*y+u*c.v*n*(1-y),c.z+=(d-c.z)*y+p*c.v*n*(1-y);let _=g-c.y;c.p=(c.p||0)*.9+.1*(c.v>1&&n>0?Math.max(-.15,Math.min(.15,Math.atan2(_*y,c.v*n||1))):0),c.y+=_*y,l.push(c)}this.cars=this.cars.filter(c=>!c.dead),this.fl.draw(l,Math.round(t.x/200)*200,Math.round(t.z/200)*200,i>.4,t)}};var sh=1.25;var If=11736347,ya=15787724;var Sy=[.75,.5].map(s=>new Dn({vertexColors:!0,roughness:s,metalness:.25}));var Lf=650,tv=1.3,Df=1.41,rh=11.2,ev=[15251606,14460547,15779494,13209450,14921868,11039053],nv=[2759700,4861984,7031340,11569744,1446415,10131088,8010268],iv=[3099243,9187119,4153157,13222836,4472892,12024372,6965874,2783878,14276303,8007498,5529706,12886586],sv=[2371658,2829102,4997688,3820131,7038038],Ma=s=>{let t=new zt(s);return[t.r,t.g,t.b]},zf=ev.map(Ma),Uf=nv.map(Ma),Nf=iv.map(Ma),Ff=sv.map(Ma);function rv(){let s=[],t=[],e=[],n=new q,i=new q,r=(u,p,m,d)=>{u=u.index?u.toNonIndexed():u;let x=new ee().getNormalMatrix(p),g=u.attributes.position,f=u.attributes.normal;for(let v=0;v<g.count;v++)n.fromBufferAttribute(g,v).applyMatrix4(p),i.fromBufferAttribute(f,v).applyMatrix3(x).normalize(),s.push(n.x,n.y,n.z),t.push(i.x,i.y,i.z),e.push(m,d)},o=()=>new ie,a=(u,p,m,d,x,g,f,v,y=8,_=6)=>r(new Ws(1,y,_),o().makeScale(d,x,g).setPosition(u,p,m),f,v),l=(u,p,m,d,x,g,f=7)=>{let v=new q(...u),y=new q(...p),_=y.clone().sub(v),A=_.length();r(new Ln(d,m,A,f,1,!0),o().compose(v.add(y).multiplyScalar(.5),new Ne().setFromUnitVectors(new q(0,1,0),_.normalize()),new q(1,1,1)),x,g)},c=(u,p,m,d,x,g,f,v)=>r(new Tn(d,x,g),o().setPosition(u,p,m),f,v);a(0,.93,0,.165,.13,.12,2,0),l([0,.9,0],[0,1.4,0],.155,.17,1,0,10),a(0,1.4,0,.205,.095,.11,1,0),l([0,1.42,0],[0,1.56,0],.052,.048,0,0,6),a(0,1.65,-.005,.08,.108,.095,0,0,10,8),a(0,1.64,-.1,.014,.02,.016,0,0,4,3),a(0,1.69,.018,.088,.088,.096,3,0),a(0,1.585,.055,.085,.14,.055,3,5);for(let u of[-1,1]){let p=u<0?1:2,m=u<0?3:4;l([u*.09,.9,0],[u*.09,.46,0],.09,.064,2,p),l([u*.09,.47,0],[u*.09,.06,.01],.064,.048,2,p),a(u*.09,.045,-.04,.048,.045,.13,4,p,6,4),a(u*.21,1.41,0,.066,.066,.066,1,m,6,4),l([u*.215,1.41,0],[u*.24,1.14,.01],.057,.047,1,m,6),l([u*.24,1.15,.01],[u*.235,.9,-.05],.047,.035,1,m,6),a(u*.235,.86,-.06,.035,.05,.037,0,m,5,4)}c(.36,.42,.16,.22,.56,.36,5,6),c(.36,.86,.3,.16,.34,.02,4,6),c(0,1.2,.2,.28,.42,.17,5,7);let h=new xi;return h.setAttribute("position",new wt(s,3)),h.setAttribute("normal",new wt(t,3)),h.setAttribute("ia",new wt(e,2)),h}var kf="attribute vec2 ia; attribute vec4 im; attribute vec4 iw; attribute vec3 c1,c2,c3,c0; varying vec3 vPo; vec3 kyv(vec3 p,float y,float a){ p.y-=y; float c=cos(a),s=sin(a); p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c); p.y+=y; return p; } vec3 otoc(vec3 p){ float c=cos(im.w),s=sin(im.w); return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c); }",Of="vec3 q=position; { float a=sin(iw.x)*0.52*iw.y, k=ia.y; if(k==1.0) q=kyv(q,0.88,a); else if(k==2.0) q=kyv(q,0.88,-a); else if(k==3.0) q=kyv(q,1.41,-a*0.85); else if(k==4.0) q=kyv(q,1.41,mod(iw.z,4.0)>=2.0?-0.35:a*0.85); if(k==5.0&&mod(iw.z,2.0)<1.0) q=vec3(0.0,1.6,0.0); if(k==6.0&&mod(iw.z,4.0)<2.0) q=vec3(0.0,0.9,0.0); if(k==7.0&&iw.z<4.0) q=vec3(0.0,1.2,0.0); q.y+=abs(sin(iw.x))*0.025*iw.y; q*=iw.w; } vec3 transformed=otoc(q)+im.xyz;";function ov(){let s=new Te;s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+kf).replace("#include <beginnormal_vertex>","vec3 objectNormal=otoc(normal);").replace("#include <begin_vertex>",Of+" vPo=ia.x<0.5?c0:ia.x<1.5?c1:ia.x<2.5?c2:ia.x<3.5?c3:ia.x<4.5?vec3(0.02):c2*0.5+vec3(0.02,0.015,0.012);"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vPo;`).replace("#include <color_fragment>","diffuseColor.rgb=vPo;")};let t=new Sr({depthPacking:Ll});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
`+kf).replace("#include <begin_vertex>",Of+" vPo=vec3(0.0);")},[s,t]}function av(){let s=[],t=[],e=[],n=(r,o,a,l,c,h,u)=>{let p=new Tn(l,c,h).toNonIndexed(),m=new zt(u);for(let d=0;d<p.attributes.position.count;d++)s.push(p.attributes.position.getX(d)+r,p.attributes.position.getY(d)+o,p.attributes.position.getZ(d)+a),t.push(p.attributes.normal.getX(d),p.attributes.normal.getY(d),p.attributes.normal.getZ(d)),e.push(m.r,m.g,m.b)};n(.012,1.02,0,.024,2.02,.8,2760985),n(.02,1.96,0,.03,.05,.5,16771512),n(.39,.5,.43,.76,.96,.04,If),n(.39,1,.43,.76,.06,.045,ya),n(.39,1.92,.43,.76,.16,.04,ya);for(let r of[.06,.72])n(r,1.44,.43,.1,.84,.04,ya);n(.39,1.44,.43,.56,.82,.015,2503739);let i=new se;return i.setAttribute("position",new wt(s,3)),i.setAttribute("normal",new wt(t,3)),i.setAttribute("color",new wt(e,3)),i}var _a=class{constructor(t,e,n,i=180){Object.assign(this,{scene:t,world:e,net:n,max:i,L:[],st:new Map,vl:new Map,t:0,tS:0});let r=this.g=rv(),[o,a]=ov();this.A={},this.N=220;for(let[h,u]of[["im",4],["iw",4],["c0",3],["c1",3],["c2",3],["c3",3]]){let p=this.A[h]=new cn(new Float32Array(this.N*u),u);p.setUsage(ku),r.setAttribute(h,p)}r.instanceCount=0;let l=this.o=new Zt(r,o);l.customDepthMaterial=a,l.frustumCulled=!1,l.castShadow=!0,l.receiveShadow=!0,t.add(l);let c=this.dv=new vn(av(),new Te({vertexColors:!0}),160);c.count=0,c.frustumCulled=!1,c.castShadow=!0,t.add(c),this.gen=-1}reset(){this.L=[],this.st.clear(),this.vl.clear(),this.g.instanceCount=0,this.dv.count=0}zap(t){this.on=t,this.o.visible=this.dv.visible=t,t||this.reset()}os(t){if(t.os)return t.os;let e=0,n=t.rows.map((i,r)=>{let o=(i[0]+i[2])/2,a=(i[1]+i[3])/2,l=Math.hypot(i[2]-i[0],i[3]-i[1])||1;if(r){let c=t.rows[r-1];e+=Math.hypot(o-(c[0]+c[2])/2,a-(c[1]+c[3])/2)}return{x:o,z:a,y:i[4]+.38,W:l,ax:(i[2]-i[0])/l,az:(i[3]-i[1])/l,s:e}});return t.os={O:n,L:e,W:n.reduce((i,r)=>i+r.W,0)/n.length}}miesto(t,e,n,i={}){let{O:r}=this.os(t),o=1;for(;o<r.length-1&&r[o].s<e;)o++;let a=r[o-1],l=r[o],c=(e-a.s)/(l.s-a.s||1),h=u=>a[u]+(l[u]-a[u])*c;return i.x=h("x")+h("ax")*n,i.z=h("z")+h("az")*n,i.y=h("y"),i}naPerone(t,e,n,i=.6){let{O:r}=this.os(t),o=null,a=1e9;for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l],u=h.x-c.x,p=h.z-c.z,m=u*u+p*p||1,d=((e-c.x)*u+(n-c.z)*p)/m;if(d<-.05||d>1.05)continue;let x=c.x+u*d,g=c.z+p*d,f=Math.hypot(x-e,g-n);if(f<a){a=f;let v=c.W+(h.W-c.W)*d;f<v/2+i?o=[c.s+(h.s-c.s)*d,(e-x)*c.ax+(n-g)*c.az,v]:o=null}}return o}novy(t,e,n,i){let r=Math.random,o={p:t,u:e,o:n,stav:i,x:0,y:0,z:0,a:r()*6.28,v:0,f:r()*6,fl:(r()<.5?1:0)+(r()<.22?2:0)+(r()<.3?4:0),m:.93+r()*.13,r:tv*(.85+r()*.35),t:r()*9,k:0,c0:zf[r()*zf.length|0],c1:Nf[r()*Nf.length|0],c2:Ff[r()*Ff.length|0],c3:Uf[r()*Uf.length|0]};return this.L.push(o),this.miesto(t,e,n,o),o}cakaj(t){let{L:e,W:n}=this.os(t),i=Math.max(.15,n/2-.85),r=Math.random,o=(.45+r()*.55)*i*(r()<.5?-1:1),a=e*(.5+(r()+r()-1)*.42);return[Math.max(1.5,Math.min(e-1.5,a)),o]}stanice(t,e){let n=new Map;for(let o of this.world.platforms){let a=o.rows[o.rows.length>>1];o.rows.length<2||Math.hypot(a[0]-t.x,a[1]-t.z)>Lf||this.os(o).W<1.2||this.os(o).L<12||(n.has(o.st)||n.set(o.st,[]),n.get(o.st).push(o))}let i=new Set([...n.values()].flat());this.L=this.L.filter(o=>i.has(o.p));let r=e<4.5||e>23?.2:e<6||e>20.5?.5:e>6.4&&e<8.5||e>14&&e<17.5?1.25:.85;for(let[o,a]of n){let l=this.net.stations[o],c=Me(Math.round(l.lon/1e3),Math.round(l.lat/1e3)),h=Math.min(this.max*.55,Math.round((l.halt?6+c%9:10+a.length*6+c%14)*r)),u=!this.st.has(o),p=this.L.filter(m=>m.p.st===o&&(m.stav==="stoji"||m.stav==="prichod")).length;this.st.set(o,1);for(let m=p;m<(u?h:Math.min(h,p+2))&&this.L.length<this.max;m++){let d=a[Math.random()*a.length|0],[x,g]=this.cakaj(d);if(u)this.novy(d,x,g,"stoji");else{let f=this.os(d).L,v=this.novy(d,x<f/2?.3:f-.3,g*.6,"prichod");v.cu=x,v.co=g}}}for(let o of this.st.keys())n.has(o)||this.st.delete(o)}dvere(t){let e=[],n=new q;for(let i of t.voz)if(!i.t.m.nakl){i.G.updateMatrixWorld(!0);for(let r of[-1,1])for(let o of[-1,1]){n.set(r*(Df+.75),0,o*rh).applyMatrix4(i.G.matrixWorld);for(let a of this.world.platforms){let l=a.rows[a.rows.length>>1];if(Math.abs(l[0]-n.x)+Math.abs(l[1]-n.z)>this.os(a).L+60)continue;let c=this.naPerone(a,n.x,n.z,.9);if(!c||Math.abs(this.miesto(a,c[0],0).y-i.G.position.y)>1.2)continue;let h=Math.sign(c[1])||1,u=Math.max(0,c[2]/2-.45);e.push({w:i,s:r,e:o,p:a,u:c[0],o:Math.abs(c[1])>u?h*u:c[1],sg:h,rad:[],volne:0,von:0,tv:0,vsetci:0});break}}}return e}prah(t,e,n){let i=this._v||(this._v=new q),r=this.miesto(t.p,t.u,t.o,this._q||(this._q={}));i.set(t.s*.85,sh,t.e*rh).applyMatrix4(t.w.G.matrixWorld),n.x=r.x+(i.x-r.x)*e,n.z=r.z+(i.z-r.z)*e,n.y=r.y+(i.y-r.y)*Math.min(1,Math.max(0,e*1.5-.15))}vlaky(t,e,n){let i=new Set;for(let{id:r,v:o,V:a}of t){if(!a.voz.length||!a.osob&&a.osob!==void 0&&!a.voz.some(m=>!m.t.m.nakl))continue;let l=a.voz[a.voz.length>>1].G.position;if(Math.hypot(l.x-e.x,l.z-e.z)>Lf+200)continue;if(o===void 0){let m=a.lp;o=m&&n>0?Math.hypot(l.x-m[0],l.z-m[1])/n:9,a.lp=[l.x,l.z],a.lv=o=(a.lv??o)*.85+o*.15}i.add(r);let c=this.vl.get(r);if(!(Math.abs(o)<.12)){c&&this.odchod(r,c);continue}if(c||this.vl.set(r,c={t:this.t,V:a,D:null}),c.D||this.t-c.t<1.2||(c.D=this.dvere(a),!c.D.length))continue;{let m=x=>{let g=new Set(c.D.filter(f=>f.s===x).map(f=>f.p));return g.size?this.L.filter(f=>g.has(f.p)).length+[...g].reduce((f,v)=>Math.max(f,this.os(v).W),0):-1},d=m(1)>=m(-1)?1:-1;c.D=c.D.filter(x=>x.s===d)}let u=new Set(c.D.map(m=>m.p)),p=this.net.stations[c.D[0].p.st].halt;for(let m of c.D)m.von=Math.random()<(p?.3:.6)?1+(Math.random()*(p?2:3.6)|0):0;for(let m of this.L)if(u.has(m.p)&&(m.stav==="stoji"||m.stav==="prichod")&&Math.random()<.88){let d=null,x=1e9;for(let g of c.D)if(g.p===m.p){let f=Math.abs(g.u-m.u)+g.rad.length*5;f<x&&(x=f,d=g)}d&&x<160&&(m.stav="kdveram",m.d=d,m.c=Math.random()*2.5,d.rad.push(m))}}for(let[r,o]of this.vl)i.has(r)||this.odchod(r,o)}hotovo(t){let e=this.vl.get(t);return!!e&&!!e.D&&!e.D.some(n=>n.von||n.rad.some(i=>Math.abs(i.u-n.u)<40))&&!this.L.some(n=>n.d&&e.D.includes(n.d)&&(n.stav==="dnu"||n.stav==="vystup"))}zatvor(t){let e=this.vl.get(t);e&&(this.odchod(t,e),e.D=[],this.vl.set(t,e))}odchod(t,e){this.vl.delete(t);for(let n of e.D||[])for(let i of n.rad)(i.stav==="kdveram"||i.stav==="rad")&&(i.stav="prichod",i.d=null,[i.cu,i.co]=this.cakaj(i.p));for(let n of this.L)(n.stav==="dnu"||n.stav==="vystup")&&(e.D||[]).includes(n.d)&&(n.k>.35?n.rip=1:(n.stav="prichod",n.d=null,[n.cu,n.co]=this.cakaj(n.p)))}chod(t,e,n,i){let r=e-t.u,o=this.os(t.p).W,a=Math.max(.1,o/2-.75),l=Math.abs(r)>2.2&&o>2.2?(n||t.o||1)>0?a:-a:n,c=l-t.o,h=Math.hypot(r,c);if(Math.abs(r)<.12&&Math.abs(n-t.o)<.12)return t.v=0,!0;let u=Math.min(t.r*i,h),p=h>.001?1/h:0,m=r*p,d=c*p;Math.abs(r)>2.2&&(d=Math.max(-.5,Math.min(.5,c)),m=Math.sign(r)*Math.sqrt(1-d*d));let x=t.x,g=t.z;return t.u+=m*u,t.o+=d*u,this.miesto(t.p,t.u,t.o,t),u>1e-5&&this.natoc(t,Math.atan2(-(t.x-x),-(t.z-g)),i*7),t.v=t.r,!1}natoc(t,e,n){let i=e-t.a;for(;i>Math.PI;)i-=6.283185;for(;i<-Math.PI;)i+=6.283185;t.a+=i*Math.min(1,n)}update(t,e,n,i=12){if(this.on!==!1){n=Math.min(n,.1),this.t+=n,this.gen!==this.net.gen&&(this.gen=this.net.gen,this.reset()),(this.tS-=n)<=0&&(this.tS=4,this.stanice(t,i)),this.vlaky(e||[],t,n);for(let r of this.vl.values())for(let o of r.D||[])if(r.L||(o.tv+=n),o.von&&this.t>o.volne&&this.L.length<this.N-5){o.von--,o.volne=this.t+1.3+Math.random()*.8;let a=this.novy(o.p,o.u,o.o,"vystup");a.d=o,a.k=1,this.prah(o,1,a)}for(let r of this.L){let o=r.x,a=r.z;if(r.v=0,r.stav==="stoji"){if((r.t-=n)<0)if(r.t=4+Math.random()*14,Math.random()<.3){let l=this.os(r.p).L;r.stav="prichod",r.cu=Math.max(1.5,Math.min(l-1.5,r.u+(Math.random()-.5)*12)),r.co=r.o}else r.ca=r.a+(Math.random()-.5)*2.4;r.ca!==void 0&&this.natoc(r,r.ca,n*2)}else if(r.stav==="prichod")this.chod(r,r.cu,r.co,n)&&(r.stav="stoji",r.t=3+Math.random()*10);else if(r.stav==="kdveram"||r.stav==="rad")if(r.c>0)r.c-=n;else{let l=r.d,c=l.rad.indexOf(r),h=.55+c*.62,u=(c%2?1:-1)*(c?.55:l.von?.8:0),p=this.os(r.p).W/2-.3,m=l.o-l.sg*h;this.chod(r,l.u+u,Math.max(-p,Math.min(p,m)),n)&&(r.stav="rad",this.prah(l,1,this._w||(this._w={})),this.natoc(r,Math.atan2(-(this._w.x-r.x),-(this._w.z-r.z)),n*5),c===0&&!l.von&&this.t>l.volne&&(r.stav="dnu",r.k=0,l.rad.shift(),l.volne=this.t+1.5,r.sx=r.x,r.sz=r.z))}else if(r.stav==="dnu"||r.stav==="vystup"){let l=r.stav==="dnu"?1:-1;if(r.k+=l*n*.62,r.rip&&(r.k=2),this.prah(r.d,Math.max(0,Math.min(1,r.k)),r),l>0&&r.k<.3){let c=1-r.k/.3;r.x+=(r.sx-r.x)*c,r.z+=(r.sz-r.z)*c}if(Math.hypot(r.x-o,r.z-a)>1e-4&&this.natoc(r,Math.atan2(-(r.x-o),-(r.z-a)),n*9),r.v=1,r.k>=1&&l>0&&(r.koniec=1),r.k<=0&&l<0){let{L:c}=this.os(r.p),h=this.net.stations[r.p.st],u=this.miesto(r.p,0,0,{}),p=this.miesto(r.p,c,0,{});r.stav="prec",r.u=r.d.u,r.o=r.d.o,r.cu=Math.hypot(u.x-h.x,u.z-h.z)<Math.hypot(p.x-h.x,p.z-h.z)?.2:c-.2,r.co=(Math.random()-.5)*this.os(r.p).W*.5,r.d=null}}else r.stav==="prec"&&this.chod(r,r.cu,r.co,n)&&(r.koniec=1);r.w=(r.w||0)+((r.v>0?1:0)-(r.w||0))*Math.min(1,n*8),r.f+=n*r.v*4.9}this.L=this.L.filter(r=>!r.koniec),this.kresli(t)}}kresli(t){let e=Math.round(t.x/200)*200,n=Math.round(t.z/200)*200,{im:i,iw:r,c0:o,c1:a,c2:l,c3:c}=this.A,h=0;for(let d of this.L){if(h>=this.N)break;i.setXYZW(h,d.x-e,d.y,d.z-n,d.a),r.setXYZW(h,d.f,d.w||0,d.fl,d.m),o.setXYZ(h,...d.c0),a.setXYZ(h,...d.c1),l.setXYZ(h,...d.c2),c.setXYZ(h,...d.c3),h++}this.g.instanceCount=h;for(let d of Object.values(this.A))d.needsUpdate=!0;this.o.position.set(e,0,n),this.o.visible=h>0&&this.on!==!1;let u=this._m||(this._m=new ie),p=this._k||(this._k=new ie),m=0;for(let d of this.vl.values())for(let x of d.D||[]){if(m>=160)break;let g=Math.min(1,x.tv*2.2);p.makeRotationY(x.s>0?0:Math.PI).scale(new q(Math.max(.05,g),1,1)).setPosition(x.s*Df,sh-.06,x.e*rh),this.dv.setMatrixAt(m++,u.multiplyMatrices(x.w.G.matrixWorld,p))}this.dv.count=m,this.dv.instanceMatrix.needsUpdate=!0}};var je=window.MYTN_CONFIG||{},Ce=!!je.spravca,Bf=je.mapa||{},nn=document.getElementById("mytn-editor"),$n={get(s,t){try{let e=JSON.parse(localStorage.getItem("mytned_"+s));return e===null?t:e}catch{return t}},set(s,t){try{localStorage.setItem("mytned_"+s,JSON.stringify(t))}catch{}}},$e=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Hf=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Wi=(s,t=1)=>s.toFixed(t).replace(".",","),Or=(s,t,e,n)=>s+" "+(s===1?t:s>1&&s<5?e:n);async function Br(s,t){let e=await fetch(je.api+(s?"/"+s:""),t?{method:"POST",headers:{"Content-Type":"application/json","X-WP-Nonce":je.nonce},body:JSON.stringify(t)}:{headers:{"X-WP-Nonce":je.nonce},cache:"no-store"}),n=await e.json().catch(()=>({}));if(!e.ok){let i=new Error(e.status===403?"Prihl\xE1senie vypr\u0161alo. Obnov str\xE1nku a prihl\xE1s sa.":n.message||"Server neodpoved\xE1 ("+e.status+").");throw i.kod=e.status,i}return n}var ba=[["osm","Mapa OSM",null],["kolaje","Ko\u013Eaje a priecestia",["kolaj","priecestie","most","cmost","tunel","zarazadlo"]],["trakcia","Trak\u010Dn\xE9 vedenie",["stoziar"]],["navestidla","N\xE1vestidl\xE1 a zna\u010Dky",["navestidlo","znacka"]],["stanice","Stanice a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["domy","Domy a lampy",["dom","lampa"]],["cesty","Cesty",null],["stromy","Stromy a tr\xE1va",["strom","balik"]],["premavka","Aut\xE1 a prem\xE1vka",null],["ludia","Cestuj\xFAci na n\xE1stupi\u0161tiach",null],["upravy","Moje \xFApravy",null]].filter(s=>Ce||s[0]!=="upravy"),oh={km:"Kilometrovn\xEDk",v:"R\xFDchlostn\xEDk",w:"Predzves\u0165 r\xFDchlosti",k:"V\xFDstra\u017En\xFD kol\xEDk",z:"Tabu\u013Eka pred zast\xE1vkou",s:"Sklonovn\xEDk"},Sa={m:"Hlavn\xE9 n\xE1vestidlo",d:"Predzves\u0165",s:"Zria\u010Fovacie n\xE1vestidlo"},ah=["Smrek","Smrek vysok\xFD","Listnat\xFD strom","Listnat\xFD strom \u0161irok\xFD","Ker","Borovica","Breza","Smrek \u0161t\xEDhly","Topo\u013E","Dub alebo buk","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"],cv=[["Stanica a n\xE1stupi\u0161tia",["stanica","nastupiste","lavicka","lampast","tabula","pristresok","strecha","zastavka","stlp","kontajner","auto"]],["Tra\u0165",["stoziar","priecestie","most","cmost","tunel","zarazadlo"]],["N\xE1vestidl\xE1",Object.keys(Sa).map(s=>"navestidlo:"+s)],["Zna\u010Dky pri trati",Object.keys(oh).map(s=>"znacka:"+s)],["Obec a krajina",["dom","lampa","balik"]],["Stromy a kry",ah.map((s,t)=>"strom:"+t)]],lv=s=>s.d==="strom"?"strom:"+s.druh:s.d==="znacka"?"znacka:"+s.zt:s.d==="navestidlo"?"navestidlo:"+s.kind:s.d,hv=s=>{let[t,e]=s.split(":");return t==="strom"&&e!==void 0?ah[e]||Qn.strom:t==="znacka"&&e!==void 0?oh[e]||Qn.znacka:t==="navestidlo"&&e!==void 0?Sa[e]||Qn.navestidlo:Qn[t]},Vf=s=>s?new Date(s*1e3).toLocaleString("sk-SK",{day:"numeric",month:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit"}):"",Gf=s=>s<950?Math.round(s/10)*10+" m":Wi(s/1e3)+" km";nn.innerHTML='<div class="e-load"><b>Map editor</b><span>Na\u010D\xEDtavam mapu\u2026</span></div>';Promise.all([fetch(je.track+"index.json"+(je.trackVer||"")).then(s=>{if(!s.ok)throw new Error("ko\u013Eaje sa nena\u010D\xEDtali ("+s.status+")");return s.json()}),Ce?Br(""):{stv:{}}]).then(([s,t])=>uv(s,t)).catch(s=>{nn.innerHTML='<div class="e-load"><b>Map editor</b><span>Editor sa nepodarilo spusti\u0165: '+$e(s.message)+"</span></div>"});function uv(s,t){nn.innerHTML=`<canvas class="e-cv"></canvas>
  <header class="e-top"><b>${Ce?"Map editor":"Mapa krajiny"}</b><div class="e-hl"><input type="search" placeholder="Stanica alebo s\xFAradnice" aria-label="H\u013Eada\u0165 stanicu" autocomplete="off"><div class="e-na" hidden></div></div>
    <span class="e-stav" role="status"></span>${Ce?'<button data-a="spat" title="Krok sp\xE4\u0165 (Ctrl+Z)">Sp\xE4\u0165</button><button data-a="znova" title="Znova (Ctrl+Y)">Znova</button><button data-a="historia">Hist\xF3ria</button>':""}<button data-a="pomoc" title="F1">Pomoc</button>${Ce?'<button class="hl" data-a="zverejni">Zverejni\u0165</button>':`<a class="e-hra hl" href="${$e(je.hraUrl)}">Do hry</a>`}</header>
  <aside class="e-vr"><h2>Vrstvy</h2><ul></ul><label class="e-op">Krytie mapy OSM<input type="range" min="10" max="100" step="5"></label><h2>Poh\u013Ead</h2><div class="e-po"><button data-a="zhora" title="T">Zhora</button><button data-a="sever" title="N">Na sever</button></div><label class="e-op">Hodina <output></output><input type="range" min="0" max="23.5" step="0.5" data-h></label></aside>
  <aside class="e-ob" aria-label="Zoznam stan\xEDc a objektov"></aside><div class="e-dole"><span data-k="pol"></span><span>\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a>, Mapterhorn</span></div><div class="e-toast" role="status"></div><dialog class="e-dlg"></dialog>`;let e=z=>nn.querySelector(z),n=e(".e-cv"),i=e(".e-ob"),r=e(".e-dlg"),o=0,a=(z,H)=>{let G=e(".e-toast");G.textContent=z,G.className="e-toast on"+(H?" zle":""),clearTimeout(o),o=setTimeout(()=>{G.className="e-toast"},H?7e3:3500)},l;try{l=new No({canvas:n,antialias:!0,powerPreference:"high-performance"})}catch{nn.innerHTML='<div class="e-load"><b>Map editor</b><span>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku (WebGL).</span></div>';return}l.toneMapping=wl,l.toneMappingExposure=.92,l.shadowMap.enabled=!0,l.shadowMap.type=bl;let c=new Ni,h=new an(50,1,.5,6e4),u=new ki(s,je.track,je.trackVer),p=new jo(l,c),m=new ca(c,u),d=new ma(c,u,m,pf()),x=d.trees=new oa(l,c),g=new ra(c,u,m.blocked.bind(m),d),f=new xa(c,u,d),v=new va(c,u,m,d,{bell(){}}),y=new _a(c,m,u),_={front:{e:-1},rear:{e:-1},v:0,path:[],ext:[],veh:[]},A=m.up=d.up=Ce?new Pr(u):new Pr(u,Bf.stv,Bf.url);m.vrstvy=d.vrstvy=!0,d.full=!0,d.dens=1.25,d.range=1300,m.range=1500,x.nearR=160,g.set(6,2),p.shadow(4096,110),p.tiene=!0,p.den=172,lf("leto"),x.rok("leto"),g.rok();for(let z of x.types)z.leafM.layers.set(yn.stromy),z.trunkM.layers.set(yn.stromy);let M=Object.assign(Object.fromEntries(ba.map(([z])=>[z,{on:z!=="osm",zam:!1}])),$n.get("vrstvy",{})),w=$n.get("hodina",12),E=$n.get("osm",85),S=()=>{p.setHour(w),m.setNight(p.night),e(".e-vr output").textContent=Math.floor(w)+":"+(w%1?"30":"00")},b=new Map,C=(z,H,G)=>{let tt=z+"/"+H+"/"+G,it=b.get(tt);return it||(it=new Promise(pt=>{let rt=new Image;rt.crossOrigin="anonymous",rt.referrerPolicy="strict-origin-when-cross-origin",rt.onload=()=>pt(rt),rt.onerror=()=>{pt(null),b.delete(tt)},rt.src=`https://tile.openstreetmap.org/${tt}.png`}),b.set(tt,it),b.size>500&&b.delete(b.keys().next().value)),it},N=z=>(u.raw.lon+z/u.raw.kx+180)/360,I=z=>(1-Math.asinh(Math.tan((u.raw.lat-z/u.raw.ky)*Math.PI/180))/Math.PI)/2;d.osm=(z,H,G)=>{let it=G?256:512,pt=document.createElement("canvas");pt.width=pt.height=it;let rt=new qe(pt);if(rt.colorSpace=ye,rt.anisotropy=8,!M.osm.on)return rt.prazdna=!0,rt;let _t=pt.getContext("2d"),Dt=G?17:18,Xt=2**Dt,re=N(z*200)*Xt,Le=N(z*200+200)*Xt,ke=I(H*200)*Xt,Ge=I(H*200+200)*Xt;for(let Ke=Math.floor(re);Ke<=Math.floor(Le);Ke++)for(let ni=Math.floor(ke);ni<=Math.floor(Ge);ni++)C(Dt,Ke,ni).then(lh=>{if(!lh)return;let hh=it/(Le-re),uh=it/(Ge-ke);_t.drawImage(lh,(Ke-re)*hh,(ni-ke)*uh,hh+.5,uh+.5),rt.needsUpdate=!0});return rt};let R=()=>{d.reset(),x.last=null},F=()=>{h.layers.enableAll(),y.on!==M.ludia.on&&y.zap(M.ludia.on),M.premavka.on||v.reset();for(let[z]of ba)yn[z]&&!M[z].on&&h.layers.disable(yn[z]);d.osmKrytie(M.osm.on?E/100:0)},P=()=>{e(".e-vr ul").innerHTML=ba.map(([z,H,G])=>`<li><label><input type="checkbox" data-v="${z}" ${M[z].on?"checked":""}>${H}</label>${G?`<button data-z="${z}" aria-pressed="${M[z].zam}" title="Zamknut\xE1 vrstva sa ned\xE1 vybra\u0165">${M[z].zam?"Zamknut\xE9":"Zamkn\xFA\u0165"}</button>`:""}</li>`).join(""),e(".e-op").hidden=!M.osm.on};e(".e-vr").addEventListener("change",z=>{let H=z.target.dataset.v;H&&(M[H].on=z.target.checked,$n.set("vrstvy",M),d.bezCiest=!M.cesty.on,(H==="osm"||H==="cesty")&&R(),F(),P(),Vt&&!L(Vt.d)&&yt(null))}),e(".e-vr").addEventListener("input",z=>{z.target.type==="range"&&("h"in z.target.dataset?(w=+z.target.value,$n.set("hodina",w),S()):(E=+z.target.value,$n.set("osm",E),F()))}),e(".e-vr ul").addEventListener("click",z=>{let H=z.target.closest("[data-z]");if(!H)return;let G=M[H.dataset.z];G.zam=!G.zam,$n.set("vrstvy",M),P(),Vt&&!L(Vt.d)&&yt(null)});let L=z=>{let H=ba.find(G=>G[2]&&G[2].includes(z));return!!H&&M[H[0]].on&&!M[H[0]].zam},T=new q,k={d:260,yaw:.5,pitch:.75},W=!1,X=0,K=(z,H)=>{let G=d.at(z,H);return G?G[0]:u.yNear(z,H,400)??T.y};function Q(){let z=K(T.x,T.z);T.y+=(z-T.y)*.2;let H=Math.cos(k.pitch),G=h.position;G.set(T.x+Math.sin(k.yaw)*H*k.d,T.y+Math.sin(k.pitch)*k.d,T.z+Math.cos(k.yaw)*H*k.d);let tt=K(G.x,G.z)+1.6;G.y<tt&&(G.y=tt),h.near=Math.max(.3,k.d/400),h.updateProjectionMatrix(),h.lookAt(T),h.updateMatrixWorld()}let B=(z,H)=>d.add(m.add(z,H));async function V(z,H,G){let tt=++X,it=null,pt=1e9;for(let rt of u.stations){let _t=Math.hypot((rt.lon/1e7-z)*73,(rt.lat/1e7-H)*111);_t<pt&&(pt=_t,it=rt)}if(yt(null),G&&(k.d=G),!u.raw||Math.hypot(u.X(z*1e7),u.Z(H*1e7))>3e4){W=!1,nn.classList.add("cakaj"),u.setOrigin(it),m.reset(),g.clear(),f.reset(),v.reset(),y.reset();let rt=!0,_t=u.X(z*1e7),Dt=u.Z(H*1e7),Xt=(re,Le)=>{rt&&(rt=!1,d.origin(u.raw)),B(re,Le)};if(await Promise.race([xt(_t,Dt,4500),new Promise(re=>setTimeout(re,3e3))]),await Promise.all([u.load(_t,Dt,4500,Xt),Promise.race([f.near(je.okolia||{},_t,Dt,9e3),new Promise(re=>setTimeout(re,3e3))])]),tt!==X)return;if(nn.classList.remove("cakaj"),rt){a("Ko\u013Eaje v okol\xED sa nena\u010D\xEDtali, sk\xFAs to znova.",!0);return}j.x=_t,j.z=Dt,W=!0,Re.clear(),O()}T.set(u.X(z*1e7),0,u.Z(H*1e7)),T.y=K(T.x,T.z),x.last=null}let j={x:1e9,z:0},nt=new Wo,lt=new ne,mt=(z,H,G,tt=14)=>Array.from({length:tt},(it,pt)=>[z+Math.cos(pt/tt*6.2832)*G,H+Math.sin(pt/tt*6.2832)*G]);function ut(z,H){let G=z.origin.x,tt=z.origin.z,it=Math.hypot(z.direction.x,z.direction.z)||1e-6,pt=z.direction.x/it,rt=z.direction.z/it;return Pt((Dt,Xt,re)=>{let Le=(Dt-G)*pt+(Xt-tt)*rt;return Le>-re&&Le<H*it+re&&Math.abs((Dt-G)*rt-(Xt-tt)*pt)<re},L)}function Pt(z,H){let G=[];for(let tt of m.loaded.values())for(let it of tt.userData.ed||[])H(it.d)&&z(it.x,it.z,it.r+.6)&&G.push(it);if(H("nastupiste"))for(let tt of m.platforms)for(let it=1;it<tt.rows.length;it++){let pt=tt.rows[it-1],rt=tt.rows[it],_t=(pt[0]+pt[2]+rt[0]+rt[2])/4,Dt=(pt[1]+pt[3]+rt[1]+rt[3])/4,Xt=Math.hypot(pt[0]-_t,pt[1]-Dt)+1;z(_t,Dt,Xt)&&G.push({d:"nastupiste",x:_t,z:Dt,y:pt[4]-.6,r:Xt,h:1.1,pts:[[pt[0],pt[1]],[rt[0],rt[1]],[rt[2],rt[3]],[pt[2],pt[3]]],st:tt.st,pl:tt})}if(H("priecestie"))for(let tt of m.crossings)z(tt.x,tt.z,5)&&G.push({d:"priecestie",x:tt.x,z:tt.z,y:tt.y-.6,r:4,h:.9});for(let tt of f.d.values())for(let it of tt.G?tt.ed||[]:[])H(it.d)&&z(it.x,it.z,it.r)&&G.push(it);for(let tt of d.ch.values()){let it=(tt.cx+.5)*200,pt=(tt.cz+.5)*200;if(z(it,pt,150)){if(H("dom"))for(let rt of tt.hs){let _t=Math.hypot(rt.x1-rt.x0,rt.z1-rt.z0)/2;if(!(rt.ax===void 0||!z((rt.x0+rt.x1)/2,(rt.z0+rt.z1)/2,_t))){if(!rt.ed){let Dt=d.y(rt.ax,rt.az),Xt=[];for(let re=0;re<rt.n;re++)Xt.push([rt.g[2*re],rt.g[2*re+1]]);rt.ed={d:"dom",x:rt.ax,z:rt.az,y:Dt-.5,r:_t,h:Math.max(3,rt.top-Dt+.5),pts:Xt}}G.push(rt.ed)}}if(H("lampa"))for(let rt of tt.lp||[])z(rt[0],rt[2],.8)&&G.push({d:"lampa",x:rt[0],z:rt[2],y:rt[1],r:.5,h:6.4});if(H("cmost"))for(let rt of tt.mo||[]){let _t=rt.B.length>>1,Dt=rt.B[_t],Xt=Math.min(40,rt.L/2);z(Dt[0],Dt[1],Xt)&&G.push({d:"cmost",x:Dt[0],z:Dt[1],y:rt.Y[rt.na+_t]-1.5,r:Math.max(4,Math.min(Xt,12)),h:2.8,dl:rt.L})}if(H("balik"))for(let rt of tt.bal||[])z(rt[0],rt[2],1)&&G.push({d:"balik",x:rt[0],z:rt[2],y:rt[1]-.1,r:.9,h:1.6});if(H("strom"))for(let rt of tt.trees||[]){let _t=x.types[rt[3]],Dt=Math.max(.5,_t.W*rt[4]*.32);z(rt[0],rt[2],Dt)&&G.push({d:"strom",x:rt[0],z:rt[2],y:rt[1],r:Dt,h:_t.H*rt[4],druh:rt[3]})}}}return G}function Ct(z,H,G){let tt=new Set;return Pt((it,pt)=>Math.hypot(it-z,pt-H)<G,it=>it!=="kolaj").filter(it=>!it.pl||!tt.has(it.pl)&&tt.add(it.pl)).map(it=>({q:it,m:Math.hypot(it.x-z,it.z-H)})).sort((it,pt)=>it.m-pt.m)}function $t(z){let H=.5,G=new q,tt=0;for(let it=0;it<900&&H<6e3;it++){z.at(H,G);let pt=d.at(G.x,G.z),rt=G.y-(pt?pt[0]:T.y);if(rt<=0){let _t=tt,Dt=H;for(let Xt=0;Xt<12;Xt++){let re=(_t+Dt)/2;z.at(re,G),G.y-(d.at(G.x,G.z)?.[0]??T.y)>0?_t=re:Dt=re}return z.at(Dt,G),G.t=Dt,G}tt=H,H+=Math.max(.4,rt*.45)}return null}function Y(z){let H=n.getBoundingClientRect();return lt.set((z.clientX-H.left)/H.width*2-1,1-(z.clientY-H.top)/H.height*2),nt.setFromCamera(lt,h),nt.ray}function le(z){let H=Y(z),G=$t(H),tt=G?G.t+1.5:1500,it=new q,pt=null,rt=tt;for(let _t of ut(H,tt)){let Dt=(_t.x-H.origin.x)*H.direction.x+(_t.z-H.origin.z)*H.direction.z,Xt=H.direction.x**2+H.direction.z**2,re=0,Le=rt;if(Xt>1e-5){let Ke=_t.r/Math.sqrt(Xt)+.5;re=Math.max(0,Dt/Xt-Ke),Le=Math.min(rt,Dt/Xt+Ke)}let ke=(_t.y-H.origin.y)/H.direction.y,Ge=(_t.y+_t.h-H.origin.y)/H.direction.y;Number.isFinite(ke)&&Number.isFinite(Ge)&&(re=Math.max(re,Math.min(ke,Ge)),Le=Math.min(Le,Math.max(ke,Ge)));for(let Ke=re;Ke<=Le;Ke+=.2)if(H.at(Ke,it),_t.pts?tr(_t.pts,it.x,it.z):Math.hypot(it.x-_t.x,it.z-_t.z)<_t.r){pt=_t,rt=Ke;break}}if(!pt&&G&&L("kolaj")){let _t=null,Dt=1.7;for(let Xt of u.around(G.x,G.z,4)){let re=ki.segDist(Xt,G.x,G.z);re<Dt&&(Dt=re,_t=Xt)}if(_t){let Xt=u.edges[_t[0]],re=Math.hypot(_t[4]-_t[2],_t[5]-_t[3])||1,Le=((G.x-_t[2])*(_t[4]-_t[2])+(G.z-_t[3])*(_t[5]-_t[3]))/re,ke=Xt.s[_t[1]-1]+Math.max(0,Math.min(re,Le)),Ge=u.at(_t[0],ke);pt={d:"kolaj",x:Ge.x,z:Ge.z,y:u.y(_t[0],ke)-.4,r:1.6,h:.5,e:_t[0],s:ke}}}return pt}let Ot=(z,H)=>{let G=new Fi(new se,new gi({color:z,depthTest:!1,transparent:!0,fog:!1}));return G.renderOrder=H,G.frustumCulled=!1,c.add(G),G},Gt=Ot(16752704,20),kt=Ot(16777215,19),fe=Ot(16734792,18);fe.layers.set(yn.upravy),fe.visible=Ce;function Ht(z,H){let G=[];if(H){let it=H.pts||mt(H.x,H.z,H.r),pt=H.h;it.forEach((rt,_t)=>{let Dt=it[(_t+1)%it.length];G.push(rt[0],H.y,rt[1],Dt[0],H.y,Dt[1],rt[0],H.y+pt,rt[1],Dt[0],H.y+pt,Dt[1]),(H.pts||_t%4===0)&&G.push(rt[0],H.y,rt[1],rt[0],H.y+pt,rt[1])})}let tt=z.geometry;z.geometry=new se().setAttribute("position",new wt(G,3)),tt.dispose(),z.visible=!!H}function O(){let z=[];for(let G of A.U.values()){let tt=u.X(G.p[0]),it=u.Z(G.p[1]);if(Math.hypot(tt-T.x,it-T.z)>2500)continue;let pt=K(tt,it)+.3,rt=G.d==="strom"?Math.max(1,G.r):1.2;if(G.d==="strom"){let _t=mt(tt,it,rt,24);_t.forEach((Dt,Xt)=>{let re=_t[(Xt+1)%24];z.push(Dt[0],K(...Dt)+.3,Dt[1],re[0],K(...re)+.3,re[1])})}z.push(tt-rt*.7,pt,it-rt*.7,tt+rt*.7,pt,it+rt*.7,tt-rt*.7,pt,it+rt*.7,tt+rt*.7,pt,it-rt*.7,tt,pt,it,tt,pt+3.5,it)}let H=fe.geometry;fe.geometry=new se().setAttribute("position",new wt(z,3)),H.dispose()}let D={},et=new Set,ht=new Set,dt=[],ct=0,Nt=!1,Mt=0,Tt="",he=z=>{let H=[];for(let G in D)delete D[G];ht.clear();for(let G in z.stv)D[G]=z.stv[G].rev,z.stv[G].z||ht.add(G),H.push(...z.stv[G].u);A.nastav(H)},xt=(z,H,G)=>Ce?null:A.load(z,H,1e9,tt=>{Re.clear(),Ol(m,d,tt)});function Rt(){if(!Ce){e(".e-stav").textContent="Len na prezeranie";return}let z=e(".e-stav"),H=A.U.size;z.className="e-stav"+(Tt?" zle":""),z.textContent=Tt||(et.size||Nt?"Uklad\xE1m koncept\u2026":ht.size?"Koncept ulo\u017Een\xFD, hr\xE1\u010Di ho e\u0161te nevidia":H?"V\u0161etko zverejnen\xE9":"Zatia\u013E bez \xFAprav"),e("[data-a=spat]").disabled=!ct,e("[data-a=znova]").disabled=ct>=dt.length,e("[data-a=zverejni]").disabled=!ht.size||!!et.size||Nt}function Wt(z,H){for(let G of H)A.odober(G.k);for(let G of z)A.pridaj(G);for(let G of[...z,...H]){let tt=kl(G.p);et.add(tt),ht.add(tt)}Ol(m,d,[...z,...H]),O(),clearTimeout(Mt),Mt=setTimeout(jt,900),Rt(),Vt||$(!0)}function qt(z,H=[]){dt=dt.slice(0,ct),dt.push([z,H]),ct++,dt.length>300&&(dt.shift(),ct--),Wt(z,H)}let It=()=>{if(!Ce||!ct)return;let[z,H]=dt[--ct];yt(null),Wt(H,z)},ae=()=>{if(ct>=dt.length)return;let[z,H]=dt[ct++];yt(null),Wt(z,H)};async function jt(){if(!(!Ce||Nt)){Nt=!0,clearTimeout(Mt);try{for(;et.size;){let z=et.values().next().value;et.delete(z),Rt();try{let H=await Br("uloz",{s:z,rev:D[z]||0,u:[...A.U.values()].filter(G=>kl(G.p)===z)});D[z]=H.rev,Tt=""}catch(H){throw et.add(z),H}}}catch(z){Tt="Neulo\u017Een\xE9: "+z.message,z.kod!==409&&z.kod!==403&&(Mt=setTimeout(jt,6e3))}Nt=!1,Rt()}}addEventListener("beforeunload",z=>{(et.size||Nt)&&(z.preventDefault(),z.returnValue="")});let Vt=null,Z=$n.get("tab","stanice"),gt=-1,at=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),ft=z=>z.d==="stanica"?"Stani\u010Dn\xE1 budova "+u.stations[z.st].name:z.d==="strom"?ah[z.druh]||Qn.strom:z.d==="nastupiste"?"N\xE1stupi\u0161te "+u.stations[z.st].name:z.d==="znacka"?oh[z.zt]||Qn.znacka:z.d==="navestidlo"?(z.ref&&!/^\d+$/.test(z.ref)?Sa[z.kind]+" "+z.ref:Sa[z.kind])||Qn.navestidlo:Qn[z.d];function At(z){let H=[];if(z.d==="kolaj"){let it=u.edges[z.e];H.push(["R\xFDchlos\u0165",u.limit(z.e,z.s)+" km/h"],["Tra\u0165",it.main?"hlavn\xE1 ko\u013Eaj":"stani\u010Dn\xE1 alebo ved\u013Eaj\u0161ia"],["Elektrifikovan\xE1",it.el?"\xE1no":"nie"])}z.d==="znacka"&&z.v!==void 0&&z.v!==null&&H.push(["Hodnota",z.zt==="km"?Wi(z.v/1e3,1)+" km":z.zt==="s"?z.v+" \u2030":z.zt==="v"||z.zt==="w"?z.v*(z.v<20?10:1)+" km/h":z.v]),z.dl&&H.push(["D\u013A\u017Eka",Math.round(z.dl)+" m"]),["dom","stanica","strom"].includes(z.d)&&H.push(["V\xFD\u0161ka",Wi(z.h)+" m"]);let G=A.gps(z.x,z.z);H.push(["Poloha",Wi(G[1]/1e7,5)+" ; "+Wi(G[0]/1e7,5)],["P\xF4vod","vytvorila hra pod\u013Ea mapy"]);let tt=rr(z.x,z.z);return tt>=0&&H.push(["Patr\xED k stanici",u.stations[tt].name]),H}function yt(z){let H=Vt;if(Vt=z,Ht(Gt,z),!z){H&&$(!0);return}sn="",nn.classList.remove("zbal");let G=Ce&&Fl.includes(z.d);i.innerHTML=`<button class="e-sp" data-b="spat">Sp\xE4\u0165 na zoznam</button><h2>${$e(ft(z))}</h2><dl>${At(z).map(([tt,it])=>`<div><dt>${tt}</dt><dd>${$e(it)}</dd></div>`).join("")}</dl>${G&&z.d==="strom"?'<label class="e-op">Vy\u010Disti\u0165 okolie <output>len tento strom</output><input type="range" min="0" max="60" step="1" value="0" data-r></label>':""}<div class="e-tl">${G?'<button class="hl" data-b="skry">Skry\u0165</button>':""}<button data-b="kam">Uk\xE1za\u0165 zbl\xEDzka</button></div>${G||!Ce?"":"<p>Tento objekt m\xE1 v hre funkciu. Upravova\u0165 sa bude da\u0165 v \u010Fal\u0161\xEDch etap\xE1ch editora.</p>"}`}function Kt(){if(!Ce||!Vt||!Fl.includes(Vt.d))return;let z=i.querySelector("[data-r]"),H={k:at(),t:"skry",d:Vt.d,p:A.gps(Vt.x,Vt.z),c:Math.floor(Date.now()/1e3)};{let tt=rr(Vt.x,Vt.z);tt>=0&&(H.st=u.stations[tt].name)}Vt.d==="strom"&&(H.r=z&&+z.value?+z.value:1.2);let G=ft(Vt);yt(null),qt([H]),a(G+(H.r>2?" a stromy okolo s\xFA skryt\xE9.":" je skryt\xE9.")+" Ctrl+Z to vr\xE1ti.")}let Se=z=>z.halt?180:350,Re=new Map,de=new Set,sn="",rn=25,ti=!1,ir=new Map,fn=45;function Si(z){let H=u.stations[z],G=m.platforms.filter(Dt=>Dt.st===z),tt=m.buildings.filter(Dt=>Dt.st===z),it=u.gen+":"+G.length+":"+tt.length,pt=ir.get(z);if(pt&&pt.k===it)return pt;let rt=[];for(let Dt of G)Dt.rows.forEach((Xt,re)=>{let Le=(Xt[0]+Xt[2])/2,ke=(Xt[1]+Xt[3])/2;if(re){let Ge=rt[rt.length-1],Ke=Math.floor(Math.hypot(Le-Ge[0],ke-Ge[1])/15);for(let ni=1;ni<=Ke;ni++)rt.push([Ge[0]+(Le-Ge[0])*ni/(Ke+1),Ge[1]+(ke-Ge[1])*ni/(Ke+1)])}rt.push([Le,ke])});for(let Dt of tt)rt.push(Dt.c,...Dt.pts);rt.length||rt.push([H.x,H.z]);let _t={k:it,pts:rt,R:Math.max(...rt.map(Dt=>Math.hypot(Dt[0]-H.x,Dt[1]-H.z)))+fn};return ir.set(z,_t),_t}let sr=(z,H,G)=>{let tt=1e9;for(let it of Si(z).pts)tt=Math.min(tt,Math.hypot(it[0]-H,it[1]-G));return tt};function rr(z,H){let G=-1,tt=fn;return u.stations.forEach((it,pt)=>{if(Math.abs(it.x-z)>1200||Math.abs(it.z-H)>1200)return;let rt=sr(pt,z,H);rt<tt&&(tt=rt,G=pt)}),G}function hs(z){let H=-1,G=1e9;return z.st&&u.stations.forEach((tt,it)=>{if(tt.name!==z.st)return;let pt=Math.hypot(tt.lon-z.p[0],tt.lat-z.p[1]);pt<G&&(G=pt,H=it)}),H}function or(){let z=new Map;for(let H of A.U.values()){let G=Re.get(H.k);if(G===void 0&&Re.set(H.k,G=hs(H)),G<0)continue;let tt=z.get(G)||{n:0,c:0,U:[]};tt.n++,tt.c=Math.max(tt.c,H.c||0),tt.U.push(H),z.set(G,tt)}return z}let Xi=z=>z?`<small class="zm">${Or(z.n,"zmenen\xFD objekt","zmenen\xE9 objekty","zmenen\xFDch objektov")}${z.c?", "+Vf(z.c):""}</small>`:"<small>bez zmien</small>",Hr=z=>"Skryt\xE9: "+Qn[z.d]+(z.r>2?" do "+Math.round(z.r)+" m":""),ar=({u:z,m:H})=>`<li><button data-ist="${z.k}">${$e(Hr(z))}<small>${z.c?Vf(z.c)+", ":""}${Gf(H)} odtia\u013Eto</small></button>${Ce?`<button data-obn="${z.k}">Obnovi\u0165</button>`:""}</li>`,Vr=z=>({u:z,m:Math.hypot(u.X(z.p[0])-T.x,u.Z(z.p[1])-T.z)}),us=[];function Gr(z,H){let G=new Map;for(let tt of z){let it=lv(tt.q);G.has(it)||G.set(it,[]),G.get(it).push(tt)}return cv.map(([tt,it])=>{let pt=it.filter(rt=>H||G.has(rt));return pt.length?`<h3>${tt}</h3><ul class="e-dr">${pt.map(rt=>{let _t=G.get(rt)||[],Dt=de.has(rt)&&_t.length;return`<li><button data-dr="${rt}" aria-expanded="${!!Dt}" ${_t.length?"":"disabled"}><span>${$e(hv(rt))}</span><b>${_t.length}</b></button>${Dt?`<ul>${_t.slice(0,40).map(Xt=>(us.push(Xt.q),`<li><button data-q="${us.length-1}">${$e(ft(Xt.q))}<small>${Math.round(Xt.m)} m</small></button></li>`)).join("")}${_t.length>40?`<li><p>a \u010Fal\u0161\xEDch ${_t.length-40}, klikni na ne v krajine</p></li>`:""}</ul>`:""}</li>`}).join("")}</ul>`:""}).join("")}function U(){us=[];let z=or();if(Z==="stanice"&&gt>=0){let G=u.stations[gt],tt=z.get(gt),it=Ct(G.x,G.z,Si(gt).R).filter(({q:pt})=>pt.st===gt||sr(gt,pt.x,pt.z)<fn);return`<button class="e-sp" data-st="-1">Sp\xE4\u0165 na stanice</button><h2>${$e(G.name)}</h2><p>${G.halt?"Zast\xE1vka":"Stanica"}, ${Or(it.length,"objekt","objekty","objektov")}. Patr\xED k nej budova, n\xE1stupi\u0161tia a v\u0161etko do ${fn} m od nich.</p>${Xi(tt)}${tt?`<h3>Zmenen\xE9 v editore</h3><ul class="e-uz">${tt.U.sort((pt,rt)=>(rt.c||0)-(pt.c||0)).slice(0,60).map(pt=>ar(Vr(pt))).join("")}</ul>${Ce&&tt.n>1?'<button class="e-siroke" data-b="obnovst">Obnovi\u0165 cel\xFA stanicu</button>':""}`:""}${Gr(it,!1)}`}if(Z==="stanice"){let G=$n.get("lenzm",!1),tt=u.stations.map((it,pt)=>({s:it,i:pt,m:Math.hypot(it.x-T.x,it.z-T.z),z:z.get(pt)})).filter(it=>!G||it.z).sort((it,pt)=>it.m-pt.m);return`<label class="e-fi"><input type="checkbox" data-len ${G?"checked":""}>Len zmenen\xE9</label>${tt.length?`<ul class="e-st">${tt.slice(0,rn).map(({s:it,i:pt,m:rt,z:_t})=>`<li><button data-st="${pt}" ${rt<Se(it)?'aria-current="true"':""}><span>${$e(it.name)}</span><i>${Gf(rt)}</i>${Xi(_t)}</button></li>`).join("")}</ul>${tt.length>rn?`<button class="e-siroke" data-b="viac">\u010Eal\u0161ie stanice (${tt.length-rn})</button>`:""}`:"<p>Zatia\u013E nie je zmenen\xE1 \u017Eiadna stanica.</p>"}`}if(Z==="objekty")return`<p>V\u0161etko, z \u010Doho hra sklad\xE1 krajinu. \u010C\xEDslo je po\u010Det do 500 m od stredu poh\u013Eadu.</p>${Gr(Ct(T.x,T.z,500),!0)}<p>Ter\xE9n, lesy, polia, voda a cesty sa kreslia ako plochy pod\u013Ea mapy.</p>`;let H=[...A.U.values()].map(Vr).sort((G,tt)=>G.m-tt.m);return H.length?`<p>${Or(H.length,"\xFAprava","\xFApravy","\xFAprav")}, najbli\u017E\u0161ie hore.</p><ul class="e-uz">${H.slice(0,200).map(ar).join("")}</ul>`:"<p>Zatia\u013E si ni\u010D neupravil. Klikni v krajine na dom, strom, sto\u017Eiar alebo lavi\u010Dku.</p>"}function $(z){if(!u.raw||Vt||ti)return;!Ce&&Z==="upravy"&&(Z="stanice");let H=`<div class="e-ta" role="tablist">${[["stanice","Stanice"],["objekty","Objekty"],["upravy","\xDApravy"]].filter(([tt])=>Ce||tt!=="upravy").map(([tt,it])=>`<button role="tab" data-tab="${tt}" aria-selected="${tt===Z}">${it}</button>`).join("")}<button data-b="zbal" title="Zbali\u0165 alebo rozbali\u0165 zoznam" aria-label="Zbali\u0165 alebo rozbali\u0165 zoznam">${nn.classList.contains("zbal")?"+":"\u2212"}</button></div>${U()}`;if(vt(),H===sn)return;let G=i.scrollTop;sn=H,i.innerHTML=H,i.scrollTop=z==="hore"?0:G}let ot=()=>{Ce&&(Z="upravy",nn.classList.remove("zbal"),Vt&&yt(null),$("hore"))},st=Ot(16761418,17),J="";function vt(){let z=Z==="stanice"&&gt>=0&&u.stations[gt],H=[],G=z?gt+":"+Si(gt).k+":"+(d.miss>0):"";if(G===J)return;if(J=G,z){let it=Si(gt).pts,pt=(rt,_t)=>it.some((Dt,Xt)=>Xt!==_t&&Math.hypot(Dt[0]-rt[0],Dt[1]-rt[1])<fn-.01);it.forEach((rt,_t)=>{let Dt=mt(rt[0],rt[1],fn,120).map(Xt=>[Xt,pt(Xt,_t)]);Dt.forEach(([Xt,re],Le)=>{let[ke,Ge]=Dt[(Le+1)%120];(!re||!Ge)&&H.push(Xt[0],K(...Xt)+.8,Xt[1],ke[0],K(...ke)+.8,ke[1])})})}let tt=st.geometry;st.geometry=new se().setAttribute("position",new wt(H,3)),tt.dispose(),st.visible=!!z}i.addEventListener("pointerdown",()=>{ti=!0}),addEventListener("pointerup",()=>{setTimeout(()=>{ti=!1},60)}),addEventListener("pointercancel",()=>{ti=!1}),i.addEventListener("change",z=>{"len"in z.target.dataset&&($n.set("lenzm",z.target.checked),ti=!1,$("hore"))}),i.addEventListener("input",z=>{if(!("r"in z.target.dataset))return;let H=+z.target.value;i.querySelector("output").textContent=H?"do "+H+" m":"len tento strom",Ht(Gt,H?{...Vt,r:H,h:.6,y:Vt.y+.2}:Vt)}),i.addEventListener("click",z=>{let H=z.target.closest("button");if(!H)return;ti=!1;let G=H.dataset;if(G.b==="skry")Kt();else if(G.b==="kam")St();else if(G.b==="spat")yt(null);else if(G.b==="zbal")nn.classList.toggle("zbal"),$();else if(G.b==="viac")rn+=50,$();else if(G.b==="obnovst"){let tt=or().get(gt);tt&&(qt([],tt.U),a("Stanica je ako z mapy. Ctrl+Z to vr\xE1ti."))}else if(G.tab)Z=G.tab,gt=-1,rn=25,$n.set("tab",Z),nn.classList.remove("zbal"),$("hore");else if(G.st){gt=+G.st,de.clear();let tt=u.stations[gt];tt&&V(tt.lon/1e7,tt.lat/1e7,tt.halt?200:300).then(()=>$("hore")),$("hore")}else if(G.dr)de.delete(G.dr)||de.add(G.dr),$();else if(G.q){let tt=us[+G.q];tt&&(yt(tt),St())}else if(G.obn){let tt=A.U.get(G.obn);tt&&qt([],[tt])}else if(G.ist){let tt=A.U.get(G.ist);tt&&V(tt.p[0]/1e7,tt.p[1]/1e7,Math.max(60,(tt.r||1)*4)).then(()=>{O(),$()})}});let St=()=>{Vt&&(T.x=Vt.x,T.z=Vt.z,k.d=Math.max(18,Vt.r*3.4,Vt.h*2.6),k.pitch=Math.min(k.pitch,.6))},Lt=new Map,Ut=0,Yt=0,Qt=0,Ft=0,ce=new q,me=new Hn(new q(0,1,0)),ge=new q;n.addEventListener("contextmenu",z=>z.preventDefault()),n.addEventListener("pointerdown",z=>{if(document.activeElement?.blur?.(),n.setPointerCapture(z.pointerId),Lt.set(z.pointerId,[z.clientX,z.clientY]),Lt.size===1){Yt=0,Qt=z.button;let H=$t(Y(z));ce.copy(H||T)}Ut=0,Ht(kt,null)}),n.addEventListener("pointermove",z=>{let H=Lt.get(z.pointerId);if(!H){if(z.pointerType==="mouse"&&performance.now()-Ft>70){Ft=performance.now();let it=W?le(z):null;Ht(kt,it&&it!==Vt?it:null),n.style.cursor=it?"pointer":"grab"}return}let G=z.clientX-H[0],tt=z.clientY-H[1];if(Lt.set(z.pointerId,[z.clientX,z.clientY]),Yt+=Math.abs(G)+Math.abs(tt),Lt.size===2){let[it,pt]=[...Lt.values()],rt=Math.hypot(it[0]-pt[0],it[1]-pt[1]);Ut&&(k.d=Math.max(6,Math.min(4e3,k.d*Ut/rt))),Ut=rt;return}if(!(Yt<5))if(Qt===0&&!z.altKey){if(me.constant=-ce.y,Y(z).intersectPlane(me,ge)){let it=ce.x-ge.x,pt=ce.z-ge.z,rt=Math.hypot(it,pt),_t=Math.min(1,k.d*.6/(rt||1));T.x+=it*_t,T.z+=pt*_t,Q()}}else k.yaw-=G*.005,k.pitch=Math.max(.03,Math.min(1.56,k.pitch+tt*.005))});let Ye=z=>{Lt.delete(z.pointerId)&&(Ut=0,z.type==="pointerup"&&Yt<5&&Qt===0&&W&&yt(le(z)))};n.addEventListener("pointerup",Ye),n.addEventListener("pointercancel",Ye),n.addEventListener("wheel",z=>{z.preventDefault();let H=z.deltaY>0?1.16:.86,G=Math.max(6,Math.min(4e3,k.d*H)),tt=$t(Y(z));if(tt&&G!==k.d){let it=1-G/k.d;T.x+=(tt.x-T.x)*it,T.z+=(tt.z-T.z)*it}k.d=G},{passive:!1});let Jt=new Set;addEventListener("keyup",z=>Jt.delete(z.code)),addEventListener("blur",()=>Jt.clear()),addEventListener("keydown",z=>{if(z.code==="F1")return z.preventDefault(),Ve.pomoc();if(!(/^(INPUT|TEXTAREA|SELECT)$/.test(z.target.tagName)&&z.target.type!=="range"&&z.target.type!=="checkbox")&&!r.open){if(z.ctrlKey||z.metaKey){let H=z.key.toLowerCase();H==="z"?(z.preventDefault(),z.shiftKey?ae():It()):H==="y"?(z.preventDefault(),ae()):H==="s"&&(z.preventDefault(),jt());return}z.code==="Delete"||z.code==="Backspace"?(z.preventDefault(),Kt()):z.code==="Escape"?Vt?yt(null):gt>=0&&(gt=-1,$("hore")):z.code==="KeyF"?St():z.code==="KeyT"?Ve.zhora():z.code==="KeyN"?Ve.sever():z.code==="KeyU"?ot():Jt.add(z.code)}});function Bt(z){let H=k.d*.9*z*(Jt.has("ShiftLeft")||Jt.has("ShiftRight")?3:1),G=Math.sin(k.yaw),tt=Math.cos(k.yaw),it=(Jt.has("KeyW")||Jt.has("ArrowUp")?1:0)-(Jt.has("KeyS")||Jt.has("ArrowDown")?1:0),pt=(Jt.has("KeyD")||Jt.has("ArrowRight")?1:0)-(Jt.has("KeyA")||Jt.has("ArrowLeft")?1:0);T.x+=(-G*it+tt*pt)*H,T.z+=(-tt*it-G*pt)*H,k.yaw+=((Jt.has("KeyQ")?1:0)-(Jt.has("KeyE")?1:0))*z*1.4}let Je=e(".e-hl input"),oe=e(".e-na"),bn=()=>{let z=Je.value.trim(),H=z.match(/^(-?\d+[.,]\d+)\s*[;, ]\s*(-?\d+[.,]\d+)$/);if(H){oe.innerHTML=`<button data-g="${H[2].replace(",",".")},${H[1].replace(",",".")}">Prejs\u0165 na ${$e(z)}</button>`,oe.hidden=!1;return}let G=Hf(z),tt=G?u.stations.map((it,pt)=>[it,pt,Hf(it.name).indexOf(G)]).filter(it=>it[2]>=0).sort((it,pt)=>it[2]-pt[2]||it[0].halt-pt[0].halt||it[0].name.localeCompare(pt[0].name,"sk")).slice(0,9):[];oe.innerHTML=tt.map(([it,pt])=>`<button data-s="${pt}">${$e(it.name)}<small>${it.halt?"zast\xE1vka":"stanica"}</small></button>`).join("")||(G?"<p>Tak\xFA stanicu nepozn\xE1m.</p>":""),oe.hidden=!G};Je.addEventListener("input",bn),Je.addEventListener("keydown",z=>{z.key==="Enter"&&oe.querySelector("button")?.click(),z.key==="Escape"&&(oe.hidden=!0,Je.blur())}),addEventListener("pointerdown",z=>{z.target.closest(".e-hl")||(oe.hidden=!0)}),oe.addEventListener("click",z=>{let H=z.target.closest("button");if(H){if(oe.hidden=!0,H.dataset.g){let[G,tt]=H.dataset.g.split(",").map(Number);if(G<16.5||G>23||tt<47.5||tt>49.8)return a("Tieto s\xFAradnice s\xFA mimo Slovenska.",!0);V(G,tt,200)}else{let G=u.stations[+H.dataset.s];Je.value=G.name,Z="stanice",gt=u.stations.indexOf(G),V(G.lon/1e7,G.lat/1e7,260).then(()=>$("hore"))}Je.blur()}});let An=z=>{r.innerHTML=z,r.open||r.showModal()};r.addEventListener("click",z=>{(z.target===r||z.target.closest("[data-zavri]"))&&r.close()});let Ve={spat:It,znova:ae,zhora(){k.pitch=k.pitch>1.4?.75:1.56},sever(){k.yaw=0},pomoc(){An(`<h2>Pomoc</h2><dl class="e-kl">${[["\u013Dav\xE9 tla\u010Didlo a \u0165ahanie","pos\xFAva mapu"],["Prav\xE9 tla\u010Didlo a \u0165ahanie","ot\xE1\u010Da poh\u013Ead"],["Koliesko","pribli\u017Euje k miestu pod kurzorom"],["Klik","vyberie objekt"],["W A S D, \u0161\xEDpky","let nad krajinou, so Shiftom r\xFDchlej\u0161ie"],["Q / E","ot\xE1\u010Danie poh\u013Eadu"],["T / N","poh\u013Ead zhora / na sever"],["F","uk\xE1\u017Ee vybran\xFD objekt zbl\xEDzka"],["Delete","skryje vybran\xFD objekt"],["U","zoznam mojich \xFAprav"],["Prav\xFD panel","stanice v okol\xED poh\u013Eadu, objekty krajiny a tvoje \xFApravy"],["Ctrl+Z / Ctrl+Y","krok sp\xE4\u0165 / znova"],["Esc","zru\u0161\xED v\xFDber"]].filter(([z])=>Ce||!/^(Delete|U|Ctrl.*)$/.test(z)).map(([z,H])=>`<div><dt>${z}</dt><dd>${H}</dd></div>`).join("")}</dl><p>${Ce?"Zmeny sa samy ukladaj\xFA do konceptu. Hr\xE1\u010Di ich uvidia a\u017E po stla\u010Den\xED Zverejni\u0165.":"Mapu si m\xF4\u017Ee\u0161 prezera\u0165 a prep\xEDna\u0165 vrstvy. Upravova\u0165 ju m\xF4\u017Ee len spr\xE1vca."}</p><div class="e-tl"><button data-zavri class="hl">Zavrie\u0165</button><a href="${$e(je.hraUrl)}" target="_blank" rel="noopener">Otvori\u0165 hru</a>${Ce?`<a href="${$e(je.adminUrl)}">Administr\xE1cia</a>`:je.loginUrl?`<a href="${$e(je.loginUrl)}">Prihl\xE1si\u0165 sa</a>`:""}</div>`)},zverejni(){let z=A.U.size;An(`<h2>Zverejni\u0165 \xFApravy?</h2><p>Hr\xE1\u010Di po obnoven\xED str\xE1nky uvidia mapu ${z?"s \xFApravami ("+Or(z,"\xFAprava","\xFApravy","\xFAprav")+")":"bez \xFAprav"}. Predo\u0161l\xE1 verzia ostane v hist\xF3rii.</p><label>Pozn\xE1mka<input type="text" maxlength="200" placeholder="napr\xEDklad: Liptovsk\xE1 Tepl\xE1, okolie stanice"></label><div class="e-tl"><button class="hl" data-ok>Zverejni\u0165</button><button data-zavri>Zru\u0161i\u0165</button></div>`),r.querySelector("[data-ok]").onclick=async H=>{H.target.disabled=!0;try{if(await jt(),Tt)throw new Error(Tt);let G=r.querySelector("input").value;await Br("zverejni",{poznamka:G}),ht.clear(),r.close(),a("Zverejnen\xE9. Hr\xE1\u010Di to uvidia po obnoven\xED str\xE1nky.")}catch(G){a(G.message,!0),H.target.disabled=!1}Rt()}},async historia(){An("<h2>Hist\xF3ria</h2><p>Na\u010D\xEDtavam\u2026</p>");try{let z=await Br("historia");An(`<h2>Hist\xF3ria zverejnen\xED</h2>${z.length?`<p>Star\u0161ia verzia sa vr\xE1ti do konceptu. Hr\xE1\u010Dom sa zmen\xED, a\u017E ke\u010F ju zverejn\xED\u0161.</p><ul class="e-uz">${z.map((H,G)=>`<li><span><b>${$e(H.kedy)}</b> ${Or(H.pocet,"\xFAprava","\xFApravy","\xFAprav")}${G?"":", zverejnen\xE1 teraz"}<small>${$e([H.poznamka,H.kto].filter(Boolean).join(" \xB7 "))}</small></span><button data-v="${H.id}">Vr\xE1ti\u0165</button></li>`).join("")}</ul>`:"<p>E\u0161te si ni\u010D nezverejnil.</p>"}<div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`),r.querySelectorAll("[data-v]").forEach(H=>{H.onclick=async()=>{if(!H.dataset.ist){H.dataset.ist=1,H.textContent="Naozaj vr\xE1ti\u0165?";return}H.disabled=!0;try{await jt(),he(await Br("vrat",{id:+H.dataset.v})),Re.clear(),d.okolie.obnov(),dt=[],ct=0,yt(null);for(let G of[...m.loaded.keys()])m.dispose(m.loaded.get(G)),m.loaded.delete(G);R(),O(),Rt(),r.close(),a("Verzia je v koncepte. Skontroluj ju a zverejni.")}catch(G){a(G.message,!0),H.disabled=!1}}})}catch(z){An(`<h2>Hist\xF3ria</h2><p>${$e(z.message)}</p><div class="e-tl"><button data-zavri>Zavrie\u0165</button></div>`)}}};nn.addEventListener("click",z=>{let H=z.target.closest("[data-a]");H&&(Ve[H.dataset.a](),H.blur())});let wi=()=>{let z=nn.clientWidth,H=nn.clientHeight;l.setPixelRatio(Math.min(2,devicePixelRatio)),l.setSize(z,H,!1),h.aspect=z/H};addEventListener("resize",wi),wi();let xe=0,dn=0,ei=0,pn=e("[data-k=pol]");function Un(z){if(W){Bt(z),Q(),d.fast=d.miss>30,m.update(T,d.fast?4:1),d.update(h.position,T,p,z),x.update(h.position,d,null),g.update(h.position,z),f.update(T),M.premavka.on&&v.update(T,_,z,p.night),M.ludia.on&&y.update(T,null,z,w);for(let H of f.d.values())H.G&&!H.vr&&(H.vr=1,H.G.traverse(G=>G.layers.set(yn.stanice)));for(let H of g.tiles.values())H.layers.set(yn.stromy);if(p.u.t.value+=z,dn+=z,dn>.7){dn=0,Math.hypot(T.x-j.x,T.z-j.z)>700&&(j.x=T.x,j.z=T.z,u.load(T.x,T.z,6e3,B),xt(T.x,T.z,6e3),f.near(je.okolia||{},T.x,T.z,6e3),O()),!Vt&&!nn.classList.contains("zbal")&&$();let H=A.gps(T.x,T.z),G=null,tt=1e9;for(let it of u.stations){let pt=Math.hypot(it.x-T.x,it.z-T.z);pt<tt&&(tt=pt,G=it)}pn.textContent=`${Wi(H[1]/1e7,5)} ; ${Wi(H[0]/1e7,5)} \xB7 ${Math.round(T.y+u.raw.h0)} m n. m. \xB7 ${G.name} ${tt<950?Math.round(tt)+" m":Wi(tt/1e3)+" km"}`}if(ei+=z,ei>2){ei=0;let H=A.gps(T.x,T.z),G=`#${(H[1]/1e7).toFixed(5)},${(H[0]/1e7).toFixed(5)},${Math.round(k.d)},${k.yaw.toFixed(2)},${k.pitch.toFixed(2)}`;G!==location.hash&&history.replaceState(null,"",G)}}}let Nn=()=>{Q(),p.update(h,0),l.render(c,h)};function cr(z){requestAnimationFrame(cr);let H=Math.min(.1,(z-xe)/1e3||0);xe=z,!je.test&&(Un(H),W&&Nn())}e(".e-op input").value=E,e("[data-h]").value=w,d.bezCiest=!M.cesty.on,he(t),P(),F(),S(),Rt(),requestAnimationFrame(cr);let Fn=location.hash.slice(1).split(",").map(Number),ch=u.stations.find(z=>z.name==="Liptovsk\xE1 Tepl\xE1")||u.stations[0];Fn.length===5&&Fn.every(Number.isFinite)&&Fn[0]>47.5&&Fn[0]<49.8&&Fn[1]>16.5&&Fn[1]<23?(k.yaw=Fn[3],k.pitch=Math.max(.03,Math.min(1.56,Fn[4])),V(Fn[1],Fn[0],Math.max(6,Math.min(4e3,Fn[2])))):V(ch.lon/1e7,ch.lat/1e7,260),window.MYTNED={net:u,world:m,land:d,trees:x,upr:A,T,P:k,V:M,cam:h,prejdi:V,krok:Un,kresli:Nn,pod:le,vyber:yt,skry:Kt,spat:It,znova:ae,uloz:jt,sky:p,okolo:Ct,panel:$,cars:v,ludia:y,get vyb(){return Vt},get ready(){return W},rev:D,spinave:et}}})();
