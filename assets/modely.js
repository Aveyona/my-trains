(()=>{var gh="170";var od=0,l0=1,ad=2;var Eu=1,cd=2,hi=3,ki=0,an=1,Ie=2,Di=0,Bs=1,ea=2,h0=3,u0=4,ld=5,os=100,hd=101,ud=102,fd=103,dd=104,pd=200,md=201,xd=202,gd=203,qc=204,Yc=205,vd=206,_d=207,yd=208,Md=209,bd=210,Sd=211,Ed=212,wd=213,Td=214,Zc=0,$c=1,Jc=2,Ws=3,Kc=4,jc=5,Qc=6,tl=7,vh=0,Ad=1,Rd=2,zi=0,Cd=1,Pd=2,Id=3,_h=4,Ld=5,Dd=6,zd=7;var wu=300,Xs=301,qs=302,el=303,nl=304,Ca=306,Mn=1e3,ls=1001,il=1002,mn=1003,Ud=1004;var yo=1005;var Qn=1006,hc=1007;var fi=1008;var mi=1009,Tu=1010,Au=1011,Br=1012,yh=1013,hs=1014,ti=1015,ms=1016,Mh=1017,bh=1018,Ys=1020,Ru=35902,Cu=1021,Pu=1022,Dn=1023,Iu=1024,Lu=1025,Hs=1026,Zs=1027,Sh=1028,Eh=1029,Du=1030,wh=1031;var Th=1033,Jo=33776,Ko=33777,jo=33778,Qo=33779,sl=35840,rl=35841,ol=35842,al=35843,cl=36196,ll=37492,hl=37496,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,xl=37813,gl=37814,vl=37815,_l=37816,yl=37817,Ml=37818,bl=37819,Sl=37820,El=37821,ta=36492,wl=36494,Tl=36495,zu=36283,Al=36284,Rl=36285,Cl=36286;var na=2300,Pl=2301,uc=2302,f0=2400,d0=2401,p0=2402;var kd=3200,Nd=3201;var Ah=0,Fd=1,Li="",de="srgb",er="srgb-linear",Pa="linear",ye="srgb";var Ss=7680;var m0=519,Od=512,Bd=513,Hd=514,Uu=515,Vd=516,Gd=517,Wd=518,Xd=519,x0=35044;var g0="300 es",di=2e3,ia=2001,Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,sa=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function tn(i,t,e){return Math.max(t,Math.min(e,i))}function qd(i,t){return(i%t+t)%t}function dc(i,t,e){return(1-e)*i+e*t}function Tr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],v=s[1],y=s[4],_=s[7],C=s[2],R=s[5],w=s[8];return r[0]=o*g+a*v+l*C,r[3]=o*x+a*y+l*R,r[6]=o*p+a*_+l*w,r[1]=c*g+h*v+u*C,r[4]=c*x+h*y+u*R,r[7]=c*p+h*_+u*w,r[2]=f*g+d*v+m*C,r[5]=f*x+d*y+m*R,r[8]=f*p+d*_+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pc.makeScale(t,e)),this}rotate(t){return this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pc=new ne;function ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=ra("canvas");return i.style.display="block",i}var v0={};function Ur(i){i in v0||(v0[i]=!0,console.warn(i))}function Zd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $d(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var xe={enabled:!0,workingColorSpace:er,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ye&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ye&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?Pa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _0=[.64,.33,.3,.6,.15,.06],y0=[.2126,.7152,.0722],M0=[.3127,.329],b0=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),S0=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe.define({[er]:{primaries:_0,whitePoint:M0,transfer:Pa,toXYZ:b0,fromXYZ:S0,luminanceCoefficients:y0,workingColorSpaceConfig:{unpackColorSpace:de},outputColorSpaceConfig:{drawingBufferColorSpace:de}},[de]:{primaries:_0,whitePoint:M0,transfer:ye,toXYZ:b0,fromXYZ:S0,luminanceCoefficients:y0,outputColorSpaceConfig:{drawingBufferColorSpace:de}}});var Es,Il=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=ra("canvas")),Es.width=t.width,Es.height=t.height;let n=Es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kd=0,oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mc(s[o].image)):r.push(mc(s[o]))}else r=mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jd=0,cn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ls,s=ls,r=Qn,o=fi,a=Dn,l=mi,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=nr(),this.name="",this.source=new oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mn:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mn:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=wu;cn.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,C=(p+1)/2,R=(h+f)/4,w=(u+g)/4,A=(m+x)/4;return y>_&&y>C?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=w/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=w/r,s=A/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends Ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new oa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},aa=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==m){let x=1-a,p=l*f+c*d+h*m+u*g,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let C=Math.sqrt(y),R=Math.atan2(C,p*v);x=Math.sin(x*R)/C,a=Math.sin(a*R)/C}let _=a*v;if(l=l*x+f*_,c=c*x+d*_,h=h*x+m*_,u=u*x+g*_,x===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(E0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(E0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new O,E0=new Oe,Un=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),bo.subVectors(this.max,Ar),ws.subVectors(t.a,Ar),Ts.subVectors(t.b,Ar),As.subVectors(t.c,Ar),Ti.subVectors(Ts,ws),Ai.subVectors(As,Ts),Qi.subVectors(ws,As);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Qi.z,Qi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Qi.z,0,-Qi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Qi.y,Qi.x,0];return!gc(e,ws,Ts,As,bo)||(e=[1,0,0,0,1,0,0,0,1],!gc(e,ws,Ts,As,bo))?!1:(So.crossVectors(Ti,Ai),e=[So.x,So.y,So.z],gc(e,ws,Ts,As,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ri=[new O,new O,new O,new O,new O,new O,new O,new O],Pn=new O,Mo=new Un,ws=new O,Ts=new O,As=new O,Ti=new O,Ai=new O,Qi=new O,Ar=new O,bo=new O,So=new O,ts=new O;function gc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qd=new Un,Rr=new O,vc=new O,kn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(vc)),this.expandByPoint(Rr.copy(t.center).sub(vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new O,_c=new O,Eo=new O,Ri=new O,yc=new O,wo=new O,Mc=new O,Hr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_c.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(_c);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),a=Ri.dot(this.direction),l=-Ri.dot(Eo),c=Ri.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_c).addScaledVector(Eo,f),d}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){yc.subVectors(e,t),wo.subVectors(n,t),Mc.crossVectors(yc,wo);let o=this.direction.dot(Mc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let l=a*this.direction.dot(wo.crossVectors(Ri,wo));if(l<0)return null;let c=a*this.direction.dot(yc.cross(Ri));if(c<0||l+c>o)return null;let h=-a*Ri.dot(Mc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,g,x)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f+g*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ci.crossVectors(n,dn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ci.crossVectors(n,dn)),Ci.normalize(),To.crossVectors(dn,Ci),s[0]=Ci.x,s[4]=To.x,s[8]=dn.x,s[1]=Ci.y,s[5]=To.y,s[9]=dn.y,s[2]=Ci.z,s[6]=To.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],v=n[3],y=n[7],_=n[11],C=n[15],R=s[0],w=s[4],A=s[8],S=s[12],b=s[1],P=s[5],q=s[9],V=s[13],X=s[2],K=s[6],E=s[10],L=s[14],z=s[3],G=s[7],J=s[11],$=s[15];return r[0]=o*R+a*b+l*X+c*z,r[4]=o*w+a*P+l*K+c*G,r[8]=o*A+a*q+l*E+c*J,r[12]=o*S+a*V+l*L+c*$,r[1]=h*R+u*b+f*X+d*z,r[5]=h*w+u*P+f*K+d*G,r[9]=h*A+u*q+f*E+d*J,r[13]=h*S+u*V+f*L+d*$,r[2]=m*R+g*b+x*X+p*z,r[6]=m*w+g*P+x*K+p*G,r[10]=m*A+g*q+x*E+p*J,r[14]=m*S+g*V+x*L+p*$,r[3]=v*R+y*b+_*X+C*z,r[7]=v*w+y*P+_*K+C*G,r[11]=v*A+y*q+_*E+C*J,r[15]=v*S+y*V+_*L+C*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+g*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+x*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],v=u*x*c-g*f*c+g*l*d-a*x*d-u*l*p+a*f*p,y=m*f*c-h*x*c-m*l*d+o*x*d+h*l*p-o*f*p,_=h*g*c-m*u*c+m*a*d-o*g*d-h*a*p+o*u*p,C=m*u*l-h*g*l-m*a*f+o*g*f+h*a*x-o*u*x,R=e*v+n*y+s*_+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return t[0]=v*w,t[1]=(g*f*r-u*x*r-g*s*d+n*x*d+u*s*p-n*f*p)*w,t[2]=(a*x*r-g*l*r+g*s*c-n*x*c-a*s*p+n*l*p)*w,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*w,t[4]=y*w,t[5]=(h*x*r-m*f*r+m*s*d-e*x*d-h*s*p+e*f*p)*w,t[6]=(m*l*r-o*x*r-m*s*c+e*x*c+o*s*p-e*l*p)*w,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*w,t[8]=_*w,t[9]=(m*u*r-h*g*r-m*n*d+e*g*d+h*n*p-e*u*p)*w,t[10]=(o*g*r-m*a*r+m*n*c-e*g*c-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*w,t[12]=C*w,t[13]=(h*g*s-m*u*s+m*n*f-e*g*f-h*n*x+e*u*x)*w,t[14]=(m*a*s-o*g*s-m*n*l+e*g*l+o*n*x-e*a*x)*w,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,g=o*h,x=o*u,p=a*u,v=l*c,y=l*h,_=l*u,C=n.x,R=n.y,w=n.z;return s[0]=(1-(g+p))*C,s[1]=(d+_)*C,s[2]=(m-y)*C,s[3]=0,s[4]=(d-_)*R,s[5]=(1-(f+p))*R,s[6]=(x+v)*R,s[7]=0,s[8]=(m+y)*w,s[9]=(x-v)*w,s[10]=(1-(f+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),a=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);let c=1/r,h=1/o,u=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=u,In.elements[9]*=u,In.elements[10]*=u,e.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=di){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(a===di)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ia)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,m,g;if(a===di)m=(o+r)*u,g=-2*u;else if(a===ia)m=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new O,In=new St,tp=new O(0,0,0),ep=new O(1,1,1),Ci=new O,To=new O,dn=new O,w0=new St,T0=new Oe,We=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return w0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(w0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return T0.setFromEuler(this),this.setFromQuaternion(T0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};We.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,A0=new O,Cs=new Oe,ai=new St,Ao=new O,Cr=new O,ip=new O,sp=new Oe,R0=new O(1,0,0),C0=new O(0,1,0),P0=new O(0,0,1),I0={type:"added"},rp={type:"removed"},Ps={type:"childadded",child:null},bc={type:"childremoved",child:null},Ne=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new We,n=new Oe,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new ne}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(R0,t)}rotateY(t){return this.rotateOnAxis(C0,t)}rotateZ(t){return this.rotateOnAxis(P0,t)}translateOnAxis(t,e){return A0.copy(t).applyQuaternion(this.quaternion),this.position.add(A0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(R0,t)}translateY(t){return this.translateOnAxis(C0,t)}translateZ(t){return this.translateOnAxis(P0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Cr,Ao,this.up):ai.lookAt(Ao,Cr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(ai),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(I0),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(I0),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new O(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new O,ci=new O,Sc=new O,li=new O,Is=new O,Ls=new O,L0=new O,Ec=new O,wc=new O,Tc=new O,Ac=new Me,Rc=new Me,Cc=new Me,as=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ci.subVectors(n,e),Sc.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(ci),l=Ln.dot(Sc),c=ci.dot(ci),h=ci.dot(Sc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,n),Cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Rc,r.y),o.addScaledVector(Cc,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ci.subVectors(t,e),Ln.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Ln.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,n),Ls.subVectors(r,n),Ec.subVectors(t,n);let l=Is.dot(Ec),c=Ls.dot(Ec);if(l<=0&&c<=0)return e.copy(n);wc.subVectors(t,s);let h=Is.dot(wc),u=Ls.dot(wc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Is,o);Tc.subVectors(t,r);let d=Is.dot(Tc),m=Ls.dot(Tc);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ls,a);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return L0.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(L0,a);let p=1/(x+g+f);return o=g*p,a=f*p,e.copy(n).addScaledVector(Is,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function Pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=de){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=qd(t,1),e=tn(e,0,1),n=tn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pc(o,r,t+1/3),this.g=Pc(o,r,t),this.b=Pc(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=de){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=de){let n=Nu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=de){return xe.fromWorkingColorSpace(Qe.copy(this),t),Math.round(tn(Qe.r*255,0,255))*65536+Math.round(tn(Qe.g*255,0,255))*256+Math.round(tn(Qe.b*255,0,255))}getHexString(t=de){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=de){xe.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==de?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Ro);let n=dc(Pi.h,Ro.h,e),s=dc(Pi.s,Ro.s,e),r=dc(Pi.l,Ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Ot;Ot.NAMES=Nu;var op=0,Nn=class extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=nr(),this.name="",this.blending=Bs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qc&&(n.blendSrc=this.blendSrc),this.blendDst!==Yc&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==m0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Se=class extends Nn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new O,Co=new Lt,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=x0,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Tr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Tr(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Tr(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Tr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Tr(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==x0&&(t.usage=this.usage),t}};var la=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ha=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},ap=0,yn=new St,Ic=new Ne,Ds=new O,pn=new Un,Pr=new Un,Ge=new O,ge=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?ha:la)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Ic.lookAt(t),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(pn.min,Pr.min),pn.expandByPoint(Ge),Ge.addVectors(pn.max,Pr.max),pn.expandByPoint(Ge)):(pn.expandByPoint(Pr.min),pn.expandByPoint(Pr.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ge.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),Ge.add(Ds)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new O,l[A]=new O;let c=new O,h=new O,u=new O,f=new Lt,d=new Lt,m=new Lt,g=new O,x=new O;function p(A,S,b){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[A].add(g),a[S].add(g),a[b].add(g),l[A].add(x),l[S].add(x),l[b].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,S=v.length;A<S;++A){let b=v[A],P=b.start,q=b.count;for(let V=P,X=P+q;V<X;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new O,_=new O,C=new O,R=new O;function w(A){C.fromBufferAttribute(s,A),R.copy(C);let S=a[A];y.copy(S),y.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(R,S);let P=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,S=v.length;A<S;++A){let b=v[A],P=b.start,q=b.count;for(let V=P,X=P+q;V<X;V+=3)w(t.getX(V+0)),w(t.getX(V+1)),w(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ze(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},D0=new St,es=new Hr,Po=new kn,z0=new O,Io=new O,Lo=new O,Do=new O,Lc=new O,zo=new O,U0=new O,Uo=new O,gt=class extends Ne{constructor(t=new ge,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Lc.fromBufferAttribute(u,t),o?zo.addScaledVector(Lc,h):zo.addScaledVector(Lc.sub(e),h))}e.add(zo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Po.containsPoint(es.origin)===!1&&(es.intersectSphere(Po,z0)===null||es.origin.distanceToSquared(z0)>(t.far-t.near)**2))&&(D0.copy(r).invert(),es.copy(t.ray).applyMatrix4(D0),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],v=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let _=v,C=y;_<C;_+=3){let R=a.getX(_),w=a.getX(_+1),A=a.getX(_+2);s=ko(this,p,t,n,c,h,u,R,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let v=a.getX(x),y=a.getX(x+1),_=a.getX(x+2);s=ko(this,o,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],v=Math.max(x.start,d.start),y=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let _=v,C=y;_<C;_+=3){let R=_,w=_+1,A=_+2;s=ko(this,p,t,n,c,h,u,R,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let v=x,y=x+1,_=x+2;s=ko(this,o,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function cp(i,t,e,n,s,r,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ki,a),l===null)return null;Uo.copy(a),Uo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Uo);return c<e.near||c>e.far?null:{distance:c,point:Uo.clone(),object:i}}function ko(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Io),i.getVertexPosition(l,Lo),i.getVertexPosition(c,Do);let h=cp(i,t,e,n,Io,Lo,Do,U0);if(h){let u=new O;as.getBarycoord(U0,Io,Lo,Do,u),s&&(h.uv=as.getInterpolatedAttribute(s,a,l,c,u,new Lt)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,l,c,u,new Lt)),o&&(h.normal=as.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};as.getNormal(Io,Lo,Do,f.normal),h.face=f,h.barycoord=u}return h}var Ae=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function m(g,x,p,v,y,_,C,R,w,A,S){let b=_/w,P=C/A,q=_/2,V=C/2,X=R/2,K=w+1,E=A+1,L=0,z=0,G=new O;for(let J=0;J<E;J++){let $=J*P-V;for(let rt=0;rt<K;rt++){let tt=rt*b-q;G[g]=tt*v,G[x]=$*y,G[p]=X,c.push(G.x,G.y,G.z),G[g]=0,G[x]=0,G[p]=R>0?1:-1,h.push(G.x,G.y,G.z),u.push(rt/w),u.push(1-J/A),L+=1}}for(let J=0;J<A;J++)for(let $=0;$<w;$++){let rt=f+$+K*J,tt=f+$+K*(J+1),k=f+($+1)+K*(J+1),j=f+($+1)+K*J;l.push(rt,tt,j),l.push(tt,k,j),z+=6}a.addGroup(d,z,S),d+=z,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=$s(i[e]);for(let s in n)t[s]=n[s]}return t}function lp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var hp={clone:$s,merge:nn},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Nn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ua=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new O,k0=new Lt,N0=new Lt,Ye=class extends ua{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,k0,N0),e.subVectors(N0,k0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Us=1,zl=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(zs,Us,t,e);s.layers=this.layers,this.add(s);let r=new Ye(zs,Us,t,e);r.layers=this.layers,this.add(r);let o=new Ye(zs,Us,t,e);o.layers=this.layers,this.add(o);let a=new Ye(zs,Us,t,e);a.layers=this.layers,this.add(a);let l=new Ye(zs,Us,t,e);l.layers=this.layers,this.add(l);let c=new Ye(zs,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},fa=class extends cn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Xs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ul=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ae(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Di});r.uniforms.tEquirect.value=e;let o=new gt(s,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=Qn),new zl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Dc=new O,dp=new O,pp=new ne,ui=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dc.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Dc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pp.getNormalMatrix(t),s=this.coplanarPoint(Dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new kn,No=new O,Vr=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],g=s[10],x=s[11],p=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,x-d,_-p).normalize(),n[1].setComponents(l+r,f+c,x+d,_+p).normalize(),n[2].setComponents(l+o,f+h,x+m,_+v).normalize(),n[3].setComponents(l-o,f-h,x-m,_-v).normalize(),n[4].setComponents(l-a,f-u,x-g,_-y).normalize(),e===di)n[5].setComponents(l+a,f+u,x+g,_+y).normalize();else if(e===ia)n[5].setComponents(a,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ou(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var be=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let v=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-v,0),g.push(0,0,1),x.push(y/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),C=v+1+c*(p+1),R=v+1+c*p;d.push(y,_,R),d.push(_,C,R)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(g,3)),this.setAttribute("uv",new Vt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bp=`#ifdef USE_AOMAP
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
#endif`,Sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
#endif`,wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,am=`uniform bool receiveShadow;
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
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t1=`float getShadowMask() {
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
}`,e1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`#include <common>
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
}`,b1=`#if DEPTH_PACKING == 3200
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
}`,S1=`#define DISTANCE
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
}`,E1=`#define DISTANCE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`uniform float scale;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#define LAMBERT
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define MATCAP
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
}`,z1=`#define MATCAP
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
}`,U1=`#define NORMAL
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
}`,k1=`#define NORMAL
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
}`,N1=`#define PHONG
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
}`,F1=`#define PHONG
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
}`,O1=`#define STANDARD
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
}`,B1=`#define STANDARD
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
}`,H1=`#define TOON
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
}`,V1=`#define TOON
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
}`,G1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`uniform vec3 color;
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
}`,Y1=`uniform float rotation;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:xp,alphahash_pars_fragment:gp,alphamap_fragment:vp,alphamap_pars_fragment:_p,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:bp,aomap_pars_fragment:Sp,batching_pars_vertex:Ep,batching_vertex:wp,begin_vertex:Tp,beginnormal_vertex:Ap,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:zp,color_fragment:Up,color_pars_fragment:kp,color_pars_vertex:Np,color_vertex:Fp,common:Op,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Vp,displacementmap_vertex:Gp,emissivemap_fragment:Wp,emissivemap_pars_fragment:Xp,colorspace_fragment:qp,colorspace_pars_fragment:Yp,envmap_fragment:Zp,envmap_common_pars_fragment:$p,envmap_pars_fragment:Jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:cm,envmap_vertex:jp,fog_vertex:Qp,fog_pars_vertex:tm,fog_fragment:em,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:om,lights_pars_begin:am,lights_toon_fragment:lm,lights_toon_pars_fragment:hm,lights_phong_fragment:um,lights_phong_pars_fragment:fm,lights_physical_fragment:dm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:xm,lights_fragment_end:gm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:bm,map_pars_fragment:Sm,map_particle_fragment:Em,map_particle_pars_fragment:wm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Im,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:zm,normal_pars_fragment:Um,normal_pars_vertex:km,normal_vertex:Nm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Vm,opaque_fragment:Gm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:t1,skinbase_vertex:e1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:s1,specularmap_fragment:r1,specularmap_pars_fragment:o1,tonemapping_fragment:a1,tonemapping_pars_fragment:c1,transmission_fragment:l1,transmission_pars_fragment:h1,uv_pars_fragment:u1,uv_pars_vertex:f1,uv_vertex:d1,worldpos_vertex:p1,background_vert:m1,background_frag:x1,backgroundCube_vert:g1,backgroundCube_frag:v1,cube_vert:_1,cube_frag:y1,depth_vert:M1,depth_frag:b1,distanceRGBA_vert:S1,distanceRGBA_frag:E1,equirect_vert:w1,equirect_frag:T1,linedashed_vert:A1,linedashed_frag:R1,meshbasic_vert:C1,meshbasic_frag:P1,meshlambert_vert:I1,meshlambert_frag:L1,meshmatcap_vert:D1,meshmatcap_frag:z1,meshnormal_vert:U1,meshnormal_frag:k1,meshphong_vert:N1,meshphong_frag:F1,meshphysical_vert:O1,meshphysical_frag:B1,meshtoon_vert:H1,meshtoon_frag:V1,points_vert:G1,points_frag:W1,shadow_vert:X1,shadow_frag:q1,sprite_vert:Y1,sprite_frag:Z1},Ct={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},jn={basic:{uniforms:nn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:nn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:nn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:nn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:nn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:nn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:nn([Ct.points,Ct.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:nn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:nn([Ct.common,Ct.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:nn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:nn([Ct.sprite,Ct.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:nn([Ct.common,Ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:nn([Ct.lights,Ct.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};jn.physical={uniforms:nn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Fo={r:0,b:0,g:0},is=new We,$1=new St;function J1(i,t,e,n,s,r,o){let a=new Ot(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,_=m(v);_===null?p(a,l):_&&_.isColor&&(p(_,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let _=m(y);_&&(_.isCubeTexture||_.mapping===Ca)?(h===void 0&&(h=new gt(new Ae(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:$s(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),is.copy(y.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($1.makeRotationFromEuler(is)),h.material.toneMapped=xe.getTransfer(_.colorSpace)!==ye,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new gt(new be(2,2),new ei({name:"BackgroundMaterial",uniforms:$s(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=xe.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Fo,Fu(i)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:g,addToRenderList:x}}function K1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,P,q,V,X){let K=!1,E=u(V,q,P);r!==E&&(r=E,c(r.object)),K=d(b,V,q,X),K&&m(b,V,q,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,_(b,P,q,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,P,q){let V=q.wireframe===!0,X=n[b.id];X===void 0&&(X={},n[b.id]=X);let K=X[P.id];K===void 0&&(K={},X[P.id]=K);let E=K[V];return E===void 0&&(E=f(l()),K[V]=E),E}function f(b){let P=[],q=[],V=[];for(let X=0;X<e;X++)P[X]=0,q[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:q,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,P,q,V){let X=r.attributes,K=P.attributes,E=0,L=q.getAttributes();for(let z in L)if(L[z].location>=0){let J=X[z],$=K[z];if($===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),J===void 0||J.attribute!==$||$&&J.data!==$.data)return!0;E++}return r.attributesNum!==E||r.index!==V}function m(b,P,q,V){let X={},K=P.attributes,E=0,L=q.getAttributes();for(let z in L)if(L[z].location>=0){let J=K[z];J===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let $={};$.attribute=J,J&&J.data&&($.data=J.data),X[z]=$,E++}r.attributes=X,r.attributesNum=E,r.index=V}function g(){let b=r.newAttributes;for(let P=0,q=b.length;P<q;P++)b[P]=0}function x(b){p(b,0)}function p(b,P){let q=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;q[b]=1,V[b]===0&&(i.enableVertexAttribArray(b),V[b]=1),X[b]!==P&&(i.vertexAttribDivisor(b,P),X[b]=P)}function v(){let b=r.newAttributes,P=r.enabledAttributes;for(let q=0,V=P.length;q<V;q++)P[q]!==b[q]&&(i.disableVertexAttribArray(q),P[q]=0)}function y(b,P,q,V,X,K,E){E===!0?i.vertexAttribIPointer(b,P,q,X,K):i.vertexAttribPointer(b,P,q,V,X,K)}function _(b,P,q,V){g();let X=V.attributes,K=q.getAttributes(),E=P.defaultAttributeValues;for(let L in K){let z=K[L];if(z.location>=0){let G=X[L];if(G===void 0&&(L==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),L==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),G!==void 0){let J=G.normalized,$=G.itemSize,rt=t.get(G);if(rt===void 0)continue;let tt=rt.buffer,k=rt.type,j=rt.bytesPerElement,mt=k===i.INT||k===i.UNSIGNED_INT||G.gpuType===yh;if(G.isInterleavedBufferAttribute){let Mt=G.data,Dt=Mt.stride,Gt=G.offset;if(Mt.isInstancedInterleavedBuffer){for(let zt=0;zt<z.locationSize;zt++)p(z.location+zt,Mt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let zt=0;zt<z.locationSize;zt++)x(z.location+zt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let zt=0;zt<z.locationSize;zt++)y(z.location+zt,$/z.locationSize,k,J,Dt*j,(Gt+$/z.locationSize*zt)*j,mt)}else{if(G.isInstancedBufferAttribute){for(let Mt=0;Mt<z.locationSize;Mt++)p(z.location+Mt,G.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Mt=0;Mt<z.locationSize;Mt++)x(z.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Mt=0;Mt<z.locationSize;Mt++)y(z.location+Mt,$/z.locationSize,k,J,$*j,$/z.locationSize*Mt*j,mt)}}else if(E!==void 0){let J=E[L];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}v()}function C(){A();for(let b in n){let P=n[b];for(let q in P){let V=P[q];for(let X in V)h(V[X].object),delete V[X];delete P[q]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let q in P){let V=P[q];for(let X in V)h(V[X].object),delete V[X];delete P[q]}delete n[b.id]}function w(b){for(let P in n){let q=n[P];if(q[b.id]===void 0)continue;let V=q[b.id];for(let X in V)h(V[X].object),delete V[X];delete q[b.id]}}function A(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function j1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*f[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Q1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Dn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==mi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ti&&!A)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:C,maxSamples:R}}function tx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ui,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,y=v*4,_=p.clippingState||null;l.value=_,_=h(m,f,y,d);for(let C=0;C!==y;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,_=d;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(x,_),x[_+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function ex(i){let t=new WeakMap;function e(o,a){return a===el?o.mapping=Xs:a===nl&&(o.mapping=qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===el||a===nl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ul(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Js=class extends ua{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fs=4,F0=[.125,.215,.35,.446,.526,.582],cs=20,zc=new Js,O0=new Ot,Uc=null,kc=0,Nc=0,Fc=!1,rs=(1+Math.sqrt(5))/2,ks=1/rs,B0=[new O(-rs,ks,0),new O(rs,ks,0),new O(-ks,0,rs),new O(ks,0,rs),new O(0,rs,-ks),new O(0,rs,ks),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],da=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Uc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uc,kc,Nc),this._renderer.xr.enabled=Fc,t.scissorTest=!1,Oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:ms,format:Dn,colorSpace:er,depthBuffer:!1},s=H0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nx(r)),this._blurMaterial=ix(r,t,e)}return s}_compileMaterial(t){let e=new gt(this._lodPlanes[0],t);this._renderer.compile(e,zc)}_sceneToCubeUV(t,e,n,s){let a=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(O0),h.toneMapping=zi,h.autoClear=!1;let d=new Se({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new gt(new Ae,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(O0),g=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let y=this._cubeSize;Oo(s,v*y,p>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Xs||t.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=G0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=V0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,zc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=B0[(s-r-1)%B0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new gt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*cs-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):cs;x>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${cs}`);let p=[],v=0;for(let w=0;w<cs;++w){let A=w/g,S=Math.exp(-A*A/2);p.push(S),w===0?v+=S:w<x&&(v+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let _=this._sizeLods[s],C=3*_*(s>y-Fs?s-y+Fs:0),R=4*(this._cubeSize-_);Oo(e,C,R,3*_,2*_),l.setRenderTarget(e),l.render(u,zc)}};function nx(i){let t=[],e=[],n=[],s=i,r=i-Fs+1+F0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Fs?l=F0[o-i+Fs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,g=3,x=2,p=1,v=new Float32Array(g*m*d),y=new Float32Array(x*m*d),_=new Float32Array(p*m*d);for(let R=0;R<d;R++){let w=R%3*2/3-1,A=R>2?0:-1,S=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];v.set(S,g*m*R),y.set(f,x*m*R);let b=[R,R,R,R,R,R];_.set(b,p*m*R)}let C=new ge;C.setAttribute("position",new Ze(v,g)),C.setAttribute("uv",new Ze(y,x)),C.setAttribute("faceIndex",new Ze(_,p)),t.push(C),s>Fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function H0(i,t,e){let n=new zn(i,t,e);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ix(i,t,e){let n=new Float32Array(cs),s=new O(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function V0(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function G0(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function sx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===el||l===nl,h=l===Xs||l===qs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new da(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new da(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ox(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let g=f.morphAttributes[m];for(let x=0,p=g.length;x<p;x++)t.remove(g[x])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let g=d[m];for(let x=0,p=g.length;x<p;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,g=0;if(d!==null){let v=d.array;g=d.version;for(let y=0,_=v.length;y<_;y+=3){let C=v[y+0],R=v[y+1],w=v[y+2];f.push(C,R,R,w,w,C)}}else if(m!==void 0){let v=m.array;g=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let C=y+0,R=y+1,w=y+2;f.push(C,R,R,w,w,C)}}else return;let x=new(ku(f)?ha:la)(f,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ax(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,n,1)}function u(f,d,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*g[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lx(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*C*4*u),w=new aa(R,_,C,u);w.type=ti,w.needsUpdate=!0;let A=y*4;for(let b=0;b<u;b++){let P=x[b],q=p[b],V=v[b],X=_*C*4*b;for(let K=0;K<P.count;K++){let E=K*A;d===!0&&(s.fromBufferAttribute(P,K),R[X+E+0]=s.x,R[X+E+1]=s.y,R[X+E+2]=s.z,R[X+E+3]=0),m===!0&&(s.fromBufferAttribute(q,K),R[X+E+4]=s.x,R[X+E+5]=s.y,R[X+E+6]=s.z,R[X+E+7]=0),g===!0&&(s.fromBufferAttribute(V,K),R[X+E+8]=s.x,R[X+E+9]=s.y,R[X+E+10]=s.z,R[X+E+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new Lt(_,C)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var pa=class extends cn{constructor(t,e,n,s,r,o,a,l,c,h=Hs){if(h!==Hs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hs&&(n=hs),n===void 0&&h===Zs&&(n=Ys),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bu=new cn,W0=new pa(1,1),Hu=new aa,Vu=new Dl,Gu=new fa,X0=[],q0=[],Y0=new Float32Array(16),Z0=new Float32Array(9),$0=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=X0[s];if(r===void 0&&(r=new Float32Array(s),X0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ia(i,t){let e=q0[t];e===void 0&&(e=new Int32Array(t),q0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;$0.set(n),i.uniformMatrix2fv(this.addr,!1,$0),He(e,n)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;Z0.set(n),i.uniformMatrix3fv(this.addr,!1,Z0),He(e,n)}}function gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Be(e,n))return;Y0.set(n),i.uniformMatrix4fv(this.addr,!1,Y0),He(e,n)}}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(W0.compareFunction=Uu,r=W0):r=Bu,e.setTexture2D(t||r,s)}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vu,s)}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gu,s)}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hu,s)}function Px(i){switch(i){case 5126:return ux;case 35664:return fx;case 35665:return dx;case 35666:return px;case 35674:return mx;case 35675:return xx;case 35676:return gx;case 5124:case 35670:return vx;case 35667:case 35671:return _x;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return bx;case 36294:return Sx;case 36295:return Ex;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Ix(i,t){i.uniform1fv(this.addr,t)}function Lx(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function Dx(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function zx(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Ux(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kx(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nx(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fx(i,t){i.uniform1iv(this.addr,t)}function Ox(i,t){i.uniform2iv(this.addr,t)}function Bx(i,t){i.uniform3iv(this.addr,t)}function Hx(i,t){i.uniform4iv(this.addr,t)}function Vx(i,t){i.uniform1uiv(this.addr,t)}function Gx(i,t){i.uniform2uiv(this.addr,t)}function Wx(i,t){i.uniform3uiv(this.addr,t)}function Xx(i,t){i.uniform4uiv(this.addr,t)}function qx(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bu,r[o])}function Yx(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vu,r[o])}function Zx(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gu,r[o])}function $x(i,t,e){let n=this.cache,s=t.length,r=Ia(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hu,r[o])}function Jx(i){switch(i){case 5126:return Ix;case 35664:return Lx;case 35665:return Dx;case 35666:return zx;case 35674:return Ux;case 35675:return kx;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Gx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return $x}}var kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Px(e.type)}},Nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jx(e.type)}},Fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function J0(i,t){i.seq.push(t),i.map[t.id]=t}function Kx(i,t,e){let n=i.name,s=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),o=Oc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){J0(e,c===void 0?new kl(a,i,t):new Nl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Fl(a),J0(e,u)),e=u}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Kx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function K0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var jx=37297,Qx=0;function tg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var j0=new ne;function eg(i){xe._getMatrix(j0,xe.workingColorSpace,i);let t=`mat3( ${j0.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Pa:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Q0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tg(i.getShaderSource(t),o)}else return s}function ng(i,t){let e=eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ig(i,t){let e;switch(t){case Cd:e="Linear";break;case Pd:e="Reinhard";break;case Id:e="Cineon";break;case _h:e="ACESFilmic";break;case Dd:e="AgX";break;case zd:e="Neutral";break;case Ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new O;function sg(){xe.getLuminanceCoefficients(Bo);let i=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function og(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ag(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function kr(i){return i!==""}function tu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function eu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(cg,hg)}var lg=new Map;function hg(i,t){let e=Qt[t];if(e===void 0){let n=lg.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ol(e)}var ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(i){return i.replace(ug,fg)}function fg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function iu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function dg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function pg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case qs:t="ENVMAP_TYPE_CUBE";break;case Ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qs:t="ENVMAP_MODE_REFRACTION";break}return t}function xg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case Rd:t="ENVMAP_BLENDING_ADD";break}return t}function gg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function vg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=dg(e),c=pg(e),h=mg(e),u=xg(e),f=gg(e),d=rg(e),m=og(r),g=s.createProgram(),x,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(kr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(x=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==zi?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,ng("linearToOutputTexel",e.outputColorSpace),sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=Ol(o),o=tu(o,e),o=eu(o,e),a=Ol(a),a=tu(a,e),a=eu(a,e),o=nu(o),a=nu(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===g0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===g0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+x+o,_=v+p+a,C=K0(s,s.VERTEX_SHADER,y),R=K0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,C),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(P){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(g).trim(),V=s.getShaderInfoLog(C).trim(),X=s.getShaderInfoLog(R).trim(),K=!0,E=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,C,R);else{let L=Q0(s,C,"vertex"),z=Q0(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+L+`
`+z)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(V===""||X==="")&&(E=!1);E&&(P.diagnostics={runnable:K,programLog:q,vertexShader:{log:V,prefix:x},fragmentShader:{log:X,prefix:p}})}s.deleteShader(C),s.deleteShader(R),A=new Gs(s,g),S=ag(s,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,jx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=R,this}var _g=0,Bl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hl(t),e.set(t,n)),n}},Hl=class{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}};function yg(i,t,e,n,s,r,o){let a=new ca,l=new Bl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function x(S,b,P,q,V){let X=q.fog,K=V.geometry,E=S.isMeshStandardMaterial?q.environment:null,L=(S.isMeshStandardMaterial?e:t).get(S.envMap||E),z=L&&L.mapping===Ca?L.image.height:null,G=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let J=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,$=J!==void 0?J.length:0,rt=0;K.morphAttributes.position!==void 0&&(rt=1),K.morphAttributes.normal!==void 0&&(rt=2),K.morphAttributes.color!==void 0&&(rt=3);let tt,k,j,mt;if(G){let me=jn[G];tt=me.vertexShader,k=me.fragmentShader}else tt=S.vertexShader,k=S.fragmentShader,l.update(S),j=l.getVertexShaderID(S),mt=l.getFragmentShaderID(S);let Mt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),Gt=V.isInstancedMesh===!0,zt=V.isBatchedMesh===!0,re=!!S.map,$t=!!S.matcap,oe=!!L,Z=!!S.aoMap,te=!!S.lightMap,Wt=!!S.bumpMap,Yt=!!S.normalMap,Pt=!!S.displacementMap,pe=!!S.emissiveMap,Nt=!!S.metalnessMap,U=!!S.roughnessMap,T=S.anisotropy>0,Q=S.clearcoat>0,ut=S.dispersion>0,ft=S.iridescence>0,lt=S.sheen>0,Ht=S.transmission>0,wt=T&&!!S.anisotropyMap,Tt=Q&&!!S.clearcoatMap,le=Q&&!!S.clearcoatNormalMap,_t=Q&&!!S.clearcoatRoughnessMap,It=ft&&!!S.iridescenceMap,qt=ft&&!!S.iridescenceThicknessMap,Jt=lt&&!!S.sheenColorMap,Ut=lt&&!!S.sheenRoughnessMap,ae=!!S.specularMap,ct=!!S.specularColorMap,ce=!!S.specularIntensityMap,Y=Ht&&!!S.transmissionMap,At=Ht&&!!S.thicknessMap,it=!!S.gradientMap,nt=!!S.alphaMap,bt=S.alphaTest>0,xt=!!S.alphaHash,kt=!!S.extensions,ee=zi;S.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ee=i.toneMapping);let fe={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:k,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:zt,batchingColor:zt&&V._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&V.instanceColor!==null,instancingMorph:Gt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:er,alphaToCoverage:!!S.alphaToCoverage,map:re,matcap:$t,envMap:oe,envMapMode:oe&&L.mapping,envMapCubeUVHeight:z,aoMap:Z,lightMap:te,bumpMap:Wt,normalMap:Yt,displacementMap:f&&Pt,emissiveMap:pe,normalMapObjectSpace:Yt&&S.normalMapType===Fd,normalMapTangentSpace:Yt&&S.normalMapType===Ah,metalnessMap:Nt,roughnessMap:U,anisotropy:T,anisotropyMap:wt,clearcoat:Q,clearcoatMap:Tt,clearcoatNormalMap:le,clearcoatRoughnessMap:_t,dispersion:ut,iridescence:ft,iridescenceMap:It,iridescenceThicknessMap:qt,sheen:lt,sheenColorMap:Jt,sheenRoughnessMap:Ut,specularMap:ae,specularColorMap:ct,specularIntensityMap:ce,transmission:Ht,transmissionMap:Y,thicknessMap:At,gradientMap:it,opaque:S.transparent===!1&&S.blending===Bs&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:bt,alphaHash:xt,combine:S.combine,mapUv:re&&g(S.map.channel),aoMapUv:Z&&g(S.aoMap.channel),lightMapUv:te&&g(S.lightMap.channel),bumpMapUv:Wt&&g(S.bumpMap.channel),normalMapUv:Yt&&g(S.normalMap.channel),displacementMapUv:Pt&&g(S.displacementMap.channel),emissiveMapUv:pe&&g(S.emissiveMap.channel),metalnessMapUv:Nt&&g(S.metalnessMap.channel),roughnessMapUv:U&&g(S.roughnessMap.channel),anisotropyMapUv:wt&&g(S.anisotropyMap.channel),clearcoatMapUv:Tt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&g(S.sheenRoughnessMap.channel),specularMapUv:ae&&g(S.specularMap.channel),specularColorMapUv:ct&&g(S.specularColorMap.channel),specularIntensityMapUv:ce&&g(S.specularIntensityMap.channel),transmissionMapUv:Y&&g(S.transmissionMap.channel),thicknessMapUv:At&&g(S.thicknessMap.channel),alphaMapUv:nt&&g(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Yt||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&(re||nt),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:rt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:re&&S.map.isVideoTexture===!0&&xe.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:pe&&S.emissiveMap.isVideoTexture===!0&&xe.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ie,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:kt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&S.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=m[S.type],P;if(b){let q=jn[b];P=hp.clone(q.uniforms)}else P=S.uniforms;return P}function C(S,b){let P;for(let q=0,V=h.length;q<V;q++){let X=h[q];if(X.cacheKey===b){P=X,++P.usedTimes;break}}return P===void 0&&(P=new vg(i,b,S,r),h.push(P)),P}function R(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:R,releaseShaderCache:w,programs:h,dispose:A}}function Mg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function su(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ru(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,g,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function a(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||bg),n.length>1&&n.sort(f||su),s.length>1&&s.sort(f||su)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Sg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ru,i.set(n,[o])):s>=r.length?(o=new ru,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Eg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ot};break;case"SpotLight":e={position:new O,direction:new O,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tg=0;function Ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rg(i){let t=new Eg,e=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new St,o=new St;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,v=0,y=0,_=0,C=0,R=0,w=0;c.sort(Ag);for(let S=0,b=c.length;S<b;S++){let P=c[S],q=P.color,V=P.intensity,X=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=q.r*V,u+=q.g*V,f+=q.b*V;else if(P.isLightProbe){for(let E=0;E<9;E++)n.probe[E].addScaledVector(P.sh.coefficients[E],V);w++}else if(P.isDirectionalLight){let E=t.get(P);if(E.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,z=e.get(P);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=E,d++}else if(P.isSpotLight){let E=t.get(P);E.position.setFromMatrixPosition(P.matrixWorld),E.color.copy(q).multiplyScalar(V),E.distance=X,E.coneCos=Math.cos(P.angle),E.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),E.decay=P.decay,n.spot[g]=E;let L=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,L.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[g]=L.matrix,P.castShadow){let z=e.get(P);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=K,_++}g++}else if(P.isRectAreaLight){let E=t.get(P);E.color.copy(q).multiplyScalar(V),E.halfWidth.set(P.width*.5,0,0),E.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=E,x++}else if(P.isPointLight){let E=t.get(P);if(E.color.copy(P.color).multiplyScalar(P.intensity),E.distance=P.distance,E.decay=P.decay,P.castShadow){let L=P.shadow,z=e.get(P);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,z.shadowCameraNear=L.camera.near,z.shadowCameraFar=L.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=E,m++}else if(P.isHemisphereLight){let E=t.get(P);E.skyColor.copy(P.color).multiplyScalar(V),E.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[p]=E,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==C||A.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,A.directionalLength=d,A.pointLength=m,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=C,A.numLightProbes=w,n.version=Tg++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function ou(i){let t=new Rg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Cg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ou(i),t.set(s,[a])):r>=o.length?(a=new ou(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vl=class extends Nn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends Nn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ig=`uniform sampler2D shadow_pass;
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
}`;function Lg(i,t,e){let n=new Vr,s=new Lt,r=new Lt,o=new Me,a=new Vl({depthPacking:Nd}),l=new Gl,c={},h=e.maxTextureSize,u={[ki]:an,[an]:ki,[Ie]:Ie},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Pg,fragmentShader:Ig}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ge;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new gt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let p=this.type;this.render=function(R,w,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Di),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let V=p!==hi&&this.type===hi,X=p===hi&&this.type!==hi;for(let K=0,E=R.length;K<E;K++){let L=R[K],z=L.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let G=z.getFrameExtents();if(s.multiply(G),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,z.mapSize.y=r.y)),z.map===null||V===!0||X===!0){let $=this.type!==hi?{minFilter:mn,magFilter:mn}:{};z.map!==null&&z.map.dispose(),z.map=new zn(s.x,s.y,$),z.map.texture.name=L.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let J=z.getViewportCount();for(let $=0;$<J;$++){let rt=z.getViewport($);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),q.viewport(o),z.updateMatrices(L,$),n=z.getFrustum(),_(w,A,z.camera,L,this.type)}z.isPointLightShadow!==!0&&this.type===hi&&v(z,A),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(S,b,P)};function v(R,w){let A=t.update(g);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new zn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(w,null,A,f,g,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(w,null,A,d,g,null)}function y(R,w,A,S){let b=null,P=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)b=P;else if(b=A.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let q=b.uuid,V=w.uuid,X=c[q];X===void 0&&(X={},c[q]=X);let K=X[V];K===void 0&&(K=b.clone(),X[V]=K,w.addEventListener("dispose",C)),b=K}if(b.visible=w.visible,b.wireframe=w.wireframe,S===hi?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=i.properties.get(b);q.light=A}return b}function _(R,w,A,S,b){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===hi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let V=t.update(R),X=R.material;if(Array.isArray(X)){let K=V.groups;for(let E=0,L=K.length;E<L;E++){let z=K[E],G=X[z.materialIndex];if(G&&G.visible){let J=y(R,G,S,b);R.onBeforeShadow(i,R,w,A,V,J,z),i.renderBufferDirect(A,null,V,J,R,z),R.onAfterShadow(i,R,w,A,V,J,z)}}}else if(X.visible){let K=y(R,X,S,b);R.onBeforeShadow(i,R,w,A,V,K,null),i.renderBufferDirect(A,null,V,K,R,null),R.onAfterShadow(i,R,w,A,V,K,null)}}let q=R.children;for(let V=0,X=q.length;V<X;V++)_(q[V],w,A,S,b)}function C(R){R.target.removeEventListener("dispose",C);for(let A in c){let S=c[A],b=R.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Dg={[Zc]:$c,[Jc]:Qc,[Kc]:tl,[Ws]:jc,[$c]:Zc,[Qc]:Jc,[tl]:Kc,[jc]:Ws};function zg(i,t){function e(){let Y=!1,At=new Me,it=null,nt=new Me(0,0,0,0);return{setMask:function(bt){it!==bt&&!Y&&(i.colorMask(bt,bt,bt,bt),it=bt)},setLocked:function(bt){Y=bt},setClear:function(bt,xt,kt,ee,fe){fe===!0&&(bt*=ee,xt*=ee,kt*=ee),At.set(bt,xt,kt,ee),nt.equals(At)===!1&&(i.clearColor(bt,xt,kt,ee),nt.copy(At))},reset:function(){Y=!1,it=null,nt.set(-1,0,0,0)}}}function n(){let Y=!1,At=!1,it=null,nt=null,bt=null;return{setReversed:function(xt){if(At!==xt){let kt=t.get("EXT_clip_control");At?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let ee=bt;bt=null,this.setClear(ee)}At=xt},getReversed:function(){return At},setTest:function(xt){xt?Mt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(xt){it!==xt&&!Y&&(i.depthMask(xt),it=xt)},setFunc:function(xt){if(At&&(xt=Dg[xt]),nt!==xt){switch(xt){case Zc:i.depthFunc(i.NEVER);break;case $c:i.depthFunc(i.ALWAYS);break;case Jc:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case Kc:i.depthFunc(i.EQUAL);break;case jc:i.depthFunc(i.GEQUAL);break;case Qc:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=xt}},setLocked:function(xt){Y=xt},setClear:function(xt){bt!==xt&&(At&&(xt=1-xt),i.clearDepth(xt),bt=xt)},reset:function(){Y=!1,it=null,nt=null,bt=null,At=!1}}}function s(){let Y=!1,At=null,it=null,nt=null,bt=null,xt=null,kt=null,ee=null,fe=null;return{setTest:function(me){Y||(me?Mt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(me){At!==me&&!Y&&(i.stencilMask(me),At=me)},setFunc:function(me,rn,An){(it!==me||nt!==rn||bt!==An)&&(i.stencilFunc(me,rn,An),it=me,nt=rn,bt=An)},setOp:function(me,rn,An){(xt!==me||kt!==rn||ee!==An)&&(i.stencilOp(me,rn,An),xt=me,kt=rn,ee=An)},setLocked:function(me){Y=me},setClear:function(me){fe!==me&&(i.clearStencil(me),fe=me)},reset:function(){Y=!1,At=null,it=null,nt=null,bt=null,xt=null,kt=null,ee=null,fe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,v=null,y=null,_=null,C=null,R=null,w=new Ot(0,0,0),A=0,S=!1,b=null,P=null,q=null,V=null,X=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,L=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(z)[1]),E=L>=1):z.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),E=L>=2);let G=null,J={},$=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),tt=new Me().fromArray($),k=new Me().fromArray(rt);function j(Y,At,it,nt){let bt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(Y,xt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<it;kt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(At+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return xt}let mt={};mt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(Ws),Wt(!1),Yt(l0),Mt(i.CULL_FACE),Z(Di);function Mt(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function Dt(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Gt(Y,At){return u[Y]!==At?(i.bindFramebuffer(Y,At),u[Y]=At,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function zt(Y,At){let it=d,nt=!1;if(Y){it=f.get(At),it===void 0&&(it=[],f.set(At,it));let bt=Y.textures;if(it.length!==bt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,kt=bt.length;xt<kt;xt++)it[xt]=i.COLOR_ATTACHMENT0+xt;it.length=bt.length,nt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,nt=!0);nt&&i.drawBuffers(it)}function re(Y){return m!==Y?(i.useProgram(Y),m=Y,!0):!1}let $t={[os]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[ud]:i.FUNC_REVERSE_SUBTRACT};$t[fd]=i.MIN,$t[dd]=i.MAX;let oe={[pd]:i.ZERO,[md]:i.ONE,[xd]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[bd]:i.SRC_ALPHA_SATURATE,[yd]:i.DST_COLOR,[vd]:i.DST_ALPHA,[gd]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[Md]:i.ONE_MINUS_DST_COLOR,[_d]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[wd]:i.CONSTANT_ALPHA,[Td]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(Y,At,it,nt,bt,xt,kt,ee,fe,me){if(Y===Di){g===!0&&(Dt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),Y!==ld){if(Y!==x||me!==S){if((p!==os||_!==os)&&(i.blendEquation(i.FUNC_ADD),p=os,_=os),me)switch(Y){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ea:i.blendFunc(i.ONE,i.ONE);break;case h0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case u0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ea:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case h0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case u0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,y=null,C=null,R=null,w.set(0,0,0),A=0,x=Y,S=me}return}bt=bt||At,xt=xt||it,kt=kt||nt,(At!==p||bt!==_)&&(i.blendEquationSeparate($t[At],$t[bt]),p=At,_=bt),(it!==v||nt!==y||xt!==C||kt!==R)&&(i.blendFuncSeparate(oe[it],oe[nt],oe[xt],oe[kt]),v=it,y=nt,C=xt,R=kt),(ee.equals(w)===!1||fe!==A)&&(i.blendColor(ee.r,ee.g,ee.b,fe),w.copy(ee),A=fe),x=Y,S=!1}function te(Y,At){Y.side===Ie?Dt(i.CULL_FACE):Mt(i.CULL_FACE);let it=Y.side===an;At&&(it=!it),Wt(it),Y.blending===Bs&&Y.transparent===!1?Z(Di):Z(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let nt=Y.stencilWrite;a.setTest(nt),nt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),pe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(Y){b!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),b=Y)}function Yt(Y){Y!==od?(Mt(i.CULL_FACE),Y!==P&&(Y===l0?i.cullFace(i.BACK):Y===ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),P=Y}function Pt(Y){Y!==q&&(E&&i.lineWidth(Y),q=Y)}function pe(Y,At,it){Y?(Mt(i.POLYGON_OFFSET_FILL),(V!==At||X!==it)&&(i.polygonOffset(At,it),V=At,X=it)):Dt(i.POLYGON_OFFSET_FILL)}function Nt(Y){Y?Mt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function U(Y){Y===void 0&&(Y=i.TEXTURE0+K-1),G!==Y&&(i.activeTexture(Y),G=Y)}function T(Y,At,it){it===void 0&&(G===null?it=i.TEXTURE0+K-1:it=G);let nt=J[it];nt===void 0&&(nt={type:void 0,texture:void 0},J[it]=nt),(nt.type!==Y||nt.texture!==At)&&(G!==it&&(i.activeTexture(it),G=it),i.bindTexture(Y,At||mt[Y]),nt.type=Y,nt.texture=At)}function Q(){let Y=J[G];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function It(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qt(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Jt(Y){tt.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),tt.copy(Y))}function Ut(Y){k.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),k.copy(Y))}function ae(Y,At){let it=c.get(At);it===void 0&&(it=new WeakMap,c.set(At,it));let nt=it.get(Y);nt===void 0&&(nt=i.getUniformBlockIndex(At,Y.name),it.set(Y,nt))}function ct(Y,At){let nt=c.get(At).get(Y);l.get(At)!==nt&&(i.uniformBlockBinding(At,nt,Y.__bindingPointIndex),l.set(At,nt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,J={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,v=null,y=null,_=null,C=null,R=null,w=new Ot(0,0,0),A=0,S=!1,b=null,P=null,q=null,V=null,X=null,tt.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:Dt,bindFramebuffer:Gt,drawBuffers:zt,useProgram:re,setBlending:Z,setMaterial:te,setFlipSided:Wt,setCullFace:Yt,setLineWidth:Pt,setPolygonOffset:pe,setScissorTest:Nt,activeTexture:U,bindTexture:T,unbindTexture:Q,compressedTexImage2D:ut,compressedTexImage3D:ft,texImage2D:It,texImage3D:qt,updateUBOMapping:ae,uniformBlockBinding:ct,texStorage2D:le,texStorage3D:_t,texSubImage2D:lt,texSubImage3D:Ht,compressedTexSubImage2D:wt,compressedTexSubImage3D:Tt,scissor:Jt,viewport:Ut,reset:ce}}function au(i,t,e,n){let s=Ug(n);switch(e){case Cu:return i*t;case Iu:return i*t;case Lu:return i*t*2;case Sh:return i*t/s.components*s.byteLength;case Eh:return i*t/s.components*s.byteLength;case Du:return i*t*2/s.components*s.byteLength;case wh:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case Th:return i*t*4/s.components*s.byteLength;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(t,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case cl:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ta:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zu:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ug(i){switch(i){case mi:case Tu:return{byteLength:1,components:1};case Br:case Au:case ms:return{byteLength:2,components:1};case Mh:case bh:return{byteLength:2,components:4};case hs:case yh:case ti:return{byteLength:4,components:1};case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function kg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,T){return d?new OffscreenCanvas(U,T):ra("canvas")}function g(U,T,Q){let ut=1,ft=Nt(U);if((ft.width>Q||ft.height>Q)&&(ut=Q/Math.max(ft.width,ft.height)),ut<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let lt=Math.floor(ut*ft.width),Ht=Math.floor(ut*ft.height);u===void 0&&(u=m(lt,Ht));let wt=T?m(lt,Ht):u;return wt.width=lt,wt.height=Ht,wt.getContext("2d").drawImage(U,0,0,lt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+lt+"x"+Ht+")."),wt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),U;return U}function x(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(U,T,Q,ut,ft=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let lt=T;if(T===i.RED&&(Q===i.FLOAT&&(lt=i.R32F),Q===i.HALF_FLOAT&&(lt=i.R16F),Q===i.UNSIGNED_BYTE&&(lt=i.R8)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.R8UI),Q===i.UNSIGNED_SHORT&&(lt=i.R16UI),Q===i.UNSIGNED_INT&&(lt=i.R32UI),Q===i.BYTE&&(lt=i.R8I),Q===i.SHORT&&(lt=i.R16I),Q===i.INT&&(lt=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(lt=i.RG32F),Q===i.HALF_FLOAT&&(lt=i.RG16F),Q===i.UNSIGNED_BYTE&&(lt=i.RG8)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RG16UI),Q===i.UNSIGNED_INT&&(lt=i.RG32UI),Q===i.BYTE&&(lt=i.RG8I),Q===i.SHORT&&(lt=i.RG16I),Q===i.INT&&(lt=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),Q===i.UNSIGNED_INT&&(lt=i.RGB32UI),Q===i.BYTE&&(lt=i.RGB8I),Q===i.SHORT&&(lt=i.RGB16I),Q===i.INT&&(lt=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(lt=i.RGBA32UI),Q===i.BYTE&&(lt=i.RGBA8I),Q===i.SHORT&&(lt=i.RGBA16I),Q===i.INT&&(lt=i.RGBA32I)),T===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),T===i.RGBA){let Ht=ft?Pa:xe.getTransfer(ut);Q===i.FLOAT&&(lt=i.RGBA32F),Q===i.HALF_FLOAT&&(lt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(lt=Ht===ye?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function _(U,T){let Q;return U?T===null||T===hs||T===Ys?Q=i.DEPTH24_STENCIL8:T===ti?Q=i.DEPTH32F_STENCIL8:T===Br&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===hs||T===Ys?Q=i.DEPTH_COMPONENT24:T===ti?Q=i.DEPTH_COMPONENT32F:T===Br&&(Q=i.DEPTH_COMPONENT16),Q}function C(U,T){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==mn&&U.minFilter!==Qn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function R(U){let T=U.target;T.removeEventListener("dispose",R),A(T),T.isVideoTexture&&h.delete(T)}function w(U){let T=U.target;T.removeEventListener("dispose",w),b(T)}function A(U){let T=n.get(U);if(T.__webglInit===void 0)return;let Q=U.source,ut=f.get(Q);if(ut){let ft=ut[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&S(U),Object.keys(ut).length===0&&f.delete(Q)}n.remove(U)}function S(U){let T=n.get(U);i.deleteTexture(T.__webglTexture);let Q=U.source,ut=f.get(Q);delete ut[T.__cacheKey],o.memory.textures--}function b(U){let T=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let ft=0;ft<T.__webglFramebuffer[ut].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[ut][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[ut]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=U.textures;for(let ut=0,ft=Q.length;ut<ft;ut++){let lt=n.get(Q[ut]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(Q[ut])}n.remove(U)}let P=0;function q(){P=0}function V(){let U=P;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),P+=1,U}function X(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function K(U,T){let Q=n.get(U);if(U.isVideoTexture&&Pt(U),U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){let ut=U.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(Q,U,T);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function E(U,T){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){k(Q,U,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function L(U,T){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){k(Q,U,T);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function z(U,T){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){j(Q,U,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let G={[Mn]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},J={[mn]:i.NEAREST,[Ud]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},$={[Od]:i.NEVER,[Xd]:i.ALWAYS,[Bd]:i.LESS,[Uu]:i.LEQUAL,[Hd]:i.EQUAL,[Wd]:i.GEQUAL,[Vd]:i.GREATER,[Gd]:i.NOTEQUAL};function rt(U,T){if(T.type===ti&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Qn||T.magFilter===hc||T.magFilter===yo||T.magFilter===fi||T.minFilter===Qn||T.minFilter===hc||T.minFilter===yo||T.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,G[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,G[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,G[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,J[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===mn||T.minFilter!==yo&&T.minFilter!==fi||T.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function tt(U,T){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",R));let ut=T.source,ft=f.get(ut);ft===void 0&&(ft={},f.set(ut,ft));let lt=X(T);if(lt!==U.__cacheKey){ft[lt]===void 0&&(ft[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ft[lt].usedTimes++;let Ht=ft[U.__cacheKey];Ht!==void 0&&(ft[U.__cacheKey].usedTimes--,Ht.usedTimes===0&&S(T)),U.__cacheKey=lt,U.__webglTexture=ft[lt].texture}return Q}function k(U,T,Q){let ut=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=i.TEXTURE_3D);let ft=tt(U,T),lt=T.source;e.bindTexture(ut,U.__webglTexture,i.TEXTURE0+Q);let Ht=n.get(lt);if(lt.version!==Ht.__version||ft===!0){e.activeTexture(i.TEXTURE0+Q);let wt=xe.getPrimaries(xe.workingColorSpace),Tt=T.colorSpace===Li?null:xe.getPrimaries(T.colorSpace),le=T.colorSpace===Li||wt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let _t=g(T.image,!1,s.maxTextureSize);_t=pe(T,_t);let It=r.convert(T.format,T.colorSpace),qt=r.convert(T.type),Jt=y(T.internalFormat,It,qt,T.colorSpace,T.isVideoTexture);rt(ut,T);let Ut,ae=T.mipmaps,ct=T.isVideoTexture!==!0,ce=Ht.__version===void 0||ft===!0,Y=lt.dataReady,At=C(T,_t);if(T.isDepthTexture)Jt=_(T.format===Zs,T.type),ce&&(ct?e.texStorage2D(i.TEXTURE_2D,1,Jt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Jt,_t.width,_t.height,0,It,qt,null));else if(T.isDataTexture)if(ae.length>0){ct&&ce&&e.texStorage2D(i.TEXTURE_2D,At,Jt,ae[0].width,ae[0].height);for(let it=0,nt=ae.length;it<nt;it++)Ut=ae[it],ct?Y&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Ut.width,Ut.height,It,qt,Ut.data):e.texImage2D(i.TEXTURE_2D,it,Jt,Ut.width,Ut.height,0,It,qt,Ut.data);T.generateMipmaps=!1}else ct?(ce&&e.texStorage2D(i.TEXTURE_2D,At,Jt,_t.width,_t.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,It,qt,_t.data)):e.texImage2D(i.TEXTURE_2D,0,Jt,_t.width,_t.height,0,It,qt,_t.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Jt,ae[0].width,ae[0].height,_t.depth);for(let it=0,nt=ae.length;it<nt;it++)if(Ut=ae[it],T.format!==Dn)if(It!==null)if(ct){if(Y)if(T.layerUpdates.size>0){let bt=au(Ut.width,Ut.height,T.format,T.type);for(let xt of T.layerUpdates){let kt=Ut.data.subarray(xt*bt/Ut.data.BYTES_PER_ELEMENT,(xt+1)*bt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,xt,Ut.width,Ut.height,1,It,kt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Ut.width,Ut.height,_t.depth,It,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Jt,Ut.width,Ut.height,_t.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Ut.width,Ut.height,_t.depth,It,qt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Jt,Ut.width,Ut.height,_t.depth,0,It,qt,Ut.data)}else{ct&&ce&&e.texStorage2D(i.TEXTURE_2D,At,Jt,ae[0].width,ae[0].height);for(let it=0,nt=ae.length;it<nt;it++)Ut=ae[it],T.format!==Dn?It!==null?ct?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Ut.width,Ut.height,It,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Jt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Y&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Ut.width,Ut.height,It,qt,Ut.data):e.texImage2D(i.TEXTURE_2D,it,Jt,Ut.width,Ut.height,0,It,qt,Ut.data)}else if(T.isDataArrayTexture)if(ct){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Jt,_t.width,_t.height,_t.depth),Y)if(T.layerUpdates.size>0){let it=au(_t.width,_t.height,T.format,T.type);for(let nt of T.layerUpdates){let bt=_t.data.subarray(nt*it/_t.data.BYTES_PER_ELEMENT,(nt+1)*it/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,_t.width,_t.height,1,It,qt,bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,It,qt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,_t.width,_t.height,_t.depth,0,It,qt,_t.data);else if(T.isData3DTexture)ct?(ce&&e.texStorage3D(i.TEXTURE_3D,At,Jt,_t.width,_t.height,_t.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,It,qt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,_t.width,_t.height,_t.depth,0,It,qt,_t.data);else if(T.isFramebufferTexture){if(ce)if(ct)e.texStorage2D(i.TEXTURE_2D,At,Jt,_t.width,_t.height);else{let it=_t.width,nt=_t.height;for(let bt=0;bt<At;bt++)e.texImage2D(i.TEXTURE_2D,bt,Jt,it,nt,0,It,qt,null),it>>=1,nt>>=1}}else if(ae.length>0){if(ct&&ce){let it=Nt(ae[0]);e.texStorage2D(i.TEXTURE_2D,At,Jt,it.width,it.height)}for(let it=0,nt=ae.length;it<nt;it++)Ut=ae[it],ct?Y&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,It,qt,Ut):e.texImage2D(i.TEXTURE_2D,it,Jt,It,qt,Ut);T.generateMipmaps=!1}else if(ct){if(ce){let it=Nt(_t);e.texStorage2D(i.TEXTURE_2D,At,Jt,it.width,it.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,qt,_t)}else e.texImage2D(i.TEXTURE_2D,0,Jt,It,qt,_t);x(T)&&p(ut),Ht.__version=lt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function j(U,T,Q){if(T.image.length!==6)return;let ut=tt(U,T),ft=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Q);let lt=n.get(ft);if(ft.version!==lt.__version||ut===!0){e.activeTexture(i.TEXTURE0+Q);let Ht=xe.getPrimaries(xe.workingColorSpace),wt=T.colorSpace===Li?null:xe.getPrimaries(T.colorSpace),Tt=T.colorSpace===Li||Ht===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let le=T.isCompressedTexture||T.image[0].isCompressedTexture,_t=T.image[0]&&T.image[0].isDataTexture,It=[];for(let nt=0;nt<6;nt++)!le&&!_t?It[nt]=g(T.image[nt],!0,s.maxCubemapSize):It[nt]=_t?T.image[nt].image:T.image[nt],It[nt]=pe(T,It[nt]);let qt=It[0],Jt=r.convert(T.format,T.colorSpace),Ut=r.convert(T.type),ae=y(T.internalFormat,Jt,Ut,T.colorSpace),ct=T.isVideoTexture!==!0,ce=lt.__version===void 0||ut===!0,Y=ft.dataReady,At=C(T,qt);rt(i.TEXTURE_CUBE_MAP,T);let it;if(le){ct&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ae,qt.width,qt.height);for(let nt=0;nt<6;nt++){it=It[nt].mipmaps;for(let bt=0;bt<it.length;bt++){let xt=it[bt];T.format!==Dn?Jt!==null?ct?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,xt.width,xt.height,Jt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,ae,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,xt.width,xt.height,Jt,Ut,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,ae,xt.width,xt.height,0,Jt,Ut,xt.data)}}}else{if(it=T.mipmaps,ct&&ce){it.length>0&&At++;let nt=Nt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ae,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(_t){ct?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,It[nt].width,It[nt].height,Jt,Ut,It[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ae,It[nt].width,It[nt].height,0,Jt,Ut,It[nt].data);for(let bt=0;bt<it.length;bt++){let kt=it[bt].image[nt].image;ct?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,kt.width,kt.height,Jt,Ut,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,ae,kt.width,kt.height,0,Jt,Ut,kt.data)}}else{ct?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Jt,Ut,It[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ae,Jt,Ut,It[nt]);for(let bt=0;bt<it.length;bt++){let xt=it[bt];ct?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,Jt,Ut,xt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,ae,Jt,Ut,xt.image[nt])}}}x(T)&&p(i.TEXTURE_CUBE_MAP),lt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function mt(U,T,Q,ut,ft,lt){let Ht=r.convert(Q.format,Q.colorSpace),wt=r.convert(Q.type),Tt=y(Q.internalFormat,Ht,wt,Q.colorSpace),le=n.get(T),_t=n.get(Q);if(_t.__renderTarget=T,!le.__hasExternalTextures){let It=Math.max(1,T.width>>lt),qt=Math.max(1,T.height>>lt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,lt,Tt,It,qt,T.depth,0,Ht,wt,null):e.texImage2D(ft,lt,Tt,It,qt,0,Ht,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Yt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ft,_t.__webglTexture,0,Wt(T)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ft,_t.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(U,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){let ut=T.depthTexture,ft=ut&&ut.isDepthTexture?ut.type:null,lt=_(T.stencilBuffer,ft),Ht=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=Wt(T);Yt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,lt,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,lt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,lt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,U)}else{let ut=T.textures;for(let ft=0;ft<ut.length;ft++){let lt=ut[ft],Ht=r.convert(lt.format,lt.colorSpace),wt=r.convert(lt.type),Tt=y(lt.internalFormat,Ht,wt,lt.colorSpace),le=Wt(T);Q&&Yt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Tt,T.width,T.height):Yt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=n.get(T.depthTexture);ut.__renderTarget=T,(!ut.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),K(T.depthTexture,0);let ft=ut.__webglTexture,lt=Wt(T);if(T.depthTexture.format===Hs)Yt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(T.depthTexture.format===Zs)Yt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Gt(U){let T=n.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let ut=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",ft)};ut.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=ut}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Dt(T.__webglFramebuffer,U)}else if(Q){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=i.createRenderbuffer(),Mt(T.__webglDepthbuffer[ut],U,!1);else{let ft=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=T.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Mt(T.__webglDepthbuffer,U,!1);else{let ut=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(U,T,Q){let ut=n.get(U);T!==void 0&&mt(ut.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Gt(U)}function re(U){let T=U.texture,Q=n.get(U),ut=n.get(T);U.addEventListener("dispose",w);let ft=U.textures,lt=U.isWebGLCubeRenderTarget===!0,Ht=ft.length>1;if(Ht||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=T.version,o.memory.textures++),lt){Q.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[wt]=[];for(let Tt=0;Tt<T.mipmaps.length;Tt++)Q.__webglFramebuffer[wt][Tt]=i.createFramebuffer()}else Q.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let wt=0;wt<T.mipmaps.length;wt++)Q.__webglFramebuffer[wt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let wt=0,Tt=ft.length;wt<Tt;wt++){let le=n.get(ft[wt]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Yt(U)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let wt=0;wt<ft.length;wt++){let Tt=ft[wt];Q.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[wt]);let le=r.convert(Tt.format,Tt.colorSpace),_t=r.convert(Tt.type),It=y(Tt.internalFormat,le,_t,Tt.colorSpace,U.isXRRenderTarget===!0),qt=Wt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,It,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),rt(i.TEXTURE_CUBE_MAP,T);for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)mt(Q.__webglFramebuffer[wt][Tt],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Tt);else mt(Q.__webglFramebuffer[wt],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);x(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let wt=0,Tt=ft.length;wt<Tt;wt++){let le=ft[wt],_t=n.get(le);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),rt(i.TEXTURE_2D,le),mt(Q.__webglFramebuffer,U,le,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),x(le)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(wt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,ut.__webglTexture),rt(wt,T),T.mipmaps&&T.mipmaps.length>0)for(let Tt=0;Tt<T.mipmaps.length;Tt++)mt(Q.__webglFramebuffer[Tt],U,T,i.COLOR_ATTACHMENT0,wt,Tt);else mt(Q.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,wt,0);x(T)&&p(wt),e.unbindTexture()}U.depthBuffer&&Gt(U)}function $t(U){let T=U.textures;for(let Q=0,ut=T.length;Q<ut;Q++){let ft=T[Q];if(x(ft)){let lt=v(U),Ht=n.get(ft).__webglTexture;e.bindTexture(lt,Ht),p(lt),e.unbindTexture()}}}let oe=[],Z=[];function te(U){if(U.samples>0){if(Yt(U)===!1){let T=U.textures,Q=U.width,ut=U.height,ft=i.COLOR_BUFFER_BIT,lt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(U),wt=T.length>1;if(wt)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Tt]);let le=n.get(T[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,Q,ut,0,0,Q,ut,ft,i.NEAREST),l===!0&&(oe.length=0,Z.length=0,oe.push(i.COLOR_ATTACHMENT0+Tt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(oe.push(lt),Z.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Tt]);let le=n.get(T[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Wt(U){return Math.min(s.maxSamples,U.samples)}function Yt(U){let T=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pt(U){let T=o.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function pe(U,T){let Q=U.colorSpace,ut=U.format,ft=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==er&&Q!==Li&&(xe.getTransfer(Q)===ye?(ut!==Dn||ft!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}function Nt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=q,this.setTexture2D=K,this.setTexture2DArray=E,this.setTexture3D=L,this.setTextureCube=z,this.rebindTextures=zt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Yt}function Ng(i,t){function e(n,s=Li){let r,o=xe.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===Mh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.BYTE;if(n===Au)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===yh)return i.INT;if(n===hs)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===ms)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===Dn)return i.RGBA;if(n===Iu)return i.LUMINANCE;if(n===Lu)return i.LUMINANCE_ALPHA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===Sh)return i.RED;if(n===Eh)return i.RED_INTEGER;if(n===Du)return i.RG;if(n===wh)return i.RG_INTEGER;if(n===Th)return i.RGBA_INTEGER;if(n===Jo||n===Ko||n===jo||n===Qo)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===ll||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===ll)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===xl||n===gl||n===vl||n===_l||n===yl||n===Ml||n===bl||n===Sl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ta)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zu||n===Al||n===Rl||n===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wl=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ie=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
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

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ei({vertexShader:Og,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new gt(new be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=new Xl,x=e.getContextAttributes(),p=null,v=null,y=[],_=[],C=new Lt,R=null,w=new Ye;w.viewport=new Me;let A=new Ye;A.viewport=new Me;let S=[w,A],b=new Wl,P=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=y[k];return j===void 0&&(j=new Nr,y[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=y[k];return j===void 0&&(j=new Nr,y[k]=j),j.getGripSpace()},this.getHand=function(k){let j=y[k];return j===void 0&&(j=new Nr,y[k]=j),j.getHandSpace()};function V(k){let j=_.indexOf(k.inputSource);if(j===-1)return;let mt=y[j];mt!==void 0&&(mt.update(k.inputSource,k.frame,c||o),mt.dispatchEvent({type:k.type,data:k.inputSource}))}function X(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",K);for(let k=0;k<y.length;k++){let j=_[k];j!==null&&(_[k]=null,y[k].disconnect(j))}P=null,q=null,g.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",X),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new zn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let j=null,mt=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=x.stencil?Zs:Hs,mt=x.stencil?Ys:hs);let Dt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new zn(f.textureWidth,f.textureHeight,{format:Dn,type:mi,depthTexture:new pa(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(k){for(let j=0;j<k.removed.length;j++){let mt=k.removed[j],Mt=_.indexOf(mt);Mt>=0&&(_[Mt]=null,y[Mt].disconnect(mt))}for(let j=0;j<k.added.length;j++){let mt=k.added[j],Mt=_.indexOf(mt);if(Mt===-1){for(let Gt=0;Gt<y.length;Gt++)if(Gt>=_.length){_.push(mt),Mt=Gt;break}else if(_[Gt]===null){_[Gt]=mt,Mt=Gt;break}if(Mt===-1)break}let Dt=y[Mt];Dt&&Dt.connect(mt)}}let E=new O,L=new O;function z(k,j,mt){E.setFromMatrixPosition(j.matrixWorld),L.setFromMatrixPosition(mt.matrixWorld);let Mt=E.distanceTo(L),Dt=j.projectionMatrix.elements,Gt=mt.projectionMatrix.elements,zt=Dt[14]/(Dt[10]-1),re=Dt[14]/(Dt[10]+1),$t=(Dt[9]+1)/Dt[5],oe=(Dt[9]-1)/Dt[5],Z=(Dt[8]-1)/Dt[0],te=(Gt[8]+1)/Gt[0],Wt=zt*Z,Yt=zt*te,Pt=Mt/(-Z+te),pe=Pt*-Z;if(j.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(pe),k.translateZ(Pt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Dt[10]===-1)k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Nt=zt+Pt,U=re+Pt,T=Wt-pe,Q=Yt+(Mt-pe),ut=$t*re/U*Nt,ft=oe*re/U*Nt;k.projectionMatrix.makePerspective(T,Q,ut,ft,Nt,U),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function G(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let j=k.near,mt=k.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),b.near=A.near=w.near=j,b.far=A.far=w.far=mt,(P!==b.near||q!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,q=b.far),w.layers.mask=k.layers.mask|2,A.layers.mask=k.layers.mask|4,b.layers.mask=w.layers.mask|A.layers.mask;let Mt=k.parent,Dt=b.cameras;G(b,Mt);for(let Gt=0;Gt<Dt.length;Gt++)G(Dt[Gt],Mt);Dt.length===2?z(b,w,A):b.projectionMatrix.copy(w.projectionMatrix),J(k,b,Mt)};function J(k,j,mt){mt===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(mt.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=sa*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let $=null;function rt(k,j){if(h=j.getViewerPose(c||o),m=j,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Mt=!1;mt.length!==b.cameras.length&&(b.cameras.length=0,Mt=!0);for(let Gt=0;Gt<mt.length;Gt++){let zt=mt[Gt],re=null;if(d!==null)re=d.getViewport(zt);else{let oe=u.getViewSubImage(f,zt);re=oe.viewport,Gt===0&&(t.setRenderTargetTextures(v,oe.colorTexture,f.ignoreDepthValues?void 0:oe.depthStencilTexture),t.setRenderTarget(v))}let $t=S[Gt];$t===void 0&&($t=new Ye,$t.layers.enable(Gt),$t.viewport=new Me,S[Gt]=$t),$t.matrix.fromArray(zt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(zt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(re.x,re.y,re.width,re.height),Gt===0&&(b.matrix.copy($t.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Mt===!0&&b.cameras.push($t)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Gt=u.getDepthInformation(mt[0]);Gt&&Gt.isValid&&Gt.texture&&g.init(t,Gt,s.renderState)}}for(let mt=0;mt<y.length;mt++){let Mt=_[mt],Dt=y[mt];Mt!==null&&Dt!==void 0&&Dt.update(Mt,j,c||o)}$&&$(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let tt=new Ou;tt.setAnimationLoop(rt),this.setAnimationLoop=function(k){$=k},this.dispose=function(){}}},ss=new We,Hg=new St;function Vg(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Fu(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,_)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,v,y):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===an&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===an&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(x.envMap.value=y,ss.copy(_),ss.x*=-1,ss.y*=-1,ss.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),x.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(ss)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,v,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=y*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,v){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let v=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",x));let C=y.program;n.updateUBOMapping(v,C);let R=t.render.frame;r[v.id]!==R&&(f(v),r[v.id]=R)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),C=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,w=_.length;R<w;R++){let A=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,b=A.length;S<b;S++){let P=A[S];if(d(P,R,S,C)===!0){let q=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],X=0;for(let K=0;K<V.length;K++){let E=V[K],L=g(E);typeof E=="number"||typeof E=="boolean"?(P.__data[0]=E,i.bufferSubData(i.UNIFORM_BUFFER,q+X,P.__data)):E.isMatrix3?(P.__data[0]=E.elements[0],P.__data[1]=E.elements[1],P.__data[2]=E.elements[2],P.__data[3]=0,P.__data[4]=E.elements[3],P.__data[5]=E.elements[4],P.__data[6]=E.elements[5],P.__data[7]=0,P.__data[8]=E.elements[6],P.__data[9]=E.elements[7],P.__data[10]=E.elements[8],P.__data[11]=0):(E.toArray(P.__data,X),X+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,C){let R=v.value,w=y+"_"+_;if(C[w]===void 0)return typeof R=="number"||typeof R=="boolean"?C[w]=R:C[w]=R.clone(),!0;{let A=C[w];if(typeof R=="number"||typeof R=="boolean"){if(A!==R)return C[w]=R,!0}else if(A.equals(R)===!1)return A.copy(R),!0}return!1}function m(v){let y=v.uniforms,_=0,C=16;for(let w=0,A=y.length;w<A;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,P=S.length;b<P;b++){let q=S[b],V=Array.isArray(q.value)?q.value:[q.value];for(let X=0,K=V.length;X<K;X++){let E=V[X],L=g(E),z=_%C,G=z%L.boundary,J=z+G;_+=G,J!==0&&C-J<L.storage&&(_+=C-J),q.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=_,_+=L.storage}}}let R=_%C;return R>0&&(_+=C-R),v.__size=_,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function x(v){let y=v.target;y.removeEventListener("dispose",x);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ma=class{constructor(t={}){let{canvas:e=Yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=de,this.toneMapping=zi,this.toneMappingExposure=1;let _=this,C=!1,R=0,w=0,A=null,S=-1,b=null,P=new Me,q=new Me,V=null,X=new Ot(0),K=0,E=e.width,L=e.height,z=1,G=null,J=null,$=new Me(0,0,E,L),rt=new Me(0,0,E,L),tt=!1,k=new Vr,j=!1,mt=!1,Mt=new St,Dt=new St,Gt=new O,zt=new Me,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function oe(){return A===null?z:1}let Z=n;function te(M,D){return e.getContext(M,D)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${gh}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),Z===null){let D="webgl2";if(Z=te(D,M),Z===null)throw te(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Wt,Yt,Pt,pe,Nt,U,T,Q,ut,ft,lt,Ht,wt,Tt,le,_t,It,qt,Jt,Ut,ae,ct,ce,Y;function At(){Wt=new rx(Z),Wt.init(),ct=new Ng(Z,Wt),Yt=new Q1(Z,Wt,t,ct),Pt=new zg(Z,Wt),Yt.reverseDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),pe=new cx(Z),Nt=new Mg,U=new kg(Z,Wt,Pt,Nt,Yt,ct,pe),T=new ex(_),Q=new sx(_),ut=new mp(Z),ce=new K1(Z,ut),ft=new ox(Z,ut,pe,ce),lt=new hx(Z,ft,ut,pe),Jt=new lx(Z,Yt,U),_t=new tx(Nt),Ht=new yg(_,T,Q,Wt,Yt,ce,_t),wt=new Vg(_,Nt),Tt=new Sg,le=new Cg(Wt),qt=new J1(_,T,Q,Pt,lt,d,l),It=new Lg(_,lt,Yt),Y=new Gg(Z,pe,Yt,Pt),Ut=new j1(Z,Wt,pe),ae=new ax(Z,Wt,pe),pe.programs=Ht.programs,_.capabilities=Yt,_.extensions=Wt,_.properties=Nt,_.renderLists=Tt,_.shadowMap=It,_.state=Pt,_.info=pe}At();let it=new ql(_,Z);this.xr=it,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let M=Wt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Wt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(M){M!==void 0&&(z=M,this.setSize(E,L,!1))},this.getSize=function(M){return M.set(E,L)},this.setSize=function(M,D,N=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=M,L=D,e.width=Math.floor(M*z),e.height=Math.floor(D*z),N===!0&&(e.style.width=M+"px",e.style.height=D+"px"),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(E*z,L*z).floor()},this.setDrawingBufferSize=function(M,D,N){E=M,L=D,z=N,e.width=Math.floor(M*N),e.height=Math.floor(D*N),this.setViewport(0,0,M,D)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy($)},this.setViewport=function(M,D,N,H){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,D,N,H),Pt.viewport(P.copy($).multiplyScalar(z).round())},this.getScissor=function(M){return M.copy(rt)},this.setScissor=function(M,D,N,H){M.isVector4?rt.set(M.x,M.y,M.z,M.w):rt.set(M,D,N,H),Pt.scissor(q.copy(rt).multiplyScalar(z).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(M){Pt.setScissorTest(tt=M)},this.setOpaqueSort=function(M){G=M},this.setTransparentSort=function(M){J=M},this.getClearColor=function(M){return M.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor.apply(qt,arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha.apply(qt,arguments)},this.clear=function(M=!0,D=!0,N=!0){let H=0;if(M){let F=!1;if(A!==null){let st=A.texture.format;F=st===Th||st===wh||st===Eh}if(F){let st=A.texture.type,ht=st===mi||st===hs||st===Br||st===Ys||st===Mh||st===bh,dt=qt.getClearColor(),yt=qt.getClearAlpha(),Rt=dt.r,Et=dt.g,pt=dt.b;ht?(m[0]=Rt,m[1]=Et,m[2]=pt,m[3]=yt,Z.clearBufferuiv(Z.COLOR,0,m)):(g[0]=Rt,g[1]=Et,g[2]=pt,g[3]=yt,Z.clearBufferiv(Z.COLOR,0,g))}else H|=Z.COLOR_BUFFER_BIT}D&&(H|=Z.DEPTH_BUFFER_BIT),N&&(H|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Tt.dispose(),le.dispose(),Nt.dispose(),T.dispose(),Q.dispose(),lt.dispose(),ce.dispose(),Y.dispose(),Ht.dispose(),it.dispose(),it.removeEventListener("sessionstart",yr),it.removeEventListener("sessionend",Mr),Jn.stop()};function nt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let M=pe.autoReset,D=It.enabled,N=It.autoUpdate,H=It.needsUpdate,F=It.type;At(),pe.autoReset=M,It.enabled=D,It.autoUpdate=N,It.needsUpdate=H,It.type=F}function xt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function kt(M){let D=M.target;D.removeEventListener("dispose",kt),ee(D)}function ee(M){fe(M),Nt.remove(M)}function fe(M){let D=Nt.get(M).programs;D!==void 0&&(D.forEach(function(N){Ht.releaseProgram(N)}),M.isShaderMaterial&&Ht.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,N,H,F,st){D===null&&(D=re);let ht=F.isMesh&&F.matrixWorld.determinant()<0,dt=W(M,D,N,H,F);Pt.setMaterial(H,ht);let yt=N.index,Rt=1;if(H.wireframe===!0){if(yt=ft.getWireframeAttribute(N),yt===void 0)return;Rt=2}let Et=N.drawRange,pt=N.attributes.position,Zt=Et.start*Rt,jt=(Et.start+Et.count)*Rt;st!==null&&(Zt=Math.max(Zt,st.start*Rt),jt=Math.min(jt,(st.start+st.count)*Rt)),yt!==null?(Zt=Math.max(Zt,0),jt=Math.min(jt,yt.count)):pt!=null&&(Zt=Math.max(Zt,0),jt=Math.min(jt,pt.count));let he=jt-Zt;if(he<0||he===1/0)return;ce.setup(F,H,dt,N,yt);let Xt,Kt=Ut;if(yt!==null&&(Xt=ut.get(yt),Kt=ae,Kt.setIndex(Xt)),F.isMesh)H.wireframe===!0?(Pt.setLineWidth(H.wireframeLinewidth*oe()),Kt.setMode(Z.LINES)):Kt.setMode(Z.TRIANGLES);else if(F.isLine){let Ft=H.linewidth;Ft===void 0&&(Ft=1),Pt.setLineWidth(Ft*oe()),F.isLineSegments?Kt.setMode(Z.LINES):F.isLineLoop?Kt.setMode(Z.LINE_LOOP):Kt.setMode(Z.LINE_STRIP)}else F.isPoints?Kt.setMode(Z.POINTS):F.isSprite&&Kt.setMode(Z.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Kt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ft=F._multiDrawStarts,Rn=F._multiDrawCounts,_e=F._multiDrawCount,Cn=yt?ut.get(yt).bytesPerElement:1,bs=Nt.get(H).currentProgram.getUniforms();for(let fn=0;fn<_e;fn++)bs.setValue(Z,"_gl_DrawID",fn),Kt.render(Ft[fn]/Cn,Rn[fn])}else if(F.isInstancedMesh)Kt.renderInstances(Zt,he,F.count);else if(N.isInstancedBufferGeometry){let Ft=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Rn=Math.min(N.instanceCount,Ft);Kt.renderInstances(Zt,he,Rn)}else Kt.render(Zt,he)};function me(M,D,N){M.transparent===!0&&M.side===Ie&&M.forceSinglePass===!1?(M.side=an,M.needsUpdate=!0,Sr(M,D,N),M.side=ki,M.needsUpdate=!0,Sr(M,D,N),M.side=Ie):Sr(M,D,N)}this.compile=function(M,D,N=null){N===null&&(N=M),p=le.get(N),p.init(D),y.push(p),N.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),M!==N&&M.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let H=new Set;return M.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let st=F.material;if(st)if(Array.isArray(st))for(let ht=0;ht<st.length;ht++){let dt=st[ht];me(dt,N,F),H.add(dt)}else me(st,N,F),H.add(st)}),y.pop(),p=null,H},this.compileAsync=function(M,D,N=null){let H=this.compile(M,D,N);return new Promise(F=>{function st(){if(H.forEach(function(ht){Nt.get(ht).currentProgram.isReady()&&H.delete(ht)}),H.size===0){F(M);return}setTimeout(st,10)}Wt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let rn=null;function An(M){rn&&rn(M)}function yr(){Jn.stop()}function Mr(){Jn.start()}let Jn=new Ou;Jn.setAnimationLoop(An),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(M){rn=M,it.setAnimationLoop(M),M===null?Jn.stop():Jn.start()},it.addEventListener("sessionstart",yr),it.addEventListener("sessionend",Mr),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,D,A),p=le.get(M,y.length),p.init(D),y.push(p),Dt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),k.setFromProjectionMatrix(Dt),mt=this.localClippingEnabled,j=_t.init(this.clippingPlanes,mt),x=Tt.get(M,v.length),x.init(),v.push(x),it.enabled===!0&&it.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&Si(st,D,-1/0,_.sortObjects)}Si(M,D,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(G,J),$t=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,$t&&qt.addToRenderList(x,M),this.info.render.frame++,j===!0&&_t.beginShadows();let N=p.state.shadowsArray;It.render(N,M,D),j===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=x.opaque,F=x.transmissive;if(p.setupLights(),D.isArrayCamera){let st=D.cameras;if(F.length>0)for(let ht=0,dt=st.length;ht<dt;ht++){let yt=st[ht];_o(H,F,M,yt)}$t&&qt.render(M);for(let ht=0,dt=st.length;ht<dt;ht++){let yt=st[ht];vo(x,M,yt,yt.viewport)}}else F.length>0&&_o(H,F,M,D),$t&&qt.render(M),vo(x,M,D);A!==null&&(U.updateMultisampleRenderTarget(A),U.updateRenderTargetMipmap(A)),M.isScene===!0&&M.onAfterRender(_,M,D),ce.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],j===!0&&_t.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function Si(M,D,N,H){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)N=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||k.intersectsSprite(M)){H&&zt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Dt);let ht=lt.update(M),dt=M.material;dt.visible&&x.push(M,ht,dt,N,zt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||k.intersectsObject(M))){let ht=lt.update(M),dt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),zt.copy(M.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),zt.copy(ht.boundingSphere.center)),zt.applyMatrix4(M.matrixWorld).applyMatrix4(Dt)),Array.isArray(dt)){let yt=ht.groups;for(let Rt=0,Et=yt.length;Rt<Et;Rt++){let pt=yt[Rt],Zt=dt[pt.materialIndex];Zt&&Zt.visible&&x.push(M,ht,Zt,N,zt.z,pt)}}else dt.visible&&x.push(M,ht,dt,N,zt.z,null)}}let st=M.children;for(let ht=0,dt=st.length;ht<dt;ht++)Si(st[ht],D,N,H)}function vo(M,D,N,H){let F=M.opaque,st=M.transmissive,ht=M.transparent;p.setupLightsView(N),j===!0&&_t.setGlobalState(_.clippingPlanes,N),H&&Pt.viewport(P.copy(H)),F.length>0&&Ms(F,D,N),st.length>0&&Ms(st,D,N),ht.length>0&&Ms(ht,D,N),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function _o(M,D,N,H){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new zn(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?ms:mi,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let st=p.state.transmissionRenderTarget[H.id],ht=H.viewport||P;st.setSize(ht.z,ht.w);let dt=_.getRenderTarget();_.setRenderTarget(st),_.getClearColor(X),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),$t&&qt.render(N);let yt=_.toneMapping;_.toneMapping=zi;let Rt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),j===!0&&_t.setGlobalState(_.clippingPlanes,H),Ms(M,N,H),U.updateMultisampleRenderTarget(st),U.updateRenderTargetMipmap(st),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let pt=0,Zt=D.length;pt<Zt;pt++){let jt=D[pt],he=jt.object,Xt=jt.geometry,Kt=jt.material,Ft=jt.group;if(Kt.side===Ie&&he.layers.test(H.layers)){let Rn=Kt.side;Kt.side=an,Kt.needsUpdate=!0,br(he,N,H,Xt,Kt,Ft),Kt.side=Rn,Kt.needsUpdate=!0,Et=!0}}Et===!0&&(U.updateMultisampleRenderTarget(st),U.updateRenderTargetMipmap(st))}_.setRenderTarget(dt),_.setClearColor(X,K),Rt!==void 0&&(H.viewport=Rt),_.toneMapping=yt}function Ms(M,D,N){let H=D.isScene===!0?D.overrideMaterial:null;for(let F=0,st=M.length;F<st;F++){let ht=M[F],dt=ht.object,yt=ht.geometry,Rt=H===null?ht.material:H,Et=ht.group;dt.layers.test(N.layers)&&br(dt,D,N,yt,Rt,Et)}}function br(M,D,N,H,F,st){M.onBeforeRender(_,D,N,H,F,st),M.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),F.onBeforeRender(_,D,N,H,M,st),F.transparent===!0&&F.side===Ie&&F.forceSinglePass===!1?(F.side=an,F.needsUpdate=!0,_.renderBufferDirect(N,D,H,F,M,st),F.side=ki,F.needsUpdate=!0,_.renderBufferDirect(N,D,H,F,M,st),F.side=Ie):_.renderBufferDirect(N,D,H,F,M,st),M.onAfterRender(_,D,N,H,F,st)}function Sr(M,D,N){D.isScene!==!0&&(D=re);let H=Nt.get(M),F=p.state.lights,st=p.state.shadowsArray,ht=F.state.version,dt=Ht.getParameters(M,F.state,st,D,N),yt=Ht.getProgramCacheKey(dt),Rt=H.programs;H.environment=M.isMeshStandardMaterial?D.environment:null,H.fog=D.fog,H.envMap=(M.isMeshStandardMaterial?Q:T).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",kt),Rt=new Map,H.programs=Rt);let Et=Rt.get(yt);if(Et!==void 0){if(H.currentProgram===Et&&H.lightsStateVersion===ht)return B(M,dt),Et}else dt.uniforms=Ht.getUniforms(M),M.onBeforeCompile(dt,_),Et=Ht.acquireProgram(dt,yt),Rt.set(yt,Et),H.uniforms=dt.uniforms;let pt=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(pt.clippingPlanes=_t.uniform),B(M,dt),H.needsLights=et(M),H.lightsStateVersion=ht,H.needsLights&&(pt.ambientLightColor.value=F.state.ambient,pt.lightProbe.value=F.state.probe,pt.directionalLights.value=F.state.directional,pt.directionalLightShadows.value=F.state.directionalShadow,pt.spotLights.value=F.state.spot,pt.spotLightShadows.value=F.state.spotShadow,pt.rectAreaLights.value=F.state.rectArea,pt.ltc_1.value=F.state.rectAreaLTC1,pt.ltc_2.value=F.state.rectAreaLTC2,pt.pointLights.value=F.state.point,pt.pointLightShadows.value=F.state.pointShadow,pt.hemisphereLights.value=F.state.hemi,pt.directionalShadowMap.value=F.state.directionalShadowMap,pt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,pt.spotShadowMap.value=F.state.spotShadowMap,pt.spotLightMatrix.value=F.state.spotLightMatrix,pt.spotLightMap.value=F.state.spotLightMap,pt.pointShadowMap.value=F.state.pointShadowMap,pt.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Et,H.uniformsList=null,Et}function I(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Gs.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function B(M,D){let N=Nt.get(M);N.outputColorSpace=D.outputColorSpace,N.batching=D.batching,N.batchingColor=D.batchingColor,N.instancing=D.instancing,N.instancingColor=D.instancingColor,N.instancingMorph=D.instancingMorph,N.skinning=D.skinning,N.morphTargets=D.morphTargets,N.morphNormals=D.morphNormals,N.morphColors=D.morphColors,N.morphTargetsCount=D.morphTargetsCount,N.numClippingPlanes=D.numClippingPlanes,N.numIntersection=D.numClipIntersection,N.vertexAlphas=D.vertexAlphas,N.vertexTangents=D.vertexTangents,N.toneMapping=D.toneMapping}function W(M,D,N,H,F){D.isScene!==!0&&(D=re),U.resetTextureUnits();let st=D.fog,ht=H.isMeshStandardMaterial?D.environment:null,dt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:er,yt=(H.isMeshStandardMaterial?Q:T).get(H.envMap||ht),Rt=H.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Et=!!N.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),pt=!!N.morphAttributes.position,Zt=!!N.morphAttributes.normal,jt=!!N.morphAttributes.color,he=zi;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(he=_.toneMapping);let Xt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Kt=Xt!==void 0?Xt.length:0,Ft=Nt.get(H),Rn=p.state.lights;if(j===!0&&(mt===!0||M!==b)){let _n=M===b&&H.id===S;_t.setState(H,M,_n)}let _e=!1;H.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Rn.state.version||Ft.outputColorSpace!==dt||F.isBatchedMesh&&Ft.batching===!1||!F.isBatchedMesh&&Ft.batching===!0||F.isBatchedMesh&&Ft.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ft.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ft.instancing===!1||!F.isInstancedMesh&&Ft.instancing===!0||F.isSkinnedMesh&&Ft.skinning===!1||!F.isSkinnedMesh&&Ft.skinning===!0||F.isInstancedMesh&&Ft.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ft.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ft.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ft.instancingMorph===!1&&F.morphTexture!==null||Ft.envMap!==yt||H.fog===!0&&Ft.fog!==st||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==_t.numPlanes||Ft.numIntersection!==_t.numIntersection)||Ft.vertexAlphas!==Rt||Ft.vertexTangents!==Et||Ft.morphTargets!==pt||Ft.morphNormals!==Zt||Ft.morphColors!==jt||Ft.toneMapping!==he||Ft.morphTargetsCount!==Kt)&&(_e=!0):(_e=!0,Ft.__version=H.version);let Cn=Ft.currentProgram;_e===!0&&(Cn=Sr(H,D,F));let bs=!1,fn=!1,Er=!1,Te=Cn.getUniforms(),Kn=Ft.uniforms;if(Pt.useProgram(Cn.program)&&(bs=!0,fn=!0,Er=!0),H.id!==S&&(S=H.id,fn=!0),bs||b!==M){Pt.buffers.depth.getReversed()?(Mt.copy(M.projectionMatrix),$d(Mt),Jd(Mt),Te.setValue(Z,"projectionMatrix",Mt)):Te.setValue(Z,"projectionMatrix",M.projectionMatrix),Te.setValue(Z,"viewMatrix",M.matrixWorldInverse);let Ei=Te.map.cameraPosition;Ei!==void 0&&Ei.setValue(Z,Gt.setFromMatrixPosition(M.matrixWorld)),Yt.logarithmicDepthBuffer&&Te.setValue(Z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Te.setValue(Z,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,fn=!0,Er=!0)}if(F.isSkinnedMesh){Te.setOptional(Z,F,"bindMatrix"),Te.setOptional(Z,F,"bindMatrixInverse");let _n=F.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Te.setValue(Z,"boneTexture",_n.boneTexture,U))}F.isBatchedMesh&&(Te.setOptional(Z,F,"batchingTexture"),Te.setValue(Z,"batchingTexture",F._matricesTexture,U),Te.setOptional(Z,F,"batchingIdTexture"),Te.setValue(Z,"batchingIdTexture",F._indirectTexture,U),Te.setOptional(Z,F,"batchingColorTexture"),F._colorsTexture!==null&&Te.setValue(Z,"batchingColorTexture",F._colorsTexture,U));let wr=N.morphAttributes;if((wr.position!==void 0||wr.normal!==void 0||wr.color!==void 0)&&Jt.update(F,N,Cn),(fn||Ft.receiveShadow!==F.receiveShadow)&&(Ft.receiveShadow=F.receiveShadow,Te.setValue(Z,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Kn.envMap.value=yt,Kn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&D.environment!==null&&(Kn.envMapIntensity.value=D.environmentIntensity),fn&&(Te.setValue(Z,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&ot(Kn,Er),st&&H.fog===!0&&wt.refreshFogUniforms(Kn,st),wt.refreshMaterialUniforms(Kn,H,z,L,p.state.transmissionRenderTarget[M.id]),Gs.upload(Z,I(Ft),Kn,U)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Gs.upload(Z,I(Ft),Kn,U),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Te.setValue(Z,"center",F.center),Te.setValue(Z,"modelViewMatrix",F.modelViewMatrix),Te.setValue(Z,"normalMatrix",F.normalMatrix),Te.setValue(Z,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let _n=H.uniformsGroups;for(let Ei=0,wi=_n.length;Ei<wi;Ei++){let c0=_n[Ei];Y.update(c0,Cn),Y.bind(c0,Cn)}}return Cn}function ot(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function et(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(M,D,N){Nt.get(M.texture).__webglTexture=D,Nt.get(M.depthTexture).__webglTexture=N;let H=Nt.get(M);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=N===void 0,H.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,D){let N=Nt.get(M);N.__webglFramebuffer=D,N.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,N=0){A=M,R=D,w=N;let H=!0,F=null,st=!1,ht=!1;if(M){let yt=Nt.get(M);if(yt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(Z.FRAMEBUFFER,null),H=!1;else if(yt.__webglFramebuffer===void 0)U.setupRenderTarget(M);else if(yt.__hasExternalTextures)U.rebindTextures(M,Nt.get(M.texture).__webglTexture,Nt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let pt=M.depthTexture;if(yt.__boundDepthTexture!==pt){if(pt!==null&&Nt.has(pt)&&(M.width!==pt.image.width||M.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(M)}}let Rt=M.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ht=!0);let Et=Nt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Et[D])?F=Et[D][N]:F=Et[D],st=!0):M.samples>0&&U.useMultisampledRTT(M)===!1?F=Nt.get(M).__webglMultisampledFramebuffer:Array.isArray(Et)?F=Et[N]:F=Et,P.copy(M.viewport),q.copy(M.scissor),V=M.scissorTest}else P.copy($).multiplyScalar(z).floor(),q.copy(rt).multiplyScalar(z).floor(),V=tt;if(Pt.bindFramebuffer(Z.FRAMEBUFFER,F)&&H&&Pt.drawBuffers(M,F),Pt.viewport(P),Pt.scissor(q),Pt.setScissorTest(V),st){let yt=Nt.get(M.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+D,yt.__webglTexture,N)}else if(ht){let yt=Nt.get(M.texture),Rt=D||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,yt.__webglTexture,N||0,Rt)}S=-1},this.readRenderTargetPixels=function(M,D,N,H,F,st,ht){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Nt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),dt){Pt.bindFramebuffer(Z.FRAMEBUFFER,dt);try{let yt=M.texture,Rt=yt.format,Et=yt.type;if(!Yt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-H&&N>=0&&N<=M.height-F&&Z.readPixels(D,N,H,F,ct.convert(Rt),ct.convert(Et),st)}finally{let yt=A!==null?Nt.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(Z.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(M,D,N,H,F,st,ht){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Nt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),dt){let yt=M.texture,Rt=yt.format,Et=yt.type;if(!Yt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=M.width-H&&N>=0&&N<=M.height-F){Pt.bindFramebuffer(Z.FRAMEBUFFER,dt);let pt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,pt),Z.bufferData(Z.PIXEL_PACK_BUFFER,st.byteLength,Z.STREAM_READ),Z.readPixels(D,N,H,F,ct.convert(Rt),ct.convert(Et),0);let Zt=A!==null?Nt.get(A).__webglFramebuffer:null;Pt.bindFramebuffer(Z.FRAMEBUFFER,Zt);let jt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Zd(Z,jt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,pt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,st),Z.deleteBuffer(pt),Z.deleteSync(jt),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,D=null,N=0){M.isTexture!==!0&&(Ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,M=arguments[1]);let H=Math.pow(2,-N),F=Math.floor(M.image.width*H),st=Math.floor(M.image.height*H),ht=D!==null?D.x:0,dt=D!==null?D.y:0;U.setTexture2D(M,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,N,0,0,ht,dt,F,st),Pt.unbindTexture()},this.copyTextureToTexture=function(M,D,N=null,H=null,F=0){M.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1],D=arguments[2],F=arguments[3]||0,N=null);let st,ht,dt,yt,Rt,Et,pt,Zt,jt,he=M.isCompressedTexture?M.mipmaps[F]:M.image;N!==null?(st=N.max.x-N.min.x,ht=N.max.y-N.min.y,dt=N.isBox3?N.max.z-N.min.z:1,yt=N.min.x,Rt=N.min.y,Et=N.isBox3?N.min.z:0):(st=he.width,ht=he.height,dt=he.depth||1,yt=0,Rt=0,Et=0),H!==null?(pt=H.x,Zt=H.y,jt=H.z):(pt=0,Zt=0,jt=0);let Xt=ct.convert(D.format),Kt=ct.convert(D.type),Ft;D.isData3DTexture?(U.setTexture3D(D,0),Ft=Z.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(U.setTexture2DArray(D,0),Ft=Z.TEXTURE_2D_ARRAY):(U.setTexture2D(D,0),Ft=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,D.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,D.unpackAlignment);let Rn=Z.getParameter(Z.UNPACK_ROW_LENGTH),_e=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Cn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),bs=Z.getParameter(Z.UNPACK_SKIP_ROWS),fn=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,he.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,he.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,yt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Rt),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Et);let Er=M.isDataArrayTexture||M.isData3DTexture,Te=D.isDataArrayTexture||D.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let Kn=Nt.get(M),wr=Nt.get(D),_n=Nt.get(Kn.__renderTarget),Ei=Nt.get(wr.__renderTarget);Pt.bindFramebuffer(Z.READ_FRAMEBUFFER,_n.__webglFramebuffer),Pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let wi=0;wi<dt;wi++)Er&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Nt.get(M).__webglTexture,F,Et+wi),M.isDepthTexture?(Te&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Nt.get(D).__webglTexture,F,jt+wi),Z.blitFramebuffer(yt,Rt,st,ht,pt,Zt,st,ht,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):Te?Z.copyTexSubImage3D(Ft,F,pt,Zt,jt+wi,yt,Rt,st,ht):Z.copyTexSubImage2D(Ft,F,pt,Zt,jt+wi,yt,Rt,st,ht);Pt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Te?M.isDataTexture||M.isData3DTexture?Z.texSubImage3D(Ft,F,pt,Zt,jt,st,ht,dt,Xt,Kt,he.data):D.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ft,F,pt,Zt,jt,st,ht,dt,Xt,he.data):Z.texSubImage3D(Ft,F,pt,Zt,jt,st,ht,dt,Xt,Kt,he):M.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,F,pt,Zt,st,ht,Xt,Kt,he.data):M.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,F,pt,Zt,he.width,he.height,Xt,he.data):Z.texSubImage2D(Z.TEXTURE_2D,F,pt,Zt,st,ht,Xt,Kt,he);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Rn),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,_e),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Cn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,bs),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,fn),F===0&&D.generateMipmaps&&Z.generateMipmap(Ft),Pt.unbindTexture()},this.copyTextureToTexture3D=function(M,D,N=null,H=null,F=0){return M.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,H=arguments[1]||null,M=arguments[2],D=arguments[3],F=arguments[4]||0),Ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,D,N,H,F)},this.initRenderTarget=function(M){Nt.get(M).__webglFramebuffer===void 0&&U.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?U.setTextureCube(M,0):M.isData3DTexture?U.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?U.setTexture2DArray(M,0):U.setTexture2D(M,0),Pt.unbindTexture()},this.resetState=function(){R=0,w=0,A=null,Pt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ln=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new We,this.environmentIntensity=1,this.environmentRotation=new We,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gr=class extends Nn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var Yl=class extends cn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=mn,h=mn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var us=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new St,cu=new St,Ho=[],lu=new Un,Wg=new St,Ir=new gt,Lr=new kn,bn=class extends gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),lu.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Lr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),t.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),cu.multiplyMatrices(n,Ns),Ir.matrixWorld=cu,Ir.raycast(t,Ho);for(let o=0,a=Ho.length;o<a;o++){let l=Ho[o];l.instanceId=r,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yl(new Float32Array(s*this.count),s,this.count,Sh,ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Wr=class extends Nn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xa=new O,ga=new O,hu=new St,Dr=new Hr,Vo=new kn,Bc=new O,uu=new O,Zl=class extends Ne{constructor(t=new ge,e=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xa.fromBufferAttribute(e,s-1),ga.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xa.distanceTo(ga);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;hu.copy(s).invert(),Dr.copy(t.ray).applyMatrix4(hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=h.getX(g),v=h.getX(g+1),y=Go(this,t,Dr,l,p,v);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(m-1),x=h.getX(d),p=Go(this,t,Dr,l,g,x);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=Go(this,t,Dr,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=Go(this,t,Dr,l,m-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Go(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(xa.fromBufferAttribute(o,s),ga.fromBufferAttribute(o,r),e.distanceSqToSegment(xa,ga,Bc,uu)>n)return;Bc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Bc);if(!(l<t.near||l>t.far))return{distance:l,point:uu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var fu=new O,du=new O,va=class extends Zl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)fu.fromBufferAttribute(e,s),du.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fu.distanceTo(du);t.setAttribute("lineDistance",new Vt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ks=class extends Nn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new St,$l=new Hr,Wo=new kn,Xo=new O,Xr=class extends Ne{constructor(t=new ge,e=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;pu.copy(s).invert(),$l.copy(t.ray).applyMatrix4(pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,g=d;m<g;m++){let x=c.getX(m);Xo.fromBufferAttribute(u,x),mu(Xo,x,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,g=d;m<g;m++)Xo.fromBufferAttribute(u,m),mu(Xo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function mu(i,t,e,n,s,r,o){let a=$l.distanceSqToPoint(i);if(a<e){let l=new O;$l.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var we=class extends cn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Lt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new O,s=[],r=[],o=[],a=new O,l=new St;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(tn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(tn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qr=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jl=class extends qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ch(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var qo=new O,Hc=new Ch,Vc=new Ch,Gc=new Ch,Kl=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Hc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,g,x),Vc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,g,x),Gc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Vc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Gc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Hc.calc(l),Vc.calc(l),Gc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Xg(i,t){let e=1-i;return e*e*t}function qg(i,t){return 2*(1-i)*i*t}function Yg(i,t){return i*i*t}function Fr(i,t,e,n){return Xg(i,t)+qg(i,e)+Yg(i,n)}function Zg(i,t){let e=1-i;return e*e*e*t}function $g(i,t){let e=1-i;return 3*e*e*i*t}function Jg(i,t){return 3*(1-i)*i*i*t}function Kg(i,t){return i*i*i*t}function Or(i,t,e,n,s){return Zg(i,t)+$g(i,e)+Jg(i,n)+Kg(i,s)}var _a=class extends Sn{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(t,s.x,r.x,o.x,a.x),Or(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jl=class extends Sn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(t,s.x,r.x,o.x,a.x),Or(t,s.y,r.y,o.y,a.y),Or(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends Sn{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ql=class extends Sn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Sn{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},th=class extends Sn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y),Fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(xu(a,l.x,c.x,h.x,u.x),xu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},gu=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:Kl,CubicBezierCurve:_a,CubicBezierCurve3:jl,EllipseCurve:qr,LineCurve:ya,LineCurve3:Ql,QuadraticBezierCurve:Ma,QuadraticBezierCurve3:th,SplineCurve:ba}),eh=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gu[s.type]().fromJSON(s))}return this}},Sa=class extends eh{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ya(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ma(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new _a(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ba(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new qr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ea=class i extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new Lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},De=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,g=[],x=n/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function v(){let _=new O,C=new O,R=0,w=(e-t)/n;for(let A=0;A<=r;A++){let S=[],b=A/r,P=b*(e-t)+t;for(let q=0;q<=s;q++){let V=q/s,X=V*l+a,K=Math.sin(X),E=Math.cos(X);C.x=P*K,C.y=-b*n+x,C.z=P*E,u.push(C.x,C.y,C.z),_.set(K,w,E).normalize(),f.push(_.x,_.y,_.z),d.push(V,1-b),S.push(m++)}g.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let b=g[S][A],P=g[S+1][A],q=g[S+1][A+1],V=g[S][A+1];(t>0||S!==0)&&(h.push(b,P,V),R+=3),(e>0||S!==r-1)&&(h.push(P,q,V),R+=3)}c.addGroup(p,R,0),p+=R}function y(_){let C=m,R=new Lt,w=new O,A=0,S=_===!0?t:e,b=_===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,x*b,0),f.push(0,b,0),d.push(.5,.5),m++;let P=m;for(let q=0;q<=s;q++){let X=q/s*l+a,K=Math.cos(X),E=Math.sin(X);w.x=S*E,w.y=x*b,w.z=S*K,u.push(w.x,w.y,w.z),f.push(0,b,0),R.x=K*.5+.5,R.y=E*.5*b+.5,d.push(R.x,R.y),m++}for(let q=0;q<s;q++){let V=C+q,X=P+q;_===!0?h.push(X,X+1,V):h.push(X+1,X,V),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yr=class extends Sa{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sa().fromJSON(s))}return this}},jg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=i2(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Zr(r,o,e,a,l,d,0),o}};function Wu(i,t,e,n,s){let r,o;if(s===p2(i,t,e,n)>0)for(r=t;r<e;r+=n)o=vu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=vu(r,i[r],i[r+1],o);return o&&La(o,o.next)&&(Jr(o),o=o.next),o}function fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(La(e,e.next)||Le(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&c2(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?t2(i,n,s,r):Qg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Jr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=e2(fs(i),t,e),Zr(i,t,e,n,s,r,2)):o===2&&n2(i,t,e,n,s,r):Zr(fs(i),t,e,n,s,r,1);break}}}function Qg(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Os(s,a,r,l,o,c,m.x,m.y)&&Le(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function t2(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Le(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,g=a>l?a>c?a:c:l>c?l:c,x=h>u?h>f?h:f:u>f?u:f,p=nh(d,m,t,e,n),v=nh(g,x,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Os(a,h,l,u,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Os(a,h,l,u,c,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Os(a,h,l,u,c,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Os(a,h,l,u,c,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function e2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!La(s,r)&&Xu(s,n,n.next,r)&&$r(s,r)&&$r(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Jr(n),Jr(n.next),n=i=r),n=n.next}while(n!==i);return fs(n)}function n2(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&u2(o,a)){let l=qu(o,a);o=fs(o,o.next),l=fs(l,l.next),Zr(o,t,e,n,s,r,0),Zr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function i2(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Wu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(h2(c));for(s.sort(s2),r=0;r<s.length;r++)e=r2(s[r],e);return e}function s2(i,t){return i.x-t.x}function r2(i,t){let e=o2(i,t);if(!e)return t;let n=qu(e,i);return fs(n,n.next),fs(e,e.next)}function o2(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Os(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),$r(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&a2(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function a2(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function c2(i,t,e,n){let s=i;do s.z===0&&(s.z=nh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,l2(s)}function l2(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function nh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function h2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Os(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function u2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!f2(i,t)&&($r(i,t)&&$r(t,i)&&d2(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||La(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function La(i,t){return i.x===t.x&&i.y===t.y}function Xu(i,t,e,n){let s=Zo(Le(i,t,e)),r=Zo(Le(i,t,n)),o=Zo(Le(e,n,i)),a=Zo(Le(e,n,t));return!!(s!==r&&o!==a||s===0&&Yo(i,e,t)||r===0&&Yo(i,n,t)||o===0&&Yo(e,i,n)||a===0&&Yo(e,t,n))}function Yo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zo(i){return i>0?1:i<0?-1:0}function f2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $r(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function d2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qu(i,t){let e=new ih(i.i,i.x,i.y),n=new ih(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function vu(i,t,e,n){let s=new ih(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function p2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_u(t),yu(n,t);let o=t.length;e.forEach(_u);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,yu(n,e[l]);let a=jg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _u(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var wa=class i extends ge{constructor(t=new Yr([new Lt(0,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Ui.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,p=m.length;x<p;x++){let v=m[x];Ui.isClockWise(v)===!0&&(m[x]=v.reverse())}let g=Ui.triangulateShape(d,m);for(let x=0,p=m.length;x<p;x++){let v=m[x];d=d.concat(v)}for(let x=0,p=d.length;x<p;x++){let v=d[x];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let x=0,p=g.length;x<p;x++){let v=g[x],y=v[0]+u,_=v[1]+u,C=v[2]+u;n.push(y,_,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return m2(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function m2(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Fn=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let R=C/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(R+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=h[p][v+1],_=h[p][v],C=h[p+1][v],R=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,R),(p!==n-1||l<Math.PI)&&d.push(_,C,R)}this.setIndex(d),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(g,3)),this.setAttribute("uv",new Vt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var js=class i extends ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,f=new O;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let g=m/s*r,x=d/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,v=(s+1)*d+m;o.push(g,x,v),o.push(x,p,v)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var se=class extends Nn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ue=class extends Nn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function $o(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function x2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sh=class extends Qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:f0,endingEnd:f0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case d0:r=t,a=2*e-n;break;case p0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case d0:o=t,l=2*n-e;break;case p0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,v=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,y=(-1-d)*x+(1.5+d)*g+.5*m,_=d*x-d*g;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+v*o[c+C]+y*o[l+C]+_*o[u+C];return r}},rh=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},oh=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$o(e,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$o(t.times,Array),values:$o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case na:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case uc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&x2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[f+m]||g!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Pl;var ds=class extends On{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=na;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends On{};ah.prototype.ValueTypeName="color";var ch=class extends On{};ch.prototype.ValueTypeName="number";var lh=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Oe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ta=class extends On{InterpolantFactoryMethodLinear(t){return new lh(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends On{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=na;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends On{};hh.prototype.ValueTypeName="vector";var uh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},g2=new uh,fh=class{constructor(t){this.manager=t!==void 0?t:g2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fh.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fi=class extends tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wc=new St,Mu=new O,bu=new O,Kr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Mu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mu),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dh=class extends Kr{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=sa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Aa=class extends tr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Su=new St,zr=new O,Xc=new O,ph=class extends Kr{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zr.setFromMatrixPosition(t.matrixWorld),n.position.copy(zr),Xc.copy(n.position),Xc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xc),n.updateMatrixWorld(),s.makeTranslation(-zr.x,-zr.y,-zr.z),Su.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Su)}},jr=class extends tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},mh=class extends Kr{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oi=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ra=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ph="\\[\\]\\.:\\/",v2=new RegExp("["+Ph+"]","g"),Ih="[^"+Ph+"]",_2="[^"+Ph.replace("\\.","")+"]",y2=/((?:WC+[\/:])*)/.source.replace("WC",Ih),M2=/(WCOD+)?/.source.replace("WCOD",_2),b2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),S2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),E2=new RegExp("^"+y2+M2+b2+S2+"$"),w2=["material","materials","bones","map"],xh=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v2,"")}static parseTrackName(t){let e=E2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=xh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gh);var Bi=new Ot,Bt=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}Bi.set(s);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Bi.r,Bi.g,Bi.b)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(t,n,s,r)}geo(t,e,n){let s=t.index?t.toNonIndexed():t;n&&(s=(s===t?t.clone():s).applyMatrix4(n));let r=s.attributes.position,o=s.attributes.normal;Bi.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(Bi.r,Bi.g,Bi.b);return this}box(t,e,n,s,r,o,a,l=0,c=0){return this.geo(new Ae(s,r,o),a,new St().makeRotationFromEuler(new We(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,s,r=6){let o=new O(...t),a=new O(...e),l=a.clone().sub(o),c=l.length();return this.geo(new De(n,n,c,r),s,new St().compose(o.add(a).multiplyScalar(.5),new Oe().setFromUnitVectors(new O(0,1,0),l.normalize()),new O(1,1,1)))}get empty(){return!this.p.length}build(){let t=new ge;return t.setAttribute("position",new Vt(this.p,3)),t.setAttribute("normal",new Vt(this.n,3)),t.setAttribute("color",new Vt(this.c,3)),t}};var Qr=12456729,xi=14869213,za=8226701,to=5857380,sr=2040356,Dh=9147030,Da=3882818,rr=7612962,T2=4936020,Yu={mass:89600,power:4e6,force:21e4,vmax:160,brake:95e3,len:16.74,bogie:4.15,wheel:.625,floor:1.66,electric:!0},A2=new se({color:9416878,transparent:!0,opacity:.24,roughness:.04,metalness:.35,depthWrite:!1}),hn=i=>i<=1.51?7.75:i<=1.8?7.75+(i-1.51)/.29*.25:i<=2.62?8:i<=3.9?8-(i-2.62)/1.28*.92:7.08-(i-3.9)/.13*1.08,Lh=i=>i<=3.5?1.47:1.47-(i-3.5)/.5*.33;function R2(){let i=new ie,t=new Bt,e=new Bt,n=new Bt,s=(E,L,z,G=[0,2.3,0])=>{let[J,$,rt]=L,tt=[$[0]-J[0],$[1]-J[1],$[2]-J[2]],k=[rt[0]-J[0],rt[1]-J[1],rt[2]-J[2]],j=[tt[1]*k[2]-tt[2]*k[1],tt[2]*k[0]-tt[0]*k[2],tt[0]*k[1]-tt[1]*k[0]];j[0]*(J[0]-G[0])+j[1]*(J[1]-G[1])+j[2]*(J[2]-G[2]*0)<0&&(L=[...L].reverse()),L.length===3?E.tri(...L,z):E.quad(...L,z)},r=E=>5.98-Math.max(0,E-1.73)*.24,o=E=>E<1.21?to:E<1.73?xi:E<3.5?Qr:Dh,a=E=>E<1.21?to:E<2.48?xi:E>=3.42&&E<3.5?Qr:za,l=E=>E<1.21?to:E<1.73?Qr:E<2.48?xi:za,c=[.93,1.21,1.51,1.73,1.8,2.48,2.62,2.67,2.74,3.42,3.45,3.5,3.72,3.9,4.03],h=10134946,u=E=>Math.min(1.14,Lh(E)-.27-.045),f=[6.35,6.89],d=1513754,m=E=>{let L=[0,2.3,0],[z,G,J]=E,$=[0,1,2].map(k=>G[k]-z[k]),rt=[0,1,2].map(k=>J[k]-z[k]),tt=[$[1]*rt[2]-$[2]*rt[1],$[2]*rt[0]-$[0]*rt[2],$[0]*rt[1]-$[1]*rt[0]];t.quad(...tt[0]*z[0]+tt[1]*(z[1]-L[1])+tt[2]*z[2]>0?[...E].reverse():E,h)},g=(E,L,z)=>{s(t,E,L),z&&m(E)};for(let E=1;E<c.length;E++)for(let L of[-1,1]){let z=c[E-1],G=c[E],J=Lh(z),$=Lh(Math.min(4,G)),rt=r(z),tt=r(G);s(t,[[L*J,z,-rt],[L*J,z,rt],[L*$,G,tt],[L*$,G,-tt]],o(z));for(let k of[-1,1]){s(t,[[L*J,z,k*rt],[L*J,z,k*6],[L*$,G,k*6],[L*$,G,k*tt]],a(z));let j=hn(z),mt=hn(G),Mt=te=>te-.11,Dt=J-.27,Gt=$-.27,zt=Math.max(6,j-.2),re=Math.max(6,mt-.2),$t=z>=2.67&&G<=3.45,oe=z>=1.73,Z=(te,Wt,Yt,Pt)=>[L*(Wt-.11*(Pt-6)/Math.max(.01,Yt-6)),te,k*Pt];for(let[te,Wt]of $t?[[[6,6],[f[0],f[0]]],[[f[1],f[1]],[zt,re]]]:[[[6,6],[zt,re]]])g([Z(z,J,zt,te[0]),Z(z,J,zt,Wt[0]),Z(G,$,re,Wt[1]),Z(G,$,re,te[1])],z>=1.21&&z<1.73?xi:a(z),oe);if(g([[L*Mt(J),z,k*zt],[L*Dt,z,k*j],[L*Gt,G,k*mt],[L*Mt($),G,k*re]],l(z),oe),oe&&m([[L*J,z,k*5.25],[L*J,z,k*6],[L*$,G,k*6],[L*$,G,k*5.25]]),z>=2.74&&G<=3.72){let te=u(z),Wt=u(G),Yt=(Pt,pe,Nt,U,T)=>{let Q=[[L*Pt[0],z+Nt*.58,k*(j+Nt*.81)],[L*Pt[1],z+Nt*.58,k*(j+Nt*.81)],[L*pe[1],G+Nt*.58,k*(mt+Nt*.81)],[L*pe[0],G+Nt*.58,k*(mt+Nt*.81)]];return s(U,Q,T,[0,2,0]),Q};m(Yt([te,Dt],[Wt,Gt],0,t,l(z))),m(Yt([0,.05],[0,.05],0,t,d)),Yt([te-.045,te+.012],[Wt-.045,Wt+.012],.012,t,d),Yt([.04,.09],[.04,.09],.012,t,d),Yt([.08,te-.04],[.08,Wt-.04],.006,n,16777215)}else L>0&&g([[-Dt,z,k*j],[Dt,z,k*j],[Gt,G,k*mt],[-Gt,G,k*mt]],l(z),oe)}}t.box(0,4.02,0,2.3,.03,12.1,Dh),t.quad([-1.47,.93,-7.6],[1.47,.93,-7.6],[1.47,.93,7.6],[-1.47,.93,7.6],sr);for(let E of[-1,1]){let L=(z,G,J,$,rt,tt,k,j=0)=>t.box(-E*z,G,E*J,$,rt,tt,k,0,j*E);t.box(0,1.64,E*6.5,2.86,.05,2.6,5918790).box(0,3.96,E*6.1,2.6,.04,1.75,13224902).box(0,2.8,E*5.24,2.9,2.35,.05,10003361),L(.95,2.6,5.28,.72,1.9,.03,7172720),L(-.35,3,5.28,.5,.35,.02,15328466),L(.36,2.03,7.42,1.86,.7,.72,1935032),L(.36,2.43,7.32,1.9,.06,.78,8079927),L(.36,2.6,7.7,1.9,.38,.05,2500906,.6),L(-.95,2.02,7.5,.72,.74,.6,10857125);for(let z of[.207,.682])L(z,2.52,7.3,.03,.16,.03,2303527),L(z,2.62,7.3,.11,.045,.045,z>.5?14180378:2303527);L(1.05,2.54,7.42,.14,.18,.14,9278098),L(.45,2.47,7.22,.36,.015,.2,15657952);for(let[z,G]of[[.62,6.3],[-.75,6]])L(z,1.86,G,.1,.36,.1,5593434),L(z,2.08,G,.48,.12,.46,2902627),L(z,2.48,G-.27,.46,.66,.1,2902627,.14),L(z,2.86,G-.33,.28,.14,.08,2902627);for(let z of[-.56,.56])L(z,3.8,6.96,.78,.16,.015,2898484,-.75)}for(let E of[-1,1])s(t,[[E*1.46,.95,-2.5],[E*1.46,.95,2.5],[E*1.46,.62,1.35],[E*1.46,.62,-1.35]],to),t.box(E*1.2,.62,0,.5,.04,2.7,sr),t.box(E*1.473,1.21,0,.03,.03,13.2,3817282);for(let E of[-1,1])for(let L=1.79;L<3.46;L+=.093)t.box(E*1.473,L,0,.022,.026,2*r(L)-.08,Qr);for(let E of[-1,1])t.box(E*1.475,3.5,0,.05,.045,13,7304568);let x=(E,L,z,G,J,$,rt)=>{t.box(E*1.487,z+J/2,L,.035,$,G+$,rt).box(E*1.487,z-J/2,L,.035,$,G+$,rt).box(E*1.487,z,L-G/2,.035,J,$,rt).box(E*1.487,z,L+G/2,.035,J,$,rt)};for(let E of[-1,1]){e.box(-1.488,2.94,E*.97,.03,.42,.84,2898753),x(-1,E*.97,2.94,.86,.44,.035,2369578),t.box(-1.482,2.94,E*4.37,.025,.5,.9,5857638);for(let L=0;L<17;L++)t.box(-1.5,2.94,E*4.37-.42+L*.0525,.022,.47,.024,10990265);x(-1,E*4.37,2.94,.92,.52,.035,9410975);for(let L of[1.45,4])e.box(1.488,3,E*L,.03,.5,1.14,2898753),x(1,E*L,3,1.16,.52,.04,2369578);for(let L of[-1,1]){t.box(L*1.487,2.13,E*4.2,.02,.58,1.46,11014166),x(L,E*4.2,2.13,1.46,.58,.018,10293269);for(let z of[-.6,.6])t.rod([L*1.49,2.38,E*4.2+z],[L*1.505,2.38,E*4.2+z],.022,8129809,8);if(E<0)for(let z=0;z<7;z++)t.box(L*1.503,1.94+z*.055,-3.75,.015,.02,.24,8129809)}}for(let E of[-1,1]){t.box(E*1.49,1.245,.05,.035,.42,1.62,xi),x(E,.05,1.245,1.64,.44,.025,3817282);for(let L of[-.6,.7])t.box(E*1.512,1.11,L,.02,.05,.12,9410975)}{let z=[1.5,3.47],G=[1.27,4.42],J=rt=>[z[0]+(G[0]-z[0])*rt,z[1]+(G[1]-z[1])*rt],$=10726318;for(let rt of[-1,1]){let tt=(k,j,mt=0)=>{let Mt=J(k);return[rt*(Mt[0]+mt),Mt[1],j*(2.2+-.16000000000000014*k)/2.2]};s(t,[tt(0,-2.2),tt(0,2.2),tt(1,2.2),tt(1,-2.2)],1382426,[0,3.9,0]);for(let[k,j]of[[0,.2],[.88,1]])s(t,[tt(k,-2.2,.025),tt(k,2.2,.025),tt(j,2.2,.025),tt(j,-2.2,.025)],$,[0,3.9,0]);for(let k=0;k<=4;k++){let j=-2.2+k*2.2/2*.985+.02;s(t,[tt(.18,j-.05,.03),tt(.18,j+.05,.03),tt(.9,j+.05,.03),tt(.9,j-.05,.03)],$,[0,3.9,0])}for(let k=0;k<9;k++){let j=J(.24+k*.075);t.box(rt*(j[0]-.005),j[1],0,.05,.016,2*2.04,5988965,0,0)}}for(let rt of[-1,1])s(t,[[-z[0],z[1],rt*2.2],[z[0],z[1],rt*2.2],[G[0],G[1],rt*2.04],[-G[0],G[1],rt*2.04]],$,[0,3.9,0]);t.box(0,G[1]+.015,0,2*G[0]+.1,.04,2*2.04+.1,$);for(let rt=-3;rt<=3;rt++)t.box(0,G[1]+.045,rt*.6,2.3,.03,.05,8291977)}for(let E of[-1,1])for(let L of[-1,1]){let z=L*6.62,G=E*1.442;t.box(G,2.17,z,.05,1,.7,xi).box(G,3.49,z,.05,.08,.7,xi);for(let J of[-.31,.31])t.box(G,3.06,z+J,.05,.78,.08,xi);x(E,z,2.6,.72,1.88,.02,5593434);for(let J of[2.68,3.44])t.box(G+E*.01,J,z,.05,.035,.57,d);for(let J of[-.268,.268])t.box(G+E*.01,3.06,z+J,.05,.79,.035,d);n.box(G,3.06,z,.008,.76,.53,16777215),t.box(G+E*.044,3.41,z,.01,.025,.54,10133667);for(let J of[-.44,.44]){t.rod([E*1.53,1.62,z+J],[E*1.53,3.12,z+J],.017,14672608);for(let $ of[1.62,3.12])t.rod([E*1.53,$,z+J],[E*1.44,$,z+J],.013,14672608,5)}t.box(G+E*.045,1.98,z+.22,.03,.03,.12,10133667);for(let J of[1.3,1.55])t.box(E*1.462,J,z,.04,.13,.42,1316375).box(E*1.475,J-.055,z,.05,.025,.42,14266911);for(let[J,$]of[[1.04,0],[.78,.02],[.5,.04]])t.box(E*(1.4+$),J,z,.2,.03,.44,2435371).box(E*(1.5+$),J,z,.012,.045,.44,14266911);for(let J of[-.23,.23])t.box(E*1.44,.76,z+J,.03,.56,.03,2435371);t.rod([E*1.1,.62,L*7.14],[E*1.42,.62,L*7.14],.21,5988708,18).rod([E*1.42,.62,L*7.14],[E*1.45,.62,L*7.14],.15,8028548,16).rod([E*1.36,.45,L*7.14],[E*1.2,.2,L*6.95],.03,2435371,7)}for(let E of[-1,1]){let L=(G,J,$)=>{let rt=2.62+1.28*J;return[G,rt+$*.58,E*(hn(rt)+$*.81)]},z=(G,J,$,rt,tt,k,j)=>s(G,[L(J,rt,k),L($,rt,k),L($,tt,k),L(J,tt,k)],j,[0,2,0]);for(let G of[-1,1]){z(t,G*.05,G*1.13,.085,.122,.012,d),z(t,G*.05,G*(u(3.72)+.01),.832,.868,.012,d);let J=L(G*.75,.05,.05),$=L(G*.35,.55,.05);t.rod(J,$,.012,sr),t.rod(L(G*.2,.2,.045),L(G*.48,.78,.045),.012,sr),t.rod([G*1.12,2.5,E*8.03],[G*.35,2.5,E*8.05],.015,14672608,7)}t.box(0,3.86,E*7.36,.52,.22,.44,10198943),t.box(0,3.99,E*7.2,.5,.05,.6,za);for(let G of[-1,1]){t.box(G*.86,1.7,E*7.93,.52,.24,.12,13225162);for(let J of[-.12,.12])t.rod([G*.86+J,1.7,E*7.97],[G*.86+J,1.7,E*8.005],.1,4869712,16)}t.box(0,1.7,E*7.93,.92,.19,.08,8129809);for(let G of[-.45,.45])t.box(G,2.42,E*8.01,.06,.1,.05,sr);t.box(0,1.08,E*7.72,2.76,.34,.14,4936021);for(let G of[-1,1])t.rod([G*.875,1.05,E*7.75],[G*.875,1.05,E*8.28],.11,Da,14),t.box(G*.875,1.05,E*8.33,.64,.36,.05,2829872),t.box(G*.875,1.05,E*8.362,.58,.3,.012,5593435);t.box(0,1.05,E*7.95,.09,.2,.42,Da),t.rod([0,1,E*8.14],[0,.58,E*8.08],.035,Da);for(let G of[-.42,.42,-.58,.58])t.rod([G,1,E*7.8],[G*1.05,.68,E*8],.03,sr,6),t.box(G,.98,E*7.82,.07,.07,.1,Math.abs(G)>.5?14200862:12854813);for(let G of[-1,1])t.box(G*.72,.42,E*7.86,1.3,.44,.04,T2,-G*E*.12,E*.22),t.box(G*.72,.215,E*7.92,1.32,.05,.05,2830129,-G*E*.12);for(let G of[-.5,-.3])t.rod([G,4.14,E*6.1],[G,4.17,E*6.5],.045,12830664,10)}let p=5909020,v=(E,L,z,G,J=.055)=>{t.rod([E,z,L],[E,G,L],J*.55,p,8);for(let $=z+.04;$<G-.02;$+=.06)t.rod([E,$,L],[E,$+.025,L],J,p,10);t.rod([E,G,L],[E,G+.03,L],J*.5,10133667,8)};for(let E of[-1,1]){for(let L of[2.5,2.85,3.2,5.35,5.75])v(.62,E*L,4.03,4.36);for(let L of[2.5,3.2])v(-.62,E*L,4.03,4.32);t.rod([.62,4.4,E*2.5],[.62,4.4,E*5.75],.018,12088115).rod([.62,4.4,E*2.5],[.62,4.6,E*2.1],.018,12088115).rod([-.62,4.36,E*2.5],[-.62,4.36,E*3.2],.018,12088115).rod([-.62,4.36,E*3.2],[.62,4.4,E*3.2],.018,12088115),t.box(0,4.09,E*6.25,1.5,.12,.34,10133667);for(let L=0;L<8;L++)t.box(-.65+L*.185,4.17,E*6.25,.05,.05,.36,7304568);t.box(.95,4.06,E*3.6,.3,.06,2.4,8291977);for(let L=0;L<9;L++)t.box(.95,4.1,E*(2.5+L*.27),.3,.02,.03,6251623)}for(let E of[-1.9,0,1.9])v(.62,E,4.44,4.58,.045);t.rod([.62,4.62,-2.1],[.62,4.62,2.1],.018,12088115),t.box(-.6,4.16,-3.1,.6,.22,.6,9146515).box(-.6,4.16,3.1,.6,.22,.6,9146515);let y=(E,L,z)=>{let G=L*4.4,J=(j,mt)=>j+(mt-j)*z,$=L*5.86,rt=L*4.1,tt=J(4.52,4.98),k=J(4.62,5.5);E.rod([0,4.38,G],[0,tt,$],.05,rr,8),E.rod([-.3,4.38,G],[-.08,tt,$],.02,rr).rod([-.14,tt,$],[-.44,k-.08,rt],.024,rr).rod([.14,tt,$],[.44,k-.08,rt],.024,rr);for(let j of[-.17,.17]){E.box(0,k-.03,rt+j,1.3,.045,.05,3027251);for(let mt of[-1,1])E.rod([mt*.64,k-.03,rt+j],[mt*.9,k-.22,rt+j],.02,3027251)}return E};for(let E of[-1,1]){for(let L of[-.5,.5])for(let z of[3.75,5.3])t.rod([L,4.02,E*z],[L,4.3,E*z],.055,5909020,8);t.box(0,4.33,E*4.52,1.12,.05,1.7,rr);for(let L of[-.25,.25])t.rod([L,4.42,E*4.7],[L,4.42,E*5.3],.05,4869712,8)}y(t,-1,0);let _=y(new Bt,1,0).build();_.morphAttributes.position=[y(new Bt,1,1).build().attributes.position];let C=new gt(_,new se({vertexColors:!0,roughness:.5,metalness:.15}));C.castShadow=!0,C.frustumCulled=!1,i.add(C);let R=E=>{let L=E*E*(3-2*E);C.morphTargetInfluences[0]!==L&&(C.morphTargetInfluences[0]=L)};R(1),t.box(0,.5,0,1.5,.36,1.9,3093301);for(let E of[-1,1])t.box(E*.98,.72,0,.6,.4,2.8,Da);let w=new gt(t.build(),new se({vertexColors:!0,roughness:.42,metalness:.08})),A=new gt(e.build(),new se({vertexColors:!0,roughness:.06,metalness:.55}));w.castShadow=w.receiveShadow=!0,i.add(w,A);let S=new gt(n.build(),A2);S.renderOrder=4,i.add(S);let b=[],P=(E,L,z,G,J,$,rt,tt)=>{let k=document.createElement("canvas");k.width=512,k.height=Math.round(512*z/L);let j=k.getContext("2d");j.fillStyle="#ffffff",j.textAlign="center",j.textBaseline="middle";let mt=k.height*.95;do j.font=`700 ${mt}px Arial, sans-serif`,mt-=3;while(j.measureText(E).width>500);j.fillText(E,256,k.height*.54);let Mt=new we(k);Mt.colorSpace=de,Mt.anisotropy=8;let Dt=new gt(new be(L,z),new se({map:Mt,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));Dt.position.set(G,J,$),Dt.rotation.y=rt,i.add(Dt),b.push([Dt,tt])};for(let E of[-1,1]){let L=document.createElement("canvas");L.width=4096,L.height=84;let z=L.getContext("2d"),G=k=>(E<0?k+6:6-k)/12*4096,J=(k,j,mt,Mt,Dt=600)=>{z.font=`${Dt} ${Mt}px Arial, sans-serif`,z.fillText(k,G(j),mt)};z.fillStyle="#ffffff",z.strokeStyle="#ffffff",z.lineWidth=3,z.textAlign="center",z.textBaseline="middle";let $=E<0?1:-1;J("SK-ZSSK 91 56 6 350 001-4",$*-2.55,42,58,700),J("89,6 t",$*-4.55,26,24),J("16,74 m",$*-4.55,58,24),z.strokeRect(G($*-5.25)-76,14,152,56),J("350",$*-5.25,43,36,700),J("8,3 m",$*1.35,24,24),J("160 km/h",$*2.2,42,30,700),J("3 kV =   25 kV 50 Hz",$*3.5,42,26),J("Brzda D 104 t \xB7 P 84 t",$*5,42,24);for(let k of[-3.95,4.25])z.beginPath(),z.moveTo(G(k)-14,20),z.lineTo(G(k)+14,20),z.lineTo(G(k),44),z.fill();let rt=new we(L);rt.colorSpace=de,rt.anisotropy=8;let tt=new gt(new be(12,.246),new se({map:rt,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));tt.position.set(E*1.476,1.075,0),tt.rotation.y=E*Math.PI/2,i.add(tt),b.push([tt,"ram"]),P("1",.12,.17,E*1.476,1.62,-7.2+.05,E*Math.PI/2,"pas"),P("2",.12,.17,E*1.476,1.62,7.15,E*Math.PI/2,"pas")}for(let E of[-1,1])P("350 001-4",.84,.17,0,1.7,E*7.975,E>0?0:Math.PI,"hlavna");let q=[-1,1].map(E=>{let L=new Bt,z=new Bt;for(let rt of[-1,1])L.rod([rt*.74,1.7,E*8.004],[rt*.74,1.7,E*8.016],.085,16774876,16).rod([rt*.98,1.7,E*8.004],[rt*.98,1.7,E*8.016],.085,16774876,16),z.rod([rt*.98,1.7,E*8.004],[rt*.98,1.7,E*8.016],.085,16722458,16);L.box(0,3.86,E*7.585,.42,.14,.01,16774876);let G=new Se({vertexColors:!0}),J=new gt(L.build(),G),$=new gt(z.build(),G);return i.add(J,$),{white:J,red:$}}),V=[-1,1].map(()=>{let E=new ie,L=new Bt,z=4869970;for(let tt of[-1,1]){L.box(tt*1.05,.78,0,.16,.24,4.3,z).box(tt*1.05,.56,0,.2,.3,1.1,z);for(let k of[-1.6,1.6]){L.box(tt*1.08,.625,k,.26,.34,.44,3356474).rod([tt*1.18,.625,k],[tt*1.24,.625,k],.13,10396580,14);for(let j of[-.4,.4])for(let mt=0;mt<4;mt++)L.rod([tt*1.12,.66+mt*.075,k+j],[tt*1.12,.7+mt*.075,k+j],.085,mt%2?8225670:5988451,10)}for(let k of[-.22,.22])for(let j=0;j<6;j++)L.rod([tt*1.16,.32+j*.09,k],[tt*1.16,.37+j*.09,k],.13,j%2?9080978:6712430,12);L.box(tt*1.12,.27,0,.32,.06,.8,z);for(let k of[-1,1]){L.rod([tt*1.24,.98,k*.62],[tt*1.24,.42,k*.5],.032,2830129,9).rod([tt*1.24,.72,k*.565],[tt*1.24,.4,k*.497],.045,8028548,10),L.rod([tt*1.22,.93,k*1.15],[tt*1.22,.93,k*.78],.09,3817282,12).rod([tt*1.22,.93,k*1.15],[tt*1.18,.72,k*1.28],.025,10396580,6),L.box(tt*1.1,.78,k*2.2,.2,.36,.22,3356731).rod([tt*1.06,.62,k*2.22],[tt*.86,.12,k*2.32],.022,2040356,6),L.box(tt*.86,.6,k*2.27,.1,.26,.08,5917244);let j=null;for(let mt=0;mt<=7;mt++){let Mt=mt/7,Dt=[tt*1.27,.98-Math.sin(Mt*3.14)*.3,k*(.95+Mt*.95)];j&&L.rod(j,Dt,.016,1382168,5),j=Dt}}L.box(tt*1.2,.8,0,.05,.1,.34,14211798)}L.box(0,.72,0,2,.3,.8,2830129).box(0,.62,-.95,1.1,.6,.7,3356730).box(0,.62,.95,1.1,.6,.7,3356730);let G=new gt(L.build(),new se({vertexColors:!0,roughness:.75,metalness:.2}));G.castShadow=!0,E.add(G);let J=new Bt;for(let tt of[-1,1]){J.rod([tt*.69,0,0],[tt*.82,0,0],.625,9275779,36).rod([tt*.675,0,0],[tt*.69,0,0],.655,10132896,36).rod([tt*.82,0,0],[tt*.826,0,0],.61,13619661,36).rod([tt*.826,0,0],[tt*.83,0,0],.545,4933444,32).rod([tt*.83,0,0],[tt*.842,0,0],.4,6775389,28).rod([tt*.842,0,0],[tt*.846,0,0],.3,5591116,24).rod([tt*.842,0,0],[tt*.88,0,0],.16,8025455,16);for(let k=0;k<8;k++){let j=k/8*6.283;J.rod([tt*.842,Math.cos(j)*.35,Math.sin(j)*.35],[tt*.856,Math.cos(j)*.35,Math.sin(j)*.35],.024,10130830,6)}}J.rod([-.7,0,0],[.7,0,0],.1,4867393,10);let $=J.build(),rt=new se({vertexColors:!0,roughness:.5,metalness:.45});return E.userData.wheels=[-1.6,1.6].map(tt=>{let k=new gt($,rt);return k.position.set(0,.625,tt),k.castShadow=!0,E.add(k),k}),E}),X=new ie,K=[-1,1].map(E=>{let L=new Aa(16773328,0,420,.24,.6,1.1);return L.position.set(0,2.2,E*8.2),L.target.position.set(0,.2,E*60),X.add(L,L.target),L});return{body:i,head:X,bogies:V,lamps:q,spots:K,napisy:b,zberac:R}}function C2(){let i=new ln,t=new ie;i.add(t);let e=10003361,n=8358793,s=10792362,r=10857125,o=1935032,a=2500906,l=8079927,c=1316118,h=5918790,u=Yu.floor,f=new se({vertexColors:!0,roughness:.78,metalness:.03}),d=[],m=new ie,g=(I,B,W,ot,et,M,D,N,H=.07)=>{let F=[W,ot];D.forEach(st=>F.push(st[0],st[1])),F.sort((st,ht)=>st-ht);for(let st=1;st<F.length;st++){let ht=F[st-1],dt=F[st];if(dt-ht<.005)continue;let yt=(ht+dt)/2,Rt=D.find(Et=>yt>Et[0]&&yt<Et[1]);Rt?(I.box(B,(et+Rt[2])/2,yt,H,Rt[2]-et,dt-ht,N),I.box(B,(Rt[3]+M)/2,yt,H,M-Rt[3],dt-ht,N)):I.box(B,(et+M)/2,yt,H,M-et,dt-ht,N)}},x=new ie,p=new Bt,v=-5.25,y=null,_=(I,B,W,ot,et)=>{let M=new O(...I),D=new O(...B),N=D.distanceTo(M),H=new St().lookAt(M,D,new O(1,0,0)).setPosition(M.clone().add(D).multiplyScalar(.5));p.geo(new Ae(ot,W,N),et,H)},C=I=>-hn(I)+.05;_([0,2.64,C(2.64)],[0,3.84,C(3.84)],.09,.07,r);let R=[],w=(I,B,W)=>{let ot=[0,1,2].map(D=>B[1][D]-B[0][D]),et=[0,1,2].map(D=>B[2][D]-B[0][D]),M=[ot[1]*et[2]-ot[2]*et[1],ot[2]*et[0]-ot[0]*et[2],ot[0]*et[1]-ot[1]*et[0]];I.quad(...M[0]*-B[0][0]+M[2]*(-6-B[0][2])<0?[...B].reverse():B,W)},A=-7.05,S=(I,B)=>{let W=-hn(B);return[[I*1.03,B,W+.02],[I*1.05,B,W+.075],[I*1.17,B,W+.085],[I*1.35,B,Math.min(A-.02,W+.27)],[I*1.362,B,A]]};for(let I of[-1,1]){let B=[2.5,2.62,3,3.3,3.54,3.9];for(let ot=1;ot<B.length;ot++){let et=S(I,B[ot-1]),M=S(I,B[ot]);for(let D=0;D<3;D++)w(p,[et[D],et[D+1],M[D+1],M[D]],D?D===1?r:10528675:c);R.push([I,et[3],et[4],M[4],M[3]])}let W=(ot,et,M)=>[I*M,ot,-hn(ot)+et];for(let ot of[1.075,1.155])_(W(2.7,.09,ot),W(3.86,.09,ot),.018,.022,9410193);for(let ot=0;ot<6;ot++){let et=2.85+ot*.19;p.rod(W(et,.08,1.115),W(et,.096,1.115),.009,8225663,8)}_([I*.05,2.7,-hn(2.7)+.045],[I*1.06,2.7,-hn(2.7)+.045],.05,.05,c),_([I*.05,3.85,-hn(3.85)+.045],[I*1.06,3.85,-hn(3.85)+.045],.05,.05,c)}p.box(0,3.93,-6.98,2.5,.16,.3,r).box(0,2.52,-7.93,2.6,.24,.14,r).box(0,2.05,-7.9,2.6,.8,.1,r),p.box(0,3.95,-6.1,2.7,.06,1.8,13224902).box(0,u-.04,-6.55,2.85,.08,2.7,h);for(let I=0;I<9;I++)p.box(.62,u+.012,-7.35+I*.09,.9,.02,.05,7163700);for(let I of[-1,1]){let B=[-6.93,-6.31,2.66,3.46],W=I*1.352,ot=[B];g(p,I*1.4,-7.3,v,u,2.6,[],n),g(p,I*1.4,A,v,2.6,3.95,[B],e),g(p,I*1.32,-7.9,-7.28,u,2.62,[],n),g(p,W,-7,-6.24,u+.05,3.72,ot,s,.035);for(let et of[-7.03,-6.21])p.box(I*1.35,2.74,et,.05,2.14,.05,7172720);p.box(I*1.35,3.79,-6.62,.05,.05,.86,7172720);for(let et of[B[0],B[1]])p.box(I*1.345,3.06,et,.075,.835,.035,c);for(let et of[B[2],B[3]])p.box(I*1.345,et,-6.62,.075,.035,.655,c);p.box(I*1.352,3.425,-6.62,.02,.03,.59,12172731).box(I*1.33,3.425,-6.62,.035,.022,.14,14211280),p.box(W,2.62,-6.62,.09,.05,.7,5593434).box(I*1.32,2.27,-6.36,.03,.16,.06,5593434).rod([I*1.3,2.28,-6.36],[I*1.3,2.28,-6.52],.014,14211280,8),p.box(W-I*.02,1.95,-6.62,.012,.3,.56,7172720);for(let et of[-7.12,-6.1])p.rod([I*1.3,2.1,et],[I*1.3,3.3,et],.016,14736587,8).rod([I*1.3,2.1,et],[I*1.38,2.1,et],.012,14736587,6).rod([I*1.3,3.3,et],[I*1.38,3.3,et],.012,14736587,6);p.geo(new Ae(.8,.2,.015),2898484,new St().makeRotationX(.75).setPosition(I*.56,3.79,-6.98)).rod([I*.2,3.87,-6.92],[I*.92,3.87,-6.92],.01,10462115,6)}p.box(0,3.905,-6.2,.7,.04,.2,15330276);let b=2.42,P=b+.03,q=13225423,V=15001314;p.box(.36,2.03,-7.42,1.86,.7,.72,o).box(-.2,1.9,-7.2,.06,.5,.5,1735336).box(.36,1.86,-7.05,.9,.34,.02,1184532),p.box(.36,b,-7.32,1.9,.06,.78,l).rod([-.58,b-.005,-6.925],[1.3,b-.005,-6.925],.04,6568490,12).box(-.95,2,-7.5,.72,.74,.6,r).box(-.95,2.39,-7.5,.76,.03,.64,l);let X=-.95,K=2.6,E=-7.7;p.geo(new Ae(1.9,.4,.05),a,new St().makeRotationX(X+.35).setPosition(.36,K,E)),p.geo(new Ae(1.9,.02,.17),c,new St().makeRotationX(-.42).setPosition(.36,2.728,-7.885));let L=(I,B,W,ot,et,M,D=18)=>p.rod([I,P+W,B],[I,P+ot,B],et,M,D),z=(I,B)=>L(I,B,0,.004,.009,q,10),G=(I,B,W)=>{L(I,B,0,.0018,W,V,26),L(I,B,0,.0026,W-.004,1513754,26)},J=(I,B,W,ot=1,et=!1)=>{G(I,B,.052*ot),L(I,B,.002,.026,.032*ot,921360),et&&(L(I,B,.026,.034,.029*ot,2106149),L(I,B,.034,.038,.024*ot,11449268)),p.box(I,P+.036,B,.019*ot,.034,.068*ot,et?14080472:723981,W).box(I+Math.sin(W)*-.022*ot,P+.054,B-Math.cos(W)*.022*ot,.004,.002,.02*ot,15921902,W)},$=[],rt={},tt=(I,B,W,ot,et)=>$.push({id:I,p:[B,W,ot],r:et}),k=(I,B,W,ot=.045)=>tt(I,B,P+.025,W,ot),j=(I,B,W,ot,et)=>{G(B,W,.052*ot);for(let H=0;H<5;H++){let F=-1.1+H*.55;p.box(B+Math.sin(F)*.045*ot,P+.003,W-Math.cos(F)*.045*ot,.002,.002,.006,V,-F)}let M=new Bt,D=(H,F,st,ht)=>M.rod([0,H,0],[0,F,0],st*ot,ht,20);et?(D(.002,.03,.037,1052946),D(.03,.036,.034,2500907),M.box(0,.038,0,.017*ot,.006,.062*ot,14080472)):(D(.002,.012,.036,1513754),D(.012,.03,.03,723981),M.box(0,.034,0,.026*ot,.03,.074*ot,921360).box(0,.05,-.024*ot,.004,.002,.022*ot,15921902));let N=new gt(M.build(),f);return N.position.set(B,P,W),N.name=I,rt[I]=[N],k(I,B,W,.05*ot),N},mt=[];[["svetla",-.308],["stierace",-.219],["kabina",-.128],["kurenie",-.038]].forEach(([I,B])=>mt.push(j(I,B,-7.518,.82,!0))),[["zberac",-.414,-7.37],["kompresor",-.134,-7.366],["vlakkur",-.318,-7.215],["ventil",-.231,-7.215],["vlaksv",-.134,-7.212],["vetranie",-.042,-7.213],["sklo",.05,-7.217],["radenie",.051,-7.069]].forEach(([I,B,W])=>mt.push(j(I,B,W,.86,!1))),G(-.324,-7.356,.046),L(-.324,-7.356,0,.012,.014,q,14),p.box(-.324,P+.013,-7.356,.003,.004,.018,1118481,.5).box(-.49,P+.004,-7.44,.085,.006,.045,14918202,.25).box(-.436,P+.004,-7.43,.03,.004,.006,q,.3),k("kluc",-.324,-7.356,.04),p.box(.05,P+.001,-7.37,.095,.002,.085,1052946),L(.05,-7.37,0,.03,.02,11449268),L(.05,-7.37,.03,.045,.04,13904430,26),L(.05,-7.37,.045,.05,.034,14694458,26),k("hribik",.05,-7.37,.05),[["piesok","ostrek",-.395],["zrkadla","nohy",-.232],["repro","budik",-.068]].forEach(([I,B,W])=>{p.box(W,P+8e-4,-7.072,.13,.002,.088,V).box(W,P+.0014,-7.072,.125,.002,.083,1316375);for(let[et,M]of[[I,-.032],[B,.032]]){p.box(W+M,P+.003,-7.072-.033,.04,.001,.007,12172472),L(W+M,-7.072+.008,.002,.01,.025,12172733,20),L(W+M,-7.072+.008,.01,.022,.019,10133408,20);let D=new Bt;D.rod([0,.02,0],[0,.03,0],.016,1052946,16).box(0,.036,0,.011,.018,.04,723981);let N=new gt(D.build(),f);N.position.set(W+M,P,-7.072+.008),N.name=et,rt[et]=[N],mt.push(N),k(et,W+M,-7.072,.03)}});for(let[I,B]of[[-.555,-7.5],[.09,-7.53],[-.555,-6.985],[.09,-6.985],[.13,-7.55],[.78,-7.55],[.78,-6.985],[.13,-6.985],[1.27,-7]])z(I,B);for(let I of[.11,.8])p.box(I,P+.001,-7.27,.004,.003,.66,9278100);for(let[I,B]of[[.207,-7.305],[.682,-7.296]]){p.geo(new De(.088,.088,.078,30,1,!1,0,Math.PI),1711133,new St().makeRotationZ(Math.PI/2).setPosition(I,P-.034,B));for(let W of[-.041,.041])p.geo(new De(.0895,.0895,.004,30,1,!1,0,Math.PI),9212048,new St().makeRotationZ(Math.PI/2).setPosition(I+W,P-.034,B));p.box(I,P+.0545,B,.012,.002,.06,329222);for(let W=0;W<9;W++){let ot=-.95+W*.2375;for(let et of[-1,1])p.box(I+et*.024,P-.034+Math.cos(ot)*.0885,B+Math.sin(ot)*.0885,W%2?.01:.018,.002,.004,V,0,ot)}}p.rod([.25,P+.034,-7.082],[.735,P+.034,-7.09],.0145,11897926,14);for(let[I,B,W]of[["bdel1",.238,-7.08],["bdel2",.745,-7.09]])p.box(B,P+.001,W,.085,.003,.075,10335430),L(B,W,0,.02,.024,11186354),L(B,W,.02,.048,.015,2237477),L(B,W,.045,.062,.031,789774,24),tt("bdel",B,P+.045,W,.045);for(let[I,B]of[[0,.27],[.6,.83]]){p.rod([I+.05,b+.01,-6.868],[B-.05,b+.01,-6.868],.019,7103586,14);for(let[W,ot]of[[I,I+.055],[B,B-.055]])p.rod([W,b-.015,-6.92],[ot,b+.01,-6.868],.02,9126696,12)}p.box(.9,P+6e-4,-7.2,.23,.0012,.5,1645340).box(.9,P+.012,-7.34,.17,.024,.13,10397084);for(let I=0;I<9;I++)p.box(.9,P+.0245,-7.385+I*.011,.14,.001,.004,3817274);{let I=document.createElement("canvas");I.width=1024,I.height=560;let B=I.getContext("2d");B.fillStyle="#eeebe0",B.fillRect(0,0,1024,560),B.fillStyle="#d3cfc2",B.fillRect(500,0,24,560),B.fillStyle="#26282a";let W=["\u017Dilina","Vr\xFAtky","Turany","Kra\u013Eovany","\u013Duboch\u0148a","Ru\u017Eomberok","Liptovsk\xE1 Tepl\xE1","Liptovsk\xFD Mikul\xE1\u0161","Kr\xE1\u013Eova Lehota","\u0160trba","\u0160tart","Poprad-Tatry"];for(let M of[24,548]){B.font="700 24px Arial",B.fillText(M<100?"\u017Dilina \u2013 Poprad-Tatry":"Poprad-Tatry \u2013 \u017Dilina",M,40),B.font="500 20px Arial";let D=W.filter(N=>N!=="\u0160tart");M>100&&D.reverse(),D.forEach((N,H)=>{let F=84+H*40;B.fillText(N,M,F),B.fillText(String(6+(H/6|0)).padStart(2,"0")+":"+String(8+H*9%50).padStart(2,"0"),M+290,F),B.fillText("140",M+385,F),B.fillStyle="#b5b1a4",B.fillRect(M,F+11,440,1.5),B.fillStyle="#26282a"})}let ot=new we(I);ot.colorSpace=de,ot.anisotropy=8;let et=new gt(new be(.35,.192),new se({map:ot,roughness:.9}));et.rotation.x=-Math.PI/2+.12,et.position.set(.445,P+.027,-7.225),x.add(et),p.box(.445,P+.012,-7.225,.36,.02,.2,9144960,0,.12).box(.445,P+.012,-7.112,.38,.022,.012,11120558);for(let M=0;M<4;M++)p.rod([.445,P+.03,-7.29+M*.042],[.445,P+.042,-7.29+M*.042],.006,12173248,6)}p.box(.915,P+8e-4,-7.09,.2,.002,.066,V).box(.915,P+.0014,-7.09,.196,.002,.062,1316375).box(.952,P+8e-4,-6.99,.135,.002,.062,V).box(.952,P+.0014,-6.99,.131,.002,.058,1316375);for(let[I,B,W]of[["hukacka",.851,-7.09],["vysiel",.915,-7.09],["mapa",.979,-7.09],["pohlad",.92,-6.99],["vstat",.985,-6.99]])L(B,W,.002,.012,.024,11844026,22),L(B,W,.012,.016,.018,3817281,20),L(B,W,.016,.018,.013,I==="hukacka"?3826372:3122810,18),k(I,B,W,.03);p.geo(new De(.05,.1,.15,20),9278098,new St().makeTranslation(1.05,P+.075,-7.42)),L(1.05,-7.42,0,.02,.115,7764859,24),p.rod([1.05,P+.06,-7.42],[1.26,P+.03,-7.46],.022,7172722,10),L(1.17,-7.05,0,.004,.082,V,28),L(1.17,-7.05,0,.012,.079,1908769,28),L(1.17,-7.05,.01,.07,.036,1711133),L(1.17,-7.05,.07,.078,.022,3817024),p.rod([1.19,P+.06,-7.05],[1.1,P+.066,-7.03],.022,9409685,14).rod([1.1,P+.066,-7.03],[1.075,P+.068,-7.025],.024,11747370,14),tt("pbrzda",1.15,P+.05,-7.045,.085),p.box(-.8,2.425,-7.33,.2,.05,.34,1052946).box(-.8,2.475,-7.33,.06,.035,.3,1513498);for(let I of[-7.46,-7.2])p.box(-.8,2.462,I,.075,.05,.075,1513498);{let I=null;for(let B=0;B<=70;B++){let W=B/70,ot=W*75,et=[-.74+W*.12+Math.cos(ot)*.012,2.44-Math.sin(W*3.14)*.05+Math.sin(ot)*.012,-7.17+W*.2];I&&p.rod(I,et,.0035,789774,4),I=et}}p.box(-1.05,2.415,-7.38,.24,.01,.32,15723227),tt("telefon",-.8,2.47,-7.33,.13),p.geo(new Ae(.34,.05,.3),c,new St().makeRotationX(.35).setPosition(.62,u+.1,-7.3)),p.box(0,2.655,-7.9,2.3,.02,.03,11901530);let Mt=p,Dt=new Bt;Dt.rod([.62,u,-6.3],[.62,u+.34,-6.3],.05,5593434,12).box(.62,u+.02,-6.3,.42,.04,.42,3817024).box(.62,u+.42,-6.3,.48,.12,.46,2902627).box(.62,u+.82,-6.3+.27,.46,.66,.1,2902627,0,.14).box(.62,u+1.2,-6.3+.33,.28,.14,.08,2902627);for(let I of[-1,1])p.rod([I*1,2.68,-7.94],[I*.42,2.78,-7.88],.006,c);x.add(new gt(Mt.build(),f),new gt(Dt.build(),f));let Gt=1.5,zt=document.createElement("canvas");zt.width=1536*Gt,zt.height=324*Gt;let re=new we(zt);re.colorSpace=de,re.anisotropy=8;let $t=new gt(new be(1.88,.3966),new Se({map:re,toneMapped:!1}));$t.rotation.x=X+.35,$t.position.set(.36,K+.0146,E+.0212),x.add($t);{let I=X+.35,B=Math.sin(I),W=Math.cos(I),ot=new Bt,et=(H,F,st=0)=>{let ht=(H/1536-.5)*1.88,dt=(.5-F/324)*.3966;return[.36+ht,K+.0146+dt*W-st*B,E+.0212+dt*B+st*W]},M=(H,F,st,ht,dt,yt,Rt=20)=>ot.rod(et(H,F,st),et(H,F,ht),dt,yt,Rt),D=(H,F,st,ht,dt,yt)=>{let Rt=et(H,F,dt/2);ot.geo(new Ae(st/1536*1.88,ht/324*.3966,dt),yt,new St().makeRotationX(I).setPosition(...Rt))};for(let H of[20,452]){ot.rod(et(H,26,.028),et(H,206,.028),.008,1382426,10);for(let F of[26,206])M(H,F,0,.03,.009,789774,10)}M(96,262,0,.004,.03,3817024,26),M(96,262,.004,.026,.024,1382170,26),M(96,262,.026,.029,.018,2830129,22);for(let[H,F,st,ht]of[[884,40,288,12],[884,272,288,12],[746,156,12,244],[1022,156,12,244]])D(H,F,st,ht,.02,1777184);D(1066,236,40,62,.045,2106149),D(1066,214,34,12,.055,3817282);{let H=null;for(let F=0;F<=12;F++){let st=F/12,ht=et(1074+Math.sin(st*3.1)*26,262+st*46,.02+Math.sin(st*3.14)*.03);H&&ot.rod(H,ht,.0032,789774,5),H=ht}}M(1332,226,0,.003,.026,5074842,24),M(1332,226,.003,.024,.019,1842988,22),M(1458,46,0,.006,.024,11120045,24),M(1458,46,.006,.01,.019,1711133,22),M(1478,226,0,.022,.022,1118739,22);let N=(H,F,st,ht)=>tt(H,...et(F,st,.01),ht*1.88/1536);N("vysiel",232,112,120),N("osvetl",96,262,34),N("bat",291,266,34),N("vzdm",361,266,34),N("trolej",546,88,58),N("prud1",670,88,58),N("trolej2",546,242,58),N("prud2",670,242,58),N("rychlo",884,156,118),N("mikro",1066,236,40),N("lzb",1066,96,42),N("valec",1196,88,58),N("vzduch",1328,78,58),N("km",1202,240,46),N("jas",1332,226,26),N("kontrola",1458,46,26),N("hvzap",1440,118,26),N("hvvyp",1498,112,26),N("voltm",1478,226,30),x.add(new gt(ot.build(),f))}{let I=document.createElement("canvas");I.width=I.height=32;let B=I.getContext("2d");B.fillStyle="#fff",B.fillRect(0,0,32,32),B.fillStyle="#39403f",B.beginPath(),B.arc(16,16,5.5,0,7),B.fill();for(let Et of[-1,1])for(let[pt,Zt,jt,he]of[[-6.05,-5.32,1.75,3.9]]){let Xt=new we(I);Xt.wrapS=Xt.wrapT=Mn,Xt.repeat.set((Zt-pt)/.03,(he-jt)/.03),Xt.colorSpace=de,Xt.anisotropy=8;let Kt=new gt(new be(Zt-pt,he-jt),new se({map:Xt,color:e,roughness:.7}));Kt.rotation.y=-Et*Math.PI/2,Kt.position.set(Et*1.362,(jt+he)/2,(pt+Zt)/2),x.add(Kt)}let W=[],ot=[];for(let[Et,...pt]of R){let Zt=[pt[1][0]-pt[0][0],0,pt[1][2]-pt[0][2]],jt=[pt[2][0]-pt[0][0],pt[2][1]-pt[0][1],0],Xt=(Zt[1]*jt[2]-Zt[2]*jt[1])*-Et<0?[pt[0],pt[2],pt[1],pt[0],pt[3],pt[2]]:[pt[0],pt[1],pt[2],pt[0],pt[2],pt[3]];for(let Kt of Xt)W.push(...Kt),ot.push(Kt[2]/.03,Kt[1]/.03)}let et=new we(I);et.wrapS=et.wrapT=Mn,et.colorSpace=de,et.anisotropy=8;let M=new ge;M.setAttribute("position",new Vt(W,3)),M.setAttribute("uv",new Vt(ot,2)),M.computeVertexNormals(),x.add(new gt(M,new se({map:et,color:e,roughness:.7})));let D=document.createElement("canvas");D.width=D.height=256;let N=D.getContext("2d");N.fillStyle="rgba(190,222,216,.1)",N.fillRect(0,0,256,256);for(let[Et,pt,Zt]of[[10,60,.26],[88,16,.2],[165,70,.15]]){let jt=N.createLinearGradient(Et,0,Et+pt,pt*.35);jt.addColorStop(0,"rgba(255,255,255,0)"),jt.addColorStop(.5,`rgba(255,255,255,${Zt})`),jt.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=jt,N.beginPath(),N.moveTo(Et+60,0),N.lineTo(Et+pt+60,0),N.lineTo(Et+pt,256),N.lineTo(Et,256),N.fill()}let H=new we(D);H.colorSpace=de,y=new Se({map:H,transparent:!0,depthWrite:!1,side:Ie});let F=new ge,st=[],ht=[],dt=[],yt=Et=>{let pt=st.length/3;Et.forEach(Zt=>st.push(...Zt)),ht.push(0,0,1,0,1,1,0,1),dt.push(pt,pt+1,pt+2,pt,pt+2,pt+3)};for(let Et of[-1,1])yt([[Et*.04,2.68,-hn(2.68)+.03],[Et*1.06,2.68,-hn(2.68)+.03],[Et*1.06,3.87,-hn(3.87)+.03],[Et*.04,3.87,-hn(3.87)+.03]]),yt([[Et*1.352,2.66,-6.93],[Et*1.352,2.66,-6.31],[Et*1.352,3.425,-6.31],[Et*1.352,3.425,-6.93]]);F.setAttribute("position",new Vt(st,3)),F.setAttribute("uv",new Vt(ht,2)),F.setIndex(dt);let Rt=new gt(F,y);Rt.renderOrder=5,x.add(Rt)}let oe=(I,B,W,ot,et=2303527)=>{let M=new ie,D=new Bt;return ot?D.rod([0,0,0],[0,W*.55,0],.011,2895664,12).rod([0,W*.5,0],[0,W,0],.0145,4145988,14).rod([-.05,W+.008,0],[.04,W+.014,0],.0235,et,18).geo(new Fn(.0235,14,10),et,new St().makeTranslation(-.05,W+.008,0)).geo(new Fn(.0235,14,10),et,new St().makeTranslation(.04,W+.014,0)):D.rod([0,0,0],[0,W*.62,0],.024,8225411,14).rod([0,W*.6,0],[.1,W*.86,.03],.021,c,12).geo(new Fn(.026,12,10),12858154,new St().makeTranslation(0,W*.66,0)),M.add(new gt(D.build(),f)),M.position.set(I,b+.05,B),M.userData.len=W,M};x.add(...mt),x.add(oe(.207,-7.305,.185,!0),oe(.682,-7.296,.185,!0,14180378),oe(1.05,-7.42,.24,!1));let Z=x.clone();Z.rotation.y=Math.PI,m.add(x,Z);for(let I of[x,Z]){let B=I.children.length;d.push({rev:I.children[B-3],power:I.children[B-2],brake:I.children[B-1]})}for(let I in rt)rt[I].push(Z.getObjectByName(I));[x,Z].forEach((I,B)=>{let W=B?-1:1,ot=new Bt,et=(D,N,H,F,st,ht,dt)=>ot.box(D*W,N,H,F,st,ht,dt),M=(D,N,H,F,st,ht)=>ot.rod([D*W,N,F],[D*W,H,F],st,ht,12);et(-.41,2.8,v,1.98,2.3,.07,e),et(.96,3.76,v,.76,.4,.07,e),et(1.36,2.8,v,.09,2.3,.07,e);for(let D of[.59,1.32])et(D,2.6,v,.05,1.92,.12,7172720);et(.955,3.57,v,.78,.05,.12,7172720),et(-1,2.3,v+.1,.5,1.3,.14,11449256),et(-.77,2.35,v+.18,.02,.14,.02,5593434);for(let D=0;D<6;D++)et(-1,1.85+D*.05,v+.172,.34,.015,.01,7172720);M(.35,1.9,2.4,v+.13,.07,12854813),M(.35,2.4,2.47,v+.13,.025,2236962),et(-.35,3,v+.05,.5,.35,.02,15328466),ot.rod([-.1*W,3.45,v+.04],[-.1*W,3.45,v+.075],.15,3356730,24).rod([-.1*W,3.45,v+.07],[-.1*W,3.45,v+.08],.13,15921382,24),et(-.1,3.495,v+.085,.012,.09,.006,c),et(-.065,3.45,v+.085,.07,.012,.006,c),B||ot.rod([-.75,u,-6],[-.75,u+.34,-6],.05,5593434,12).box(-.75,u+.02,-6,.42,.04,.42,3817024).box(-.75,u+.42,-6,.48,.12,.46,2902627).box(-.75,u+.82,-6+.27,.46,.66,.1,2902627,0,.14).box(-.75,u+1.2,-6+.33,.28,.14,.08,2902627),I.add(new gt(ot.build(),f))});let te=new Bt,Wt=[];te.box(.96,u-.04,0,.8,.08,10.6,5593434);for(let I=-5.1;I<5.1;I+=.2)te.box(.96,u+.004,I,.74,.012,.03,7633274);g(te,1.4,-5.3,5.3,u,3.5,[[-4.59,-3.41,2.73,3.27],[-2.04,-.86,2.73,3.27],[.86,2.04,2.73,3.27],[3.41,4.59,2.73,3.27]],12040882),te.geo(new Ae(.62,.05,10.6),10988196,new St().makeRotationZ(-.95).setPosition(1.26,3.72,0)).box(-.42,u-.05,0,2,.08,10.6,4869968).box(1.38,u-.05,0,.12,.08,10.6,4869968).box(.75,3.93,0,.8,.05,10.6,10988196).box(-.4,3.95,0,1.9,.05,10.6,9277836).box(-1.4,2.8,0,.06,2.4,10.6,8027770);let Yt=9412748,Pt=.58;for(let I of[-1,1]){te.rod([-.45,2.7,I*4],[.5,2.7,I*4],.72,Yt,28).rod([.5,2.7,I*4],[.56,2.7,I*4],.5,4870736,28).box(-.45,u+.18,I*4,1.9,.36,1.6,6055010).rod([Pt-.05,2.7,I*4],[Pt,2.7,I*4],.14,13222474,16);for(let B=0;B<6;B++){let W=B/6*6.283;te.rod([.56,2.7+Math.cos(W)*.14,I*4+Math.sin(W)*.14],[.56,2.7+Math.cos(W)*.49,I*4+Math.sin(W)*.49],.03,7963006,6)}}te.box(-.4,2.65,-2.72,1.9,1.95,.7,10725276).box(Pt-.02,2.7,-2.72,.03,1.6,.56,9343880).box(Pt+.005,2.7,-2.52,.03,.14,.03,2829871).box(Pt+.01,3.3,-2.72,.01,.12,.3,15911466);for(let I=0;I<4;I++)for(let B=0;B<9;B++){let W=u+.35+I*.42,ot=-1.95+B*.42;te.box(-.1,W,ot,.5,.26,.22,5913124).box(.2,W+.02,ot,.12,.18,.16,3093301).box(.24,W+.15,ot,.05,.03,.3,12088115)}for(let I=0;I<4;I++)te.rod([.34,u+.2+I*.42,-2.1],[.34,u+.2+I*.42,1.8],.018,12088115,6);{let I=new St().makeRotationZ(.42).setPosition(-.3,3.72,-.1);te.geo(new Ae(1.7,.05,4.2),10133658,I)}te.rod([-.3,2.35,2.35],[-.3,2.35,2.95],.3,4876876,18).rod([.15,u+.5,2.3],[.15,u+.5,3],.2,4876876,18).box(-.2,u+.12,2.65,1.3,.24,.8,4869712);for(let[I,B]of[[.3,2.9],[.42,3.05],[.36,3.2]])te.rod([I,B,2.2],[I,B,5.1],.022,I>.4?12854813:10133664,8);for(let I of[3.42,3.5])te.rod([1.33,I,-5.1],[1.33,I,5.1],.02,7370357,8);for(let I of[-4.9,-2.3,2.1,4.9])te.box(Pt,2.8,I,.05,2.2,.05,6120289);let pe=new Bt;for(let I of[-3.6,0,3.6])pe.box(1,3.88,I,.12,.04,.7,16774360);m.add(new gt(te.build(),f),new gt(pe.build(),new Se({vertexColors:!0})));let Nt=document.createElement("canvas");Nt.width=Nt.height=64;let U=Nt.getContext("2d");U.strokeStyle="#6f7674",U.lineWidth=5,U.beginPath(),U.moveTo(0,0),U.lineTo(64,64),U.moveTo(64,0),U.lineTo(0,64),U.stroke();let T=new we(Nt);T.wrapS=T.wrapT=Mn,T.repeat.set(62,32),T.colorSpace=de;let Q=new gt(new be(4.4,2.2),new se({map:T,alphaTest:.4,side:Ie,roughness:.6}));Q.rotation.y=Math.PI/2,Q.position.set(Pt,2.78,-.1),m.add(Q);let ut=document.createElement("canvas");ut.width=256,ut.height=128;let ft=ut.getContext("2d");ft.fillStyle="#f2ca2a",ft.fillRect(0,0,256,128),ft.fillStyle="#151515",ft.font="700 30px Arial",ft.textAlign="center",ft.fillText("VYSOK\xC9 NAP\xC4TIE",128,54),ft.font="700 22px Arial",ft.fillText("3 000 V / 25 000 V",128,94);let lt=new we(ut);lt.colorSpace=de;let Ht=new gt(new be(.5,.25),new se({map:lt}));Ht.rotation.y=Math.PI/2,Ht.position.set(Pt+.012,3.05,.5),m.add(Ht);let wt=document.createElement("canvas");wt.width=512,wt.height=160;let Tt=wt.getContext("2d");Tt.fillStyle="#1f7a45",Tt.fillRect(0,0,512,160),Tt.strokeStyle="#ffffff",Tt.lineWidth=8,Tt.strokeRect(10,10,492,140),Tt.fillStyle="#ffffff",Tt.font="700 62px Arial",Tt.textAlign="center",Tt.textBaseline="middle",Tt.fillText("DO VLAKU \u25B2",256,84);let le=new we(wt);le.colorSpace=de;let _t=new gt(new be(.72,.225),new Se({map:le}));_t.rotation.y=Math.PI,_t.position.set(.35,3.62,6.75),m.add(_t);let It=_t.clone();It.position.set(.96,3.74,5.2),It.scale.setScalar(.8),m.add(It),t.add(m);let qt=new Fi(16777215,9406330,1.1),Jt=new Oi(16777215,1),Ut=[-6.3,-2.4,2.4,6.3].map(I=>{let B=new jr(16769720,0,5.5,1.3);return B.position.set(Math.abs(I)>5?0:.95,3.75,I),i.add(B),B});i.add(qt,Jt);let ae=new jr(16758888,0,1.1,1.2);i.add(ae);let ct=zt.getContext("2d"),ce=1,Y=0,At="",it=(I,B,W=0)=>{let ot=parseInt(I.slice(1),16),et=ot>>16,M=ot>>8&255,D=ot&255;return`rgb(${Math.min(255,et*(B+W))|0},${Math.min(255,M*(B+W*.8))|0},${Math.min(255,D*(B+W*.5))|0})`},nt=I=>it(I,ce),bt=I=>it(I,ce,Y*.62),xt=(I,B,W,ot,et,M="left",D=700)=>{ct.font=`${D} ${ot}px Arial`,ct.fillStyle=et,ct.textAlign=M,ct.fillText(I,B,W)},kt=(I,B,W,ot,et,M=6)=>{ct.fillStyle=et,ct.beginPath(),ct.roundRect(I,B,W,ot,M),ct.fill()},ee=(I,B,W,ot)=>{ct.fillStyle=ot,ct.beginPath(),ct.arc(I,B,W,0,7),ct.fill()},fe=(I,B,W,ot,et,M)=>{ct.strokeStyle=M,ct.lineWidth=et,ct.beginPath(),ct.moveTo(I,B),ct.lineTo(W,ot),ct.stroke()},me=(I,B,W)=>{if(Y<.02)return;let ot=ct.createRadialGradient(I,B,W*.5,I,B,W*1.5);ot.addColorStop(0,`rgba(255,190,110,${.26*Y})`),ot.addColorStop(1,"rgba(255,170,90,0)"),ct.fillStyle=ot,ct.fillRect(I-W*1.5,B-W*1.5,W*3,W*3)},rn=(I,B,W)=>{if(Y<.02)return;let ot=ct.createRadialGradient(I,B-W*.5,W*.2,I,B,W*1.35);ot.addColorStop(0,"rgba(0,0,0,0)"),ot.addColorStop(1,`rgba(20,8,0,${.5*Y})`),ct.fillStyle=ot,ct.fillRect(I-W,B-W,W*2,W*2)},An=(I,B,W,ot,et,M,D)=>{me(I+W/2,B+W/2,W*.7),kt(I-5,B-5,W+10,W+10,nt("#0a0b0b"),3),kt(I,B,W,W,bt("#f1efe4"),2);let N=I+W*.46,H=B+W*.58,F=dt=>(-215+200*dt)*Math.PI/180,st=bt("#23251f");ct.save(),ct.beginPath(),ct.rect(I,B,W,W),ct.clip(),ct.strokeStyle=bt("#4d8a55"),ct.lineWidth=2,ct.beginPath(),ct.arc(N,H,W*.46,F(.28),F(.75)),ct.stroke();for(let dt=0;dt<=20;dt++){let yt=F(dt/20),Rt=W*.44,Et=dt%5?W*.39:W*.34;fe(N+Math.cos(yt)*Rt,H+Math.sin(yt)*Rt,N+Math.cos(yt)*Et,H+Math.sin(yt)*Et,dt%5?1.2:2.4,st),dt%5||xt(String(Math.round(et*dt/20*10)/10),N+Math.cos(yt)*W*.25,H+Math.sin(yt)*W*.25,10,st,"center",600)}xt(M,N+W*.28,H+W*.28,15,st,"center"),xt(D,I+W*.12,B+W*.92,7,st,"left",500);let ht=F(Math.min(1.02,Math.max(0,ot/et)));fe(N-Math.cos(ht)*W*.1,H-Math.sin(ht)*W*.1,N+Math.cos(ht)*W*.42,H+Math.sin(ht)*W*.42,2.6,bt("#141514")),ee(N,H,6.5,bt("#202220")),ee(N,H,2.5,bt("#8a8c84")),ct.restore(),rn(I+W/2,B+W/2,W/2)},yr=(I,B,W)=>{me(I+29,B+30,34),kt(I-2,B-2,62,74,nt("#8c9091"),3),kt(I,B,58,44,bt("#efede3"),2),kt(I,B+44,58,26,bt("#b9bcb9"),2);let ot=H=>(-150+120*H)*Math.PI/180,et=I+29,M=B+42,D=bt("#222222");ct.save(),ct.beginPath(),ct.rect(I,B,58,44),ct.clip();for(let H=0;H<=10;H++){let F=ot(H/10);fe(et+Math.cos(F)*31,M+Math.sin(F)*31,et+Math.cos(F)*(H%5?26:22),M+Math.sin(F)*(H%5?26:22),H%5?1:2,D)}let N=ot(W);fe(et,M,et+Math.cos(N)*28,M+Math.sin(N)*28,2,D),ct.restore(),ee(et,B+56,5,nt("#111111"))},Mr=(I,B,W,ot,et)=>{me(I,B,W),ee(I,B,W+6,nt("#1b1d1e")),ee(I,B,W+3,nt("#8a8f90")),ee(I,B,W,bt("#f0eee3"));let M=N=>(-225+270*Math.min(1,Math.max(0,N/et)))*Math.PI/180,D=bt("#202020");for(let N=0;N<=et*5;N++){let H=M(N/5),F=N%10?N%5?.88:.83:.76;fe(I+Math.cos(H)*W*.95,B+Math.sin(H)*W*.95,I+Math.cos(H)*W*F,B+Math.sin(H)*W*F,N%5?.9:2,D),N%10||xt(String(N/5),I+Math.cos(H)*W*.58,B+Math.sin(H)*W*.58,13,D,"center")}xt("bar",I,B+W*.62,11,D,"center"),ot.forEach((N,H)=>{let F=M(N);fe(I-Math.cos(F)*W*.2,B-Math.sin(F)*W*.2,I+Math.cos(F)*W*.86,B+Math.sin(F)*W*.86,3,bt(H?"#b02818":"#111111"))}),ee(I,B,5,D),rn(I,B,W)},Jn=(I,B)=>{ee(I,B,4.5,nt("#a09a90")),fe(I-3,B-2,I+3,B+2,1.5,nt("#2b2d2e"))},Si=(I,B,W,ot)=>{kt(B-ot/2,W-8,ot,16,nt("#101112"),2),ct.strokeStyle=nt("#9ea3a3"),ct.lineWidth=1,ct.strokeRect(B-ot/2,W-8,ot,16),xt(I,B,W+1,9,bt("#e8e8e0"),"center",600)},vo=(I,B,W,ot,et)=>{let M=.55+.45*ce,D=Xt=>it(Xt,M),N=D("#dfe6ea"),H=D("#8fa3b0"),F=D("#e8c53a"),st=D("#e8402c"),ht=Math.max(0,et.lim||0);kt(I,B,W,ot,D("#06203c"),2),ct.strokeStyle=D("#1d4468"),ct.lineWidth=1.5;for(let Xt of[44,196])fe(I+Xt,B,I+Xt,B+164,1.2,D("#1d4468"));fe(I,B+164,I+W,B+164,1.2,D("#1d4468")),fe(I,B+24,I+44,B+24,1.2,D("#1d4468"));let dt=I+120,yt=B+86,Rt=70,Et=Xt=>(-234+288*Math.min(1,Math.max(0,Xt/180)))*Math.PI/180;ct.lineCap="butt",ct.lineWidth=6,ct.strokeStyle=D("#6f8391"),ct.beginPath(),ct.arc(dt,yt,Rt+5,Et(0),Et(ht)),ct.stroke(),et.v>ht+1&&(ct.strokeStyle=et.over?st:D("#f08a24"),ct.lineWidth=9,ct.beginPath(),ct.arc(dt,yt,Rt+5,Et(ht),Et(et.v)),ct.stroke());{let Xt=Et(ht);fe(dt+Math.cos(Xt)*(Rt-8),yt+Math.sin(Xt)*(Rt-8),dt+Math.cos(Xt)*(Rt+9),yt+Math.sin(Xt)*(Rt+9),5,N)}for(let Xt=0;Xt<=180;Xt+=5){let Kt=Et(Xt),Ft=Xt%20===0;fe(dt+Math.cos(Kt)*Rt,yt+Math.sin(Kt)*Rt,dt+Math.cos(Kt)*(Rt-(Ft?11:Xt%10?4:7)),yt+Math.sin(Kt)*(Rt-(Ft?11:Xt%10?4:7)),Ft?2.2:1,N),Ft&&xt(String(Xt),dt+Math.cos(Kt)*(Rt-21),yt+Math.sin(Kt)*(Rt-21),11,N,"center",600)}let pt=et.over?st:et.v>ht+1?D("#f08a24"):N,Zt=Et(et.v);fe(dt,yt,dt+Math.cos(Zt)*36,yt+Math.sin(Zt)*36,8,pt),fe(dt+Math.cos(Zt)*34,yt+Math.sin(Zt)*34,dt+Math.cos(Zt)*(Rt-7),yt+Math.sin(Zt)*(Rt-7),3,pt),ee(dt,yt,19,pt),xt(String(Math.round(et.v)),dt,yt+1,20,pt===N?"#06203c":"#ffffff","center");let jt=et.ciel>=0?et.ciel:-1;xt(jt>=0?jt>=1e3?(jt/1e3).toFixed(1).replace(".",",")+" km":Math.round(jt/10)*10+" m":"",I+22,B+13,10,N,"center",600);for(let Xt=0;Xt<=10;Xt++)fe(I+8,B+34+Xt*12,I+(Xt%5?14:18),B+34+Xt*12,1,H);if(jt>=0){let Xt=Math.min(1,Math.log10(1+jt/100)/Math.log10(26));kt(I+22,B+34+120*(1-Xt),12,120*Xt,F,0)}let he=(Xt,Kt,Ft,Rn)=>{kt(I+202,B+Kt,56,24,D(Ft),2),xt(Xt,I+230,B+Kt+13,11,D(Rn),"center")};he("LS",8,"#153a5e","#dfe6ea"),he("MIREL",40,"#153a5e","#dfe6ea"),he(et.dir||"VPRED",72,"#153a5e","#8fe0ae"),he(et.emerg?"BRZDA":et.brake?"BRZD\xCD":"VO\u013DNO",104,et.emerg?"#a5281d":"#153a5e","#dfe6ea"),he(et.hv===!1?"HV VYP":"HV ZAP",136,"#153a5e",et.hv===!1?"#f08a24":"#8fe0ae"),xt((et.st||"").slice(0,22)+(et.sd?"  "+et.sd:""),I+8,B+178,12,N,"left",600),xt(et.nl?"R\xFDchlos\u0165 "+et.nl:et.gr||"",I+8,B+195,11,H,"left",500),xt("350 001-4",I+8,B+211,10,H,"left",500),xt(et.time,I+W-8,B+207,18,N,"right")};function _o(I,B){let W=I.osv===void 0?2:I.osv;B=Math.round(B*20)/20,ae.position.set(...I.sed===1?[-.42,2.8,7.42]:[.42,2.8,-7.42]),ae.intensity=B*W*.12;let ot=[I.time,I.st,Math.round(I.v*2),Math.round(I.kv*30),Math.round(I.i1/8),Math.round(I.pipe*25),Math.round(I.cyl*25),I.power>0,I.brake>0,I.emerg,I.over,I.hv,I.zap,Math.round((I.vzd??8.6)*10),Math.floor((I.km||0)*10),I.lim,I.nl,I.sd,I.dir,I.gr,Math.round((I.ciel??-1)/10),B,W].join();if(ot===At)return;At=ot,ce=1-B*.86,Y=B*[0,.5,.85,1.2][W],ct.setTransform(Gt,0,0,Gt,0,0),ct.textBaseline="middle",ct.fillStyle=nt("#191b1c"),ct.fillRect(0,0,1536,324);for(let M of[474,736,1114,1400])fe(M,4,M,320,4,nt("#090a0a")),fe(M+3,4,M+3,320,1,nt("#3a3e40"));kt(6,6,462,212,nt("#0c0d0e"),6),kt(30,12,414,200,nt("#2b2e30"),4),xt("KAPSCH",372,28,17,bt("#d2a63c")),kt(46,44,196,66,"#040706",3),ct.strokeStyle=nt("#8d9294"),ct.lineWidth=1,ct.strokeRect(40,38,208,78),ct.save(),ct.beginPath(),ct.rect(48,46,192,62),ct.clip(),xt(I.time+"  350 001-4",56,64,19,"#37c79a","left",600),xt((I.st||"").slice(0,20),56,91,16,"#2fae88","left",600),ct.restore();let et=(M,D,N,H,F,st,ht)=>{kt(M,D,N,H,it(F,ce,Y*.28),2),st&&xt(st,M+N/2,D+H/2+1,10,it(ht,ce,Y*.4),"center")};ct.strokeStyle=nt("#c8cccc"),ct.lineWidth=1,ct.strokeRect(42,134,212,66),ct.strokeRect(264,40,88,140),ct.strokeRect(364,40,62,140);for(let M=0;M<8;M++)et(46+M*26,138,23,27,M<4?"#d9822f":"#3a97dc",M<4?["TM","\u25C1","ZN",""][M]:"\u263E","#f6efe0"),et(46+M*26,169,23,27,M===0?"#a3262a":M<4?"#d9822f":"#3a97dc","","#fff");for(let M=0;M<5;M++){for(let D=0;D<3;D++)et(268+D*28,44+M*27,24,23,"#b9b8a4",M<3?String(M*3+D+1):M===3?"*0#"[D]:"",M<3?"#0c8a5c":"#5d6054");for(let D=0;D<2;D++)et(368+D*28,44+M*27,24,23,M===1?"#2fa572":"#b9b8a4",M===1?"EN":"","#0b3a28")}xt("OSVETLENIE PR\xCDSTROJOV",96,308,11,bt("#e8e8e0"),"center",600),yr(262,232,I.hv===!1?.42:.62),yr(332,232,.72);for(let[M,D,N,H,F,st,ht]of[[494,36,I.kv,4,"TROLEJ. NAP\xC4TIE ~","kV","E\u017D"],[618,36,I.i1,1200,"TRAK. PR\xDAD I","A","E\u017D"],[494,190,I.kv*.98,4,"TROLEJ. NAP\xC4TIE =","kV","E\u017D"],[618,190,I.i1*.98,1200,"TRAK. PR\xDAD II","A","E\u017D"]])An(M,D,104,N,H,st,ht),kt(M+2,D-24,100,15,bt("#dcc63a"),2),xt(F,M+52,D-16,9,"#17191a","center",700);vo(752,46,264,220,I),kt(1030,14,74,166,nt("#0a0b0c"),3),ct.strokeStyle=nt("#303436"),ct.lineWidth=2,ct.strokeRect(1030,14,74,166),kt(1038,26,58,40,"#140404",2),xt(String(Math.round(I.lim||0)),1067,47,30,I.over?"#ff5a3a":"#e8331f","center"),ee(1050,92,6,"#3f63ff"),ee(1084,92,6,I.over?"#ffb02a":"#3a2c10"),ee(1050,120,6,I.emerg?"#ff3a28":"#3a1210"),ee(1084,120,6,I.hv===!1?"#3a1210":"#2fd07a"),Si("VLAKOV\xDD ZAB.",1067,152,66),xt("Rad 350",1067,300,10,nt("#8d9294"),"center",500),Mr(1196,88,52,[I.pipe,I.cyl],10),Mr(1328,78,52,[I.vzd??8.6],12),Si("POTRUBIE / VALEC",1196,162,98),Si("VZDUCHOJEM",1328,152,84),kt(1156,190,92,104,nt("#0d0e0f"),4),kt(1166,200,72,84,it("#27331d",Math.max(ce,.25),Y*.5),2);{let M=it("#a9c24a",Math.max(ce,.4),Y*.4);xt((I.km||0).toFixed(1).replace(".",","),1202,228,20,M,"center"),xt("km",1202,252,12,M,"center"),xt(I.hv===!1?"VYP":"HV",1202,272,11,M,"center")}Si("JAS",1332,262,44);for(let[M,D,N]of[[1458,82,34],[1436,152,50],[1500,146,40]])kt(M-N/2,D-6,N,12,nt("#d8cf2c"),1);xt("HV ZAP",1436,153,8,nt("#1a1a1a"),"center"),xt("HV VYP",1500,147,8,nt("#1a1a1a"),"center");for(let[M,D]of[[1440,118],[1498,112]])ee(M,D,20,nt("#b0b4b4"));ee(1440,118,15,I.hv===!1?nt("#1f6a40"):it("#2fc274",Math.max(ce,.45),Y*.3)),ee(1498,112,15,I.hv===!1||I.emerg?it("#f0444c",Math.max(ce,.8)):nt("#a8303a"));for(let[M,D]of[[1430,186],[1510,184],[1428,268],[1508,262]])ee(M,D,4,nt("#c9cdcd"));for(let[M,D]of[[1506,206],[1500,244]])ee(M,D,5,nt("#d8cf2c"));for(let M of[484,728,746,1022,1106,1124,1392,1412,1526])for(let D of[8,316])Jn(M,D);for(let M of[14,460])Jn(M,228);if(I.zap===!1){let M=nt("#07090b");kt(752,46,264,220,M,2),kt(48,46,192,62,M,2),kt(1038,26,58,40,M,2),kt(1166,200,72,84,M,2);for(let[D,N]of[[1050,92],[1084,92],[1050,120],[1084,120]])ee(D,N,6,nt("#1c2022"))}re.needsUpdate=!0}let Ms=[[-1.2,1.2,-6.72,-5.4],[.74,1.16,-5.6,-4.9],[.74,1.2,-5,5],[.74,1.16,4.9,5.6],[-1.2,1.2,5.4,6.72]],br=[{x:.62,z:-6.42,yaw:0},{x:-.62,z:6.42,yaw:Math.PI}];return{scene:i,sklo:y,znaky:[_t,It],panel:_o,levers:d,prvky:$,gomb:rt,hemi:qt,sun:Jt,lamp:Ut,seats:br,can:(I,B)=>Ms.some(W=>I>=W[0]&&I<=W[1]&&B>=W[2]&&B<=W[3])&&!br.some(W=>Math.hypot(I-W.x,B-(W.z+Math.sign(-W.z)*.12))<.36)&&!(Math.hypot(I+.75,B+6.05)<.4),eyeSit:3.08,eyeStand:u+1.68,standAt:[{x:.02,z:-6.3},{x:-.02,z:6.3}]}}var P2=[{id:"hlavna",nazov:"Skri\u0148a",diely:[Qr,11014166,10293269,8129809]},{id:"pas",nazov:"P\xE1s a dvere",diely:[xi]},{id:"kabina",nazov:"Kab\xEDny",diely:[za]},{id:"ram",nazov:"R\xE1m",diely:[to,4936021]},{id:"strecha",nazov:"Strecha",diely:[Dh,10726318]},{id:"podvozok",nazov:"Podvozky",diely:[4869970]},{id:"doplnky",nazov:"Zbera\u010De",diely:[rr]}],I2=[{druh:"riadenie",prvok:"kluc",nazov:"Odomkni riadenie",popis:"Oto\u010D k\u013E\xFA\u010Dom v z\xE1mku riadenia v\u013Eavo na pulte. Zapne sa bat\xE9ria, termin\xE1l a obrazovka ETCS.",cas:2.2},{druh:"zberac",prvok:"zberac",nazov:"Zdvihni zbera\u010D",popis:"Prep\xEDna\u010Dom zbera\u010Da v\u013Eavo na pulte ho zdvihni na trolej. Voltmeter uk\xE1\u017Ee 3 kV."},{druh:"vysielacka",prvok:"vysiel",nazov:"Ohl\xE1s sa v\xFDpravcovi",popis:"Tla\u010Didlom vysiela\u010Dky (alebo T) sa ohl\xE1s a po\u017Eiadaj o povolenie na jazdu."},{druh:"navestidlo",nazov:"Po\u010Dkaj na n\xE1vestidlo",popis:"V\xFDpravca stavia vlakov\xFA cestu, na n\xE1vestidle sa rozsvieti zelen\xE1.",cas:3},{druh:"hv",prvok:"hvzap",nazov:"Zapni hlavn\xFD vyp\xEDna\u010D",popis:"Zelen\xE9 tla\u010Didlo HV ZAP vpravo na paneli pripoj\xED ru\u0161e\u0148 na nap\xE4tie z troleje.",cas:1.5},{druh:"kompresor",prvok:"kompresor",nazov:"Zapni kompresor",popis:"Po\u010Dkaj, k\xFDm hlavn\xFD vzduchojem dosiahne 8,5 baru. Sleduj prav\xFD manometer.",cas:9},{druh:"ventil",prvok:"ventil",nazov:"Zapni ventil\xE1tory motorov",popis:"Chladia trak\u010Dn\xE9 motory a odporn\xEDky, bez nich sa nesmie jazdi\u0165.",cas:2.5},{druh:"svetla",prvok:"svetla",nazov:"Zapni reflektory",popis:"Prep\xEDna\u010D svetiel v\u013Eavo na pulte alebo kl\xE1ves A.",cas:.6},{druh:"brzda",prvok:"brzda",nazov:"Sk\xFA\u0161ka brzdy",popis:"Zabrzdi aspo\u0148 na 5 (Q alebo brzdi\u010D vpravo) a po\u010Dkaj na 2 bary v brzdovom valci."},{druh:"smer",prvok:"smer",nazov:"Smer vpred",popis:"\u013Dav\xFA p\xE1ku smeru prestav do polohy vpred (alebo R).",cas:.6},{druh:"odchod",prvok:"tah",nazov:"Odbrzdi a rozbehni sa",popis:"Skontroluj zelen\xFA, odbrzdi (E) a oran\u017Eovou p\xE1kou pridaj \u0165ah (W)."}],Zu={start:I2,tlak:8.5,id:"350",nazov:"Rad 350 \u201EGorila\u201C",popis:"Elektrick\xFD ru\u0161e\u0148, 4 000 kW, 160 km/h",spec:Yu,farby:P2,exterier:R2,interier:C2};var eo=[Zu];var En={len:24.5,bogie:8.6,wheel:.46,mass:41e3,brake:43e3},at=1.25,Xe=1.41,$e=1.34,Re=11.95,Na=3.46,Fa=1.86,L2=2.06,D2=2.98,ke=i=>(i-4.5)*Fa,Hn=11736347,gi=15787724,z2=8817550,Bn=2369578,ka=1316118,ze=12172731,Vn=(i=0,t=9,e=1.36,n=L2,s=D2)=>{let r=[];for(let o=i;o<=t;o++)r.push([ke(o)-e/2,ke(o)+e/2,n,s]);return r},Ju=()=>[-1,1].map(i=>[i*11.2-.23,i*11.2+.23,2.12,2.95]);function Ku(i,t,e,n,s,r,o){let a=[n,s];for(let l of o)a.push(l[0],l[1]);a.sort((l,c)=>l-c);for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l];if(h-c<1e-4)continue;let u=o.find(f=>(c+h)/2>f[0]&&(c+h)/2<f[1]);for(let[f,d,m]of r)for(let[g,x]of u?[[f,Math.min(d,u[2])],[Math.max(f,u[3]),d]]:[[f,d]])if(x-g>1e-4){let p=[[t,g,h],[t,g,c],[t,x,c],[t,x,h]];i.quad(...e>0?p:p.reverse(),m)}}}var zh=(i,t,[e,n,s,r],o,a,l,c)=>{let h=(e+n)/2,u=(s+r)/2;i.box(t*o,s,h,l,a,n-e+a,c).box(t*o,r,h,l,a,n-e+a,c).box(t*o,u,e,l,r-s,a,c).box(t*o,u,n,l,r-s,a,c)};function or({L:i,P:t,pas:e,batoz:n}){let s=new Bt,r=new Bt,o=12,a=[],l=e||[[.96,1.92,Hn],[1.92,3.12,gi],[3.12,3.34,Hn]];for(let c=0;c<=o;c++){let h=c/o*Math.PI;a.push([Math.sign(Math.cos(h))*Math.abs(Math.cos(h))**.62*Xe,3.34+Math.sin(h)**.72*.7])}for(let c=0;c<o;c++){let[h,u]=a[c],[f,d]=a[c+1];s.quad([h,u,Re],[h,u,-Re],[f,d,-Re],[f,d,Re],c===0||c===o-1?7304568:z2)}for(let[c,h]of[[-1,i],[1,t]]){let u=[...h,...Ju()];Ku(s,c*Xe,c,-Re,Re,l,u);for(let f of u){zh(s,c,f,Xe,.045,.04,ze);let d=c*(Xe-.012),m=[[d,f[2],f[1]],[d,f[2],f[0]],[d,f[3],f[0]],[d,f[3],f[1]]];r.quad(...c>0?m:m.reverse(),1780272),f[1]-f[0]>1&&s.box(c*Xe,f[3]-.26,(f[0]+f[1])/2,.03,.025,f[1]-f[0],ze)}for(let f of[-1,1]){let d=f*11.2;for(let m of[-.41,.41])s.box(c*Xe,2.18,d+m,.02,2,.018,Bn);s.box(c*Xe,3.17,d,.02,.018,.82,Bn);for(let m of[-.52,.52])s.rod([c*1.46,1.45,d+m],[c*1.46,2.75,d+m],.015,ze);s.box(c*1.43,2.02,d-.28,.04,.03,.12,ze);for(let[m,g]of[[.5,1.36],[.82,1.32]])s.box(c*g,m,d,.26,.035,.76,Bn);s.box(c*1.25,.72,d-.38,.1,.5,.02,Bn).box(c*1.25,.72,d+.38,.1,.5,.02,Bn),s.box(c*(Xe+.004),2.5,f*9.95,.01,.62,.5,13095122),zh(s,c,[f*9.95-.25,f*9.95+.25,2.19,2.81],Xe,.035,.03,ze)}s.box(c*(Xe+.004),1.92,0,.012,.025,2*Re,14201946).box(c*1.36,.93,0,.1,.1,2*Re,Bn)}if(n)for(let c of[-1,1]){s.box(c*(Xe+.02),2.16,n,.05,2.1,1.9,14472122);for(let h=-4;h<=4;h++)s.box(c*(Xe+.05),2.16,n+h*.21,.015,2,.03,12169625);s.box(c*(Xe+.05),3.24,n-.6,.05,.05,3.4,Bn).box(c*(Xe+.05),2.1,n+.8,.05,.3,.04,ze)}for(let c of[-1,1]){let h=[0,2.2,c*Re],u=[[Xe,.96],[Xe,3.34],...a,[-Xe,3.34],[-Xe,.96]];for(let f=0;f<u.length;f++){let d=u[f],m=u[(f+1)%u.length],g=[h,[d[0],d[1],c*Re],[m[0],m[1],c*Re]];s.tri(...c>0?g:[g[0],g[2],g[1]],9310486)}s.box(0,2.32,c*(Re+.005),.86,2.02,.03,4936020).box(0,2.6,c*(Re+.025),.42,.8,.02,1185819);for(let f of[-1,1])s.rod([f*.56,1.3,c*(Re+.17)],[f*.56,3.3,c*(Re+.17)],.15,ka,12),s.rod([f*.875,1.05,c*(Re-.1)],[f*.875,1.05,c*12.18],.09,Bn,12).rod([f*.875,1.05,c*12.18],[f*.875,1.05,c*12.24],.24,3883075,18),s.box(f*1.2,1.45,c*(Re+.02),.16,.16,.05,7998476);s.rod([-.56,3.38,c*(Re+.17)],[.56,3.38,c*(Re+.17)],.15,ka,12).rod([0,1,c*Re],[0,.95,c*12.34],.05,Bn,8).rod([0,1,c*12.3],[0,.6,c*12.26],.04,Bn,8);for(let f of[-.38,.38])s.rod([f,.98,c*12],[f*.9,.62,c*12.2],.028,ka,6)}s.quad([-1.36,.96,-Re],[1.36,.96,-Re],[1.36,.96,Re],[-1.36,.96,Re],Bn);for(let[c,h,u,f,d,m]of[[-.85,-3.2,.7,.5,2.2,3817282],[.85,-2.6,.7,.45,1.5,3356730],[.8,1.1,.75,.5,2,3817282],[-.85,1.6,.7,.4,1.6,3027765]])s.box(c,.93-f/2,h,u,f,d,m);s.rod([0,.62,3.2],[0,.62,5.2],.2,4870227,14).rod([-.4,.55,-5.2],[-.4,.55,-4.4],.17,4870227,14);for(let c of[-9.9,-5,0,5,9.9])s.box(0,4.06,c,.5,.1,.42,7304568);return{telo:s.build(),sklo:r.build()}}var Ua=null,$u=[.75,.5].map(i=>new se({vertexColors:!0,roughness:i,metalness:.25}));function no(){if(!Ua){let e=new Bt,n=new Bt,s=3949125;for(let r of[-1,1]){e.box(r*1,.6,0,.13,.17,3.3,s).box(r*1,.45,0,.17,.2,.9,s);for(let o of[-1.3,1.3]){e.box(r*1.03,.46,o,.2,.25,.3,2961972).rod([r*1.12,.46,o],[r*1.16,.46,o],.1,9080721,12);for(let a of[-.27,.27])for(let l=0;l<4;l++)e.rod([r*1.03,.46+l*.05,o+a],[r*1.03,.49+l*.05,o+a],.07,l%2?7830912:5593950,8)}for(let o=0;o<6;o++)e.rod([r*1.03,.42+o*.075,0],[r*1.03,.465+o*.075,0],.13,o%2?8357256:5922915,12)}e.box(0,.62,0,2,.2,.5,s);for(let r of[-1.62,1.62])e.box(0,.6,r,2,.12,.1,s);for(let r of[-1,1])n.rod([r*.69,0,0],[r*.82,0,0],.46,8815228,28).rod([r*.675,0,0],[r*.69,0,0],.488,10132896,28).rod([r*.82,0,0],[r*.825,0,0],.38,3814963,24).rod([r*.825,0,0],[r*.86,0,0],.12,7170146,12);n.rod([-.7,0,0],[.7,0,0],.08,4867393,8);for(let r of[-.3,.3])n.rod([r-.05,0,0],[r+.05,0,0],.3,9409169,20);Ua=[e.build(),n.build()]}let i=new ie,t=new gt(Ua[0],$u[0]);return t.castShadow=!0,i.add(t),i.userData.wheels=[-1.3,1.3].map(e=>{let n=new gt(Ua[1],$u[1]);return n.position.set(0,.46,e),n.castShadow=!0,i.add(n),n}),i}function ar({L:i,P:t,zad:e,steny:n=14867659,spodok:s=10259310,podlaha:r=5988194,koberec:o=7023150,zaves:a=10104618}){let l=new Bt,c=Re-.04;l.quad([-$e,at,c],[$e,at,c],[$e,at,-c],[-$e,at,-c],r),o&&l.box(o[1]??0,at+.004,0,.56,.008,18.5,o[0]??o);let h=[[-$e,3.2],[-1.12,3.4],[-.6,Na],[.6,Na],[1.12,3.4],[$e,3.2]];for(let u=1;u<h.length;u++)l.quad([h[u-1][0],h[u-1][1],-c],[h[u][0],h[u][1],-c],[h[u][0],h[u][1],c],[h[u-1][0],h[u-1][1],c],15723746);for(let[u,f]of[[-1,i],[1,t]]){let d=[...f,...Ju()];Ku(l,u*$e,-u,-c,c,[[at,1.9,s],[1.9,3.2,n]],d);for(let m of d)if(zh(l,u,m,1.372,.03,.075,ka),m[1]-m[0]>1){if(l.box(u*($e-.03),m[2]-.02,(m[0]+m[1])/2,.09,.03,m[1]-m[0]+.1,ze),a)for(let g of[0,1])for(let x=0;x<4;x++)l.box(u*($e-.035-x%2*.012),(m[2]+m[3])/2+.03,m[g]+(g?-1:1)*(.02+x*.035),.012,m[3]-m[2]+.1,.036,x%2?a:new Ot(a).multiplyScalar(.8).getHex());l.rod([u*($e-.04),m[3]+.09,m[0]-.05],[u*($e-.04),m[3]+.09,m[1]+.05],.009,ze)}l.box(u*($e-.02),at+.09,0,.05,.16,18.6,4869455)}return[-1,1].forEach((u,f)=>{let[d,m]=e[f],g=9.35,x=10.55,p=u*(g+x)/2;for(let v of[-1,1])l.box(v*.88,2.35,u*(c-.02),.94,2.24,.03,14275780).box(v*.43,2.27,u*(c-.03),.05,2.08,.06,9410197).box(v*.46,2.27,u*12.13,.05,2.1,.4,1908513).box(v*.445,2.27,u*12.02,.05,2.06,.03,3422266).box(v*.445,2.27,u*12.14,.05,2.06,.03,3422266).box(v*.445,2.27,u*12.26,.05,2.06,.03,3422266);l.box(0,3.38,u*(c-.02),.9,.18,.03,14275780).box(0,3.29,u*(c-.03),.9,.05,.06,9410197).box(0,3.33,u*12.13,.96,.06,.4,1908513).box(0,at-.02,u*12.1,.92,.05,.46,7172981);for(let v=0;v<5;v++)l.box(0,at+.008,u*(11.95+v*.075),.8,.006,.02,9278614);for(let[v,y]of[[-$e,d],[m,$e]]){if(y-v<.1)continue;l.box((v+y)/2,2.34,p,y-v,2.2,x-g,14275263);let _=v<-1?y+.008:v-.008,C=v<-1?1:-1;l.box(_,2.25,p,.014,1.95,.62,12166527).box(_+C*.02,2.2,p-.22,.03,.03,.1,ze).box(_+C*.006,2.95,p,.012,.14,.2,2382246)}for(let v of[g,x]){l.box((Math.max(-$e,d)+Math.min($e,m))/2,3.38,u*v,m-d,.12,.05,9410197);for(let y of[d,m])Math.abs(y)<1.3&&l.box(y,2.3,u*v,.04,2.1,.07,9410197)}for(let v of[-1,1])l.box(v*($e-.02),2,u*11.2,.04,.03,.14,ze).box(v*1.05,at+.006,u*11.2,.5,.012,.7,3882817);l.box(-.9,1.75,u*(c-.14),.4,.9,.2,8357766),l.rod([1.1,1.5,u*(c-.1)],[1.1,1.95,u*(c-.1)],.07,12854813,12)}),l}function ju(i){let t=new Bt,e=10199972,n=2.04,s=at+n/2;t.box(0,at+.42,0,i,.84,.028,e).box(0,at+.42,.016,i-.2,.6,.006,8818319).box(0,at+.42,-.016,i-.2,.6,.006,8818319).box(0,at+n-.09,0,i,.18,.028,e);for(let r of[-1,1])t.box(r*(i/2-.06),s,0,.12,n,.028,e).box(r*(i/2-.125),at+1.35,0,.014,1.02,.034,2500907);t.box(0,at+.85,0,i-.24,.014,.034,2500907).box(0,at+n-.19,0,i-.24,.014,.034,2500907);for(let r of[-1,1])t.box(i/2-.07,at+1,r*.03,.03,.26,.03,ze);return t.build()}function cr(i,t=-9,e=9){let n=new Bt;for(let s of i)for(let r=t;r<=e+.01;r+=1.86)n.box(s,Na-.03,r,.14,.03,1.2,16774102);for(let s of[-1,1])n.box(0,Na-.03,s*11.2,.3,.03,.3,16774102);return n.build()}function Oa(i,t,e,n,s,r=.47,o=!0){let a=new Ot(s).multiplyScalar(.78).getHex();if(i.box(t,at+.4,e+n*.02,r,.13,.47,s).box(t,at+.29,e,r-.04,.1,.42,3356730).box(t,at+.8,e-n*.25,r,.74,.1,s,0,-n*.13).box(t,at+1.2,e-n*.29,r*.72,.16,.09,a,0,-n*.13).box(t,at+1.22,e-n*.245,r*.66,.13,.01,15525850,0,-n*.13).box(t,at+.12,e-n*.05,.08,.24,.3,5593435),o)for(let l of[-1,1])i.box(t+l*(r/2+.005),at+.64,e+n*.02,.035,.04,.34,2500907)}function Qu(i,t,e,n,s,r=.6,o=[8006180,2903920,3626298,3354670,9071162,5922662]){let a=t*1.1;for(let l of[-.16,-.05,.06,.17])i.rod([a+l,3.06,e],[a+l,3.06,n],.01,ze,5);for(let l=e;l<=n+.01;l+=(n-e)/Math.max(1,Math.round((n-e)/1.86)))i.box(a,3.05,l,.46,.03,.025,8225669);for(let l=e+.35;l<n-.3;l+=.62)if(s()<r){let c=.17+s()*.08,h=o[s()*o.length|0];i.box(a,3.07+c/2,l,.32,c,.38+s()*.16,h,(s()-.5)*.2),i.box(a-t*.165,3.07+c*.6,l,.015,.02,.12,1381653)}}var tf=[15251606,14460547,15779494,13209450,14921868,11039053],ef=[2759700,4861984,7031340,11569744,1446415,10131088,8010268],nf=[3099243,9187119,4153157,13222836,4472892,12024372,6965874,2783878,14276303,8007498,5529706],sf=[2371658,2829102,4997688,3820131,7038038];var wn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},U2=new Fn(1,12,9),k2=new Fn(1,7,5),ve=(i,t,e,n,s,r,o,a,l,c)=>i.geo(c?k2:U2,l,new St().makeScale(r,o,a).setPosition(e,n,s).premultiply(t)),en=(i,t,e,n,s,r,o,a=8)=>{let l=new O(...e),c=new O(...n),h=c.clone().sub(l),u=h.length();i.geo(new De(r,s,u,a,1),o,new St().compose(l.add(c).multiplyScalar(.5),new Oe().setFromUnitVectors(new O(0,1,0),h.normalize()),new O(1,1,1)).premultiply(t))},Je=(i,t,e,n,s,r,o,a,l,c=0)=>i.geo(new Ae(r,o,a),l,new St().makeRotationX(c).setPosition(e,n,s).premultiply(t));function Ba(i,t,e,n,s){en(i,t,[0,e-.13,n+.01],[0,e-.02,n],.052,.048,s.plet),ve(i,t,0,e+.075,n-.005,.078,.108,.094,s.plet),ve(i,t,0,e+.065,n-.1,.013,.021,.017,s.plet,1);for(let r of[-1,1])ve(i,t,r*.03,e+.09,n-.09,.012,.0085,.008,16052714,1),ve(i,t,r*.03,e+.09,n-.0965,.0055,.0062,.004,2759956,1),Je(i,t,r*.031,e+.108,n-.092,.027,.005,.008,s.vlasy),ve(i,t,r*.078,e+.075,n+.005,.011,.026,.016,s.plet,1);if(Je(i,t,0,e+.024,n-.089,.036,.007,.008,s.zena?11552063:10246730),s.ciapka&&(i.geo(new De(.118,.092,.06,18),s.ciapka,new St().makeRotationX(.06).setPosition(0,e+.165,n).premultiply(t)),en(i,t,[0,e+.128,n],[0,e+.145,n],.094,.094,11017244,18),Je(i,t,0,e+.125,n-.115,.13,.008,.07,1184274,.25),ve(i,t,0,e+.165,n-.1,.016,.018,.008,14266954,1)),!s.plesaty&&(ve(i,t,0,e+.115,n+.016,.086,s.ciapka?.06:.088,.094,s.vlasy),s.zena)){ve(i,t,0,e+.02,n+.052,.082,.13,.055,s.vlasy);for(let r of[-1,1])ve(i,t,r*.074,e+.03,n+.02,.022,.1,.045,s.vlasy,1)}if(s.okuliare)for(let r of[-1,1])i.geo(new js(.019,.0028,5,14),1447446,new St().makeTranslation(r*.031,e+.09,n-.103).premultiply(t));if(s.sluch)for(let r of[-1,1])ve(i,t,r*.088,e+.075,n+.005,.02,.036,.032,1776413,1)}var Uh=i=>{let t=i()<.5;return{zena:t,plet:tf[i()*tf.length|0],vlasy:ef[i()*ef.length|0],hore:nf[i()*nf.length|0],dole:sf[i()*sf.length|0],topanky:i()<.6?1841689:13815752,plesaty:!t&&i()<.14,okuliare:i()<.25,sluch:i()<.15,m:.93+i()*.13}},lr=class{constructor(t){this.b=new Bt,this.pa=[],this.r=wn(t),this.n=0}fix(t,e){for(;this.pa.length*3<this.b.p.length*4;)this.pa.push(t.x,t.y,t.z,e)}sedi(t,e,n,s,r){let{b:o,r:a}=this,l=Uh(a),c=l.m,h=new St().makeRotationY(s+(a()-.5)*.12).scale(new O(c,c,c)).setPosition(t,e+.47*(1-c),n),u=.05+a()*.06;r=r||["nic","mobil","kniha","nic","mobil","notes","kava"][a()*7|0],this.n++,ve(o,h,0,.56,.08,.175,.115,.16,l.dole),ve(o,h,0,.77,.1+u*.4,.165,.27,.115,l.hore),ve(o,h,0,.95,.1+u,.195,.1,.1,l.hore),!l.zena&&a()<.4&&Je(o,h,0,.9,0+u,.07,.2,.02,15328990,.12);for(let m of[-1,1]){let g=.075+a()*.06;en(o,h,[m*.085,.55,.03],[m*g*1.1,.55,-.4],.085,.062,l.dole,9),ve(o,h,m*g*1.1,.55,-.4,.063,.063,.063,l.dole,1),en(o,h,[m*g*1.1,.54,-.41],[m*g,.09,-.36],.058,.043,l.dole),ve(o,h,m*g,.045,-.41,.045,.045,.125,l.topanky,1)}if({nic:[[-.07,.65,-.17],[.07,.66,-.19]],mobil:[[-.09,.66,-.16],[.06,.8,-.26]],kniha:[[-.09,.76,-.27],[.09,.76,-.27]],notes:[[-.09,.68,-.3],[.09,.68,-.3]],kava:[[-.09,.65,-.16],[.12,.83,-.26]],je:[[-.13,.79,-.34],[.13,.82,-.32]]}[r].forEach((m,g)=>{let x=g?1:-1,p=[x*.235,.74,.03];ve(o,h,x*.185,.955,.1+u,.062,.062,.062,l.hore,1),en(o,h,[x*.19,.95,.1+u],p,.054,.045,l.hore),ve(o,h,...p,.046,.046,.046,l.hore,1),en(o,h,p,m,.043,.032,l.hore),ve(o,h,...m,.035,.028,.045,l.plet,1)}),r==="mobil"&&Je(o,h,.045,.85,-.28,.07,.14,.009,1052948,-.35),r==="kniha")for(let m of[-1,1])Je(o,h,m*.065,.8,-.3,.125,.19,.012,m>0?15789280:15131091,-.6);r==="notes"&&(Je(o,h,0,.64,-.32,.31,.015,.21,10132897),Je(o,h,0,.745,-.44,.31,.2,.01,2763824,-.25)),r==="kava"&&en(o,h,[.11,.8,-.3],[.11,.9,-.3],.028,.036,15921128,10),r==="je"&&(Je(o,h,.13,.82,-.4,.008,.008,.16,13225168),Je(o,h,-.13,.79,-.42,.01,.008,.16,13225168));let d=new O(0,1,.09+u).applyMatrix4(h);this.fix(d,0),Ba(o,new St().makeRotationX(r==="nic"?0:-.22).setPosition(0,1.11,.08+u).premultiply(h),0,0,l),this.fix(d,1+a()*60)}lezi(t,e,n){let{b:s,r}=this,o=Uh(r),a=new St().setPosition(t,e,n),l=[9187124,3099256,6975314,8022666][r()*4|0];ve(s,a,0,.05,0,.62,.12,.22,l),ve(s,a,.45,.04,0,.42,.09,.17,l),ve(s,a,.78,.07,.02,.09,.12,.13,l,1),en(s,a,[-.62,.06,0],[-.42,.06,0],.07,.15,o.hore,10);let c=r()<.5?1:-1;this.fix(new O,0),Ba(s,new St().makeRotationZ(Math.PI/2).multiply(new St().makeRotationY(c>0?Math.PI/2:.9*Math.PI)).setPosition(-.66,.1,0).premultiply(a),0,0,{...o,okuliare:!1,sluch:!1}),this.fix(new O,0),this.n++}stoji(t,e,n,s,r={}){let o={...Uh(this.r),...r},a=new St().makeRotationY(s).setPosition(t,e,n),l=this.b;rf(l,a,o);for(let h of[-1,1])of(l,new St().makeTranslation(h*.09,.88,0).premultiply(a),o),af(l,new St().makeRotationX(.75).setPosition(h*.21,1.41,0).premultiply(a),o,h);let c=new O(0,1.5,0).applyMatrix4(a);this.fix(c,0),Ba(l,a,1.57,0,o),this.fix(c,1+this.r()*60),this.n++}build(){let t=this.b.build();return t.setAttribute("pa",new Vt(this.pa,4)),t}};function rf(i,t,e){if(ve(i,t,0,.93,0,.165,.13,.115,e.dole),en(i,t,[0,.9,0],[0,1.4,0],.15,.165,e.hore,14),ve(i,t,0,1.4,0,.2,.1,.105,e.hore),e.uniforma){Je(i,t,0,1.3,-.145,.09,.22,.03,15789800,.05),Je(i,t,0,1.28,-.163,.035,.2,.012,11017244,.05);for(let n of[1,1.08,1.16])ve(i,t,.02,n,-.155,.011,.011,.008,14266954,1);Je(i,t,.1,1.31,-.13,.06,.018,.02,15328990),Je(i,t,-.24,.86,.02,.09,.2,.26,3810328),en(i,t,[-.22,.95,.02],[.15,1.46,0],.012,.012,3810328,5)}e.zastera&&Je(i,t,0,.9,-.15,.3,.55,.02,15921386)}function of(i,t,e){en(i,t,[0,.02,0],[0,-.42,0],.088,.062,e.dole,9),en(i,t,[0,-.42,0],[0,-.82,.01],.062,.048,e.dole,9),ve(i,t,0,-.835,-.045,.047,.045,.13,e.topanky,1)}function af(i,t,e,n,s){ve(i,t,0,0,0,.066,.066,.066,e.hore,1),en(i,t,[0,0,0],[n*.03,-.27,.01],.056,.046,e.hore),en(i,t,[n*.03,-.27,.01],[n*.02,-.5,s?-.12:-.05],.046,.034,e.hore),ve(i,t,n*.02,-.55,s?-.14:-.06,.034,.05,.036,e.plet,1),s&&Je(i,t,n*.01,-.58,-.2,.08,.02,.16,1908771)}function io(i,t){let e={plet:14724746,vlasy:5916214,hore:1911626,dole:1712696,topanky:1118481,ciapka:1911626,uniforma:1,...t},n=new ie,s=()=>new St,r=(h,u,f)=>{let d=new Bt;h(d);let m=d.build();m.setAttribute("pa",new Vt(new Float32Array(d.p.length/3*4),4));let g=new gt(m,i);return g.position.set(u,f,0),n.add(g),g};r(h=>rf(h,s(),e),0,0);let o=r(h=>Ba(h,s(),0,0,e),0,1.57),a=[-1,1].map(h=>r(u=>of(u,s(),e),h*.09,.88)),l=[-1,1].map(h=>r(u=>af(u,s(),e,h,h>0&&!e.vypravka),h*.215,1.41));if(e.vypravka){let h=new ie,u=(d,m,g,x)=>{let p=new gt(new De(d,d,m,24),new Ue({color:g,emissive:x,emissiveIntensity:.45}));return p.rotation.x=Math.PI/2,p.position.y=-.3,p},f=new gt(new De(.014,.014,.26,8),new Ue({color:7031340}));f.position.y=-.09,h.add(f,u(.15,.012,16053486,5592399),u(.105,.02,1350204,821808)),h.position.set(.02,-.56,-.06),l[1].add(h)}let c=e.vypravka&&r(h=>{let u=s(),f=[-.055,-.27,-.17],d=[.165,.17,-.165];ve(h,u,0,0,0,.066,.066,.066,e.hore,1),en(h,u,[0,0,0],f,.056,.048,e.hore),ve(h,u,...f,.049,.049,.049,e.hore,1),en(h,u,f,d,.046,.034,e.hore),ve(h,u,...d,.034,.045,.036,e.plet,1),Je(h,u,.208,.183,-.15,.026,.022,.06,14212318),ve(h,u,.208,.178,-.178,.017,.02,.02,14212318,1)},-.215,1.41);return c&&(c.visible=!1),n.userData.hyb=(h,u,f,d=0,m=0,g=0)=>{let x=Math.sin(h)*.5*u;a[0].rotation.x=x,a[1].rotation.x=-x,l[0].rotation.x=-x*.8,l[1].rotation.x=.75+x*.25+(1-u)*.35,e.vypravka&&(l[1].rotation.x=-x*.8*(1-d)+.1+d*2.75),c&&(l[1].rotation.z=Math.sin(f*5.2)*.42*d*m,c.visible=g>0,l[0].visible=!(g>0)),o.rotation.y=u>.5?0:Math.sin(f*.7)*.35,o.rotation.x=u>.5?0:-.15,g>0&&(o.rotation.x=o.rotation.y=0)},n}var Ha=Vn();function cf(i){let t=i?-.18:0,e=i?[-.92]:[-.54,-1.04],n=i?[.4,1]:[.54,1.04],s=i?.56:.47;return{zad:[[-.42,.42],[-.42,.42]],exterier:()=>or({L:Ha,P:Ha,pas:i&&[[.96,1.92,Hn],[1.92,3.12,gi],[3.12,3.2,15252780],[3.2,3.34,Hn]]}),svetla:()=>cr([-.35,.35]),interier(){let r=wn(i?11:7),o=ar({L:Ha,P:Ha,zad:[[-.42,.42],[-.42,.42]],koberec:i?[5906480,t]:3819090,zaves:i?8004144:3103352,steny:i?15327437:14867659}),a=[];for(let l=0;l<10;l++)for(let c of[-1,1]){for(let h of[-1,1])for(let u of c<0?e:n){let f=ke(l)-h*.62;Oa(o,u,f,h,i?9054776:3104646,s),a.push({x:u,z:f,ry:h>0?Math.PI:0})}o.box(c*1.05,at+.72,ke(l),.56,.03,.4,i?8014378:13218956).box(c*1.28,at+.5,ke(l),.05,.42,.06,8225669),i&&o.rod([c*1.22,at+.735,ke(l)],[c*1.22,at+.9,ke(l)],.01,13214282,8).rod([c*1.22,at+.88,ke(l)],[c*1.22,at+.98,ke(l)],.05,16768922,14),r()<.45&&o.rod([c*1,at+.735,ke(l)+.08],[c*1,at+.93,ke(l)+.08],.032,r()<.5?7320792:9189924,10),r()<.3&&o.box(c*.95,at+.74,ke(l)-.06,.21,.012,.28,15657696,r())}for(let l of[-1,1])Qu(o,l,-9.25,9.25,r);for(let l of[-1,1])for(let c of[-1,1])o.box(c*.88,2.35,l*9.33,.92,2.2,.04,14275263);return{b:o,S:a}},os:[[-11.9,0],[-9.6,0],[-9,t],[9,t],[9.6,0],[11.9,0]],chodba:[[t-.2,t+.2,-9.5,9.5],[-.24,.2,-10.8,-9.2],[-.24,.2,9.2,10.8]]}}var lf={id:"B",nazov:"Ve\u013Ekopriestorov\xFD voze\u0148 2. triedy",napis:["2","B  2. trieda"],obsad:.6,...cf(!1)},hf={id:"AP",nazov:"Ve\u013Ekopriestorov\xFD voze\u0148 1. triedy",napis:["1","A  1. trieda"],obsad:.45,...cf(!0)};var ni=.6,N2=[[.96,1.92,Hn],[1.92,3.12,gi],[3.12,3.2,15252780],[3.2,3.34,Hn]],uf=[[.96,1.7,2307676],[1.7,1.78,gi],[1.78,3.34,2307676]];function so({druh:i="sed",n:t=10,farba:e=9190190,drevo:n=11108687,pas:s,seed:r=21,prva:o,zaves:a=10711084,kob:l=8010286}){let c=Vn(0,t-1),h=t<10?[...Vn(0,t-1),...Vn(t,9,.7,2.75,2.98)]:Vn(),u=ke(t-1)+Fa/2,f=[[.74,1.2,-10.8,10.8]];for(let d=0;d<t;d++)f.push([.35,.8,ke(d)-.2,ke(d)+.2],[-1,.45,ke(d)-.17,ke(d)+.17]);return t<10&&f.push([-.35,1.2,u+.3,9.1]),{zad:[[.5,1.34],[.5,1.34]],exterier:()=>or({L:c,P:h,pas:s,batoz:t<10?u+2.6:0}),svetla:()=>cr([-.4,.97]),interier(){let d=wn(r),m=ar({L:c,P:h,zad:[[.5,1.34],[.5,1.34]],koberec:[l,.97],zaves:a,steny:15130572}),g=[],x=[];for(let p=0;p<=t;p++)m.box((-1.34+ni)/2,2.34,(p-5)*Fa,ni+1.34,2.2,.05,n);for(let p=0;p<t;p++){let v=ke(p);if(i==="sed")for(let y of[-1,1]){for(let _ of[-1.06,-.5,.06]){let C=v-y*.6;Oa(m,_,C,y,e,.53,!!o),g.push({x:_,z:C,ry:y>0?Math.PI:0})}m.box(-.5,at+1.55,v-y*.9,.42,.28,.02,4026255).box(-.5,at+1.55,v-y*.893,.38,.07,.02,5208642).box(-.4,3,v-y*.72,1.7,.03,.36,8225669);for(let _=0;_<3;_++)d()<.55&&m.box(-1.05+_*.55,3.12,v-y*.72,.42,.2,.3,[2903920,8006180,3354670,3626298][d()*4|0])}else for(let y of i==="lez"?[-1,1]:[1]){for(let _ of i==="lez"?[.42,1.08,1.72]:[.42,1.12,1.78]){let C=v-y*.6;m.box(-.37,at+_,C,1.86,.09,.6,i==="lez"?3104646:7031340).box(-.37,at+_+.075,C,1.82,.07,.56,15855592).box(-1.1,at+_+.15,C,.34,.09,.44,16777215),m.rod([-.9,at+_+.28,C+y*.3],[.1,at+_+.28,C+y*.3],.012,ze,6),x.push([-.37,at+_+.11,C])}g.push({x:-.2,z:v-y*.55,ry:y>0?Math.PI:0});for(let _ of[-.1,.1])m.rod([.45+_*.6,at,v-y*.26],[.45+_*.6,at+1.75,v-y*.26],.012,ze,6);for(let _=1;_<6;_++)m.rod([.39,at+_*.28,v-y*.26],[.51,at+_*.28,v-y*.26],.01,ze,6)}i==="loz"&&m.box(-1.02,at+.42,v+.72,.6,.84,.36,9069112).box(-1.02,at+.86,v+.7,.64,.04,.42,16053488).rod([-1.02,at+.88,v+.68],[-1.02,at+.885,v+.68],.13,13226708,20).rod([-1.02,at+.9,v+.84],[-1.02,at+1.02,v+.84],.014,ze,8).box(-1.02,at+1.45,v+.885,.5,.7,.02,10466493).box(-.15,at+.95,v+.76,.7,1.9,.26,9069112).box(.05,at+1,v+.62,.02,.14,.02,ze),i!=="loz"&&(m.box(-1.16,at+.72,v,.32,.03,.36,o?8014378:13215083),d()<.6&&m.rod([-1.15,at+.735,v],[-1.15,at+.92,v],.03,7320792,10));for(let y of[-1,1]){let _=v+y*.62;if(i==="loz")m.box(ni,2.34,_,.045,2.2,.58,n);else{m.box(ni,1.72,_,.045,.94,.58,n).box(ni,3.3,_,.045,.3,.58,n);for(let C of[-.28,.28])m.box(ni,2.67,_+C,.045,.98,.035,7032364)}}m.box(ni,3.32,v,.05,.28,.7,n).box(ni+.03,3.33,v,.012,.13,.16,15921126),m.rod([ni+.03,2.2,v+.33],[ni+.03,2.5,v+.33],.012,ze)}return t<10&&F2(m,u,d),m.rod([1.27,2,-9.2],[1.27,2,u],.017,ze,8),{b:m,S:g,lezia:x}},os:[[-11.9,0],[-10.9,.1],[-10.5,.96],[10.5,.96],[10.9,.1],[11.9,0]],chodba:f}}function F2(i,t,e){let n=(s,r,o)=>i.geo(new js(.33,.018,6,24),1513498,new St().makeRotationY(Math.PI/2).setPosition(s,r,o));for(let s=0;s<5;s++){let r=-1.12+s*.13,o=t+1+s*.1,a=[12854813,2382246,3115594,14725662,14606046][s];n(r,at+.36,o),n(r,at+.36,o+1.05);let l=[r,at+.36,o],c=[r,at+.36,o+1.05],h=[r,at+.85,o+.35],u=[r,at+.85,o+.85],f=[r,at+.36,o+.45];i.rod(l,f,.012,a,6).rod(l,h,.012,a,6).rod(f,h,.016,a,6).rod(h,u,.016,a,6).rod(f,u,.016,a,6).rod(u,c,.014,a,6).box(r,at+.93,o+.32,.08,.05,.22,1381653).rod([r-.05,at+.98,o+.83],[r+.05,at+.98,o+.83],.012,2236962,6).rod(u,[r,at+.98,o+.83],.012,a,6)}i.box(-.86,at+1.2,t+1.6,.9,.05,.05,ze);for(let s=0;s<16;s++){let r=.24+e()*.3;i.box(-1+s%3*.42,at+.02+r/2+(s>8?.5:0),t+3.4+(s%9/3|0)*.62,.36,r,.5,[10715471,12096090,8006180,2903920,3354670,9071162][e()*6|0],(e()-.5)*.2)}i.box(-.98,at+.74,t+5.9,.66,.04,1.1,9069112).box(-.98,at+.37,t+5.42,.6,.72,.04,9069112).box(-.98,at+.37,t+6.38,.6,.72,.04,9069112).box(-1,at+.77,t+5.8,.3,.02,.22,15789280);for(let s=t+.6;s<t+6.4;s+=1.2)i.box(-1.3,at+1,s,.05,1.9,.06,9278356)}var ff={id:"BC",nazov:"Kup\xE9ov\xFD voze\u0148 2. triedy",napis:["2","B  kup\xE9"],obsad:.55,...so({})},df={id:"A",nazov:"Kup\xE9ov\xFD voze\u0148 1. triedy",napis:["1","A  1. trieda, kup\xE9"],obsad:.4,...so({farba:8004152,drevo:8213555,pas:N2,seed:33,prva:!0,zaves:8004144,kob:5906480})},pf={id:"BDS",nazov:"Slu\u017Eobn\xFD voze\u0148 s bato\u017Einov\xFDm oddielom",napis:["2","BDs  bicykle a bato\u017Eina"],obsad:.5,...so({n:6,seed:45,farba:3107418,zaves:3107418})},mf={id:"LE",nazov:"Le\u017Eadlov\xFD voze\u0148",napis:["2","Bc  le\u017Eadlov\xFD voze\u0148"],obsad:0,lozka:.6,...so({druh:"lez",pas:uf,seed:57,zaves:3099256,kob:3359836})},xf={id:"WL",nazov:"L\xF4\u017Ekov\xFD voze\u0148",napis:["","WLAB  l\xF4\u017Ekov\xFD voze\u0148"],obsad:0,lozka:.55,...so({druh:"loz",drevo:10119998,pas:uf,seed:69,zaves:5913182,kob:3814224})};var gf=[...Vn(0,6),...Vn(7,9,.8,2.5,2.98)],vf=Vn(),Va=9067059,_f={id:"WR",nazov:"Re\u0161taura\u010Dn\xFD voze\u0148",napis:["","RE\u0160TAURA\u010CN\xDD VOZE\u0147"],obsad:.62,jedia:!0,zad:[[-.42,.66],[.5,1.34]],exterier:()=>or({L:gf,P:vf,pas:[[.96,1.5,Hn],[1.5,1.58,gi],[1.58,3.2,Hn],[3.2,3.34,gi]]}),svetla:()=>cr([-.1],-8.4,2.8),interier(){let i=ar({L:gf,P:vf,zad:[[-.42,.66],[.5,1.34]],koberec:[7216935,.22],zaves:11570492,steny:15326400,spodok:Va}),t=[],e=(n,s,r)=>{i.box(n,at+.45,s,.42,.07,.42,9187124).box(n,at+.78,s-r*.21,.4,.44,.045,Va,0,-r*.1).box(n,at+.8,s-r*.185,.3,.32,.03,9187124,0,-r*.1);for(let o of[-1,1])for(let a of[-1,1])i.rod([n+o*.17,at,s+a*.17],[n+o*.17,at+.43,s+a*.17],.016,4861723,6);t.push({x:n,z:s,ry:r>0?Math.PI:0})};for(let n=0;n<6;n++){let s=ke(n);for(let[r,o,a]of[[-.83,.98,[-1.07,-.58]],[1.03,.56,[1.02]]]){i.box(r,at+.73,s,o,.035,.74,16184298).box(r,at+.62,s-.375,o,.22,.012,15460058).box(r,at+.62,s+.375,o,.22,.012,15460058).box(r<0?r+o/2:r-o/2,at+.62,s,.012,.22,.75,15130834).rod([r,at,s],[r,at+.7,s],.04,4861723,10);let l=r<0?-1.2:1.2;i.rod([l,at+.75,s],[l,at+.92,s],.012,13214282,8).rod([l,at+.9,s],[l,at+1.02,s],.06,16768922,14).rod([l*.92,at+.75,s+.13],[l*.92,at+.85,s+.13],.025,15789798,10),i.box(l*.92,at+.88,s+.13,.05,.05,.05,12857914);for(let c of a)for(let h of[-1,1])e(c,s-h*.62,h),i.rod([c,at+.75,s-h*.2],[c,at+.765,s-h*.2],.115,16777215,20).rod([c,at+.765,s-h*.2],[c,at+.785,s-h*.2],.075,[11563052,6983482,13214282,10238498][(n*3+c*10+h+40|0)%4],12).rod([c+h*.15,at+.75,s-h*.05],[c+h*.15,at+.88,s-h*.05],.03,n%2?14263610:11128800,10)}}i.box(-.42,at+.53,3.95,1.82,1.06,.5,Va).box(-.42,at+1.08,3.93,1.9,.05,.6,2827040).box(-.42,at+.25,3.68,1.8,.03,.03,13214282);for(let n=0;n<6;n++)i.box(-1.2+n*.3,at+.6,3.695,.24,.7,.012,10250813);i.rod([-.75,at+1.1,3.95],[-.75,at+1.42,3.95],.035,14201946,12).rod([-.87,at+1.42,3.95],[-.63,at+1.42,3.95],.035,14201946,12);for(let n of[-.84,-.75,-.66])i.rod([n,at+1.42,3.92],[n,at+1.55,3.92],.014,1907997,8);i.box(.1,at+1.24,4,.36,.28,.32,10331045).box(.1,at+1.2,3.83,.2,.1,.05,2500907);for(let n=0;n<5;n++)i.rod([-.45+n*.09,at+1.1,3.8],[-.45+n*.09,at+1.21,3.8],.032,15266034,10);i.box(-.37,2.34,5.35,1.94,2.2,.06,14272932);for(let n of[2.35,2.7,3.05]){i.box(-.6,n,5.2,1.3,.03,.24,Va);for(let s=0;s<13;s++)i.rod([-1.2+s*.1,n+.015,5.2],[-1.2+s*.1,n+.2,5.2],.03,[3107642,8010268,14271098,9184304,10470608][(s*7+(n*10|0))%5],8).rod([-1.2+s*.1,n+.2,5.2],[-1.2+s*.1,n+.27,5.2],.011,2763306,6)}i.box(.33,2.3,5.31,.6,2,.03,10331045).box(.33,2.8,5.29,.24,.3,.02,2765366),i.box(.6,2.34,7.35,.05,2.2,4,14272932),i.box(.57,2.3,7.3,.03,2,.7,10331045);for(let n of[6.2,8.4])i.box(.635,2.6,n,.02,.5,.8,4026255).box(.64,2.5,n,.02,.16,.74,5208642);i.box(-1.05,at+.45,7.3,.55,.9,3.6,11844283).box(-1.05,at+.92,7.3,.6,.04,3.6,9278356);for(let n of[6.2,6.7])i.rod([-1,at+.95,n],[-1,at+1.12,n],.13,7172724,16);return i.rod([1.27,2,3],[1.27,2,9.2],.017,ze,8),{b:i,S:t,stoja:[[-.35,4.6,0,{hore:15921386,dole:2236966,zastera:1,zena:!0,vlasy:4861984}],[-.35,7,Math.PI/2,{hore:16184816,dole:5593436,zastera:1,zena:!1,vlasy:2759700}]]}},os:[[-11.9,0],[-10.6,0],[-9.3,.22],[2.4,.22],[3.2,.96],[10.5,.96],[10.9,.1],[11.9,0]],chodba:[[-.15,.48,-10.8,3.4],[0,1.2,2.2,3.45],[.74,1.2,2.4,10.8]]};var kh=(i,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new we(n);return s.colorSpace=de,s},ro=kh(i=>{let t=i.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),yf=kh((i,t,e)=>{for(let n=0;n<e;n++){let s=1-n/e,r=(.16+.34*s)*t,o=i.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-s,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),i.fillStyle=o,i.fillRect(0,n,t,1)}},64,128),O2=kh((i,t,e)=>{for(let n=0;n<9;n++){let s=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;i.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,i.fillRect(s-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Hi=i=>({transparent:!0,depthWrite:!1,blending:ea,fog:!1,...i}),h_=new Gr(Hi({map:ro,color:16773327})),u_=new Gr(Hi({map:ro,color:16722456})),f_=new Se(Hi({map:yf,side:Ie})),B2=new Se(Hi({map:O2,side:Ie,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),H2=(()=>{let i=[],t=[],e=[];for(let s of[-1,1]){let r=i.length/3;i.push(s*1.5,-.12,-11,s*1.5,-.12,11,s*5.6,-.5,11,s*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new ge;return n.setAttribute("position",new Vt(i,3)),n.setAttribute("uv",new Vt(t,2)),n.setIndex(e),n})(),Mf=()=>{let i=new gt(H2,B2);return i.renderOrder=2,i};var d_=new O;function bf(i,t){let e=new be(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new bn(e,new Se(Hi({map:yf,opacity:.5,side:Ie,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let s=new ge,r=new Float32Array(t*12),o=new Float32Array(t*12);s.setAttribute("position",new Ze(r,3)),s.setAttribute("color",new Ze(o,3)),s.setDrawRange(0,0);let a=new Ks({map:ro,size:1.7,vertexColors:!0,...Hi({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new Xr(s,a);l.frustumCulled=!1,i.add(n,l);let c=0,h=0;return{zac(u,f){c=h=0;for(let d of[n,l])d.position.set(u,0,f)},auto(u,f,d,m,g,x,p,v,y){if(c>=t)return;n.setMatrixAt(c++,u);let _=(v*g+y*x)/(Math.hypot(v,y)||1),C=_>0,R=C?1:-1,w=Math.min(1,Math.abs(_)*1.6);for(let A of[-.66,.66])r.set([f+g*p*R-x*A,d+(C?.66:.8),m+x*p*R+g*A],h*3),o.set(C?[w,w*.92,w*.74]:[w*.75,w*.08,w*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,s.setDrawRange(0,h),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var Sf=new Ks({map:ro,color:16763267,size:6,...Hi({})});Sf.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var V2=new Se(Hi({map:ro,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function Ef(i){let t=new ie,e=new Float32Array(i.length*3),n=[],s=[],r=[],o=9;i.forEach(([h,u,f,d],m)=>{e.set([h,u,f],m*3);let g=n.length/3;Array.isArray(d[0])?n.push(...d[0],...d[1],...d[2],...d[3]):n.push(h-o,d[0]+.14,f-o,h+o,d[1]+.14,f-o,h+o,d[2]+.14,f+o,h-o,d[3]+.14,f+o),s.push(0,0,1,0,1,1,0,1),r.push(g,g+2,g+1,g,g+3,g+2)});let a=new ge;a.setAttribute("position",new Ze(e,3));let l=new ge;l.setAttribute("position",new Vt(n,3)),l.setAttribute("uv",new Vt(s,2)),l.setIndex(r);let c=new gt(l,V2);return c.renderOrder=1,t.add(new Xr(a,Sf),c),t}var oo=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],Wa=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],xs=16777215,Tn=1054235,G2=855310,Gn=1776670;function Xa(i,t,e,n=.32){for(let s of[-1,1])for(let r of e)i.rod([s*(t-.2),n,r],[s*(t+.005),n,r],n,G2,14),i.rod([s*(t+.005),n,r],[s*(t+.012),n,r],n*.6,9343636,10)}function Nh(i,t,e,n,s=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],f=d=>e-s*Math.max(0,d-.9);i.quad([-f(c),c,l],[-f(u),u,h],[f(u),u,h],[f(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,f]=t[(l+1)%r],d=p=>a*(e-s*Math.max(0,p-.9)),m=[d(h),h,c],g=[d(f),f,u],x=[d(o[1]),o[1],o[0]];a>0?i.tri(x,m,g,n):i.tri(x,g,m,n)}}function Ga(i){let t=new Bt,e=i?2.35:2.1,n=.88,s=i?e-.12:e-.35;Nh(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,xs),Nh(t,[[-1,.95],[-.32,1.42],[s-.55,1.46],[s,.98]],n-.03,xs,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(s-.14,1.01,o),r(s-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],Tn):t.quad(...a,Tn),t.box(o*(n-.05),1.18,.32,.06,.4,.06,xs),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,Gn)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],Tn),t.quad([-.72,1.03,s+0],[.72,1.03,s+0],[.66,1.4,s-.52],[-.66,1.4,s-.52],Tn),t.box(0,.36,-e,1.7,.16,.08,Gn).box(0,.36,e,1.7,.16,.08,Gn).box(0,.56,-e-.005,.8,.12,.03,Gn).box(0,.5,e+.01,.5,.11,.02,xs);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return Xa(t,n,[-1.32,1.3]),t.build()}function W2(){let i=new Bt,t=.98;Nh(i,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,xs),i.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],Tn);for(let e of[-1,1])i.box(e*.985,1.68,-1.05,.02,.56,.8,Tn).box(e*1.08,1.45,-1.75,.16,.3,.1,Gn).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return i.box(0,.45,-2.8,1.9,.25,.1,Gn).box(0,.45,2.8,1.9,.2,.1,Gn),Xa(i,t,[-1.85,1.75],.35),i.build()}function X2(){let i=new Bt;i.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,Gn).box(0,1.75,-3.35,2.3,2.1,1.7,xs).box(0,2.15,-4.21,2.05,.85,.04,Tn).box(0,.75,-4.2,2.3,.35,.12,Gn);for(let t of[-1,1])i.box(t*1.16,2.1,-3.55,.02,.7,.8,Tn).box(t*1.3,2.1,-4.1,.2,.5,.12,Gn).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return Xa(i,1.2,[-3.2,1.9,2.95],.48),i.build()}function q2(){let i=new Bt,t=1.27;i.box(0,1.75,0,2.54,2.75,11.8,xs).box(0,.45,0,2.5,.2,11.7,Gn).box(0,1.95,-5.905,2.3,1.5,.03,Tn).box(0,2.1,5.905,2.1,1.1,.03,Tn).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)i.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,Tn);i.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])i.box(1.28,1.6,e,.025,2.1,1.1,Tn);return Xa(i,t,[-3.3,2.7],.48),i.build()}var hr=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new se({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[Ga(!1),Ga(!0),W2(),X2(),q2()].map(o=>{let a=new bn(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new Ot(1,1,1)),t.add(a),a});let s=new Bt;for(let o of[-1,1])s.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new Bt;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[s,r].map(o=>{let a=new bn(o.build(),new Se({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=bf(t,e),this._m=new St,this._q=new Oe,this._e=new We(0,0,0,"YXZ"),this._p=new O,this._1=new O(1,1,1),this._c=new Ot}draw(t,e,n,s,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new O,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),s&&!c.off&&l<this.max*2){let f=oo[c.k].l/2+.03,d=-Math.sin(c.a),m=-Math.cos(c.a),g=r?r.x-c.x:1,x=r?r.z-c.z:1;g*g+x*x<14e5&&(this._m.compose(a.set(c.x-e+d*f,c.y,c.z-n+m*f),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,d,m,f+.05,g,x));for(let[p,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+d*f*v,c.y+(c.k>1?.2:0),c.z-n+m*f*v),this._q,this._1),this.lm[p].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var un=2369578,Fh=7224105,Af=4153162,Y2=12172731,ii=9278356;function ur(i,t,e=2.7){let n=new Bt,s=i/2-.62;n.box(0,1.05,0,.5,.34,2*s,un).box(0,1.13,0,e,.1,2*s,un);for(let r of[-1,1]){n.box(r*(e/2-.06),1.08,0,.12,.26,2*s,t);for(let o of[-1,1])n.rod([r*.875,1.05,o*s],[r*.875,1.05,o*(i/2-.07)],.09,un,12).rod([r*.875,1.05,o*(i/2-.07)],[r*.875,1.05,o*(i/2-.01)],.23,3883075,16),n.box(r*(e/2-.12),.62,o*(s-.35),.3,.03,.36,un).box(r*(e/2-.02),.8,o*(s-.35),.03,.4,.03,un)}for(let r of[-1,1])n.box(0,1.05,r*s,e,.36,.1,t),n.rod([0,1,r*s],[0,.95,r*(i/2+.05)],.05,un,8).rod([0,1,r*(i/2)],[0,.6,r*(i/2-.02)],.035,un,8),n.rod([.4,.98,r*s],[.36,.6,r*(i/2-.1)],.028,un,6);return n.box(.7,.75,.8,.5,.3,.7,3356730).rod([-.5,.72,-.9],[-.5,.72,.5],.17,4870227,12),n}function Z2(i,t,e,n,s,r,o){let l=Math.round(e/.55),c=[],h=new Ot(r);for(let u=0;u<=l;u++){c.push([]);for(let f=0;f<=9;f++){let d=Math.abs(f/9*2-1),m=Math.abs(u/l*2-1);c[u].push(n+s*(1-d*d)*(1-m**6)*(.72+.28*Math.sin(u*.9)**2)+(o()-.5)*.16)}}for(let u=0;u<l;u++)for(let f=0;f<9;f++){let d=_=>-t/2+t*_/9,m=_=>-e/2+e*_/l,g=[d(f),c[u][f],m(u)],x=[d(f+1),c[u][f+1],m(u)],p=[d(f+1),c[u+1][f+1],m(u+1)],v=[d(f),c[u+1][f],m(u+1)],y=_=>h.clone().multiplyScalar(_).getHex();i.tri(g,v,p,y(.75+o()*.5)),i.tri(g,p,x,y(.75+o()*.5))}}function wf(i,t,e,n,s){let r=wn(i*100|0),o=ur(i,t),a=i-1.3,l=1.18,c=l+e;o.box(0,l,0,2.7,.06,a,3811874);for(let h of[-1,1]){o.box(h*1.4,(l+c)/2,0,.05,e,a,t).box(h*1.43,c,0,.12,.1,a+.06,t);for(let u=0;u<=9;u++)o.box(h*1.45,(l+c)/2,-a/2+a*u/9,.09,e,.09,t);for(let u of[-.22,.22])for(let f of[.25,.6])o.box(h*1.46,l+e*f,u*a,.05,.05,a*.21,2895664)}for(let h of[-1,1]){o.box(0,(l+c)/2,h*a/2,2.84,e,.05,t).box(0,c,h*a/2,2.9,.1,.1,t);for(let u of[-.9,-.3,.3,.9])o.box(u,(l+c)/2,h*(a/2+.05),.08,e,.07,t)}return Z2(o,2.74,a-.06,c-.3,s,n,r),o}function Tf(i,t){let n=ur(14.5,un,2.5),s=11.6,r=2.72,o=1.42,a=(l,c)=>new St().makeScale(o,o,.42).setPosition(0,r,l*c);n.geo(new De(o,o,s,40,1,!0),i,new St().makeRotationX(Math.PI/2).setPosition(0,r,0));for(let l of[-1,1])n.geo(new Fn(1,32,16),i,a(s/2,l));n.geo(new De(o+.012,o+.012,.5,40,1,!0),t,new St().makeRotationX(Math.PI/2).setPosition(0,r,0));for(let l of[-4.4,-2.1,2.1,4.4])n.geo(new De(o+.02,o+.02,.07,40,1,!0),ii,new St().makeRotationX(Math.PI/2).setPosition(0,r,l));for(let l of[-4.4,4.4])for(let c of[-1,1])n.box(c*.85,1.42,l,.5,.5,.5,un,0).box(c*.62,1.3,l,.9,.24,.4,un);n.rod([0,r+o-.1,0],[0,r+o+.2,0],.34,i,22).rod([0,r+o+.2,0],[0,r+o+.25,0],.38,ii,22),n.box(0,r+o+.03,1.4,.7,.03,1.9,ii).box(0,r+o+.03,-1.4,.7,.03,1.9,ii);for(let l of[-1,1]){n.rod([l*.35,r+o+.5,-2.3],[l*.35,r+o+.5,2.3],.018,ii,6);for(let c of[-2.3,.9,-.9,2.3])n.rod([l*.35,r+o,c],[l*.35,r+o+.5,c],.016,ii,6)}for(let l of[-1,1]){for(let c of[-.2,.2])n.rod([l*1.52,1.2,l*.6+c],[l*.45,r+o+.1,l*.6+c],.018,ii,6);for(let c=0;c<9;c++){let h=c/9;n.rod([l*(1.52-1.07*h),1.2+(r+o-1.1)*h,l*.6-.2],[l*(1.52-1.07*h),1.2+(r+o-1.1)*h,l*.6+.2],.013,ii,6)}n.box(l*1.43,r,2.9,.02,.42,.42,15233820).box(l*1.443,r,2.9,.01,.03,.4,1118481)}return n.rod([0,.95,0],[0,1.3,0],.12,ii,12).rod([-1.2,.95,0],[1.2,.95,0],.07,ii,10),n}function $2(){let t=Fh,e=ur(16.5,t),n=16.5-1.3,s=1.18,r=3.42;e.box(0,(s+r)/2,0,2.78,r-s,n,t);let o=10;for(let a=0;a<o;a++){let l=u=>{let f=u/o*Math.PI;return[Math.cos(f)*1.44,r+Math.sin(f)*.62]},c=l(a),h=l(a+1);e.quad([c[0],c[1],n/2+.05],[c[0],c[1],-n/2-.05],[h[0],h[1],-n/2-.05],[h[0],h[1],n/2+.05],11120043);for(let u of[-1,1]){let f=[[0,r,u*n/2],[c[0],c[1],u*(n/2+.03)],[h[0],h[1],u*(n/2+.03)]];e.tri(...u>0?f:[f[0],f[2],f[1]],t)}}for(let a of[-1,1]){for(let l=-n/2+.1;l<n/2;l+=.3)Math.abs(l)>1.85&&e.box(a*1.4,(s+r)/2,l,.05,r-s-.12,.13,t);for(let l of[-1,1]){e.box(a*1.44,2.3,l*.92,.07,2.1,1.8,Y2);for(let c=-3;c<=3;c++)e.box(a*1.48,2.3,l*.92+c*.25,.02,2,.04,10330528);e.box(a*1.42,3.05,l*5.2,.05,.4,.9,3811874);for(let c=0;c<5;c++)e.box(a*1.45,2.9+c*.075,l*5.2,.03,.03,.86,8014392)}e.box(a*1.48,3.38,0,.06,.06,7.4,un).box(a*1.48,1.22,0,.06,.06,7.4,un).rod([a*1.52,1.9,0],[a*1.52,2.8,0],.025,un,8)}for(let a of[-1,1])for(let l of[-.95,-.35,.35,.95])e.box(l,2.3,a*(n/2+.03),.09,2.2,.06,5910304);return e}function J2(){let t=ur(19.74,Af,2.5),e=wn(77),n=[2056090,11743263,3111498,14256670,9080722,8006234],s=e()*6|0;for(let r of[-6.15,0,6.15]){let o=n[s=(s+1+(e()*4|0))%6],a=1.2+1.3,l=new Ot(o).multiplyScalar(.72).getHex();t.box(0,a,r,2.34,2.5,6,o);for(let c of[-1,1]){for(let h=0;h<20;h++)t.box(c*1.19,a,r-2.8+h*.295,.05,2.28,.15,o);for(let h of[-1.24,1.24])t.box(c*1.2,a+h,r,.09,.13,6.06,l);for(let h of[-1,1])t.box(c*1.18,a,r+h*3,.12,2.6,.12,l);t.box(c*1.222,a+.7,r+1.6,.012,.36,1.7,15921386);for(let h of[.3,.75])t.rod([c*h,a-1.15,r+3.04],[c*h,a+1.15,r+3.04],.02,13225423,6)}for(let c=0;c<8;c++)t.box(-1+c*.29,a,r-3.01,.15,2.3,.04,o);t.box(0,a,r+3.02,.03,2.4,.03,l)}return t}function K2(){let t=ur(19.9,Fh),e=wn(31),n=[7031344,8017464,6045737,8675391];t.box(0,1.2,0,2.7,.06,19.9-1.3,4864556);for(let s of[-4.6,4.6]){for(let a of[-1,1])for(let l of[-3.4,-1.2,1.2,3.4])t.box(a*1.36,2.2,s+l,.09,2.1,.12,3883075);let r=1.42,o=7;for(let a=0;a<6;a++){for(let l=0;l<o;l++){let c=(l-(o-1)/2)*.37+(e()-.5)*.04,h=.165+e()*.035,u=4.05+e()*.25,f=n[e()*4|0],d=(e()-.5)*.2;t.rod([c,r,s-u+d],[c,r,s+u+d],h,f,9);for(let m of[-1,1])t.rod([c,r,s+m*u+d],[c,r,s+m*(u+.012)+d],h*.93,14268552,9)}r+=.325,o=a%2?7:6}}return t}function j2(){let t=ur(20.4,10133666,2.7),e=wn(91),n=20.4-1.3,s=Ga(!1),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.color,l=[[.75,.08,.06],[.1,.22,.5],[.82,.82,.8],[.06,.06,.07],[.35,.38,.4],[.1,.36,.2]];t.box(0,1.2,0,2.7,.05,n,5593435).box(0,2.98,0,2.7,.06,n,10133666);for(let c of[-1,1]){for(let h=0;h<=6;h++)t.box(c*1.36,2.2,-n/2+n*h/6,.09,2.1,.12,10133666);for(let h of[2.98,3.4])t.box(c*1.38,h,0,.05,.1,n,10133666)}for(let c of[1.225,3.01])for(let h=0;h<4;h++){let u=-n/2+n*(h+.5)/4,f=l[e()*6|0];for(let d=0;d<r.count;d++){t.p.push(r.getX(d),r.getY(d)+c,r.getZ(d)+u),t.n.push(o.getX(d),o.getY(d),o.getZ(d));let m=a.getX(d)>.5&&Math.abs(a.getX(d)-a.getZ(d))<.05;t.c.push(...m?f:[a.getX(d),a.getY(d),a.getZ(d)])}}return t}var Vi=(i,t,e,n,s,r,o)=>({id:i,nazov:t,napis:["",e],nakl:!0,obsad:0,roz:{len:n,bogie:s,wheel:.46,mass:r,brake:r*.85},exterier:()=>({telo:o().build()})}),Oh={EAS:Vi("EAS","Vysokostenn\xFD voze\u0148 s uhl\xEDm","Eas",14.04,4.5,78e3,()=>wf(14.04,Fh,1.95,1842206,.5)),FAL:Vi("FAL","V\xFDsypn\xFD voze\u0148 so \u0161trkom","Falls",12.54,3.8,8e4,()=>wf(12.54,Af,1.5,10130828,.75)),ZAS:Vi("ZAS","Cisterna","Zas",14.5,4.7,76e3,()=>Tf(13225163,2382246)),ZAE:Vi("ZAE","Cisterna, \u010Dierna","Zaes",14.5,4.7,78e3,()=>Tf(2500907,15233820)),GAG:Vi("GAG","Kryt\xFD voze\u0148","Gags",16.5,5.5,6e4,$2),SGS:Vi("SGS","Plo\u0161inov\xFD voze\u0148 s kontajnermi","Sgnss",19.74,7.1,74e3,J2),RES:Vi("RES","Plo\u0161inov\xFD voze\u0148 s drevom","Roos",19.9,7.45,72e3,K2),LAA:Vi("LAA","Voze\u0148 na aut\xE1","Laaers",20.4,7.3,38e3,j2)};var xn={B:lf,BC:ff,BDS:pf,WR:_f,AP:hf,A:df,LE:mf,WL:xf,...Oh},Bh={B:"velkopriestorovy.js",AP:"velkopriestorovy.js",BC:"kupe.js",A:"kupe.js",BDS:"kupe.js",LE:"kupe.js",WL:"kupe.js",WR:"restauracny.js",...Object.fromEntries(Object.keys(Oh).map(i=>[i,"nakladne.js"]))},Rf=[{id:"osobny",nazov:"Osobn\xFD vlak, 8 voz\u0148ov",voz:["B","B","BC","BC","BDS","WR","AP","A"]},{id:"dlhy",nazov:"Dlh\xFD r\xFDchlik, 12 voz\u0148ov",voz:["B","B","B","B","BC","BC","BC","BDS","WR","AP","AP","A"]},{id:"ic",nazov:"IC \u0160ari\u0161, 8 voz\u0148ov",voz:["B","B","B","BC","BDS","WR","AP","A"]},{id:"nocny",nazov:"No\u010Dn\xFD r\xFDchlik, 8 voz\u0148ov",voz:["B","BC","BDS","LE","LE","WL","WL","LAA"]},{id:"nakladny",nazov:"N\xE1kladn\xFD vlak, 16 voz\u0148ov",voz:["EAS","EAS","EAS","FAL","FAL","ZAS","ZAE","ZAS","GAG","GAG","SGS","SGS","RES","RES","LAA","LAA"]},{id:"uhlie",nazov:"Uho\u013En\xFD vlak, 18 voz\u0148ov",voz:Array(18).fill("EAS")},{id:"kontajnery",nazov:"Kontajnerov\xFD vlak, 14 voz\u0148ov",voz:Array(14).fill("SGS")},{id:"cisterny",nazov:"Cisternov\xFD vlak, 14 voz\u0148ov",voz:["ZAE","ZAE","ZAS","ZAS","ZAE","ZAE","ZAS","ZAE","ZAE","ZAS","ZAS","ZAE","ZAE","ZAE"]},{id:"kratky",nazov:"Kr\xE1tky vlak, 2 vozne",voz:["B","BC"]},{id:"sam",nazov:"Len ru\u0161e\u0148",voz:[]}];var ao=new Ot,Q2=i=>"#"+i.toString(16).padStart(6,"0"),Hh=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),Cf=i=>parseInt(i.slice(1),16),qa=i=>[i>>16,i>>8&255,i&255],tv=i=>{let[t,e,n]=qa(Cf(i));return(t*.299+e*.587+n*.114)/255},ev=(i,t,e)=>{let n=Math.max(...qa(e))/Math.max(1,...qa(t)),[s,r,o]=qa(i).map(a=>Math.min(255,Math.round(a*n)));return s<<16|r<<8|o};function nv(i){if(i.userData.skup)return i.userData.skup;let t=i.attributes.color.array,e=new Map;for(let n=0;n<t.length;n+=3){let s=ao.setRGB(t[n],t[n+1],t[n+2]).getHex(),r=e.get(s);r||e.set(s,r=[]),r.push(n)}return i.userData.skup=e}function Vh(i,t){let e=i.attributes.color,n=e.array,s=nv(i),r=i.userData.zmenene||new Set,o=new Set;for(let a of new Set([...r,...t.keys()])){let l=s.get(a);if(!l)continue;let c=t.has(a)?t.get(a):a;c!==a&&o.add(a),ao.setHex(c);for(let h of l)n[h]=ao.r,n[h+1]=ao.g,n[h+2]=ao.b}(r.size||o.size)&&(e.needsUpdate=!0),i.userData.zmenene=o}function iv(i,t){let e={};for(let n of i.farby||[])e[n.id]=[t,i.zakladFarby].map(s=>s&&s[n.id]).find(Hh)||Q2(n.diely[0]);return e}function Pf(i,t,e){let n=iv(t,e),s=new Map;for(let r of t.farby||[])for(let o of r.diely){let a=Cf(n[r.id]);s.set(o,a===r.diely[0]?o:ev(a,r.diely[0],o))}for(let r of[i.body,...i.bogies])r.traverse(o=>{o.isMesh&&o.geometry.attributes.color&&!o.material.isMeshBasicMaterial&&Vh(o.geometry,s)});for(let[r,o]of i.napisy||[])r.material.color.set(tv(n[o])>.55?"#26221c":"#f0e6cc");return n}var Za={uLit:{value:.2},uCas:{value:0}},dr=new Ue({vertexColors:!0});dr.onBeforeCompile=i=>{Object.assign(i.uniforms,Za),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0,0.93,0.8) * uLit;`)};dr.customProgramCacheKey=()=>"vagon";var fr=new Ue({vertexColors:!0});fr.onBeforeCompile=i=>{dr.onBeforeCompile(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 pa; uniform float uCas;
mat2 otoc(){float f=sin(uCas*0.23+pa.w*1.7)+sin(uCas*0.11+pa.w*3.1);float a=pa.w<0.5?0.0:0.42*smoothstep(0.35,1.1,abs(f))*sign(f);return mat2(cos(a),-sin(a),sin(a),cos(a));}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal.xz=otoc()*objectNormal.xz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.xz=pa.xz+otoc()*(transformed.xz-pa.xz);`)};fr.customProgramCacheKey=()=>"ludia";var If=new se({vertexColors:!0,roughness:.4,metalness:.08}),Lf=new se({color:2110266,transparent:!0,opacity:.3,roughness:.05,metalness:.6,depthWrite:!1}),sv=new se({vertexColors:!0,roughness:.08,metalness:.5}),Df=new Se({vertexColors:!0}),zf={},rv=i=>zf[i]||(zf[i]=ju(i)),ov=new Ue({color:10467519,transparent:!0,opacity:.16,depthWrite:!1,side:Ie}),av=new be(1,1.02),Ya={};function cv(i){if(Ya[i])return Ya[i];let t=xn[i],e=t.exterier();if(t.nove&&t.nove.size&&Vh(e.telo,t.nove),t.nakl)return Ya[i]={m:t,telo:e.telo,S:[],stoja:[],lezia:[],napis:Uf(t)};let n=t.interier();return Ya[i]={m:t,telo:e.telo,sklo:e.sklo,vn:n.b.build(),sv:t.svetla(),S:n.S,stoja:n.stoja||[],lezia:n.lezia||[],napis:Uf(t)}}function Uf(i){let t=[],e=(r,o,a)=>{let l=document.createElement("canvas");l.height=64;let c=l.getContext("2d");c.font="700 52px Arial",l.width=Math.ceil(c.measureText(r).width)+12,c=l.getContext("2d"),c.font="700 52px Arial",c.fillStyle=a,c.textBaseline="middle",c.fillText(r,6,34);let h=new we(l);return h.colorSpace=de,h.anisotropy=8,[new be(o*l.width/64,o),new se({map:h,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2})]},n=i.napis[0]?e(i.napis[0],.3,"#b3151b"):null,s=e(i.napis[1],i.jedia?.24:.16,"#f0e6cc");for(let r of[-1,1]){if(n)for(let o of[-1,1])t.push([n,r,2.55,o*10.5]);t.push([s,r,i.nakl?1.08:i.jedia?1.78:1.35,i.nakl?-i.roz.len*.24:0])}return t}var kf={},$a=class{constructor(t,e){this.scene=t,this.net=e,this.voz=[],this.P=[],this.H=this.T=null,this.L=0,this.car=0,this.det=!0;let n=this.sc=new ln;this.hemi=new Fi(16777215,10129796,1),this.sun=new Oi(16777215,1),this.koren=new ie,n.add(this.hemi,this.sun,this.koren),this.spr=[io(fr),io(fr)],this.con={car:1,z:-6,x:0,dir:1,pauza:0,krok:0,w:1,ry:0}}set(t,e){for(let s of this.voz)this.scene.remove(s.G,...s.B),s.hum&&!this.spolu&&s.hum.dispose();this.loko=e;let n=e.len/2;this.voz=t.map((s,r)=>{let o=cv(s),a=o.m.roz||En;if(o.m.nakl){let R=new ie,w=new gt(o.telo,If);w.castShadow=w.receiveShadow=!0,R.add(w);for(let[[b,P],q,V,X]of o.napis){let K=new gt(b,P);K.position.set(q*1.362,V,X),K.rotation.y=q*Math.PI/2,R.add(K)}let A=[no(),no()],S={t:o,z:a,G:R,B:A,dv:[],seats:[],n:0,D:n+a.len/2,vnut:[]};return this.scene.add(R,...A),n+=a.len,S}let l=new ie,c=this.spolu&&kf[s],h,u,f;if(c)({L:h,seats:u,hum:f}=c);else{let R=wn(100+r*17);h=new lr(50+r*31),u=o.S.map(w=>({...w,plne:R()<o.m.obsad}));for(let w of u)w.plne&&h.sedi(w.x,at,w.z,w.ry,o.m.jedia?R()<.7?"je":"kava":null);for(let[w,A,S]of o.lezia)R()<o.m.lozka&&h.lezi(w,A,S);for(let[w,A,S,b]of o.stoja)h.stoji(w,at,A,S,b);f=h.build(),this.spolu&&(kf[s]={L:{n:h.n},seats:u,hum:f})}let d=new gt(o.telo,If),m=new gt(o.sklo,Lf),g=new gt(o.vn,dr),x=new gt(f,fr),p=new gt(o.sv,Df);d.castShadow=d.receiveShadow=g.castShadow=g.receiveShadow=x.receiveShadow=!0,m.renderOrder=3,l.add(d,m,g,x,p,Mf());for(let[[R,w],A,S,b]of o.napis){let P=new gt(R,w);P.position.set(A*1.418,S,b),P.rotation.y=A*Math.PI/2,l.add(P)}let v=[no(),no()];this.scene.add(l,...v);let y=new ie,_=[];y.add(new gt(o.vn,dr),new gt(f,fr),new gt(o.sv,Df));for(let R of[-1,1]){let[w,A]=o.m.zad[R<0?0:1];for(let[S,b,P,q,V]of[[0,.84,R*11.935,.8,1],[(w+A)/2,+(A-w).toFixed(2),R*10.6,-Math.min(A-w-.05,.86),0]]){let X=new ie,K=new gt(av,ov);K.scale.x=b-.24,K.position.y=at+1.35,K.renderOrder=4,X.add(new gt(rv(b),dr),K),X.position.set(S,0,P),y.add(X),_.push({k:X,x:S,z:P,posun:q,prechod:V,o:0,chce:0})}}let C={t:o,z:a,G:l,B:v,I:y,dv:_,hum:f,seats:u,n:h.n,D:n+En.len/2,vnut:[g,x,p],sklo:m};return n+=En.len,C}),this.len=n+e.len/2,this.L=2*e.bogie,this.voz.length&&(this.L=e.bogie+this.voz[this.voz.length-1].D+this.voz[this.voz.length-1].z.bogie),this.mass=this.voz.reduce((s,r)=>s+r.z.mass,e.mass),this.brake=this.voz.reduce((s,r)=>s+r.z.brake,e.brake),this.spocitaj(),this.car=0,Object.assign(this.con,{car:1,z:-6,dir:1,pauza:0}),this.detail(this.det)}spocitaj(){let t=0;for(;this.voz[t]&&!this.voz[t].t.m.nakl;)t++;this.osob=t}detail(t){this.det=t;for(let e of this.voz)e.sklo&&(e.sklo.material=t?Lf:sv)}get ludi(){return this.voz.reduce((t,e)=>t+e.n,0)}place(t,e){this.H={...t},this.T={...t},this.P=[{e:t.e,d:t.d}];let n=this.L;e||(n-=this.vpred(n/2)),n-=this.vzad(n),n>.01&&this.vpred(n)}zPolohy(t){this.P=t.P.map(([n,s])=>({e:n,d:s})),this.H={e:t.e,s:Math.min(t.s,this.net.edges[t.e].len),d:t.d};let e=this.P.length-1;for(;e>=0&&(this.P[e].e!==t.e||this.P[e].d!==t.d);)e--;e<0?this.P=[{e:t.e,d:t.d}]:this.P.length=e+1,this.T=this.at(this.L)}blizko(t){let e=t.position;for(let n of this.voz){let s=this.det&&Math.hypot(n.G.position.x-e.x,n.G.position.y-e.y,n.G.position.z-e.z)<190;for(let r of n.vnut)r.visible=s}}vpred(t,e){return Math.abs(this.net.move(this.H,t,e,n=>this.P.push({e:n.e,d:n.d})))}vzad(t,e){return Math.abs(this.net.move(this.T,-t,e,n=>this.P.unshift({e:n.e,d:n.d})))}move(t,e){let n=t>0?this.vpred(t,e):this.vzad(-t,e),s=this.P;if(t>0)for(this.T=this.at(this.L);s.length>1&&s[0]!==this.T.p;)s.shift();else for(this.H=this.od(this.L);s.length>1&&s[s.length-1]!==this.H.p;)s.pop();return n}at(t){let e=this.P,n=e.length-1,s=this.H.s;for(;;){let r=e[n],o=this.net.edges[r.e],a=r.d>0?s:o.len-s;if(t<=a||!n)return{e:r.e,d:r.d,s:Math.max(0,Math.min(o.len,s-r.d*t)),p:r};t-=a,n--;let l=e[n],c=this.net.edges[l.e];s=l.d>0?c.len:0}}od(t){let e=this.P,n=0,s=this.T.s;for(;;){let r=e[n],o=this.net.edges[r.e],a=r.d>0?o.len-s:s;if(t<=a||n===e.length-1)return{e:r.e,d:r.d,s:Math.max(0,Math.min(o.len,s+r.d*t)),p:r};t-=a,n++;let l=e[n];s=l.d>0?0:this.net.edges[l.e].len}}obeh(){this.ids=null;let t=s=>({e:s.e,s:s.s,d:-s.d}),e=this.H;this.H=t(this.T),this.T=t(e),this.P=this.P.reverse().map(s=>({e:s.e,d:-s.d})),this.voz.reverse();{let s=this.loko.len/2;for(let r of this.voz)r.D=s+r.z.len/2,s+=r.z.len}this.spocitaj();let n=this.voz.length;this.car&&(this.car=this.voz.length+1-this.car),this.con.car=n+1-this.con.car,(this.con.car>this.osob||this.con.car<1)&&Object.assign(this.con,{car:1,z:-6})}celo(t){return t>0||!this.voz.length?{l:t>0?this.H:this.T,over:this.loko.len/2-this.loko.bogie}:{l:this.T,over:this.voz[this.voz.length-1].z.len/2-this.voz[this.voz.length-1].z.bogie}}pose(t,e,n){let s={},r={},o=Math.min(1,Math.abs(n)/30);this.sklon=0;for(let[a,l]of this.voz.entries()){let c=[this.at(this.loko.bogie+l.D-l.z.bogie),this.at(this.loko.bogie+l.D+l.z.bogie)];[s,r].forEach((f,d)=>{let m=c[d];this.net.at(m.e,m.s,f),f.y=this.net.y(m.e,m.s),l.B[d].position.set(f.x,f.y,f.z),l.B[d].rotation.order="YXZ"});let h=Math.atan2(s.y-r.y,2*l.z.bogie),u=l.G;l.lim=this.net.limit(c[1].e,c[1].s),this.sklon+=h,l.B.forEach((f,d)=>{let m=d?r:s,g=c[d].d;f.rotation.set(h,Math.atan2(-m.tx*g,-m.tz*g),0);for(let x of f.userData.wheels)x.rotation.x=-e*this.loko.wheel/En.wheel}),u.position.set((s.x+r.x)/2,(s.y+r.y)/2+Math.sin(t*.7+a)*.005*o,(s.z+r.z)/2),u.rotation.order="YXZ",u.rotation.set(h,Math.atan2(-(s.x-r.x),-(s.z-r.z)),Math.sin(t*.27+a*1.3)*.0035*o)}}priprav(t,e){this.osob&&(this.vstup(1),t.compile(this.sc,e),this.vstup(0))}update(t,e,n,s){if(Za.uCas.value+=t,Za.uLit.value=.26+n*.42,!this.osob){for(let d of this.spr)d.parent&&d.parent.remove(d);return}let r=this.con,o=(d,m)=>{let g=d.t.m.os,x=1;for(;x<g.length-1&&g[x][0]<m;)x++;let p=Math.max(0,Math.min(1,(m-g[x-1][0])/(g[x][0]-g[x-1][0])));return g[x-1][1]+(g[x][1]-g[x-1][1])*p},a=this.voz[r.car-1];if(s&&s.car===r.car&&Math.hypot(s.x-r.x,s.z-r.z)<1.15)r.w+=(0-r.w)*Math.min(1,t*8),r.cil=Math.atan2(-(s.x-r.x),-(s.z-r.z));else if(r.pauza>0)r.pauza-=t,r.w+=(0-r.w)*Math.min(1,t*6),r.cil=r.str;else{r.w+=(1-r.w)*Math.min(1,t*6),r.z+=r.dir*.75*t,r.krok+=t*5.4,r.cil=r.dir>0?Math.PI:0;let d=o(a,r.z);if(r.cil+=Math.atan2((d-r.x)*-1,.6)*r.dir*-.4,r.x+=(d-r.x)*Math.min(1,t*5),Math.abs(r.z)<9&&Math.random()<t*.16&&(r.pauza=3+Math.random()*5,r.str=Math.random()<.5&&r.x<.6?-Math.PI/2:Math.PI/2),Math.abs(r.z)>(r.dir<0&&r.car===1||r.dir>0&&r.car===this.osob?11.3:12.25)){let m=r.car+r.dir;m<1||m>this.osob?(r.dir*=-1,r.z=Math.sign(r.z)*11.25,r.pauza=4,r.str=r.dir>0?Math.PI:0):(r.car=m,r.z=-r.dir*12.24,a=this.voz[m-1],r.x=0)}}let c=r.cil-r.ry;for(;c>Math.PI;)c-=6.283185;for(;c<-Math.PI;)c+=6.283185;r.ry+=c*Math.min(1,t*7);let[h,u]=this.spr;for(let d of[h,u])d.position.set(r.x,at,r.z),d.rotation.y=r.ry,d.userData.hyb(r.krok,r.w,Za.uCas.value);h.parent!==a.G&&a.G.add(h),this.car&&Math.abs(this.car-r.car)<2?u.parent!==a.I&&a.I.add(u):u.parent&&u.parent.remove(u),this.dvere(t,s);let[f]=[e.position];for(let d of this.voz){let m=this.det&&Math.hypot(d.G.position.x-f.x,d.G.position.y-f.y,d.G.position.z-f.z)<190;for(let g of d.vnut)g.visible=m}h.visible=a.vnut[0].visible}vstup(t){if(this.car=t,this.koren.clear(),t){for(let e of[t-1,t,t-2])if(this.voz[e]&&this.voz[e].I){let n=this.voz[e].I;n.position.set(0,0,0),n.quaternion.identity(),this.koren.add(n)}}}susedia(){let t=this.voz[this.car-1].G,e=t.quaternion.clone().invert();for(let n of[this.car-2,this.car]){let s=this.voz[n];!s||!s.I||(s.I.position.copy(s.G.position).sub(t.position).applyQuaternion(e),s.I.quaternion.copy(e).multiply(s.G.quaternion))}}dvere(t,e){let n=this.con;this.voz.slice(0,this.osob).forEach((s,r)=>{let o=r+1,a=e?e.z-(o-e.car)*En.len:1e9,l=n.z-(o-n.car)*En.len;if(!(e&&Math.abs(o-e.car)>1&&Math.abs(o-n.car)>1))for(let c of s.dv){let h=c.prechod&&(c.z<0&&o===1&&!e||c.z>0&&o===this.osob),u=Math.abs(a-c.z),f=Math.abs(l-c.z),d=!h&&(u<(c.chce?1.7:1.35)||f<(c.chce?1.3:1))?1:0;if(d!==c.chce&&(c.chce=d,e&&u<9&&this.zvuk&&this.zvuk(d,(c.prechod?1:.8)/(1+u*.35))),c.o!==d){c.o=Math.max(0,Math.min(1,c.o+(d?2.1:-1.5)*t));let m=c.o*c.o*(3-2*c.o);c.k.position.x=c.x+c.posun*m}}})}can(t,e){let n=this.voz[this.car-1],s=Math.abs(e);for(let r of n.dv)if(Math.abs(e-r.z)<.2&&r.o<.6)return!1;return s>=10.65&&s<=11.6&&Math.abs(t)<1.1||s>=11.4&&s<=12.6&&Math.abs(t)<.3||n.t.m.chodba.some(r=>t>=r[0]&&t<=r[1]&&e>=r[2]&&e<=r[3])}volne(t,e){let n=null;for(let s of this.voz[this.car-1].seats)if(!s.plne){let r=Math.hypot(s.x-t,s.z-e);r<1.05&&(!n||r<n.d)&&(n={...s,d:r})}return n}svetlo(t,e,n){this.susedia();let s=t.night;this.hemi.color.copy(t.hemi.color),this.hemi.intensity=(.25+t.hemi.intensity*.95)*(1-e*.75),this.sun.color.copy(t.sun.color),this.sun.intensity=t.sun.intensity*.2*(1-e)*(1-s),this.sun.position.copy(t.dir).applyAxisAngle(Ne.DEFAULT_UP,-n).multiplyScalar(5)}};var co=class i{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(s=>({name:s[0],lon:s[1],lat:s[2],halt:!!s[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let s of this.stations)s.x=this.X(s.lon),s.z=this.Z(s.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,s=0;for(let r=0;r<t.length;r+=2)n+=t[r],s+=t[r+1],e.push([this.X(n),this.Z(s)]);return e}load(t,e,n,s){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(f=>{if(!f.ok)throw new Error("HTTP "+f.status);return f.json()}).then(f=>{r===this.gen&&(u.ok=1,s(this.add(f),f))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,s)=>{let r=t.g+s,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),f=Math.PI/180;for(let v=1;v<a;v++){let y=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(y*f)-93.5*Math.cos(3*y*f))/this.raw.kx,c[v]-c[v-1])}let d=h[a-1],m=v=>v/1e5*d,g=0,x=Float32Array.from(n.h,v=>(g+=v)/100);this.raw.h0||(this.raw.h0=Math.round(x[0]));for(let v=0;v<x.length;v++)x[v]-=this.raw.h0;let p={i:r,x:l,z:c,s:h,c:u,n:a,h:x,len:d,br:(n.br||[]).map(v=>v.map(m)),tu:(n.tu||[]).map(v=>v.map(m)),v:n.v.map(([v,y])=>[m(v),y]),main:n.m||0,el:!!n.el};if(this.edges[r]=p,this.list.push(p),e.push(p),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[y,_]of n.st)v.push({st:y,s:m(_)}),this.stations[y].on.push({e:r,s:m(_)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let y=Math.ceil((h[v]-h[v-1])/20),_=null;for(let C=0;C<=y;C++){let R=Math.floor((l[v-1]+(l[v]-l[v-1])*C/y)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*C/y)/this.cell);R!==_&&(_=R,this.grid.has(R)||this.grid.set(R,[]),this.grid.get(R).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let s=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-s;l<=r+s;l++)for(let c=o-s;c<=o+s;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let s=t[4]-t[2],r=t[5]-t[3],o=s*s+r*r||1e-9,a=((e-t[2])*s+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+s*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],s=n.c;if(e<=0)return 0;if(e>=s[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;s[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-s[r-1])/(s[r]-s[r-1]||1)}near(t,e,n,s=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==s){let a=i.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let s=this.edges[t],r=1,o=s.n-1;for(;r<o;){let c=r+o>>1;s.s[c]<e?r=c+1:o=c}let a=s.s[r]-s.s[r-1]||1e-9,l=(e-s.s[r-1])/a;return n.tx=(s.x[r]-s.x[r-1])/a,n.tz=(s.z[r]-s.z[r-1])/a,n.x=s.x[r-1]+(s.x[r]-s.x[r-1])*l,n.z=s.z[r-1]+(s.z[r]-s.z[r-1])*l,n}y(t,e){let n=this.edges[t],s=n.h.length-1,r=Math.max(0,Math.min(s-1e-6,e/n.len*s)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let s=n,r=null;for(let o of this.around(t,e,n)){let a=i.segDist(o,t,e);if(a<s){s=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,f=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*f)}}return r}limit(t,e){let n=this.edges[t].v,s=n[0][1];for(let r of n)r[0]<=e&&(s=r[1]);return s}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,s){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let f=this.links.get(u);if(f){let m=f.indexOf(h);m>=0&&this.state.set(u,m)}n&&n(f&&f.length>1||this.links.get(h).length>1),t.e=u>>1;let d=u&1;t.s=d?this.edges[t.e].len:0,t.d=(d?-1:1)*o,s&&s(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let s=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&s.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),f=this.links.get(u)||null;s.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:f}),l+=h;let d=this.next(u);if(d<0){s.open=d===-2;break}r=d>>1,a=d&1?-1:1,o=d&1?this.edges[r].len:0}return s}leftRight(t){let e=this.links.get(t),n=t>>1,s=t&1,r=this.edges[n],o=this.at(n,s?r.len:0),a=s?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),f=this.edges[h>>1],d=Math.min(30,f.len),m=this.at(h>>1,h&1?f.len-d:d);return{i:u,a:Math.atan2(l*(m.z-o.z)-c*(m.x-o.x),l*(m.x-o.x)+c*(m.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var lv=["lavicka","lampast","tabula","pristresok","strecha"],hv=["zastavka","stlp","kontajner"],k_=["dom","stanica","stavba","stoziar","znacka","lampa","strom",...lv,...hv],Nf={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7};function Wn(i,t){this.x=i,this.y=t}Wn.prototype={clone(){return new Wn(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:Wn};Wn.convert=function(i){if(i instanceof Wn)return i;if(Array.isArray(i))return new Wn(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new Wn(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var Gh=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new Wn(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new Wn(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let u=t.readVarint();if(n=u&7,s=u>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(f){return[(f.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(f.y+o)*2/s)*Math.PI))-90]}function c(f){return f.map(l)}let h;if(this.type===1){let f=[];for(let m of a)f.push(m[0]);let d=c(f);h=f.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let f=a.map(c);h=f.length===1?{type:"LineString",coordinates:f[0]}:{type:"MultiLineString",coordinates:f}}else if(this.type===3){let f=uv(a),d=[];for(let m of f)d.push(m.map(c));h=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};Gh.types=["Unknown","Point","LineString","Polygon"];function uv(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=fv(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function fv(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var H_=typeof TextDecoder>"u"?null:new TextDecoder("utf-8");var dv={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},pv=dv.leto;var Wh={uSn:{value:new Lt(9999,0)},uAlt:{value:0},uRok:{value:new O(0,0,0)},uMok:{value:0},uKraj:{value:0}},Xh=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function Xn(i,t,e,n){let s=i.onBeforeCompile;return i.customProgramCacheKey=()=>"sneh-"+t,i.onBeforeCompile=(r,o)=>{s&&s.call(i,r,o),Object.assign(r.uniforms,Wh),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+Xh).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},i}var Yn=-.6;function si(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var lo=(i,t)=>(Math.imul(i,73856093)^Math.imul(t,19349663))>>>0,qn=`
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
}`;function mv(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new we(s);return n&&(r.colorSpace=de),r.anisotropy=8,r}function pr(i,t){let e=si(i==="needle"||i==="mak"?11:23);return mv(256,256,(n,s)=>{if(n.clearRect(0,0,s,s),i==="needle"||i==="mak"){let r=i==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let f=a+Math.cos(c)*h,d=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(f,d),n.stroke(),r)for(let m=0;m<h/1.6;m++){let g=m/(h/1.6),x=a+(f-a)*g,p=l+(d-l)*g,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let y of[-1,1]){let _=c+y*(.7+e()*.4),C=9+e()*7;n.beginPath(),n.moveTo(x,p),n.lineTo(x+Math.cos(_)*C,p+Math.sin(_)*C),n.stroke()}}if(u<1)for(let m=1;m<9;m++)for(let g of[-1,1])o(a+(f-a)*m/9,l+(d-l)*m/9,c+g*.85,h*.42*(1.1-m/9),u+1)};o(6,s/2,0,s-24,0)}else if(i==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*s*.3,l=s/2+Math.cos(o)*a,c=s/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let f=e()*6.28,d=s*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(f)*d,c+Math.sin(f)*d),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,f=a+Math.sin(l)*c,d=.8+e()*.4;if(n.strokeStyle=`rgb(${122*d|0},${108*d|0},${94*d|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,f),n.stroke(),c>16)for(let m=0;m<3;m++){let g=.35+e()*.65;r(o+(u-o)*g,a+(f-a)*g,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(s/2,s/2,o/5*6.28+e()*.5,s*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*s*.43,c=s/2+Math.cos(a)*l,h=s/2+Math.sin(a)*l,u=.65+e()*.6,f=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let d=r[e()*r.length|0];n.fillStyle=`rgb(${d[0]*u|0},${d[1]*u|0},${d[2]*u|0})`,n.beginPath(),n.ellipse(0,0,f,f*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-f,0),n.lineTo(f,0),n.stroke(),n.restore()}}})}var mr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof s=="function"?s(c):s;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new ge;return t.setAttribute("position",new Vt(this.p,3)),t.setAttribute("normal",new Vt(this.n,3)),t.setAttribute("uv",new Vt(this.uv,2)),t.setAttribute("color",new Vt(this.c,3)),t.setIndex(this.i),t}},ue=(i,t,e)=>new O(i,t,e);function ho(i,t={}){let e=si(i),n=t.H||15,s=new mr;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,f=a*(.8+e()*.35),d=-.28-o*.22+e()*.12,m=ue(Math.cos(u)*Math.cos(d),Math.sin(d),Math.sin(u)*Math.cos(d)),g=ue(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),x=.75+e()*.3,p=ue(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();s.quad(m.clone().multiplyScalar(f/2).add(ue(0,r,0)),m.multiplyScalar(f/2),g.multiplyScalar(f*.36*x),p,[v,v,v])}}return s.quad(ue(0,n-.5,0),ue(0,.8,0),ue(.3,0,0),ue(0,1,0),[1,1,1]),s.quad(ue(0,n-.5,0),ue(0,.8,0),ue(0,0,.3),ue(0,1,0),[1,1,1]),{leaf:s.geo(),trunk:new De(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function vi(i,t,e,n={}){let s=si(i),r=new mr,o=[],a=(n.t||[1,1,1]).map(d=>d*1.3),[l,c]=n.y||[.42,.36];for(let d=0;d<(n.n||9);d++){let m=s()*6.28,g=d?e*.27*(.5+s()*.7):0;o.push([ue(Math.cos(m)*g,t*(l+s()*c),Math.sin(m)*g),e*(.2+s()*.1)*(n.b||1)])}let h=ue(0,t*.56,0),u=n;if(n.vis)for(let d=0;d<90;d++){let m=s()*6.28,g=e*(.28+s()*.2),x=ue(Math.cos(m)*g,t*(.2+s()*.4),Math.sin(m)*g),p=.7+s()*.35;r.quad(x,ue(-Math.sin(m)*.45,0,Math.cos(m)*.45),ue(Math.cos(m)*.12,1.25,Math.sin(m)*.12),ue(Math.cos(m),.5,Math.sin(m)).normalize(),[p*a[0],p*a[1],p*a[2]])}for(let[d,m]of o)for(let g=0;g<(u.f||44);g++){let x=ue(s()-.5,s()-.42,s()-.5).normalize(),p=d.clone().addScaledVector(x,m*(.72+s()*.35)),v=.62+s()*.5,y=ue(s()-.5,s()-.5,s()-.5).cross(x).normalize(),_=x.clone().cross(y).normalize().addScaledVector(x,(s()-.5)*.9).normalize(),C=.62+.55*Math.min(1,p.distanceTo(h)/(e*.46));r.quad(p,y.multiplyScalar(v),_.multiplyScalar(v),p.clone().sub(h).normalize().lerp(x,.4).add(ue(0,.25,0)).normalize(),[C*(.92+s()*.16)*a[0],C*a[1],C*.9*a[2]])}let f=u.k||1;return{leaf:r.geo(),trunk:new De(.13*f,.3*f,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function xv(i){let t=si(i),e=16,n=new mr,s=[],r=new Bt,o=a=>ue(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new De(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new St().compose(l.add(c).multiplyScalar(.5),new Oe().setFromUnitVectors(ue(0,1,0),h.normalize()),ue(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),f=ue(Math.cos(c)*u,h+.5,Math.sin(c)*u),d=1.45-l*.35+t()*.2;s.push([f,d]);let m=o(h-.55);u&&r.rod([m.x,m.y,m.z],[f.x*.85,f.y-.2,f.z*.85],.05,16777215,5)}for(let[a,l]of s)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,f=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),d=ue(Math.cos(h)*f,Math.min(1,u),Math.sin(h)*f),m=a.clone().add(ue(d.x*l,d.y*l*.52,d.z*l).multiplyScalar(.62+t()*.4)),g=.4+t()*.2,x=ue(t()-.5,t()-.5,t()-.5).cross(d).normalize(),p=d.clone().cross(x).normalize().addScaledVector(d,(t()-.5)*1.1).normalize(),v=.6+.42*(d.y*.5+.5)+t()*.12;n.quad(m,x.multiplyScalar(g),p.multiplyScalar(g),d.clone().add(ue(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var gv=i=>{let t=vi(i,11.5,5.4);return t.trunk=new De(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function vv(i){let t=si(i),e=new mr;for(let n=0;n<150;n++){let s=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=ue(Math.cos(s)*r*.4,1,Math.sin(s)*r*.4).normalize(),l=ue(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(ue(Math.cos(s)*r,o,Math.sin(s)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new De(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var Ff=[2,3,4,6,8,9,10,11,15].map(i=>"dr=="+i+".0").join("||"),Bf="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",_v="smoothstep(uNr-46.0,uNr-8.0,distance(";function Of(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey;return i.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":s.call(i)),i.onBeforeCompile=(r,o)=>{n&&n.call(i,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${_v}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+Bf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},i}var Ja=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new O(1e9,0,0)},uHole:{value:0}};let n={needle:pr("needle"),leaf:pr("leaf"),tuft:pr("tuft"),mak:pr("mak")},s=r=>Of(new Ue({color:r||5062451}),this.u,"kmen");this.types=[ho(1),ho(2),vi(5,11,8.5),vi(8,8,7),vi(9,2.2,2.8),xv(3),gv(12),ho(21),vi(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),vi(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),vi(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),vi(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),ho(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),vv(41),ho(43,{H:18,w:2.7,e:.55,bark:7828330}),vi(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new Ue({map:n[r.tex],alphaTest:.42,side:Ie,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",Qt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},Xn(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,qn),Of(o,this.u,"list");let a=(l,c)=>{let h=new bn(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,s(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:pr("leaf",t),mak:pr("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let s=this.types.length,r=new zn(192*s,512,{type:ms,generateMipmaps:!0,minFilter:fi,samples:4}),o=new Ot;this.kresliAtlas=()=>{let d=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((m,g)=>{let x=new ln,p=new Js(-m.W/2,m.W/2,m.H,0,.1,60);p.position.set(0,0,30),x.add(new gt(m.leaf,new Se({map:m.map,alphaTest:.35,side:Ie,vertexColors:!0})),new gt(m.trunk,new Se({color:m.bark||5062451}))),r.viewport.set(g*192+6,0,180,512),r.scissor.set(g*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(x,p)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,d)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[d,m]of[[1,0],[0,1]]){let g=a.length/3;for(let[x,p]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(d*x/2,p,m*x/2);let v=ue(d*x*.6,.35+p*.6,m*x*.6).normalize();l.push(v.x,v.y,v.z),c.push(x/2+.5,p)}h.push(g,g+1,g+2,g,g+2,g+3)}this.quad={p:new Vt(a,3),n:new Vt(l,3),uv:new Vt(c,2),ix:h};let u=this.impM=new Ue({map:r.texture,alphaTest:.3,side:Ie}),f=this.types.map(d=>`vec2(${d.W.toFixed(2)},${d.H.toFixed(2)})`).join(",");u.onBeforeCompile=d=>{Object.assign(d.uniforms,this.u,Wh),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
${qn}${Xh}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${s}]=vec2[${s}](${f});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${s}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+Ff+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+Ff+")?0.34:0.52)*(0.45+0.55*position.y); }"),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+Bf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",Qt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let s=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let f=Math.floor((Math.min(t.z,n[2])-h)/r);f<=Math.floor((Math.max(t.z,n[2])+h)/r);f++){let d=e.ch.get(u+","+f);if(!(!d||!d.trees))for(let m of d.trees){let g=this.types[m[3]],x=g.W*m[4]*.5+1,p=((m[0]-t.x)*o+(m[2]-t.z)*l)/c;p=p<0?0:p>1?1:p,Math.hypot(t.x+o*p-m[0],t.z+l*p-m[2])<x&&t.y+a*p<m[1]+g.H*m[4]+.5&&s.add(m)}}return s}impostors(t,e,n,s){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new kn,l=1e9,c=-1e9;t.forEach((u,f)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],f*4),o.set([u[3],u[5],u[6]],f*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new Ra;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new us(r,4)),h.setAttribute("ib",new us(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,s&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new gt(h,s?this.farM:this.impM)}update(t,e,n){let s=n?this.between(t,e,n):null,r=s?s.size+":"+[...s].reduce((p,v)=>p+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new St,c=new Oe,h=ue(0,1,0),u=ue(0,0,0),f=ue(1,1,1),d=new Ot,m=this.types.map(()=>0),g=Math.floor(t.x/a)*a,x=Math.floor(t.z/a)*a;for(let p=Math.floor((t.x-o)/a);p<=Math.floor((t.x+o)/a);p++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let y=e.ch.get(p+","+v);if(!(!y||!y.trees))for(let _ of y.trees){if(s&&s.has(_)||Math.hypot(_[0]-t.x,_[2]-t.z)>=o||m[_[3]]>=this.CAP)continue;let C=this.types[_[3]],R=m[_[3]]++;c.setFromAxisAngle(h,_[5]),u.set(_[0]-g,_[1],_[2]-x),f.setScalar(_[4]),l.compose(u,c,f),d.setScalar(_[6]),C.leafM.setMatrixAt(R,l),C.leafM.setColorAt(R,d),C.trunkM.setMatrixAt(R,l)}}this.types.forEach((p,v)=>{for(let y of[p.leafM,p.trunkM])y.count=m[v],y.visible=m[v]>0,y.position.set(g,0,x),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var Zh="0123456789/-,.abcdefABCDEFGHIJKL",Gi=8,qh=null;function Hf(){if(qh)return qh;let i=document.createElement("canvas"),t=64,e=96;i.width=t*Gi,i.height=e*4;let n=i.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...Zh].forEach((r,o)=>n.fillText(r,(o%Gi+.5)*t,(Math.floor(o/Gi)+.55)*e,t-6));let s=new we(i);return s.anisotropy=8,qh=new Ue({alphaMap:s,alphaTest:.4,vertexColors:!0})}var Ka=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,s,r,o=9){t=[...String(t)].filter(u=>Zh.includes(u));let a=s*.6;a*t.length>o&&(s*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new Ot(r);t.forEach((u,f)=>{let d=Zh.indexOf(u),m=(f-t.length/2)*a,g=m+a,x=d%Gi/Gi,p=1-Math.floor(d/Gi)/4,v=[[m,-s/2,x,p-.25],[g,-s/2,x+1/Gi,p-.25],[g,s/2,x+1/Gi,p],[m,s/2,x,p]];for(let y of[0,1,2,0,2,3]){let[_,C,R,w]=v[y];this.p.push(e[0]+n[0]*_,e[1]+C,e[2]+n[1]*_),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(R,w)}})}get empty(){return!this.p.length}build(){let t=new ge;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new Vt(n,s));return t}},xr=15856108,_i=1447962,Yh=9278102,yv=12854813,Mv=15909376;function bv(i,t,e,n,s,r=2.45){for(let o of[1,-1]){let a=t-s*r*o,l=e+n*r*o;if(i.net.near(a,l,5)<r-.2)continue;let c=i.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function Vf(i,t,e,n,s,r){let o=e.t==="km",a=bv(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-s,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],f=Math.atan2(-e.fx,-e.fz),d=(p,v,y)=>[l+u[0]*p-e.fx*(y+.05),h+v,c+u[1]*p-e.fz*(y+.05)],m=(p,v=.035,y=Yh)=>i.rod([l,h+Yn-.2,c],[l,h+p,c],v,y,6),g=(p,v,y,_)=>o?i.box(l,h+p,c,v,y,.075,_,f):i.box(...d(0,p,0),v,y,.03,_,f),x=(p,v,y,_,C)=>t.text(p,d(0,v,.025),u,y,_,C);if(o){let p=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),y=v===0;m(y?1:.75);let _=y?1.15:.9,C=Math.max(.3,String(p).length*.15+.08);g(_,C,.52,xr);for(let R of[1,-1]){let w=.042*R,A=[u[0]*R,u[1]*R],S=[l-e.fx*w,0,c-e.fz*w];t.text(p,[S[0],h+_+.12,S[2]],A,.24,_i,C-.05),t.text(v,[S[0],h+_-.13,S[2]],A,.2,_i)}return}if(e.t==="v"){m(2.35),g(2.1,.5,.62,_i),i.box(...d(0,2.1,.006),.44,.56,.03,xr,f),x(e.v,2.1,.36,_i,.4);return}if(e.t==="w"){m(1.95);let p=(v,y,_)=>i.tri(d(-v,2.1+v*.62,y),d(0,2.1-v*1,y),d(v,2.1+v*.62,y),_);p(.52,.03,_i),p(.44,.036,Mv),i.tri(d(.52,2.42,0),d(0,1.58,0),d(-.52,2.42,0),Yh),t.text(e.v,d(0,2.17,.045),u,.26,_i,.46);return}if(e.t==="k"){for(let p=0;p<6;p++)i.rod([l,h+Yn+p*.42,c],[l,h+Yn+(p+1)*.42,c],.075,p%2?xr:yv,8);return}if(e.t==="z"){m(1.75),g(1.75,1.5,.46,_i),i.box(...d(0,1.75,.006),1.44,.4,.03,xr,f);for(let p of[-.42,0,.42]){let v=(y,_)=>d(p+y,1.75+_,.026);i.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),_i)}return}if(e.t==="s"){m(1.5,.05,xr);let p=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let y=p*v,_=.62,C=Math.cos(y)*_,R=Math.sin(y)*_,w=.055*v,A=(S,b)=>[l+u[0]*S*v-e.fx*w,h+1.35+b,c+u[1]*S*v-e.fz*w];i.quad(A(0,-.13),A(C,R-.13),A(C,R+.13),A(0,.13),xr),i.quad(A(0,.13),A(C,R+.13),A(C,R-.13),A(0,-.13),Yh),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(w+.012*v),h+1.35+R*.48,c+u[1]*.3*v-e.fz*(w+.012*v)],[u[0]*v,u[1]*v],.19,_i)}}}function Gf(i,t,e,n,s){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=s,u=[-h[1],h[0]],f=Math.atan2(-h[1],h[0]),d=(m,g,x)=>[o+h[0]*m+u[0]*g,l+x,a+h[1]*m+u[1]*g];if(e.n&&n%6===2){let g=Math.max(.5,e.n.length*.26+.16);i.box(...d(0,0,3),g,.52,.07,1196175,f);for(let x of[1,-1])t.text(e.n,d(0,.045*x,3),[-h[0]*x,-h[1]*x],.36,16777215,g-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&s.je("pristresok",2.1,2.8)){let g=Math.min(1.5,c-1),x=s.vol*(c/2-g/2-.12);for(let p of[-1.9,1.9])for(let v of[-g/2,g/2])i.rod(d(x+v,p,0),d(x+v,p,2.35),.04,5991024);i.box(...d(x,0,2.42),g+.35,.08,4.2,4082256,f).box(...d(x+(s.vol||1)*g/2,0,1.25),.03,1.8,3.8,10466491,f).box(...d(x+(s.vol||1)*(g/2-.3),0,.45),.4,.05,3,9067052,f);for(let p of[-1.9,1.9])i.box(...d(x,p,1.25),g,1.8,.03,10466491,f)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&s.je("strecha",s.L/2,4.2)){let m=c-.5;i.box(...d(0,0,3.75),m,.12,s.L+.05,7173240,f).box(...d(0,0,3.62),.24,.16,s.L+.05,5002072,f);for(let g of[-1,1])i.box(...d(g*m/2,0,3.7),.05,.3,s.L+.05,5002072,f);n%2&&i.rod(d(0,0,0),d(0,0,3.7),.1,5002072,8)}}var uo=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new we(n);return s.wrapS=s.wrapT=Mn,s.colorSpace=de,s.anisotropy=8,s},Sv=()=>uo(256,256,(i,t)=>{let e=si(17);i.fillStyle="#e6e2da",i.fillRect(0,0,t,t);for(let n=0;n<5200;n++){let s=176+e()*79|0;i.fillStyle=`rgba(${s},${s-6},${s-16},.75)`;let r=e()*t,o=e()*t,a=1.2+e()*2.6;i.fillRect(r,o,a,a),i.fillStyle="rgba(60,50,40,.22)",i.fillRect(r,o+a,a,1)}}),Ev=()=>uo(256,256,(i,t)=>{let e=si(23);i.fillStyle="#9c8f83",i.fillRect(0,0,t,t);for(let n=0;n<8;n++)for(let s=-1;s<4;s++){let r=.8+e()*.35;i.fillStyle=`rgb(${172*r|0},${84*r|0},${56*r|0})`,i.fillRect(s*64+(n%2?32:0)+2,n*32+2,60,28)}}),gr=null,Wf=()=>{if(gr)return gr;let i=(t,e)=>new se({map:t,vertexColors:!0,roughness:e});return gr={omietka:i(Sv(),.95),tehla:i(Ev(),.9)},Xn(gr.omietka,"st-omietka",.92,qn),Xn(gr.tehla,"st-tehla",.92,qn),gr},Wi=class extends Bt{constructor(t){super(),this.m=t,this.u=[]}kvader(t,e,n,s,r,o,a=16777215){let l=e-t,c=s-n,h=o-r,u=new Ae(l,c,h),f=u.attributes.uv,d=[[h,c,r,n],[h,c,r,n],[l,h,t,r],[l,h,t,r],[l,c,t,n],[l,c,t,n]];for(let g=0;g<24;g++){let x=d[g>>2];f.setXY(g,(f.getX(g)*x[0]+x[2])/this.m,(f.getY(g)*x[1]+x[3])/this.m)}let m=u.toNonIndexed();return this.u.push(...m.attributes.uv.array),this.geo(m,a,new St().setPosition((t+e)/2,(n+s)/2,(r+o)/2))}build(){let t=super.build();return t.setAttribute("uv",new Vt(this.u,2)),t}},$h=new Map;function Xf(i,t,e,n,s,r,o,a){$h.has(a)||$h.set(a,new se({map:uo(e,Math.round(e*t/i),a),transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));let l=new gt(new be(i,t),$h.get(a));return l.position.set(s,r,o),l.rotation.y=n,l.receiveShadow=!0,l}var wv={modra:["#a9dcf2","#3f86bd","#17191c","#5e2769"],ohen:["#ffe07a","#d8452a","#1c1412","#f3f0e6"],zelena:["#d4f07a","#3c8f3a","#10180f","#e9c93a"],chrom:["#f4f6f7","#8f989e","#14171a","#b3262a"],ruzova:["#ffc4e4","#c2368c","#1c0f1a","#54c0c4"]},qf=i=>()=>(i=i*16807%2147483647)/2147483647,Xi=(i,t="modra",e=7)=>(n,s,r)=>{let o=qf(e*7919+1),[a,l,c,h]=wv[t],u=[...i],f=u.length;n.lineJoin="round",n.textAlign="center",n.textBaseline="middle";for(let x=0;x<30;x++)n.fillStyle=[h,l,c,h][x%4],n.globalAlpha=.8,n.beginPath(),n.arc(s*(.06+.88*x/29),r*(.5+(x%2?.2:-.24)+(o()-.5)*.1),r*(.05+o()*.09),0,7),n.fill();n.globalAlpha=1;let d=Math.min(r*.68,s*1.18/f),m=u.map((x,p)=>[x,s*(.5+(p-(f-1)/2)*.86/f),r*(.53+(p%2?.035:-.035)),(o()-.5)*.24,.94+o()*.16]),g=x=>{for(let[p,v,y,_,C]of m)n.save(),n.translate(v,y),n.rotate(_),n.scale(C,C*1.12),n.font=`900 ${d}px "Arial Black", Arial, sans-serif`,x(p),n.restore()};g(x=>{n.strokeStyle=h,n.lineWidth=d*.3,n.strokeText(x,0,0)}),g(x=>{n.strokeStyle=n.fillStyle=c,n.lineWidth=d*.17;for(let p=0;p<5;p++)n.strokeText(x,d*.016*p,d*.016*p)}),g(x=>{let p=n.createLinearGradient(0,-d*.42,0,d*.42);p.addColorStop(0,a),p.addColorStop(.55,l),p.addColorStop(1,a),n.fillStyle=p,n.fillText(x,0,0),n.strokeStyle="rgba(255,255,255,.8)",n.lineWidth=d*.018,n.strokeText(x,-d*.018,-d*.018)});for(let x=0;x<7;x++){let p=s*(.1+o()*.8),v=r*.8;n.strokeStyle=c,n.lineWidth=d*.014,n.beginPath(),n.moveTo(p,v),n.lineTo(p,v+r*(.06+o()*.1)),n.stroke()}},vr=(i,t=3)=>(e,n,s)=>{let r=qf(i*104729+3),o=["Edo","VLK 87","\u0160ina","RUDO","\u0164uk","max","Ko\u013Eaj","ZETA","oko","BUM"];r(),e.lineCap=e.lineJoin="round",e.textAlign="center",e.textBaseline="middle";for(let a=0;a<t;a++){let l=o[r()*o.length|0],c=n/t,h=c*(a+.5),u=s*(.38+r()*.24),f=Math.min(s*.5,c*1.5/l.length);e.save(),e.translate(h,u),e.rotate(-.06-r()*.14),e.transform(1,0,-.22,1,0,0),e.font=`italic 700 ${f}px "Segoe Script", "Brush Script MT", "Comic Sans MS", cursive`,e.strokeStyle=e.fillStyle=["#16181a","#2447a0","#a3262c","#1c1d20","#1f6b3a"][r()*5|0],e.lineWidth=f*.07,e.fillText(l,0,0),e.strokeText(l,0,0);let d=c*.36;e.beginPath(),e.moveTo(-d,f*.52),e.quadraticCurveTo(0,f*.72,d,f*.44),e.lineTo(d*.5,f*.74),e.stroke(),e.lineWidth=f*.03;for(let m=0;m<3;m++){let g=(r()-.5)*d*1.6;e.beginPath(),e.moveTo(g,f*.3),e.lineTo(g,f*(.6+r()*.5)),e.stroke()}e.restore()}},Yf=(i,t,e)=>{i.fillStyle="#5a86cf";for(let[o,a,l]of[[.14,.22,.09],[.3,.12,.07],[.72,.1,.08],[.88,.25,.1],[.09,.5,.07]])for(let c=0;c<5;c++)i.beginPath(),i.arc(t*o+Math.cos(c*1.257)*e*l*.7,e*a+Math.sin(c*1.257)*e*l*.7,e*l*.6,0,7),i.fill();let n=t*.24,s=t*.52,r=t*.12;i.lineWidth=e*.035,i.strokeStyle="#e9d23e",i.fillStyle="#2f7d44",i.beginPath(),i.moveTo(n,e),i.lineTo(n,e*.4+r),i.quadraticCurveTo(n,e*.4,n+r,e*.4),i.lineTo(n+s-r,e*.4),i.quadraticCurveTo(n+s,e*.4,n+s,e*.4+r),i.lineTo(n+s,e),i.fill(),i.stroke();for(let o of[-1,1])i.fillStyle="#eef0ea",i.beginPath(),i.arc(t*.5+o*t*.11,e*.6,e*.085,0,7),i.fill(),i.fillStyle="#16181a",i.beginPath(),i.arc(t*.5+o*t*.1,e*.61,e*.04,0,7),i.fill();i.strokeStyle="#16181a",i.lineWidth=e*.025,i.beginPath(),i.arc(t*.5,e*.72,e*.13,.4,2.74),i.stroke()};var vt=.34,Ke=vt+3.3,ja=14600364,Jh=13350813,yi=10328204,gs=9383723,vs=4869195,Zf=11840408,$f=7039591,gn=[-28,-6.2,62,19];function Tv(i,t,e){let n=t/gn[2],s=(()=>{let o=91;return()=>(o=o*16807%2147483647)/2147483647})();i.fillStyle="#5f5e5c",i.fillRect(0,0,t,e);for(let o=0;o<6e4;o++){let a=62+s()*72|0;i.fillStyle=`rgba(${a},${a},${a-5},.4)`;let l=.8+s()*.9;i.fillRect(s()*t,s()*e,l,l)}i.scale(n,n),i.translate(-gn[0],-gn[1]);for(let o=0;o<95;o++){let a=gn[0]+s()*gn[2],l=gn[1]+s()*gn[3],c=.8+s()*3.4,h=i.createRadialGradient(a,l,0,a,l,c),u=s()<.6?"150,144,130":"50,50,50";h.addColorStop(0,`rgba(${u},.34)`),h.addColorStop(1,`rgba(${u},0)`),i.fillStyle=h,i.fillRect(a-c,l-c,2*c,2*c)}i.lineCap=i.lineJoin="round",i.strokeStyle="rgba(70,70,71,.75)",i.lineWidth=.65,i.beginPath(),i.moveTo(15.2,12),i.lineTo(14.6,3),i.lineTo(15.6,-6),i.stroke();let r=o=>{for(let[a,l]of[["rgba(48,46,42,.8)",.1],["rgba(104,116,52,.85)",.07]])i.strokeStyle=a,i.lineWidth=l,l<.1&&i.setLineDash([.9,.5,.3,.8]),i.beginPath(),o.forEach(([c,h],u)=>{if(!u)i.moveTo(c,h);else{let[f,d]=o[u-1];i.quadraticCurveTo((f+c)/2+(s()-.5)*.6,(d+h)/2+(s()-.5)*.6,c,h)}}),i.stroke(),i.setLineDash([])};r([[5,1.8],[10,1.4],[17,.6],[24,1.2],[33,.4]]),r([[8,-5.2],[14,-4.6],[23,-4.9],[33,-4.4]]),r([[20,.8],[21.5,5],[20.6,11]]),r([[27,1],[28.4,6],[31,9]]),r([[-26,8.1],[-15,7.8],[-4,8.3],[7,7.6]]),r([[9,11],[10,6.5],[9.4,1.5]]);for(let[o,a,l]of[[6.6,-1.4,2.1],[8,-.8,1.9],[7.1,.2,1.6]]){let c=i.createRadialGradient(o,a,l*.3,o,a,l);c.addColorStop(0,"rgba(150,145,133,.42)"),c.addColorStop(1,"rgba(150,145,133,0)"),i.fillStyle=c,i.fillRect(o-l,a-l,2*l,2*l)}for(let[o,a]of[[18.6,1.9],[12.4,.2]]){i.fillStyle="#55504a",i.beginPath(),i.arc(o,a,.42,0,7),i.fill(),i.fillStyle="#6d5a4b",i.beginPath(),i.arc(o,a,.34,0,7),i.fill(),i.strokeStyle="#453d36",i.lineWidth=.03;for(let l=-2;l<3;l++)i.beginPath(),i.moveTo(o-.26,a+l*.11),i.lineTo(o+.26,a+l*.11),i.stroke()}i.strokeStyle="rgba(214,212,204,.7)",i.lineWidth=.14,i.beginPath(),i.moveTo(11.2,1.2),i.lineTo(13,2.6),i.moveTo(11.3,2.7),i.lineTo(12.9,1.1),i.stroke()}var Qa=null,Av=()=>(Qa||(Qa=new se({map:uo(2048,Math.round(2048*gn[3]/gn[2]),Tv),roughness:.95,polygonOffset:!0,polygonOffsetFactor:-1}),Xn(Qa,"st-asfalt",.92,qn)),Qa);function tc(i,t,e,n,s,r=.55,o=.28,a=!1){let l=Math.round(s/(a?1.6:1.1)),c=a?12173251:4931384,h=(u,f,d)=>{let m=r+(o-r)*u/l;return[t+f*m,n+s*u/l,e+d*m]};for(let[u,f]of[[-1,-1],[1,-1],[1,1],[-1,1]]){i.rod(h(0,u,f),h(l,u,f),.045,c,4);for(let d=0;d<6&&!a;d++)i.rod(h(d*.35,u*1.02,f*1.02),h((d+1)*.35,u*1.02,f*1.02),.055,d%2?15252764:1776669,4)}for(let u=0;u<l;u++)for(let[f,d,m,g]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])u%2?i.rod(h(u,f,d),h(u+1,m,g),.02,c,3):i.rod(h(u,m,g),h(u+1,f,d),.02,c,3);if(a){for(let u of[.4,-2.6])for(let f=0;f<3;f++){let d=f*2.094+.5,m=t+Math.cos(d)*.75,g=e+Math.sin(d)*.75;i.box(m,n+s+u,g,.16,2.1,.32,15001318,-d)}for(let u of[-.7,-3.7])i.box(t,n+s+u,e,1.7,.06,1.7,10133925);i.rod([t,n+s,e],[t,n+s+3,e],.03,10133925,4);return}for(let u of[0,-1.6]){i.box(t,n+s+u,e,3.4,.14,.14,c);for(let f of[-1.5,0,1.5])i.rod([t+f,n+s+u,e],[t+f,n+s+u+.42,e],.06,7024418,6)}}var Ee={vlaky:Xi("VLAKY","modra",3),liptov:Xi("LIPTOV","zelena",5),gorila:Xi("GORILA","chrom",9),r350:Xi("350","ohen",4),trat:Xi("TRA\u0164","ruzova",6),rusen:Xi("RU\u0160E\u0147","ohen",8),vlachy:Xi("VLACHY","modra",12),p1:vr(3,1),p2:vr(8,3),p3:vr(15,2),p4:vr(21,3),p5:vr(33,1)};function Jf(i,t,e,n,s,r=2.6){let l=(n-s)/3,c=5915704,h=r/2,u=t,f=n;for(let d=0;d<3;d++){let m=Math.round(l/.165),g=5.5/m,x=l/m;for(let A=0;A<m;A++)i.box(u+(A+.5)*g,f-(A+1)*x-.35+x/2,e,g,x+.7,r,A%2?10854550:9999242);let p=u+5.5,v=f-l;i.box(p+2/2,v-.45,e,2,.9,r,10328204);for(let A of[-1,1]){let S=e+A*(h+.09),b=(V,X)=>[u+5.5*V,f-l*V+X,S],P=[b(0,-1.1),b(1,-1.1),b(1,.28),b(0,.28)],q=P.map(([V,X,K])=>[V,X,K+A*.16]);A>0?(i.quad(...q,10196619),i.quad(...[...P].reverse(),10196619)):(i.quad(...[...q].reverse(),10196619),i.quad(...P,10196619)),i.quad(...A>0?[P[3],q[3],q[2],P[2]].reverse():[P[3],q[3],q[2],P[2]],11315100);for(let V of[.65,1.05])i.rod(b(0,V),b(1,V),.028,c,5).rod(b(1,V),[p+2,v+V,S],.028,c,5);for(let V of[0,.5,1])i.rod(b(V,-.2),b(V,2.55),.05,c,6);i.rod(b(-.12,2.55+l*0),b(1.12,2.55),.05,c,6)}for(let A of[0,.5,1])i.rod([u+5.5*A,f-l*A+2.5,e-h-.1],[u+5.5*A,f-l*A+2.5,e+h+.1],.045,c,5);let y=30,_=0,C=1,R=A=>f+2.72-(l-.42)*A,w=(A,S)=>[u-.35+(5.5+2+.55)*A,R(A)+(S%2?.055:0),e-h-.4+(r+.8)*S/y];for(let A=0;A<y;A++){let S=A%2?10261891:11577749;i.quad(w(_,A),w(_,A+1),w(C,A+1),w(C,A),S),i.quad(w(C,A),w(C,A+1),w(_,A+1),w(_,A),7301726)}for(let A=0;A<4;A++){let S=.08+A*.27,b=u-.35+(5.5+2+.55)*S;i.rod([b,R(S)+.1,e-h-.4],[b,R(S)+.1,e+h+.4],.035,6117196,4)}u=p+2,f=v}}function Rv(i,t){let e=new ie,n=new Bt,s=new Wi(1.1),r=new Wi(.62),o=[],a=.42,l=(x,p,v,y,_=Ke,C=ja)=>{r.kvader(x-.03,p+.03,-.7,vt+a,v-.03,y+.03),s.kvader(x,p,vt+a,_,v,y,C)};l(0,4.7,-.35,4.6),l(-17.6,0,-1.7,4.6),l(-22.6,-17.6,-3.4,4.6),l(-37.2,-22.6,-1.8,4.6),l(-40.2,-27.4,3.3,9.5,Ke+1,ja),n.box(-6.35,vt-.55,-3.05,22.5,1.1,2.72,5983559).box(2.4,vt-.55,-1.02,4.99,1.1,1.4,5983559),n.box(6,.3-.6,-5.05,92,1.2,2.3,$f).box(-30,vt-.62,-3.1,14.8,1.16,2.7,$f);let c=(x,p,v=.52)=>{r.kvader(x-v/2-.05,x+v/2+.05,vt-.1,vt+.46,p-v/2-.05,p+v/2+.05),s.kvader(x-v/2,x+v/2,vt+.46,vt+2.66,p-v/2,p+v/2,ja)};for(let x of[4.42,-1.7,-7.8,-13.9])c(x,-4.1);c(4.42,-1.55),s.kvader(-17.6,4.7,vt+2.66,Ke,-4.36,-3.84,Jh),s.kvader(4.16,4.7,vt+2.66,Ke,-3.84,-.35,ja);for(let x of[-1.7,-7.8,-13.9])s.kvader(x-.2,x+.2,vt+2.8,Ke,-3.84,-1.7,Jh);r.kvader(-.42,.05,vt,vt+1.75,-1.76,-1.3),n.box(-6.5,Ke-.03,-2.2,22.2,.05,4.2,9078397);let h=(x,p,v,y,_=Ke)=>{let C=(x+p)/2,R=(v+y)/2,w=p-x,A=y-v;n.box(C,_+.08,R,w-.1,.16,A-.1,yi).box(C,_+.2,R,w,.13,A,gs).box(C,_+.33,R,w+.1,.14,A+.1,10237490).box(C,_+.42,R,w-.1,.06,A-.1,vs)};h(-18,5.45,-4.95,5.35),h(-23.4,-17,-4.952,5.352),h(-37.9,-22.8,-2.5,5.348),h(-40.9,-26.7,2.7,10.15,Ke+1);let u=Ke+.62;for(let x=-37;x<5;x+=3)n.rod([x,Ke+.4,.4],[x,u,.4],.012,vs,4),x<3&&n.rod([x,u,.4],[x+3,u,.4],.008,vs,4);for(let[x,p]of[[-12,2.4],[-25,1.6]])s.kvader(x-.35,x+.35,Ke+.4,Ke+1.35,p-.3,p+.3,Jh),n.box(x,Ke+1.4,p,.86,.1,.76,yi);n.box(4.71,vt+.45+1.03,.68,.05,2.06,1.12,Zf).box(5,vt+2.72,.6,.86,.12,1.95,yi).box(5.02,vt+2.81,.6,.92,.05,2.02,gs);{let x=vt+2.84,p=vt+3.06,v=[4.72,p,-.35],y=[4.72,p,1.5],_=[5.44,x,1.6],C=[5.44,x,-.4];n.quad(v,y,_,C,gs),n.tri(y,[4.72,x,1.6],_,gs),n.tri(v,C,[4.72,x,-.4],gs)}for(let x=0;x<3;x++)n.box(4.72+(1.05-x*.32)/2,vt+.075+x*.15,.68,1.05-x*.32,.15,1.42-x*.05,x%2?9143930:yi);for(let x of[-.08,1.44]){let p=(v,y)=>[4.76+v*1,vt+.45*(1-v)+y,x];n.rod(p(0,1),p(1,.92),.02,10504255).rod(p(0,.12),p(1,.1),.015,10504255);for(let v=0;v<=8;v++)n.rod(p(v/8,0),p(v/8,1-v*.01),v%8?.009:.02,10504255,4)}for(let[x,p]of[[4.62,-4.42],[-18.2,4.7],[-8.5,4.7]])n.rod([x,vt,p],[x,Ke,p],.045,4013888,8);let f=(x,p,v,y=1.2,_=1.15,C=vt+1.95,R=0)=>{n.box(x,C,p+v*.02,y+.14,_+.14,.07,14275782).box(x,C,p+v*.045,y,_,.05,R?Zf:2239539).box(x,C-_/2-.1,p+v*.07,y+.24,.05,.16,gs),R||n.box(x,C,p+v*.07,.05,_,.03,14275782).box(x,C+_*.18,p+v*.07,y,.04,.03,14275782)},d=(x,p,v,y=7027244)=>n.box(x,vt+1.04,p+v*.02,1.12,2.12,.08,14275782).box(x,vt+1.02,p+v*.05,.96,2.02,.06,y).box(x+.36,vt+1.02,p+v*.1,.04,.16,.05,12172480);f(-3.4,-1.7,-1),d(-5.9,-1.7,-1),f(-8.6,-1.7,-1,1.2,1.15,vt+1.95,1),f(-11.2,-1.7,-1),d(-15.2,-1.7,-1,5595226),f(-20.1,-3.4,-1,2.6,1.3);for(let x of[-25,-28.4,-31.8,-35.2])f(x,-1.8,-1);for(let x of[-3,-7,-11,-15])f(x,4.6,1);d(-20.4,4.6,1),f(-24.6,4.6,1);for(let x of[-30.5,-34,-37.5])f(x,9.5,1,1,.9,vt+1.85);n.box(-27.37,vt+3.1,7.6,.06,1.35,2.3,12174536);for(let x=0;x<4;x++)n.box(.8+x*1.05,vt+2.45,4.62,.26,.75,.06,2762790);n.rod([-27.3,vt,4.75],[-27.3,Ke+1,4.75],.05,gs,6),r.kvader(-2.4,-.42,vt,vt+1.2,-1.77,-1.68);for(let x of[-10,-12.9]){n.box(x,vt+.46,-2.1,1.7,.05,.42,3092787).box(x,vt+.78,-1.86,1.7,.36,.05,3092787);for(let p of[-.7,.7])n.box(x+p,vt+.23,-2.08,.06,.46,.4,2303270)}n.box(2.9,vt+.46,-.78,1.7,.05,.42,3092787).box(2.9,vt+.78,-.5,1.7,.36,.05,3092787);for(let x of[-.7,.7])n.box(2.9+x,vt+.23,-.74,.06,.46,.4,2303270);{let x=new gt(new be(3.4,.5),t(i,{h:150}));x.position.set(-4.75,Ke-.32,-4.375),x.rotation.y=Math.PI,e.add(x)}for(let x of[1.4,-4.7,-10.8])o.push([x,Ke-.09,-2.9,1.2,.18]);o.push([5,vt+2.63,.6,.25,.25]);{n.box(-29,.38+1.1,-18.2-.75,6,2.1,.06,3875874).box(-29,.38+2.24,-18.2,6.3,.08,1.8,5909030).box(-29,.38+.45,-18.2-.5,5.4,.06,.38,7162412);for(let _ of[-3,3])n.box(-29+_,.38+1.1,-18.2,.06,2.1,1.5,3875874);for(let _ of[-3,0,3])n.rod([-29+_,.38,-18.2+.72],[-29+_,.38+2.2,-18.2+.72],.035,vs)}{let x=[[4.75,-6.2],[33.2,-6.2],[33.2,-2],[32.6,5.5],[33.8,9.6],[31.5,12.2],[24,12],[15,12.4],[9,11.6],[4.6,10.1],[-8,9.7],[-18,9.9],[-27.3,9.5],[-27.3,6.5],[-14,6.3],[-2,6.6],[4,6.1],[5.1,4.8]],p=new wa(new Yr(x.map(([C,R])=>new Lt(C,-R)))).rotateX(-Math.PI/2),v=p.attributes.position,y=p.attributes.uv;for(let C=0;C<v.count;C++)y.setXY(C,(v.getX(C)-gn[0])/gn[2],1-(v.getZ(C)-gn[1])/gn[3]);let _=new gt(p,Av());_.position.y=.32,_.receiveShadow=!0,e.add(_)}{let _=vt+6;s.kvader(33.4,43,-.7,_-.5,-1.7,4.1,13087901),s.kvader(33.4-.03,43+.03,-.7,vt+.6,-1.7-.05,4.1+.05,10326146),s.kvader(33.4-.12,33.4+.28,vt+.6,_+.75,-1.7-.12,4.1+.12,12758937),n.box(33.4+.08,_+.8,(-1.7+4.1)/2,.5,.1,4.1- -1.7+.34,yi),n.box((33.4+43)/2+.3,_-.4,(-1.7+4.1)/2,43-33.4+.5,.22,4.1- -1.7+1.5,yi).box((33.4+43)/2+.3,_-.26,(-1.7+4.1)/2,43-33.4+.4,.08,4.1- -1.7+1.4,vs),s.kvader(43,50,-.7,vt+4.6,-1.7+.15,4.1-.1,13483173),n.box(46.6,vt+4.7,1.25,7.4,.2,6.3,yi).box(46.6,vt+4.83,1.25,7.3,.07,6.2,vs);let C=(w,A,S,b)=>n.box(w,vt+3.5,A,S+(b?0:.16),.86,b?S+.16:.05,13815231).box(w+(b?.02:0),vt+3.5,A-(b?0:.02),b?.05:S,.7,b?S:.05,3423554).box(w+(b?.04:0),vt+3.5,A-(b?0:.04),b?.05:.06,.7,b?.06:.05,13815231);C(44.8,-1.7+.13,1.7),C(47.9,-1.7+.13,1.7),C(50.02,0,1.7,1),C(50.02,2.6,1.7,1),n.box(41.6,vt+1.5,-1.7-.02,1.7,3,.07,6252395).box(41.6,vt+1.5,-1.7-.06,.03,2.9,.03,4015175);let R=33.4-.13;n.box(R,vt+1.72,2.05,.06,3.44,2.7,9344927);for(let w of[-1,1]){n.box(R-.04,vt+1.7,2.05+w*.65,.05,3.3,1.24,11844806);for(let A of[.05,1.1,2.15,3.33])n.box(R-.075,vt+A,2.05+w*.65,.03,.09,1.24,10660790)}n.box(R-.08,vt+1.75,1.5,.02,.36,.26,13914154).box(R-.09,vt+1.82,1.44,.02,.18,.12,15921124).box(R-.1,vt+1.12,1.95,.05,.05,.16,3882818);for(let w=0;w<4;w++){let A=35.4+w*2.15;n.box(A,vt+2.3,4.1+.01,1.05,2.3,.05,7170656).box(A,vt+2.2,4.1+.03,.95,2.1,.04,10462604).box(A,vt+3.05,4.1+.05,.55,.5,.04,14869212).box(A,vt+3.05,4.1+.07,.42,.37,.03,3752522).box(A,vt+1.1,4.1+.09,1.2,.06,.18,yi);for(let S=1;S<8;S++)n.box(A,vt+1.15+S*.26,4.1+.052,.95,.015,.01,8357231)}n.rod([33.4+.35,vt,4.1+.14],[33.4+.35,_-.5,4.1+.14],.055,12170140,8);for(let w of[35.6,38.4])f(w,-1.7,-1,1.1,1.2,vt+3.2);for(let w of[36.5,38,39.5])n.rod([w,_-.25,.4],[w,_+.7,.4],.07,7024418,6).box(w,_+.75,.4,.5,.06,.3,vs)}for(let[x,p,v]of[[13.2,-5.1,-1],[15.5,-19.4,1],[-44,-4.6,-1]]){let y=p+v*(p<-10?5.6:4.8);n.rod([x,-.4,p],[x,8.3,p],.15,3813933,10);for(let _=0;_<12;_++)n.rod([x,.36+_*.17,p],[x,.53+_*.17,p],.158,_%2?1776669:15778586,10);n.rod([x,6.95,p],[x,6.95,y],.03,5982784).rod([x,5.9,p],[x,6.9,y],.025,5982784).rod([x,6.95,p],[x,6.95,p+v*.5],.075,7024418,8)}for(let[x,p]of[[11.6,-4.9],[29,-4.9],[21,11.6]]){let v=p<0?1:-1;n.box(x,vt,p,.5,.14,.5,yi).rod([x,vt,p],[x,vt+5.2,p],.055,10134182,8).rod([x,vt,p],[x,vt+1,p],.085,10134182,8).box(x,vt+5.22,p+v*.25,.26,.09,.75,6121067),o.push([x,vt+5.16,p+v*.3,.2,.5])}tc(n,31.6,-4.6,.2,10.5),tc(n,34.5,-22.6,-.6,11.4),tc(n,40.5,-4.9,.2,9.4),tc(n,30.7,26.3,-1,40,1.15,.42,!0);for(let x of[-1.5,0,1.5])for(let p of[0,-1.6]){let v=[31.6+x,11.1+p,-4.6],y=[34.5+x,11.2+p,-22.6],_=v;for(let C=1;C<=6;C++){let R=C/6,w=[v[0]+(y[0]-v[0])*R,v[1]+(y[1]-v[1])*R-2.4*R*(1-R),v[2]+(y[2]-v[2])*R];n.rod(_,w,.012,2236962,3),_=w}p||n.rod(v,[38+x,vt+6.75,.4],.012,2236962,3)}Jf(n,54.6,-7.95,.74,-6.65),n.box(53.95,.3,-7.95,1.4,.86,2.9,10328204),Jf(n,56.4,-21.9,.72,-6.6),n.box(54.6,.27,-20.4,3.7,.88,5.8,10328204);for(let[x,p]of[[[56.4,.7,-17.6],[56.4,.7,-20.5]],[[52.9,.7,-17.55],[56.4,.7,-17.55]],[[52.9,.7,-23.25],[56.4,.7,-23.25]]]){for(let v of[.55,1.05])n.rod([x[0],x[1]+v,x[2]],[p[0],p[1]+v,p[2]],.028,5915704,5);for(let v of[0,.5,1])n.rod([x[0]+(p[0]-x[0])*v,.6,x[2]+(p[2]-x[2])*v],[x[0]+(p[0]-x[0])*v,1.78,x[2]+(p[2]-x[2])*v],.035,5915704,5)}let m=Math.PI/2,g=(x,p,v,y,_,C,R)=>e.add(Xf(x,p,x>2.4?1024:512,v,y,_,C,R));g(3.05,1.75,m,4.735,vt+1.28,3.02,Ee.vlaky),g(1.05,.8,m,4.742,vt+1.75,.68,Ee.p1),g(3.6,1.6,Math.PI,2,vt+1.5,-.385,Ee.rusen),g(3.1,1.2,Math.PI,-10,vt+.68,-1.79,Ee.liptov),g(2.3,1.1,Math.PI,-13.4,vt+1.3,-1.79,Ee.p3),g(3.4,1.15,Math.PI,-20.1,vt+.66,-3.44,Ee.gorila),g(3.4,1.2,Math.PI,-26.7,vt+.68,-1.84,Ee.r350),g(3,1.2,Math.PI,-33.5,vt+1,-1.84,Ee.p4),g(3,1.2,0,-5,vt+.68,4.64,Ee.trat),g(3.2,1.2,0,-13,vt+.68,4.64,Ee.rusen),g(2,1.1,0,-9,vt+.9,4.64,Ee.p2),g(3.6,1.6,m,-27.36,vt+1.15,7.1,Ee.vlachy),g(3.2,1.4,0,2.4,vt+1.05,4.64,Ee.p3);for(let[x,p]of[[4.42,Ee.p1],[-1.7,Ee.p5],[-7.8,Ee.p1],[-13.9,Ee.p5]])g(.48,.7,m,x+.265,vt+1.35,-4.1,p),g(.48,.7,Math.PI,x,vt+1.5,-4.365,p);return g(.48,.7,m,4.685,vt+1.4,-1.55,Ee.p5),g(1.9,1.35,-m,33.24,vt+.72,-.55,Yf),g(1.2,.8,-m,33.24,vt+1.95,-.75,Ee.p1),g(2.4,1.3,-m,33.19,vt+.95,2.05,Ee.p4),g(4.6,1.7,Math.PI,37.2,vt+1.35,-1.76,Ee.liptov),g(4.4,1.8,Math.PI,46.4,vt+1.4,-1.6,Ee.gorila),g(3.6,1.6,m,50.05,vt+1.3,1.6,Ee.rusen),g(1.4,.9,Math.PI,41.6,vt+1.5,-1.81,Ee.p1),g(2.8,1.5,0,-30.5,1.35,-18.91,Ee.trat),g(2.6,1.4,0,-27.6,1.35,-18.91,Ee.r350),g(3.4,1.5,Math.PI,-29,1.35,-18.99,Ee.gorila),{G:e,b:n,o:s,t:r,svetla:o}}var Kf={nazov:"Liptovsk\xE9 Vlachy",p:[194747001,490877774],os:[17.3,-3.5],podlazia:1,zem:.28,casti:[[-17.6,4.7,-4.4,4.6],[-22.6,-17.6,-3.4,4.6],[-37.2,-22.6,-1.8,4.6],[-40.2,-27.4,3.3,9.5],[33.3,50,-1.7,4.2]],obrys:[[4.7,-4.4],[4.7,4.6],[-27.4,4.6],[-27.4,9.5],[-40.2,9.5],[-40.2,3.3],[-37.2,3.3],[-37.2,-1.8],[-22.6,-1.8],[-22.6,-3.4],[-17.6,-3.4],[-17.6,-4.4]],plocha:[-42,53,-4.9,12.5],postav:Rv};var Kh={"Liptovsk\xE9 Vlachy":Kf};var qi=11052185,Yi=9670533,ec=4869195,Cv=15130832,nc=9147545,ic=14263584,_s=3359565,Pv=2047817;function Iv(){let i=new ie,t=new Bt,e=new Wi(1.6),n=new Wi(.62),s=[],r=(l,c,h,u,f,d,m)=>t.box((l+c)/2,(h+u)/2,(f+d)/2,c-l,u-h,d-f,m),o=(l,c=nc)=>{for(let h=1;h<l.length;h++){let[u,f,d]=l[h-1],[m,g,x]=l[h],p=Math.hypot(m-u,x-d),v=Math.max(1,Math.round(p/2));for(let y of[.55,1.05])t.rod([u,f+y,d],[m,g+y,x],.028,c,5);for(let y=0;y<=v;y++){let _=y/v;t.rod([u+(m-u)*_,f+(g-f)*_,d+(x-d)*_],[u+(m-u)*_,f+(g-f)*_+1.05,d+(x-d)*_],.028,c,5)}}};r(-17.3,11,-14,-.45,6,20.3,qi),r(-15.6,9,-20,-8.2,-10.3,6,qi),r(-17.6,11.3,-.45,-.2,5.8,20.5,Yi);for(let l of[-9.8,3.2])r(l-4,l+4,-19.6,-14.6,-10.36,-10.2,1382683),r(l-4.4,l+4.4,-14.6,-14.2,-10.9,-10.2,Yi);for(let l of[-15.2,-3.3,8.6])r(l-.9,l+.9,-20,-8.2,-13.6,-10.2,qi);r(-16.1,9.5,-8.4,-8,-13.8,-7.8,Yi),o([[-16,-8,-13.7],[9.4,-8,-13.7]]);for(let l of[-9.8,3.2])r(l-3.8,l+3.8,-8,-7.55,-13.2,-12.5,5991024),t.box(l,-7.1,-12.8,1.3,.9,.7,ic);e.kvader(-15.5,8.9,-8.2,2.6,-7.8,6.2,Cv),r(-15.8,9.2,2.6,3,-8.1,6.5,Yi),r(-15.6,9,3,3.1,-7.9,6.3,ec);for(let l=0;l<7;l++){let c=-13.8+l*3.5;r(c-.2-1.55,c-1.35,-8.2,2.6,-8.05,-7.75,qi),r(c-1.2,c+1.5,-5.6,1.4,-7.9,-7.78,_s);for(let h=1;h<5;h++)r(c-1.2,c+1.5,-5.6+h*1.4-.04,-5.6+h*1.4+.04,-7.94,-7.78,14277846);r(c+.11,c+.19,-5.6,1.4,-7.94,-7.78,14277846)}r(8.7,9,-8.2,2.6,-8.05,-7.75,qi);for(let l=0;l<6;l++)r(-13.8+l*3.9,-11.4+l*3.9,.7,1.9,6.18,6.28,_s);r(-15.62,-15.48,-8,-3.6,-3,1,6255744);for(let l of[-11,-3.3,4.4])t.rod([l,3,-1],[l,3.7,-1],.35,nc,10),t.box(l,3.8,-1,.95,.12,.95,nc);e.kvader(8.9,19,-14,-1.4,-12.1,4.4,14208954),r(8.7,19.3,-1.4,-1,-12.4,4.7,Yi),r(8.9,19.1,-1,-.9,-12.2,4.5,ec);for(let l of[-9.6,-6.6,-3.6]){for(let c=0;c<4;c++){let h=10.4+c*2.35;r(h-.75,h+.75,l,l+1.5,-12.2,-12.08,15329247),r(h-.65,h+.65,l+.1,l+1.4,-12.24,-12.08,_s)}for(let c=0;c<6;c++){let h=-10.4+c*2.6;r(18.98,19.1,l,l+1.5,h-.75,h+.75,15329247),r(18.98,19.14,l+.1,l+1.4,h-.65,h+.65,_s)}}r(-13.5,8.5,-6.3,-6.1,20.2,24.5,Pv);for(let l of[-8.6,3.4]){r(l-3.6,l+3.6,-12,-.45,20.28,20.42,1712162);for(let c=0;c<=24;c++)t.box(l-3.6+c*.3,-3.4,20.5,.05,6,.1,5923944)}for(let l of[9.5,17.5])r(-17,10.8,-.2,-.08,l-.06,l+.06,7036242);{for(let c of[9.5,17.5])for(let h of[-1.7,1.7])t.rod([-6+h,.1,c],[-6+h*.75,5.6,c],.16,ic,8),t.box(-6+h,.1,c,.9,.4,.3,ec);for(let c of[-1.28,1.28])r(-6+c-.2,-6+c+.2,5.5,6.1,8.8,20.9,ic);t.box(-6,6.5,14,2.4,.9,2,13225418),t.box(-6+2.1,4.6,10.6,1.5,1.8,1.6,ic).box(-6+2.1,4.8,10.6,1.54,.9,1.3,_s),t.rod([-6,6,14],[-6,2.6,14],.03,2236962,4)}o([[-17.5,-.2,6.6],[-17.5,-.2,20.4],[11.2,-.2,20.4],[11.2,-.2,6]]);let a=l=>{for(let c=1;c<l.length;c++){let[h,u,f]=l[c-1],[d,m,g]=l[c],x=Math.hypot(d-h,m-u),p=-(m-u)/x*.4,v=(d-h)/x*.4,y=[h-p,0,u-v],_=[d-p,0,m-v],C=[d+p,0,m+v],R=[h+p,0,u+v],w=(A,S)=>[A[0],S,A[2]];t.quad(w(_,-20),w(y,-20),w(y,f),w(_,g),qi),t.quad(w(R,-20),w(C,-20),w(C,g),w(R,f),qi),t.quad(w(y,f),w(R,f),w(C,g),w(_,g),Yi),t.quad(w(C,-20),w(_,-20),w(_,g),w(C,g),qi)}o(l.map(([c,h,u])=>[c,u,h]))};a([[-28,-51,-13.2],[-17,-40.9,-12.4],[-14.9,-10.3,-8.4]]),a([[11.2,-12.4,-9.5],[10.6,-41.5,-13.2]]),e.kvader(30,48.6,-15,-5.6,-35.6,-21,14472386),r(29.6,49,-5.6,-5.2,-36,-20.6,Yi),r(29.8,48.8,-5.2,-5.1,-35.8,-20.8,ec),e.kvader(21.2,30,-15,-8,-26.1,-19.7,13814197),r(20.9,30.2,-8,-7.7,-26.4,-19.4,Yi);for(let l=0;l<5;l++){let c=32+l*3.6;r(c-1,c+1,-8.4,-7,-35.72,-35.56,_s),r(c-1.2,c+1.2,-12,-9.2,-21.04,-20.9,l%2?8358800:7174784)}for(let l=0;l<4;l++)r(29.9,30.02,-8.4,-7,-34+l*3-.9,-34+l*3+.9,_s);for(let[l,c]of[[-16.6,12],[10.3,12],[-15,-13],[8.4,-13]]){let h=c>0?-.2:-8;t.rod([l,h,c],[l,h+5,c],.06,nc,8),t.box(l,h+5.05,c,.8,.1,.3,3817540),s.push([l,h+4.97,c,.6,.24])}return{G:i,b:t,o:e,t:n,svetla:s}}var jh=[194472700,490969400],sc=[.62,-.785],Lv=72950,Dv=111200,zv=(i,t)=>{let e=Math.hypot(...sc),n=sc[0]/e,s=sc[1]/e;return[Math.round(jh[0]+(i*n-t*s)/Lv*1e7),Math.round(jh[1]-(i*s+t*n)/Dv*1e7)]},jf={nazov:"Vodn\xE1 elektr\xE1re\u0148 Be\u0161e\u0148ov\xE1",druh:"vodn\xE1 elektr\xE1re\u0148",p:jh,os:sc,podlazia:1,dosah:90,casti:[[-17.4,11.1,-13.8,20.4],[8.9,19.1,-12.2,4.5],[30,48.6,-35.6,-21],[21.2,30,-26.1,-19.7]],obrys:[[-17.4,20.4],[-17.4,5.9],[-15.6,5.9],[-15.6,-13.8],[8.9,-13.8],[8.9,-12.2],[19.1,-12.2],[19.1,4.5],[11.1,4.5],[11.1,20.4]],okolie:()=>({travniky:[[[-150,-30],[-90,-70],[-13,-75],[30,-70],[75,-62],[130,-25],[130,21],[40,21],[-40,21],[-150,5],[-150,-30]],[[-150,30],[-40,31],[40,31],[130,38],[130,95],[-150,85],[-150,30]]].map(i=>i.map(t=>zv(...t)))}),postav:Iv};var Qf=[jf];var rc=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Uv=(i,t,e)=>{if(!i.ob)return Math.hypot(i.c[0]-t,i.c[1]-e)-i.r;let[n,s,r,o,a,l,c,h]=i.ob,u=t-n,f=e-s,d=u*r+f*o,m=f*r-u*o;return Math.hypot(Math.max(a-d,0,d-l),Math.max(c-m,0,m-h))},sn=200,kv=new O(0,1,0);function Qh(i,t,e){return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},i}function Nv(){let i=si(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=i()*t,a=i()*t,l=4+i()*6,c=5+(i()*3|0),h=i()*6.28,u=92+i()*88,f=i()*16,d=[];for(let m=0;m<c;m++){let g=h+m/c*6.28,x=l*(.7+i()*.45);d.push([Math.cos(g)*x,Math.sin(g)*x*.85])}for(let m of[0,-t,t])for(let g of[0,-t,t]){let x=o+m,p=a+g;if(x<-12||x>t+12||p<-12||p>t+12)continue;let v=(y,_,C)=>{n.beginPath(),d.forEach((R,w)=>w?n.lineTo(x+R[0]*C+y,p+R[1]*C+_):n.moveTo(x+R[0]*C+y,p+R[1]*C+_)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+f|0},${u+f*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let s=new we(e);return s.wrapS=s.wrapT=Mn,s.anisotropy=12,s.colorSpace=de,s}function oc(i,t={}){let e=t.w||1024,n=t.h||192,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(i).width>e*.9);r.fillText(i,e/2,n*.53);let a=new we(s);return a.colorSpace=de,a.anisotropy=8,new se({map:a,roughness:.5})}var fo=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new Ue({map:Nv()}),top:new se({color:12172480,metalness:.95,roughness:.28}),side:Qh(new se({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:Qh(new Ue({color:16777215}),2.5,.28),stat:Qh(new se({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new Se({vertexColors:!0,fog:!1}),wire:new Wr({color:2762790}),mast:new se({vertexColors:!0,roughness:.6,metalness:.35})},Xn(this.m.ballast,"lozko",.62,qn),Xn(this.m.sleeper,"podval",.5,qn),Xn(this.m.stat,"stanica",.92,qn),this.sleeperG=new Ae(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new Bt,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map,this.predl=new Set,this.plochy=[]}obj(t,e,n,s,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:s,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,s){let r=Math.floor(t/sn)+","+Math.floor(e/sn);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(s);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,s=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let f=o.s[u]-o.s[u-1],d=Math.ceil(f/25),m=[];for(let g=1;g<d;g++)m.push(g/d);for(let g of[...o.br,...o.tu])for(let x of g){let p=(x-o.s[u-1])/f;p>.001&&p<.999&&m.push(p)}m.sort((g,x)=>g-x);for(let g of m)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*g,o.z[u-1]+(o.z[u]-o.z[u-1])*g,o.s[u-1]+f*g])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,f)=>u.some(d=>f>=d[0]-.05&&f<=d[1]+.05);a.forEach((u,f)=>{let d=a[Math.max(0,f-1)],m=a[Math.min(a.length-1,f+1)],g=Math.hypot(m[0]-d[0],m[1]-d[1])||1;u.push((m[0]-d[0])/g,(m[1]-d[1])/g,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,f]of[[o.br,"decks"],[o.tu,"tubes"]])for(let d of u)for(let m=d[0],g=Math.max(1,Math.ceil((d[1]-d[0])/180)),x=0;x<g;x++){let p=m+(d[1]-m)*x/g,v=m+(d[1]-m)*(x+1)/g,y=n.at(o.i,(p+v)/2);s(y.x,y.z,f,{e:o.i,a:p,b:v,p0:x===0,p1:x===g-1,L:d[1]-d[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let f=(a[u][0]+a[u-1][0])/2,d=(a[u][1]+a[u-1][1])/2,m=Math.floor(f/sn)+","+Math.floor(d/sn);m!==h&&(h=m,c={e:o.i,pts:[a[u-1]]},s(f,d,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let f=n.at(o.i,u?o.len:0),d=u?1:-1;s(f.x,f.z,"stops",{y:n.y(o.i,u?o.len:0),x:f.x,z:f.z,fx:f.tx*d,fz:f.tz*d})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}s(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),s(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),f=n.at(o,u);s(f.x,f.z,"zn",{t:c,v:h,x:f.x,z:f.z,y:n.y(o,u),fx:f.tx*l,fz:f.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,f=n.zc(o,h),d=n.at(o,f);u>=0&&s(d.x,d.z,"zn",{t:"km",v:u,x:d.x,z:d.z,y:n.y(o,f),fx:d.tx,fz:d.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)Kh[n.stations[o.s].name]||this.wait.push(["b",o]);return this.predlohy(),this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let f=0;f<l.length;f+=2)h.push([...l[f],...l[f+1],n.yNear((l[f][0]+l[f+1][0])/2,(l[f][1]+l[f+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let f=1;f<h.length;f++){let d=h[f-1],m=h[f];f%6===2&&this.lamps.push([(d[0]+d[2])/2,(d[1]+d[3])/2,d[4]]),s((d[0]+m[2])/2,(d[1]+m[3])/2,"plats",{p:u,i:f})}}else{let h=l.reduce((f,d)=>[f[0]+d[0]/l.length,f[1]+d[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(f=>Math.hypot(f[0]-h[0],f[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),s(h[0],h[1],"blds",u)}return!1}),r}predlohy(){let t=this.net;for(let e of[...Object.values(Kh),...Qf]){if(this.predl.has(e))continue;let n=e.druh?-1:t.stations.findIndex(g=>g.name===e.nazov);if(!e.druh&&(n<0||!t.stations[n].on.length))continue;let s=t.X(e.p[0]),r=t.Z(e.p[1]),o=t.yNear(s,r,e.dosah||40);if(o===null)continue;this.predl.add(e);let a=Math.hypot(...e.os),l=e.os[0]/a,c=e.os[1]/a,h=(g,x)=>[s+g*l-x*c,r+g*c+x*l],u=e.obrys.map(g=>h(...g)),f=([g,x,p,v])=>h((g+x)/2,(p+v)/2),d=g=>[s,r,l,c,...g];for(let g of e.casti){let[x,p,v,y]=g;this.buildings.push({st:n,l:e.podlazia,pts:[[x,v],[p,v],[p,y],[x,y]].map(_=>h(..._)),c:f(g),r:Math.hypot(p-x,y-v)/2,y:o,ob:d(g)})}e.plocha&&this.plochy.push({c:f(e.plocha),r:Math.hypot(e.plocha[1]-e.plocha[0],e.plocha[3]-e.plocha[2])/2,y:o+e.zem,ob:d(e.plocha)});let m=f(e.casti[0]);this.put(m[0],m[1],"blds",{st:n,l:e.podlazia,pts:u,c:m,r:Math.max(...u.map(g=>Math.hypot(g[0]-m[0],g[1]-m[1]))),y:o,m:e,x:s,z:r,ux:l,uz:c})}}predloha(t,e,n,s,r){let o=Wf(),{G:a,b:l,o:c,t:h,svetla:u}=n.m.postav(n.m.nazov,oc);for(let[f,d]of[[l,this.m.stat],[c,o.omietka],[h,o.tehla]]){let m=new gt(f.build(),d);m.castShadow=m.receiveShadow=!0,a.add(m)}a.position.set(n.x-s,0,n.z-r),a.rotation.y=Math.atan2(-n.uz,n.ux),e.add(a);for(let[f,d,m,g,x]of u)t.box(n.x-s+f*n.ux-m*n.uz,d,n.z-r+f*n.uz+m*n.ux,g,.05,x,16772548,a.rotation.y)}podBudovou(t,e){let n=t.map(u=>u[0]),s=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...s),h=Math.max(...s);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let f=Math.floor(c/o);f<=Math.floor(h/o);f++)for(let[d,,m,g,x,p]of r.grid.get(u+","+f)||[]){let v=Math.ceil(Math.hypot(x-m,p-g)/3)||1;for(let y=0;y<=v;y++)if(rc(t,m+(x-m)*y/v,g+(p-g)*y/v)){let _=r.edges[d];if(_.tu.length){let C=1e9,R=0;for(let w=0;w<_.n;w++){let A=Math.hypot(_.x[w]-m,_.z[w]-g);A<C&&(C=A,R=_.s[w])}if(_.tu.some(w=>R>=w[0]-5&&R<=w[1]+5))continue}if(!e||_.main||!rc(t,_.x[0],_.z[0])&&!rc(t,_.x[_.n-1],_.z[_.n-1]))return!0}}return!1}blocked(t,e,n){let s=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!s.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(Uv(c,o,a)<l)return!0;for(let c of s)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],f=c.rows[h],d=(u[0]+u[2])/2,m=(u[1]+u[3])/2,g=(f[0]+f[2])/2,x=(f[1]+f[3])/2,p=g-d,v=x-m,y=p*p+v*v,_=Math.max(0,Math.min(1,((o-d)*p+(a-m)*v)/y));if(Math.hypot(d+p*_-o,m+v*_-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,s,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[f,d,m,g]of e){let x=Math.hypot(m-f,g-d),p=-(g-d)/x,v=(m-f)/x,y=o.length/3;u.pts.forEach((_,C)=>{let R=-_[4],w=_[3];for(let[A,S]of[[f,d],[m,g]])o.push(_[0]-n+R*A,S+_[5],_[1]-s+w*A),a.push(R*p,v,w*p),r&&l.push((_[0]-n+R*A)/2.5,(_[1]-s+w*A)/2.5);if(C){let A=y+C*2;c.push(A-2,A-1,A,A-1,A+1,A)}})}let h=new ge;return h.setAttribute("position",new Vt(o,3)),h.setAttribute("normal",new Vt(a,3)),r&&h.setAttribute("uv",new Vt(l,2)),h.setIndex(c),h}build(t){let e={},n=m=>{let g=this.vrstvy?m:"vse";return e[g]||(e[g]={b:new Bt,glow:new Bt,glowN:new Bt,T:new Ka,LA:[],v:m})},s=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*sn,l=o*sn,c=new ie;c.position.set(a,0,l);let h=(m,g,x,p=!0)=>{let v=new gt(m,g);return v.castShadow=x,v.receiveShadow=p,c.add(v),v},u=(m,g)=>{let x=n(m),p=c.children.length;if(this.T=x.T,this.LA=x.LA,g(x.b,x.glow,x.glowN),this.vrstvy)for(let v=p;v<c.children.length;v++)c.children[v].traverse(y=>y.layers.set(Nf[m]))};this.ED=this.vrstvy?c.userData.ed=[]:null,s.runs.length&&u("kolaje",()=>{h(this.sweep(s.runs,[[-3.1,Yn-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,Yn-.05]],a,l,!0),this.m.ballast,!1);let m=.7535,g=[],x=[];for(let S of[-m,m])g.push([S-.036,0,S+.036,0]),x.push([S-.036,-.045,S-.036,0],[S-.012,-.15,S-.012,-.045],[S-.072,-.17,S-.012,-.145],[S+.036,0,S+.036,-.045],[S+.012,-.045,S+.012,-.15],[S+.012,-.145,S+.072,-.17]);h(this.sweep(s.runs,g,a,l),this.m.top,!1),h(this.sweep(s.runs,x,a,l),this.m.side,!1);let p=[],v=new Oe,y=new St,_=new O(1,1,1),C=new O;for(let S of s.runs){let b=this.net.edges[S.e];for(let P=1;P<S.pts.length;P++){let q=S.pts[P-1],V=S.pts[P],X=V[2]-q[2],K=Math.atan2(V[0]-q[0],V[1]-q[1]);for(let E=Math.ceil(q[2]/.61)*.61;E<V[2];E+=.61){let L=(E-q[2])/X;p.push([q[0]+(V[0]-q[0])*L-a,q[5]+(V[5]-q[5])*L-.002*(S.e%6),q[1]+(V[1]-q[1])*L-l,K,b.main,Math.atan2(q[5]-V[5],X)])}}}let R=new bn(this.sleeperG,this.m.sleeper,p.length),w=new Ot(9276035),A=new We(0,0,0,"YXZ");p.forEach((S,b)=>{v.setFromEuler(A.set(S[5],S[3],0)),y.compose(C.set(S[0],S[1],S[2]),v,_),R.setMatrixAt(b,y),R.setColorAt(b,w)}),R.receiveShadow=!0,R.computeBoundingSphere(),c.add(R),c.userData.sleepers=R}),s.runs.length&&u("trakcia",()=>this.catenary(s.runs,c,a,l));let f=this.SL||[];this.SL=null,u("kolaje",m=>{for(let g of s.decks)this.deck(m,g,a,l);for(let g of s.tubes)this.tube(c,g,a,l);for(let g of s.cross)this.crossing(m,g,a,l)}),u("stanice",(m,g,x)=>{for(let p of s.plats)this.platform(m,x,c,p,a,l)});let d=(m,g,x)=>u(m,(p,v,y)=>{let _=[p,v,y].map(R=>R.p.length),C=c.children.length;x(p,v,y),[p,v,y].forEach((R,w)=>{for(let A=_[w]+1;A<R.p.length;A+=3)R.p[A]+=g});for(let R=C;R<c.children.length;R++)c.children[R].position.y+=g});for(let m of s.blds)this.obj(m.st<0?"stavba":"stanica",m.c[0],m.c[1],m.y+(m.nad?7.3:-1),m.r,m.l*3.5+2,{pts:m.pts,st:m.st,meno:m.m&&m.m.nazov})||d("stanice",m.y,(g,x,p)=>this.building(g,p,c,m,a,l));for(let m of s.sigs)this.obj("navestidlo",m.x-m.fz*2.36,m.z+m.fx*2.36,m.y,.7,m.dwarf?1:5.6,{kind:m.kind,ref:m.ref}),d("navestidla",m.y,(g,x)=>this.signal(g,x,m,a,l));for(let m of s.stops)this.obj("zarazadlo",m.x,m.z,m.y-.5,1.6,2);for(let[m,g]of[[s.decks,"most"],[s.tubes,"tunel"]])for(let x of m){let p=this.net.at(x.e,(x.a+x.b)/2);this.obj(g,p.x,p.z,this.net.y(x.e,(x.a+x.b)/2)-1.8,2.6,g==="most"?1.6:8,{dl:x.L})}for(let m of s.stops)d("kolaje",m.y,g=>this.buffer(g,m,a,l));u("trakcia",(m,g,x)=>{for(let[p,v,y,_,C,R,w]of f)m.rod([p,v+R-.35,y],[p+_*w,v+R,y+C*w],.035,7041654,5).box(p+_*w,v+R,y+C*w,.7,.1,.28,3817540,Math.atan2(-C,_)),x.box(p+_*w,v+R-.07,y+C*w,.55,.04,.2,16769710,Math.atan2(-C,_))}),u("navestidla",m=>{for(let g of s.zn)Vf(m,this.T,g,this,a,l)}),c.userData.lamps=[];for(let m of Object.values(e))u(m.v,()=>{if(m.LA.length&&c.add(Ef(m.LA.map(g=>[g[0],g[1],g[2],g[4]||[0,0,0,0].fill(g[3]-.14)]))),m.T.empty||h(m.T.build(),Hf(),!1),m.b.empty||h(m.b.build(),this.m.stat,!0),m.glow.empty||h(m.glow.build(),this.m.glow,!1,!1),!m.glowN.empty){let g=h(m.glowN.build(),this.m.glow,!1,!1);g.visible=this.night>.4,c.userData.lamps.push(g)}});return this.ED=null,c}lampaStoziar(t,e,n,s,r,o,a){let l=lo(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let x of this.net.stations){let p=Math.hypot(x.x-t,x.z-e);p<c&&(c=p,h=x.halt)}let u=this.crossings.some(x=>Math.hypot(x.x-t,x.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let f=7.4,d=1.5,m=t-o,g=e-a;(this.SL||(this.SL=[])).push([m,n,g,s,r,f,d]),this.LA.push([m+s*d,n+f-.12,g+r*d,n-.17])}catenary(t,e,n,s){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],f=Math.max(1,Math.round(u/l)),d=u/f,m=h.len/f,g=y=>a.zc(c.e,y*d),x=c.pts[0][2],p=c.pts[c.pts.length-1][2],v=y=>{let _=a.at(c.e,g(y)),C=y===0||y===f?0:y%2?.2:-.2;return{x:_.x,z:_.z,rx:-_.tz,rz:_.tx,zz:C,y:a.y(c.e,g(y))}};for(let y=0;y<f;y++){let _=g(y+.5);if(_<x||_>=p)continue;let C=v(y),R=v(y+1),w=(P,q)=>{let V=g(y+P),X=a.at(c.e,V),K=C.zz+(R.zz-C.zz)*P;return[X.x-X.tz*K-n,q+a.y(c.e,V),X.z+X.tx*K-s]},A=8,S=w(0,5.52),b=w(0,6.95);for(let P=1;P<=A;P++){let q=P/A,V=w(q,5.52),X=6.95-1*4*q*(1-q),K=w(q,m<25?6.95:X);o.push(...S,...V,...b,...K),P<A&&m>=25&&o.push(...V,...K),S=V,b=K}if(y>0||m>40)for(let P of c.e%2?[1,-1]:[-1,1]){let q=C.x+C.rx*3.15*P,V=C.z+C.rz*3.15*P;if(h.tu.some(K=>g(y)>K[0]-1&&g(y)<K[1]+1)||a.near(q,V,6)<2.45)continue;let X=this.blocked(q,V,4);if(!(X&&X(q,V,-.3))){if(this.obj("stoziar",q,V,C.y-.6,.7,8.2))break;r.push([q-n,V-s,Math.atan2(-C.rz*P,C.rx*P),C.y]),this.lampaStoziar(q,V,C.y,-C.rx*P,-C.rz*P,n,s);break}}}}if(o.length){let c=new ge;c.setAttribute("position",new Vt(o,3));let h=new va(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new bn(this.mastG,this.m.mast,r.length),h=new St,u=new Oe;r.forEach((f,d)=>{u.setFromAxisAngle(kv,f[2]),h.compose(new O(f[0],f[3],f[1]),u,new O(1,1,1)),c.setMatrixAt(d,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,s){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=p=>r.near(c.x-c.tz*p*4.4,c.z+c.tx*p*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],f=[[0,6.7],[2.5,6.7]],d=new Bt,m=[...h(-1)?f:u].reverse().map(([p,v])=>[-p,v]).concat((h(1)?f:u).slice(1));for(let p=0;p<=a;p++){let v=e.a+o*p/a,y=r.at(e.e,v);l.push({x:y.x-n,z:y.z-s,y:r.y(e.e,v),rx:-y.tz,rz:y.tx,tx:y.tx,tz:y.tz})}let g=(p,v,y,_=0)=>[p.x+p.rx*v+p.tx*_,p.y+y,p.z+p.rz*v+p.tz*_];for(let p=1;p<=a;p++){let v=l[p-1],y=l[p];for(let _=1;_<m.length;_++)d.quad(g(v,...m[_-1]),g(v,...m[_]),g(y,...m[_]),g(y,...m[_-1]),p%2?2828583:3157547);d.quad(g(v,-3.3,-.62),g(y,-3.3,-.62),g(y,3.3,-.62),g(v,3.3,-.62),2499359)}for(let[p,v,y]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let _=1;_<m.length;_++){let C=b=>{let P=b[1]>5?1.9:1.2;return[b[0]*(1+1.3/Math.max(3.3,Math.abs(b[0])+.01)*(Math.abs(b[0])>1?1:.4)),b[1]>0?b[1]+(b[1]>4?P:0):b[1]-1]},R=m[_-1],w=m[_],A=C(R),S=C(w);d.quad(g(p,...R,y),g(p,...w,y),g(p,...S,y),g(p,...A,y),10130308),d.quad(g(p,...A,y),g(p,...S,y),g(p,...S,-y*3),g(p,...A,-y*3),9077880),d.quad(g(p,...R,y),g(p,...w,y),g(p,...w,0),g(p,...R,0),6972762)}let x=new gt(d.build(),this.m.tube||(this.m.tube=new Ue({vertexColors:!0,side:Ie})));x.castShadow=!0,t.add(x)}deck(t,e,n,s){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let m=0;m<=o;m++){let g=e.a+r*m/o,x=a.at(e.e,g);c.push({x:x.x-n,z:x.z-s,y:a.y(e.e,g),rx:-x.tz,rz:x.tx})}let h=(m,g,x)=>[m.x+m.rx*g,m.y+x,m.z+m.rz*g],u=9407362,f=5925468,d=r>14?-1.75:-1.25;for(let m=1;m<=o;m++){let g=c[m-1],x=c[m];t.quad(h(g,-l,-.5),h(g,l,-.5),h(x,l,-.5),h(x,-l,-.5),u),t.quad(h(g,l,d),h(g,-l,d),h(x,-l,d),h(x,l,d),u),t.quad(h(g,-l,d),h(g,-l,-.1),h(x,-l,-.1),h(x,-l,d),u),t.quad(h(g,l,-.1),h(g,l,d),h(x,l,d),h(x,l,-.1),u);for(let p of[-l,l])if(!(a.near(g.x+n+g.rx*p*1.7,g.z+s+g.rz*p*1.7,4,e.e)<2.6)){t.rod(h(g,p,-.1),h(g,p,1),.03,f,5);for(let y of[.5,1])t.rod(h(g,p,y),h(x,p,y),.024,f,5)}}for(let[m,g]of[[c[0],e.p0],[c[o],e.p1]])g&&t.box(m.x,m.y-3.4,m.z,5.4,5.6,1.2,10130826,Math.atan2(-m.rz,m.rx));if(r>34){let m=Math.round(r/24);for(let g=1;g<m;g++){let x=c[Math.round(o*g/m)];t.box(x.x,x.y-11,x.z,3.6,19,1.5,10130826,Math.atan2(-x.rz,x.rx))}}}crossing(t,e,n,s){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-s,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,f=e.track?8023382:5921371,d=(v,y,_)=>[a+c[0]*v+h[0]*y,o+_,l+c[1]*v+h[1]*y],m=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),g=1.9/m,x=7.5/m,p=[[-x,-.62],[-g,-.012],[g,-.012],[x,-.62]];for(let v=1;v<4;v++){let[y,_]=p[v-1],[C,R]=p[v];t.quad(d(y,u,_),d(C,u,R),d(C,-u,R),d(y,-u,_),f);for(let w of[-1,1]){let A=[d(y,u*w,_),d(C,u*w,R),d(C,u*w,R-.6),d(y,u*w,_-.6)];w>0&&A.reverse(),t.quad(...A,7235934)}}if(!e.track){for(let v of[-1,1]){let[y,,_]=d(-v*(5.2/m),(u+.9)*v,0),C=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(y+n,_+s,4)<2.6)){t.rod([y,o-.7,_],[y,o+2.4,_],.05,14211282);for(let R of[.6,-.6])t.geo(new Ae(1.15,.14,.03),15921386,new St().makeRotationFromEuler(new We(0,C,R,"YXZ")).setPosition(y,o+2.35,_));e.sk=m}}e.sk=m}}platform(t,e,n,{p:s,i:r},o,a){let l=X=>[X[2],X[3],X[0],X[1],X[4]],c=l(s.rows[r-1]),h=l(s.rows[r]),u=.38+c[4],f=.38+h[4],d=[c[0]-o,c[1]-a],m=[c[2]-o,c[3]-a],g=[h[0]-o,h[1]-a],x=[h[2]-o,h[3]-a],p=(X,K,E)=>[X[0]+(K[0]-X[0])*E,X[1]+(K[1]-X[1])*E],v=(X,K)=>[X[0],K,X[1]],y=Math.hypot(m[0]-d[0],m[1]-d[1]),_=[[0,.16,12104874],[.16,.3,15329247],[.3,y-.3,7828590],[y-.3,y-.16,15329247],[y-.16,y,12104874]];for(let[X,K,E]of _)K>X&&t.quad(v(p(d,m,X/y),u),v(p(g,x,X/y),f),v(p(g,x,K/y),f),v(p(d,m,K/y),u),E);let C=Yn-.1+Math.min(c[4],h[4]),R=10262413;t.quad(v(d,C),v(g,C),v(g,f),v(d,u),R),t.quad(v(m,u),v(x,f),v(x,C),v(m,C),R),r===1&&t.quad(v(d,u),v(m,u),v(m,C),v(d,C),R),r===s.rows.length-1&&t.quad(v(x,f),v(g,f),v(g,C),v(x,C),R);let w=(d[0]+m[0])/2,A=(d[1]+m[1])/2,S=(m[0]-d[0])/y,b=(m[1]-d[1])/y,P=Math.atan2(-b,S),q=s.rows.length,V=(X,K,E,L)=>!this.obj(X,w+o,A+a,u-.1,K,E,{st:s.st,...L});if(Gf(t,this.T,s,r,{je:V,net:this.net,mx:w,mz:A,Y:u,W:y,a:[S,b],L:Math.hypot(g[0]-d[0],g[1]-d[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&V("lampast",.5,5)){let X=[w,A],K=(L,z,G)=>[X[0]+S*L-b*z,G,X[1]+b*L+S*z],E=y/2-.05;this.LA.push([w,5.1+c[4],A,0,[K(-E,-10,u+.03),K(E,-10,u+.03),K(E,10,u+.03),K(-E,10,u+.03)]],[w,5.1+c[4],A,c[4]-.17]),t.rod([w,u,A],[w,5.2+c[4],A],.055,5002072).box(w,5.22+c[4],A,Math.min(1.9,y),.07,.12,5002072,P);for(let L of[-1,1])e.box(w+S*L*.7,5.17+c[4],A+b*L*.7,.42,.04,.2,16773320,P)}if(r%6===4&&y>1.6&&V("lavicka",.95,.8)){t.box(w,u+.45,A,.42,.05,1.7,9067052,P);for(let X of[-.65,.65])t.box(w-b*X,u+.22,A+S*X,.36,.44,.06,3817283,P)}if((r===Math.max(1,Math.floor(q*.2))||r===Math.floor(q*.75))&&V("tabula",1.6,3)){let X=this.net.stations[s.st].name,K=(this.signM||(this.signM={}))[X]||(this.signM[X]=oc(X)),E=3.1,L=-b,z=S;for(let G of[-1.3,1.3])t.rod([w+L*G,u,A+z*G],[w+L*G,2.95+c[4],A+z*G],.04,5002072);for(let G of[0,Math.PI]){let J=new gt(this.signG||(this.signG=new be(3.1,.58)),K);J.position.set(w+(G?-S:S)*.045,2.6+c[4],A+(G?-b:b)*.045),J.rotation.y=Math.atan2(S,b)+G,n.add(J)}t.box(w,2.6+c[4],A,.07,.62,E+.06,864108,P)}}nadTratou(t,e,n,s,r,o){let a=s.pts.map(A=>[A[0]-r,A[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((A,S)=>{let b=a[(S+1)%a.length];l+=A[0]*b[1]-b[0]*A[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l-1),h=7.35,u=h+1+c*3.6,f=13617336,d=5593434,m=9408394,g=a.map(A=>new Lt(A[0],A[1])),x=0,p=null;for(let[A,S,b]of Ui.triangulateShape(g,[])){let P=(X,K)=>[a[X][0],K,a[X][1]],q=(a[S][0]-a[A][0])*(a[b][1]-a[A][1])-(a[b][0]-a[A][0])*(a[S][1]-a[A][1]),V=q>0?[A,S,b]:[A,b,S];t.tri(P(V[0],h),P(V[1],h),P(V[2],h),m),t.tri(P(V[0],u),P(V[2],u),P(V[1],u),8224898)}a.forEach((A,S)=>{let b=a[(S+1)%a.length],P=Math.hypot(b[0]-A[0],b[1]-A[1]);if(P<.2)return;let q=(b[0]-A[0])/P,V=(b[1]-A[1])/P,X=V,K=-q,E=Math.atan2(-V,q),L=(z,G,J)=>[A[0]+q*z+X*J,G,A[1]+V*z+K*J];t.quad(L(P,h,0),L(0,h,0),L(0,u+.6,0),L(P,u+.6,0),f),t.box(...L(P/2,h+.35,.1),P+.2,.9,.24,d,E).box(...L(P/2,u+.5,0),P+.3,.3,.4,14999764,E);for(let z=0;z<c;z++){let G=h+2.7+z*3.6,J=Math.max(1,Math.floor(P/2.4));if(P<1.6)break;t.box(...L(P/2,G,.02),P-.5,2.2,.1,15328988,E);for(let $=0;$<J;$++){let rt=($+.5)*P/J;t.box(...L(rt,G,.06),P/J-.24,2,.06,2503742,E),lo($*5+z,S*11)%5<3&&e.box(...L(rt,G,.08),P/J-.28,1.95,.04,16769188,E)}}P>x&&(x=P,p=[L,P,E,q,V])});let[,,,v,y]=p,_=[0,0];for(let A of a)_[0]+=A[0]/a.length,_[1]+=A[1]/a.length;let C=(A,S)=>this.net.near(A+r,S+o,8);for(let A=-14;A<=14;A++)for(let S=-14;S<=14;S++){let b=null;for(let P of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let q=_[0]+v*A*9-y*(S*7+P),V=_[1]+y*A*9+v*(S*7+P);if(!rc(a,q,V))continue;let X=C(q,V);X>2.35&&(!b||X>b[2])&&(b=[q,V,X])}b&&(t.box(b[0],h/2-.4,b[1],.55,h+.8,.55,10724252,Math.atan2(-y,v)),e.box(b[0]+v*4.5,h-.06,b[1]+y*4.5,1.3,.08,.22,16773327,Math.atan2(-y,v)))}let R=this.net.stations[s.st].name,w=oc(R,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[A,S]of a.entries()){let b=a[(A+1)%a.length],P=Math.hypot(b[0]-S[0],b[1]-S[1]);if(P<14)continue;let q=(b[1]-S[1])/P,V=-(b[0]-S[0])/P,X=Math.min(12,P*.6),K=new gt(new be(X,X*.1),w);K.position.set((S[0]+b[0])/2+q*.26,h+.4,(S[1]+b[1])/2+V*.26),K.scale.y=.75,K.rotation.y=Math.atan2(q,V),n.add(K)}}building(t,e,n,s,r,o){if(s.m)return this.predloha(e,n,s,r,o);if(s.nad)return this.nadTratou(t,e,n,s,r,o);let a=s.pts.map($=>[$[0]-r,$[1]-o]),l=0;a.forEach(($,rt)=>{let tt=a[(rt+1)%a.length];l+=$[0]*tt[1]-tt[0]*$[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l),h=c*3.5+.5,u=Yn-.1,f=14204806,d=9275002,m=0,g=1,x=0;a.forEach(($,rt)=>{let tt=a[(rt+1)%a.length],k=Math.hypot(tt[0]-$[0],tt[1]-$[1]),j=(tt[0]-$[0])/k,mt=(tt[1]-$[1])/k,Mt=mt,Dt=-j,Gt=Math.atan2(-mt,j);k>m&&(m=k,g=j,x=mt);let zt=($t,oe,Z)=>[$[0]+j*$t+Mt*Z,oe,$[1]+mt*$t+Dt*Z];t.quad(zt(k,.5,0),zt(0,.5,0),zt(0,h,0),zt(k,h,0),f),t.quad(zt(k,u,.08),zt(0,u,.08),zt(0,.5,.08),zt(k,.5,.08),d),t.quad(zt(k,.5,.08),zt(0,.5,.08),zt(0,.5,0),zt(k,.5,0),d),t.box(...zt(k/2,h-.12,.08),k+.16,.24,.16,15722191,Gt);let re=Math.floor(k/2.9);for(let $t=0;$t<c;$t++)for(let oe=0;oe<re;oe++){let Z=(oe+.5)*k/re,te=2+$t*3.5,Wt=$t===0&&re>2&&oe===re>>1,Yt=Wt?2.5:1.65,Pt=Wt?1.15:te;t.box(...zt(Z,Pt,.03),1.32,Yt+.22,.1,Wt?5913122:15854816,Gt);let pe=!Wt&&lo(oe*7+$t,rt*13)%3===0;t.box(...zt(Z,Pt+(Wt?.35:0),.07),Wt?.8:1.08,Wt?Yt*.55:Yt,.06,2042419,Gt),Wt||t.box(...zt(Z,Pt,.1),.06,Yt,.05,15854816,Gt),pe&&e.box(...zt(Z,Pt,.085),1.06,Yt-.03,.04,16766346,Gt)}});let p=1e9,v=-1e9,y=1e9,_=-1e9;for(let $ of a){let rt=$[0]*g+$[1]*x,tt=-$[0]*x+$[1]*g;p=Math.min(p,rt),v=Math.max(v,rt),y=Math.min(y,tt),_=Math.max(_,tt)}let C=.6;p-=C,v+=C,y-=C,_+=C;let R=(_-y)/2,w=R*.62,A=Math.min((v-p)/2-.1,R),S=($,rt,tt)=>[$*g-rt*x,tt,$*x+rt*g],b=(y+_)/2,P=h-.02,q=8141608,V=S(p+A,b,P+w),X=S(v-A,b,P+w),K=S(p,y,P),E=S(v,y,P),L=S(v,_,P),z=S(p,_,P);if(R>11){for(let[$,rt,tt]of Ui.triangulateShape(a.map(k=>new Lt(k[0],k[1])),[])){let k=(a[rt][0]-a[$][0])*(a[tt][1]-a[$][1])-(a[tt][0]-a[$][0])*(a[rt][1]-a[$][1]),j=mt=>[a[mt][0],h,a[mt][1]];t.tri(j($),k>0?j(tt):j(rt),k>0?j(rt):j(tt),8224898)}a.forEach(($,rt)=>{let tt=a[(rt+1)%a.length],k=Math.hypot(tt[0]-$[0],tt[1]-$[1]);k>.2&&t.box(($[0]+tt[0])/2,h+.3,($[1]+tt[1])/2,k+.3,.7,.35,14998726,Math.atan2($[1]-tt[1],tt[0]-$[0]))})}else t.quad(E,K,V,X,q),t.quad(z,L,X,V,q),t.tri(K,z,V,q),t.tri(L,E,X,q),t.quad(K,E,L,z,12168076);R<=11&&t.box(...S((p+v)/2+1.5,b+.8,P+w),.7,1.7,.7,9062968,Math.atan2(-x,g));let G=this.net.stations[s.st].name,J=oc(G,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[$,rt]of[[y+C,0],[_-C,Math.PI]]){let tt=new gt(new be(Math.min(6,m*.6),Math.min(6,m*.6)*.1875),J),k=S((p+v)/2,$+(rt?.2:-.2),c>1?3.75:h-.65);tt.position.set(...k),tt.rotation.y=Math.atan2(-x,g)+(rt?0:Math.PI),n.add(tt)}}signal(t,e,n,s,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-s+o*2.36,h=n.z-r+a*2.36,u=2764080,f=(g,x,p=0)=>[c-n.fx*x+o*p,g,h-n.fz*x+a*p];if(n.dwarf||n.kind==="s"){let g=n.dwarf?.1:3.2;t.box(c,g/2-.4,h,.14,g+.6,.14,10133668,l).box(c,g+.25,h,.3,.55,.2,1382170,l),e.box(...f(g+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,Yn,h],[c,4.3,h],.075,15263972,8).box(c,Yn+.15,h,.5,.5,.5,10131344);for(let g=0;g<3;g++)t.rod([c,.6+g*1.2,h],[c,1.2+g*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let d=n.kind==="d"?2:4,m=.28*d+.2;t.box(c,4.3+m/2,h,.42,m,.22,1382170,l);for(let g=0;g<d;g++){let x=4.3+m-.24-g*.28;t.box(...f(x+.09,.19),.2,.02,.16,1382170,l),g===1?e.box(...f(x,.12),.15,.15,.02,4063098,l):t.box(...f(x,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,s){let r=e.x-n,o=e.z-s,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/sn),s=Math.floor(t.x/sn),r=Math.floor(t.z/sn),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=s+l+","+(r+c),u=Math.hypot((s+l+.5)*sn-t.x,(r+c+.5)*sn-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/sn)+","+Math.floor(l[1]/sn);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+sn/2-t.x,c.position.z+sn/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var t0={motorway:[31,2.6,2.6],trunk:[25,2.2,2],primary:[21,1.8,1.7],secondary:[19,1.7,1.2],tertiary:[15,1.6,.9],minor:[10.5,1.4,.32],service:[6,1,.1]},po=1e3,Fv=[0,900,1800],ac=class{constructor(t,e,n,s,r){Object.assign(this,{scene:t,net:e,world:n,land:s,snd:r}),this.fl=new hr(t,230),this.max=90,this.reset();let o=new Bt;for(let l=0;l<8;l++)o.box(-.3-l*.55-.27,0,0,.55,.11,.05,l%2?16052972:12854813);o.box(.35,0,0,.6,.22,.12,3027509),this.armG=o.build();let a=new Bt;a.box(0,.45,0,.36,1.5,.36,12172477).box(0,1.24,0,.44,.08,.44,5593435),this.postG=a.build(),this.lampG=new Ea(.11,16),this.red=new Se({color:16720914,fog:!1}),this.off=new Se({color:2755850})}reset(){this.cars=[],this.lines=[],this.keys="";for(let t of this.groups||[])this.scene.remove(t.G);this.groups=[],this.gn=-1,this.t=0,this.fl&&this.fl.clear()}roads(t){this.C=this.spots(t);let e=this.land.t,n=[...e.v.values()].filter(l=>l.z===14&&l.ok===1),s=n.map(l=>l.x+"/"+l.y).sort().join()+"|"+this.world.crossings.length;if(s===this.keys&&Math.hypot(t.x-this.lx,t.z-this.lz)<250)return;this.keys=s,this.lx=t.x,this.lz=t.z;let r=new Map(this.lines.map(l=>[l.g,l])),o=[];for(let l of n)for(let c of l.data.transportation||[])if(!(c.t!==2||!t0[c.c]||c.pe||c.za||c.b==="tunnel"||!this.C.some(h=>!(c.x1<h[0]-po||c.x0>h[0]+po||c.z1<h[1]-po||c.z0>h[1]+po))))for(let h of c.r){let u=r.get(h);if(!u){let f=h.length/2,d=[0];for(let m=1;m<f;m++)d.push(d[m-1]+Math.hypot(h[2*m]-h[2*m-2],h[2*m+1]-h[2*m-1]));if(d[f-1]<12)continue;u={g:h,n:f,s:d,len:d[f-1],c:c.c,k:t0[c.c],f:c,id:o.length}}u.x=[],o.push(u)}this.lines=o;for(let l of this.cars)o.includes(l.l)||(l.dead=!0);for(let l of this.groups)for(let c of o){let h=9,u=0;for(let f=1;f<c.n;f++){let d=c.g[2*f-2],m=c.g[2*f-1],g=c.g[2*f]-d,x=c.g[2*f+1]-m,p=Math.max(0,Math.min(1,((l.x-d)*g+(l.z-m)*x)/(g*g+x*x||1e-9))),v=Math.hypot(d+g*p-l.x,m+x*p-l.z);v<h&&(h=v,u=c.s[f-1]+(c.s[f]-c.s[f-1])*p)}h<7&&c.x.push({G:l,s:u})}this.W=[];let a=0;for(let l of o){let c=1e9;for(let h of this.way||[]){if(h[2]>2700)break;for(let u=0;u<l.n;u+=Math.max(1,l.n>>3))c=Math.min(c,Math.hypot(l.g[2*u]-h[0],l.g[2*u+1]-h[1]))}a+=l.len*l.k[2]*(c<350?2.6:1),this.W.push(a)}this.want=Math.min(this.max,Math.round(a/260))}spots(t){let e=[[t.x,t.z]];for(let n of Fv)if(n){let s=(this.way||[]).find(r=>r[2]===n);s&&e.push(s)}return e}inside(t,e,n=1){return this.C.some(s=>Math.hypot(t-s[0],e-s[1])<po*n)}pt(t,e,n={}){let s=1;for(;s<t.n-1&&t.s[s]<e;)s++;let r=t.s[s]-t.s[s-1]||1e-9,o=(e-t.s[s-1])/r,a=t.g[2*s-2],l=t.g[2*s-1];return n.tx=(t.g[2*s]-a)/r,n.tz=(t.g[2*s+1]-l)/r,n.x=a+n.tx*r*o,n.z=l+n.tz*r*o,n}spawn(t,e,n,s,r){e.f.o&&(s=e.f.o);let o=Math.random(),a=e.k[0]>14?o<.42?0:o<.78?1:o<.88?2:o<.97?3:4:o<.5?0:o<.9?1:2,l={l:e,s:n,d:s,k:a,v:r??e.k[0]*.8,f:.85+Math.random()*.3,c:a===3?Wa[Math.random()*6|0]:a===4?[15330028,2056090,12728860][Math.random()*3|0]:Wa[Math.random()*Wa.length|0],a:null,lp:e.f.o&&t0[e.c][1]>2&&Math.random()<.3?-1:1};return this.cars.push(l),l}fill(t,e){for(let n=0;n<24&&this.cars.length<this.want;n++){let s=Math.random()*this.W[this.W.length-1],r=this.lines[this.W.findIndex(h=>h>=s)];if(!r)return;let o=Math.random()*r.len,a=r.f.o||(Math.random()<.5?1:-1),l=this.pt(r,o),c=Math.hypot(l.x-t.x,l.z-t.z);!this.inside(l.x,l.z)||!e&&c<750||this.cars.some(h=>h.l===r&&h.d===a&&Math.abs(h.s-o)<16)||r.x.some(h=>Math.abs(h.s-o)<18)||this.spawn(t,r,o,a)}}crossings(){if(this.gn===this.world.crossings.length)return;this.gn=this.world.crossings.length;for(let n of this.groups)this.scene.remove(n.G);this.groups=[];let t=this.world.crossings.filter(n=>!n.track),e=new Set;for(let n of t){if(e.has(n))continue;let s=[n];e.add(n);for(let h=0;h<s.length;h++)for(let u of t)!e.has(u)&&Math.hypot(u.x-s[h].x,u.z-s[h].z)<14&&(e.add(u),s.push(u));let r=n.u,o=s.reduce((h,u)=>h+u.x,0)/s.length,a=s.reduce((h,u)=>h+u.z,0)/s.length,l=s.reduce((h,u)=>h+u.y,0)/s.length,c=s.map(h=>(h.x-o)*r[0]+(h.z-a)*r[1]);this.groups.push({m:s,u:r,x:o,z:a,y:l,a:Math.min(...c),b:Math.max(...c),w:n.w,bar:s.some(h=>h.bar),k:0,closed:!1,sk:Math.max(.45,Math.min(...s.map(h=>{let u=this.net.at(h.e,h.s);return Math.abs(-u.tx*r[1]+u.tz*r[0])})))})}this.keys=""}gear(t){let e=t.G=new ie;e.position.set(t.x,t.y,t.z),t.arms=[],t.lamps=[];let n=[-t.u[1],t.u[0]],s=this.world.m.stat;for(let r of[-1,1]){let o=(r<0?t.a:t.b)+r*5.4/t.sk,a=t.w/2+.75,l=t.u[0]*o+n[0]*a*-r,c=t.u[1]*o+n[1]*a*-r,h=Math.atan2(t.u[0]*r,t.u[1]*r);if(this.net.near(t.x+l,t.z+c,4)<2.4)continue;if(t.bar){let f=new gt(this.postG,s);f.position.set(l,-.35,c),f.rotation.y=h,f.castShadow=!0;let d=new gt(this.armG,s),m=new ie;m.position.set(l+t.u[0]*r*.24,.78,c+t.u[1]*r*.24),m.rotation.y=h+Math.PI,d.castShadow=!0,m.add(d),m.scale.setScalar(1),d.scale.x=Math.min(1.35,(t.w/2+.5)/4.4+.25),t.arms.push([d,1]),e.add(f,m)}for(let f of[-.16,.16]){let d=new gt(this.lampG,this.off);d.position.set(l+t.u[0]*r*.26+n[0]*f+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.26+n[1]*f+(t.bar?n[1]*-r*.7:0)),d.rotation.y=h,t.lamps.push(d),e.add(d)}let u=new Bt;u.rod([l+(t.bar?n[0]*-r*.7:0),-.7,c+(t.bar?n[1]*-r*.7:0)],[l+(t.bar?n[0]*-r*.7:0),2.4,c+(t.bar?n[1]*-r*.7:0)],.05,14211282).box(l+t.u[0]*r*.2+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.2+(t.bar?n[1]*-r*.7:0),.68,.4,.08,1513755,h),e.add(new gt(u.build(),s))}this.scene.add(e)}guard(t,e,n){let s=new Map;for(let c of t.path){if(c.d0>1600)break;s.set(c.e,c)}let r=new Set([t.front.e,t.rear.e]),o=Math.abs(t.v),a=!1,l=t.ext&&t.ext.length?t.veh.concat(...t.ext.map(c=>c.veh)):t.veh;for(let c of this.groups){let h=Math.hypot(c.x-e.x,c.z-e.z);if(h>2200){c.G&&(this.scene.remove(c.G),c.G=null),c.closed=!1,c.k=0;continue}c.G||this.gear(c);let u=1e9,f=!1;for(let v of c.m){let y=s.get(v.e);if(y){let _=y.d0+(v.s-y.from)*y.sign;_>-2&&(u=Math.min(u,_))}}for(let v of t.ext||[])for(let y of c.m){let _=v.path.get(y.e);if(_&&v.v>.6){let C=_.d0+(y.s-_.from)*_.sign;C>-2&&C<Math.max(120,v.v*34)&&(f=!0)}}let m=l.some(v=>Math.hypot(v[0]-c.x,v[1]-c.z)<v[2]+(c.b-c.a))||f||u<1e8&&(o>.6?u<Math.max(120,o*34):u<(c.closed?260:45));m&&!c.closed?(c.closed=!0,(c.bar||o>.6)&&this.queue(c,e)):!m&&c.closed&&(c.closed=!1),c.k+=Math.max(-n/5,Math.min(n/7,(c.closed?1:0)-c.k));let g=c.k*c.k*(3-2*c.k);for(let[v]of c.arms)v.rotation.z=-(1-g)*1.45;let x=c.closed||c.k>.05,p=Math.floor(this.t*1.9)%2;c.lamps.forEach((v,y)=>{v.material=x&&y%2===p?this.red:this.off}),x&&h<60&&(a=Math.max(a||0,(1-h/60)**1.5))}a&&(this.bt=(this.bt||0)+n)>.52&&(this.bt=0,this.snd.bell(a*.5))}queue(t,e){if(!(Math.hypot(t.x-e.x,t.z-e.z)<200)){for(let n of this.lines)for(let s of n.x)if(s.G===t)for(let r of n.f.o?[n.f.o]:[1,-1]){let o=n.k[2]>.5?1+(Math.random()*4|0):Math.random()<.5?1:0;for(let a=0;a<o&&this.cars.length<220;a++){let l=(r>0?-t.a:t.b)+7.4/t.sk+2.2+a*7.4,c=s.s-r*(Math.abs(l)+0);c>2&&c<n.len-2&&!this.cars.some(h=>h.l===n&&h.d===r&&Math.abs(h.s-c)<6.6)&&this.spawn(e,n,c,r,0)}}}}hop(t){let e=t.l,n=this.pt(e,t.d>0?e.len:0),s=n.tx*t.d,r=n.tz*t.d,o=null;for(let a of this.lines){if(a===e&&e.len<60)continue;let l=a.f;if(!(n.x<l.x0-6||n.x>l.x1+6||n.z<l.z0-6||n.z>l.z1+6))for(let c=1;c<a.n;c++){let h=a.g[2*c-2],u=a.g[2*c-1],f=a.g[2*c]-h,d=a.g[2*c+1]-u,m=Math.hypot(f,d)||1e-9,g=Math.max(0,Math.min(1,((n.x-h)*f+(n.z-u)*d)/(m*m))),x=Math.hypot(h+f*g-n.x,u+d*g-n.z);if(x>5)continue;let p=a.s[c-1]+m*g;for(let v of[1,-1]){if(a.f.o&&a.f.o!==v||a===e&&Math.abs(p-(t.d>0?e.len:0))<8||(v>0?p>a.len-6:p<6))continue;let y=(f/m*s+d/m*r)*v;if(y<-.5)continue;let _=y+Math.random()*.9+a.k[2]*.15-x*.1;(!o||_>o.sc)&&(o={sc:_,q:a,s:p,d:v})}}}return o?(t.l=o.q,t.s=o.s,t.d=o.d,t.turn=1,!0):!1}ground(t,e){let n=t.l.f,s;if(n.b==="bridge"&&(s=this.land.mosty.vyska(n,e.x,e.z)),s=s??this.land.y(e.x,e.z,null),s===null)return null;for(let r of t.l.x){let o=t.s-r.s;if(Math.abs(o)>26)continue;let a=-1e9;for(let l of r.G.m){let c=Math.abs((e.x-l.x)*r.G.u[0]+(e.z-l.z)*r.G.u[1]),h=l.sk||1,u=1.9/h,f=7.5/h;c<f&&(a=Math.max(a,l.y-(c<u?.012:.012+(c-u)/(f-u)*.6)))}a>s&&(s=a)}return s+.02}update(t,e,n,s){if(this.t+=n,this.crossings(),this.roads(t),this.guard(e,t,n),!this.lines.length){this.fl.clear();return}this.fill(t,!this.cars.length);let r=new Map;for(let c of this.cars){let h=c.l.id*2+(c.d>0?1:0);r.has(h)||r.set(h,[]),r.get(h).push(c)}let o={},a={};for(let c of r.values())c.sort((h,u)=>(u.s-h.s)*h.d);for(let c of r.values())for(let h=0;h<c.length;h++){let u=c[h],f=u.l,d=1e9,m=0;if(h){let v=c[h-1];d=(v.s-u.s)*u.d-(oo[v.k].l+oo[u.k].l)/2,m=v.v}for(let v of f.x)if(v.G.closed){let y=u.d*1>0?-v.G.a:v.G.b,_=(v.s-u.s)*u.d-Math.abs(y)-6.9/v.G.sk-oo[u.k].l/2;_>-3&&_<d&&(d=Math.max(0,_),m=0)}let g=f.k[0]*u.f*(u.turn>0?.45:1),x=2+u.v*1.2+u.v*(u.v-m)/4.5,p=1.7*(1-(u.v/g)**4-(d<200?(Math.max(2,x)/Math.max(.3,d))**2:0));u.v=Math.max(0,u.v+Math.max(-7,p)*n),u.turn>0&&(u.turn-=n*.6),u.s+=u.v*u.d*n,(u.s>f.len||u.s<0)&&(this.hop(u)||(u.dead=!0))}let l=[];for(let c of this.cars){if(c.dead)continue;if(this.pt(c.l,Math.max(0,Math.min(c.l.len,c.s)),o),!this.inside(o.x,o.z,1.15)){c.dead=!0;continue}let h=c.l.f.o&&c.l.k[1]<2?0:c.l.k[1]*(c.l.f.o?c.lp:1),u=o.tx*c.d,f=o.tz*c.d,d=o.x-f*h,m=o.z+u*h,g=Math.atan2(-u,-f),x=this.ground(c,o);if(x===null)continue;c.a===null&&(c.a=g,c.x=d,c.z=m,c.y=x);let p=g-c.a;for(;p>Math.PI;)p-=6.283185;for(;p<-Math.PI;)p+=6.283185;let v=1-Math.exp(-n*(2+c.v*.5));c.a+=p*v;let y=Math.hypot(d-c.x,m-c.z)>14?1:1-Math.exp(-n*7);c.x+=(d-c.x)*y+u*c.v*n*(1-y),c.z+=(m-c.z)*y+f*c.v*n*(1-y);let _=x-c.y;c.p=(c.p||0)*.9+.1*(c.v>1&&n>0?Math.max(-.15,Math.min(.15,Math.atan2(_*y,c.v*n||1))):0),c.y+=_*y,l.push(c)}this.cars=this.cars.filter(c=>!c.dead),this.fl.draw(l,Math.round(t.x/200)*200,Math.round(t.z/200)*200,s>.4,t)}};var e0=new Map,Ov=[["power","V\xFDkon","kW",1e3],["force","\u0164a\u017En\xE1 sila","kN",1e3],["mass","Hmotnos\u0165","t",1e3],["vmax","Najvy\u0161\u0161ia r\xFDchlos\u0165","km/h",1]],Bv=i=>xn[i]||eo.find(t=>"R"+t.id===i);function Hv(i,t={}){let e=Bv(i);if(!e)return;e0.has(i)||e0.set(i,{nazov:e.nazov,popis:e.popis,spec:{...e.spec}});let n=e0.get(i);if(e.nazov=t.nazov||n.nazov,e.spec){e.popis=t.popis||n.popis;for(let[s]of Ov)e.spec[s]=t.spec&&+t.spec[s]||n.spec[s];e.zakladFarby=t.farby||null}else e.nove=new Map(Object.entries(t.farby||{}).filter(([s,r])=>/^[0-9a-f]{6}$/.test(s)&&Hh(r)).map(([s,r])=>[parseInt(s,16),parseInt(r.slice(1),16)]));e.udrzba=!!t.udrzba}function td(i){for(let[t,e]of Object.entries(i||{}))Hv(t,e)}var bi=document.getElementById("mytn-modely"),qe=i=>bi.querySelector(`[data-k="${i}"]`),ys=window.MYTN_ADMIN||{},ji=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Zi=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n};td(ys.modely);var _r=[...eo.map(i=>({id:"R"+i.id,druh:"Ru\u0161ne",nazov:i.nazov,r:i})),...Object.values(xn).map(i=>({id:i.id,druh:i.nakl?"N\xE1kladn\xE9 vozne":"Osobn\xE9 vozne",nazov:i.nazov,v:i}))],nd=new Ue({vertexColors:!0}),id={stations:[{name:"Stanica"}],near:()=>9,at:()=>({x:0,z:0,tx:0,tz:1})},ed=null,o0=()=>ed||(ed=new fo(new ln,id)),lc=i=>()=>{let t=o0(),e=new Bt,n=new Bt,s=new ie;return i(t,e,n,s),e.empty||s.add(new gt(e.build(),t.m.stat)),n.empty||s.add(new gt(n.build(),t.m.glow)),s},$n=(i,t,e,n,s,r)=>_r.push({id:i,druh:t,nazov:e,subor:n,f:s,popis:r}),mo="Liptovsk\xE1 Tepl\xE1",Ki=null;async function sd(i){Ki=Ki||await fetch(ys.track+"index.json"+ys.trackVer).then(h=>h.json());let t=s0(!0),e=new co(Ki,ys.track,ys.trackVer),n=new fo(t,e),s=e.stations.find(h=>h.name===i);if(!s)return null;e.setOrigin(s),await e.load(0,0,900,(h,u)=>n.add(h,u)),n.range=420;for(let h=0;h<60&&n.update({x:0,y:0,z:0},4);h++);let r=e.around(0,0,200),o=new Set(r.map(h=>h[0])).size,a=0,l=Ki.st.findIndex(h=>h[0]===i);for(let h of n.buildings||[])h.st===l&&a++;let c=e.yNear(0,0,80)||0;return t.zem.position.y=c-.86,{s:t,vn:null,dl:70,cy:c+4,ud:[["N\xE1zov",i],["Druh",s.halt?"zast\xE1vka":"stanica"],["Poloha",(s.lat/1e7).toFixed(5)+", "+(s.lon/1e7).toFixed(5)],["\xDAseky ko\u013Eaj\xED do 200 m",o],["N\xE1stupi\u0161tia",new Set((n.platforms||[]).filter(h=>h.st===l)).size],["Trojuholn\xEDky",Mi(t).toLocaleString("sk")],["S\xFAbor","assets/siet (sie\u0165) a src/world.js"]]}}$n("ST","Stanice","Stanica Liptovsk\xE1 Tepl\xE1","",null,"ko\u013Eaje, n\xE1stupi\u0161tia, budova; d\xE1 sa vybra\u0165 ka\u017Ed\xE1 zo SR");$n("BUD","Stanice","Stani\u010Dn\xE1 budova","src/world.js",lc((i,t,e,n)=>i.building(t,e,n,{pts:[[-9,-5],[9,-5],[9,5],[-9,5]],l:2,st:0},0,0)));$n("NAS","Stanice","N\xE1stupi\u0161te s lampou, lavi\u010Dkou a tabu\u013Eou","src/world.js",lc((i,t,e,n)=>{let s=[];for(let r=0;r<9;r++)s.push([-1.6,r*6-24,1.6,r*6-24,0]);for(let r=1;r<9;r++)i.platform(t,e,n,{p:{rows:s,st:0},i:r},0,0)}));$n("STO","Tra\u0165","Trak\u010Dn\xFD sto\u017Eiar","src/world.js",()=>{let i=o0(),t=new ie,e=i.mastG||i.mast();return t.add(e.isObject3D?e.clone():new gt(e,i.m.stat)),t});for(let[i,t]of[["m","Hlavn\xE9 n\xE1vestidlo"],["d","Predzves\u0165"],["s","Zria\u010Fovacie n\xE1vestidlo"]])$n("N"+i.toUpperCase(),"Tra\u0165",t,"src/world.js",lc((e,n,s)=>e.signal(n,s,{x:-2.36,z:0,fx:0,fz:1,kind:i},0,0)));$n("ZAR","Tra\u0165","Zar\xE1\u017Eadlo","src/world.js",lc((i,t)=>i.buffer(t,{x:0,z:0,fx:0,fz:1},0,0)));$n("ZAV","Tra\u0165","Priecestie so z\xE1vorami","src/premavka.js",()=>{let i=new ie,t=o0(),e=new ac(new ln,id,t,null,{bell(){}}),n={u:[1,0],x:0,z:0,y:0,a:0,b:0,w:6,bar:!0,sk:1,m:[]};e.gear(n),i.add(n.G),n.lamps.forEach((r,o)=>{r.material=o%2?e.red:e.off});let s=new Bt;return s.box(0,-.06,0,16,.08,6,5921371),i.add(new gt(s.build(),t.m.stat)),i});var n0=null;["Osobn\xE9 auto","Kombi","Dod\xE1vka","N\xE1kladn\xE9 auto","Autobus"].forEach((i,t)=>$n("A"+t,"Cestn\xE9 vozidl\xE1",i,"src/auta.js",()=>(n0=n0||new hr(new ln,1),new gt(n0.m[t].geometry,new se({vertexColors:!0,roughness:.35,metalness:.25,color:[12728874,3108277,15790318,3897930,14256670][t]})))));var i0=null;["Smrek","Smrek, druh\xFD tvar","Listnat\xFD strom, vysok\xFD","Listnat\xFD strom","Ker","Borovica","Breza","Smrek, tret\xED tvar","Topo\u013E","Dub","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"].forEach((i,t)=>$n("S"+t,"Stromy",i,"src/nature.js",()=>{i0=i0||new Ja(Zn,new ln);let e=i0.types[t],n=new ie;return n.add(new gt(e.leaf,e.leafM.material),new gt(e.trunk,e.trunkM.material)),n}));$n("L1","\u013Dudia","Cestuj\xFAci","src/modely/vagony/ludia.js",()=>{let i=new lr(12);for(let t=0;t<6;t++)i.stoji((t-2.5)*.75,0,0,0);return new gt(i.build(),nd)});$n("L2","\u013Dudia","Sprievodca","src/modely/vagony/ludia.js",()=>{let i=io(nd);return i.userData.hyb(0,0,0),i});function s0(i){let t=new ln;t.background=new Ot(13622242);let e=new Fi(16777215,9278863,2),n=new Oi(16777215,2.4);n.position.set(-14,20,-10),t.add(e,n);let s=new gt(new be(200,200),new Ue({color:11450548}));if(s.rotation.x=-Math.PI/2,s.position.y=-.18,t.add(s),t.zem=s,!i)for(let r of[-.75,.75]){let o=new gt(new Ae(.07,.16,60),new se({color:8223350,metalness:.6,roughness:.4}));o.position.set(r,-.08,0),t.add(o)}return t}var Mi=i=>{let t=0;return i.traverse(e=>{e.isMesh&&(t+=(e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count)/3)}),Math.round(t)};function a0(i){if(i.hotovo)return i.hotovo;if(i.f){let a=s0(!0),l=i.f(),c=new Un().setFromObject(l),h=c.getSize(new O),u=c.getCenter(new O);return l.position.x-=u.x,l.position.z-=u.z,l.position.y-=c.min.y+.18,a.add(l),i.hotovo={s:a,vn:null,dl:Math.max(1.2,h.y*1.3,Math.max(h.x,h.z)*.85),cy:h.y/2,ud:[["Rozmery (\u0161 \xD7 v \xD7 d)",[h.x,h.y,h.z].map(f=>f.toFixed(1).replace(".",",")).join(" \xD7 ")+" m"],["Trojuholn\xEDky",Mi(l).toLocaleString("sk")],["S\xFAbor",i.subor]]}}let t=s0(),e,n,s,r,o;if(i.r){let a=i.r.exterier(),l=i.r.spec,c=i.r.interier();Pf(a,i.r),a.bogies.forEach((h,u)=>{h.position.set(0,0,(u?1:-1)*l.bogie),t.add(h)}),t.add(a.body),a.lamps.forEach((h,u)=>{h.white.visible=!u,h.red.visible=!!u}),s=l.len,e=c.scene,c.hemi.intensity=2,c.sun.position.set(-3,5,-4),c.lamp.forEach(h=>{h.intensity=1.2}),c.panel({time:"12:00",dir:"VPRED",st:"Liptovsk\xE1 Tepl\xE1",kv:3,i1:0,v:0,kn:0,pipe:5,cyl:0,power:0,brake:0,lim:120},0),o=h=>[Math.abs(h)<5.4?.95:0,3.32,h],n=[-6.2,6.2],r=[["D\u013A\u017Eka",l.len.toFixed(2).replace(".",",")+" m"],["Hmotnos\u0165",(l.mass/1e3).toFixed(1).replace(".",",")+" t"],["V\xFDkon",(l.power/1e3).toLocaleString("sk")+" kW"],["\u0164a\u017En\xE1 sila",l.force/1e3+" kN"],["Najvy\u0161\u0161ia r\xFDchlos\u0165",l.vmax+" km/h"],["Trojuholn\xEDky",(Mi(a.body)+Mi(a.bogies[0])*2+Mi(e)).toLocaleString("sk")],["S\xFAbor","src/modely/rusne/rad"+i.r.id+".js"]]}else{let a=new $a(t,null);a.set([i.v.id],{len:0,bogie:0,mass:0,brake:0});let l=a.voz[0],c=l.z;if(l.B.forEach((u,f)=>u.position.set(0,0,(f?1:-1)*c.bogie)),i.v.nakl)return i.hotovo={s:t,vn:null,dl:c.len,ud:[["Ozna\u010Denie",i.v.id+" ("+i.v.napis[1]+")"],["D\u013A\u017Eka",c.len.toFixed(2).replace(".",",")+" m"],["Hmotnos\u0165 s n\xE1kladom",c.mass/1e3+" t"],["Trojuholn\xEDky",(Mi(l.G)+Mi(l.B[0])*2).toLocaleString("sk")],["S\xFAbor","src/modely/vagony/"+Bh[i.v.id]]]};a.vstup(1),a.hemi.intensity=1.7,a.sun.position.set(-3,6,-3),e=a.sc,s=En.len;let h=i.v.os;o=u=>{let f=1;for(;f<h.length-1&&h[f][0]<u;)f++;let d=Math.max(0,Math.min(1,(u-h[f-1][0])/(h[f][0]-h[f-1][0])));return[h[f-1][1]+(h[f][1]-h[f-1][1])*d,2.9,u]},n=[-11.3,11.3],r=[["Ozna\u010Denie",i.v.id],["D\u013A\u017Eka","24,50 m"],["Hmotnos\u0165",En.mass/1e3+" t"],[l.t.lezia.length?"L\xF4\u017Eka":"Miesta na sedenie",l.t.lezia.length||l.seats.length],["\u013Dudia vo vozni",l.n],["Trojuholn\xEDky",(Mi(l.G)+Mi(l.B[0])*2).toLocaleString("sk")],["S\xFAbor","src/modely/vagony/"+Bh[i.v.id]]]}return i.hotovo={s:t,vn:e,os:o,miesta:n,dl:s,ud:r}}var Zn,$i=qe("platno"),vn=new Ye(32,2,.05,300),Ce={m:null,rez:"vonku",a:.75,b:.16,d:1,ya:0,yb:0};function Vv(){let i=$i.clientWidth,t=Math.round(i/2);Zn.setPixelRatio(Math.min(2,devicePixelRatio)),Zn.setSize(i,t,!1),vn.aspect=i/t}function rd(i,t,e,n){let s=i.dl*1.62*n;vn.fov=32;let r=i.cy??2;vn.position.set(-Math.sin(t)*Math.cos(e)*s,r+.4+Math.max(-.3,Math.sin(e)*s),-Math.cos(t)*Math.cos(e)*s),vn.lookAt(0,r,0),vn.updateProjectionMatrix()}function Ji(){if(!Ce.m)return;let i=a0(Ce.m);if(Vv(),bi.querySelector('[data-r="vnutri"]').disabled=qe("miesto").disabled=!i.vn,Ce.rez==="vonku"||!i.vn)rd(i,Ce.a,Ce.b,Ce.d),Zn.render(i.s,vn);else{let t=+qe("miesto").value/100,e=i.os(i.miesta[0]+(i.miesta[1]-i.miesta[0])*t);vn.fov=66,vn.position.set(e[0],e[1],e[2]),vn.rotation.set(Ce.yb,Math.PI+Ce.ya,0,"YXZ"),vn.updateProjectionMatrix(),i.vn.background=new Ot(12178402),Zn.render(i.vn,vn)}}async function r0(i){let t=qe("stanica");if(t.hidden=i.id!=="ST",i.id==="ST"&&!i.hotovo){if(qe("nazov").textContent="Na\u010D\xEDtavam stanicu "+mo+"\u2026",i.hotovo=await sd(mo),!i.hotovo)return;i.nazov="Stanica "+mo,Gv()}Ce.m=i,(i.f||i.id==="ST")&&(Ce.rez="vonku",bi.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("button-primary",e.dataset.r==="vonku"))),Ce.ya=Ce.m.r?Math.PI:0,Ce.yb=0,qe("miesto").value=i.r?0:14,qe("nazov").textContent=i.nazov,qe("udaje").innerHTML=a0(i).ud.map(([e,n])=>`<tr><th scope="row">${ji(e)}</th><td>${ji(n)}</td></tr>`).join(""),bi.querySelectorAll(".mm-karta").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.id===i.id))),Ji()}function Gv(){let i=qe("stlist");if(!(i.children.length||!Ki))for(let t of Ki.st){let e=document.createElement("option");e.value=t[0],i.append(e)}}qe("stvyber").onchange=async i=>{let t=_r.find(e=>e.id==="ST");!Ki||!Ki.st.some(e=>e[0]===i.target.value)||(mo=i.target.value,t.hotovo=null,await r0(t))};var xo={};async function Wv(){let i=qe("zoznam");i.innerHTML="";let t="";for(let e of _r){e.druh!==t&&(t=e.druh,i.append(Zi("h2","",`${t} (${_r.filter(s=>s.druh===t).length})`)));let n=Zi("button","mm-karta",`<img alt=""><span><strong>${ji(e.nazov)}</strong><small>${ji(e.r?e.r.popis:e.v?"ozna\u010Denie "+e.id:e.popis||e.subor)}</small></span>`);n.type="button",n.dataset.id=e.id,n.setAttribute("aria-pressed","false"),n.onclick=()=>r0(e),i.append(n)}for(let e of _r){if(e.id==="ST"&&(e.hotovo=await sd(mo).catch(()=>null)),e.id==="ST"&&!e.hotovo)continue;let n=a0(e);Zn.setPixelRatio(1),Zn.setSize(396,174,!1),vn.aspect=396/174,rd(n,e.r?.75:.95,e.id==="ST"?.35:.12,e.v?.84:.95),Zn.render(n.s,vn),xo[e.id]=$i.toDataURL("image/jpeg",.86),i.querySelector(`[data-id="${e.id}"] img`).src=xo[e.id],bi.querySelectorAll(`.mm-voz img[data-v="${e.id}"]`).forEach(s=>{s.src=xo[e.id]}),e===_r[0]?r0(e):Ji(),await new Promise(s=>setTimeout(s,15))}}var cc=JSON.parse(JSON.stringify(ys.supravy||Rf));function go(){let i=qe("editor");i.innerHTML="",cc.forEach((t,e)=>{let n=Zi("div","mm-sup"),s=Zi("div","mm-hlava",`<label>N\xE1zov <input type="text" maxlength="60" value="${ji(t.nazov)}"></label><label>Prida\u0165 voze\u0148 <select>${Object.values(xn).map(a=>`<option value="${a.id}">${ji(a.nazov)}</option>`).join("")}</select></label><button type="button" class="button" data-p>Prida\u0165</button><span data-i></span><button type="button" class="button-link-delete" data-z>Odstr\xE1ni\u0165 s\xFApravu</button>`),r=Zi("div","mm-vlak");s.querySelector("input").oninput=a=>{t.nazov=a.target.value},s.querySelector("[data-p]").onclick=()=>{t.voz.length<(ys.max||15)&&(t.voz.push(s.querySelector("select").value),go())},s.querySelector("[data-z]").onclick=()=>{cc.splice(e,1),go()},s.querySelector("[data-i]").textContent=t.voz.length?`${t.voz.length} voz\u0148ov, ${Math.round(t.voz.reduce((a,l)=>a+(xn[l]&&xn[l].roz||En).len,16.74))} m, ${Math.round(t.voz.reduce((a,l)=>a+(xn[l]&&xn[l].roz||En).mass/1e3,89.6))} t`:"len ru\u0161e\u0148";let o=(a,l,c)=>{let h=Zi("div","mm-voz",`<img alt="" data-v="${a}"${xo[a]?` src="${xo[a]}"`:""}><b>${ji(l)}</b>`);if(c!==void 0){let u=Zi("div");for(let[f,d,m]of[["\u25C4","Posun\xFA\u0165 dopredu",()=>{c&&([t.voz[c-1],t.voz[c]]=[t.voz[c],t.voz[c-1]])}],["\u2715","Odobra\u0165",()=>t.voz.splice(c,1)],["\u25BA","Posun\xFA\u0165 dozadu",()=>{c<t.voz.length-1&&([t.voz[c+1],t.voz[c]]=[t.voz[c],t.voz[c+1]])}]]){let g=Zi("button","",f);g.type="button",g.title=d,g.setAttribute("aria-label",d),g.onclick=()=>{m(),go()},u.append(g)}h.append(u)}return h};r.append(o("R"+eo[0].id,"Ru\u0161e\u0148 350")),t.voz.forEach((a,l)=>r.append(o(a,xn[a]?xn[a].nazov:a,l))),n.append(s,r),i.append(n)})}qe("nova").onclick=()=>{cc.push({id:"",nazov:"Nov\xE1 s\xFAprava",voz:["B"]}),go(),qe("editor").lastChild.scrollIntoView({behavior:"smooth",block:"center"})};qe("form").addEventListener("submit",()=>{qe("supravy").value=JSON.stringify(cc)});go();try{Zn=new ma({canvas:$i,antialias:!0,preserveDrawingBuffer:!0}),Zn.toneMapping=_h,Zn.toneMappingExposure=1;let i=null;$i.addEventListener("pointerdown",t=>{$i.setPointerCapture(t.pointerId),i=[t.clientX,t.clientY]}),$i.addEventListener("pointerup",()=>{i=null}),$i.addEventListener("pointermove",t=>{if(!i)return;let e=t.clientX-i[0],n=t.clientY-i[1];i=[t.clientX,t.clientY],Ce.rez==="vonku"?(Ce.a+=e*.008,Ce.b=Math.max(-.02,Math.min(1.3,Ce.b+n*.006))):(Ce.ya+=e*.005,Ce.yb=Math.max(-1.1,Math.min(1.1,Ce.yb+n*.004))),Ji()}),$i.addEventListener("wheel",t=>{Ce.rez==="vonku"&&(t.preventDefault(),Ce.d=Math.max(.25,Math.min(1.8,Ce.d*(t.deltaY>0?1.1:.91))),Ji())},{passive:!1}),bi.querySelectorAll("[data-r]").forEach(t=>{t.onclick=()=>{Ce.rez=t.dataset.r,bi.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("button-primary",e===t)),Ji()}}),bi.querySelector('[data-r="vonku"]').classList.add("button-primary"),qe("miesto").oninput=()=>{Ce.rez!=="vnutri"?bi.querySelector('[data-r="vnutri"]').click():Ji()},addEventListener("resize",Ji),Wv().then(()=>Ji())}catch(i){qe("zoznam").innerHTML="<p>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku, n\xE1h\u013Eady modelov sa nedaj\xFA uk\xE1za\u0165. "+ji(i.message)+"</p>"}})();
