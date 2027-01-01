(()=>{var Yc=0,bl=1,Zc=2;var cr=1,Jc=2,ls=3,li=0,Vt=1,dn=2,Ai=0,cs=1,Sl=2,Ml=3,wl=4,Kc=5;var Ci=100,jc=101,Qc=102,ed=103,td=104,nd=200,id=201,sd=202,rd=203,El=204,Tl=205,ad=206,od=207,ld=208,cd=209,dd=210,hd=211,ud=212,fd=213,pd=214,aa=0,oa=1,la=2,Zi=3,ca=4,da=5,ha=6,ua=7,ka=0,md=1,gd=2,Un=0,Al=1,Cl=2,Rl=3,dr=4,Il=5,Pl=6,Ll=7;var Dl=300,Zn=301,ci=302,hr=303,ur=304,jt=1e3,Cn=1001,fa=1002,It=1003,za=1004;var Nl=1005;var Qt=1006,xd=1007;var Ri=1008;var tn=1009,Ul=1010,Fl=1011,ds=1012,Ha=1013,Sn=1014,hn=1015,Mn=1016,Ga=1017,Va=1018,Ii=1020,Ol=35902,Bl=35899,kl=1021,zl=1022,wn=1023,In=1026,Fn=1027,Wa=1028,Xa=1029,di=1030,$a=1031;var qa=1033,fr=33776,pr=33777,mr=33778,gr=33779,Ya=35840,Za=35841,Ja=35842,Ka=35843,ja=36196,Qa=37492,eo=37496,to=37488,no=37489,xr=37490,io=37491,so=37808,ro=37809,ao=37810,oo=37811,lo=37812,co=37813,ho=37814,uo=37815,fo=37816,po=37817,mo=37818,go=37819,xo=37820,vo=37821,_o=36492,yo=36494,bo=36495,So=36283,Mo=36284,vr=36285,wo=36286;var Is=2300,pa=2301,sa=2302,dl=2303,hl=2400,ul=2401,fl=2402;var vd=3200;var _r=0,_d=1,Jn="",Gt="srgb",Ps="srgb-linear",Ls="linear",vt="srgb";var ra=7680;var yd=519,bd=512,Sd=513,Md=514,Hl=515,wd=516,Ed=517,Gl=518,Vl=519,Td=35044;var Wl="300 es",fn=2e3,Ji=2001;function Uh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Fh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fh.Float16Array=Float16Array);function Oh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=Ds("canvas");return i.style.display="block",i}var fc={},Ki=null;function Xl(...i){let e="THREE."+i.shift();Ki?Ki("log",e,...i):console.log(e,...i)}function Cd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Cd(i);let e="THREE."+i.shift();if(Ki)Ki("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=Cd(i);let e="THREE."+i.shift();if(Ki)Ki("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Rn(...i){let e=i.join(" ");e in fc||(fc[e]=!0,Je(...i))}function Rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Id={[aa]:aa,[la]:ha,[ca]:ca,[Zi]:da,[oa]:oa,[ha]:la,[ua]:ua,[da]:Zi},Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=1234567,Ts=Math.PI/180,ji=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function $l(i,e){return(i%e+e)%e}function Bh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function kh(i,e,t){return i!==e?(t-i)/(e-i):0}function As(i,e,t){return(1-t)*i+t*e}function zh(i,e,t,n){return As(i,e,1-Math.exp(-t*n))}function Hh(i,e=1){return e-Math.abs($l(i,e*2)-e)}function Gh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xh(i,e){return i+Math.random()*(e-i)}function $h(i){return i*(.5-Math.random())}function qh(i){i!==void 0&&(pc=i);let e=pc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yh(i){return i*Ts}function Zh(i){return i*ji}function Jh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kh(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function yr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jh(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*h,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*h,o*c);break;case"ZXZ":i.set(l*h,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*d,o*c);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ld(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var br={DEG2RAD:Ts,RAD2DEG:ji,generateUUID:Pi,clamp:ot,euclideanModulo:$l,mapLinear:Bh,inverseLerp:kh,lerp:As,damp:zh,pingpong:Hh,smoothstep:Gh,smootherstep:Vh,randInt:Wh,randFloat:Xh,randFloatSpread:$h,seededRandom:qh,degToRad:Yh,radToDeg:Zh,isPowerOfTwo:Jh,ceilPowerOfTwo:Kh,floorPowerOfTwo:yr,setQuaternionFromProperEuler:jh,normalize:Ld,denormalize:Pd},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],y=r[a+3];if(h!==y||l!==u||c!==p||d!==x){let f=l*u+c*p+d*x+h*y;f<0&&(u=-u,p=-p,x=-x,y=-y,f=-f);let g=1-o;if(f<.9995){let E=Math.acos(f),T=Math.sin(E);g=Math.sin(g*E)/T,o=Math.sin(o*E)/T,l=l*g+u*o,c=c*g+p*o,d=d*g+x*o,h=h*g+y*o}else{l=l*g+u*o,c=c*g+p*o,d=d*g+x*o,h=h*g+y*o;let E=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=E,c*=E,d*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+d*h+l*p-c*u,e[t+1]=l*x+d*u+c*h-o*p,e[t+2]=c*x+d*p+o*u-l*h,e[t+3]=d*x-o*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*p*x,this._y=c*p*h-u*d*x,this._z=c*d*x+u*p*h,this._w=c*d*h-u*p*x;break;case"YXZ":this._x=u*d*h+c*p*x,this._y=c*p*h-u*d*x,this._z=c*d*x-u*p*h,this._w=c*d*h+u*p*x;break;case"ZXY":this._x=u*d*h-c*p*x,this._y=c*p*h+u*d*x,this._z=c*d*x+u*p*h,this._w=c*d*h-u*p*x;break;case"ZYX":this._x=u*d*h-c*p*x,this._y=c*p*h+u*d*x,this._z=c*d*x-u*p*h,this._w=c*d*h+u*p*x;break;case"YZX":this._x=u*d*h+c*p*x,this._y=c*p*h+u*d*x,this._z=c*d*x-u*p*h,this._w=c*d*h-u*p*x;break;case"XZY":this._x=u*d*h-c*p*x,this._y=c*p*h-u*d*x,this._z=c*d*x+u*p*h,this._w=c*d*h+u*p*x;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ko.copy(this).projectOnVector(e),this.sub(ko)}reflect(e){return this.sub(ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ko=new P,mc=new Ln,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],x=n[8],y=s[0],f=s[3],g=s[6],E=s[1],T=s[4],S=s[7],A=s[2],b=s[5],m=s[8];return r[0]=a*y+o*E+l*A,r[3]=a*f+o*T+l*b,r[6]=a*g+o*S+l*m,r[1]=c*y+d*E+h*A,r[4]=c*f+d*T+h*b,r[7]=c*g+d*S+h*m,r[2]=u*y+p*E+x*A,r[5]=u*f+p*T+x*b,r[8]=u*g+p*S+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*r,p=c*r-a*l,x=t*h+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=h*y,e[1]=(s*c-d*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(d*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zo.makeScale(e,t)),this}rotate(e){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zo.makeRotation(-e)),this}translate(e,t){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zo=new nt,gc=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qh(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?Ls:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:e,whitePoint:n,transfer:Ls,toXYZ:gc,fromXYZ:xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:gc,fromXYZ:xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var ft=Qh();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=Ds("canvas")),Ni.width=e.width,Ni.height=e.height;let s=Ni.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eu=0,Qi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var tu=0,Go=new P,en=class i extends Pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Qt,a=Ri,o=wn,l=tn,c=i.DEFAULT_ANISOTROPY,d=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Pi(),this.name="",this.source=new Qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Go).x}get height(){return this.source.getSize(Go).y}get depth(){return this.source.getSize(Go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jt:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jt:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Dl;en.DEFAULT_ANISOTROPY=1;var Et=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],x=l[9],y=l[2],f=l[6],g=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(x+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(p+1)/2,A=(g+1)/2,b=(d+u)/4,m=(h+y)/4,M=(x+f)/4;return T>S&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=m/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=m/r,s=M/r),this.set(n,s,r,t),this}let E=Math.sqrt((f-x)*(f-x)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(E)<.001&&(E=1),this.x=(f-x)/E,this.y=(h-y)/E,this.z=(u-d)/E,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends Pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ns=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,h,u,p,x,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,h,u,p,x,y,f)}set(e,t,n,s,r,a,o,l,c,d,h,u,p,x,y,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=h,g[14]=u,g[3]=p,g[7]=x,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*d,p=a*h,x=o*d,y=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*d,p=l*h,x=c*d,y=c*h;t[0]=u+y*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=p*o-x,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*d,p=l*h,x=c*d,y=c*h;t[0]=u-y*o,t[4]=-a*h,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*d,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*d,p=a*h,x=o*d,y=o*h;t[0]=l*d,t[4]=x*c-p,t[8]=u*c+y,t[1]=l*h,t[5]=y*c+u,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,x=o*l,y=o*c;t[0]=l*d,t[4]=y-u*h,t[8]=x*h+p,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*h+x,t[10]=u-y*h}else if(e.order==="XZY"){let u=a*l,p=a*c,x=o*l,y=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+y,t[5]=a*d,t[9]=p*h-x,t[2]=x*h-p,t[6]=o*d,t[10]=y*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nu,e,iu)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),jn.crossVectors(n,sn),jn.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),jn.crossVectors(n,sn)),jn.normalize(),Ir.crossVectors(sn,jn),s[0]=jn.x,s[4]=Ir.x,s[8]=sn.x,s[1]=jn.y,s[5]=Ir.y,s[9]=sn.y,s[2]=jn.z,s[6]=Ir.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],x=n[2],y=n[6],f=n[10],g=n[14],E=n[3],T=n[7],S=n[11],A=n[15],b=s[0],m=s[4],M=s[8],U=s[12],C=s[1],F=s[5],B=s[9],N=s[13],k=s[2],H=s[6],K=s[10],G=s[14],Q=s[3],z=s[7],te=s[11],ge=s[15];return r[0]=a*b+o*C+l*k+c*Q,r[4]=a*m+o*F+l*H+c*z,r[8]=a*M+o*B+l*K+c*te,r[12]=a*U+o*N+l*G+c*ge,r[1]=d*b+h*C+u*k+p*Q,r[5]=d*m+h*F+u*H+p*z,r[9]=d*M+h*B+u*K+p*te,r[13]=d*U+h*N+u*G+p*ge,r[2]=x*b+y*C+f*k+g*Q,r[6]=x*m+y*F+f*H+g*z,r[10]=x*M+y*B+f*K+g*te,r[14]=x*U+y*N+f*G+g*ge,r[3]=E*b+T*C+S*k+A*Q,r[7]=E*m+T*F+S*H+A*z,r[11]=E*M+T*B+S*K+A*te,r[15]=E*U+T*N+S*G+A*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],p=e[14],x=e[3],y=e[7],f=e[11],g=e[15],E=l*p-c*u,T=o*p-c*h,S=o*u-l*h,A=a*p-c*d,b=a*u-l*d,m=a*h-o*d;return t*(y*E-f*T+g*S)-n*(x*E-f*A+g*b)+s*(x*T-y*A+g*m)-r*(x*S-y*b+f*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],p=e[11],x=e[12],y=e[13],f=e[14],g=e[15],E=t*o-n*a,T=t*l-s*a,S=t*c-r*a,A=n*l-s*o,b=n*c-r*o,m=s*c-r*l,M=d*y-h*x,U=d*f-u*x,C=d*g-p*x,F=h*f-u*y,B=h*g-p*y,N=u*g-p*f,k=E*N-T*B+S*F+A*C-b*U+m*M;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/k;return e[0]=(o*N-l*B+c*F)*H,e[1]=(s*B-n*N-r*F)*H,e[2]=(y*m-f*b+g*A)*H,e[3]=(u*b-h*m-p*A)*H,e[4]=(l*C-a*N-c*U)*H,e[5]=(t*N-s*C+r*U)*H,e[6]=(f*S-x*m-g*T)*H,e[7]=(d*m-u*S+p*T)*H,e[8]=(a*B-o*C+c*M)*H,e[9]=(n*C-t*B-r*M)*H,e[10]=(x*b-y*S+g*E)*H,e[11]=(h*S-d*b-p*E)*H,e[12]=(o*U-a*F-l*M)*H,e[13]=(t*F-n*U+s*M)*H,e[14]=(y*T-x*A-f*E)*H,e[15]=(d*A-h*T+u*E)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,h=o+o,u=r*c,p=r*d,x=r*h,y=a*d,f=a*h,g=o*h,E=l*c,T=l*d,S=l*h,A=n.x,b=n.y,m=n.z;return s[0]=(1-(y+g))*A,s[1]=(p+S)*A,s[2]=(x-T)*A,s[3]=0,s[4]=(p-S)*b,s[5]=(1-(u+g))*b,s[6]=(f+E)*b,s[7]=0,s[8]=(x+T)*m,s[9]=(f-E)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length(),o=Ui.set(s[4],s[5],s[6]).length(),l=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mn.copy(this);let c=1/a,d=1/o,h=1/l;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=d,mn.elements[5]*=d,mn.elements[6]*=d,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,t.setFromRotationMatrix(mn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=fn,l=!1){let c=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===fn)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ji)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fn,l=!1){let c=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===fn)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ji)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ui=new P,mn=new yt,nu=new P(0,0,0),iu=new P(1,1,1),jn=new P,Ir=new P,sn=new P,vc=new yt,_c=new Ln,Pt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pt.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},su=0,yc=new P,Fi=new Ln,zn=new yt,Pr=new P,_s=new P,ru=new P,au=new Ln,bc=new P(1,0,0),Sc=new P(0,1,0),Mc=new P(0,0,1),wc={type:"added"},ou={type:"removed"},Oi={type:"childadded",child:null},Vo={type:"childremoved",child:null},Wo=!0,Xo=!0,Zt=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Pt,n=new Ln,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new nt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Wo,this.matrixWorldAutoUpdate=Xo,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(bc,e)}rotateY(e){return this.rotateOnAxis(Sc,e)}rotateZ(e){return this.rotateOnAxis(Mc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bc,e)}translateY(e){return this.translateOnAxis(Sc,e)}translateZ(e){return this.translateOnAxis(Mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pr.copy(e):Pr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(_s,Pr,this.up):zn.lookAt(Pr,_s,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(zn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ou),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,ru),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,au,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xo=e}};Zt.DEFAULT_UP=new P(0,1,0);var Ht=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lu={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),g=this._getHandJoint(c,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},gi={h:0,s:0,l:0};function $o(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=$l(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$o(a,r,e+1/3),this.g=$o(a,r,e),this.b=$o(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return ft.workingToColorSpace(qt.copy(this),e),Math.round(ot(qt.r*255,0,255))*65536+Math.round(ot(qt.g*255,0,255))*256+Math.round(ot(qt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(qt.copy(this),t);let n=qt.r,s=qt.g,r=qt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Gt){ft.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,s=qt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gn),e.getHSL(gi),gn.s===0&&(gn.h=gi.h),gi.s===0&&(gi.h=gn.h);let n=As(gn.h,gi.h,t),s=As(gn.s,gi.s,t),r=As(gn.l,gi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new lt;lt.NAMES=Dd;var Si=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pt,this.environmentIntensity=1,this.environmentRotation=new Pt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new P,Hn=new P,qo=new P,Gn=new P,Bi=new P,ki=new P,Ec=new P,Yo=new P,Zo=new P,Jo=new P,Ko=new Et,jo=new Et,Qo=new Et,Fs=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),Hn.subVectors(n,t),qo.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(Hn),l=xn.dot(qo),c=Hn.dot(Hn),d=Hn.dot(qo),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(c*l-o*d)*u,x=(a*d-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ko.setScalar(0),jo.setScalar(0),Qo.setScalar(0),Ko.fromBufferAttribute(e,t),jo.fromBufferAttribute(e,n),Qo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ko,r.x),a.addScaledVector(jo,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),Hn.subVectors(e,t),xn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),xn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Bi.subVectors(s,n),ki.subVectors(r,n),Yo.subVectors(e,n);let l=Bi.dot(Yo),c=ki.dot(Yo);if(l<=0&&c<=0)return t.copy(n);Zo.subVectors(e,s);let d=Bi.dot(Zo),h=ki.dot(Zo);if(d>=0&&h<=d)return t.copy(s);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Bi,a);Jo.subVectors(e,r);let p=Bi.dot(Jo),x=ki.dot(Jo);if(x>=0&&p<=x)return t.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(ki,o);let f=d*x-p*h;if(f<=0&&h-d>=0&&p-x>=0)return Ec.subVectors(r,s),o=(h-d)/(h-d+(p-x)),t.copy(s).addScaledVector(Ec,o);let g=1/(f+y+u);return a=y*g,o=u*g,t.copy(n).addScaledVector(Bi,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ys),Dr.subVectors(this.max,ys),zi.subVectors(e.a,ys),Hi.subVectors(e.b,ys),Gi.subVectors(e.c,ys),!el(cu,zi,Hi,Gi,Dr)))return!1;Qn.subVectors(Hi,zi),ei.subVectors(Gi,Hi),xi.subVectors(zi,Gi);let t=[0,-Qn.z,Qn.y,0,-ei.z,ei.y,0,-xi.z,xi.y,Qn.z,0,-Qn.x,ei.z,0,-ei.x,xi.z,0,-xi.x,-Qn.y,Qn.x,0,-ei.y,ei.x,0,-xi.y,xi.x,0];return el(t,zi,Hi,Gi,Dr)?(Nr.crossVectors(Qn,ei),t=[Nr.x,Nr.y,Nr.z],el(t,zi,Hi,Gi,Dr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new P,new P,new P,new P,new P,new P,new P,new P],vn=new P,Lr=new Dn,zi=new P,Hi=new P,Gi=new P,Qn=new P,ei=new P,xi=new P,ys=new P,Dr=new P,Nr=new P,vi=new P,cu=[1,0,0,0,1,0,0,0,1];function el(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),d=n.dot(vi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Nt=new P,Ur=new Me,du=0,yn=class extends Pn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:du++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Td,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ld(e,this.array)}};var Os=class extends yn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bs=class extends yn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends yn{constructor(e,t,n){super(new Float32Array(e),t,n)}},hu=new Dn,bs=new P,tl=new P,ni=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bs.subVectors(e,this.center);let t=bs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bs.copy(e.center).add(tl)),this.expandByPoint(bs.copy(e.center).sub(tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uu=0,un=new yt,nl=new Zt,Vi=new P,rn=new Dn,Ss=new Dn,Tn=new P,Fr=new P,Or=new P,on=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uh(e)?Bs:Os)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return nl.lookAt(e),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fr.addVectors(this.boundingBox.min,rn.min),Or.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Fr),this.boundingBox.expandByPoint(Or)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Fr.addVectors(rn.min,Ss.min),Or.addVectors(rn.max,Ss.max),rn.expandByPoint(Fr),rn.expandByPoint(Or)):(rn.expandByPoint(Ss.min),rn.expandByPoint(Ss.max))}rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Tn.fromBufferAttribute(o,c),l&&(Vi.fromBufferAttribute(e,c),Tn.add(Vi)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new P,l[U]=new P;let d=new P,h=new P,u=new P,p=new Me,x=new Me,y=new Me,f=new P,g=new P;function E(U,C,F){c[U]=c[C]=c[F]=1,d.fromBufferAttribute(n,U),h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),p.fromBufferAttribute(r,U),x.fromBufferAttribute(r,C),y.fromBufferAttribute(r,F),h.sub(d),u.sub(d),x.sub(p),y.sub(p);let B=1/(x.x*y.y-y.x*x.y);isFinite(B)&&(f.copy(h).multiplyScalar(y.y).addScaledVector(u,-x.y).multiplyScalar(B),g.copy(u).multiplyScalar(x.x).addScaledVector(h,-y.x).multiplyScalar(B),o[U].add(f),o[C].add(f),o[F].add(f),l[U].add(g),l[C].add(g),l[F].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,C=T.length;U<C;++U){let F=T[U],B=F.start,N=F.count;for(let k=B,H=Math.min(e.count,B+N);k<H;k+=3)E(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let S=new P,A=new P,b=new P,m=new P;function M(U){b.fromBufferAttribute(s,U),m.copy(b);let C=o[U];S.copy(C),S.sub(b.multiplyScalar(b.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),A.crossVectors(m,C);let B=A.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,B)}for(let U=0,C=n.count;U<C;++U)c[U]&&M(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,d=new P,h=new P;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),y=e.getX(u+1),f=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,f),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),o.add(d),l.add(d),c.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),p=0,x=0;for(let y=0,f=l.length;y<f;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*d;for(let g=0;g<d;g++)u[x++]=c[p++]}return new yn(u,d,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],h=r[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var il=new P,fu=new P,pu=new nt,_n=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=il.subVectors(n,t).cross(fu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pu.getNormalMatrix(e),s=this.coplanarPoint(il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mu=0,$n=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=cs,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Tl,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wn=new P,sl=new P,Br=new P,kr=new P,va=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sl.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Br),o=kr.dot(this.direction),l=-kr.dot(Br),c=kr.lengthSq(),d=Math.abs(1-a*a),h,u,p,x;if(d>0)if(h=a*l-o,u=a*o-l,x=r*d,h>=0)if(u>=-x)if(u<=x){let y=1/d;h*=y,u*=y,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-x?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c):u<=x?(h=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sl).addScaledVector(Br,u),p}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,p=e.z-a.z,x=t.x-a.x,y=t.y-a.y,f=t.z-a.z,g=n.x-a.x,E=n.y-a.y,T=n.z-a.z,S=Math.abs(l),A=Math.abs(c),b=Math.abs(d),m,M,U,C,F,B,N,k,H,K,G,Q;if(S>=A&&S>=b?(U=l,B=h,H=x,Q=g,l>=0?(m=c,M=d,C=u,F=p,N=y,k=f,K=E,G=T):(m=d,M=c,C=p,F=u,N=f,k=y,K=T,G=E)):A>=b?(U=c,B=u,H=y,Q=E,c>=0?(m=d,M=l,C=p,F=h,N=f,k=x,K=T,G=g):(m=l,M=d,C=h,F=p,N=x,k=f,K=g,G=T)):(U=d,B=p,H=f,Q=T,d>=0?(m=l,M=c,C=h,F=u,N=x,k=y,K=g,G=E):(m=c,M=l,C=u,F=h,N=y,k=x,K=E,G=g)),U===0)return null;let z=m/U,te=M/U,ge=1/U,Te=C-z*B,Ye=F-te*B,Z=N-z*H,ye=k-te*H,Le=K-z*Q,ke=G-te*Q,_e=Le*ye-ke*Z,Oe=Te*ke-Ye*Le,pt=Z*Ye-ye*Te;if(s){if(_e<0||Oe<0||pt<0)return null}else if((_e<0||Oe<0||pt<0)&&(_e>0||Oe>0||pt>0))return null;let ze=_e+Oe+pt;if(ze===0)return null;let Ze=ge*(_e*B+Oe*H+pt*Q);return(ze>0?Ze<0:Ze>0)?null:this.at(Ze/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tc=new yt,_i=new va,zr=new ni,Ac=new P,Hr=new P,Gr=new P,Vr=new P,Cc=new P,Rc=new P,Ic=new P,Wr=new Me,Xr=new Me,$r=new Me,rl=new Et,qr=new Et,Pc=new P,Yr=new P,Ce=class extends Zt{constructor(e=new on,t=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){qr.setScalar(0);for(let c=0,d=a.length;c<d;c++){let h=l[c];h!==0&&(rl.fromBufferAttribute(a[c],t),o?qr.addScaledVector(rl,h):qr.addScaledVector(rl.sub(n),h))}n.add(qr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(zr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(zr,Ac)===null||_i.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(Tc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Tc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=u.length;x<y;x++){let f=u[x],g=a[f.materialIndex],E=Math.max(f.start,p.start),T=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let S=E,A=T;S<A;S+=3){let b=o.getX(S),m=o.getX(S+1),M=o.getX(S+2);s=Zr(this,g,e,n,c,d,h,b,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let f=x,g=y;f<g;f+=3){let E=o.getX(f),T=o.getX(f+1),S=o.getX(f+2);s=Zr(this,a,e,n,c,d,h,E,T,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=u.length;x<y;x++){let f=u[x],g=a[f.materialIndex],E=Math.max(f.start,p.start),T=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let S=E,A=T;S<A;S+=3){let b=S,m=S+1,M=S+2;s=Zr(this,g,e,n,c,d,h,b,m,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let f=x,g=y;f<g;f+=3){let E=f,T=f+1,S=f+2;s=Zr(this,a,e,n,c,d,h,E,T,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function gu(i,e,t,n,s,r,a,o){let l;if(e.side===Vt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===li,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:i}}function Zr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Hr),i.getVertexAttribute("position",l,Gr),i.getVertexAttribute("position",c,Vr);let d=gu(i,e,t,n,Hr,Gr,Vr,Pc);if(d){let h=new P;Fs.getBarycoord(Pc,Hr,Gr,Vr,h),s&&(i.getVertexAttribute("uv",o,Wr),i.getVertexAttribute("uv",l,Xr),i.getVertexAttribute("uv",c,$r),d.uv=new Me().addScaledVector(Wr,h.x).addScaledVector(Xr,h.y).addScaledVector($r,h.z)),r&&(i.getVertexAttribute("uv1",o,Wr),i.getVertexAttribute("uv1",l,Xr),i.getVertexAttribute("uv1",c,$r),d.uv1=new Me().addScaledVector(Wr,h.x).addScaledVector(Xr,h.y).addScaledVector($r,h.z)),a&&(i.getVertexAttribute("normal",o,Cc),i.getVertexAttribute("normal",l,Rc),i.getVertexAttribute("normal",c,Ic),d.normal=new P().addScaledVector(Cc,h.x).addScaledVector(Rc,h.y).addScaledVector(Ic,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Fs.getNormal(Hr,Gr,Vr,u.normal),d.face=u,d.barycoord=h}return d}var ks=class extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,c=It,d=It,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zs=class extends yn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wi=new yt,Lc=new yt,Jr=[],Dc=new Dn,xu=new yt,Ms=new Ce,ws=new ni,Hs=class extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wi),Dc.copy(e.boundingBox).applyMatrix4(Wi),this.boundingBox.union(Dc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Wi),ws.copy(e.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),Lc.multiplyMatrices(n,Wi),Ms.matrixWorld=Lc,Ms.raycast(e,Jr);for(let a=0,o=Jr.length;a<o;a++){let l=Jr[a];l.instanceId=r,l.object=this,t.push(l)}Jr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,Wa,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yi=new ni,vu=new Me(.5,.5),Kr=new P,ii=class{constructor(e=new _n,t=new _n,n=new _n,s=new _n,r=new _n,a=new _n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],p=r[7],x=r[8],y=r[9],f=r[10],g=r[11],E=r[12],T=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,p-d,g-x,A-E).normalize(),s[1].setComponents(c+a,p+d,g+x,A+E).normalize(),s[2].setComponents(c+o,p+h,g+y,A+T).normalize(),s[3].setComponents(c-o,p-h,g-y,A-T).normalize(),n)s[4].setComponents(l,u,f,S).normalize(),s[5].setComponents(c-l,p-u,g-f,A-S).normalize();else if(s[4].setComponents(c-l,p-u,g-f,A-S).normalize(),t===fn)s[5].setComponents(c+l,p+u,g+f,A+S).normalize();else if(t===Ji)s[5].setComponents(l,u,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=vu.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Kr.x=s.normal.x>0?e.max.x:e.min.x,Kr.y=s.normal.y>0?e.max.y:e.min.y,Kr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nc=new yt,_a=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(Nc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gs=class extends en{constructor(e=[],t=Zn,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bn=class extends en{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qn=class extends en{constructor(e,t,n=Sn,s,r,a,o=It,l=It,c,d=In,h=1){if(d!==In&&d!==Fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vs=class extends qn{constructor(e,t=Sn,n=Zn,s,r,a=It,o=It,l,c=In){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ws=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mt=class i extends on{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],h=[],u=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(h,2));function x(y,f,g,E,T,S,A,b,m,M,U){let C=S/m,F=A/M,B=S/2,N=A/2,k=b/2,H=m+1,K=M+1,G=0,Q=0,z=new P;for(let te=0;te<K;te++){let ge=te*F-N;for(let Te=0;Te<H;Te++){let Ye=Te*C-B;z[y]=Ye*E,z[f]=ge*T,z[g]=k,c.push(z.x,z.y,z.z),z[y]=0,z[f]=0,z[g]=b>0?1:-1,d.push(z.x,z.y,z.z),h.push(Te/m),h.push(1-te/M),G+=1}}for(let te=0;te<M;te++)for(let ge=0;ge<m;ge++){let Te=u+ge+H*te,Ye=u+ge+H*(te+1),Z=u+(ge+1)+H*(te+1),ye=u+(ge+1)+H*te;l.push(Te,Ye,ye),l.push(Ye,Z,ye),Q+=6}o.addGroup(p,Q,U),p+=Q,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ct=class i extends on{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],p=[],x=0,y=[],f=n/2,g=0;E(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(p,2));function E(){let S=new P,A=new P,b=0,m=(t-e)/n;for(let M=0;M<=r;M++){let U=[],C=M/r,F=C*(t-e)+e;for(let B=0;B<=s;B++){let N=B/s,k=N*l+o,H=Math.sin(k),K=Math.cos(k);A.x=F*H,A.y=-C*n+f,A.z=F*K,h.push(A.x,A.y,A.z),S.set(H,m,K).normalize(),u.push(S.x,S.y,S.z),p.push(N,1-C),U.push(x++)}y.push(U)}for(let M=0;M<s;M++)for(let U=0;U<r;U++){let C=y[U][M],F=y[U+1][M],B=y[U+1][M+1],N=y[U][M+1];(e>0||U!==0)&&(d.push(C,F,N),b+=3),(t>0||U!==r-1)&&(d.push(F,B,N),b+=3)}c.addGroup(g,b,0),g+=b}function T(S){let A=x,b=new Me,m=new P,M=0,U=S===!0?e:t,C=S===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,f*C,0),u.push(0,C,0),p.push(.5,.5),x++;let F=x;for(let B=0;B<=s;B++){let k=B/s*l+o,H=Math.cos(k),K=Math.sin(k);m.x=U*K,m.y=f*C,m.z=U*H,h.push(m.x,m.y,m.z),u.push(0,C,0),b.x=H*.5+.5,b.y=K*.5*C+.5,p.push(b.x,b.y),x++}for(let B=0;B<s;B++){let N=A+B,k=F+B;S===!0?d.push(k,k+1,N):d.push(k+1,k,N),M+=3}c.addGroup(g,M,S===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,p=(a-d)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new yt;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ot(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ot(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ts=class extends ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*h+this.aX,c=u*h+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ya=class extends ts{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,h){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+h)+(l-o)/h;u*=d,p*=d,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Uc=new P,Fc=new P,al=new Yl,ol=new Yl,ll=new Yl,si=class extends ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Fc.subVectors(s[0],s[1]).add(s[0]),c=Fc);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Uc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(d),p);y<1e-4&&(y=1),x<1e-4&&(x=y),f<1e-4&&(f=y),al.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,x,y,f),ol.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,x,y,f),ll.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,x,y,f)}else this.curveType==="catmullrom"&&(al.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),ol.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),ll.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(al.calc(l),ol.calc(l),ll.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oc(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _u(i,e){let t=1-i;return t*t*e}function yu(i,e){return 2*(1-i)*i*e}function bu(i,e){return i*i*e}function Cs(i,e,t,n){return _u(i,e)+yu(i,t)+bu(i,n)}function Su(i,e){let t=1-i;return t*t*t*e}function Mu(i,e){let t=1-i;return 3*t*t*i*e}function wu(i,e){return 3*(1-i)*i*i*e}function Eu(i,e){return i*i*i*e}function Rs(i,e,t,n,s){return Su(i,e)+Mu(i,t)+wu(i,n)+Eu(i,s)}var Xs=class extends ln{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rs(e,s.x,r.x,a.x,o.x),Rs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends ln{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rs(e,s.x,r.x,a.x,o.x),Rs(e,s.y,r.y,a.y,o.y),Rs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$s=class extends ln{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends ln{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends ln{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Cs(e,s.x,r.x,a.x),Cs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends ln{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Cs(e,s.x,r.x,a.x),Cs(e,s.y,r.y,a.y),Cs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Oc(o,l.x,c.x,d.x,h.x),Oc(o,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Ma=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:si,CubicBezierCurve:Xs,CubicBezierCurve3:ba,EllipseCurve:ts,LineCurve:$s,LineCurve3:Sa,QuadraticBezierCurve:qs,QuadraticBezierCurve3:Ys,SplineCurve:Zs}),wa=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ma[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Js=class extends wa{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $s(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new qs(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Xs(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ts(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ns=class extends Js{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Js().fromJSON(s))}return this}};function Tu(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Pu(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,h=l;for(let u=t;u<s;u+=t){let p=i[u],x=i[u+1];p<o&&(o=p),x<l&&(l=x),p>d&&(d=p),x>h&&(h=x)}c=Math.max(d-o,h-l),c=c!==0?32767/c:0}return Ks(r,a,t,o,l,c,0),a}function Nd(i,e,t,n,s){let r;if(s===Gu(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Bc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Bc(a/n|0,i[a],i[a+1],r);return r&&is(r,r.next)&&(Qs(r),r=r.next),r}function wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(is(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ks(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Fu(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Cu(i,n,s,r):Au(i)){e.push(l.i,i.i,c.i),Qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ru(wi(i),e),Ks(i,e,t,n,s,r,2)):a===2&&Iu(i,e,t,n,s,r):Ks(wi(i),e,t,n,s,r,1);break}}}function Au(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),x=n.next;for(;x!==e;){if(x.x>=d&&x.x<=u&&x.y>=h&&x.y<=p&&Es(s,o,r,l,a,c,x.x,x.y)&&Rt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Cu(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,h=r.y,u=a.y,p=Math.min(o,l,c),x=Math.min(d,h,u),y=Math.max(o,l,c),f=Math.max(d,h,u),g=pl(p,x,e,t,n),E=pl(y,f,e,t,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=g&&S&&S.z<=E;){if(T.x>=p&&T.x<=y&&T.y>=x&&T.y<=f&&T!==s&&T!==a&&Es(o,d,l,h,c,u,T.x,T.y)&&Rt(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=p&&S.x<=y&&S.y>=x&&S.y<=f&&S!==s&&S!==a&&Es(o,d,l,h,c,u,S.x,S.y)&&Rt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=p&&T.x<=y&&T.y>=x&&T.y<=f&&T!==s&&T!==a&&Es(o,d,l,h,c,u,T.x,T.y)&&Rt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=E;){if(S.x>=p&&S.x<=y&&S.y>=x&&S.y<=f&&S!==s&&S!==a&&Es(o,d,l,h,c,u,S.x,S.y)&&Rt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Ru(i,e){let t=i;do{let n=t.prev,s=t.next.next;!is(n,s)&&Fd(n,t,t.next,s)&&js(n,s)&&js(s,n)&&(e.push(n.i,t.i,s.i),Qs(t),Qs(t.next),t=i=s),t=t.next}while(t!==i);return wi(t)}function Iu(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ku(a,o)){let l=Od(a,o);a=wi(a,a.next),l=wi(l,l.next),Ks(a,e,t,n,s,r,0),Ks(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pu(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Nd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bu(c))}s.sort(Lu);for(let r=0;r<s.length;r++)t=Du(s[r],t);return t}function Lu(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Du(i,e){let t=Nu(i,e);if(!t)return e;let n=Od(t,i);return wi(n,n.next),wi(t,t.next)}function Nu(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(is(i,t))return t;do{if(is(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ud(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);js(t,i)&&(h<d||h===d&&(t.x>a.x||t.x===a.x&&Uu(a,t)))&&(a=t,d=h)}t=t.next}while(t!==o);return a}function Uu(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function Fu(i,e,t,n){let s=i;do s.z===0&&(s.z=pl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ou(s)}function Ou(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function pl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bu(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ud(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Es(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ud(i,e,t,n,s,r,a,o)}function ku(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zu(i,e)&&(js(i,e)&&js(e,i)&&Hu(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||is(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function is(i,e){return i.x===e.x&&i.y===e.y}function Fd(i,e,t,n){let s=Qr(Rt(i,e,t)),r=Qr(Rt(i,e,n)),a=Qr(Rt(t,n,i)),o=Qr(Rt(t,n,e));return!!(s!==r&&a!==o||s===0&&jr(i,t,e)||r===0&&jr(i,n,e)||a===0&&jr(t,i,n)||o===0&&jr(t,e,n))}function jr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qr(i){return i>0?1:i<0?-1:0}function zu(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function js(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function Hu(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Od(i,e){let t=ml(i.i,i.x,i.y),n=ml(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bc(i,e,t,n){let s=ml(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ml(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gu(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var gl=class{static triangulate(e,t,n=2){return Tu(e,t,n)}},bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kc(e),zc(n,e);let a=e.length;t.forEach(kc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,zc(n,t[l]);let o=gl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function kc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var er=class i extends on{constructor(e=new ns([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Vu,T,S=!1,A,b,m,M;if(g){T=g.getSpacedPoints(d),S=!0,u=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(d,ee),b=new P,m=new P,M=new P}u||(f=0,p=0,x=0,y=0);let U=o.extractPoints(c),C=U.shape,F=U.holes;!bi.isClockWise(C)&&(C=C.reverse());for(let ee=0,fe=F.length;ee<fe;ee++){let he=F[ee];bi.isClockWise(he)&&(F[ee]=he.reverse())}function N(ee){let he=10000000000000001e-36,Se=ee[0];for(let be=1;be<=ee.length;be++){let qe=be%ee.length,ue=ee[qe],et=ue.x-Se.x,it=ue.y-Se.y,at=et*et+it*it,L=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(Se.x),Math.abs(Se.y)),St=he*L*L;if(at<=St){ee.splice(qe,1),be--;continue}Se=ue}}N(C),F.forEach(N);let k=F.length,H=C;for(let ee=0;ee<k;ee++){let fe=F[ee];C=C.concat(fe)}function K(ee,fe,he){return fe||Ke("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(fe,he)}let G=C.length;function Q(ee,fe,he){let Se,be,qe,ue=ee.x-fe.x,et=ee.y-fe.y,it=he.x-ee.x,at=he.y-ee.y,L=ue*ue+et*et,St=ue*at-et*it;if(Math.abs(St)>Number.EPSILON){let tt=Math.sqrt(L),st=Math.sqrt(it*it+at*at),de=fe.x-et/tt,ct=fe.y+ue/tt,He=he.x-at/st,Xe=he.y+it/st,w=((He-de)*at-(Xe-ct)*it)/(ue*at-et*it);Se=de+ue*w-ee.x,be=ct+et*w-ee.y;let v=Se*Se+be*be;if(v<=2)return new Me(Se,be);qe=Math.sqrt(v/2)}else{let tt=!1;ue>Number.EPSILON?it>Number.EPSILON&&(tt=!0):ue<-Number.EPSILON?it<-Number.EPSILON&&(tt=!0):Math.sign(et)===Math.sign(at)&&(tt=!0),tt?(Se=-et,be=ue,qe=Math.sqrt(L)):(Se=ue,be=et,qe=Math.sqrt(L/2))}return new Me(Se/qe,be/qe)}let z=[];for(let ee=0,fe=H.length,he=fe-1,Se=ee+1;ee<fe;ee++,he++,Se++)he===fe&&(he=0),Se===fe&&(Se=0),z[ee]=Q(H[ee],H[he],H[Se]);let te=[],ge,Te=z.concat();for(let ee=0,fe=k;ee<fe;ee++){let he=F[ee];ge=[];for(let Se=0,be=he.length,qe=be-1,ue=Se+1;Se<be;Se++,qe++,ue++)qe===be&&(qe=0),ue===be&&(ue=0),ge[Se]=Q(he[Se],he[qe],he[ue]);te.push(ge),Te=Te.concat(ge)}let Ye;if(f===0)Ye=bi.triangulateShape(H,F);else{let ee=[],fe=[];for(let he=0;he<f;he++){let Se=he/f,be=p*Math.cos(Se*Math.PI/2),qe=x*Math.sin(Se*Math.PI/2)+y;for(let ue=0,et=H.length;ue<et;ue++){let it=K(H[ue],z[ue],qe);Oe(it.x,it.y,-be),Se===0&&ee.push(it)}for(let ue=0,et=k;ue<et;ue++){let it=F[ue];ge=te[ue];let at=[];for(let L=0,St=it.length;L<St;L++){let tt=K(it[L],ge[L],qe);Oe(tt.x,tt.y,-be),Se===0&&at.push(tt)}Se===0&&fe.push(at)}}Ye=bi.triangulateShape(ee,fe)}let Z=Ye.length,ye=x+y;for(let ee=0;ee<G;ee++){let fe=u?K(C[ee],Te[ee],ye):C[ee];S?(m.copy(A.normals[0]).multiplyScalar(fe.x),b.copy(A.binormals[0]).multiplyScalar(fe.y),M.copy(T[0]).add(m).add(b),Oe(M.x,M.y,M.z)):Oe(fe.x,fe.y,0)}for(let ee=1;ee<=d;ee++)for(let fe=0;fe<G;fe++){let he=u?K(C[fe],Te[fe],ye):C[fe];S?(m.copy(A.normals[ee]).multiplyScalar(he.x),b.copy(A.binormals[ee]).multiplyScalar(he.y),M.copy(T[ee]).add(m).add(b),Oe(M.x,M.y,M.z)):Oe(he.x,he.y,h/d*ee)}for(let ee=f-1;ee>=0;ee--){let fe=ee/f,he=p*Math.cos(fe*Math.PI/2),Se=x*Math.sin(fe*Math.PI/2)+y;for(let be=0,qe=H.length;be<qe;be++){let ue=K(H[be],z[be],Se);Oe(ue.x,ue.y,h+he)}for(let be=0,qe=F.length;be<qe;be++){let ue=F[be];ge=te[be];for(let et=0,it=ue.length;et<it;et++){let at=K(ue[et],ge[et],Se);S?Oe(at.x,at.y+T[d-1].y,T[d-1].x+he):Oe(at.x,at.y,h+he)}}}Le(),ke();function Le(){let ee=s.length/3;if(u){let fe=0,he=G*fe;for(let Se=0;Se<Z;Se++){let be=Ye[Se];pt(be[2]+he,be[1]+he,be[0]+he)}fe=d+f*2,he=G*fe;for(let Se=0;Se<Z;Se++){let be=Ye[Se];pt(be[0]+he,be[1]+he,be[2]+he)}}else{for(let fe=0;fe<Z;fe++){let he=Ye[fe];pt(he[2],he[1],he[0])}for(let fe=0;fe<Z;fe++){let he=Ye[fe];pt(he[0]+G*d,he[1]+G*d,he[2]+G*d)}}n.addGroup(ee,s.length/3-ee,0)}function ke(){let ee=s.length/3,fe=0;_e(H,fe),fe+=H.length;for(let he=0,Se=F.length;he<Se;he++){let be=F[he];_e(be,fe),fe+=be.length}n.addGroup(ee,s.length/3-ee,1)}function _e(ee,fe){let he=ee.length;for(;--he>=0;){let Se=he,be=he-1;be<0&&(be=ee.length-1);for(let qe=0,ue=d+f*2;qe<ue;qe++){let et=G*qe,it=G*(qe+1),at=fe+Se+et,L=fe+be+et,St=fe+be+it,tt=fe+Se+it;ze(at,L,St,tt)}}}function Oe(ee,fe,he){l.push(ee),l.push(fe),l.push(he)}function pt(ee,fe,he){Ze(ee),Ze(fe),Ze(he);let Se=s.length/3,be=E.generateTopUV(n,s,Se-3,Se-2,Se-1);We(be[0]),We(be[1]),We(be[2])}function ze(ee,fe,he,Se){Ze(ee),Ze(fe),Ze(Se),Ze(fe),Ze(he),Ze(Se);let be=s.length/3,qe=E.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);We(qe[0]),We(qe[1]),We(qe[3]),We(qe[1]),We(qe[2]),We(qe[3])}function Ze(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function We(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wu(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ma[s.type]().fromJSON(s)),new i(n,e.options)}},Vu={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],h=e[n*3+2],u=e[s*3],p=e[s*3+1],x=e[s*3+2],y=e[r*3],f=e[r*3+1],g=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-h),new Me(u,1-x),new Me(y,1-g)]:[new Me(o,1-l),new Me(d,1-h),new Me(p,1-x),new Me(f,1-g)]}};function Wu(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tr=class i extends on{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=e/o,u=t/l,p=[],x=[],y=[],f=[];for(let g=0;g<d;g++){let E=g*u-a;for(let T=0;T<c;T++){let S=T*h-r;x.push(S,-E,0),y.push(0,0,1),f.push(T/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<o;E++){let T=E+c*g,S=E+c*(g+1),A=E+1+c*(g+1),b=E+1+c*g;p.push(T,S,b),p.push(S,A,b)}this.setIndex(p),this.setAttribute("position",new wt(x,3)),this.setAttribute("normal",new wt(y,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ss=class i extends on{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],d=[],h=e,u=(t-e)/s,p=new P,x=new Me;for(let y=0;y<=s;y++){for(let f=0;f<=n;f++){let g=r+f/n*a;p.x=h*Math.cos(g),p.y=h*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,d.push(x.x,x.y)}h+=u}for(let y=0;y<s;y++){let f=y*(n+1);for(let g=0;g<n;g++){let E=g+f,T=E,S=E+n+1,A=E+n+2,b=E+1;o.push(T,S,b),o.push(S,A,b)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Yn=class i extends on{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],h=[],u=new P,p=new P,x=new P;for(let y=0;y<=n;y++){let f=a+y/n*o;for(let g=0;g<=s;g++){let E=g/s*r;p.x=(e+t*Math.cos(f))*Math.cos(E),p.y=(e+t*Math.cos(f))*Math.sin(E),p.z=t*Math.sin(f),c.push(p.x,p.y,p.z),u.x=e*Math.cos(E),u.y=e*Math.sin(E),x.subVectors(p,u).normalize(),d.push(x.x,x.y,x.z),h.push(g/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let f=1;f<=s;f++){let g=(s+1)*y+f-1,E=(s+1)*(y-1)+f-1,T=(s+1)*(y-1)+f,S=(s+1)*y+f;l.push(g,E,S),l.push(E,T,S)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Ei=class i extends on{constructor(e=new Ys(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new Me,d=new P,h=[],u=[],p=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(p,2));function y(){for(let T=0;T<t;T++)f(T);f(r===!1?t:0),E(),g()}function f(T){d=e.getPointAt(T/t,d);let S=a.normals[T],A=a.binormals[T];for(let b=0;b<=s;b++){let m=b/s*Math.PI*2,M=Math.sin(m),U=-Math.cos(m);l.x=U*S.x+M*A.x,l.y=U*S.y+M*A.y,l.z=U*S.z+M*A.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=t;T++)for(let S=1;S<=s;S++){let A=(s+1)*(T-1)+(S-1),b=(s+1)*T+(S-1),m=(s+1)*T+S,M=(s+1)*(T-1)+S;x.push(A,b,M),x.push(b,m,M)}}function E(){for(let T=0;T<=t;T++)for(let S=0;S<=s;S++)c.x=T/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Li(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hc(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Li(i[t]);for(let s in n)e[s]=n[s]}return e}function Hc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Bd={clone:Li,merge:Jt},$u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=Xu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ea=class extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_r,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nr=class extends $n{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_r,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pt,this.combine=ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ta=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ri=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends ri{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ul:r=e,o=2*t-n;break;case fl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ul:a=e,l=2*n-t;break;case fl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),y=x*x,f=y*x,g=-u*f+2*u*y-u*x,E=(1+u)*f+(-1.5-2*u)*y+(-.5+u)*x+1,T=(-1-p)*f+(1.5+p)*y+.5*x,S=p*f-p*y;for(let A=0;A!==o;++A)r[A]=g*a[d+A]+E*a[c+A]+T*a[l+A]+S*a[h+A];return r}},Ra=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}},Ia=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends ri{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let x=(n-t)/(s-t),y=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*y+a[l+f]*x;return r}let u=o*2,p=e-1;for(let x=0;x!==o;++x){let y=a[c+x],f=a[l+x],g=p*u+x*2,E=h[g],T=h[g+1],S=e*u+x*2,A=d[S],b=d[S+1],m=Zu(n,t,E,A,s);r[x]=kd(m,y,T,b,f)}return r}};function kd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Zu(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=kd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yu(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xi(t,this.TimeBufferType),this.values=Xi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xi(e.times,Array),values:Xi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ea(e.settings)&&(n.settings={inTangents:Xi(e.settings.inTangents,Array),outTangents:Xi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Is:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break;case dl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ea(this.settings)&&(Gc(this.settings.inTangents,e),Gc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ea(this.settings)&&(Vc(this.settings.inTangents,e),Vc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Oh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let x=0;x!==n;++x){let y=t[h+x];if(y!==t[u+x]||y!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=pa;var ai=class extends cn{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Is;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="color";var Da=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="number";var Na=class extends ri{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},ir=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends cn{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Is;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends cn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="vector";var Fa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zd=new Fa,Oa=class{constructor(e){this.manager=e!==void 0?e:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sr=class extends rs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cl=new yt,Wc=new P,Xc=new P,rr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ii,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wc),Xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ji||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ta=new P,na=new Ln,An=new P,ar=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,An.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ta,na,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,An.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ti=new P,$c=new Me,qc=new Me,Yt=class extends ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ji*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,$c,qc),t.subVectors(qc,$c)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var xl=class extends rr{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},Ti=class extends rs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},or=class extends ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vl=class extends rr{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new vl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $i=-90,qi=1,os=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt($i,qi,e,t);s.layers=this.layers,this.add(s);let r=new Yt($i,qi,e,t);r.layers=this.layers,this.add(r);let a=new Yt($i,qi,e,t);a.layers=this.layers,this.add(a);let o=new Yt($i,qi,e,t);o.layers=this.layers,this.add(o);let l=new Yt($i,qi,e,t);l.layers=this.layers,this.add(l);let c=new Yt($i,qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ba=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jl="\\[\\]\\.:\\/",Ju=new RegExp("["+Jl+"]","g"),Kl="[^"+Jl+"]",Ku="[^"+Jl.replace("\\.","")+"]",ju=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Qu=/(WCOD+)?/.source.replace("WCOD",Ku),ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),nf=new RegExp("^"+ju+Qu+ef+tf+"$"),sf=["material","materials","bones","map"],ia=["__proto__","constructor","prototype"],_l=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ju,"")}static parseTrackName(e){let t=nf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(ia.includes(n)||ia.includes(t.objectIndex)||ia.includes(s)||ia.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=_l;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nx=new Float32Array(1);var lr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var yl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function jl(i,e,t,n){let s=rf(n);switch(t){case kl:return i*e;case Wa:return i*e/s.components*s.byteLength;case Xa:return i*e/s.components*s.byteLength;case di:return i*e*2/s.components*s.byteLength;case $a:return i*e*2/s.components*s.byteLength;case zl:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case qa:return i*e*4/s.components*s.byteLength;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case Ja:return Math.max(i,8)*Math.max(e,8)/2;case ja:case Qa:case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eo:case xr:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _o:case yo:case bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case So:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vr:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rf(i){switch(i){case tn:case Ul:return{byteLength:1,components:1};case ds:case Fl:case Mn:return{byteLength:2,components:1};case Ga:case Va:return{byteLength:2,components:4};case Sn:case Ha:case hn:return{byteLength:4,components:1};case Ol:case Bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function of(i){let e=new WeakMap;function t(l,c){let d=l.array,h=l.usage,u=d.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,d,h),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,d){let h=c.array,u=c.updateRanges;if(i.bindBuffer(d,l),u.length===0)i.bufferSubData(d,0,h);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let y=u[p],f=u[x];f.start<=y.start+y.count+1?y.count=Math.max(y.count,f.start+f.count-y.start):(++p,u[p]=f)}u.length=p+1;for(let x=0,y=u.length;x<y;x++){let f=u[x];i.bufferSubData(d,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cf=`#ifdef USE_ALPHAHASH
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
#endif`,df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Sf=`#ifdef USE_BUMPMAP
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Pf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Lf=`vec3 transformedNormal = objectNormal;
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
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Qf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,rp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ap=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,$p=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,wm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rm=`#define PHONG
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
}`,Im=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Dm=`#define TOON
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
}`,Nm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Um=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,km=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:lf,alphahash_pars_fragment:cf,alphamap_fragment:df,alphamap_pars_fragment:hf,alphatest_fragment:uf,alphatest_pars_fragment:ff,aomap_fragment:pf,aomap_pars_fragment:mf,batching_pars_vertex:gf,batching_vertex:xf,begin_vertex:vf,beginnormal_vertex:_f,bsdfs:yf,iridescence_fragment:bf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:wf,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Tf,color_fragment:Af,color_pars_fragment:Cf,color_pars_vertex:Rf,color_vertex:If,common:Pf,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Df,displacementmap_vertex:Nf,emissivemap_fragment:Uf,emissivemap_pars_fragment:Ff,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:kf,envmap_common_pars_fragment:zf,envmap_pars_fragment:Hf,envmap_pars_vertex:Gf,envmap_physical_pars_fragment:Qf,envmap_vertex:Vf,fog_vertex:Wf,fog_pars_vertex:Xf,fog_fragment:$f,fog_pars_fragment:qf,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:Zf,lights_lambert_fragment:Jf,lights_lambert_pars_fragment:Kf,lights_pars_begin:jf,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:lp,lightprobes_pars_fragment:cp,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:_p,morphinstance_vertex:yp,morphcolor_vertex:bp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Mp,morphtarget_vertex:wp,normal_fragment_begin:Ep,normal_fragment_maps:Tp,normal_pars_fragment:Ap,normal_pars_vertex:Cp,normal_vertex:Rp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Np,opaque_fragment:Up,packing:Fp,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:kp,dithering_pars_fragment:zp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:$p,skinbase_vertex:qp,skinning_pars_vertex:Yp,skinning_vertex:Zp,skinnormal_vertex:Jp,specularmap_fragment:Kp,specularmap_pars_fragment:jp,tonemapping_fragment:Qp,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:am,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:dm,cube_vert:hm,cube_frag:um,depth_vert:fm,depth_frag:pm,distance_vert:mm,distance_frag:gm,equirect_vert:xm,equirect_frag:vm,linedashed_vert:_m,linedashed_frag:ym,meshbasic_vert:bm,meshbasic_frag:Sm,meshlambert_vert:Mm,meshlambert_frag:wm,meshmatcap_vert:Em,meshmatcap_frag:Tm,meshnormal_vert:Am,meshnormal_frag:Cm,meshphong_vert:Rm,meshphong_frag:Im,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Nm,points_vert:Um,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:km,sprite_frag:zm},wr=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mt(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Ai});r.uniforms.tEquirect.value=t;let a=new Ce(s,r),o=t.minFilter;return t.minFilter===Ri&&(t.minFilter=Qt),new os(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ao=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new os(1,10,null),this._boxMesh=new Ce(new mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Zn||e.mapping===ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Co(i,e,t){return new wr(i,{minFilter:Ri,generateMipmaps:e,type:Mn,colorSpace:Ps,depthBuffer:t})}function fs(i,e,t){return new Nn({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Vt,blending:Ai,depthTest:!1,depthWrite:!1})}function Hd(i){return fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gd(i){return fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hm=256,Vd=256,Gm=512,tc=class{constructor(e){this._cubeMapGenerator=new Ao(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yr(6/r),16),Hm),o=Math.min(2*a,Vd),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Co(a,!1,!1),n.texture.minFilter=Qt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vm());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Zn||e.mapping===ci?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yr(s),Vd),Gm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Co(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Vm(){return fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Re={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Bn={basic:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Jt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Jt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new lt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Jt([Re.points,Re.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Jt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Jt([Re.common,Re.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Jt([Re.sprite,Re.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Jt([Re.common,Re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Jt([Re.lights,Re.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Bn.physical={uniforms:Jt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Eo={r:0,b:0,g:0},Wm=new yt,ch=new nt;ch.set(-1,0,0,0,1,0,0,0,1);function Xm(i,e,t,n,s,r){let a=new lt(0),o=s===!0?0:1,l,c,d=null,h=0,u=null,p=new WeakMap,x=null;function y(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Zn||m===ci||m===hr||m===ur)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(A):b=e.get(b)}return b}function f(A){let b=A.background,m=p.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(A,m));let M=A.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==M){let U=b.image;if(!(U&&(b.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;x===null&&(x=new tc(i)),m.renderTarget=x.fromTexture(b,M,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function g(A){let b=!1,m=y(A);m===null?T(a,o):m&&m.isColor&&(T(m,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(A,b){let m=y(b);m&&m.isCubeTexture?(c===void 0&&(c=new Ce(new mt(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Li(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,U,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ch),c.material.toneMapped=ft.getTransfer(m.colorSpace)!==vt,(d!==m||h!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=m,h=m.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ce(new tr(2,2),new Nn({name:"BackgroundMaterial",uniforms:Li(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ft.getTransfer(m.colorSpace)!==vt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||h!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=m,h=m.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,b){A.getRGB(Eo,Zl(i)),t.buffers.color.setClear(Eo.r,Eo.g,Eo.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:g,addToRenderList:E,dispose:S}}function $m(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,B,N,k,H){let K=!1,G=h(F,k,N,B);r!==G&&(r=G,c(r.object)),K=p(F,k,N,H),K&&x(F,k,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(F,B,N,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function d(F){return i.deleteVertexArray(F)}function h(F,B,N,k){let H=k.wireframe===!0,K=n[B.id];K===void 0&&(K={},n[B.id]=K);let G=F.isInstancedMesh===!0?F.id:0,Q=K[G];Q===void 0&&(Q={},K[G]=Q);let z=Q[N.id];z===void 0&&(z={},Q[N.id]=z);let te=z[H];return te===void 0&&(te=u(l()),z[H]=te),te}function u(F){let B=[],N=[],k=[];for(let H=0;H<t;H++)B[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:k,object:F,attributes:{},index:null}}function p(F,B,N,k){let H=r.attributes,K=B.attributes,G=0,Q=N.getAttributes();for(let z in Q)if(Q[z].location>=0){let ge=H[z],Te=K[z];if(Te===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(Te=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(Te=F.instanceColor)),ge===void 0||ge.attribute!==Te||Te&&ge.data!==Te.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function x(F,B,N,k){let H={},K=B.attributes,G=0,Q=N.getAttributes();for(let z in Q)if(Q[z].location>=0){let ge=K[z];ge===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(ge=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(ge=F.instanceColor));let Te={};Te.attribute=ge,ge&&ge.data&&(Te.data=ge.data),H[z]=Te,G++}r.attributes=H,r.attributesNum=G,r.index=k}function y(){let F=r.newAttributes;for(let B=0,N=F.length;B<N;B++)F[B]=0}function f(F){g(F,0)}function g(F,B){let N=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;N[F]=1,k[F]===0&&(i.enableVertexAttribArray(F),k[F]=1),H[F]!==B&&(i.vertexAttribDivisor(F,B),H[F]=B)}function E(){let F=r.newAttributes,B=r.enabledAttributes;for(let N=0,k=B.length;N<k;N++)B[N]!==F[N]&&(i.disableVertexAttribArray(N),B[N]=0)}function T(F,B,N,k,H,K,G){G===!0?i.vertexAttribIPointer(F,B,N,H,K):i.vertexAttribPointer(F,B,N,k,H,K)}function S(F,B,N,k){y();let H=k.attributes,K=N.getAttributes(),G=B.defaultAttributeValues;for(let Q in K){let z=K[Q];if(z.location>=0){let te=H[Q];if(te===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){let ge=te.normalized,Te=te.itemSize,Ye=e.get(te);if(Ye===void 0)continue;let Z=Ye.buffer,ye=Ye.type,Le=Ye.bytesPerElement,ke=ye===i.INT||ye===i.UNSIGNED_INT||te.gpuType===Ha;if(te.isInterleavedBufferAttribute){let _e=te.data,Oe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,pt=te.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ze=0;ze<z.locationSize;ze++)g(z.location+ze,_e.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ze=0;ze<z.locationSize;ze++)f(z.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ze=0;ze<z.locationSize;ze++)T(z.location+ze,Te/z.locationSize,ye,ge,Oe*Le,(pt+Te/z.locationSize*ze)*Le,ke)}else{if(te.isInstancedBufferAttribute){for(let _e=0;_e<z.locationSize;_e++)g(z.location+_e,te.meshPerAttribute);F.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let _e=0;_e<z.locationSize;_e++)f(z.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _e=0;_e<z.locationSize;_e++)T(z.location+_e,Te/z.locationSize,ye,ge,Te*Le,Te/z.locationSize*_e*Le,ke)}}else if(G!==void 0){let ge=G[Q];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(z.location,ge);break;case 3:i.vertexAttrib3fv(z.location,ge);break;case 4:i.vertexAttrib4fv(z.location,ge);break;default:i.vertexAttrib1fv(z.location,ge)}}}}E()}function A(){U();for(let F in n){let B=n[F];for(let N in B){let k=B[N];for(let H in k){let K=k[H];for(let G in K)d(K[G].object),delete K[G];delete k[H]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let N in B){let k=B[N];for(let H in k){let K=k[H];for(let G in K)d(K[G].object),delete K[G];delete k[H]}}delete n[F.id]}function m(F){for(let B in n){let N=n[B];for(let k in N){let H=N[k];if(H[F.id]===void 0)continue;let K=H[F.id];for(let G in K)d(K[G].object),delete K[G];delete H[F.id]}}}function M(F){for(let B in n){let N=n[B],k=F.isInstancedMesh===!0?F.id:0,H=N[k];if(H!==void 0){for(let K in H){let G=H[K];for(let Q in G)d(G[Q].object),delete G[Q];delete H[K]}delete N[k],Object.keys(N).length===0&&delete n[B]}}}function U(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:f,disableUnusedAttributes:E}}function qm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==wn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==tn&&m!==hn&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Je("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:S,maxSamples:A,samples:b}}function Zm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new _n,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){let x=h.clippingPlanes,y=h.clipIntersection,f=h.clipShadows,g=i.get(h);if(!s||x===null||x.length===0||r&&!f)r?d(null):c();else{let E=r?0:n,T=E*4,S=g.clippingState||null;l.value=S,S=d(x,u,T,p);for(let A=0;A!==T;++A)S[A]=t[A];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,p,x){let y=h!==null?h.length:0,f=null;if(y!==0){if(f=l.value,x!==!0||f===null){let g=p+y*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(f===null||f.length<g)&&(f=new Float32Array(g));for(let T=0,S=p;T!==y;++T,S+=4)a.copy(h[T]).applyMatrix4(E,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var Wd=256,Jm=3,Km=20,dh=256,hh=16,jm=3,Qm=new P,eg=new lt,us=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ao(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(eg));let f=new os(n,s,d);return f.position.copy(o),f.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Wd,yr(e))}_fromTexture(e,t){e.mapping===Zn||e.mapping===ci?this._setSize(e.image.length===0?Wd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Co(e,!1,!1),n=Math.log2(e)-Jm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Co(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tg(),this._integrationMaterial=ng());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(dh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function tg(){return fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ng(){return fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ig(){return fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Km}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===hr||p===ur)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new wr(x.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===hr||p===ur,y=p===Zn||p===ci;if(x||y){let f=t.get(u),g=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new us(i)),f=x?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{let E=u.image;return x&&E&&E.height>0||y&&E&&l(E)?(n===null&&(n=new us(i)),f=x?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",d),f.texture):null}}}return u}function o(u,p){return p===hr?u.mapping=Zn:p===ur&&(u.mapping=ci),u}function l(u){let p=0,x=6;for(let y=0;y<x;y++)u[y]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function rg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rn("WebGLRenderer: "+n+" extension not supported."),s}}}function ag(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function d(x){let y=x.attributes;for(let f in y)e.update(y[f],i.ARRAY_BUFFER)}function h(x){let y=x.index,f=x.attributes.position,g=0;if(f===void 0)return;let E=y!==null?y.count:f.count-1,T=f.count>=65535?Bs:Os,S=new T(Math.ceil(E/3)*6,1),A=S.array;if(y!==null){let m=y.array;g=y.version;for(let M=0,U=0;M<E;M+=3){let C=m[M+0],F=m[M+1],B=m[M+2];A[U++]=C,A[U++]=F,A[U++]=F,A[U++]=B,A[U++]=B,A[U++]=C}}else{g=f.version;for(let m=0,M=0;m<E;m+=3){let U=m+0,C=m+1,F=m+2;A[M++]=U,A[M++]=C,A[M++]=C,A[M++]=F,A[M++]=F,A[M++]=U}}S.version=g;let b=r.get(x);b&&e.remove(b),r.set(x,S)}function u(x){let y=r.get(x);if(y){let f=x.index;f!==null&&y.version<f.version&&h(x)}else h(x);return r.get(x)}function p(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:d,getWireframeAttribute:u,dispose:p}}function og(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function c(h,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,h*a,p),t.update(u,n,p))}function d(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,p);let y=0;for(let f=0;f<p;f++)y+=u[f];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function lg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,e,t){let n=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let U=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],T=0;p===!0&&(T=1),x===!0&&(T=2),y===!0&&(T=3);let S=o.attributes.position.count*T,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*A*4*h),m=new Ns(b,S,A,h);m.type=hn,m.needsUpdate=!0;let M=T*4;for(let C=0;C<h;C++){let F=f[C],B=g[C],N=E[C],k=S*A*4*C;for(let H=0;H<F.count;H++){let K=H*M;p===!0&&(s.fromBufferAttribute(F,H),b[k+K+0]=s.x,b[k+K+1]=s.y,b[k+K+2]=s.z,b[k+K+3]=0),x===!0&&(s.fromBufferAttribute(B,H),b[k+K+4]=s.x,b[k+K+5]=s.y,b[k+K+6]=s.z,b[k+K+7]=0),y===!0&&(s.fromBufferAttribute(N,H),b[k+K+8]=s.x,b[k+K+9]=s.y,b[k+K+10]=s.z,b[k+K+11]=N.itemSize===4?s.w:1)}}u={count:h,texture:m,size:new Me(S,A)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dg(i,e,t,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var hg={[Al]:"LINEAR_TONE_MAPPING",[Cl]:"REINHARD_TONE_MAPPING",[Rl]:"CINEON_TONE_MAPPING",[dr]:"ACES_FILMIC_TONE_MAPPING",[Pl]:"AGX_TONE_MAPPING",[Ll]:"NEUTRAL_TONE_MAPPING",[Il]:"CUSTOM_TONE_MAPPING"};function ug(i,e,t,n,s,r){let a=new an(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new on;d.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new wt([0,2,0,0,2,0],2));let h=new Ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ce(d,h),p=new or(-1,1,1,-1,0,1),x=null,y=null,f=!1,g,E=null,T=[],S=!1,A=performance.now();this.setSize=function(b,m){a.setSize(b,m),o!==null&&o.setSize(b,m),l!==null&&l.setSize(b,m);for(let M=0;M<T.length;M++){let U=T[M];U.setSize&&U.setSize(b,m)}},this.setEffects=function(b){T=b,S=T.length>0&&T[0].isRenderPass===!0;let m=a.width,M=a.height;T.length>0&&o===null&&(o=new an(m,M,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new an(m,M,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&T.some(C=>C.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new qn(m,M),r===!0&&(c.format=Fn,c.type=Ii)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let C=0;C<T.length;C++){let F=T[C];F.setSize&&F.setSize(m,M),U&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,m){if(f||b.toneMapping===Un&&T.length===0)return!1;if(E=m,m!==null){let M=m.width,U=m.height;(a.width!==M||a.height!==U)&&this.setSize(M,U)}return S===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Un,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=g,f=!0;let m=performance.now(),M=(m-A)/1e3;A=m;let U=a,C=o;for(let F=0;F<T.length;F++){let B=T[F];B.enabled!==!1&&(B.render(b,C,U,M),B.needsSwap!==!1&&(U=C,C=C===o?l:o))}if(x!==b.outputColorSpace||y!==b.toneMapping){x=b.outputColorSpace,y=b.toneMapping,h.defines={},ft.getTransfer(x)===vt&&(h.defines.SRGB_TRANSFER="");let F=hg[y];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=U.texture,b.setRenderTarget(E),b.render(u,p),E=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var uh=new en,fh=new qn(1,1),ph=new Vs(1),mh=new Ns,gh=new xa,xh=new Gs,Xd=[],$d=[],qd=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Io(i,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Zd.set(n),i.uniformMatrix2fv(this.addr,!1,Zd),kt(t,n)}}function vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),kt(t,n)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;qd.set(n),i.uniformMatrix4fv(this.addr,!1,qd),kt(t,n)}}function yg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Po(i){return i.version===0&&(i.compareFunction=Vl,i.needsUpdate=!0),i}function Cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Po(fh):r=uh,t.setTexture2D(e||r,s)}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gh,s)}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Po(ph):r=xh,t.setTextureCube(e||r,s)}function Pg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mh,s)}function Lg(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return vg;case 35676:return _g;case 5124:case 35670:return yg;case 35667:case 35671:return bg;case 35668:case 35672:return Sg;case 35669:case 35673:return Mg;case 5125:return wg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Pg}}function Dg(i,e){i.uniform1fv(this.addr,e)}function Ng(i,e){let t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function Ug(i,e){let t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function Fg(i,e){let t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function Og(i,e){let t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bg(i,e){let t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kg(i,e){let t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zg(i,e){i.uniform1iv(this.addr,e)}function Hg(i,e){i.uniform2iv(this.addr,e)}function Gg(i,e){i.uniform3iv(this.addr,e)}function Vg(i,e){i.uniform4iv(this.addr,e)}function Wg(i,e){i.uniform1uiv(this.addr,e)}function Xg(i,e){i.uniform2uiv(this.addr,e)}function $g(i,e){i.uniform3uiv(this.addr,e)}function qg(i,e){i.uniform4uiv(this.addr,e)}function Yg(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Po(fh):a=uh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Zg(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gh,r[a])}function Jg(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Po(ph):a=xh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Kg(i,e,t){let n=this.cache,s=e.length,r=Io(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mh,r[a])}function jg(i){switch(i){case 5126:return Dg;case 35664:return Ng;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return Bg;case 35676:return kg;case 5124:case 35670:return zg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return $g;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}var nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lg(t.type)}},ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function Jd(i,e){i.seq.push(e),i.map[e.id]=e}function Qg(i,e,t){let n=i.name,s=n.length;for(Ql.lastIndex=0;;){let r=Ql.exec(n),a=Ql.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jd(t,c===void 0?new nc(o,i,e):new ic(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new sc(o),Jd(t,h)),t=h}}}var hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Qg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var e0=37297,t0=0;function n0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var jd=new nt;function i0(i){ft._getMatrix(jd,ft.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Ls:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+n0(i.getShaderSource(e),o)}else return r}function s0(i,e){let t=i0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r0={[Al]:"Linear",[Cl]:"Reinhard",[Rl]:"Cineon",[dr]:"ACESFilmic",[Pl]:"AgX",[Ll]:"Neutral",[Il]:"Custom"};function a0(i,e){let t=r0[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var To=new P;function o0(){ft.getLuminanceCoefficients(To);let i=To.x.toFixed(4),e=To.y.toFixed(4),t=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function c0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Mr(i){return i!==""}function eh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function th(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h0=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(h0,u0)}function u0(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rc(t)}var f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nh(i){return i.replace(f0,p0)}function p0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ih(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var m0={[cr]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function g0(i){return m0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x0={[ci]:"ENVMAP_MODE_REFRACTION"};function v0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _0={[ka]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function y0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_0[i.combine]||"ENVMAP_BLENDING_NONE"}function b0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=g0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=v0(t),h=y0(t),u=l0(t),p=c0(r),x=s.createProgram(),y,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),f.length>0&&(f+=`
`)):(y=[ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),f=[ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?rt.tonemapping_pars_fragment:"",t.toneMapping!==Un?a0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,s0("linearToOutputTexel",t.outputColorSpace),o0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),a=rc(a),a=eh(a,t),a=th(a,t),o=rc(o),o=eh(o,t),o=th(o,t),a=nh(a),o=nh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let E=g+y+a,T=g+f+o,S=Kd(s,s.VERTEX_SHADER,E),A=Kd(s,s.FRAGMENT_SHADER,T);s.attachShader(x,S),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(A)||"",k=F.trim(),H=B.trim(),K=N.trim(),G=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,A);else{let z=Qd(s,S,"vertex"),te=Qd(s,A,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+z+`
`+te)}else k!==""?Je("WebGLProgram: Program Info Log:",k):(H===""||K==="")&&(Q=!1);Q&&(C.diagnostics={runnable:G,programLog:k,vertexShader:{log:H,prefix:y},fragmentShader:{log:K,prefix:f}})}s.deleteShader(S),s.deleteShader(A),m=new hs(s,x),M=d0(s,x)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(x,e0)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=A,this}var S0=0,ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oc(e),t.set(e,n)),n}},oc=class{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}};function M0(i){return i===di||i===xr||i===vr}function w0(i,e,t,n,s,r){let a=new Us,o=new ac,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,M,U,C,F,B){let N=C.fog,k=F.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=e.get(m.envMap||H,K),Q=u[m.type],z=n.precision;m.precision!==null&&(z=n.getMaxPrecision(m.precision),z!==m.precision&&Je("WebGLProgram.getParameters:",m.precision,"not supported, using",z,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ge=te!==void 0?te.length:0,Te=0;k.morphAttributes.position!==void 0&&(Te=1),k.morphAttributes.normal!==void 0&&(Te=2),k.morphAttributes.color!==void 0&&(Te=3);let Ye,Z,ye,Le;if(Q){let oe=Bn[Q];Ye=oe.vertexShader,Z=oe.fragmentShader}else{Ye=m.vertexShader,Z=m.fragmentShader;let oe=o.getVertexShaderStage(m),Ne=o.getFragmentShaderStage(m);o.update(m,oe,Ne),ye=oe.id,Le=Ne.id}let ke=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Oe=F.isInstancedMesh===!0,pt=F.isBatchedMesh===!0,ze=!!m.map,Ze=!!m.matcap,We=!!G,ee=We&&G.isPMREMTexture===!0,fe=!!m.aoMap,he=!!m.lightMap,Se=!!m.bumpMap&&m.wireframe===!1,be=!!m.normalMap,qe=!!m.displacementMap,ue=!!m.emissiveMap,et=!!m.metalnessMap,it=!!m.roughnessMap,at=m.anisotropy>0,L=m.clearcoat>0,St=m.diffuseRoughness>0,tt=m.dispersion>0,st=m.retroreflectivity>0,de=m.iridescence>0,ct=m.sheen>0,He=m.transmission>0,Xe=at&&!!m.anisotropyMap,w=L&&!!m.clearcoatMap,v=L&&!!m.clearcoatNormalMap,O=L&&!!m.clearcoatRoughnessMap,re=St&&!!m.diffuseRoughnessMap,j=de&&!!m.iridescenceMap,le=de&&!!m.iridescenceThicknessMap,pe=ct&&!!m.sheenColorMap,J=ct&&!!m.sheenRoughnessMap,Y=!!m.specularMap,me=!!m.specularColorMap,Pe=!!m.specularIntensityMap,R=He&&!!m.transmissionMap,$=He&&!!m.thicknessMap,ne=!!m.gradientMap,ce=!!m.alphaMap,ve=m.alphaTest>0,xe=!!m.alphaHash,Ve=!!m.extensions,ae=Un;m.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ae=i.toneMapping);let se=ee?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ie={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:Ye,fragmentShader:Z,defines:m.defines,customVertexShaderID:ye,customFragmentShaderID:Le,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:z,batching:pt,batchingColor:pt&&F._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&F.instanceColor!==null,instancingMorph:Oe&&F.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ze,matcap:Ze,envMap:We,envMapMode:We&&G.mapping,envMapPMREM:ee,envMapMaxLod:ee?se.length-1:null,envMapSize:ee?se[0].width:null,aoMap:fe,lightMap:he,bumpMap:Se,normalMap:be,displacementMap:qe,emissiveMap:ue,normalMapObjectSpace:be&&m.normalMapType===_d,normalMapTangentSpace:be&&m.normalMapType===_r,packedNormalMap:be&&m.normalMapType===_r&&M0(m.normalMap.format),metalnessMap:et,roughnessMap:it,anisotropy:at,anisotropyMap:Xe,clearcoat:L,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:O,diffuseRoughness:St,diffuseRoughnessMap:re,dispersion:tt,retroreflection:st,iridescence:de,iridescenceMap:j,iridescenceThicknessMap:le,sheen:ct,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:Y,specularColorMap:me,specularIntensityMap:Pe,transmission:He,transmissionMap:R,thicknessMap:$,gradientMap:ne,opaque:m.transparent===!1&&m.blending===cs&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:ve,alphaHash:xe,combine:m.combine,mapUv:ze&&p(m.map.channel),aoMapUv:fe&&p(m.aoMap.channel),lightMapUv:he&&p(m.lightMap.channel),bumpMapUv:Se&&p(m.bumpMap.channel),normalMapUv:be&&p(m.normalMap.channel),displacementMapUv:qe&&p(m.displacementMap.channel),emissiveMapUv:ue&&p(m.emissiveMap.channel),metalnessMapUv:et&&p(m.metalnessMap.channel),roughnessMapUv:it&&p(m.roughnessMap.channel),anisotropyMapUv:Xe&&p(m.anisotropyMap.channel),clearcoatMapUv:w&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(m.sheenRoughnessMap.channel),specularMapUv:Y&&p(m.specularMap.channel),specularColorMapUv:me&&p(m.specularColorMap.channel),specularIntensityMapUv:Pe&&p(m.specularIntensityMap.channel),transmissionMapUv:R&&p(m.transmissionMap.channel),thicknessMapUv:$&&p(m.thicknessMap.channel),alphaMapUv:ce&&p(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(be||at),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(ze||ce),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&be===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Te,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(oe=>oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:ze&&m.map.isVideoTexture===!0&&ft.getTransfer(m.map.colorSpace)===vt,decodeVideoTextureEmissive:ue&&m.emissiveMap.isVideoTexture===!0&&ft.getTransfer(m.emissiveMap.colorSpace)===vt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===dn,flipSided:m.side===Vt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ve&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&m.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function y(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let U in m.defines)M.push(U),M.push(m.defines[U]);return m.isRawShaderMaterial===!1&&(f(M,m),g(M,m)),M.push(m.customProgramCacheKey),M.join()}function f(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function g(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function E(m){let M=u[m.type],U;if(M){let C=Bn[M];U=Bd.clone(C.uniforms)}else U=m.uniforms;return U}function T(m,M){let U=d.get(M);return U!==void 0?++U.usedTimes:(U=new b0(i,M,m,s),c.push(U),d.set(M,U)),U}function S(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),d.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:E,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:b}}function E0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,y,f,g){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:g},i[e]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=x,E.materialVariant=a(u),E.groupOrder=y,E.renderOrder=u.renderOrder,E.z=f,E.group=g),e++,E}function l(u,p,x,y,f,g,E){E.reversedDepth===!0&&(f=-f);let T=o(u,p,x,y,f,g);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):t.push(T)}function c(u,p,x,y,f,g){let E=o(u,p,x,y,f,g);x.transmission>0?n.unshift(E):x.transparent===!0?s.unshift(E):t.unshift(E)}function d(u,p){t.length>1&&t.sort(u||T0),n.length>1&&n.sort(p||sh),s.length>1&&s.sort(p||sh)}function h(){for(let u=e,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function A0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rh,i.set(n,[a])):s>=r.length?(a=new rh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function C0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new lt};break;case"SpotLight":t={position:new P,direction:new P,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function R0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var I0=0;function P0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function L0(i){let e=new C0,t=R0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new yt,a=new yt;function o(c){let d=0,h=0,u=0,p=0,x=0,y=0,f=0,g=0,E=0,T=0,S=0,A=0,b=0,m=0,M=0,U=0;c.sort(P0);for(let F=0,B=c.length;F<B;F++){let N=c[F],k=N.color,H=N.intensity,K=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===di?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=k.r*H,h+=k.g*H,u+=k.b*H;else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,te=t.get(N);te.shadowIntensity=z.intensity,te.shadowBias=z.bias,te.shadowNormalBias=z.normalBias,te.shadowRadius=z.radius,te.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[x]=te,n.sunShadowMap[x]=G;let ge=z.getViewportCount();for(let Te=0;Te<ge;Te++)n.sunShadowMatrix[y+Te]=z.getMatrix(Te),n.sunShadowCascade[y+Te]=z._cascadeData[Te];y+=ge,x++}n.sun[p]=Q,p++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let z=N.shadow,te=t.get(N);te.shadowIntensity=z.intensity,te.shadowBias=z.bias,te.shadowNormalBias=z.normalBias,te.shadowRadius=z.radius,te.shadowMapSize=z.mapSize,n.directionalShadow[f]=te,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=N.shadow.matrix,A++}n.directional[f]=Q,f++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(k).multiplyScalar(H),Q.distance=K,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,n.spot[E]=Q;let z=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,z.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[E]=z.matrix,N.castShadow){let te=t.get(N);te.shadowIntensity=z.intensity,te.shadowBias=z.bias,te.shadowNormalBias=z.normalBias,te.shadowRadius=z.radius,te.shadowMapSize=z.mapSize,n.spotShadow[E]=te,n.spotShadowMap[E]=G,m++}E++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(k).multiplyScalar(H),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),n.rectArea[T]=Q,T++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let z=N.shadow,te=t.get(N);te.shadowIntensity=z.intensity,te.shadowBias=z.bias,te.shadowNormalBias=z.normalBias,te.shadowRadius=z.radius,te.shadowMapSize=z.mapSize,te.shadowCameraNear=z.camera.near,te.shadowCameraFar=z.camera.far,n.pointShadow[g]=te,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=Q,g++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(H),Q.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[S]=Q,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let C=n.hash;(C.sunLength!==p||C.directionalLength!==f||C.pointLength!==g||C.spotLength!==E||C.rectAreaLength!==T||C.hemiLength!==S||C.numSunShadows!==x||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==m||C.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=f,n.spot.length=E,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-U,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=U,C.sunLength=p,C.directionalLength=f,C.pointLength=g,C.spotLength=E,C.rectAreaLength=T,C.hemiLength=S,C.numSunShadows=x,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=m,C.numSpotMaps=M,n.version=I0++)}function l(c,d){let h=0,u=0,p=0,x=0,y=0,f=0,g=d.matrixWorldInverse;for(let E=0,T=c.length;E<T;E++){let S=c[E];if(S.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(S.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),x++}else if(S.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let A=n.hemi[f];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),f++}}}return{setup:o,setupView:l,state:n}}function ah(i){let e=new L0(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ah(i),e.set(s,[o])):r>=a.length?(o=new ah(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F0=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],O0=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],oh=new yt,Sr=new P,ec=new P;function B0(i,e,t){let n=new ii,s=new Me,r=new Me,a=new Et,o=new Ta,l=new Aa,c={},d=t.maxTextureSize,h={[li]:Vt,[Vt]:li,[dn]:dn},u=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:N0,fragmentShader:U0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new on;x.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ce(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(b,m,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===Jc&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let U=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ai),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=g!==this.type;N&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(H=>H.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,H=b.length;k<H;k++){let K=b[k],G=K.shadow;if(G===void 0){Je("WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ls){if(K.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new an(s.x,s.y,{format:di,type:Mn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),G.map.texture.name=K.name+".shadowMap",G.map.depthTexture=new qn(s.x,s.y,hn),G.map.depthTexture.name=K.name+".shadowMapDepth",G.map.depthTexture.format=In,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=It,G.map.depthTexture.magFilter=It}else K.isPointLight?(G.map=new wr(s.x),G.map.depthTexture=new Vs(s.x,Sn)):(G.map=new an(s.x,s.y),G.map.depthTexture=new qn(s.x,s.y,Sn)),G.map.depthTexture.name=K.name+".shadowMap",G.map.depthTexture.format=In,this.type===cr?(G.map.depthTexture.compareFunction=z?Gl:Hl,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=It,G.map.depthTexture.magFilter=It);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();K.isPointLight!==!0&&G.updateMatrices(K,M);let ge=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Te=0;Te<te;Te++){let Ye=G.getCamera(Te);if(K.isPointLight){let Z=G.camera,ye=G.matrix,Le=K.distance||Z.far;Le!==Z.far&&(Z.far=Le,Z.updateProjectionMatrix()),Sr.setFromMatrixPosition(K.matrixWorld),Z.position.copy(Sr),ec.copy(Z.position),ec.add(F0[Te]),Z.up.copy(O0[Te]),Z.lookAt(ec),Z.updateMatrixWorld(),ye.makeTranslation(-Sr.x,-Sr.y,-Sr.z),oh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(oh,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(G.map),i.clear());let Z=G.getViewport(Te);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}n=G.getFrustum(Te),S(m,M,Ye,K,ge,this.type)}G.isPointLightShadow!==!0&&this.type===ls&&E(G,M),G.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(U,C,F)};function E(b,m){let M=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new an(s.x,s.y,{format:di,type:Mn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,M,u,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,M,p,y,null)}function T(b,m,M,U){let C=null,F=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)C=F;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let B=C.uuid,N=m.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let H=k[N];H===void 0&&(H=C.clone(),k[N]=H,m.addEventListener("dispose",A)),C=H}if(C.visible=m.visible,C.wireframe=m.wireframe,U===ls?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:h[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=M}return C}function S(b,m,M,U,C,F){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===ls)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let k=e.update(b),H=b.material;if(Array.isArray(H)){let K=k.groups;for(let G=0,Q=K.length;G<Q;G++){let z=K[G],te=H[z.materialIndex];if(te&&te.visible){let ge=T(b,te,U,F);b.onBeforeShadow(i,b,m,M,k,ge,z),i.renderBufferDirect(M,null,k,ge,b,z),b.onAfterShadow(i,b,m,M,k,ge,z)}}}else if(H.visible){let K=T(b,H,U,F);b.onBeforeShadow(i,b,m,M,k,K,null),i.renderBufferDirect(M,null,k,K,b,null),b.onAfterShadow(i,b,m,M,k,K,null)}}let N=b.children;for(let k=0,H=N.length;k<H;k++)S(N[k],m,M,U,C,F)}function A(b){b.target.removeEventListener("dispose",A);for(let M in c){let U=c[M],C=b.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function k0(i,e){function t(){let R=!1,$=new Et,ne=null,ce=new Et(0,0,0,0);return{setMask:function(ve){ne!==ve&&!R&&(i.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){R=ve},setClear:function(ve,xe,Ve,ae,se){se===!0&&(ve*=ae,xe*=ae,Ve*=ae),$.set(ve,xe,Ve,ae),ce.equals($)===!1&&(i.clearColor(ve,xe,Ve,ae),ce.copy($))},reset:function(){R=!1,ne=null,ce.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,ne=null,ce=null,ve=null;return{setReversed:function(xe){if($!==xe){let Ve=e.get("EXT_clip_control");xe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),$=xe;let ae=ve;ve=null,this.setClear(ae)}},getReversed:function(){return $},setTest:function(xe){xe?_e(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(xe){ne!==xe&&!R&&(i.depthMask(xe),ne=xe)},setFunc:function(xe){if($&&(xe=Id[xe]),ce!==xe){switch(xe){case aa:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case da:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=xe}},setLocked:function(xe){R=xe},setClear:function(xe){ve!==xe&&(ve=xe,$&&(xe=1-xe),i.clearDepth(xe))},reset:function(){R=!1,ne=null,ce=null,ve=null,$=!1}}}function s(){let R=!1,$=null,ne=null,ce=null,ve=null,xe=null,Ve=null,ae=null,se=null;return{setTest:function(ie){R||(ie?_e(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(ie){$!==ie&&!R&&(i.stencilMask(ie),$=ie)},setFunc:function(ie,oe,Ne){(ne!==ie||ce!==oe||ve!==Ne)&&(i.stencilFunc(ie,oe,Ne),ne=ie,ce=oe,ve=Ne)},setOp:function(ie,oe,Ne){(xe!==ie||Ve!==oe||ae!==Ne)&&(i.stencilOp(ie,oe,Ne),xe=ie,Ve=oe,ae=Ne)},setLocked:function(ie){R=ie},setClear:function(ie){se!==ie&&(i.clearStencil(ie),se=ie)},reset:function(){R=!1,$=null,ne=null,ce=null,ve=null,xe=null,Ve=null,ae=null,se=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,d={},h={},u={},p=new WeakMap,x=[],y=null,f=!1,g=null,E=null,T=null,S=null,A=null,b=null,m=null,M=new lt(0,0,0),U=0,C=!1,F=null,B=null,N=null,k=null,H=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=Q>=1):z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=Q>=2);let te=null,ge={},Te=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),Z=new Et().fromArray(Te),ye=new Et().fromArray(Ye);function Le(R,$,ne,ce){let ve=new Uint8Array(4),xe=i.createTexture();i.bindTexture(R,xe),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ne;Ve++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D($+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return xe}let ke={};ke[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Zi),be(!1),qe(bl),_e(i.CULL_FACE),he(Ai);function _e(R){d[R]!==!0&&(i.enable(R),d[R]=!0)}function Oe(R){d[R]!==!1&&(i.disable(R),d[R]=!1)}function pt(R,$){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[R]===$?!1:(i.bindFramebuffer(R,$),u[R]=$,!0)}function ze(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function Ze(R,$){let ne=x,ce=!1;if(R){ne=p.get($),ne===void 0&&(ne=[],p.set($,ne));let ve=R.textures;if(ne.length!==ve.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ve=ve.length;xe<Ve;xe++)ne[xe]=i.COLOR_ATTACHMENT0+xe;ne.length=ve.length,ce=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ne)}function We(R){return y!==R?(i.useProgram(R),y=R,!0):!1}let ee={[Ci]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[Qc]:i.FUNC_REVERSE_SUBTRACT};ee[ed]=i.MIN,ee[td]=i.MAX;let fe={[nd]:i.ZERO,[id]:i.ONE,[sd]:i.SRC_COLOR,[El]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[ad]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[Tl]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[fd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function he(R,$,ne,ce,ve,xe,Ve,ae,se,ie){if(R===Ai){f===!0&&(Oe(i.BLEND),f=!1);return}if(f===!1&&(_e(i.BLEND),f=!0),R!==Kc){if(R!==g||ie!==C){if((E!==Ci||A!==Ci)&&(i.blendEquation(i.FUNC_ADD),E=Ci,A=Ci),ie)switch(R){case cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFunc(i.ONE,i.ONE);break;case Ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",R);break}else switch(R){case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ml:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",R);break}T=null,S=null,b=null,m=null,M.set(0,0,0),U=0,g=R,C=ie}return}ve=ve||$,xe=xe||ne,Ve=Ve||ce,($!==E||ve!==A)&&(i.blendEquationSeparate(ee[$],ee[ve]),E=$,A=ve),(ne!==T||ce!==S||xe!==b||Ve!==m)&&(i.blendFuncSeparate(fe[ne],fe[ce],fe[xe],fe[Ve]),T=ne,S=ce,b=xe,m=Ve),(ae.equals(M)===!1||se!==U)&&(i.blendColor(ae.r,ae.g,ae.b,se),M.copy(ae),U=se),g=R,C=!1}function Se(R,$){R.side===dn?Oe(i.CULL_FACE):_e(i.CULL_FACE);let ne=R.side===Vt;$&&(ne=!ne),be(ne),R.blending===cs&&R.transparent===!1?he(Ai):he(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ce=R.stencilWrite;o.setTest(ce),ce&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),et(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(R){F!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),F=R)}function qe(R){R!==Yc?(_e(i.CULL_FACE),R!==B&&(R===bl?i.cullFace(i.BACK):R===Zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),B=R}function ue(R){R!==N&&(G&&i.lineWidth(R),N=R)}function et(R,$,ne){R?(_e(i.POLYGON_OFFSET_FILL),(k!==$||H!==ne)&&(k=$,H=ne,a.getReversed()&&($=-$,ne=-ne),i.polygonOffset($,ne))):Oe(i.POLYGON_OFFSET_FILL)}function it(R){R?_e(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function at(R){R===void 0&&(R=i.TEXTURE0+K-1),te!==R&&(i.activeTexture(R),te=R)}function L(R,$,ne){ne===void 0&&(te===null?ne=i.TEXTURE0+K-1:ne=te);let ce=ge[ne];ce===void 0&&(ce={type:void 0,texture:void 0},ge[ne]=ce),(ce.type!==R||ce.texture!==$)&&(te!==ne&&(i.activeTexture(ne),te=ne),i.bindTexture(R,$||ke[R]),ce.type=R,ce.texture=$)}function St(){let R=ge[te];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(R){Ke("WebGLState:",R)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(R){Ke("WebGLState:",R)}}function de(){try{i.texSubImage2D(...arguments)}catch(R){Ke("WebGLState:",R)}}function ct(){try{i.texSubImage3D(...arguments)}catch(R){Ke("WebGLState:",R)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ke("WebGLState:",R)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ke("WebGLState:",R)}}function w(){try{i.texStorage2D(...arguments)}catch(R){Ke("WebGLState:",R)}}function v(){try{i.texStorage3D(...arguments)}catch(R){Ke("WebGLState:",R)}}function O(){try{i.texImage2D(...arguments)}catch(R){Ke("WebGLState:",R)}}function re(){try{i.texImage3D(...arguments)}catch(R){Ke("WebGLState:",R)}}function j(R){return h[R]!==void 0?h[R]:i.getParameter(R)}function le(R,$){h[R]!==$&&(i.pixelStorei(R,$),h[R]=$)}function pe(R){Z.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Z.copy(R))}function J(R){ye.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),ye.copy(R))}function Y(R,$){let ne=c.get($);ne===void 0&&(ne=new WeakMap,c.set($,ne));let ce=ne.get(R);ce===void 0&&(ce=i.getUniformBlockIndex($,R.name),i.uniformBlockBinding($,ce,ce),ne.set(R,ce))}function me(R,$,ne){let ve=c.get($).get(R);l[ve]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ne),l[ve]=ne)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},te=null,ge={},u={},l={},p=new WeakMap,x=[],y=null,f=!1,g=null,E=null,T=null,S=null,A=null,b=null,m=null,M=new lt(0,0,0),U=0,C=!1,F=null,B=null,N=null,k=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Oe,bindFramebuffer:pt,getBoundFramebuffer:ze,drawBuffers:Ze,useProgram:We,setBlending:he,setMaterial:Se,setFlipSided:be,setCullFace:qe,setLineWidth:ue,setPolygonOffset:et,setScissorTest:it,activeTexture:at,bindTexture:L,unbindTexture:St,compressedTexImage2D:tt,compressedTexImage3D:st,texImage2D:O,texImage3D:re,pixelStorei:le,getParameter:j,updateUBOMapping:Y,uniformBlockBinding:me,texStorage2D:w,texStorage3D:v,texSubImage2D:de,texSubImage3D:ct,compressedTexSubImage2D:He,compressedTexSubImage3D:Xe,scissor:pe,viewport:J,reset:Pe}}function z0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,d=new WeakMap,h=new Set,u,p=new WeakMap,x=new Set,y=new FinalizationRegistry(w=>x.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,v){return f?new OffscreenCanvas(w,v):Ds("canvas")}function E(w,v,O){let re=1,j=Xe(w);if((j.width>O||j.height>O)&&(re=O/Math.max(j.width,j.height)),re<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let le=Math.floor(re*j.width),pe=Math.floor(re*j.height);u===void 0&&(u=g(le,pe));let J=v?g(le,pe):u;return J.width=le,J.height=pe,J.getContext("2d").drawImage(w,0,0,le,pe),Je("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+pe+")."),J}else return"data"in w&&Je("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function T(w){return w.type===hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,v,O,re,j,le=!1){if(w!==null){if(i[w]!==void 0)return i[w];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(O===i.FLOAT&&(J=i.R32F),O===i.HALF_FLOAT&&(J=i.R16F),O===i.UNSIGNED_BYTE&&(J=i.R8),O===i.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),O===i.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.R8UI),O===i.UNSIGNED_SHORT&&(J=i.R16UI),O===i.UNSIGNED_INT&&(J=i.R32UI),O===i.BYTE&&(J=i.R8I),O===i.SHORT&&(J=i.R16I),O===i.INT&&(J=i.R32I)),v===i.RG&&(O===i.FLOAT&&(J=i.RG32F),O===i.HALF_FLOAT&&(J=i.RG16F),O===i.UNSIGNED_BYTE&&(J=i.RG8),O===i.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),O===i.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RG8UI),O===i.UNSIGNED_SHORT&&(J=i.RG16UI),O===i.UNSIGNED_INT&&(J=i.RG32UI),O===i.BYTE&&(J=i.RG8I),O===i.SHORT&&(J=i.RG16I),O===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGB8UI),O===i.UNSIGNED_SHORT&&(J=i.RGB16UI),O===i.UNSIGNED_INT&&(J=i.RGB32UI),O===i.BYTE&&(J=i.RGB8I),O===i.SHORT&&(J=i.RGB16I),O===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),O===i.UNSIGNED_INT&&(J=i.RGBA32UI),O===i.BYTE&&(J=i.RGBA8I),O===i.SHORT&&(J=i.RGBA16I),O===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),O===i.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let Y=le?Ls:ft.getTransfer(j);O===i.FLOAT&&(J=i.RGBA32F),O===i.HALF_FLOAT&&(J=i.RGBA16F),O===i.UNSIGNED_BYTE&&(J=Y===vt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),O===i.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function m(w,v){let O;return w?v===null||v===Sn||v===Ii?O=i.DEPTH24_STENCIL8:v===hn?O=i.DEPTH32F_STENCIL8:v===ds&&(O=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Sn||v===Ii?O=i.DEPTH_COMPONENT24:v===hn?O=i.DEPTH_COMPONENT32F:v===ds&&(O=i.DEPTH_COMPONENT16),O}function M(w,v){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==It&&w.minFilter!==Qt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function U(w){let v=new WeakRef(w);n.get(w).__ref=v,x.add(v),y.register(w,v,v)}function C(w){let v=n.get(w).__ref;v!==void 0&&(x.delete(v),y.unregister(v))}function F(w){N(w.target)}function B(w){k(w.target)}function N(w){w.removeEventListener("dispose",F),C(w),K(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&h.delete(w)}function k(w){w.removeEventListener("dispose",B),C(w),Q(w)}function H(){for(let w of x){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):N(v))}x.clear(),h.clear()}function K(w){let v=n.get(w);if(v.__webglInit===void 0)return;let O=w.source,re=p.get(O);if(re){let j=re[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&G(w),Object.keys(re).length===0&&p.delete(O)}n.remove(w)}function G(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let O=w.source,re=p.get(O);delete re[v.__cacheKey],a.memory.textures--}function Q(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w&&N(O),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let le=0;le<v.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(v.__webglFramebuffer[j][le]);else i.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)i.deleteFramebuffer(v.__webglFramebuffer[j]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let re=w.textures;for(let j=0,le=re.length;j<le;j++){let pe=n.get(re[j]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(re[j])}n.remove(w)}let z=0;function te(){z=0}function ge(){return z}function Te(w){z=w}function Ye(){let w=z;return w>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,w}function Z(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ye(w,v){let O=n.get(w);if(w.isVideoTexture&&ct(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let re=w.image;if(re===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{he(O,w,v);return}}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function Le(w,v){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){he(O,w,v);return}else w.isExternalTexture&&(O.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function ke(w,v){let O=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){he(O,w,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function _e(w,v){let O=n.get(w);if(w.version>0&&O.__version!==w.version){Se(O,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let Oe={[jt]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},pt={[It]:i.NEAREST,[za]:i.NEAREST_MIPMAP_NEAREST,[Nl]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[xd]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},ze={[bd]:i.NEVER,[Vl]:i.ALWAYS,[Sd]:i.LESS,[Hl]:i.LEQUAL,[Md]:i.EQUAL,[Gl]:i.GEQUAL,[wd]:i.GREATER,[Ed]:i.NOTEQUAL};function Ze(w,v){let O=v.magFilter,re=v.minFilter;if(v.type===hn&&v.format!==In&&v.format!==Fn&&e.has("OES_texture_float_linear")===!1&&((O!==It||re!==It&&re!==za)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=It,re=re!==It&&re!==Qt&&v.mipmaps.length>0?za:It),i.texParameteri(w,i.TEXTURE_WRAP_S,Oe[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Oe[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Oe[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,pt[O]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,pt[re]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ze[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===It||v.minFilter!==Nl&&v.minFilter!==Ri||v.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function We(w,v){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",F),U(v));let re=v.source,j=p.get(re);j===void 0&&(j={},p.set(re,j));let le=Z(v);if(le!==w.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),j[le].usedTimes++;let pe=j[w.__cacheKey];pe!==void 0&&(j[w.__cacheKey].usedTimes--,pe.usedTimes===0&&G(v)),w.__cacheKey=le,w.__webglTexture=j[le].texture}return O}function ee(w,v,O){return Math.floor(Math.floor(w/O)/v)}function fe(w,v,O,re){let le=w.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,re,v.data);else{le.sort((Pe,R)=>Pe.start-R.start);let pe=0;for(let Pe=1;Pe<le.length;Pe++){let R=le[pe],$=le[Pe],ne=R.start+R.count,ce=ee($.start,v.width,4),ve=ee(R.start,v.width,4);$.start<=ne+1&&ce===ve&&ee($.start+$.count-1,v.width,4)===ce?R.count=Math.max(R.count,$.start+$.count-R.start):(++pe,le[pe]=$)}le.length=pe+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Pe=0,R=le.length;Pe<R;Pe++){let $=le[Pe],ne=Math.floor($.start/4),ce=Math.ceil($.count/4),ve=ne%v.width,xe=Math.floor(ne/v.width),Ve=ce,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,ve,xe,Ve,ae,O,re,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function he(w,v,O){let re=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=i.TEXTURE_3D);let j=We(w,v),le=v.source;t.bindTexture(re,w.__webglTexture,i.TEXTURE0+O);let pe=n.get(le);if(le.version!==pe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ae=ft.getPrimaries(ft.workingColorSpace),se=v.colorSpace===Jn?null:ft.getPrimaries(v.colorSpace),ie=v.colorSpace===Jn||ae===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Y=E(v.image,!1,s.maxTextureSize);Y=He(v,Y);let me=r.convert(v.format,v.colorSpace),Pe=r.convert(v.type),R=b(v.internalFormat,me,Pe,v.normalized,v.colorSpace,v.isVideoTexture);Ze(re,v);let $,ne=v.mipmaps,ce=v.isVideoTexture!==!0,ve=pe.__version===void 0||j===!0,xe=le.dataReady,Ve=M(v,Y);if(v.isDepthTexture)R=m(v.format===Fn,v.type),ve&&(ce?t.texStorage2D(i.TEXTURE_2D,1,R,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,R,Y.width,Y.height,0,me,Pe,null));else if(v.isDataTexture)if(ne.length>0){ce&&ve&&t.texStorage2D(i.TEXTURE_2D,Ve,R,ne[0].width,ne[0].height);for(let ae=0,se=ne.length;ae<se;ae++)$=ne[ae],ce?xe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,$.width,$.height,me,Pe,$.data):t.texImage2D(i.TEXTURE_2D,ae,R,$.width,$.height,0,me,Pe,$.data);v.generateMipmaps=!1}else ce?(ve&&t.texStorage2D(i.TEXTURE_2D,Ve,R,Y.width,Y.height),xe&&fe(v,Y,me,Pe)):t.texImage2D(i.TEXTURE_2D,0,R,Y.width,Y.height,0,me,Pe,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ce&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,R,ne[0].width,ne[0].height,Y.depth);for(let ae=0,se=ne.length;ae<se;ae++)if($=ne[ae],v.format!==wn)if(me!==null)if(ce){if(xe)if(v.layerUpdates.size>0){let ie=jl($.width,$.height,v.format,v.type);for(let oe of v.layerUpdates){let Ne=$.data.subarray(oe*ie/$.data.BYTES_PER_ELEMENT,(oe+1)*ie/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,oe,$.width,$.height,1,me,Ne)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,Y.depth,me,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,R,$.width,$.height,Y.depth,0,$.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,Y.depth,me,Pe,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,R,$.width,$.height,Y.depth,0,me,Pe,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ce&&ve&&t.texStorage2D(i.TEXTURE_2D,Ve,R,ne[0].width,ne[0].height);for(let ae=0,se=ne.length;ae<se;ae++)$=ne[ae],v.format!==wn?me!==null?ce?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,$.width,$.height,me,$.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,R,$.width,$.height,0,$.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?xe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,$.width,$.height,me,Pe,$.data):t.texImage2D(i.TEXTURE_2D,ae,R,$.width,$.height,0,me,Pe,$.data)}else if(v.isDataArrayTexture)if(ce){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,R,Y.width,Y.height,Y.depth),xe)if(v.layerUpdates.size>0){let ae=jl(Y.width,Y.height,v.format,v.type);for(let se of v.layerUpdates){let ie=Y.data.subarray(se*ae/Y.data.BYTES_PER_ELEMENT,(se+1)*ae/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,Y.width,Y.height,1,me,Pe,ie)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,me,Pe,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,R,Y.width,Y.height,Y.depth,0,me,Pe,Y.data);else if(v.isData3DTexture)ce?(ve&&t.texStorage3D(i.TEXTURE_3D,Ve,R,Y.width,Y.height,Y.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,me,Pe,Y.data)):t.texImage3D(i.TEXTURE_3D,0,R,Y.width,Y.height,Y.depth,0,me,Pe,Y.data);else if(v.isFramebufferTexture){if(ve)if(ce)t.texStorage2D(i.TEXTURE_2D,Ve,R,Y.width,Y.height);else{let ae=Y.width,se=Y.height;for(let ie=0;ie<Ve;ie++)t.texImage2D(i.TEXTURE_2D,ie,R,ae,se,0,me,Pe,null),ae>>=1,se>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==ae){ae.appendChild(Y),h.add(v),ae.onpaint=Ne=>{let I=Ne.changedElements;for(let q of h)I.includes(q.image)&&(q.needsUpdate=!0)},ae.requestPaint();return}let se;try{se=ae.getElementImageDefaultSize(Y)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;ae.requestPaint();return}let ie=Math.ceil(se.width),oe=Math.ceil(se.height);if(ie===0||oe===0)return;(ve||w.__width!==ie||w.__height!==oe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ie,oe,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=ie,w.__height=oe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:ie,height:oe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ce&&ve){let ae=Xe(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ve,R,ae.width,ae.height)}for(let ae=0,se=ne.length;ae<se;ae++)$=ne[ae],ce?xe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,me,Pe,$):t.texImage2D(i.TEXTURE_2D,ae,R,me,Pe,$);v.generateMipmaps=!1}else if(ce){if(ve){let ae=Xe(Y);t.texStorage2D(i.TEXTURE_2D,Ve,R,ae.width,ae.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Pe,Y)}else t.texImage2D(i.TEXTURE_2D,0,R,me,Pe,Y);T(v)&&v.mipmapsAutoUpdate===!0&&S(re),pe.__version=le.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Se(w,v,O){if(v.image.length!==6)return;let re=We(w,v),j=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+O);let le=n.get(j);if(j.version!==le.__version||re===!0){t.activeTexture(i.TEXTURE0+O);let pe=ft.getPrimaries(ft.workingColorSpace),J=v.colorSpace===Jn?null:ft.getPrimaries(v.colorSpace),Y=v.colorSpace===Jn||pe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let me=v.isCompressedTexture||v.image[0].isCompressedTexture,Pe=v.image[0]&&v.image[0].isDataTexture,R=[];for(let oe=0;oe<6;oe++)!me&&!Pe?R[oe]=E(v.image[oe],!0,s.maxCubemapSize):R[oe]=Pe?v.image[oe].image:v.image[oe],R[oe]=He(v,R[oe]);let $=R[0],ne=r.convert(v.format,v.colorSpace),ce=r.convert(v.type),ve=b(v.internalFormat,ne,ce,v.normalized,v.colorSpace),xe=v.isVideoTexture!==!0,Ve=le.__version===void 0||re===!0,ae=j.dataReady,se=M(v,$);Ze(i.TEXTURE_CUBE_MAP,v);let ie;if(v.isDepthTexture){if(ve=m(v.format===Fn,v.type),Ve)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,$.width,$.height);else for(let oe=0;oe<6;oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ve,$.width,$.height,0,ne,ce,null)}else if(me){xe&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,ve,$.width,$.height);for(let oe=0;oe<6;oe++){ie=R[oe].mipmaps;for(let Ne=0;Ne<ie.length;Ne++){let I=ie[Ne];v.format!==wn?ne!==null?xe?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,0,0,I.width,I.height,ne,I.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,ve,I.width,I.height,0,I.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,0,0,I.width,I.height,ne,ce,I.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne,ve,I.width,I.height,0,ne,ce,I.data)}}}else{if(ie=v.mipmaps,xe&&Ve){ie.length>0&&se++;let oe=Xe(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,ve,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(Pe){xe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,R[oe].width,R[oe].height,ne,ce,R[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ve,R[oe].width,R[oe].height,0,ne,ce,R[oe].data);for(let Ne=0;Ne<ie.length;Ne++){let q=ie[Ne].image[oe].image;xe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,0,0,q.width,q.height,ne,ce,q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,ve,q.width,q.height,0,ne,ce,q.data)}}else{xe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ne,ce,R[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,ve,ne,ce,R[oe]);for(let Ne=0;Ne<ie.length;Ne++){let I=ie[Ne];xe?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,0,0,ne,ce,I.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ne+1,ve,ne,ce,I.image[oe])}}}T(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),le.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function be(w,v,O,re,j,le){let pe=r.convert(O.format,O.colorSpace),J=r.convert(O.type),Y=b(O.internalFormat,pe,J,O.normalized,O.colorSpace),me=n.get(v),Pe=n.get(O);if(Pe.__renderTarget=v,!me.__hasExternalTextures){let R=Math.max(1,v.width>>le),$=Math.max(1,v.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,Y,R,$,v.depth,0,pe,J,null):t.texImage2D(j,le,Y,R,$,0,pe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),de(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,j,Pe.__webglTexture,0,st(v)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,j,Pe.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(w,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let re=v.depthTexture,j=re&&re.isDepthTexture?re.type:null,le=m(v.stencilBuffer,j),pe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(v),le,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(v),le,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,le,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,w)}else{let re=v.textures;for(let j=0;j<re.length;j++){let le=re[j],pe=r.convert(le.format,le.colorSpace),J=r.convert(le.type),Y=b(le.internalFormat,pe,J,le.normalized,le.colorSpace);de(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st(v),Y,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,st(v),Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(w,v,O){let re=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(v.depthTexture);j.__renderTarget=v;let le=re?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||le.width!==v.width||le.height!==v.height)&&(le.width=v.width,le.height=v.height,v.depthTexture.needsUpdate=!0),re?_e(v.depthTexture,0):ye(v.depthTexture,0);let pe=j.__webglTexture,J=st(v),Y=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,me=v.depthTexture.format===Fn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===In)de(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Y,pe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,Y,pe,0);else if(v.depthTexture.format===Fn)de(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Y,pe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,me,Y,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(w){let v=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let re=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",j)};re.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=re}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let re=0;re<6;re++)ue(v.__webglFramebuffer[re],w,re);else w.texture.mipmaps.length>0?ue(v.__webglFramebuffer[0],w,0):ue(v.__webglFramebuffer,w,0);else if(O){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=i.createRenderbuffer(),qe(v.__webglDepthbuffer[re],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),qe(v.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(w,v,O){let re=n.get(w);v!==void 0&&be(re.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&et(w)}function at(w){let v=w.texture,O=n.get(w),re=n.get(v);w.addEventListener("dispose",B),U(w);let j=w.textures,le=w.isWebGLCubeRenderTarget===!0,pe=j.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=v.version,a.memory.textures++),le){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let Y=0;Y<v.mipmaps.length;Y++)O.__webglFramebuffer[J][Y]=i.createFramebuffer()}else O.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)O.__webglFramebuffer[J]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(pe)for(let J=0,Y=j.length;J<Y;J++){let me=n.get(j[J]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&de(w)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let Y=j[J];O.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let me=r.convert(Y.format,Y.colorSpace),Pe=r.convert(Y.type),R=b(Y.internalFormat,me,Pe,Y.normalized,Y.colorSpace,w.isXRRenderTarget===!0),$=st(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,R,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,O.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(O.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)be(O.__webglFramebuffer[J][Y],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Y);else be(O.__webglFramebuffer[J],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let J=0,Y=j.length;J<Y;J++){let me=j[J],Pe=n.get(me),R=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,Pe.__webglTexture),Ze(R,me),be(O.__webglFramebuffer,w,me,i.COLOR_ATTACHMENT0+J,R,0),T(me)&&S(R)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,re.__webglTexture),Ze(J,v),v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)be(O.__webglFramebuffer[Y],w,v,i.COLOR_ATTACHMENT0,J,Y);else be(O.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,J,0);T(v)?S(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&et(w)}function L(w){let v=w.textures;for(let O=0,re=v.length;O<re;O++){let j=v[O];if(T(j)&&j.mipmapsAutoUpdate===!0){let le=A(w),pe=n.get(j).__webglTexture;t.bindTexture(le,pe),S(le),t.unbindTexture()}}}let St=[];function tt(w){if(w.samples>0){if(de(w)===!1){let v=w.textures,O=w.width,re=w.height,j=i.COLOR_BUFFER_BIT,le=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(w),J=v.length>1;if(J)for(let me=0;me<v.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let me=0;me<v.length;me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Pe=n.get(v[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,O,re,0,0,O,re,j,i.NEAREST),l===!0&&(St.length=0,St.push(i.COLOR_ATTACHMENT0+me),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&St.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<v.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let Pe=n.get(v[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function st(w){return Math.min(s.maxSamples,w.samples)}function de(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ct(w){let v=a.render.frame;d.get(w)!==v&&(d.set(w,v),w.update())}function He(w,v){let O=w.colorSpace,re=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==Ps&&O!==Jn&&(ft.getTransfer(O)===vt?(re!==wn||j!==tn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",O)),v}function Xe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ye,this.resetTextureUnits=te,this.getTextureUnits=ge,this.setTextureUnits=Te,this.setTexture2D=ye,this.setTexture2DArray=Le,this.setTexture3D=ke,this.setTextureCube=_e,this.rebindTextures=it,this.setupRenderTarget=at,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=be,this.useMultisampledRTT=de,this.dispose=H}function H0(i,e){function t(n,s=Jn){let r,a=ft.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===Ga)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ol)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ul)return i.BYTE;if(n===Fl)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===Sn)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===kl)return i.ALPHA;if(n===zl)return i.RGB;if(n===wn)return i.RGBA;if(n===In)return i.DEPTH_COMPONENT;if(n===Fn)return i.DEPTH_STENCIL;if(n===Wa)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===di)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ja||n===Ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ja||n===Qa||n===eo||n===to||n===no||n===xr||n===io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ja||n===Qa)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===to)return r.COMPRESSED_R11_EAC;if(n===no)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xr)return r.COMPRESSED_RG11_EAC;if(n===io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===so)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ro)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ao)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===co)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ho)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===po)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===go)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_o||n===yo||n===bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_o)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===So||n===Mo||n===vr||n===wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===So)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ii?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V0=`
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

}`,lc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ws(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:G0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends Pn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,x=null,y=typeof XRWebGLBinding<"u",f=new lc,g={},E=t.getContextAttributes(),T=null,S=null,A=[],b=[],m=new Me,M=null,U=null,C=new Yt;C.viewport=new Et;let F=new Yt;F.viewport=new Et;let B=[C,F],N=new Ba,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=A[Z];return ye===void 0&&(ye=new es,A[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=A[Z];return ye===void 0&&(ye=new es,A[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=A[Z];return ye===void 0&&(ye=new es,A[Z]=ye),ye.getHandSpace()};function K(Z){let ye=b.indexOf(Z.inputSource);if(ye===-1)return;let Le=A[ye];Le!==void 0&&(Le.update(Z.inputSource,Z.frame,c||a),Le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<A.length;Z++){let ye=b[Z];ye!==null&&(b[Z]=null,A[Z].disconnect(ye))}k=null,H=null,f.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(T),p=null,u=null,h=null,s=null,S=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),U!==null){let Z=U.camera;Z.fov=U.fov,Z.zoom=U.zoom,Z.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),E.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,ke=null,_e=null;E.depth&&(_e=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=E.stencil?Fn:In,ke=E.stencil?Ii:Sn);let Oe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new an(u.textureWidth,u.textureHeight,{format:wn,type:tn,depthTexture:new qn(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Le={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new an(p.framebufferWidth,p.framebufferHeight,{format:wn,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Q(Z){for(let ye=0;ye<Z.removed.length;ye++){let Le=Z.removed[ye],ke=b.indexOf(Le);ke>=0&&(b[ke]=null,A[ke].disconnect(Le))}for(let ye=0;ye<Z.added.length;ye++){let Le=Z.added[ye],ke=b.indexOf(Le);if(ke===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=b.length){b.push(Le),ke=Oe;break}else if(b[Oe]===null){b[Oe]=Le,ke=Oe;break}if(ke===-1)break}let _e=A[ke];_e&&_e.connect(Le)}}function z(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ye=Z.near,Le=Z.far;f.texture!==null&&(f.depthNear>0&&(ye=f.depthNear),f.depthFar>0&&(Le=f.depthFar)),N.near=F.near=C.near=ye,N.far=F.far=C.far=Le,(k!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,H=N.far),N.layers.mask=Z.layers.mask|6,C.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let ke=Z.parent,_e=N.cameras;z(N,ke);for(let Oe=0;Oe<_e.length;Oe++)z(_e[Oe],ke);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&Z.isPerspectiveCamera&&(U={camera:Z,fov:Z.fov,zoom:Z.zoom}),te(Z,N,ke)};function te(Z,ye,Le){Le===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(Le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ji*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let ge=null;function Te(Z,ye){if(d=ye.getViewerPose(c||a),x=ye,d!==null){let Le=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ke=!1;Le.length!==N.cameras.length&&(N.cameras.length=0,ke=!0);for(let ze=0;ze<Le.length;ze++){let Ze=Le[ze],We=null;if(p!==null)We=p.getViewport(Ze);else{let fe=h.getViewSubImage(u,Ze);We=fe.viewport,ze===0&&(e.setRenderTargetTextures(S,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(S))}let ee=B[ze];ee===void 0&&(ee=new Yt,ee.layers.enable(ze),ee.viewport=new Et,B[ze]=ee),ee.matrix.fromArray(Ze.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ze.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(We.x,We.y,We.width,We.height),ze===0&&(N.matrix.copy(ee.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ke===!0&&N.cameras.push(ee)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let ze=h.getDepthInformation(Le[0]);ze&&ze.isValid&&ze.texture&&f.init(ze,s.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let ze=0;ze<Le.length;ze++){let Ze=Le[ze].camera;if(Ze){let We=g[Ze];We||(We=new Ws,g[Ze]=We);let ee=h.getCameraImage(Ze);We.sourceTexture=ee}}}}for(let Le=0;Le<A.length;Le++){let ke=b[Le],_e=A[Le];ke!==null&&_e!==void 0&&_e.update(ke,ye,c||a)}ge&&ge(Z,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),x=null}let Ye=new lh;Ye.setAnimationLoop(Te),this.setAnimationLoop=function(Z){ge=Z},this.dispose=function(){}}},W0=new yt,vh=new nt;vh.set(-1,0,0,0,1,0,0,0,1);function X0(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Zl(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,E,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),h(f,g)):g.isMeshPhongMaterial?(r(f,g),d(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),u(f,g),g.isMeshPhysicalMaterial&&p(f,g,S)):g.isMeshMatcapMaterial?(r(f,g),x(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),y(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,E,T):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Vt&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Vt&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let E=e.get(g),T=E.envMap,S=E.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(vh),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,E,T){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*E,f.scale.value=T*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function d(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function h(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function u(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,E){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vt&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,g){g.matcap&&(f.matcap.value=g.matcap)}function y(f,g){let E=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $0(i,e,t,n){let s={},r={};function a(E,T){let S=T.program;n.uniformBlockBinding(E,S,s[E.id])}function o(E,T){let S=s[E.id];S===void 0&&(x(E),S=l(E),s[E.id]=S,E.addEventListener("dispose",f));let A=T.program;n.updateUBOMapping(E,A);let b=e.render.frame;r[E.id]!==b&&(c(E),r[E.id]=b)}function l(E){let T=i.createBuffer(),S=E.__size,A=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(E){let T=s[E.id],S=E.uniforms,A=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,m=S.length;b<m;b++){let M=S[b];if(Array.isArray(M))for(let U=0,C=M.length;U<C;U++)d(M[U],b,U,A);else d(M,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,T,S,A){if(u(E,T,S,A)===!0){let b=E.__offset,m=E.value;if(Array.isArray(m)){let M=0;for(let U=0;U<m.length;U++){let C=m[U],F=y(C,!0);h(C,E.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,E.__data)}}function h(E,T,S){typeof E=="number"||typeof E=="boolean"?T[S]=E:E.isMatrix3?(T[S]=E.elements[0],T[S+1]=E.elements[1],T[S+2]=E.elements[2],T[S+3]=0,T[S+4]=E.elements[3],T[S+5]=E.elements[4],T[S+6]=E.elements[5],T[S+7]=0,T[S+8]=E.elements[6],T[S+9]=E.elements[7],T[S+10]=E.elements[8],T[S+11]=0):ArrayBuffer.isView(E)?T.set(E.subarray(0,T.length-S),S):E.toArray(T,S)}function u(E,T,S,A){let b=E.value,m=T+"_"+S;if(Array.isArray(b)){A[m]===void 0&&(A[m]=[]);let M=A[m],U=!1;for(let C=0;C<b.length;C++)p(b[C],M,C)===!0&&(U=!0);return U}return p(b,A,m)}function p(E,T,S){if(T[S]===void 0)return typeof E=="number"||typeof E=="boolean"?T[S]=E:ArrayBuffer.isView(E)?T[S]=E.slice():T[S]=E.clone(),!0;{let A=T[S];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return T[S]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(A.equals(E)===!1)return A.copy(E),!0}}return!1}function x(E){let T=E.uniforms,S=0,A=16;for(let m=0,M=T.length;m<M;m++){let U=Array.isArray(T[m])?T[m]:[T[m]];for(let C=0,F=U.length;C<F;C++){let B=U[C],N=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(T[m])||Array.isArray(B.value),H=S;for(let G=0,Q=N.length;G<Q;G++){let z=N[G],te=y(z,k),ge=S%A,Te=ge%te.boundary,Ye=ge+Te;S+=Te,Ye!==0&&A-Ye<te.storage&&(S+=A-Ye),G===0&&(H=S),S+=te.storage}let K=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new K((S-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}let b=S%A;return b>0&&(S+=A-b),E.__size=S,E.__cache={},this}function y(E,T){let S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=16,S.storage=48):E.isMatrix4?(S.boundary=16,S.storage=64):E.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(S.boundary=16,S.storage=E.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",E),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(E){let T=E.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:g}}var q0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),On=null;function Y0(){return On===null&&(On=new ks(q0,16,16,di,Mn),On.name="DFG_LUT",On.minFilter=Qt,On.magFilter=Qt,On.wrapS=Cn,On.wrapT=Cn,On.generateMipmaps=!1,On.needsUpdate=!0),On}var Ro=class{constructor(e={}){let{canvas:t=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=tn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=p,f=new Set([qa,$a,Xa]),g=new Set([tn,Sn,ds,Ii,Ga,Va]),E=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,m=[],M=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,B=null,N=null,k=null,H=null;this._outputColorSpace=Gt;let K=0,G=0,Q=null,z=-1,te=null,ge=new Et,Te=new Et,Ye=null,Z=new lt(0),ye=0,Le=t.width,ke=t.height,_e=1,Oe=null,pt=null,ze=new Et(0,0,Le,ke),Ze=new Et(0,0,Le,ke),We=!1,ee=new ii,fe=new _a,he=!1,Se=!1,be=new yt,qe=new P,ue=new Et,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return Q===null?_e:1}let L=n;function St(_,D){return t.getContext(_,D)}let tt,st,de,ct,He,Xe,w,v,O,re,j,le,pe,J,Y,me,Pe,R,$,ne,ce,ve,xe;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",ie,!1),t.addEventListener("webglcontextcreationerror",oe,!1),L===null){let D="webgl2";if(L=St(D,_),L===null)throw St(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(_){throw t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",ie,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Ke("WebGLRenderer: "+_.message),_}function Ve(){tt=new rg(L),tt.init(),ce=new H0(L,tt),st=new Ym(L,tt,e,ce),de=new k0(L,tt),st.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),N=L.createFramebuffer(),k=L.createFramebuffer(),H=L.createFramebuffer(),ct=new lg(L),He=new E0,Xe=new z0(L,tt,de,He,st,ce,ct),w=new sg(C),v=new of(L),ve=new $m(L,v),O=new ag(L,v,ct,ve),re=new dg(L,O,v,ve,ct),R=new cg(L,st,Xe),Y=new Zm(He),j=new w0(C,w,tt,st,ve,Y),le=new X0(C,He),pe=new A0,J=new D0(tt),Pe=new Xm(C,w,de,re,x,l),me=new B0(C,re,st),xe=new $0(L,ct,st,de),$=new qm(L,tt,ct),ne=new og(L,tt,ct),ct.programs=j.programs,C.capabilities=st,C.extensions=tt,C.properties=He,C.renderLists=pe,C.shadowMap=me,C.state=de,C.info=ct}y!==tn&&(U=new ug(y,t.width,t.height,o,s,r));let ae=new cc(C,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let _=tt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=tt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(_){_===void 0||_===_e||(_e=_,this.setSize(Le,ke,!1))},this.getSize=function(_){return _.set(Le,ke)},this.setSize=function(_,D,X=!0){if(ae.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=_,ke=D,t.width=Math.floor(_*_e),t.height=Math.floor(D*_e),X===!0&&(t.style.width=_+"px",t.style.height=D+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(Le*_e,ke*_e).floor()},this.setDrawingBufferSize=function(_,D,X){Le=_,ke=D,_e=X,t.width=Math.floor(_*X),t.height=Math.floor(D*X),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(y===tn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(ge)},this.getViewport=function(_){return _.copy(ze)},this.setViewport=function(_,D,X,V){_.isVector4?ze.set(_.x,_.y,_.z,_.w):ze.set(_,D,X,V),de.viewport(ge.copy(ze).multiplyScalar(at()).round())},this.getScissor=function(_){return _.copy(Ze)},this.setScissor=function(_,D,X,V){_.isVector4?Ze.set(_.x,_.y,_.z,_.w):Ze.set(_,D,X,V),de.scissor(Te.copy(Ze).multiplyScalar(at()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(_){de.setScissorTest(We=_)},this.setOpaqueSort=function(_){Oe=_},this.setTransparentSort=function(_){pt=_},this.getClearColor=function(_){return _.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,X=!0){let V=0;if(_){let W=!1;if(Q!==null){let we=Q.texture.format;W=f.has(we)}if(W){let we=Q.texture.type,Ue=g.has(we),Ee=Pe.getClearColor(),Ie=Pe.getClearAlpha(),$e=Ee.r,je=Ee.g,ut=Ee.b;Ue?(E[0]=$e,E[1]=je,E[2]=ut,E[3]=Ie,L.clearBufferuiv(L.COLOR,0,E)):(T[0]=$e,T[1]=je,T[2]=ut,T[3]=Ie,L.clearBufferiv(L.COLOR,0,T))}else V|=L.COLOR_BUFFER_BIT}D&&(V|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),B=_},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",ie,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),U!==null&&U.dispose(),Pe.dispose(),pe.dispose(),J.dispose(),Xe.dispose(),He.dispose(),w.dispose(),re.dispose(),O.dispose(),ve.dispose(),xe.dispose(),j.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ht),ae.removeEventListener("sessionend",_t),Ut.stop()};function se(_){_.preventDefault(),Xl("WebGLRenderer: Context Lost."),F=!0}function ie(){Xl("WebGLRenderer: Context Restored."),F=!1;let _=ct.autoReset,D=me.enabled,X=me.autoUpdate,V=me.needsUpdate,W=me.type;Ve(),ct.autoReset=_,me.enabled=D,me.autoUpdate=X,me.needsUpdate=V,me.type=W}function oe(_){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ne(_){let D=_.target;D.removeEventListener("dispose",Ne),I(D)}function I(_){q(_),He.remove(_)}function q(_){let D=He.get(_).programs;D!==void 0&&(D.forEach(function(X){j.releaseProgram(X)}),(_.isShaderMaterial||_.isNodeMaterial)&&j.releaseShaderCache(_))}this.renderBufferDirect=function(_,D,X,V,W,we){D===null&&(D=et);let Ue=W.isMesh&&W.matrixWorld.determinantAffine()<0,Ee=Lh(_,D,X,V,W);de.setMaterial(V,Ue);let Ie=X.index,$e=1;if(V.wireframe===!0){if(Ie=O.getWireframeAttribute(X),Ie===void 0)return;$e=2}let je=X.drawRange,ut=X.attributes.position,Be=je.start*$e,dt=(je.start+je.count)*$e;we!==null&&(Be=Math.max(Be,we.start*$e),dt=Math.min(dt,(we.start+we.count)*$e)),Ie!==null?(Be=Math.max(Be,0),dt=Math.min(dt,Ie.count)):ut!=null&&(Be=Math.max(Be,0),dt=Math.min(dt,ut.count));let Dt=dt-Be;if(Dt<0||Dt===1/0)return;ve.setup(W,V,Ee,X,Ie);let Mt,bt=$;if(Ie!==null&&(Mt=v.get(Ie),bt=ne,bt.setIndex(Mt)),W.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*at()),bt.setMode(L.LINES)):bt.setMode(L.TRIANGLES);else if(W.isLine){let Wt=V.linewidth;Wt===void 0&&(Wt=1),de.setLineWidth(Wt*at()),W.isLineSegments?bt.setMode(L.LINES):W.isLineLoop?bt.setMode(L.LINE_LOOP):bt.setMode(L.LINE_STRIP)}else W.isPoints?bt.setMode(L.POINTS):W.isSprite&&bt.setMode(L.TRIANGLES);if(W.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))bt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Wt=W._multiDrawStarts,Fe=W._multiDrawCounts,Kt=W._multiDrawCount,xt=Ie?v.get(Ie).bytesPerElement:1,pi=He.get(V).currentProgram.getUniforms();for(let Xt=0;Xt<Kt;Xt++)pi.setValue(L,"_gl_DrawID",Xt),bt.render(Wt[Xt]/xt,Fe[Xt])}else if(W.isInstancedMesh)bt.renderInstances(Be,Dt,W.count);else if(X.isInstancedBufferGeometry){let Wt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Fe=Math.min(X.instanceCount,Wt);bt.renderInstances(Be,Dt,Fe)}else bt.render(Be,Dt)};function Ae(_,D,X,V){B!==null&&_.isNodeMaterial&&B.setObject(V,_),he===!0&&Y.setState(_,X,!1),_.transparent===!0&&_.side===dn&&_.forceSinglePass===!1?(_.side=Vt,_.needsUpdate=!0,fi(_,D,V),_.side=li,_.needsUpdate=!0,fi(_,D,V),_.side=dn):fi(_,D,V)}this.compile=function(_,D,X=null){X===null&&(X=_),B!==null&&B.renderStart(_,D,X),b=J.get(X),b.init(D),M.push(b),X.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),_!==X&&_.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Se=this.localClippingEnabled,he=Y.init(this.clippingPlanes,Se),he===!0&&Y.setGlobalState(this.clippingPlanes,D),B!==null&&me.render(b.state.shadowsArray,X,D);let V=new Set;return _.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let we=W.material;if(we)if(Array.isArray(we))for(let Ue=0;Ue<we.length;Ue++){let Ee=we[Ue];Ae(Ee,X,D,W),V.add(Ee)}else Ae(we,X,D,W),V.add(we)}),b=M.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(_,D,X=null){let V=this.compile(_,D,X);return new Promise(W=>{function we(){if(V.forEach(function(Ue){let Ie=He.get(Ue).currentProgram;(Ie===void 0||Ie.isReady())&&V.delete(Ue)}),V.size===0){W(_);return}setTimeout(we,10)}tt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let De=null;function Ge(_){De&&De(_)}function ht(){Ut.stop()}function _t(){Ut.start()}let Ut=new lh;Ut.setAnimationLoop(Ge),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(_){De=_,ae.setAnimationLoop(_),_===null?Ut.stop():Ut.start()},ae.addEventListener("sessionstart",ht),ae.addEventListener("sessionend",_t),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(_,D);let X=ae.enabled===!0&&ae.isPresenting===!0,V=U!==null&&(Q===null||X)&&U.begin(C,Q);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,D,Q),b=J.get(_,M.length),b.init(D),b.state.textureUnits=Xe.getTextureUnits(),M.push(b),be.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?fe.setFromArrayCamera(D):ee.setFromProjectionMatrix(be,fn,D.reversedDepth),Se=this.localClippingEnabled,he=Y.init(this.clippingPlanes,Se),A=pe.get(_,m.length),A.init(),m.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ue=C.xr.getDepthSensingMesh();Ue!==null&&Lt(Ue,D,-1/0,C.sortObjects)}Lt(_,D,0,C.sortObjects),A.finish(),B!==null&&B.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Oe,pt),it=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,it&&Pe.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),he===!0&&Y.beginShadows();let W=b.state.shadowsArray;if(me.render(W,_,D),he===!0&&Y.endShadows(),(V&&U.hasRenderPass())===!1){let Ue=A.opaque,Ee=A.transmissive;if(b.setupLights(),D.isArrayCamera){let Ie=D.cameras;if(Ee.length>0)for(let $e=0,je=Ie.length;$e<je;$e++){let ut=Ie[$e];xs(Ue,Ee,_,ut)}it&&Pe.render(_);for(let $e=0,je=Ie.length;$e<je;$e++){let ut=Ie[$e];gs(A,_,ut,ut.viewport)}}else Ee.length>0&&xs(Ue,Ee,_,D),it&&Pe.render(_),gs(A,_,D)}Q!==null&&G===0&&(Xe.updateMultisampleRenderTarget(Q),Xe.updateRenderTargetMipmap(Q)),V&&U.end(C),_.isScene===!0&&_.onAfterRender(C,_,D),ve.resetDefaultState(),z=-1,te=null,M.pop(),M.length>0?(b=M[M.length-1],Xe.setTextureUnits(b.state.textureUnits),he===!0&&Y.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,B!==null&&B.renderEnd()};function Lt(_,D,X,V){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)X=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(D);else if(_.isLight)b.pushLight(_),_.castShadow&&b.pushShadow(_);else if(_.isSprite){let Ue=D.isArrayCamera?fe:ee;if(!_.frustumCulled||_.intersectsFrustum(Ue)){V&&ue.setFromMatrixPosition(_.matrixWorld).applyMatrix4(be);let Ee=re.update(_),Ie=_.material;Ie.visible&&A.push(_,Ee,Ie,X,ue.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let Ue=D.isArrayCamera?fe:ee;if(!_.frustumCulled||_.intersectsFrustum(Ue)){let Ee=re.update(_),Ie=_.material;if(V&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ue.copy(_.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ue.copy(Ee.boundingSphere.center)),ue.applyMatrix4(_.matrixWorld).applyMatrix4(be)),Array.isArray(Ie)){let $e=Ee.groups;for(let je=0,ut=$e.length;je<ut;je++){let Be=$e[je],dt=Ie[Be.materialIndex];dt&&dt.visible&&A.push(_,Ee,dt,X,ue.z,Be,D)}}else Ie.visible&&A.push(_,Ee,Ie,X,ue.z,null,D)}}}let we=_.children;for(let Ue=0,Ee=we.length;Ue<Ee;Ue++)Lt(we[Ue],D,X,V)}function gs(_,D,X,V){let{opaque:W,transmissive:we,transparent:Ue}=_;b.setupLightsView(X),he===!0&&Y.setGlobalState(C.clippingPlanes,X),V&&de.viewport(ge.copy(V)),W.length>0&&ui(W,D,X),we.length>0&&ui(we,D,X),Ue.length>0&&ui(Ue,D,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function xs(_,D,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Be=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new an(1,1,{generateMipmaps:!0,type:Be?Mn:tn,minFilter:Ri,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let we=b.state.transmissionRenderTarget[V.id],Ue=V.viewport||ge;we.setSize(Ue.z*C.transmissionResolutionScale,Ue.w*C.transmissionResolutionScale);let Ee=C.getRenderTarget(),Ie=C.getActiveCubeFace(),$e=C.getActiveMipmapLevel();C.setRenderTarget(we),C.getClearColor(Z),ye=C.getClearAlpha(),ye<1&&C.setClearColor(16777215,.5),C.clear(),it&&Pe.render(X);let je=C.toneMapping;C.toneMapping=Un;let ut=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),he===!0&&Y.setGlobalState(C.clippingPlanes,V),ui(_,X,V),Xe.updateMultisampleRenderTarget(we),Xe.updateRenderTargetMipmap(we),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let dt=0,Dt=D.length;dt<Dt;dt++){let Mt=D[dt],{object:bt,geometry:Wt,material:Fe,group:Kt}=Mt;if(Fe.side===dn&&bt.layers.test(V.layers)){let xt=Fe.side;Fe.side=Vt,Fe.needsUpdate=!0,vs(bt,X,V,Wt,Fe,Kt),Fe.side=xt,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(Xe.updateMultisampleRenderTarget(we),Xe.updateRenderTargetMipmap(we))}C.setRenderTarget(Ee,Ie,$e),C.setClearColor(Z,ye),ut!==void 0&&(V.viewport=ut),C.toneMapping=je}function ui(_,D,X){let V=D.isScene===!0?D.overrideMaterial:null;for(let W=0,we=_.length;W<we;W++){let Ue=_[W],{object:Ee,geometry:Ie,group:$e}=Ue,je=Ue.material;je.allowOverride===!0&&V!==null&&(je=V),Ee.layers.test(X.layers)&&vs(Ee,D,X,Ie,je,$e)}}function vs(_,D,X,V,W,we){B!==null&&W.isNodeMaterial&&B.setObject(_,W),_.onBeforeRender(C,D,X,V,W,we),_.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),W.onBeforeRender(C,D,X,V,_,we),W.transparent===!0&&W.side===dn&&W.forceSinglePass===!1?(W.side=Vt,W.needsUpdate=!0,C.renderBufferDirect(X,D,V,W,_,we),W.side=li,W.needsUpdate=!0,C.renderBufferDirect(X,D,V,W,_,we),W.side=dn):C.renderBufferDirect(X,D,V,W,_,we),_.onAfterRender(C,D,X,V,W,we)}function Tr(_){let D=0;for(let X of _)X.texture!==null&&D++;return D}function fi(_,D,X){D.isScene!==!0&&(D=et);let V=He.get(_),W=b.state.lights,we=b.state.shadowsArray,Ue=W.state.version,Ee=j.getParameters(_,W.state,we,D,X,b.state.lightProbeGridArray),Ie=j.getProgramCacheKey(Ee),$e=V.programs;V.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let je=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;V.envMap=w.get(_.envMap||V.environment,je),V.envMapRotation=V.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,$e===void 0&&(_.addEventListener("dispose",Ne),$e=new Map,V.programs=$e,V.programVariants=new Map);let ut=$e.get(Ie);if(ut!==void 0){if(V.currentProgram===ut&&V.lightsStateVersion===Ue)return Cr(_,Ee),ut}else Ee.uniforms=j.getUniforms(_),B!==null&&_.isNodeMaterial&&B.build(_,X,Ee),_.onBeforeCompile(Ee,C),ut=j.acquireProgram(Ee,Ie),$e.set(Ie,ut),V.uniforms=Ee.uniforms;let Be=V.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Be.clippingPlanes=Y.uniform),Cr(_,Ee),V.needsLights=Nh(_),V.lightsStateVersion=Ue,V.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.sunLights.value=W.state.sun,Be.sunLightShadows.value=W.state.sunShadow,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.sunShadowMatrix.value=W.state.sunShadowMatrix,Be.sunShadowCascade.value=W.state.sunShadowCascade,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Tr(b.state.lightProbeGridArray),V.currentProgram=ut,V.uniformsList=null,ut}function Ar(_,D,X,V,W){let we=He.get(_),Ue=we.currentProgram.id+","+V+","+W,Ee=we.programVariants.get(Ue);return Ee===void 0?(Ee=fi(_,D,X),we.programVariants.set(Ue,Ee)):(we.currentProgram=Ee,we.uniformsList=null,we.outputColorSpace=V,we.toneMapping=W),Ee}function Di(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=hs.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Cr(_,D){let X=He.get(_);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function Lh(_,D,X,V,W){D.isScene!==!0&&(D=et),Xe.resetTextureUnits();let we=D.fog,Ue=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,Ee=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ft.workingColorSpace,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,$e=w.get(V.envMap||Ue,Ie),je=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ut=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Be=!!X.morphAttributes.position,dt=!!X.morphAttributes.normal,Dt=!!X.morphAttributes.color,Mt=Un;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Mt=C.toneMapping);let bt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Wt=bt!==void 0?bt.length:0,Fe=He.get(V),Kt=b.state.lights;if(he===!0&&(Se===!0||_!==te)){let Tt=_===te&&V.id===z;Y.setState(V,_,Tt)}let xt=!1,pi=!1;V.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Kt.state.version||W.isBatchedMesh&&Fe.batching===!1||!W.isBatchedMesh&&Fe.batching===!0||W.isBatchedMesh&&Fe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Fe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Fe.instancing===!1||!W.isInstancedMesh&&Fe.instancing===!0||W.isSkinnedMesh&&Fe.skinning===!1||!W.isSkinnedMesh&&Fe.skinning===!0||W.isInstancedMesh&&Fe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Fe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Fe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Fe.instancingMorph===!1&&W.morphTexture!==null||Fe.envMap!==$e||V.fog===!0&&Fe.fog!==we||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Y.numPlanes||Fe.numIntersection!==Y.numIntersection)||Fe.vertexAlphas!==je||Fe.vertexTangents!==ut||Fe.morphTargets!==Be||Fe.morphNormals!==dt||Fe.morphColors!==Dt||Fe.morphTargetsCount!==Wt||Fe.numLightProbeGrids!==Tr(b.state.lightProbeGridArray)?xt=!0:(Fe.outputColorSpace!==Ee||Fe.toneMapping!==Mt)&&(pi=!0):(xt=!0,Fe.__version=V.version);let Xt=Fe.currentProgram;(xt===!0||pi===!0)&&(Xt=pi===!0?Ar(V,D,W,Ee,Mt):fi(V,D,W),B&&V.isNodeMaterial&&B.onUpdateProgram(V,Xt,Fe));let Rr=!1,Kn=!1,mi=!1,gt=Xt.getUniforms(),zt=Fe.uniforms;if(de.useProgram(Xt.program)&&(Rr=!0,Kn=!0,mi=!0),V.id!==z&&(z=V.id,Kn=!0),Rr||te!==_){de.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),gt.setValue(L,"projectionMatrix",_.projectionMatrix),gt.setValue(L,"viewMatrix",_.matrixWorldInverse);let Ft=gt.map.cameraPosition;Ft!==void 0&&Ft.setValue(L,qe.setFromMatrixPosition(_.matrixWorld)),st.logarithmicDepthBuffer&&gt.setValue(L,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&gt.setValue(L,"isOrthographic",_.isOrthographicCamera===!0),te!==_&&(te=_,Kn=!0,mi=!0)}if(Fe.needsLights&&(Kt.state.sunShadowMap.length>0&&gt.setValue(L,"sunShadowMap",Kt.state.sunShadowMap,Xe),Kt.state.directionalShadowMap.length>0&&gt.setValue(L,"directionalShadowMap",Kt.state.directionalShadowMap,Xe),Kt.state.spotShadowMap.length>0&&gt.setValue(L,"spotShadowMap",Kt.state.spotShadowMap,Xe),Kt.state.pointShadowMap.length>0&&gt.setValue(L,"pointShadowMap",Kt.state.pointShadowMap,Xe)),W.isSkinnedMesh){gt.setOptional(L,W,"bindMatrix"),gt.setOptional(L,W,"bindMatrixInverse");let Tt=W.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),gt.setValue(L,"boneTexture",Tt.boneTexture,Xe))}W.isBatchedMesh&&(gt.setOptional(L,W,"batchingTexture"),gt.setValue(L,"batchingTexture",W._matricesTexture,Xe),gt.setOptional(L,W,"batchingIdTexture"),gt.setValue(L,"batchingIdTexture",W._indirectTexture,Xe),gt.setOptional(L,W,"batchingColorTexture"),W._colorsTexture!==null&&gt.setValue(L,"batchingColorTexture",W._colorsTexture,Xe));let pn=X.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&R.update(W,X,Xt),(Kn||Fe.receiveShadow!==W.receiveShadow)&&(Fe.receiveShadow=W.receiveShadow,gt.setValue(L,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(zt.envMapIntensity.value=D.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=Y0()),Kn){if(gt.setValue(L,"toneMappingExposure",C.toneMappingExposure),Fe.needsLights&&Dh(zt,mi),we&&V.fog===!0&&le.refreshFogUniforms(zt,we),le.refreshMaterialUniforms(zt,V,_e,ke,b.state.transmissionRenderTarget[_.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Tt=S,Ft=0;for(let En of b.state.lightProbeGridArray)En.texture!==null&&(Tt.textures[Ft]=En.texture,Tt.min[Ft]=En.boundingBox.min,Tt.max[Ft]=En.boundingBox.max,Tt.resolution[Ft]=En.resolution,Tt.intensity[Ft]=En.intensity,Ft++);for(let En in Tt)Tt[En].length=Ft;zt.probesSH.value=Tt.textures,zt.probesMin.value=Tt.min,zt.probesMax.value=Tt.max,zt.probesResolution.value=Tt.resolution,zt.probesIntensity.value=Tt.intensity}hs.upload(L,Di(Fe),zt,Xe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(hs.upload(L,Di(Fe),zt,Xe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&gt.setValue(L,"center",W.center),gt.setValue(L,"modelViewMatrix",W.modelViewMatrix),gt.setValue(L,"normalMatrix",W.normalMatrix),gt.setValue(L,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Tt=V.uniformsGroups;for(let Ft=0,En=Tt.length;Ft<En;Ft++){let uc=Tt[Ft];xe.update(uc,Xt),xe.bind(uc,Xt)}}return Xt}function Dh(_,D){_.ambientLightColor.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function Nh(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(_,D,X){let V=He.get(_);V.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),He.get(_.texture).__webglTexture=D,He.get(_.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let X=He.get(_);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,X=0){Q=_,K=D,G=X;let V=null,W=!1,we=!1;if(_){let Ee=He.get(_);if(Ee.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(L.FRAMEBUFFER,Ee.__webglFramebuffer),ge.copy(_.viewport),Te.copy(_.scissor),Ye=_.scissorTest,de.viewport(ge),de.scissor(Te),de.setScissorTest(Ye),z=-1;return}else if(Ee.__webglFramebuffer===void 0)Xe.setupRenderTarget(_);else if(Ee.__hasExternalTextures)Xe.rebindTextures(_,He.get(_.texture).__webglTexture,He.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let je=_.depthTexture;if(Ee.__boundDepthTexture!==je){if(je!==null&&He.has(je)&&(_.width!==je.image.width||_.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(_)}}let Ie=_.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(we=!0);let $e=He.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray($e[D])?V=$e[D][X]:V=$e[D],W=!0):_.samples>0&&Xe.useMultisampledRTT(_)===!1?V=He.get(_).__webglMultisampledFramebuffer:Array.isArray($e)?V=$e[X]:V=$e,ge.copy(_.viewport),Te.copy(_.scissor),Ye=_.scissorTest}else ge.copy(ze).multiplyScalar(_e).round(),Te.copy(Ze).multiplyScalar(_e).round(),Ye=We;if(X!==0&&(V=N),de.bindFramebuffer(L.FRAMEBUFFER,V)&&de.drawBuffers(_,V),de.viewport(ge),de.scissor(Te),de.setScissorTest(Ye),W){let Ee=He.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ee.__webglTexture,X)}else if(we){let Ee=D;for(let Ie=0;Ie<_.textures.length;Ie++){let $e=He.get(_.textures[Ie]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ie,$e.__webglTexture,X,Ee)}}else if(_!==null&&X!==0){let Ee=He.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,X)}z=-1};function hc(_){let D=He.get(_);return(D.__readFormat!==_.format||D.__readType!==_.type)&&(D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=st.textureFormatReadable(_.format),D.__typeReadable=st.textureTypeReadable(_.type)),D}this.readRenderTargetPixels=function(_,D,X,V,W,we,Ue,Ee=0){if(!(_&&_.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=He.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let $e=de.getBoundFramebuffer(L.READ_FRAMEBUFFER);de.bindFramebuffer(L.READ_FRAMEBUFFER,Ie);try{let je=_.textures[Ee],ut=je.format,Be=je.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ee);let dt=hc(je);if(dt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=_.width-V&&X>=0&&X<=_.height-W&&L.readPixels(D,X,V,W,ce.convert(ut),ce.convert(Be),we)}finally{de.bindFramebuffer(L.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(_,D,X,V,W,we,Ue,Ee=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=He.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(D>=0&&D<=_.width-V&&X>=0&&X<=_.height-W){let $e=de.getBoundFramebuffer(L.READ_FRAMEBUFFER);de.bindFramebuffer(L.READ_FRAMEBUFFER,Ie);let je=_.textures[Ee],ut=je.format,Be=je.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ee);let dt=hc(je);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.bufferData(L.PIXEL_PACK_BUFFER,we.byteLength,L.STREAM_READ),L.readPixels(D,X,V,W,ce.convert(ut),ce.convert(Be),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(L.READ_FRAMEBUFFER,$e);let Mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Rd(L,Mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,we),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Dt),L.deleteSync(Mt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,X=0){let V=Math.pow(2,-X),W=Math.floor(_.image.width*V),we=Math.floor(_.image.height*V),Ue=D!==null?D.x:0,Ee=D!==null?D.y:0;Xe.setTexture2D(_,0),de.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ue,Ee,W,we),de.unbindTexture()},this.copyTextureToTexture=function(_,D,X=null,V=null,W=0,we=0){let Ue,Ee,Ie,$e,je,ut,Be,dt,Dt,Mt=_.isCompressedTexture?_.mipmaps[we]:_.image;if(X!==null)Ue=X.max.x-X.min.x,Ee=X.max.y-X.min.y,Ie=X.isBox3?X.max.z-X.min.z:1,$e=X.min.x,je=X.min.y,ut=X.isBox3?X.min.z:0;else{let gt=Math.pow(2,-W);Ue=Math.floor(_.width*gt),Ee=Math.floor(_.height*gt),_.isDataArrayTexture?Ie=Mt.depth:_.isData3DTexture?Ie=Math.floor(Mt.depth*gt):Ie=1,$e=0,je=0,ut=0}V!==null?(Be=V.x,dt=V.y,Dt=V.z):(Be=0,dt=0,Dt=0);let bt=ce.convert(D.format),Wt=ce.convert(D.type),Fe;D.isData3DTexture?(Xe.setTexture3D(D,0),Fe=L.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Xe.setTexture2DArray(D,0),Fe=L.TEXTURE_2D_ARRAY):(Xe.setTexture2D(D,0),Fe=L.TEXTURE_2D),de.activeTexture(L.TEXTURE0),de.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,D.flipY),de.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),de.pixelStorei(L.UNPACK_ALIGNMENT,D.unpackAlignment);let Kt=de.getParameter(L.UNPACK_ROW_LENGTH),xt=de.getParameter(L.UNPACK_IMAGE_HEIGHT),pi=de.getParameter(L.UNPACK_SKIP_PIXELS),Xt=de.getParameter(L.UNPACK_SKIP_ROWS),Rr=de.getParameter(L.UNPACK_SKIP_IMAGES);de.pixelStorei(L.UNPACK_ROW_LENGTH,Mt.width),de.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt.height),de.pixelStorei(L.UNPACK_SKIP_PIXELS,$e),de.pixelStorei(L.UNPACK_SKIP_ROWS,je),de.pixelStorei(L.UNPACK_SKIP_IMAGES,ut);let Kn=_.isDataArrayTexture||_.isData3DTexture,mi=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let gt=He.get(_),zt=He.get(D),pn=He.get(gt.__renderTarget),Tt=He.get(zt.__renderTarget);de.bindFramebuffer(L.READ_FRAMEBUFFER,pn.__webglFramebuffer),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ft=0;Ft<Ie;Ft++)Kn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,He.get(_).__webglTexture,W,ut+Ft),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,He.get(D).__webglTexture,we,Dt+Ft)),L.blitFramebuffer($e,je,$e+Ue,je+Ee,Be,dt,Be+Ue,dt+Ee,L.DEPTH_BUFFER_BIT,L.NEAREST);de.bindFramebuffer(L.READ_FRAMEBUFFER,null),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(W!==0||_.isRenderTargetTexture||He.has(_)){let gt=He.get(_),zt=He.get(D);de.bindFramebuffer(L.READ_FRAMEBUFFER,k),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let pn=0;pn<Ie;pn++)Kn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.__webglTexture,W,ut+pn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gt.__webglTexture,W),mi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.__webglTexture,we,Dt+pn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zt.__webglTexture,we),W!==0?L.blitFramebuffer($e,je,$e+Ue,je+Ee,Be,dt,Be+Ue,dt+Ee,L.COLOR_BUFFER_BIT,L.NEAREST):mi?L.copyTexSubImage3D(Fe,we,Be,dt,Dt+pn,$e,je,Ue,Ee):L.copyTexSubImage2D(Fe,we,Be,dt,$e,je,Ue,Ee);de.bindFramebuffer(L.READ_FRAMEBUFFER,null),de.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else mi?_.isDataTexture||_.isData3DTexture?L.texSubImage3D(Fe,we,Be,dt,Dt,Ue,Ee,Ie,bt,Wt,Mt.data):D.isCompressedArrayTexture?L.compressedTexSubImage3D(Fe,we,Be,dt,Dt,Mt.width,Mt.height,Ie,bt,Mt.data):L.texSubImage3D(Fe,we,Be,dt,Dt,Ue,Ee,Ie,bt,Wt,Mt):_.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,we,Be,dt,Ue,Ee,bt,Wt,Mt.data):_.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,we,Be,dt,Mt.width,Mt.height,bt,Mt.data):L.texSubImage2D(L.TEXTURE_2D,we,Be,dt,Ue,Ee,bt,Wt,Mt);de.pixelStorei(L.UNPACK_ROW_LENGTH,Kt),de.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xt),de.pixelStorei(L.UNPACK_SKIP_PIXELS,pi),de.pixelStorei(L.UNPACK_SKIP_ROWS,Xt),de.pixelStorei(L.UNPACK_SKIP_IMAGES,Rr),we===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&L.generateMipmap(Fe),de.unbindTexture()},this.initRenderTarget=function(_){He.get(_).__webglFramebuffer===void 0&&Xe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Xe.setTextureCube(_,0):_.isData3DTexture?Xe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Xe.setTexture2DArray(_,0):Xe.setTexture2D(_,0),de.unbindTexture()},this.resetState=function(){K=0,G=0,Q=null,de.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var Lo=class extends Si{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new mt;e.deleteAttribute("uv");let t=new Ot({side:Vt}),n=new Ot,s=new Ti(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ce(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Hs(e,n,6),o=new Zt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ce(e,ms(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ce(e,ms(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let d=new Ce(e,ms(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let h=new Ce(e,ms(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let u=new Ce(e,ms(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new Ce(e,ms(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ms(i){return new nr({color:0,emissive:16777215,emissiveIntensity:i})}function J0(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function Do(i){return Math.max(0,Math.min(1,i))}function No({orientation:i="vertical",bg:e="#1e293b",finLight:t="#e2e8f0",finShadow:n="#64748b",tubeColor:s="#f8fafc",tubeCount:r=46,finWaveCount:a=150}={}){let l=document.createElement("canvas");l.width=1024,l.height=1024;let c=l.getContext("2d"),d=document.createElement("canvas");d.width=1024,d.height=1024;let h=d.getContext("2d"),u=document.createElement("canvas");u.width=1024,u.height=1024;let p=u.getContext("2d");if(c.fillStyle=e,c.fillRect(0,0,1024,1024),h.fillStyle="#202020",h.fillRect(0,0,1024,1024),p.fillStyle="#c8c8c8",p.fillRect(0,0,1024,1024),i==="vertical"){let g=1024/r,E=1024/a;for(let T=0;T<a;T++){let S=T*E,A=T%2===0;c.fillStyle=A?t:n,c.fillRect(0,S,1024,Math.max(1.5,E*.65)),h.fillStyle=A?"#b5b5b5":"#3a3a3a",h.fillRect(0,S,1024,Math.max(1.5,E*.65))}for(let T=0;T<r;T++){let S=T*g,A=Math.max(2.2,g*.32);c.fillStyle="rgba(15, 23, 42, 0.45)",c.fillRect(S-1.2,0,A+2.4,1024);let b=c.createLinearGradient(S,0,S+A,0);b.addColorStop(0,"#94a3b8"),b.addColorStop(.45,s),b.addColorStop(1,"#cbd5e1"),c.fillStyle=b,c.fillRect(S,0,A,1024),h.fillStyle="#ffffff",h.fillRect(S,0,A,1024),p.fillStyle="#484848",p.fillRect(S,0,A,1024)}}else{let g=1024/r,E=1024/a;for(let T=0;T<a;T++){let S=T*E,A=T%2===0;c.fillStyle=A?t:n,c.fillRect(S,0,Math.max(1.5,E*.62),1024),h.fillStyle=A?"#b8b8b8":"#303030",h.fillRect(S,0,Math.max(1.5,E*.62),1024)}for(let T=0;T<r;T++){let S=T*g,A=Math.max(3,g*.38);c.fillStyle="rgba(10, 18, 32, 0.52)",c.fillRect(0,S-1.5,1024,A+3);let b=c.createLinearGradient(0,S,0,S+A);b.addColorStop(0,"#94a3b8"),b.addColorStop(.4,s),b.addColorStop(1,"#64748b"),c.fillStyle=b,c.fillRect(0,S,1024,A),h.fillStyle="#ffffff",h.fillRect(0,S,1024,A),p.fillStyle="#454545",p.fillRect(0,S,1024,A)}}let x=new bn(l);x.wrapS=jt,x.wrapT=jt,x.anisotropy=8,x.colorSpace=Gt;let y=new bn(d);y.wrapS=jt,y.wrapT=jt;let f=new bn(u);return f.wrapS=jt,f.wrapT=jt,{map:x,bumpMap:y,roughnessMap:f}}function Uo(i,e,t){if(typeof window>"u"||window.location.protocol==="file:")return;let n=new Image;n.crossOrigin="anonymous",n.onload=()=>{try{let s=document.createElement("canvas");s.width=512,s.height=512;let r=s.getContext("2d"),a=n.width*e.x,o=n.height*e.y,l=n.width*e.w,c=n.height*e.h;r.drawImage(n,a,o,l,c,0,0,512,512);let d=new bn(s);d.anisotropy=8,d.colorSpace=Gt,t.map=d,t.needsUpdate=!0}catch{}},n.src=i}function K0(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#181e29",e.fillRect(0,0,256,256);for(let n=0;n<4200;n++){let s=Math.random()*256,r=Math.random()*256,a=18+Math.floor(Math.random()*24);e.fillStyle=`rgb(${a},${a+3},${a+8})`,e.fillRect(s,r,1.5,1.5)}let t=new bn(i);return t.wrapS=jt,t.wrapT=jt,t.repeat.set(4,4),t}function j0(){let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#d1d5db",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=2){let s=195+Math.floor(Math.random()*42);e.fillStyle=`rgb(${s},${s+3},${s+7})`,e.fillRect(0,n,256,1)}let t=new bn(i);return t.wrapS=jt,t.wrapT=jt,t}function Q0(){let i=document.createElement("canvas");i.width=512,i.height=112;let e=i.getContext("2d");e.fillStyle="#071225",e.fillRect(0,0,512,112),e.strokeStyle="#e5b85c",e.lineWidth=4,e.strokeRect(4,4,504,104),e.fillStyle="#c7753e";for(let n=0;n<3;n++){e.beginPath();let s=28+n*16;e.moveTo(s,86),e.lineTo(s+10,86),e.lineTo(s+26,26),e.lineTo(s+16,26),e.closePath(),e.fill()}e.fillStyle="#ffffff",e.font="bold 40px sans-serif",e.textAlign="left",e.textBaseline="middle",e.fillText("ASCO",84,48),e.fillStyle="#e5b85c",e.font="bold 17px monospace",e.fillText("OEM THERMAL \u2022 PRESSURE TESTED",84,82);let t=new bn(i);return t.colorSpace=Gt,t}function ex(i,e){let t=document.createElement("div");t.className="absolute inset-0 pointer-events-none overflow-hidden z-[5]";let n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("class","absolute inset-0 w-full h-full pointer-events-none"),t.appendChild(n);let s=e.map(r=>{let a=document.createElementNS("http://www.w3.org/2000/svg","line");a.setAttribute("stroke",r.strokeColor),a.setAttribute("stroke-width","1.6"),a.setAttribute("stroke-dasharray","4 3"),a.setAttribute("stroke-linecap","round"),n.appendChild(a);let o=document.createElementNS("http://www.w3.org/2000/svg","circle");o.setAttribute("r","4"),o.setAttribute("fill",r.strokeColor),o.setAttribute("stroke","#020617"),o.setAttribute("stroke-width","1.5"),n.appendChild(o);let l=document.createElement("div");return l.title=`${r.title} (${r.code})`,l.className="absolute top-0 left-0 w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] rounded-2xl bg-white/95 p-1 shadow-lg shadow-black/40 border-2 transition-opacity duration-150 will-change-transform flex items-center justify-center overflow-hidden",l.style.borderColor=r.strokeColor,l.style.transform="translate(-9999px, -9999px)",l.innerHTML=`<img src="${r.imageUrl}" alt="${r.title}" class="w-full h-full object-contain rounded-xl" />`,t.appendChild(l),{...r,card:l,line:a,dot:o}});return i.appendChild(t),{layer:t,items:s}}function tx(i,e,t,n,s){let r=new Ht,a=new Ce(new Ct(i*.28,i*.3,.12,28),n);a.rotation.x=Math.PI/2,r.add(a);let o=new Ce(new Yn(i*.2,.015,8,24),s);o.position.z=-.06,r.add(o);let l=new Ce(new Yn(i*.94,.024,10,40),t);r.add(l);let c=new ns;c.moveTo(i*.26,-.04),c.quadraticCurveTo(i*.58,-.13,i*.92,-.03),c.lineTo(i*.92,.09),c.quadraticCurveTo(i*.56,.03,i*.26,.06),c.closePath();let d=new er(c,{depth:.018,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.005,bevelThickness:.005});for(let h=0;h<e;h++){let u=h/e*Math.PI*2,p=new Ht;p.rotation.z=u;let x=new Ce(d,t);x.rotation.x=.44,x.position.z=-.01,p.add(x),r.add(p)}return r}function _h(i,e,t,n){let s=new Ht,r=new Ce(new mt(i,.055,e),n);s.add(r);let a=new mt(.055,.06,.024),o=(i-.14)/t;for(let l=0;l<t;l++){let c=-(i-.14)/2+l*o,d=new Ce(a,n);d.position.set(c,.02,e/2+.006),s.add(d);let h=new Ce(a,n);h.position.set(c,.02,-(e/2+.006)),s.add(h)}return s}function yh({canvas:i,onProgressChange:e}){let t=new Ro({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.toneMapping=dr,t.toneMappingExposure=1.24;let n=new Si,s=new us(t),r=s.fromScene(new Lo,.04).texture;n.environment=r,n.environmentIntensity=.95;let a=new Yt(35,1,.1,100);a.position.set(4.8,2.35,6.75),a.lookAt(0,.05,0);let o=new sr(15857145,726312,1.35);n.add(o);let l=new as(16777215,2.65);l.position.set(6,10,8),n.add(l);let c=new as(3718648,1.9);c.position.set(-7,4,-6),n.add(c);let d=new Ti(15054940,2.6,22);d.position.set(4.5,-2.5,4.5),n.add(d);let h=new Ht;n.add(h);let u=j0(),p=K0(),x=No({orientation:"vertical",bg:"#1e293b",finLight:"#e2e8f0",finShadow:"#64748b",tubeColor:"#ffffff",tubeCount:44,finWaveCount:150}),y=No({orientation:"horizontal",bg:"#0f172a",finLight:"#cbd5e1",finShadow:"#334155",tubeColor:"#f1f5f9",tubeCount:38,finWaveCount:130}),f=No({orientation:"horizontal",bg:"#0b1220",finLight:"#94a3b8",finShadow:"#1e293b",tubeColor:"#f8fafc",tubeCount:9,finWaveCount:95}),g=No({orientation:"horizontal",bg:"#111827",finLight:"#cbd5e1",finShadow:"#334155",tubeColor:"#f8fafc",tubeCount:22,finWaveCount:95}),E=new Ot({color:15397110,map:x.map,bumpMap:x.bumpMap,bumpScale:.04,roughnessMap:x.roughnessMap,metalness:.88,roughness:.32}),T=new Ot({color:14412542,map:y.map,bumpMap:y.bumpMap,bumpScale:.032,roughnessMap:y.roughnessMap,metalness:.9,roughness:.28}),S=new Ot({color:15857145,map:f.map,bumpMap:f.bumpMap,bumpScale:.048,roughnessMap:f.roughnessMap,metalness:.92,roughness:.24}),A=new Ot({color:14870768,map:g.map,bumpMap:g.bumpMap,bumpScale:.035,metalness:.88,roughness:.3});Uo("./assets/products/armco/armco-18.jpg",{x:.2,y:.32,w:.6,h:.4},E),Uo("./assets/products/armco/armco-34.jpg",{x:.18,y:.25,w:.64,h:.42},T),Uo("./assets/products/armco/armco-39.jpg",{x:.24,y:.44,w:.52,h:.1},S),Uo("./assets/products/armco/armco-45.jpg",{x:.2,y:.32,w:.48,h:.32},A);let b=new Ot({color:14870768,map:u,metalness:.92,roughness:.22}),m=new Ot({color:1580585,map:p,bumpMap:p,bumpScale:.012,metalness:.14,roughness:.52}),M=new Ot({color:988970,metalness:.06,roughness:.88}),U=new Ot({color:1452100,metalness:.7,roughness:.28}),C=new Ot({color:15054940,metalness:.86,roughness:.24}),F=new Ot({color:14251782,metalness:.88,roughness:.22}),B=new Ot({color:132631,metalness:.2,roughness:.9}),N=new Ce(new ss(2.35,2.41,72),new Mi({color:15054940,side:dn,transparent:!0,opacity:.4}));N.rotation.x=-Math.PI/2,N.position.y=-1.78,h.add(N);let k=new Ce(new ss(2.9,2.94,72),new Mi({color:3718648,side:dn,transparent:!0,opacity:.28}));k.rotation.x=-Math.PI/2,k.position.y=-1.79,h.add(k);let H=new Ht,K=new Ce(new mt(3.16,1.82,.24),E);H.add(K),[-1.61,1.61].forEach(se=>{let ie=new Ce(new mt(.065,1.86,.28),b);ie.position.set(se,0,0),H.add(ie)});let G=_h(3.28,.3,34,b);G.position.y=.935,H.add(G);let Q=_h(3.28,.3,34,b);Q.rotation.x=Math.PI,Q.position.y=-.935,H.add(Q),h.add(H);let z=new Ht,te=new Ce(new mt(3.32,.22,.34),m);te.position.set(0,1.07,0),z.add(te);let ge=new Ce(new Ct(.15,.17,3.3,20),m);ge.rotation.z=Math.PI/2,ge.position.set(0,1.15,0),z.add(ge);for(let se=-5;se<=5;se++){if(Math.abs(se+1)<1)continue;let ie=new Ce(new mt(.04,.26,.37),m);ie.position.set(se*.28,1.11,0),z.add(ie)}[-.98,.98].forEach(se=>{let ie=new Ce(new Ct(.055,.065,.08,14),m);ie.position.set(se,1.29,0),z.add(ie);let oe=new Ce(new Ct(.025,.035,.16,12),m);oe.position.set(se,1.4,0),z.add(oe)});let Te=new Ce(new Ct(.026,.026,.18,12),m);Te.rotation.z=Math.PI/2,Te.position.set(1.72,1.18,0),z.add(Te);let Ye=new Ce(new Ct(.115,.115,.34,22),m);Ye.rotation.x=Math.PI/2.2,Ye.position.set(-.42,1.16,.22),z.add(Ye);let Z=new Ce(new Ct(.088,.088,.36,18),B);Z.rotation.x=Math.PI/2.2,Z.position.set(-.42,1.16,.22),z.add(Z);let ye=new Ce(new Yn(.122,.018,10,22),m);ye.position.set(-.42,1.18,.37),z.add(ye);let Le=new Ot({map:Q0(),metalness:.35,roughness:.28}),ke=new Ce(new mt(1.18,.22,.03),Le);ke.position.set(.42,1.1,.18),z.add(ke);let _e=new Ce(new mt(3.32,.22,.34),m);_e.position.set(0,-1.07,0),z.add(_e);let Oe=new Ce(new Ct(.15,.17,3.3,20),m);Oe.rotation.z=Math.PI/2,Oe.position.set(0,-1.15,0),z.add(Oe),[-1.02,1.02].forEach(se=>{let ie=new Ce(new mt(.18,.15,.2),M);ie.position.set(se,-1.32,0),z.add(ie)});let pt=new Ce(new Ct(.115,.115,.36,22),m);pt.rotation.x=Math.PI/4,pt.position.set(-.62,-1.26,.12),z.add(pt);let ze=new Ce(new Ct(.088,.088,.38,18),B);ze.rotation.x=Math.PI/4,ze.position.set(-.62,-1.26,.12),z.add(ze);let Ze=new Ce(new Ct(.048,.048,.14,14),F);Ze.position.set(-.18,-1.32,.04),z.add(Ze),h.add(z);let We=new Ht,ee=new Ce(new mt(3.22,.18,.18),m);ee.position.set(0,.84,0),We.add(ee);let fe=new Ce(new mt(3.22,.18,.18),m);fe.position.set(0,-.84,0),We.add(fe),[-1.56,1.56].forEach(se=>{let ie=new Ce(new mt(.14,1.84,.22),m);ie.position.set(se,0,0),We.add(ie)}),[-.86,.86].forEach(se=>{let ie=new Ce(new mt(1.24,.54,.06),m);ie.position.set(se,.52,.03),We.add(ie)});let he=[];[-.76,.76].forEach((se,ie)=>{let Ne=new Ce(new Yn(.69,.042,12,40),m);Ne.position.set(se,-.1,0),We.add(Ne);for(let De=0;De<4;De++){let Ge=De/4*Math.PI*2+.35,ht=new Ce(new mt(1.36,.032,.032),m);ht.position.set(se,-.1,-.09),ht.rotation.z=Ge,We.add(ht)}let I=tx(.64,7,m,b,C);I.position.set(se,-.1,.01),We.add(I),he.push(I);let q=new Ce(new Ct(.21,.21,.14,24),m);q.rotation.x=Math.PI/2,q.position.set(se,-.1,-.08),We.add(q);let Ae=new Ce(new Ct(.03,.03,.16,10),ie===0?C:U);Ae.rotation.x=Math.PI/2,Ae.position.set(se,-.1,-.08),We.add(Ae)});let Se=new si([new P(-1.18,.62,-.1),new P(-.92,.35,-.11),new P(-.76,-.04,-.12),new P(.02,.45,-.11),new P(.76,-.04,-.12)]),be=new Ce(new Ei(Se,32,.022,8,!1),M);We.add(be);let qe=new Ce(new mt(.11,.16,.09),m);qe.position.set(-1.18,.66,-.08),We.add(qe),h.add(We);let ue=new Ht,et=new Ce(new mt(2.86,1.54,.11),T);ue.add(et),[-1.47,1.47].forEach(se=>{let ie=new Ce(new Ct(.068,.068,1.62,20),b);ie.position.set(se,0,0),ue.add(ie)});let it=new Ce(new Ct(.095,.095,1.18,24),b);it.position.set(1.68,-.08,.02),ue.add(it);let at=new Ce(new Ct(.1,.1,.07,24),U);at.position.set(1.68,.52,.02),ue.add(at),[-.45,.32].forEach(se=>{let ie=new Ce(new mt(.28,.075,.14),b);ie.position.set(1.56,se,.02),ue.add(ie)});let L=new si([new P(-1.47,-.68,0),new P(-1.72,-.68,.02),new P(-1.72,.18,.02),new P(-1.82,.32,.04)]),St=new Ce(new Ei(L,28,.028,10,!1),b);ue.add(St);let tt=new Ce(new mt(.18,.16,.12),b);tt.position.set(-1.78,.35,.04),ue.add(tt),[-.45,.55].forEach((se,ie)=>{let oe=new Ce(new mt(.18,.08,.06),b);oe.position.set(ie===0?-1.58:1.58,se,0),ue.add(oe)}),h.add(ue);let st=new Ht,de=new Ce(new mt(2.38,.44,.28),S);st.add(de),[-.23,.23].forEach(se=>{let ie=new Ce(new mt(2.42,.04,.3),b);ie.position.y=se,st.add(ie)}),[-1.34,1.34].forEach(se=>{let ie=se>0?1:-1,oe=new Ce(new mt(.28,.48,.3),m);oe.position.set(se,0,0),st.add(oe),[-.31,.31].forEach(q=>{let Ae=new Ce(new Ct(.08,.08,.06,16),m);Ae.rotation.x=Math.PI/2,Ae.position.set(se+ie*.03,q,0),st.add(Ae);let De=new Ce(new Ct(.035,.035,.07,12),B);De.rotation.x=Math.PI/2,De.position.set(se+ie*.03,q,0),st.add(De)});let Ne=new Ce(new Ct(.115,.125,.34,20),m);Ne.rotation.z=ie*(Math.PI/2.3),Ne.position.set(se+ie*.25,ie<0?-.05:.02,0),st.add(Ne);let I=new Ce(new Ct(.088,.088,.36,16),B);I.rotation.z=ie*(Math.PI/2.3),I.position.copy(Ne.position),st.add(I)}),h.add(st);let ct=new Ht,He=new Ce(new mt(.92,.62,.16),A);ct.add(He),[-.49,.49].forEach(se=>{let ie=new Ce(new mt(.08,.66,.19),b);ie.position.set(se,0,0),ct.add(ie)}),[-.32,.32].forEach(se=>{let ie=new Ce(new mt(.98,.04,.18),b);ie.position.set(0,se,0),ct.add(ie)}),[[new P(.52,.18,.02),new P(.7,.18,.02),new P(.76,.07,.02),new P(.92,.07,.02)],[new P(.52,-.14,-.02),new P(.7,-.14,-.02),new P(.76,-.04,-.02),new P(.9,-.04,-.02)]].forEach(se=>{let ie=new si(se),oe=new Ce(new Ei(ie,24,.036,12,!1),b);ct.add(oe);let Ne=se[se.length-1],I=new Ce(new Yn(.042,.012,8,16),b);I.rotation.y=Math.PI/2,I.position.copy(Ne),ct.add(I)}),h.add(ct);let Xe=[{key:"core",target:H,imageUrl:"./assets/products/armco/armco-18.jpg",title:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u06F2\u06F0\u06F6",code:"ASC-AL-118",strokeColor:"#e5b85c",posX:.02,posY:.44},{key:"condenser",target:ue,imageUrl:"./assets/products/armco/armco-34.jpg",title:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u06F2\u06F0\u06F6",code:"ASC-CN-134",strokeColor:"#38bdf8",posX:.98,posY:.4},{key:"fan",target:We,imageUrl:"./assets/products/armco/armco-1.jpg",title:"\u0645\u062C\u0645\u0648\u0639\u0647 \u0641\u0646 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631",code:"ASC-AL-101",strokeColor:"#e5b85c",posX:.16,posY:.06},{key:"tanks",target:z,imageUrl:"./assets/products/armco/armco-17.jpg",title:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u06F2\u06F0\u06F6 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC",code:"ASC-AL-117",strokeColor:"#38bdf8",posX:.8,posY:.06},{key:"intercooler",target:st,imageUrl:"./assets/products/armco/armco-39.jpg",title:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062F\u0646\u0627",code:"ASC-IC-139",strokeColor:"#e5b85c",posX:.18,posY:.94},{key:"heater",target:ct,imageUrl:"./assets/products/armco/armco-45.jpg",title:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u06F4\u06F0\u06F5",code:"ASC-HT-145",strokeColor:"#38bdf8",posX:.82,posY:.92}],w=i.parentElement?ex(i.parentElement,Xe):{layer:null,items:[]},v=new P,O=new P,re=!0,j=[{key:"core",group:H,explodedPos:new P(0,.12,0),assembledPos:new P(0,.25,0),explodedRot:new Pt(.03,-.06,0),assembledRot:new Pt(0,0,0),range:[0,.42]},{key:"tanks",group:z,explodedPos:new P(0,.85,0),assembledPos:new P(0,.25,0),explodedRot:new Pt(0,.05,0),assembledRot:new Pt(0,0,0),range:[.08,.56]},{key:"fan",group:We,explodedPos:new P(0,.2,-2.05),assembledPos:new P(0,.25,-.25),explodedRot:new Pt(0,-.1,0),assembledRot:new Pt(0,0,0),range:[.22,.72]},{key:"condenser",group:ue,explodedPos:new P(0,.2,2),assembledPos:new P(0,.25,.32),explodedRot:new Pt(0,.08,0),assembledRot:new Pt(0,0,0),range:[.34,.84]},{key:"intercooler",group:st,explodedPos:new P(0,-1.72,.85),assembledPos:new P(0,-1.16,.42),explodedRot:new Pt(.08,0,0),assembledRot:new Pt(0,0,0),range:[.42,.9]},{key:"heater",group:ct,explodedPos:new P(2.85,-.45,-.65),assembledPos:new P(2.1,-.45,-.16),explodedRot:new Pt(0,-.35,.08),assembledRot:new Pt(0,0,0),range:[.48,.96]}],le=0,pe=0,J=null,Y=!1,me=0,Pe=0,R=-.36,$=.08;i.addEventListener("pointerdown",se=>{Y=!0,me=se.clientX,Pe=se.clientY,i.setPointerCapture(se.pointerId)}),i.addEventListener("pointermove",se=>{if(!Y)return;let ie=se.clientX-me,oe=se.clientY-Pe;me=se.clientX,Pe=se.clientY,R+=ie*.008,$=Math.max(-.45,Math.min(.55,$+oe*.006))});let ne=()=>{Y=!1};i.addEventListener("pointerup",ne),i.addEventListener("pointercancel",ne);function ce(){let se=i.parentElement;if(!se)return;let ie=se.clientWidth,oe=se.clientHeight;ie===0||oe===0||(t.setSize(ie,oe,!1),a.aspect=ie/oe,a.updateProjectionMatrix())}ce(),window.addEventListener("resize",ce);let ve=new lr,xe=null,Ve=!1;function ae(){if(xe=requestAnimationFrame(ae),Ve)return;let se=ve.getElapsedTime();pe+=(le-pe)*.085,Math.abs(le-pe)<5e-4&&(pe=le),e&&e(pe),Y||(R+=.002),h.rotation.y+=(R-h.rotation.y)*.08,h.rotation.x+=($-h.rotation.x)*.08,j.forEach((q,Ae)=>{let[De,Ge]=q.range,ht=Do((pe-De)/(Ge-De)),_t=J0(ht);q.group.position.lerpVectors(q.explodedPos,q.assembledPos,_t);let Ut=(1-_t)*.055;q.group.position.y+=Math.sin(se*1.6+Ae*1.1)*Ut,q.group.rotation.x=br.lerp(q.explodedRot.x,q.assembledRot.x,_t),q.group.rotation.y=br.lerp(q.explodedRot.y,q.assembledRot.y,_t),q.group.rotation.z=br.lerp(q.explodedRot.z,q.assembledRot.z,_t);let Lt=J===q.key?1.06:1;q.group.scale.lerp(new P(Lt,Lt,Lt),.12)});let ie=.015+Do((pe-.7)/.3)*.16;he[0].rotation.z-=ie,he[1].rotation.z+=ie;let oe=re?Do(1-(pe-.58)/.25):0,Ne=i.parentElement?i.parentElement.clientWidth:0,I=i.parentElement?i.parentElement.clientHeight:0;if(w.layer&&(w.layer.style.display=oe>.02&&Ne>0&&I>0?"block":"none"),oe>.02&&Ne>0&&I>0){h.updateMatrixWorld(!0);let q=Ne<520,Ae=q?56:68,De=q?10:18,Ge=q?52:58,ht=q?48:56,_t=Math.max(80,Ne-De*2-Ae),Ut=Math.max(80,I-Ge-ht-Ae);w.items.forEach(Lt=>{Lt.target.getWorldPosition(v),O.copy(v).project(a);let gs=(O.x*.5+.5)*Ne,xs=(-O.y*.5+.5)*I,ui=De+Lt.posX*_t,vs=Ge+Lt.posY*Ut,Tr=ui+Ae*.5,fi=vs+Ae*.5,Ar=J===Lt.key,Di=oe*(Ar||!J?.96:.4),Cr=Ar?1.12:1;Lt.card.style.opacity=Di.toFixed(3),Lt.card.style.transform=`translate3d(${ui.toFixed(1)}px, ${vs.toFixed(1)}px, 0) scale(${Cr})`,Lt.line.setAttribute("x1",Tr.toFixed(1)),Lt.line.setAttribute("y1",fi.toFixed(1)),Lt.line.setAttribute("x2",gs.toFixed(1)),Lt.line.setAttribute("y2",xs.toFixed(1)),Lt.line.setAttribute("opacity",(Di*.78).toFixed(3)),Lt.dot.setAttribute("cx",gs.toFixed(1)),Lt.dot.setAttribute("cy",xs.toFixed(1)),Lt.dot.setAttribute("opacity",Di.toFixed(3))})}t.render(n,a)}return ae(),{setProgress(se){le=Do(se)},setHighlight(se){J=se},setShowPhotoCards(se){re=!!se},setPaused(se){Ve=!!se},destroy(){xe&&cancelAnimationFrame(xe),window.removeEventListener("resize",ce),w.layer&&w.layer.parentElement&&w.layer.parentElement.removeChild(w.layer),r.dispose(),s.dispose(),t.dispose()}}}var Fo=[{id:"all",name:"\u0647\u0645\u0647 \u062E\u0648\u062F\u0631\u0648\u0647\u0627",subtitle:"\u062A\u0645\u0627\u0645\u06CC \u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0622\u0633\u06A9\u0648"},{id:"peugeot-206",name:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u0648 \u06F2\u06F0\u06F7",subtitle:"\u0645\u0639\u0645\u0648\u0644\u06CC \u0648 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC"},{id:"pars-405",name:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 \u0648 \u067E\u0627\u0631\u0633",subtitle:"\u06A9\u0644\u0627\u0633\u06CC\u06A9\u060C \u062F\u0648 \u0644\u0648\u0644 \u0648 \u0622\u0631\u062F\u06CC"},{id:"ef7-dena",name:"\u0633\u0645\u0646\u062F EF7 \u0648 \u062F\u0646\u0627",subtitle:"\u0628\u0646\u0632\u06CC\u0646\u06CC\u060C \u06AF\u0627\u0632\u06CC \u0648 \u062A\u0648\u0631\u0628\u0648"},{id:"saipa",name:"\u067E\u0631\u0627\u06CC\u062F\u060C \u062A\u06CC\u0628\u0627 \u0648 \u0631\u06CC\u0648",subtitle:"\u062E\u0627\u0646\u0648\u0627\u062F\u0647 \u0633\u0627\u06CC\u067E\u0627 \u0648 \u06A9\u06CC\u0627"},{id:"l90",name:"\u0631\u0646\u0648 L90 / \u0644\u0648\u06AF\u0627\u0646",subtitle:"\u062A\u0646\u062F\u0631 \u06F9\u06F0 \u0648 \u0633\u0627\u0646\u062F\u0631\u0648"},{id:"import",name:"\u0647\u0627\u06CC\u0645\u0627\u060C \u062C\u06A9 \u0648 \u0644\u06CC\u0641\u0627\u0646",subtitle:"\u0632\u0627\u0646\u062A\u06CC\u0627 \u0648 \u062F\u0627\u0646\u06AF\u200C\u0641\u0646\u06AF"},{id:"heavy",name:"\u0633\u0646\u06AF\u06CC\u0646 \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",subtitle:"\u0648\u0644\u0648\u0648\u060C \u0641\u0631\u06AF\u0648\u0633\u0646\u060C \u0646\u06CC\u0633\u0627\u0646 \u062F\u06CC\u0632\u0644"}],Oo=[{id:"all",name:"\u0647\u0645\u0647 \u062F\u0633\u062A\u0647\u200C\u0647\u0627"},{id:"aluminum-radiator",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC"},{id:"copper-brass-radiator",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC"},{id:"condenser",name:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631"},{id:"evaporator",name:"\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631"},{id:"inter-cooler",name:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631"},{id:"heater",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC"}],nn=[{id:1,code:"ASC-AL-101",name:"\u0645\u062C\u0645\u0648\u0639\u0647 \u0641\u0646 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0647\u0627\u06CC\u0645\u0627",category:"aluminum-radiator",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:285e4,oldPrice:319e4,rating:4.6,reviewsCount:18,stockCount:8,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0647\u0627\u06CC\u0645\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-1.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0645\u062C\u0645\u0648\u0639\u0647-\u0641\u0646-\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0627\u0628-\u0647\u0627\u06CC\u0645\u0627/"},{id:2,code:"ASC-AL-102",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0641\u0631\u06AF\u0648\u0633\u0646 \u06F2\u06F8\u06F5",category:"aluminum-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:594e4,oldPrice:null,rating:4.7,reviewsCount:31,stockCount:15,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-2.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0627\u0628-\u0641\u0631\u06AF\u0648\u0633\u0646-285/"},{id:3,code:"ASC-AL-103",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0648\u0627\u06AF\u0646 \u0647\u0648\u062F",category:"aluminum-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:618e4,oldPrice:null,rating:4.8,reviewsCount:44,stockCount:22,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-3.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0648\u0627\u06AF\u0646-\u0647\u0648\u062F/"},{id:4,code:"ASC-AL-104",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0647\u0627\u06CC\u0645\u0627",category:"aluminum-radiator",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:321e4,oldPrice:36e5,rating:4.9,reviewsCount:57,stockCount:29,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0647\u0627\u06CC\u0645\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-4.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0627\u0628-\u0647\u0627\u06CC\u0645\u0627/"},{id:5,code:"ASC-AL-105",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0646\u06CC\u0633\u0627\u0646 \u062F\u06CC\u0632\u0644\u06CC",category:"aluminum-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:666e4,oldPrice:null,rating:5,reviewsCount:70,stockCount:36,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-5.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0646\u06CC\u0633\u0627\u0646-\u062F\u06CC\u0632\u0644\u06CC/"},{id:6,code:"ASC-AL-106",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0644\u06CC\u0641\u0627\u0646 \u06F8\u06F2\u06F0",category:"aluminum-radiator",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:345e4,oldPrice:null,rating:4.6,reviewsCount:83,stockCount:9,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0644\u06CC\u0641\u0627\u0646 \u06F8\u06F2\u06F0"],iconType:"radiator",image:"./assets/products/armco/armco-6.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0644\u06CC\u0641\u0627\u0646-820/"},{id:7,code:"ASC-AL-107",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0632\u0627\u0646\u062A\u06CC\u0627",category:"aluminum-radiator",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:357e4,oldPrice:4e6,rating:4.7,reviewsCount:96,stockCount:16,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0632\u0627\u0646\u062A\u06CC\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-7.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0632\u0627\u0646\u062A\u06CC\u0627/"},{id:8,code:"ASC-AL-108",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0631\u06CC\u0648",category:"aluminum-radiator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:285e4,oldPrice:null,rating:4.8,reviewsCount:109,stockCount:23,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"radiator",image:"./assets/products/armco/armco-8.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0631\u06CC\u0648/"},{id:9,code:"ASC-AL-109",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u062F\u0648 \u0644\u0648\u0644 \u06A9\u0644\u0627\u0633\u06CC\u06A9 \u06F4\u06F0\u06F5",category:"aluminum-radiator",vehicle:"pars-405",vehicleLabel:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 / \u067E\u0627\u0631\u0633 / \u0622\u0631\u062F\u06CC",price:297e4,oldPrice:null,rating:4.9,reviewsCount:27,stockCount:30,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F4\u06F0\u06F5","\u067E\u0698\u0648 \u067E\u0627\u0631\u0633","\u0633\u0645\u0646\u062F LX / \u0622\u0631\u062F\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-9.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u062F\u0648-\u0644\u0648\u0644-\u06A9\u0644\u0627\u0633\u06CC\u06A9-405/"},{id:10,code:"ASC-AL-110",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u062F\u0646\u0627 \u0628\u0646\u0632\u06CC\u0646\u06CC",category:"aluminum-radiator",vehicle:"ef7-dena",vehicleLabel:"\u0633\u0645\u0646\u062F EF7 / \u062F\u0646\u0627",price:309e4,oldPrice:346e4,rating:5,reviewsCount:40,stockCount:37,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0633\u0645\u0646\u062F EF7 \u0628\u0646\u0632\u06CC\u0646\u06CC \u0648 \u062F\u0648\u06AF\u0627\u0646\u0647","\u0633\u0648\u0631\u0646 ELX","\u062F\u0646\u0627 \u0648 \u062F\u0646\u0627 \u067E\u0644\u0627\u0633"],iconType:"radiator",image:"./assets/products/armco/armco-10.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u062F\u0646\u0627-\u0628\u0646\u0632\u06CC\u0646\u06CC/"},{id:11,code:"ASC-AL-111",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u062F\u0627\u0646\u06AF \u0641\u0646\u06AF \u0627\u062A\u0648\u0645\u0627\u062A",category:"aluminum-radiator",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:321e4,oldPrice:null,rating:4.6,reviewsCount:53,stockCount:10,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u062F\u0627\u0646\u06AF \u0641\u0646\u06AF \u0627\u062A\u0648\u0645\u0627\u062A"],iconType:"radiator",image:"./assets/products/armco/armco-11.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0627\u0628-\u062F\u0627\u0646\u06AF-\u0641\u0646\u06AF-\u0627\u062A\u0648\u0645\u0627\u062A/"},{id:12,code:"ASC-AL-112",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u062A\u06CC\u0628\u0627",category:"aluminum-radiator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:333e4,oldPrice:null,rating:4.7,reviewsCount:66,stockCount:17,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"radiator",image:"./assets/products/armco/armco-12.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u062A\u06CC\u0628\u0627/"},{id:13,code:"ASC-AL-113",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u067E\u06CC\u06A9\u0627\u0646 \u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC",category:"aluminum-radiator",vehicle:"paykan",vehicleLabel:"\u067E\u06CC\u06A9\u0627\u0646",price:345e4,oldPrice:386e4,rating:4.8,reviewsCount:79,stockCount:24,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u06CC\u06A9\u0627\u0646 \u0633\u0648\u0627\u0631\u06CC","\u067E\u06CC\u06A9\u0627\u0646 \u0648\u0627\u0646\u062A / \u0622\u0631\u062F\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-13.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u067E\u06CC\u06A9\u0627\u0646-\u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/"},{id:14,code:"ASC-AL-114",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0627\u0628 \u0627\u0631\u062F\u06CC",category:"aluminum-radiator",vehicle:"pars-405",vehicleLabel:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 / \u067E\u0627\u0631\u0633 / \u0622\u0631\u062F\u06CC",price:357e4,oldPrice:null,rating:4.9,reviewsCount:92,stockCount:31,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F4\u06F0\u06F5","\u067E\u0698\u0648 \u067E\u0627\u0631\u0633","\u0633\u0645\u0646\u062F LX / \u0622\u0631\u062F\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-14.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0627\u0628-\u0627\u0631\u062F\u06CC/"},{id:15,code:"ASC-AL-115",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 L90",category:"aluminum-radiator",vehicle:"l90",vehicleLabel:"\u0631\u0646\u0648 L90 / \u0644\u0648\u06AF\u0627\u0646",price:285e4,oldPrice:null,rating:5,reviewsCount:105,stockCount:38,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u062A\u0646\u062F\u0631 \u06F9\u06F0 (L90)","\u0631\u0646\u0648 \u0633\u0627\u0646\u062F\u0631\u0648","\u067E\u0627\u0631\u0633 \u062A\u0646\u062F\u0631"],iconType:"radiator",image:"./assets/products/armco/armco-15.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-l90/"},{id:16,code:"ASC-AL-116",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 EF7 \u0628\u0646\u0632\u06CC\u0646\u06CC",category:"aluminum-radiator",vehicle:"ef7-dena",vehicleLabel:"\u0633\u0645\u0646\u062F EF7 / \u062F\u0646\u0627",price:297e4,oldPrice:333e4,rating:4.6,reviewsCount:23,stockCount:11,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0633\u0645\u0646\u062F EF7 \u0628\u0646\u0632\u06CC\u0646\u06CC \u0648 \u062F\u0648\u06AF\u0627\u0646\u0647","\u0633\u0648\u0631\u0646 ELX","\u062F\u0646\u0627 \u0648 \u062F\u0646\u0627 \u067E\u0644\u0627\u0633"],iconType:"radiator",image:"./assets/products/armco/armco-16.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-ef7-\u0628\u0646\u0632\u06CC\u0646\u06CC/"},{id:17,code:"ASC-AL-117",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u06F2\u06F0\u06F6 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC",category:"aluminum-radiator",vehicle:"peugeot-206",vehicleLabel:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 / \u06F2\u06F0\u06F7",price:309e4,oldPrice:null,rating:4.7,reviewsCount:36,stockCount:18,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F2 \u0648 \u06F5","\u067E\u0698\u0648 \u06F2\u06F0\u06F6 SD","\u0631\u0627\u0646\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-17.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-206-\u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC/"},{id:18,code:"ASC-AL-118",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u06F2\u06F0\u06F6",category:"aluminum-radiator",vehicle:"peugeot-206",vehicleLabel:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 / \u06F2\u06F0\u06F7",price:321e4,oldPrice:null,rating:4.8,reviewsCount:49,stockCount:25,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F2 \u0648 \u06F5","\u067E\u0698\u0648 \u06F2\u06F0\u06F6 SD","\u0631\u0627\u0646\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-18.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-206/"},{id:19,code:"ASC-AL-119",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 EF7\u06AF\u0627\u0632\u06CC",category:"aluminum-radiator",vehicle:"ef7-dena",vehicleLabel:"\u0633\u0645\u0646\u062F EF7 / \u062F\u0646\u0627",price:333e4,oldPrice:373e4,rating:4.9,reviewsCount:62,stockCount:32,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0633\u0645\u0646\u062F EF7 \u0628\u0646\u0632\u06CC\u0646\u06CC \u0648 \u062F\u0648\u06AF\u0627\u0646\u0647","\u0633\u0648\u0631\u0646 ELX","\u062F\u0646\u0627 \u0648 \u062F\u0646\u0627 \u067E\u0644\u0627\u0633"],iconType:"radiator",image:"./assets/products/armco/armco-19.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-ef7\u06AF\u0627\u0632\u06CC/"},{id:20,code:"ASC-AL-120",name:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 \u06A9\u0644\u0627\u0633\u06CC\u06A9",category:"aluminum-radiator",vehicle:"pars-405",vehicleLabel:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 / \u067E\u0627\u0631\u0633 / \u0622\u0631\u062F\u06CC",price:345e4,oldPrice:null,rating:5,reviewsCount:75,stockCount:39,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F4\u06F0\u06F5","\u067E\u0698\u0648 \u067E\u0627\u0631\u0633","\u0633\u0645\u0646\u062F LX / \u0622\u0631\u062F\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-20.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u067E\u0698\u0648405-\u06A9\u0644\u0627\u0633\u06CC\u06A9/"},{id:21,code:"ASC-AL-121",name:"\u0645\u0628\u062F\u0644 \u062D\u0631\u0627\u0631\u062A\u06CC \u0635\u0646\u0639\u062A\u06CC (Heat Exchanger)",category:"aluminum-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:714e4,oldPrice:null,rating:4.6,reviewsCount:88,stockCount:12,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-21.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/het-exchengers(2)/"},{id:22,code:"ASC-AL-122",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0648\u0644\u0648\u0648",category:"aluminum-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:57e5,oldPrice:638e4,rating:4.7,reviewsCount:101,stockCount:19,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator",image:"./assets/products/armco/armco-22.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0648\u0644\u0648\u0648/"},{id:23,code:"ASC-AL-123",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0644\u0648\u06AF\u0627\u0646",category:"aluminum-radiator",vehicle:"l90",vehicleLabel:"\u0631\u0646\u0648 L90 / \u0644\u0648\u06AF\u0627\u0646",price:297e4,oldPrice:null,rating:4.8,reviewsCount:19,stockCount:26,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u062A\u0646\u062F\u0631 \u06F9\u06F0 (L90)","\u0631\u0646\u0648 \u0633\u0627\u0646\u062F\u0631\u0648","\u067E\u0627\u0631\u0633 \u062A\u0646\u062F\u0631"],iconType:"radiator",image:"./assets/products/armco/armco-23.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0644\u0648\u06AF\u0627\u0646/"},{id:24,code:"ASC-AL-124",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u062A\u06CC\u0628\u0627",category:"aluminum-radiator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:309e4,oldPrice:null,rating:4.9,reviewsCount:32,stockCount:33,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"radiator",image:"./assets/products/armco/armco-24.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u062A\u06CC\u0628\u0627/"},{id:25,code:"ASC-AL-125",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u067E\u0698\u0648 \u06F2\u06F0\u06F6",category:"aluminum-radiator",vehicle:"peugeot-206",vehicleLabel:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 / \u06F2\u06F0\u06F7",price:321e4,oldPrice:36e5,rating:5,reviewsCount:45,stockCount:40,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC PA66-GF30",weight:"\u06F3.\u06F8 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC\u200C\u0634\u062F\u0647 \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u062F\u0627\u0631\u0627\u06CC \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u0622\u0633\u06A9\u0648\u060C \u0646\u0635\u0628 \u0622\u0633\u0627\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u06AF\u06CC \u0628\u0627\u0644\u0627 \u062F\u0631 \u0634\u0631\u0627\u06CC\u0637 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC\u06CC \u06AF\u0631\u0645.",compatibilityList:["\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F2 \u0648 \u06F5","\u067E\u0698\u0648 \u06F2\u06F0\u06F6 SD","\u0631\u0627\u0646\u0627"],iconType:"radiator",image:"./assets/products/armco/armco-25.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u067E\u0698\u0648-206/"},{id:26,code:"ASC-CB-126",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0631\u0648\u0645\u0627\u0646\u06CC \u06F6\u06F5\u06F0",category:"copper-brass-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:92e5,oldPrice:null,rating:4.6,reviewsCount:58,stockCount:13,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0647\u0633\u062A\u0647 \u062A\u0645\u0627\u0645 \u0645\u0633 \u0648 \u0645\u062E\u0632\u0646 \u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC",weight:"\u06F1\u06F0.\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F8 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0633\u0627\u0628\u0642\u0647 \u0628\u06CC\u0634 \u0627\u0632 \u0646\u06CC\u0645 \u0642\u0631\u0646 \u0622\u0633\u06A9\u0648 \u062F\u0631 \u0633\u0627\u062E\u062A \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC\u061B \u0645\u0642\u0627\u0648\u0645 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631\u060C \u062E\u0648\u0631\u062F\u06AF\u06CC \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0633\u0646\u06AF\u06CC\u0646 \u06A9\u0627\u0631\u06CC.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator-copper",image:"./assets/products/armco/armco-26.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0631\u0648\u0645\u0627\u0646\u06CC-650/"},{id:27,code:"ASC-CB-127",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0645\u0633\u06CC \u0628\u0631\u0646\u062C\u06CC \u0648\u0627\u06AF\u0646 \u0647\u0648\u062F(18\u062A\u0646)",category:"copper-brass-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:965e4,oldPrice:null,rating:4.7,reviewsCount:71,stockCount:20,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0647\u0633\u062A\u0647 \u062A\u0645\u0627\u0645 \u0645\u0633 \u0648 \u0645\u062E\u0632\u0646 \u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC",weight:"\u06F1\u06F0.\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F8 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0633\u0627\u0628\u0642\u0647 \u0628\u06CC\u0634 \u0627\u0632 \u0646\u06CC\u0645 \u0642\u0631\u0646 \u0622\u0633\u06A9\u0648 \u062F\u0631 \u0633\u0627\u062E\u062A \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC\u061B \u0645\u0642\u0627\u0648\u0645 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631\u060C \u062E\u0648\u0631\u062F\u06AF\u06CC \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0633\u0646\u06AF\u06CC\u0646 \u06A9\u0627\u0631\u06CC.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator-copper",image:"./assets/products/armco/armco-27.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0645\u0633\u06CC--\u0628\u0631\u0646\u062C\u06CC-\u0648\u0627\u06AF\u0646-\u0647\u0648\u0631-(18\u062A\u0646)/"},{id:28,code:"ASC-CB-128",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0641\u0631\u06AF\u0648\u0633\u0646 \u06F3\u06F9\u06F9 \u0645\u0633\u06CC \u0628\u0631\u0646\u062C\u06CC",category:"copper-brass-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:101e5,oldPrice:1131e4,rating:4.8,reviewsCount:84,stockCount:27,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0647\u0633\u062A\u0647 \u062A\u0645\u0627\u0645 \u0645\u0633 \u0648 \u0645\u062E\u0632\u0646 \u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC",weight:"\u06F1\u06F0.\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F8 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0633\u0627\u0628\u0642\u0647 \u0628\u06CC\u0634 \u0627\u0632 \u0646\u06CC\u0645 \u0642\u0631\u0646 \u0622\u0633\u06A9\u0648 \u062F\u0631 \u0633\u0627\u062E\u062A \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC\u061B \u0645\u0642\u0627\u0648\u0645 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631\u060C \u062E\u0648\u0631\u062F\u06AF\u06CC \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0633\u0646\u06AF\u06CC\u0646 \u06A9\u0627\u0631\u06CC.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator-copper",image:"./assets/products/armco/armco-28.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0641\u0631\u06AF\u0648\u0633\u0646-399-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/"},{id:29,code:"ASC-CB-129",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0641\u0631\u06AF\u0648\u0633\u0646 \u06F2\u06F8\u06F5 \u06AF\u0644\u0648 \u0628\u0644\u0646\u062F",category:"copper-brass-radiator",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:74e5,oldPrice:null,rating:4.9,reviewsCount:97,stockCount:34,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0647\u0633\u062A\u0647 \u062A\u0645\u0627\u0645 \u0645\u0633 \u0648 \u0645\u062E\u0632\u0646 \u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC",weight:"\u06F1\u06F0.\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F8 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0633\u0627\u0628\u0642\u0647 \u0628\u06CC\u0634 \u0627\u0632 \u0646\u06CC\u0645 \u0642\u0631\u0646 \u0622\u0633\u06A9\u0648 \u062F\u0631 \u0633\u0627\u062E\u062A \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC\u061B \u0645\u0642\u0627\u0648\u0645 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631\u060C \u062E\u0648\u0631\u062F\u06AF\u06CC \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0633\u0646\u06AF\u06CC\u0646 \u06A9\u0627\u0631\u06CC.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"radiator-copper",image:"./assets/products/armco/armco-29.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u0641\u0631\u06AF\u0648\u0633\u0646-285-\u06AF\u0644\u0648-\u0628\u0644\u0646\u062F/"},{id:30,code:"ASC-CB-130",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u067E\u06CC\u06A9\u0627\u0646 \u0645\u0633\u06CC \u0628\u0631\u0646\u062C\u06CC",category:"copper-brass-radiator",vehicle:"paykan",vehicleLabel:"\u067E\u06CC\u06A9\u0627\u0646",price:785e4,oldPrice:null,rating:5,reviewsCount:110,stockCount:41,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0647\u0633\u062A\u0647 \u062A\u0645\u0627\u0645 \u0645\u0633 \u0648 \u0645\u062E\u0632\u0646 \u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC",weight:"\u06F1\u06F0.\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F8 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0633\u0627\u0628\u0642\u0647 \u0628\u06CC\u0634 \u0627\u0632 \u0646\u06CC\u0645 \u0642\u0631\u0646 \u0622\u0633\u06A9\u0648 \u062F\u0631 \u0633\u0627\u062E\u062A \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC\u061B \u0645\u0642\u0627\u0648\u0645 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631\u060C \u062E\u0648\u0631\u062F\u06AF\u06CC \u0648 \u0634\u0631\u0627\u06CC\u0637 \u0633\u0646\u06AF\u06CC\u0646 \u06A9\u0627\u0631\u06CC.",compatibilityList:["\u067E\u06CC\u06A9\u0627\u0646 \u0633\u0648\u0627\u0631\u06CC","\u067E\u06CC\u06A9\u0627\u0646 \u0648\u0627\u0646\u062A / \u0622\u0631\u062F\u06CC"],iconType:"radiator-copper",image:"./assets/products/armco/armco-30.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0622\u0628-\u067E\u06CC\u06A9\u0627\u0646-\u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC/"},{id:31,code:"ASC-CN-131",name:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u067E\u0631\u0627\u06CC\u062F",category:"condenser",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:351e4,oldPrice:393e4,rating:4.6,reviewsCount:28,stockCount:14,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0645\u06CC\u06A9\u0631\u0648\u0686\u0646\u0644 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0644\u0648\u0648\u0631\u06CC",weight:"\u06F2.\u06F9 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0627\u0635\u0627\u0644\u062A \u0648 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F \u0628\u0627 \u062F\u0633\u062A\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u062A\u0645\u0627\u0645\u200C\u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 \u0648 \u0645\u0648\u0627\u062F \u0627\u0648\u0644\u06CC\u0647 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0627\u0631\u0648\u067E\u0627\u061B \u0628\u0627\u0632\u062F\u0647 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627 \u0648 \u0645\u0646\u0627\u0633\u0628 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC \u06AF\u0631\u0645\u0633\u06CC\u0631\u06CC \u0648 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0633\u0646\u06AF\u06CC\u0646.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"condenser",image:"./assets/products/armco/armco-31.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631-\u067E\u0631\u0627\u06CC\u062F/"},{id:32,code:"ASC-CN-132",name:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 L90",category:"condenser",vehicle:"l90",vehicleLabel:"\u0631\u0646\u0648 L90 / \u0644\u0648\u06AF\u0627\u0646",price:369e4,oldPrice:null,rating:4.7,reviewsCount:41,stockCount:21,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0645\u06CC\u06A9\u0631\u0648\u0686\u0646\u0644 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0644\u0648\u0648\u0631\u06CC",weight:"\u06F2.\u06F9 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0627\u0635\u0627\u0644\u062A \u0648 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F \u0628\u0627 \u062F\u0633\u062A\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u062A\u0645\u0627\u0645\u200C\u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 \u0648 \u0645\u0648\u0627\u062F \u0627\u0648\u0644\u06CC\u0647 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0627\u0631\u0648\u067E\u0627\u061B \u0628\u0627\u0632\u062F\u0647 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627 \u0648 \u0645\u0646\u0627\u0633\u0628 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC \u06AF\u0631\u0645\u0633\u06CC\u0631\u06CC \u0648 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0633\u0646\u06AF\u06CC\u0646.",compatibilityList:["\u062A\u0646\u062F\u0631 \u06F9\u06F0 (L90)","\u0631\u0646\u0648 \u0633\u0627\u0646\u062F\u0631\u0648","\u067E\u0627\u0631\u0633 \u062A\u0646\u062F\u0631"],iconType:"condenser",image:"./assets/products/armco/armco-32.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631-90/"},{id:33,code:"ASC-CN-133",name:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u067E\u0698\u0648 \u06F4\u06F0\u06F5",category:"condenser",vehicle:"pars-405",vehicleLabel:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 / \u067E\u0627\u0631\u0633 / \u0622\u0631\u062F\u06CC",price:387e4,oldPrice:null,rating:4.8,reviewsCount:54,stockCount:28,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0645\u06CC\u06A9\u0631\u0648\u0686\u0646\u0644 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0644\u0648\u0648\u0631\u06CC",weight:"\u06F2.\u06F9 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0627\u0635\u0627\u0644\u062A \u0648 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F \u0628\u0627 \u062F\u0633\u062A\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u062A\u0645\u0627\u0645\u200C\u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 \u0648 \u0645\u0648\u0627\u062F \u0627\u0648\u0644\u06CC\u0647 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0627\u0631\u0648\u067E\u0627\u061B \u0628\u0627\u0632\u062F\u0647 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627 \u0648 \u0645\u0646\u0627\u0633\u0628 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC \u06AF\u0631\u0645\u0633\u06CC\u0631\u06CC \u0648 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0633\u0646\u06AF\u06CC\u0646.",compatibilityList:["\u067E\u0698\u0648 \u06F4\u06F0\u06F5","\u067E\u0698\u0648 \u067E\u0627\u0631\u0633","\u0633\u0645\u0646\u062F LX / \u0622\u0631\u062F\u06CC"],iconType:"condenser",image:"./assets/products/armco/armco-33.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631405/"},{id:34,code:"ASC-CN-134",name:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u06F2\u06F0\u06F6",category:"condenser",vehicle:"peugeot-206",vehicleLabel:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 / \u06F2\u06F0\u06F7",price:405e4,oldPrice:454e4,rating:4.9,reviewsCount:67,stockCount:35,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0645\u06CC\u06A9\u0631\u0648\u0686\u0646\u0644 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0644\u0648\u0648\u0631\u06CC",weight:"\u06F2.\u06F9 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0627\u0635\u0627\u0644\u062A \u0648 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",stock:!0,specs:"\u062A\u0648\u0644\u06CC\u062F \u0628\u0627 \u062F\u0633\u062A\u06AF\u0627\u0647\u200C\u0647\u0627\u06CC \u062A\u0645\u0627\u0645\u200C\u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 \u0648 \u0645\u0648\u0627\u062F \u0627\u0648\u0644\u06CC\u0647 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0627\u0631\u0648\u067E\u0627\u061B \u0628\u0627\u0632\u062F\u0647 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627 \u0648 \u0645\u0646\u0627\u0633\u0628 \u0622\u0628\u200C\u0648\u0647\u0648\u0627\u06CC \u06AF\u0631\u0645\u0633\u06CC\u0631\u06CC \u0648 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0633\u0646\u06AF\u06CC\u0646.",compatibilityList:["\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F2 \u0648 \u06F5","\u067E\u0698\u0648 \u06F2\u06F0\u06F6 SD","\u0631\u0627\u0646\u0627"],iconType:"condenser",image:"./assets/products/armco/armco-34.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631/\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631-206/"},{id:35,code:"ASC-EV-135",name:"\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062A\u06CC\u0628\u0627",category:"evaporator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:335e4,oldPrice:null,rating:5,reviewsCount:80,stockCount:8,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0641\u0634\u0631\u062F\u0647 \u0636\u062F\u062E\u0648\u0631\u062F\u06AF\u06CC \u0628\u0627 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627",weight:"\u06F1.\u06F7 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u06CC\u062C\u0627\u062F \u0628\u0631\u0648\u062F\u062A \u06CC\u06A9\u0646\u0648\u0627\u062E\u062A \u0648 \u062C\u0630\u0628 \u0631\u0637\u0648\u0628\u062A \u0647\u0648\u0627\u06CC \u06A9\u0627\u0628\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u060C \u062A\u0633\u062A\u200C\u0634\u062F\u0647 \u062A\u062D\u062A \u0641\u0634\u0627\u0631 \u0627\u0632 \u0646\u0638\u0631 \u0639\u062F\u0645 \u0646\u0634\u062A\u06CC \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"evaporator",image:"./assets/products/armco/armco-35.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631-\u062A\u06CC\u0628\u0627/"},{id:36,code:"ASC-EV-136",name:"\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u067E\u0631\u0627\u06CC\u062F \u06F1\u06F2\u06F1",category:"evaporator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:245e4,oldPrice:null,rating:4.6,reviewsCount:93,stockCount:15,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0641\u0634\u0631\u062F\u0647 \u0636\u062F\u062E\u0648\u0631\u062F\u06AF\u06CC \u0628\u0627 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627",weight:"\u06F1.\u06F7 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u06CC\u062C\u0627\u062F \u0628\u0631\u0648\u062F\u062A \u06CC\u06A9\u0646\u0648\u0627\u062E\u062A \u0648 \u062C\u0630\u0628 \u0631\u0637\u0648\u0628\u062A \u0647\u0648\u0627\u06CC \u06A9\u0627\u0628\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u060C \u062A\u0633\u062A\u200C\u0634\u062F\u0647 \u062A\u062D\u062A \u0641\u0634\u0627\u0631 \u0627\u0632 \u0646\u0638\u0631 \u0639\u062F\u0645 \u0646\u0634\u062A\u06CC \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"evaporator",image:"./assets/products/armco/armco-36.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631-\u067E\u0631\u0627\u06CC\u062F-121/"},{id:37,code:"ASC-EV-137",name:"\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u067E\u0631\u0627\u06CC\u062F",category:"evaporator",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:26e5,oldPrice:291e4,rating:4.7,reviewsCount:106,stockCount:22,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0641\u0634\u0631\u062F\u0647 \u0636\u062F\u062E\u0648\u0631\u062F\u06AF\u06CC \u0628\u0627 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627",weight:"\u06F1.\u06F7 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u06CC\u062C\u0627\u062F \u0628\u0631\u0648\u062F\u062A \u06CC\u06A9\u0646\u0648\u0627\u062E\u062A \u0648 \u062C\u0630\u0628 \u0631\u0637\u0648\u0628\u062A \u0647\u0648\u0627\u06CC \u06A9\u0627\u0628\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u060C \u062A\u0633\u062A\u200C\u0634\u062F\u0647 \u062A\u062D\u062A \u0641\u0634\u0627\u0631 \u0627\u0632 \u0646\u0638\u0631 \u0639\u062F\u0645 \u0646\u0634\u062A\u06CC \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"evaporator",image:"./assets/products/armco/armco-37.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631-\u067E\u0631\u0627\u06CC\u062F/"},{id:38,code:"ASC-EV-138",name:"\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u067E\u0698\u0648 \u06F2\u06F0\u06F6",category:"evaporator",vehicle:"peugeot-206",vehicleLabel:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 / \u06F2\u06F0\u06F7",price:275e4,oldPrice:null,rating:4.8,reviewsCount:24,stockCount:29,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u0641\u0634\u0631\u062F\u0647 \u0636\u062F\u062E\u0648\u0631\u062F\u06AF\u06CC \u0628\u0627 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0628\u0631\u0648\u062F\u062A\u06CC \u0628\u0627\u0644\u0627",weight:"\u06F1.\u06F7 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u06CC\u062C\u0627\u062F \u0628\u0631\u0648\u062F\u062A \u06CC\u06A9\u0646\u0648\u0627\u062E\u062A \u0648 \u062C\u0630\u0628 \u0631\u0637\u0648\u0628\u062A \u0647\u0648\u0627\u06CC \u06A9\u0627\u0628\u06CC\u0646 \u062E\u0648\u062F\u0631\u0648\u060C \u062A\u0633\u062A\u200C\u0634\u062F\u0647 \u062A\u062D\u062A \u0641\u0634\u0627\u0631 \u0627\u0632 \u0646\u0638\u0631 \u0639\u062F\u0645 \u0646\u0634\u062A\u06CC \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F.",compatibilityList:["\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F2 \u0648 \u06F5","\u067E\u0698\u0648 \u06F2\u06F0\u06F6 SD","\u0631\u0627\u0646\u0627"],iconType:"evaporator",image:"./assets/products/armco/armco-38.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631/\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631-\u067E\u0698\u0648206/"},{id:39,code:"ASC-IC-139",name:"\u0627\u06CC\u0646\u062A\u0631 \u06A9\u0648\u0644\u0631 \u062F\u0646\u0627",category:"inter-cooler",vehicle:"ef7-dena",vehicleLabel:"\u0633\u0645\u0646\u062F EF7 / \u062F\u0646\u0627",price:565e4,oldPrice:null,rating:4.9,reviewsCount:37,stockCount:36,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u062C\u0648\u0634\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 (Brazed) \u062A\u062D\u0645\u0644 \u0641\u0634\u0627\u0631 \u0628\u0627\u0644\u0627",weight:"\u06F4.\u06F4 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0636\u0645\u06CC\u0646 \u0646\u0634\u062A\u06CC\u200C\u0622\u0632\u0645\u0627\u06CC\u06CC",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u0641\u0632\u0627\u06CC\u0634 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062D\u062C\u0645\u06CC \u0645\u0648\u062A\u0648\u0631 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698\u060C \u06A9\u0627\u0647\u0634 \u062F\u0645\u0627\u06CC \u0647\u0648\u0627\u06CC \u0648\u0631\u0648\u062F\u06CC \u0648 \u0628\u0647\u0628\u0648\u062F \u062A\u0648\u0627\u0646 \u062E\u0631\u0648\u062C\u06CC \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u06A9\u0627\u0647\u0634 \u0645\u0635\u0631\u0641 \u0633\u0648\u062E\u062A.",compatibilityList:["\u0633\u0645\u0646\u062F EF7 \u0628\u0646\u0632\u06CC\u0646\u06CC \u0648 \u062F\u0648\u06AF\u0627\u0646\u0647","\u0633\u0648\u0631\u0646 ELX","\u062F\u0646\u0627 \u0648 \u062F\u0646\u0627 \u067E\u0644\u0627\u0633"],iconType:"intercooler",image:"./assets/products/armco/armco-39.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631/\u0627\u06CC\u0646\u062A\u0631-\u06A9\u0648\u0644\u0631-\u062F\u0646\u0627/"},{id:40,code:"ASC-IC-140",name:"\u0627\u06CC\u0646\u062A\u0631 \u06A9\u0648\u0644\u0631 \u0628\u0627\u062F\u0633\u0627\u0646",category:"inter-cooler",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:6e6,oldPrice:672e4,rating:5,reviewsCount:50,stockCount:9,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u062C\u0648\u0634\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 (Brazed) \u062A\u062D\u0645\u0644 \u0641\u0634\u0627\u0631 \u0628\u0627\u0644\u0627",weight:"\u06F4.\u06F4 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u0641\u0632\u0627\u06CC\u0634 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062D\u062C\u0645\u06CC \u0645\u0648\u062A\u0648\u0631 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698\u060C \u06A9\u0627\u0647\u0634 \u062F\u0645\u0627\u06CC \u0647\u0648\u0627\u06CC \u0648\u0631\u0648\u062F\u06CC \u0648 \u0628\u0647\u0628\u0648\u062F \u062A\u0648\u0627\u0646 \u062E\u0631\u0648\u062C\u06CC \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u06A9\u0627\u0647\u0634 \u0645\u0635\u0631\u0641 \u0633\u0648\u062E\u062A.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"intercooler",image:"./assets/products/armco/armco-40.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631/\u0627\u06CC\u0646\u062A\u0631-\u06A9\u0648\u0644\u0631-\u0628\u0627\u062F\u0633\u0627\u0646/"},{id:41,code:"ASC-IC-141",name:"\u0627\u06CC\u0646\u062A\u0631 \u06A9\u0648\u0644\u0631 \u062C\u06A9 S5",category:"inter-cooler",vehicle:"import",vehicleLabel:"\u0647\u0627\u06CC\u0645\u0627 / \u062C\u06A9 / \u0644\u06CC\u0641\u0627\u0646 / \u0632\u0627\u0646\u062A\u06CC\u0627",price:635e4,oldPrice:null,rating:4.6,reviewsCount:63,stockCount:16,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u062C\u0648\u0634\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 (Brazed) \u062A\u062D\u0645\u0644 \u0641\u0634\u0627\u0631 \u0628\u0627\u0644\u0627",weight:"\u06F4.\u06F4 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u0641\u0632\u0627\u06CC\u0634 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062D\u062C\u0645\u06CC \u0645\u0648\u062A\u0648\u0631 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698\u060C \u06A9\u0627\u0647\u0634 \u062F\u0645\u0627\u06CC \u0647\u0648\u0627\u06CC \u0648\u0631\u0648\u062F\u06CC \u0648 \u0628\u0647\u0628\u0648\u062F \u062A\u0648\u0627\u0646 \u062E\u0631\u0648\u062C\u06CC \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u06A9\u0627\u0647\u0634 \u0645\u0635\u0631\u0641 \u0633\u0648\u062E\u062A.",compatibilityList:["\u0627\u06CC\u0646\u062A\u0631 \u06A9\u0648\u0644\u0631 \u062C\u06A9 S5"],iconType:"intercooler",image:"./assets/products/armco/armco-41.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631/\u0627\u06CC\u0646\u062A\u0631-\u06A9\u0648\u0644\u0631-s5/"},{id:42,code:"ASC-IC-142",name:"\u0627\u06CC\u0646\u062A\u0631 \u06A9\u0648\u0644\u0631 C457 \u0648 O457",category:"inter-cooler",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:67e5,oldPrice:null,rating:4.7,reviewsCount:76,stockCount:23,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645 \u062C\u0648\u0634\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 (Brazed) \u062A\u062D\u0645\u0644 \u0641\u0634\u0627\u0631 \u0628\u0627\u0644\u0627",weight:"\u06F4.\u06F4 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0631\u0633\u0645\u06CC \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0627\u0641\u0632\u0627\u06CC\u0634 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062D\u062C\u0645\u06CC \u0645\u0648\u062A\u0648\u0631 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698\u060C \u06A9\u0627\u0647\u0634 \u062F\u0645\u0627\u06CC \u0647\u0648\u0627\u06CC \u0648\u0631\u0648\u062F\u06CC \u0648 \u0628\u0647\u0628\u0648\u062F \u062A\u0648\u0627\u0646 \u062E\u0631\u0648\u062C\u06CC \u0647\u0645\u0631\u0627\u0647 \u0628\u0627 \u06A9\u0627\u0647\u0634 \u0645\u0635\u0631\u0641 \u0633\u0648\u062E\u062A.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"intercooler",image:"./assets/products/armco/armco-42.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631/\u0627\u06CC\u0646\u062A\u0631-\u06A9\u0648\u0644\u0631-c457-\u0648-o457/"},{id:43,code:"ASC-HT-143",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u067E\u0631\u0627\u06CC\u062F",category:"heater",vehicle:"saipa",vehicleLabel:"\u067E\u0631\u0627\u06CC\u062F / \u062A\u06CC\u0628\u0627 / \u0631\u06CC\u0648",price:98e4,oldPrice:11e5,rating:4.8,reviewsCount:89,stockCount:30,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0648 \u067E\u0631\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0628\u0627\u0632\u062F\u0647 \u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A \u0633\u0631\u06CC\u0639",weight:"\u06F0.\u06F9\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u062A\u0639\u0648\u06CC\u0636 \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC \u0645\u0647\u0646\u062F\u0633\u06CC \u062C\u0647\u062A \u0646\u0635\u0628 \u0641\u0627\u0628\u0631\u06CC\u06A9\u060C \u06AF\u0631\u0645\u0627\u06CC\u0634 \u0633\u0631\u06CC\u0639 \u06A9\u0627\u0628\u06CC\u0646 \u0648 \u0645\u0642\u0627\u0648\u0645\u062A \u0628\u0627\u0644\u0627 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631 \u0648 \u062F\u0645\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647.",compatibilityList:["\u067E\u0631\u0627\u06CC\u062F \u06F1\u06F3\u06F1 / \u06F1\u06F3\u06F2 / \u06F1\u06F1\u06F1","\u062A\u06CC\u0628\u0627 / \u0633\u0627\u06CC\u0646\u0627 / \u06A9\u0648\u06CC\u06CC\u06A9","\u06A9\u06CC\u0627 \u0631\u06CC\u0648"],iconType:"heater",image:"./assets/products/armco/armco-43.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0628\u062E\u0627\u0631\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0628\u062E\u0627\u0631\u06CC-\u067E\u0631\u0627\u06CC\u062F/"},{id:44,code:"ASC-HT-144",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0646\u06CC\u0633\u0627\u0646 \u062F\u06CC\u0632\u0644",category:"heater",vehicle:"heavy",vehicleLabel:"\u0633\u0646\u06AF\u06CC\u0646 / \u062F\u06CC\u0632\u0644\u06CC / \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",price:109e4,oldPrice:null,rating:4.9,reviewsCount:102,stockCount:37,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0648 \u067E\u0631\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0628\u0627\u0632\u062F\u0647 \u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A \u0633\u0631\u06CC\u0639",weight:"\u06F0.\u06F9\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u067E\u0631\u0641\u0631\u0648\u0634\u200C\u062A\u0631\u06CC\u0646",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u062A\u0639\u0648\u06CC\u0636 \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC \u0645\u0647\u0646\u062F\u0633\u06CC \u062C\u0647\u062A \u0646\u0635\u0628 \u0641\u0627\u0628\u0631\u06CC\u06A9\u060C \u06AF\u0631\u0645\u0627\u06CC\u0634 \u0633\u0631\u06CC\u0639 \u06A9\u0627\u0628\u06CC\u0646 \u0648 \u0645\u0642\u0627\u0648\u0645\u062A \u0628\u0627\u0644\u0627 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631 \u0648 \u062F\u0645\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647.",compatibilityList:["\u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u062F\u06CC\u0632\u0644\u06CC","\u06A9\u0627\u0631\u0628\u0631\u062F \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC"],iconType:"heater",image:"./assets/products/armco/armco-44.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0628\u062E\u0627\u0631\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0628\u062E\u0627\u0631\u06CC-\u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC-\u0646\u06CC\u0633\u0627\u0646-\u062F\u06CC\u0632\u0644/"},{id:45,code:"ASC-HT-145",name:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u06F4\u06F0\u06F5 \u0644\u0648\u0644\u0647 \u062F\u0648\u062A\u06A9\u0647",category:"heater",vehicle:"pars-405",vehicleLabel:"\u067E\u0698\u0648 \u06F4\u06F0\u06F5 / \u067E\u0627\u0631\u0633 / \u0622\u0631\u062F\u06CC",price:12e5,oldPrice:null,rating:5,reviewsCount:20,stockCount:10,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0648 \u067E\u0631\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0628\u0627\u0632\u062F\u0647 \u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A \u0633\u0631\u06CC\u0639",weight:"\u06F0.\u06F9\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u0648\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u062A\u0639\u0648\u06CC\u0636 \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC \u0645\u0647\u0646\u062F\u0633\u06CC \u062C\u0647\u062A \u0646\u0635\u0628 \u0641\u0627\u0628\u0631\u06CC\u06A9\u060C \u06AF\u0631\u0645\u0627\u06CC\u0634 \u0633\u0631\u06CC\u0639 \u06A9\u0627\u0628\u06CC\u0646 \u0648 \u0645\u0642\u0627\u0648\u0645\u062A \u0628\u0627\u0644\u0627 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631 \u0648 \u062F\u0645\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647.",compatibilityList:["\u067E\u0698\u0648 \u06F4\u06F0\u06F5","\u067E\u0698\u0648 \u067E\u0627\u0631\u0633","\u0633\u0645\u0646\u062F LX / \u0622\u0631\u062F\u06CC"],iconType:"heater",image:"./assets/products/armco/armco-45.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0628\u062E\u0627\u0631\u06CC/\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631-\u0628\u062E\u0627\u0631\u06CC-405-\u0644\u0648\u0644\u0647-\u062F\u0648\u062A\u06A9\u0647/"},{id:46,code:"ASC-HT-146",name:"\u0628\u062E\u0627\u0631\u06CC \u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u067E\u06CC\u06A9\u0627\u0646",category:"heater",vehicle:"paykan",vehicleLabel:"\u067E\u06CC\u06A9\u0627\u0646",price:131e4,oldPrice:147e4,rating:4.6,reviewsCount:33,stockCount:17,manufacturer:"\u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648 (ASCO)",material:"\u0644\u0648\u0644\u0647 \u0648 \u067E\u0631\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0628\u0627\u0632\u062F\u0647 \u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A \u0633\u0631\u06CC\u0639",weight:"\u06F0.\u06F9\u06F5 \u06A9\u06CC\u0644\u0648\u06AF\u0631\u0645",badge:"\u062A\u062E\u0641\u06CC\u0641 \u0648\u06CC\u0698\u0647",warranty:"\u06F1\u06F2 \u0645\u0627\u0647 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u062A\u0639\u0648\u06CC\u0636 \u0622\u0633\u06A9\u0648",stock:!0,specs:"\u0637\u0631\u0627\u062D\u06CC \u0645\u0647\u0646\u062F\u0633\u06CC \u062C\u0647\u062A \u0646\u0635\u0628 \u0641\u0627\u0628\u0631\u06CC\u06A9\u060C \u06AF\u0631\u0645\u0627\u06CC\u0634 \u0633\u0631\u06CC\u0639 \u06A9\u0627\u0628\u06CC\u0646 \u0648 \u0645\u0642\u0627\u0648\u0645\u062A \u0628\u0627\u0644\u0627 \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0641\u0634\u0627\u0631 \u0648 \u062F\u0645\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647.",compatibilityList:["\u067E\u06CC\u06A9\u0627\u0646 \u0633\u0648\u0627\u0631\u06CC","\u067E\u06CC\u06A9\u0627\u0646 \u0648\u0627\u0646\u062A / \u0622\u0631\u062F\u06CC"],iconType:"heater",image:"./assets/products/armco/armco-46.jpg",sourceUrl:"https://armco-vec.com/fa/\u0645\u062D\u0635\u0648\u0644\u0627\u062A/\u0628\u062E\u0627\u0631\u06CC/\u0628\u062E\u0627\u0631\u06CC-\u0627\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC-\u067E\u06CC\u06A9\u0627\u0646/"}],kn={fullName:"\u0627\u0645\u06CC\u0631\u062D\u0633\u06CC\u0646 \u0645\u062D\u0645\u062F\u06CC",memberId:"ASC-VIP-84920",phone:"\u06F0\u06F9\u06F1\u06F2\u06F3\u06F4\u06F5\u06F6\u06F7\u06F8\u06F9",city:"\u062A\u0647\u0631\u0627\u0646\u060C \u067E\u0648\u0646\u06A9",points:1450,tier:"\u0645\u0634\u062A\u0631\u06CC \u0648\u06CC\u0698\u0647 \u0622\u0633\u06A9\u0648"},bh=[{id:1,model:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F5",year:"\u06F1\u06F4\u06F0\u06F0",engine:"TU5",plate:"\u06F6\u06F8 \u0628 \u06F5\u06F4\u06F2 - \u06F1\u06F1"},{id:2,model:"\u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698",year:"\u06F1\u06F4\u06F0\u06F1",engine:"EF7 TC",plate:"\u06F2\u06F4 \u0637 \u06F1\u06F9\u06F3 - \u06F1\u06F1"}],Bo=[{id:"ASC-94812",date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F4",items:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u06F2\u06F0\u06F6 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC + \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u06F2\u06F0\u06F6",total:682e4,status:"\u062A\u062D\u0648\u06CC\u0644 \u0634\u062F\u0647",statusColor:"emerald",trackingCode:"TRK-77219044"},{id:"ASC-94855",date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F8",items:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u0622\u0633\u06A9\u0648",total:46e5,status:"\u062F\u0631 \u062D\u0627\u0644 \u0627\u0631\u0633\u0627\u0644 (\u067E\u06CC\u06A9 \u0627\u06A9\u0633\u067E\u0631\u0633)",statusColor:"blue",trackingCode:"TRK-88401290"},{id:"ASC-94701",date:"\u06F1\u06F4\u06F0\u06F5/\u06F0\u06F9/\u06F1\u06F8",items:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u06F4\u06F0\u06F5 \u0644\u0648\u0644\u0647 \u062F\u0648\u062A\u06A9\u0647",total:12e5,status:"\u062A\u062D\u0648\u06CC\u0644 \u0634\u062F\u0647",statusColor:"emerald",trackingCode:"TRK-66102938"}],dc=[{code:"ASC-AL-117",part:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u06F2\u06F0\u06F6 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC",expire:"\u06F1\u06F4\u06F0\u06F6/\u06F1\u06F0/\u06F0\u06F4",active:!0},{code:"ASC-IC-139",part:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062F\u0646\u0627",expire:"\u06F1\u06F4\u06F0\u06F6/\u06F1\u06F0/\u06F0\u06F8",active:!0},{code:"ASC-HT-145",part:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC \u06F4\u06F0\u06F5 \u0644\u0648\u0644\u0647 \u062F\u0648\u062A\u06A9\u0647",expire:"\u06F1\u06F4\u06F0\u06F6/\u06F0\u06F9/\u06F1\u06F8",active:!0}],Sh={10:[{id:101,author:"\u0645\u062D\u0645\u062F\u0631\u0636\u0627 \u06A9\u0631\u06CC\u0645\u06CC",car:"\u062F\u0646\u0627 \u0628\u0646\u0632\u06CC\u0646\u06CC",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F2",text:"\u0646\u0635\u0628 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u062E\u06CC\u0644\u06CC \u0631\u0627\u062D\u062A \u0628\u0648\u062F \u0648 \u062F\u0642\u06CC\u0642\u0627\u064B \u0633\u0631 \u062C\u0627\u06CC \u0641\u0627\u0628\u0631\u06CC\u06A9 \u0646\u0634\u0633\u062A. \u062F\u0645\u0627\u06CC \u0645\u0648\u062A\u0648\u0631 \u062F\u0631 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u06A9\u0627\u0645\u0644\u0627\u064B \u067E\u0627\u06CC\u062F\u0627\u0631 \u0627\u0633\u062A.",verified:!0}],17:[{id:201,author:"\u0633\u0639\u06CC\u062F \u0646\u0627\u062F\u0631\u06CC",car:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F5",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F5",text:"\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u06F2\u06F0\u06F6 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC \u0622\u0633\u06A9\u0648 \u062A\u0648\u06CC \u06AF\u0631\u0645\u0627\u06CC \u062A\u0627\u0628\u0633\u062A\u0627\u0646 \u0639\u0627\u0644\u06CC \u062C\u0648\u0627\u0628 \u062F\u0627\u062F. \u0622\u0645\u067E\u0631 \u0622\u0628 \u0627\u0635\u0644\u0627\u064B \u0628\u0627\u0644\u0627 \u0646\u0645\u06CC\u200C\u0631\u0648\u062F.",verified:!0}],34:[{id:301,author:"\u062D\u0633\u06CC\u0646 \u0631\u0636\u0627\u06CC\u06CC",car:"\u067E\u0698\u0648 \u06F2\u06F0\u06F6",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F0\u06F9/\u06F2\u06F9",text:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0628\u0633\u06CC\u0627\u0631 \u0628\u0627\u06A9\u06CC\u0641\u06CC\u062A \u0648 \u06A9\u0627\u0645\u0644\u0627\u064B \u0622\u0628\u200C\u0628\u0646\u062F\u06CC\u200C\u0634\u062F\u0647 \u0628\u0648\u062F. \u0633\u0631\u0645\u0627\u06CC \u06A9\u0648\u0644\u0631 \u0628\u0647 \u0634\u06A9\u0644 \u0645\u062D\u0633\u0648\u0633\u06CC \u0628\u0647\u062A\u0631 \u0634\u062F.",verified:!0}],39:[{id:401,author:"\u067E\u0648\u06CC\u0627 \u0634\u0631\u06CC\u0641\u06CC",car:"\u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F1",text:"\u062C\u0648\u0634\u06A9\u0627\u0631\u06CC \u0648 \u0636\u062E\u0627\u0645\u062A \u0644\u0648\u0644\u0647\u200C\u0647\u0627\u06CC \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062F\u0646\u0627 \u0622\u0633\u06A9\u0648 \u0639\u0627\u0644\u06CC \u0627\u0633\u062A \u0648 \u0647\u06CC\u0686 \u0646\u0634\u062A\u06CC \u0641\u0634\u0627\u0631 \u0646\u062F\u0627\u0631\u062F.",verified:!0}]},Mh=[{id:"all",name:"\u0647\u0645\u0647 \u0645\u0642\u0627\u0644\u0627\u062A"},{id:"buying-guide",name:"\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u062E\u0631\u06CC\u062F"},{id:"service",name:"\u0633\u0631\u0648\u06CC\u0633 \u0648 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC"},{id:"troubleshoot",name:"\u0639\u06CC\u0628\u200C\u06CC\u0627\u0628\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC"}],hi=[{id:1,category:"buying-guide",categoryLabel:"\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u062E\u0631\u06CC\u062F",title:"\u062A\u0641\u0627\u0648\u062A \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0648 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC \u062F\u0631 \u062E\u0648\u062F\u0631\u0648\u0647\u0627 \u0686\u06CC\u0633\u062A\u061F",excerpt:"\u062F\u0631 \u0627\u06CC\u0646 \u0631\u0627\u0647\u0646\u0645\u0627 \u0645\u0632\u0627\u06CC\u0627\u060C \u062F\u0648\u0627\u0645\u060C \u0648\u0632\u0646 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0647\u0627\u06CC \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC \u0648 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC \u0633\u0646\u06AF\u06CC\u0646 \u0631\u0627 \u0645\u0642\u0627\u06CC\u0633\u0647 \u0645\u06CC\u200C\u06A9\u0646\u06CC\u0645.",image:"./assets/products/armco/armco-18.jpg",author:{name:"\u0645\u0647\u0646\u062F\u0633 \u0631\u0636\u0627 \u0634\u0631\u06CC\u0641\u06CC",role:"\u06A9\u0627\u0631\u0634\u0646\u0627\u0633 \u0627\u0631\u0634\u062F \u0633\u06CC\u0633\u062A\u0645\u200C\u0647\u0627\u06CC \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647 \u0645\u0648\u062A\u0648\u0631",initials:"\u0631\u0634",bio:"\u0628\u06CC\u0634 \u0627\u0632 \u06F1\u06F2 \u0633\u0627\u0644 \u0633\u0627\u0628\u0642\u0647 \u0637\u0631\u0627\u062D\u06CC \u0648 \u062A\u0633\u062A \u062D\u0631\u0627\u0631\u062A\u06CC \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC\u06CC \u062F\u0631 \u0635\u0646\u0639\u062A \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0633\u0627\u0632\u06CC."},date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F8",readTime:"\u06F4 \u062F\u0642\u06CC\u0642\u0647",views:1840,rating:4.9,reviewsCount:2,tags:["\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC","\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC","\u0622\u0633\u06A9\u0648","\u0627\u0646\u062A\u0642\u0627\u0644 \u062D\u0631\u0627\u0631\u062A"],takeaways:["\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0648\u0632\u0646 \u06A9\u0645\u062A\u0631 \u0648 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u062D\u0631\u0627\u0631\u062A\u06CC \u0628\u0627\u0644\u0627\u062A\u0631\u06CC \u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0633\u0648\u0627\u0631\u06CC \u0645\u062F\u0631\u0646 \u062F\u0627\u0631\u062F.","\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC \u062F\u0648\u0627\u0645 \u0645\u06A9\u0627\u0646\u06CC\u06A9\u06CC \u0628\u0633\u06CC\u0627\u0631 \u0628\u0627\u0644\u0627\u06CC\u06CC \u0628\u0631\u0627\u06CC \u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0633\u0646\u06AF\u06CC\u0646 \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC \u062F\u0627\u0631\u062F.","\u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0636\u062F\u06CC\u062E \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F\u060C \u0639\u0645\u0631 \u0647\u0631 \u062F\u0648 \u0646\u0648\u0639 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0631\u0627 \u0686\u0646\u062F\u06CC\u0646 \u0628\u0631\u0627\u0628\u0631 \u0627\u0641\u0632\u0627\u06CC\u0634 \u0645\u06CC\u200C\u062F\u0647\u062F."],sections:[{heading:"\u06F1. \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC",body:"\u0627\u0645\u0631\u0648\u0632\u0647 \u062A\u0642\u0631\u06CC\u0628\u0627\u064B \u062A\u0645\u0627\u0645\u06CC \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0633\u0648\u0627\u0631\u06CC \u0627\u0632 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0647\u0627\u06CC \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0633\u0628\u06A9 \u0628\u0627 \u0645\u062E\u0632\u0646 \u067E\u0644\u0627\u0633\u062A\u06CC\u06A9\u06CC \u0645\u0642\u0627\u0648\u0645 (PA66-GF30) \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F. \u0644\u0648\u0644\u0647\u200C\u0647\u0627\u06CC \u067E\u0647\u0646 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0648 \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0644\u0648\u0648\u0631\u06CC\u060C \u06AF\u0631\u0645\u0627 \u0631\u0627 \u0628\u0627 \u0633\u0631\u0639\u062A \u0628\u0627\u0644\u0627 \u062F\u0641\u0639 \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F."},{heading:"\u06F2. \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC \u0635\u0646\u0639\u062A\u06CC \u0648 \u06A9\u0634\u0627\u0648\u0631\u0632\u06CC",body:"\u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0633\u0646\u06AF\u06CC\u0646\u060C \u062A\u0631\u0627\u06A9\u062A\u0648\u0631\u0647\u0627 \u0648 \u0645\u0627\u0634\u06CC\u0646\u200C\u0622\u0644\u0627\u062A \u0635\u0646\u0639\u062A\u06CC (\u0645\u0627\u0646\u0646\u062F \u0641\u0631\u06AF\u0648\u0633\u0646 \u0648 \u0631\u0648\u0645\u0627\u0646\u06CC \u06F6\u06F5\u06F0) \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0647\u0627\u06CC \u0645\u0633\u06CC-\u0628\u0631\u0646\u062C\u06CC \u0622\u0633\u06A9\u0648 \u0628\u0647 \u062F\u0644\u06CC\u0644 \u062A\u062D\u0645\u0644 \u0644\u0631\u0632\u0634 \u0648 \u0627\u0633\u062A\u062D\u06A9\u0627\u0645 \u0628\u0627\u0644\u0627 \u0628\u0647\u062A\u0631\u06CC\u0646 \u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0633\u062A\u0646\u062F."}],tip:"\u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u0641\u0646\u06CC: \u0628\u0631\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC\u06CC \u06A9\u0647 \u062F\u0631 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0633\u0646\u06AF\u06CC\u0646 \u06CC\u0627 \u0645\u0646\u0627\u0637\u0642 \u06AF\u0631\u0645\u0633\u06CC\u0631 \u062A\u0631\u062F\u062F \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F\u060C \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u062A\u0631\u0627\u0641\u06CC\u06A9\u06CC \u062F\u0648 \u0644\u0648\u0644 \u06CC\u0627 \u062F\u0648\u0644\u0627\u06CC\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0628\u0647\u062A\u0631\u06CC\u0646 \u0639\u0645\u0644\u06A9\u0631\u062F \u0631\u0627 \u062F\u0627\u0631\u062F."},{id:2,category:"service",categoryLabel:"\u0633\u0631\u0648\u06CC\u0633 \u0648 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC",title:"\u0686\u06AF\u0648\u0646\u0647 \u0627\u0632 \u0631\u0633\u0648\u0628 \u06AF\u0631\u0641\u062A\u0646 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0648 \u0628\u062E\u0627\u0631\u06CC \u062C\u0644\u0648\u06AF\u06CC\u0631\u06CC \u06A9\u0646\u06CC\u0645\u061F",excerpt:"\u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u0627\u0632 \u0622\u0628 \u0644\u0648\u0644\u0647\u200C\u06A9\u0634\u06CC \u0628\u0647\u200C\u062C\u0627\u06CC \u0645\u0627\u06CC\u0639 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u06CC\u06A9\u06CC \u0627\u0632 \u0627\u0635\u0644\u06CC\u200C\u062A\u0631\u06CC\u0646 \u062F\u0644\u0627\u06CC\u0644 \u06AF\u0631\u0641\u062A\u06AF\u06CC \u0644\u0648\u0644\u0647\u200C\u0647\u0627\u06CC \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0648 \u0636\u0639\u0641 \u0628\u062E\u0627\u0631\u06CC \u062E\u0648\u062F\u0631\u0648 \u0627\u0633\u062A.",image:"./assets/products/armco/armco-45.jpg",author:{name:"\u0645\u0647\u0646\u062F\u0633 \u0627\u0645\u06CC\u0631 \u06A9\u0631\u06CC\u0645\u06CC",role:"\u0645\u062A\u062E\u0635\u0635 \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u0633\u06CC\u0633\u062A\u0645\u200C\u0647\u0627\u06CC \u062A\u0647\u0648\u06CC\u0647 \u062E\u0648\u062F\u0631\u0648",initials:"\u0627\u06A9",bio:"\u0645\u062F\u0631\u0633 \u062F\u0648\u0631\u0647\u200C\u0647\u0627\u06CC \u0633\u0631\u0648\u06CC\u0633 \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC \u0648 \u062A\u0647\u0648\u06CC\u0647 \u0645\u0637\u0628\u0648\u0639 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u062F\u0627\u062E\u0644\u06CC \u0648 \u0648\u0627\u0631\u062F\u0627\u062A\u06CC."},date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F4",readTime:"\u06F3 \u062F\u0642\u06CC\u0642\u0647",views:2150,rating:4.8,reviewsCount:1,tags:["\u0636\u062F\u06CC\u062E","\u0631\u0633\u0648\u0628\u200C\u0632\u062F\u0627\u06CC\u06CC","\u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u062E\u0627\u0631\u06CC","\u0646\u06AF\u0647\u062F\u0627\u0631\u06CC"],takeaways:["\u0647\u0645\u06CC\u0634\u0647 \u0627\u0632 \u062A\u0631\u06A9\u06CC\u0628 \u06F5\u06F0/\u06F5\u06F0 \u0636\u062F\u06CC\u062E \u0628\u0627\u06A9\u06CC\u0641\u06CC\u062A \u0648 \u0622\u0628 \u0645\u0642\u0637\u0631 \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F.","\u0645\u0627\u06CC\u0639 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647 \u0631\u0627 \u0647\u0631 \u06F2 \u0633\u0627\u0644 \u06CC\u0627 \u06F4\u06F0 \u0647\u0632\u0627\u0631 \u06A9\u06CC\u0644\u0648\u0645\u062A\u0631 \u0628\u0647\u200C\u0637\u0648\u0631 \u06A9\u0627\u0645\u0644 \u062A\u0639\u0648\u06CC\u0636 \u06A9\u0646\u06CC\u062F.","\u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u0628\u06CC\u0631\u0648\u0646\u06CC \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0648 \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0631\u0627 \u0627\u0632 \u06AF\u0631\u062F\u0648\u063A\u0628\u0627\u0631 \u0648 \u062D\u0634\u0631\u0627\u062A \u062A\u0645\u06CC\u0632 \u0646\u06AF\u0647 \u062F\u0627\u0631\u06CC\u062F."],sections:[{heading:"\u0686\u0631\u0627 \u0622\u0628 \u0645\u0639\u0645\u0648\u0644\u06CC \u062F\u0634\u0645\u0646 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0627\u0633\u062A\u061F",body:"\u0627\u0645\u0644\u0627\u062D \u0645\u0648\u062C\u0648\u062F \u062F\u0631 \u0622\u0628 \u0634\u0647\u0631\u06CC \u062F\u0631 \u062F\u0645\u0627\u06CC \u0628\u0627\u0644\u0627 \u0631\u0633\u0648\u0628 \u06A9\u0631\u062F\u0647 \u0648 \u0645\u0633\u06CC\u0631 \u0628\u0627\u0631\u06CC\u06A9 \u0644\u0648\u0644\u0647\u200C\u0647\u0627\u06CC \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0648 \u0628\u062E\u0627\u0631\u06CC \u0631\u0627 \u0645\u0633\u062F\u0648\u062F \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F. \u0627\u06CC\u0646 \u0627\u0645\u0631 \u0628\u0627\u0639\u062B \u0628\u0627\u0644\u0627 \u0631\u0641\u062A\u0646 \u0622\u0645\u067E\u0631 \u0622\u0628 \u0648 \u0633\u0631\u062F \u0634\u062F\u0646 \u0628\u062E\u0627\u0631\u06CC \u062F\u0631 \u0632\u0645\u0633\u062A\u0627\u0646 \u0645\u06CC\u200C\u0634\u0648\u062F."}],tip:"\u0647\u0634\u062F\u0627\u0631 \u0645\u0647\u0645: \u067E\u0633 \u0627\u0632 \u0634\u0633\u062A\u200C\u0648\u0634\u0648\u06CC \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u060C \u062D\u062A\u0645\u0627\u064B \u0627\u0632 \u0647\u0648\u0627\u06AF\u06CC\u0631\u06CC \u06A9\u0627\u0645\u0644 \u0645\u062F\u0627\u0631 \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647 \u0645\u0637\u0645\u0626\u0646 \u0634\u0648\u06CC\u062F."},{id:3,category:"troubleshoot",categoryLabel:"\u0639\u06CC\u0628\u200C\u06CC\u0627\u0628\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC",title:"\u0646\u0642\u0634 \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0648 \u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062F\u0631 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u06A9\u0648\u0644\u0631 \u062E\u0648\u062F\u0631\u0648 \u0686\u06CC\u0633\u062A\u061F",excerpt:"\u0622\u0634\u0646\u0627\u06CC\u06CC \u0628\u0627 \u0648\u0638\u06CC\u0641\u0647 \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631\u060C \u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0648 \u0646\u0634\u0627\u0646\u0647\u200C\u0647\u0627\u06CC \u06A9\u0627\u0647\u0634 \u0633\u0631\u0645\u0627\u06CC \u06A9\u0648\u0644\u0631 \u062F\u0631 \u0631\u0648\u0632\u0647\u0627\u06CC \u06AF\u0631\u0645 \u0633\u0627\u0644.",image:"./assets/products/armco/armco-34.jpg",author:{name:"\u0645\u0647\u0646\u062F\u0633 \u0645\u0631\u06CC\u0645 \u0646\u0627\u062F\u0631\u06CC",role:"\u06A9\u0627\u0631\u0634\u0646\u0627\u0633 \u062A\u0647\u0648\u06CC\u0647 \u0645\u0637\u0628\u0648\u0639 \u0648 \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u062D\u0631\u0627\u0631\u062A\u06CC",initials:"\u0645\u0646",bio:"\u067E\u0698\u0648\u0647\u0634\u06AF\u0631 \u0633\u06CC\u0633\u062A\u0645\u200C\u0647\u0627\u06CC \u062A\u0628\u0631\u06CC\u062F \u0648 \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631\u0647\u0627\u06CC \u0645\u06CC\u06A9\u0631\u0648\u0686\u0646\u0644 \u062E\u0648\u062F\u0631\u0648\u06CC\u06CC."},date:"\u06F1\u06F4\u06F0\u06F5/\u06F0\u06F9/\u06F2\u06F9",readTime:"\u06F4 \u062F\u0642\u06CC\u0642\u0647",views:1520,rating:4.9,reviewsCount:1,tags:["\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631","\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631","\u06A9\u0648\u0644\u0631 \u062E\u0648\u062F\u0631\u0648","\u0622\u0633\u06A9\u0648"],takeaways:["\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0648\u0638\u06CC\u0641\u0647 \u062E\u0646\u06A9 \u06A9\u0631\u062F\u0646 \u0648 \u0645\u06CC\u0639\u0627\u0646 \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F \u062F\u0627\u063A \u0631\u0627 \u062F\u0631 \u062C\u0644\u0648\u06CC \u062E\u0648\u062F\u0631\u0648 \u0628\u0631 \u0639\u0647\u062F\u0647 \u062F\u0627\u0631\u062F.","\u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062F\u0627\u062E\u0644 \u06A9\u0627\u0628\u06CC\u0646 \u06AF\u0631\u0645\u0627 \u0648 \u0631\u0637\u0648\u0628\u062A \u0647\u0648\u0627 \u0631\u0627 \u062C\u0630\u0628 \u06A9\u0631\u062F\u0647 \u0648 \u0647\u0648\u0627\u06CC \u062E\u0646\u06A9 \u062A\u0648\u0644\u06CC\u062F \u0645\u06CC\u200C\u06A9\u0646\u062F.","\u06AF\u0631\u0641\u062A\u06AF\u06CC \u06CC\u0627 \u0646\u0634\u062A\u06CC \u062F\u0631 \u0647\u0631\u06A9\u062F\u0627\u0645 \u0628\u0627\u0639\u062B \u0627\u0641\u062A \u0634\u062F\u06CC\u062F \u0633\u0631\u0645\u0627\u06CC \u06A9\u0648\u0644\u0631 \u0648 \u0641\u0634\u0627\u0631 \u0628\u0647 \u06A9\u0645\u067E\u0631\u0633\u0648\u0631 \u0645\u06CC\u200C\u0634\u0648\u062F."],sections:[{heading:"\u062A\u0641\u0627\u0648\u062A \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0648 \u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631",body:"\u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u062F\u0631\u0633\u062A \u062F\u0631 \u062C\u0644\u0648\u06CC \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0628 \u0646\u0635\u0628 \u0645\u06CC\u200C\u0634\u0648\u062F \u062A\u0627 \u0647\u0648\u0627\u06CC \u0639\u0628\u0648\u0631\u06CC \u0648 \u0641\u0646 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u06AF\u0627\u0632 \u0645\u0628\u0631\u062F \u0631\u0627 \u062E\u0646\u06A9 \u06A9\u0646\u0646\u062F. \u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u0646\u06CC\u0632 \u062F\u0631 \u0645\u062D\u0641\u0638\u0647 \u062A\u0647\u0648\u06CC\u0647 \u062F\u0627\u062E\u0644 \u062F\u0627\u0634\u0628\u0648\u0631\u062F \u0642\u0631\u0627\u0631 \u062F\u0627\u0631\u062F \u0648 \u0647\u0648\u0627\u06CC \u062E\u0646\u06A9 \u0648 \u0628\u062F\u0648\u0646 \u0631\u0637\u0648\u0628\u062A \u0631\u0627 \u0628\u0647 \u06A9\u0627\u0628\u06CC\u0646 \u0645\u06CC\u200C\u0641\u0631\u0633\u062A\u062F."}],tip:"\u0646\u06A9\u062A\u0647 \u06A9\u0627\u0631\u0628\u0631\u062F\u06CC: \u062F\u0631 \u0627\u0628\u062A\u062F\u0627\u06CC \u0641\u0635\u0644 \u06AF\u0631\u0645\u0627\u060C \u067E\u0631\u0647\u200C\u0647\u0627\u06CC \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0631\u0627 \u0628\u0627 \u0641\u0634\u0627\u0631 \u0645\u0644\u0627\u06CC\u0645 \u0622\u0628 \u0628\u0634\u0648\u06CC\u06CC\u062F \u062A\u0627 \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u06A9\u0648\u0644\u0631 \u062D\u0641\u0638 \u0634\u0648\u062F."},{id:4,category:"troubleshoot",categoryLabel:"\u0639\u06CC\u0628\u200C\u06CC\u0627\u0628\u06CC \u0633\u06CC\u0633\u062A\u0645 \u062E\u0646\u06A9\u200C\u06A9\u0627\u0631\u06CC",title:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u0686\u06AF\u0648\u0646\u0647 \u0628\u0627\u0639\u062B \u0627\u0641\u0632\u0627\u06CC\u0634 \u062A\u0648\u0627\u0646 \u0645\u0648\u062A\u0648\u0631 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698 \u0645\u06CC\u200C\u0634\u0648\u062F\u061F",excerpt:"\u0628\u0631\u0631\u0633\u06CC \u0639\u0645\u0644\u06A9\u0631\u062F \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062F\u0631 \u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC\u06CC \u0645\u0627\u0646\u0646\u062F \u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648 \u0648 \u062C\u06A9 S5 \u0648 \u0639\u0644\u0627\u0626\u0645 \u0627\u0641\u062A \u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0622\u0646.",image:"./assets/products/armco/armco-39.jpg",author:{name:"\u0645\u0647\u0646\u062F\u0633 \u0631\u0636\u0627 \u0634\u0631\u06CC\u0641\u06CC",role:"\u06A9\u0627\u0631\u0634\u0646\u0627\u0633 \u0627\u0631\u0634\u062F \u0633\u06CC\u0633\u062A\u0645\u200C\u0647\u0627\u06CC \u062E\u0646\u06A9\u200C\u06A9\u0646\u0646\u062F\u0647 \u0645\u0648\u062A\u0648\u0631",initials:"\u0631\u0634",bio:"\u0628\u06CC\u0634 \u0627\u0632 \u06F1\u06F2 \u0633\u0627\u0644 \u0633\u0627\u0628\u0642\u0647 \u0637\u0631\u0627\u062D\u06CC \u0648 \u062A\u0633\u062A \u062D\u0631\u0627\u0631\u062A\u06CC \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC\u06CC \u062F\u0631 \u0635\u0646\u0639\u062A \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0633\u0627\u0632\u06CC."},date:"\u06F1\u06F4\u06F0\u06F5/\u06F0\u06F9/\u06F2\u06F2",readTime:"\u06F3 \u062F\u0642\u06CC\u0642\u0647",views:980,rating:4.8,reviewsCount:1,tags:["\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631","\u062F\u0646\u0627 \u062A\u0648\u0631\u0628\u0648","\u062C\u06A9 S5","\u0631\u0627\u0646\u062F\u0645\u0627\u0646 \u0645\u0648\u062A\u0648\u0631"],takeaways:["\u062E\u0646\u06A9\u200C\u062A\u0631 \u0634\u062F\u0646 \u0647\u0648\u0627\u06CC \u0648\u0631\u0648\u062F\u06CC \u0627\u0632 \u062A\u0648\u0631\u0628\u0648\u060C \u0686\u06AF\u0627\u0644\u06CC \u0627\u06A9\u0633\u06CC\u0698\u0646 \u0631\u0627 \u0627\u0641\u0632\u0627\u06CC\u0634 \u0645\u06CC\u200C\u062F\u0647\u062F.","\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u0633\u0627\u0644\u0645 \u0627\u0632 \u067E\u062F\u06CC\u062F\u0647 \u0646\u0627\u06A9 (\u0636\u0631\u0628\u0647 \u0645\u0648\u062A\u0648\u0631) \u0648 \u0627\u0641\u062A \u0634\u062A\u0627\u0628 \u062C\u0644\u0648\u06AF\u06CC\u0631\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F.","\u0646\u0634\u062A\u06CC \u0647\u0648\u0627 \u0627\u0632 \u0634\u06CC\u0644\u0646\u06AF\u200C\u0647\u0627 \u06CC\u0627 \u0647\u0633\u062A\u0647 \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u0628\u0627\u0639\u062B \u062F\u0648\u062F \u0633\u06CC\u0627\u0647 \u0648 \u06A9\u0627\u0647\u0634 \u0642\u062F\u0631\u062A \u0645\u06CC\u200C\u0634\u0648\u062F."],sections:[{heading:"\u0686\u0631\u0627 \u06A9\u06CC\u0641\u06CC\u062A \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062D\u06CC\u0627\u062A\u06CC \u0627\u0633\u062A\u061F",body:"\u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u062A\u062D\u062A \u0641\u0634\u0627\u0631 \u0645\u062F\u0627\u0648\u0645 \u0647\u0648\u0627\u06CC \u062A\u0648\u0631\u0628\u0648 \u0642\u0631\u0627\u0631 \u062F\u0627\u0631\u062F. \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631\u0647\u0627\u06CC \u0622\u0633\u06A9\u0648 \u0628\u0627 \u0647\u0633\u062A\u0647 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u062A\u0645\u0627\u0645\u200C\u062C\u0648\u0634\u06A9\u0627\u0631\u06CC\u200C\u0634\u062F\u0647 \u0648 \u062A\u0633\u062A \u0646\u0634\u062A\u06CC \u062F\u0642\u06CC\u0642\u060C \u062D\u062F\u0627\u06A9\u062B\u0631 \u0627\u0641\u062A \u0641\u0634\u0627\u0631 \u067E\u0627\u06CC\u06CC\u0646 \u0648 \u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u062A\u0628\u0627\u062F\u0644 \u062D\u0631\u0627\u0631\u062A\u06CC \u0631\u0627 \u0627\u0631\u0627\u0626\u0647 \u0645\u06CC\u200C\u062F\u0647\u0646\u062F."}],tip:"\u062A\u0648\u0635\u06CC\u0647: \u062F\u0631 \u0633\u0631\u0648\u06CC\u0633\u200C\u0647\u0627\u06CC \u062F\u0648\u0631\u0647\u200C\u0627\u06CC\u060C \u0633\u0644\u0627\u0645\u062A \u0628\u0633\u062A\u200C\u0647\u0627 \u0648 \u0644\u0648\u0644\u0647\u200C\u0647\u0627\u06CC \u0645\u062A\u0635\u0644 \u0628\u0647 \u0627\u06CC\u0646\u062A\u0631\u06A9\u0648\u0644\u0631 \u0631\u0627 \u0627\u0632 \u0646\u0638\u0631 \u0686\u0631\u0628\u200C\u0634\u062F\u06AF\u06CC \u0648 \u0646\u0634\u062A\u06CC \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F."}],wh={1:[{id:1001,author:"\u062D\u0633\u06CC\u0646 \u0631\u0636\u0627\u06CC\u06CC",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F9",text:"\u062A\u0641\u0627\u0648\u062A \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0622\u0644\u0648\u0645\u06CC\u0646\u06CC\u0648\u0645\u06CC \u0648 \u0645\u0633\u06CC\u200C\u0628\u0631\u0646\u062C\u06CC \u062E\u06CC\u0644\u06CC \u0634\u0641\u0627\u0641 \u062A\u0648\u0636\u06CC\u062D \u062F\u0627\u062F\u0647 \u0634\u062F\u0647 \u0628\u0648\u062F."}],2:[{id:2001,author:"\u0633\u0639\u06CC\u062F \u0646\u0627\u062F\u0631\u06CC",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F6",text:"\u0645\u0637\u0644\u0628 \u0628\u0633\u06CC\u0627\u0631 \u0645\u0641\u06CC\u062F\u06CC \u062F\u0631\u0628\u0627\u0631\u0647 \u0636\u062F\u06CC\u062E \u0648 \u062C\u0644\u0648\u06AF\u06CC\u0631\u06CC \u0627\u0632 \u0631\u0633\u0648\u0628 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631 \u0628\u0648\u062F."}],3:[{id:3001,author:"\u0639\u0644\u06CC \u0645\u062D\u0645\u062F\u06CC",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F0\u06F1",text:"\u062A\u0648\u0636\u06CC\u062D \u0639\u0645\u0644\u06A9\u0631\u062F \u06A9\u0646\u062F\u0627\u0646\u0633\u0648\u0631 \u0648 \u0627\u0648\u0627\u067E\u0631\u0627\u062A\u0648\u0631 \u062E\u06CC\u0644\u06CC \u0633\u0627\u062F\u0647 \u0648 \u06A9\u0627\u0631\u0628\u0631\u062F\u06CC \u0628\u0648\u062F."}],4:[{id:4001,author:"\u06A9\u0627\u0645\u0631\u0627\u0646 \u06CC\u0648\u0633\u0641\u06CC",rating:5,date:"\u06F1\u06F4\u06F0\u06F5/\u06F0\u06F9/\u06F2\u06F5",text:"\u0628\u0631\u0627\u06CC \u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062E\u06CC\u0644\u06CC \u062E\u0648\u0628\u06CC \u062F\u0627\u0634\u062A\u060C \u0645\u0645\u0646\u0648\u0646 \u0627\u0632 \u062A\u06CC\u0645 \u0622\u0633\u06A9\u0648."}]};function Qe(i){return new Intl.NumberFormat("fa-IR").format(i)}function Er(i,e=[],t={}){let n=e.includes(i.id),s=t[i.id]||0,r=i.oldPrice?Math.round((i.oldPrice-i.price)/i.oldPrice*100):0;return`
    <article class="group relative bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between hover:border-isaco-green/70 hover:shadow-xl hover:shadow-isaco-blue/10 transition-all duration-300">
      <div>
        <!-- Top Badges -->
        <div class="flex items-center justify-between gap-2 mb-3">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-blue-50 text-isaco-blue border border-blue-100">
              ${i.badge}
            </span>
            ${r>0?`<span class="px-2 py-1 rounded-lg text-[11px] font-black bg-rose-50 text-rose-600 border border-rose-200">${Qe(r)}\u066A \u062A\u062E\u0641\u06CC\u0641</span>`:""}
          </div>
          <button
            data-wishlist-id="${i.id}"
            title="\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627"
            class="w-8 h-8 rounded-lg border flex items-center justify-center transition cursor-pointer ${n?"bg-rose-50 border-rose-200 text-rose-500":"bg-slate-50 border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200"}"
          >
            <svg class="w-4 h-4" fill="${n?"currentColor":"none"}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
          </button>
        </div>

        <!-- Realistic Part Visual Stage -->
        <div
          data-open-product="${i.id}"
          class="relative h-40 rounded-2xl bg-white border border-slate-100 flex items-center justify-center mb-4 overflow-hidden cursor-pointer group-hover:border-blue-200 transition p-2"
        >
          <img
            src="${i.image}"
            alt="${i.name}"
            loading="lazy"
            class="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-300"
          />
          <span dir="ltr" class="absolute bottom-2 left-2 font-mono text-[10px] font-bold text-slate-600 bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-md border border-slate-200/80 shadow-xs">
            ${i.code}
          </span>
          <span class="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50/95 border border-emerald-200 text-[10px] font-bold text-isaco-green">
            <span class="w-1.5 h-1.5 rounded-full bg-isaco-green"></span>
            \u0645\u0648\u062C\u0648\u062F (${Qe(i.stockCount||10)})
          </span>
        </div>

        <!-- Compatibility & Rating -->
        <div class="flex items-center justify-between gap-2 text-xs mb-1.5">
          <span class="text-isaco-green font-bold truncate">${i.vehicleLabel}</span>
          <span class="inline-flex items-center gap-1 text-amber-500 font-bold shrink-0">
            <span>\u2605</span>
            <span class="text-slate-700">${Qe(i.rating||4.8)}</span>
            <span class="text-slate-400 font-normal">(${Qe(i.reviewsCount||20)})</span>
          </span>
        </div>

        <h3
          data-open-product="${i.id}"
          class="font-bold text-slate-800 text-base leading-snug mb-2 line-clamp-2 min-h-[2.75rem] hover:text-isaco-blue cursor-pointer transition"
        >
          ${i.name}
        </h3>

        <p class="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2 min-h-[2.25rem]">
          ${i.specs}
        </p>

        <!-- Material & Shipping Meta -->
        <div class="flex flex-wrap gap-1.5 mb-4">
          ${i.material?`<span class="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium truncate max-w-[160px]">${i.material}</span>`:""}
          ${i.price>=3e6?'<span class="text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 text-isaco-green border border-emerald-100 font-bold">\u0627\u0631\u0633\u0627\u0644 \u0631\u0627\u06CC\u06AF\u0627\u0646</span>':i.weight?`<span class="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">\u0648\u0632\u0646: ${i.weight}</span>`:""}
        </div>
      </div>

      <!-- Price & Actions -->
      <div class="pt-4 border-t border-slate-100">
        <div class="flex items-end justify-between mb-3">
          <div>
            ${i.oldPrice?`<div class="text-xs text-slate-400 line-through tabular-nums">${Qe(i.oldPrice)} \u062A\u0648\u0645\u0627\u0646</div>`:'<div class="text-xs text-isaco-green font-medium">\u0642\u06CC\u0645\u062A \u0645\u0635\u0648\u0628 \u0634\u0631\u06A9\u062A\u06CC</div>'}
            <div class="text-lg font-black text-isaco-blue tabular-nums">
              ${Qe(i.price)} <span class="text-xs font-normal text-slate-500">\u062A\u0648\u0645\u0627\u0646</span>
            </div>
          </div>
          <button
            data-open-product="${i.id}"
            class="text-xs font-bold text-slate-500 hover:text-isaco-blue px-2.5 py-1.5 rounded-lg hover:bg-blue-50 transition cursor-pointer"
          >
            \u0645\u0634\u0627\u0647\u062F\u0647 \u0645\u062D\u0635\u0648\u0644
          </button>
        </div>

        <button
          data-add-cart="${i.id}"
          class="w-full py-2.5 px-4 rounded-xl ${s>0?"bg-isaco-green hover:bg-isaco-green-dark":"bg-isaco-blue hover:bg-isaco-green"} text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>
          <span>${s>0?`\u062F\u0631 \u0633\u0628\u062F (${Qe(s)}) \u2022 \u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u06CC\u0634\u062A\u0631`:"\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F"}</span>
        </button>
      </div>
    </article>
  `}function Th(i,e,t){if(!i)return;let{selectedVehicle:n,selectedCategory:s,searchQuery:r,sortBy:a,onlyDiscounted:o,wishlistIds:l,cartMap:c={}}=e,d=nn.filter(h=>{let u=n==="all"||h.vehicle===n,p=s==="all"||h.category===s,x=!o||!!h.oldPrice,y=r.trim().toLowerCase(),f=!y||h.name.toLowerCase().includes(y)||h.code.toLowerCase().includes(y)||h.vehicleLabel.toLowerCase().includes(y)||h.material&&h.material.toLowerCase().includes(y);return u&&p&&x&&f});a==="price-asc"?d=[...d].sort((h,u)=>h.price-u.price):a==="price-desc"?d=[...d].sort((h,u)=>u.price-h.price):a==="rating"&&(d=[...d].sort((h,u)=>(u.rating||0)-(h.rating||0))),i.innerHTML=`
    <!-- Shop Hero Banner -->
    <div class="rounded-3xl bg-gradient-to-l from-isaco-blue-dark via-isaco-blue to-isaco-green-dark text-white p-7 sm:p-10 mb-8 shadow-xl shadow-isaco-blue/15 relative overflow-hidden">
      <div class="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="space-y-2 max-w-2xl">
          <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold">
            \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0622\u0646\u0644\u0627\u06CC\u0646 \u0642\u0637\u0639\u0627\u062A \u0634\u0631\u06A9\u062A\u06CC \u0622\u0633\u06A9\u0648
          </span>
          <h1 class="text-2xl sm:text-4xl font-black">\u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u062A\u062E\u0635\u0635\u06CC \u0642\u0637\u0639\u0627\u062A \u06CC\u062F\u06A9\u06CC</h1>
          <p class="text-blue-100 text-sm sm:text-base">
            \u0627\u0646\u062A\u062E\u0627\u0628 \u0647\u0648\u0634\u0645\u0646\u062F \u0628\u0631 \u0627\u0633\u0627\u0633 \u0645\u062F\u0644 \u062E\u0648\u062F\u0631\u0648\u060C \u0633\u06CC\u0633\u062A\u0645 \u0641\u0646\u06CC \u0648 \u06A9\u062F \u0642\u0637\u0639\u0647 \u2014 \u0628\u0627 \u062A\u0636\u0645\u06CC\u0646 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0627\u0635\u0644\u06CC \u0648 \u0627\u0631\u0633\u0627\u0644 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0627\u0632 \u0627\u0646\u0628\u0627\u0631 \u0645\u0631\u06A9\u0632\u06CC.
          </p>
        </div>
        <div class="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <input
            id="shop-search-input"
            type="text"
            value="${r}"
            placeholder="\u062C\u0633\u062A\u062C\u0648 \u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 (\u0646\u0627\u0645 \u0642\u0637\u0639\u0647 \u06CC\u0627 \u06A9\u062F \u0641\u0646\u06CC)..."
            class="w-full sm:w-72 px-4 py-3 rounded-xl bg-white text-slate-900 text-sm focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
          />
        </div>
      </div>
    </div>

    <!-- Vehicle Selector -->
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      ${Fo.map(h=>`
        <button
          data-shop-vehicle="${h.id}"
          class="text-right px-4 py-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-0.5 ${n===h.id?"bg-isaco-blue text-white border-isaco-blue shadow-md shadow-isaco-blue/20":"bg-white text-slate-700 border-slate-200 hover:border-isaco-green hover:bg-emerald-50/40"}"
        >
          <span class="font-bold text-sm">${h.name}</span>
          <span class="text-[11px] ${n===h.id?"text-blue-100":"text-slate-400"}">${h.subtitle}</span>
        </button>
      `).join("")}
    </div>

    <!-- Filter & Sort Toolbar -->
    <div class="bg-white rounded-2xl border border-slate-200 p-4 mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div class="flex flex-wrap gap-2">
        ${Oo.map(h=>`
          <button
            data-shop-category="${h.id}"
            class="px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${s===h.id?"bg-isaco-green text-white shadow-sm":"bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-isaco-blue"}"
          >
            ${h.name}
          </button>
        `).join("")}
      </div>

      <div class="flex flex-wrap items-center gap-3 shrink-0">
        <label class="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
          <input id="shop-discount-toggle" type="checkbox" ${o?"checked":""} class="accent-isaco-green w-4 h-4 cursor-pointer" />
          <span>\u0641\u0642\u0637 \u062A\u062E\u0641\u06CC\u0641\u200C\u062F\u0627\u0631\u0647\u0627</span>
        </label>

        <select id="shop-sort-select" class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 focus:outline-none focus:border-isaco-blue cursor-pointer">
          <option value="default" ${a==="default"?"selected":""}>\u0645\u0631\u062A\u0628\u200C\u0633\u0627\u0632\u06CC: \u067E\u06CC\u0634\u200C\u0641\u0631\u0636</option>
          <option value="rating" ${a==="rating"?"selected":""}>\u0628\u06CC\u0634\u062A\u0631\u06CC\u0646 \u0627\u0645\u062A\u06CC\u0627\u0632</option>
          <option value="price-asc" ${a==="price-asc"?"selected":""}>\u0627\u0631\u0632\u0627\u0646\u200C\u062A\u0631\u06CC\u0646</option>
          <option value="price-desc" ${a==="price-desc"?"selected":""}>\u06AF\u0631\u0627\u0646\u200C\u062A\u0631\u06CC\u0646</option>
        </select>

        <span class="text-xs font-bold text-isaco-blue bg-blue-50 px-3 py-2 rounded-xl border border-blue-100">
          ${Qe(d.length)} \u0645\u062D\u0635\u0648\u0644
        </span>
      </div>
    </div>

    <!-- Products Grid -->
    ${d.length===0?`
      <div class="py-16 text-center bg-white rounded-3xl border border-dashed border-slate-300">
        <p class="text-slate-700 font-bold text-lg mb-2">\u0642\u0637\u0639\u0647\u200C\u0627\u06CC \u0628\u0627 \u0627\u06CC\u0646 \u0645\u0634\u062E\u0635\u0627\u062A \u06CC\u0627\u0641\u062A \u0646\u0634\u062F!</p>
        <p class="text-slate-400 text-sm mb-5">\u0641\u06CC\u0644\u062A\u0631 \u062E\u0648\u062F\u0631\u0648\u060C \u062F\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC \u06CC\u0627 \u0639\u0628\u0627\u0631\u062A \u062C\u0633\u062A\u062C\u0648 \u0631\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u062F\u0647\u06CC\u062F.</p>
        <button id="shop-reset-btn" class="px-6 py-2.5 rounded-xl bg-isaco-blue text-white text-sm font-bold hover:bg-isaco-green transition cursor-pointer">
          \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0641\u06CC\u0644\u062A\u0631\u0647\u0627
        </button>
      </div>
    `:`
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        ${d.map(h=>Er(h,l,c)).join("")}
      </div>
    `}
  `,i.querySelector("#shop-search-input")?.addEventListener("input",h=>{t.onSearch(h.target.value)}),i.querySelectorAll("[data-shop-vehicle]").forEach(h=>{h.addEventListener("click",()=>t.onVehicleChange(h.dataset.shopVehicle))}),i.querySelectorAll("[data-shop-category]").forEach(h=>{h.addEventListener("click",()=>t.onCategoryChange(h.dataset.shopCategory))}),i.querySelector("#shop-discount-toggle")?.addEventListener("change",h=>{t.onDiscountToggle(h.target.checked)}),i.querySelector("#shop-sort-select")?.addEventListener("change",h=>{t.onSortChange(h.target.value)}),i.querySelector("#shop-reset-btn")?.addEventListener("click",()=>{t.onReset()}),t.bindCardActions(i)}function Ah(i,e){i&&(i.innerHTML=`
    <!-- About Hero -->
    <div class="bg-tech-grid border-b border-slate-200 py-14 lg:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-isaco-blue/20 text-isaco-blue text-xs font-extrabold shadow-xs">
            \u062F\u0631\u0628\u0627\u0631\u0647 \u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648
          </span>
          <h1 class="text-3xl sm:text-5xl font-black text-slate-900 leading-tight">
            \u067E\u06CC\u0634\u0631\u0648 \u062F\u0631 \u062A\u0627\u0645\u06CC\u0646 \u0648 \u062A\u0648\u0632\u06CC\u0639
            <span class="text-transparent bg-clip-text bg-gradient-to-l from-isaco-blue to-isaco-green">\u0642\u0637\u0639\u0627\u062A \u0627\u0635\u0644\u06CC \u0627\u06CC\u0631\u0627\u0646\u200C\u062E\u0648\u062F\u0631\u0648</span>
          </h1>
          <p class="text-slate-600 text-base sm:text-lg leading-relaxed">
            \u0622\u0633\u06A9\u0648 \u0627\u0633\u062A\u0648\u0631 \u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0631\u0633\u0645\u06CC \u0645\u062D\u0635\u0648\u0644\u0627\u062A \u06AF\u0631\u0648\u0647 \u0635\u0646\u0639\u062A\u06CC \u0622\u0633\u06A9\u0648\u060C \u0628\u0627 \u0647\u062F\u0641 \u062D\u0630\u0641 \u0648\u0627\u0633\u0637\u0647\u200C\u0647\u0627\u060C \u062A\u0636\u0645\u06CC\u0646 \u0627\u0635\u0627\u0644\u062A \u0641\u0646\u06CC \u0642\u0637\u0639\u0627\u062A \u0648 \u0627\u0631\u0627\u0626\u0647 \u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0634\u0641\u0627\u0641 \u0645\u0647\u0646\u062F\u0633\u06CC \u0628\u0647 \u0631\u0627\u0646\u0646\u062F\u06AF\u0627\u0646 \u0648 \u062A\u0639\u0645\u06CC\u0631\u06A9\u0627\u0631\u0627\u0646 \u062D\u0631\u0641\u0647\u200C\u0627\u06CC \u0633\u0631\u0627\u0633\u0631 \u06A9\u0634\u0648\u0631 \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0634\u062F\u0647 \u0627\u0633\u062A.
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <button data-go-page="shop" class="px-6 py-3 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-sm transition cursor-pointer shadow-md">
              \u0645\u0634\u0627\u0647\u062F\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0642\u0637\u0639\u0627\u062A
            </button>
            <button data-go-page="panel" class="px-6 py-3 rounded-xl bg-white border-2 border-isaco-blue text-isaco-blue hover:bg-blue-50 font-bold text-sm transition cursor-pointer">
              \u0648\u0631\u0648\u062F \u0628\u0647 \u067E\u0646\u0644 \u0645\u0634\u062A\u0631\u06CC\u0627\u0646
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 grid grid-cols-2 gap-4">
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-blue">\u06F1\u06F5,\u06F4\u06F0\u06F0+</div>
            <div class="text-xs font-bold text-slate-500 mt-1">\u06A9\u062F \u0641\u0646\u06CC \u0642\u0637\u0639\u0647 \u0634\u0631\u06A9\u062A\u06CC</div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-green">\u06F7\u06F0\u06F0+</div>
            <div class="text-xs font-bold text-slate-500 mt-1">\u0646\u0645\u0627\u06CC\u0646\u062F\u06AF\u06CC \u0648 \u0634\u0628\u06A9\u0647 \u062A\u0648\u0632\u06CC\u0639</div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-blue">\u06F9\u06F8.\u06F6\u066A</div>
            <div class="text-xs font-bold text-slate-500 mt-1">\u0631\u0636\u0627\u06CC\u062A \u0645\u0634\u062A\u0631\u06CC\u0627\u0646 \u062A\u0627\u06CC\u06CC\u062F\u0634\u062F\u0647</div>
          </div>
          <div class="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div class="text-3xl font-black text-isaco-green">\u06F1\u06F8 \u0645\u0627\u0647</div>
            <div class="text-xs font-bold text-slate-500 mt-1">\u0633\u0642\u0641 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0642\u0637\u0639\u0627\u062A \u0627\u0635\u0644\u06CC</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quality & Engineering Standards -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      <div class="text-center max-w-2xl mx-auto space-y-2">
        <span class="text-xs font-extrabold text-isaco-green">\u0686\u0631\u0627 \u0622\u0633\u06A9\u0648 \u0627\u0633\u062A\u0648\u0631\u061F</span>
        <h2 class="text-2xl sm:text-3xl font-black text-slate-900">\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F\u0647\u0627\u06CC \u06A9\u0646\u062A\u0631\u0644 \u06A9\u06CC\u0641\u06CC\u062A \u0648 \u062A\u0636\u0645\u06CC\u0646 \u0627\u0635\u0627\u0644\u062A</h2>
        <p class="text-sm text-slate-500">\u062A\u0645\u0627\u0645 \u0642\u0637\u0639\u0627\u062A \u067E\u06CC\u0634 \u0627\u0632 \u0648\u0631\u0648\u062F \u0628\u0647 \u0627\u0646\u0628\u0627\u0631 \u0645\u0631\u06A9\u0632\u06CC \u062A\u062D\u062A \u0622\u0632\u0645\u0648\u0646\u200C\u0647\u0627\u06CC \u0627\u0628\u0639\u0627\u062F\u06CC\u060C \u0645\u062A\u0627\u0644\u0648\u0631\u0698\u06CC \u0648 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0627\u0645\u0646\u06CC\u062A\u06CC \u0642\u0631\u0627\u0631 \u0645\u06CC\u200C\u06AF\u06CC\u0631\u0646\u062F.</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-blue-50 text-isaco-blue flex items-center justify-center font-black text-xl">\u06F0\u06F1</div>
          <h3 class="font-extrabold text-slate-900">\u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u0627\u0635\u0627\u0644\u062A</h3>
          <p class="text-xs text-slate-500 leading-relaxed">\u062A\u0645\u0627\u0645\u06CC \u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC\u200C\u0647\u0627 \u062F\u0627\u0631\u0627\u06CC \u0628\u0631\u0686\u0633\u0628 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0627\u0645\u0646\u06CC\u062A\u06CC \u0648 \u06A9\u062F \u0641\u0646\u06CC \u0642\u0627\u0628\u0644 \u0627\u0633\u062A\u0639\u0644\u0627\u0645 \u062F\u0631 \u0633\u0627\u0645\u0627\u0646\u0647 \u0631\u0633\u0645\u06CC \u0647\u0633\u062A\u0646\u062F.</p>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 text-isaco-green flex items-center justify-center font-black text-xl">\u06F0\u06F2</div>
          <h3 class="font-extrabold text-slate-900">\u062A\u0633\u062A \u0622\u0632\u0645\u0627\u06CC\u0634\u06AF\u0627\u0647\u06CC \u0648 CNC</h3>
          <p class="text-xs text-slate-500 leading-relaxed">\u062A\u0645\u0627\u0645 \u0631\u0627\u062F\u06CC\u0627\u062A\u0648\u0631\u0647\u0627 \u0648 \u0645\u0628\u062F\u0644\u200C\u0647\u0627\u06CC \u062D\u0631\u0627\u0631\u062A\u06CC \u0645\u0637\u0627\u0628\u0642 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F OEM \u0648 \u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647 ISO \u062F\u0631 \u062E\u0637 \u062A\u0648\u0644\u06CC\u062F \u0622\u0633\u06A9\u0648 \u062A\u0633\u062A \u0646\u0634\u062A\u06CC \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.</p>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-blue-50 text-isaco-blue flex items-center justify-center font-black text-xl">\u06F0\u06F3</div>
          <h3 class="font-extrabold text-slate-900">\u0627\u0631\u0633\u0627\u0644 \u0627\u06A9\u0633\u067E\u0631\u0633 \u0627\u0632 \u0627\u0646\u0628\u0627\u0631 \u0645\u0631\u06A9\u0632\u06CC</h3>
          <p class="text-xs text-slate-500 leading-relaxed">\u067E\u0631\u062F\u0627\u0632\u0634 \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627 \u062F\u0631 \u06A9\u0645\u062A\u0631 \u0627\u0632 \u06F2 \u0633\u0627\u0639\u062A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F\u0647 \u0648 \u0628\u0647 \u0633\u0631\u0627\u0633\u0631 \u06A9\u0634\u0648\u0631 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u06AF\u0631\u062F\u062F.</p>
        </div>
        <div class="bg-white p-6 rounded-2xl border border-slate-200 hover:border-isaco-green transition space-y-3">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 text-isaco-green flex items-center justify-center font-black text-xl">\u06F0\u06F4</div>
          <h3 class="font-extrabold text-slate-900">\u0645\u0634\u0627\u0648\u0631\u0647 \u0641\u0646\u06CC \u0631\u0627\u06CC\u06AF\u0627\u0646</h3>
          <p class="text-xs text-slate-500 leading-relaxed">\u062A\u06CC\u0645 \u06A9\u0627\u0631\u0634\u0646\u0627\u0633\u0627\u0646 \u0645\u06A9\u0627\u0646\u06CC\u06A9 \u0645\u0627 \u067E\u06CC\u0634 \u0627\u0632 \u062E\u0631\u06CC\u062F\u060C \u0633\u0627\u0632\u06AF\u0627\u0631\u06CC \u062F\u0642\u06CC\u0642 \u0642\u0637\u0639\u0647 \u0628\u0627 \u0634\u0645\u0627\u0631\u0647 \u0634\u0627\u0633\u06CC \u062E\u0648\u062F\u0631\u0648\u06CC \u0634\u0645\u0627 \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u0645\u06CC\u200C\u06A9\u0646\u0646\u062F.</p>
        </div>
      </div>

      <!-- Contact & Warehouse Info -->
      <div class="rounded-3xl bg-slate-900 text-white p-8 sm:p-10 grid md:grid-cols-3 gap-8 items-center">
        <div class="md:col-span-2 space-y-3">
          <h3 class="text-xl sm:text-2xl font-black text-emerald-400">\u062F\u0641\u062A\u0631 \u0645\u0631\u06A9\u0632\u06CC \u0648 \u062E\u062F\u0645\u0627\u062A \u0645\u0634\u062A\u0631\u06CC\u0627\u0646 \u0622\u0633\u06A9\u0648</h3>
          <p class="text-sm text-slate-300 leading-relaxed">
            \u0622\u062F\u0631\u0633: \u062A\u0647\u0631\u0627\u0646\u060C \u067E\u0648\u0646\u06A9\u060C \u0628\u0632\u0631\u06AF\u0631\u0627\u0647 \u0627\u0634\u0631\u0641\u06CC \u0627\u0635\u0641\u0647\u0627\u0646\u06CC\u060C \u0646\u0628\u0634 \u063A\u0631\u0648\u06CC \u0634\u0631\u0642\u06CC\u060C \u0628\u0631\u062C \u0631\u0648\u0646\u06CC\u06A9\u0627 \u067E\u0627\u0644\u0627\u0633\u060C \u0628\u0644\u0648\u06A9 C\u060C \u0637\u0628\u0642\u0647 \u0627\u0648\u0644
          </p>
          <div class="flex flex-wrap gap-6 pt-2 text-sm">
            <div><span class="text-slate-400">\u062A\u0644\u0641\u0646 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC:</span> <span dir="ltr" class="font-bold text-white">\u06F0\u06F2\u06F1 - \u06F4\u06F8\u06F0\u06F0\u06F3</span></div>
            <div><span class="text-slate-400">\u0627\u06CC\u0645\u06CC\u0644 \u0633\u0627\u0632\u0645\u0627\u0646\u06CC:</span> <span dir="ltr" class="font-mono text-emerald-300">info@Armco-VEC.com</span></div>
          </div>
        </div>
        <div class="flex md:justify-end">
          <button data-go-page="shop" class="px-7 py-3.5 rounded-xl bg-isaco-green hover:bg-emerald-500 text-white font-bold text-sm transition cursor-pointer shadow-lg">
            \u062E\u0631\u06CC\u062F \u0622\u0646\u0644\u0627\u06CC\u0646 \u0642\u0637\u0639\u0627\u062A
          </button>
        </div>
      </div>
    </div>
  `,i.querySelectorAll("[data-go-page]").forEach(t=>{t.addEventListener("click",()=>e.onNavigate(t.dataset.goPage))}))}function Ch(i,e,t){if(!i)return;let{user:n,activeTab:s,garage:r,orders:a=Bo,wishlistIds:o,cartMap:l={}}=e;if(!n){i.innerHTML=`
      <div class="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 text-center shadow-sm space-y-4">
        <div class="w-16 h-16 mx-auto rounded-2xl bg-blue-50 text-isaco-blue flex items-center justify-center">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
          </svg>
        </div>
        <h2 class="text-2xl font-black text-slate-900">\u0648\u0631\u0648\u062F \u0628\u0647 \u067E\u0646\u0644 \u0645\u0634\u062A\u0631\u06CC\u0627\u0646</h2>
        <p class="text-sm text-slate-500 leading-relaxed">
          \u0628\u0631\u0627\u06CC \u0645\u0634\u0627\u0647\u062F\u0647 \u067E\u0631\u0648\u0641\u0627\u06CC\u0644 \u06A9\u0627\u0631\u0628\u0631\u06CC\u060C \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627\u060C \u0645\u062F\u06CC\u0631\u06CC\u062A \u06AF\u0627\u0631\u0627\u0698 \u062E\u0648\u062F\u0631\u0648 \u0648 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0642\u0637\u0639\u0627\u062A \u0627\u0628\u062A\u062F\u0627 \u0648\u0627\u0631\u062F \u062D\u0633\u0627\u0628 \u062E\u0648\u062F \u0634\u0648\u06CC\u062F \u06CC\u0627 \u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u06A9\u0646\u06CC\u062F.
        </p>
        <button id="panel-open-auth-btn" class="px-7 py-3 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-sm transition cursor-pointer shadow-md">
          \u0648\u0631\u0648\u062F \u06CC\u0627 \u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u062F\u0631 \u0622\u0633\u06A9\u0648 \u0627\u0633\u062A\u0648\u0631
        </button>
      </div>
    `,i.querySelector("#panel-open-auth-btn")?.addEventListener("click",()=>t.onOpenAuth());return}let c=n.fullName||kn.fullName,d=n.phone||kn.phone,h=nn.filter(u=>o.includes(u.id));i.innerHTML=`
    <!-- Customer Header Card -->
    <div class="rounded-3xl bg-gradient-to-l from-isaco-blue-dark via-isaco-blue to-isaco-green-dark text-white p-6 sm:p-8 mb-8 shadow-xl">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-2xl font-black text-emerald-300 shrink-0">
            ${c.charAt(0)}
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h1 class="text-xl sm:text-2xl font-black">${c}</h1>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-300/30">
                ${kn.tier}
              </span>
            </div>
            <div class="text-xs sm:text-sm text-blue-100 mt-1 flex flex-wrap gap-3">
              <span>\u06A9\u062F \u0639\u0636\u0648\u06CC\u062A: <strong dir="ltr" class="font-mono text-white">${kn.memberId}</strong></span>
              <span>\u2022</span>
              <span>${kn.city}</span>
              <span>\u2022</span>
              <span dir="ltr">${d}</span>
            </div>
            <button id="panel-logout-btn" class="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-rose-500/80 text-xs font-bold text-white transition cursor-pointer">
              \u062E\u0631\u0648\u062C \u0627\u0632 \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC
            </button>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-3 text-center">
          <div class="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div class="text-xl font-black text-emerald-300">${Qe(kn.points)}</div>
            <div class="text-[11px] text-blue-100">\u0627\u0645\u062A\u06CC\u0627\u0632 \u0628\u0627\u0634\u06AF\u0627\u0647</div>
          </div>
          <div class="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div class="text-xl font-black text-white tabular-nums">${Qe(a.length)}</div>
            <div class="text-[11px] text-blue-100">\u0633\u0641\u0627\u0631\u0634 \u0641\u0639\u0627\u0644/\u0642\u0628\u0644\u06CC</div>
          </div>
          <div class="px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-xs">
            <div class="text-xl font-black text-white">${Qe(r.length)}</div>
            <div class="text-[11px] text-blue-100">\u062E\u0648\u062F\u0631\u0648 \u062F\u0631 \u06AF\u0627\u0631\u0627\u0698</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Panel Navigation Tabs -->
    <div class="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-4">
      <button data-panel-tab="orders" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${s==="orders"?"bg-isaco-blue text-white shadow-sm":"bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue"}">\u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627\u06CC \u0645\u0646 (${Qe(a.length)})</button>

      <button data-panel-tab="garage" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${s==="garage"?"bg-isaco-blue text-white shadow-sm":"bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue"}">\u06AF\u0627\u0631\u0627\u0698 \u0645\u0646 (${Qe(r.length)})</button>

      <button data-panel-tab="warranties" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${s==="warranties"?"bg-isaco-blue text-white shadow-sm":"bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue"}">\u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0648 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645\u200C\u0647\u0627 (${Qe(dc.length)})</button>

      <button data-panel-tab="wishlist" class="px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${s==="wishlist"?"bg-isaco-blue text-white shadow-sm":"bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue"}">\u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627 (${Qe(h.length)})</button>
    </div>

    <!-- Tab Body -->
    <div id="panel-tab-body">
      ${s==="orders"?`
        <div class="space-y-4">
          ${a.map(u=>`
            <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-isaco-blue/40 transition">
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-2">
                  <span dir="ltr" class="font-mono text-sm font-black text-isaco-blue">${u.id}</span>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${u.statusColor==="emerald"?"bg-emerald-50 text-isaco-green border border-emerald-200":"bg-blue-50 text-isaco-blue border border-blue-200"}">${u.status}</span>
                  <span class="text-xs text-slate-400">\u062A\u0627\u0631\u06CC\u062E: ${u.date}</span>
                </div>
                <div class="font-bold text-slate-800 text-sm sm:text-base">${u.items}</div>
                <div class="text-xs text-slate-500">\u06A9\u062F \u0631\u0647\u06AF\u06CC\u0631\u06CC \u067E\u0633\u062A\u06CC: <span dir="ltr" class="font-mono font-bold text-slate-700">${u.trackingCode}</span></div>
              </div>
              <div class="flex items-center justify-between md:flex-col md:items-end gap-2 shrink-0">
                <div class="text-lg font-black text-isaco-blue">${Qe(u.total)} \u062A\u0648\u0645\u0627\u0646</div>
                <button data-copy-track="${u.trackingCode}" class="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-isaco-blue hover:text-white text-xs font-bold text-slate-700 transition cursor-pointer">
                  \u06A9\u067E\u06CC \u06A9\u062F \u0631\u0647\u06AF\u06CC\u0631\u06CC
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      `:s==="garage"?`
        <div class="grid md:grid-cols-2 gap-5 mb-6">
          ${r.map(u=>`
            <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <span class="text-xs font-bold text-isaco-green">\u062E\u0648\u062F\u0631\u0648\u06CC \u062B\u0628\u062A\u200C\u0634\u062F\u0647</span>
                  <h3 class="text-lg font-black text-slate-900 mt-0.5">${u.model}</h3>
                  <div class="text-xs text-slate-500 mt-1">\u0645\u062F\u0644 ${u.year} \u2022 \u0645\u0648\u062A\u0648\u0631 <span dir="ltr" class="font-mono font-bold">${u.engine}</span></div>
                </div>
                <div class="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-black text-slate-700">
                  \u067E\u0644\u0627\u06A9: ${u.plate}
                </div>
              </div>
              <div class="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button data-garage-shop="${u.model}" class="flex-1 py-2 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white text-xs font-bold transition cursor-pointer">
                  \u0645\u0634\u0627\u0647\u062F\u0647 \u0642\u0637\u0639\u0627\u062A \u0633\u0627\u0632\u06AF\u0627\u0631 \u062F\u0631 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647
                </button>
              </div>
            </div>
          `).join("")}
        </div>

        <form id="add-garage-form" class="bg-white rounded-2xl border border-slate-200 p-5">
          <h3 class="font-extrabold text-slate-900 text-base mb-4">\u0627\u0641\u0632\u0648\u062F\u0646 \u062E\u0648\u062F\u0631\u0648\u06CC \u062C\u062F\u06CC\u062F \u0628\u0647 \u06AF\u0627\u0631\u0627\u0698 \u0645\u0646</h3>
          <div class="grid sm:grid-cols-4 gap-3">
            <select id="garage-model" class="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm">
              <option value="\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F5">\u067E\u0698\u0648 \u06F2\u06F0\u06F6 \u062A\u06CC\u067E \u06F5</option>
              <option value="\u067E\u0698\u0648 \u06F2\u06F0\u06F7i \u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9">\u067E\u0698\u0648 \u06F2\u06F0\u06F7i \u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9</option>
              <option value="\u0633\u0645\u0646\u062F \u0633\u0648\u0631\u0646 EF7">\u0633\u0645\u0646\u062F \u0633\u0648\u0631\u0646 EF7</option>
              <option value="\u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698">\u062F\u0646\u0627 \u067E\u0644\u0627\u0633 \u062A\u0648\u0631\u0628\u0648\u0634\u0627\u0631\u0698</option>
              <option value="\u062A\u0627\u0631\u0627 \u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 V2">\u062A\u0627\u0631\u0627 \u0627\u062A\u0648\u0645\u0627\u062A\u06CC\u06A9 V2</option>
              <option value="\u067E\u0698\u0648 \u067E\u0627\u0631\u0633 XU7P">\u067E\u0698\u0648 \u067E\u0627\u0631\u0633 XU7P</option>
            </select>
            <input id="garage-year" type="text" placeholder="\u0633\u0627\u0644 \u0633\u0627\u062E\u062A (\u0645\u062B\u0644\u0627\u064B \u06F1\u06F4\u06F0\u06F3)" class="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" required />
            <input id="garage-plate" type="text" placeholder="\u0634\u0645\u0627\u0631\u0647 \u067E\u0644\u0627\u06A9 (\u0645\u062B\u0644\u0627\u064B \u06F1\u06F2 \u062C \u06F3\u06F4\u06F5 - \u06F1\u06F1)" class="px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm" required />
            <button type="submit" class="px-4 py-2.5 rounded-xl bg-isaco-green hover:bg-isaco-green-dark text-white font-bold text-sm transition cursor-pointer">
              \u062B\u0628\u062A \u062E\u0648\u062F\u0631\u0648 \u062F\u0631 \u06AF\u0627\u0631\u0627\u0698
            </button>
          </div>
        </form>
      `:s==="warranties"?`
        <div class="grid md:grid-cols-3 gap-4">
          ${dc.map(u=>`
            <div class="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <div class="flex items-center justify-between">
                <span dir="ltr" class="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-50 text-isaco-blue">${u.code}</span>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-isaco-green border border-emerald-200">\u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u0641\u0639\u0627\u0644</span>
              </div>
              <h3 class="font-bold text-slate-900 text-sm">${u.part}</h3>
              <div class="text-xs text-slate-500 pt-2 border-t border-slate-100">
                \u0627\u0639\u062A\u0628\u0627\u0631 \u0636\u0645\u0627\u0646\u062A\u200C\u0646\u0627\u0645\u0647 \u062A\u0627: <strong class="text-slate-800">${u.expire}</strong>
              </div>
            </div>
          `).join("")}
        </div>
      `:`
        ${h.length===0?`<div class="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                <p class="font-bold text-slate-700 mb-2">\u0644\u06CC\u0633\u062A \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627\u06CC \u0634\u0645\u0627 \u062E\u0627\u0644\u06CC \u0627\u0633\u062A</p>
                <p class="text-xs text-slate-400 mb-4">\u0631\u0648\u06CC \u0622\u06CC\u06A9\u0648\u0646 \u0642\u0644\u0628 \u0631\u0648\u06CC \u06A9\u0627\u0631\u062A \u0647\u0631 \u0645\u062D\u0635\u0648\u0644 \u06A9\u0644\u06CC\u06A9 \u06A9\u0646\u06CC\u062F \u062A\u0627 \u0627\u06CC\u0646\u062C\u0627 \u0630\u062E\u06CC\u0631\u0647 \u0634\u0648\u062F.</p>
                <button data-go-shop class="px-5 py-2.5 rounded-xl bg-isaco-blue text-white text-xs font-bold cursor-pointer">\u0631\u0641\u062A\u0646 \u0628\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647</button>
              </div>`:`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                ${h.map(u=>Er(u,o,l)).join("")}
              </div>`}
      `}
    </div>
  `,i.querySelectorAll("[data-panel-tab]").forEach(u=>{u.addEventListener("click",()=>t.onTabChange(u.dataset.panelTab))}),i.querySelectorAll("[data-copy-track]").forEach(u=>{u.addEventListener("click",()=>t.onCopyTracking(u.dataset.copyTrack))}),i.querySelectorAll("[data-garage-shop]").forEach(u=>{u.addEventListener("click",()=>t.onGarageShop(u.dataset.garageShop))}),i.querySelector("#add-garage-form")?.addEventListener("submit",u=>{u.preventDefault();let p=i.querySelector("#garage-model")?.value||"\u067E\u0698\u0648 \u06F2\u06F0\u06F7",x=i.querySelector("#garage-year")?.value.trim()||"\u06F1\u06F4\u06F0\u06F3",y=i.querySelector("#garage-plate")?.value.trim()||"\u06F1\u06F1 \u0627\u0644\u0641 \u06F1\u06F1\u06F0 - \u06F1\u06F1";t.onAddCar({model:p,year:x,plate:y})}),i.querySelector("[data-go-shop]")?.addEventListener("click",()=>t.onGoShop()),i.querySelector("#panel-logout-btn")?.addEventListener("click",()=>t.onLogout()),t.bindCardActions(i)}function Eh(i){let e=Math.round(i);return Array.from({length:5},(t,n)=>`<span class="${n<e?"text-amber-400":"text-slate-300"}">\u2605</span>`).join("")}function Rh(i,e,t,n){if(!i||!e)return;let{wishlistIds:s,cartMap:r={},reviews:a,selectedRating:o,qty:l}=t,c=s.includes(e.id),d=e.oldPrice?Math.round((e.oldPrice-e.price)/e.oldPrice*100):0,h=(e.reviewsCount||0)+a.length,u=a.length>0?(((e.rating||4.8)*(e.reviewsCount||10)+a.reduce((f,g)=>f+g.rating,0))/((e.reviewsCount||10)+a.length)).toFixed(1):(e.rating||4.8).toFixed(1),p=nn.filter(f=>f.id!==e.id&&(f.category===e.category||f.vehicle===e.vehicle)),x=nn.filter(f=>f.id!==e.id&&!p.some(g=>g.id===f.id)),y=[...p,...x].slice(0,4);i.innerHTML=`
    <!-- Breadcrumb -->
    <nav class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-6">
      <button data-sp-nav="home" class="hover:text-isaco-blue font-semibold cursor-pointer">\u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC</button>
      <span>/</span>
      <button data-sp-nav="shop" class="hover:text-isaco-blue font-semibold cursor-pointer">\u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0642\u0637\u0639\u0627\u062A</button>
      <span>/</span>
      <span class="text-slate-800 font-bold truncate">${e.name}</span>
    </nav>

    <!-- Main Product Overview Card -->
    <div class="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-sm mb-8">
      <div class="grid lg:grid-cols-12 gap-8 items-start">
        <!-- Left/Top: Visual Stage -->
        <div class="lg:col-span-5">
          <div class="relative rounded-3xl bg-white border border-slate-200/80 p-6 flex items-center justify-center h-[320px] sm:h-[360px] overflow-hidden">
            <img
              src="${e.image}"
              alt="${e.name}"
              class="w-full h-full object-contain"
            />
            <span class="absolute top-4 right-4 px-3 py-1 rounded-xl text-xs font-bold bg-blue-50 text-isaco-blue border border-blue-100">
              ${e.badge}
            </span>
            ${d>0?`<span class="absolute top-4 left-4 px-3 py-1 rounded-xl text-xs font-black bg-rose-50 text-rose-600 border border-rose-200">${Qe(d)}\u066A \u062A\u062E\u0641\u06CC\u0641</span>`:""}
            <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
              <span dir="ltr" class="font-mono font-bold text-slate-600 bg-white/95 px-3 py-1 rounded-lg border border-slate-200 shadow-xs">
                ${e.code}
              </span>
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-isaco-green border border-emerald-200 font-bold">
                <span class="w-2 h-2 rounded-full bg-isaco-green"></span>
                \u0645\u0648\u062C\u0648\u062F (${Qe(e.stockCount||10)} \u0639\u062F\u062F)
              </span>
            </div>
          </div>
        </div>

        <!-- Right/Bottom: Product Info & Purchase Box -->
        <div class="lg:col-span-7 space-y-5">
          <div>
            <div class="flex flex-wrap items-center gap-3 text-xs mb-2">
              <span class="text-isaco-green font-extrabold">${e.vehicleLabel}</span>
              <span class="text-slate-300">|</span>
              <span class="inline-flex items-center gap-1 font-bold text-slate-700">
                <span class="text-amber-400 text-sm">\u2605</span>
                <span>${Qe(u)}</span>
                <span class="text-slate-400 font-normal">(${Qe(h)} \u062F\u06CC\u062F\u06AF\u0627\u0647 \u0648 \u0627\u0645\u062A\u06CC\u0627\u0632)</span>
              </span>
              <span class="text-slate-300">|</span>
              <span class="text-slate-500">\u062A\u0627\u0645\u06CC\u0646\u200C\u06A9\u0646\u0646\u062F\u0647: <strong class="text-slate-700">${e.manufacturer||"\u0622\u0633\u06A9\u0648"}</strong></span>
            </div>

            <h1 class="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
              ${e.name}
            </h1>
          </div>

          <p class="text-slate-600 text-sm sm:text-base leading-relaxed">
            ${e.specs}
          </p>

          <!-- Compatibility Tags -->
          ${e.compatibilityList?`<div>
                  <div class="text-xs font-bold text-slate-500 mb-2">\u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0633\u0627\u0632\u06AF\u0627\u0631:</div>
                  <div class="flex flex-wrap gap-2">
                    ${e.compatibilityList.map(f=>`<span class="px-3 py-1.5 rounded-xl bg-blue-50/80 border border-blue-100 text-isaco-blue text-xs font-bold">${f}</span>`).join("")}
                  </div>
                </div>`:""}

          <!-- Warranty Banner -->
          <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-center gap-3 text-xs sm:text-sm text-isaco-green-dark font-bold">
            <svg class="w-5 h-5 text-isaco-green shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
            <span>${e.warranty} \u2014 \u062A\u0636\u0645\u06CC\u0646 \u06F1\u06F0\u06F0\u066A \u0627\u0635\u0627\u0644\u062A \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645</span>
          </div>

          <!-- Price & Add to Cart Box -->
          <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              ${e.oldPrice?`<div class="text-xs text-slate-400 line-through mb-0.5">${Qe(e.oldPrice)} \u062A\u0648\u0645\u0627\u0646</div>`:'<div class="text-xs text-isaco-green font-bold mb-0.5">\u0642\u06CC\u0645\u062A \u0645\u0635\u0648\u0628 \u0634\u0631\u06A9\u062A\u06CC</div>'}
              <div class="text-2xl font-black text-isaco-blue">
                ${Qe(e.price*l)} <span class="text-xs font-normal text-slate-500">\u062A\u0648\u0645\u0627\u0646</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-3">
              <!-- Quantity -->
              <div class="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button id="sp-qty-dec" class="w-9 h-10 font-bold text-slate-600 hover:bg-slate-100 cursor-pointer">-</button>
                <span class="px-3 text-sm font-black text-slate-900">${Qe(l)}</span>
                <button id="sp-qty-inc" class="w-9 h-10 font-bold text-slate-600 hover:bg-slate-100 cursor-pointer">+</button>
              </div>

              <button
                id="sp-add-cart"
                class="px-6 py-3 rounded-xl bg-isaco-green hover:bg-isaco-green-dark text-white font-bold text-sm transition cursor-pointer shadow-md flex items-center gap-2"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                <span>\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F</span>
              </button>

              <button
                id="sp-wishlist-btn"
                title="\u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627"
                class="w-11 h-11 rounded-xl border flex items-center justify-center transition cursor-pointer ${c?"bg-rose-50 border-rose-200 text-rose-500":"bg-white border-slate-200 text-slate-400 hover:text-rose-500"}"
              >
                <svg class="w-5 h-5" fill="${c?"currentColor":"none"}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Description & Technical Specs -->
    <div class="grid lg:grid-cols-12 gap-8 mb-10 items-start">
      <div class="lg:col-span-5 space-y-5">
        <div class="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-4">
          <h2 class="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">\u062A\u0648\u0636\u06CC\u062D\u0627\u062A \u0648 \u0645\u0634\u062E\u0635\u0627\u062A \u0641\u0646\u06CC \u0642\u0637\u0639\u0647</h2>
          <p class="text-sm text-slate-600 leading-relaxed">
            ${e.specs} \u0627\u06CC\u0646 \u0642\u0637\u0639\u0647 \u0645\u0637\u0627\u0628\u0642 \u0646\u0642\u0634\u0647\u200C\u0647\u0627\u06CC \u0645\u0647\u0646\u062F\u0633\u06CC \u0627\u06CC\u0631\u0627\u0646\u200C\u062E\u0648\u062F\u0631\u0648 \u062A\u0648\u0644\u06CC\u062F \u0648 \u067E\u06CC\u0634 \u0627\u0632 \u0639\u0631\u0636\u0647 \u062F\u0631 \u0627\u0646\u0628\u0627\u0631 \u0645\u0631\u06A9\u0632\u06CC \u0622\u0633\u06A9\u0648 \u0627\u0632 \u0646\u0638\u0631 \u0627\u0628\u0639\u0627\u062F\u060C \u0645\u062A\u0627\u0644\u0648\u0631\u0698\u06CC \u0648 \u062F\u0648\u0627\u0645 \u062D\u0631\u0627\u0631\u062A\u06CC \u06A9\u0646\u062A\u0631\u0644 \u06A9\u06CC\u0641\u06CC\u062A \u0634\u062F\u0647 \u0627\u0633\u062A.
          </p>
          <div class="divide-y divide-slate-100 text-sm">
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">\u06A9\u062F \u0641\u0646\u06CC \u0622\u0633\u06A9\u0648</span>
              <span dir="ltr" class="font-mono font-bold text-isaco-blue tabular-nums">${e.code}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">\u0633\u0627\u0632\u0646\u062F\u0647 / \u062A\u0627\u0645\u06CC\u0646\u200C\u06A9\u0646\u0646\u062F\u0647</span>
              <span class="font-bold text-slate-800">${e.manufacturer||"\u0622\u0633\u06A9\u0648"}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">\u062C\u0646\u0633 \u0648 \u0645\u062A\u0631\u06CC\u0627\u0644</span>
              <span class="font-bold text-slate-800">${e.material||"\u0622\u0644\u06CC\u0627\u0698 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F"}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">\u0648\u0632\u0646 \u062E\u0627\u0644\u0635</span>
              <span class="font-bold text-slate-800">${e.weight||"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u06A9\u0627\u0631\u062E\u0627\u0646\u0647"}</span>
            </div>
            <div class="py-2.5 flex justify-between">
              <span class="text-slate-400">\u0636\u0645\u0627\u0646\u062A\u200C\u0646\u0627\u0645\u0647</span>
              <span class="font-bold text-isaco-green">${e.warranty}</span>
            </div>
          </div>
        </div>

        <!-- Engineering & Installation Tips Box (eliminates desktop whitespace) -->
        <div class="rounded-3xl bg-gradient-to-br from-slate-900 to-isaco-blue-dark text-white p-6 space-y-3 shadow-md">
          <div class="flex items-center gap-2 text-emerald-300 text-xs font-bold">
            <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>\u0646\u06A9\u062A\u0647 \u0641\u0646\u06CC \u0648 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0646\u0635\u0628</span>
          </div>
          <h3 class="font-extrabold text-base">\u062A\u0636\u0645\u06CC\u0646 \u0627\u0635\u0627\u0644\u062A \u0648 \u0645\u0634\u0627\u0648\u0631\u0647 \u0646\u0635\u0628 \u0631\u0627\u06CC\u06AF\u0627\u0646</h3>
          <p class="text-xs text-blue-100 leading-relaxed">
            \u067E\u06CC\u0634 \u0627\u0632 \u0628\u0627\u0632 \u06A9\u0631\u062F\u0646 \u067E\u0644\u0645\u067E \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645\u060C \u06A9\u062F \u0641\u0646\u06CC <span dir="ltr" class="font-mono font-bold text-emerald-300">${e.code}</span> \u0631\u0627 \u0628\u0627 \u062F\u0641\u062A\u0631\u0686\u0647 \u06CC\u0627 \u0634\u0645\u0627\u0631\u0647 \u0634\u0627\u0633\u06CC \u062E\u0648\u062F\u0631\u0648 \u062A\u0637\u0628\u06CC\u0642 \u062F\u0647\u06CC\u062F. \u0646\u0635\u0628 \u062F\u0631 \u0646\u0645\u0627\u06CC\u0646\u062F\u06AF\u06CC\u200C\u0647\u0627\u06CC \u0645\u062C\u0627\u0632 \u0634\u0627\u0645\u0644 \u06AF\u0627\u0631\u0627\u0646\u062A\u06CC \u06A9\u0627\u0645\u0644 \u062A\u0639\u0648\u06CC\u0636 \u0627\u0633\u062A.
          </p>
        </div>
      </div>

      <!-- Rating & Customer Comments -->
      <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 class="text-lg font-black text-slate-900">\u0627\u0645\u062A\u06CC\u0627\u0632\u062F\u0647\u06CC \u0648 \u0646\u0638\u0631\u0627\u062A \u0645\u0634\u062A\u0631\u06CC\u0627\u0646</h2>
            <p class="text-xs text-slate-500 mt-0.5">\u062A\u062C\u0631\u0628\u0647 \u062E\u0631\u06CC\u062F \u0648 \u0646\u0635\u0628 \u062E\u0648\u062F \u0631\u0627 \u0628\u0627 \u0633\u0627\u06CC\u0631 \u0631\u0627\u0646\u0646\u062F\u06AF\u0627\u0646 \u0628\u0647 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0628\u06AF\u0630\u0627\u0631\u06CC\u062F.</p>
          </div>
          <div class="flex items-center gap-3 bg-amber-50 border border-amber-200 px-4 py-2 rounded-2xl">
            <div class="text-2xl font-black text-amber-500">${Qe(u)}</div>
            <div class="text-xs">
              <div class="text-amber-400 text-sm leading-none">${Eh(Number(u))}</div>
              <div class="text-slate-500 mt-1">\u0627\u0632 ${Qe(h)} \u0631\u0627\u06CC</div>
            </div>
          </div>
        </div>

        <!-- Interactive Rating + Comment Form -->
        <form id="sp-review-form" class="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <span class="text-xs font-bold text-slate-700">\u0627\u0645\u062A\u06CC\u0627\u0632 \u0634\u0645\u0627 \u0628\u0647 \u0627\u06CC\u0646 \u0642\u0637\u0639\u0647:</span>
            <div id="sp-star-picker" class="flex items-center gap-1 text-2xl">
              ${[1,2,3,4,5].map(f=>`
                <button type="button" data-star-val="${f}" class="cursor-pointer transition hover:scale-110 ${f<=o?"text-amber-400":"text-slate-300"}">\u2605</button>
              `).join("")}
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <input id="sp-review-author" type="text" placeholder="\u0646\u0627\u0645 \u0648 \u0646\u0627\u0645 \u062E\u0627\u0646\u0648\u0627\u062F\u06AF\u06CC \u0634\u0645\u0627" required class="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue" />
            <input id="sp-review-car" type="text" placeholder="\u0645\u062F\u0644 \u062E\u0648\u062F\u0631\u0648 (\u0645\u062B\u0644\u0627\u064B \u067E\u0698\u0648 \u06F2\u06F0\u06F7)" class="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue" />
          </div>
          <textarea id="sp-review-text" rows="2" placeholder="\u0646\u0638\u0631 \u062E\u0648\u062F \u0631\u0627 \u062F\u0631\u0628\u0627\u0631\u0647 \u06A9\u06CC\u0641\u06CC\u062A \u0648 \u0627\u0635\u0627\u0644\u062A \u0627\u06CC\u0646 \u0642\u0637\u0639\u0647 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F..." required class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"></textarea>
          <div class="flex justify-end">
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-xs sm:text-sm transition cursor-pointer">
              \u062B\u0628\u062A \u0627\u0645\u062A\u06CC\u0627\u0632 \u0648 \u062F\u06CC\u062F\u06AF\u0627\u0647
            </button>
          </div>
        </form>

        <!-- Comments List -->
        <div class="space-y-3">
          ${a.length===0?'<div class="text-center py-6 text-xs text-slate-400">\u0647\u0646\u0648\u0632 \u062F\u06CC\u062F\u06AF\u0627\u0647\u06CC \u0628\u0631\u0627\u06CC \u0627\u06CC\u0646 \u0642\u0637\u0639\u0647 \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A. \u0627\u0648\u0644\u06CC\u0646 \u0646\u0641\u0631 \u0628\u0627\u0634\u06CC\u062F!</div>':a.map(f=>`
                <div class="p-4 rounded-2xl border border-slate-100 bg-slate-50/60 space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                      <span class="font-bold text-slate-800 text-sm">${f.author}</span>
                      ${f.verified?'<span class="px-2 py-0.5 rounded-md bg-emerald-50 text-isaco-green border border-emerald-200 text-[10px] font-bold">\u062E\u0631\u06CC\u062F\u0627\u0631 \u062A\u0627\u06CC\u06CC\u062F\u0634\u062F\u0647</span>':""}
                      ${f.car?`<span class="text-[11px] text-slate-400">(${f.car})</span>`:""}
                    </div>
                    <div class="flex items-center gap-2 text-xs">
                      <span class="text-amber-400">${Eh(f.rating)}</span>
                      <span class="text-slate-400">${f.date}</span>
                    </div>
                  </div>
                  <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${f.text}</p>
                </div>
              `).join("")}
        </div>
      </div>
    </div>

    <!-- Related Products -->
    <div class="space-y-5">
      <div class="flex items-center justify-between">
        <div>
          <span class="text-xs font-extrabold text-isaco-green">\u067E\u06CC\u0634\u0646\u0647\u0627\u062F \u0633\u06CC\u0633\u062A\u0645 \u0647\u0648\u0634\u0645\u0646\u062F \u0622\u0633\u06A9\u0648</span>
          <h2 class="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">\u0645\u062D\u0635\u0648\u0644\u0627\u062A \u0645\u0631\u062A\u0628\u0637</h2>
        </div>
        <button data-sp-nav="shop" class="text-xs sm:text-sm font-bold text-isaco-blue hover:text-isaco-green transition cursor-pointer">
          \u0645\u0634\u0627\u0647\u062F\u0647 \u0647\u0645\u0647 \u0642\u0637\u0639\u0627\u062A \u2190
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        ${y.map(f=>Er(f,s,r)).join("")}
      </div>
    </div>
  `,i.querySelectorAll("[data-sp-nav]").forEach(f=>{f.addEventListener("click",()=>n.onNavigate(f.dataset.spNav))}),i.querySelector("#sp-qty-inc")?.addEventListener("click",()=>n.onQtyChange(l+1)),i.querySelector("#sp-qty-dec")?.addEventListener("click",()=>{l>1&&n.onQtyChange(l-1)}),i.querySelector("#sp-add-cart")?.addEventListener("click",()=>n.onAddToCart(e.id,l)),i.querySelector("#sp-wishlist-btn")?.addEventListener("click",()=>n.onToggleWishlist(e.id)),i.querySelectorAll("[data-star-val]").forEach(f=>{f.addEventListener("click",()=>n.onRatingSelect(Number(f.dataset.starVal)))}),i.querySelector("#sp-review-form")?.addEventListener("submit",f=>{f.preventDefault();let g=i.querySelector("#sp-review-author")?.value.trim(),E=i.querySelector("#sp-review-car")?.value.trim(),T=i.querySelector("#sp-review-text")?.value.trim();!g||!T||n.onSubmitReview({author:g,car:E,text:T,rating:o})}),n.bindCardActions(i)}function Ih(i,e,t){if(!i)return;let{selectedCategory:n="all",reviewsMap:s={}}=e,r=n==="all"?hi:hi.filter(l=>l.category===n),a=hi[0],o=l=>{let c=s[l.id]||[];return c.length?(c.reduce((h,u)=>h+Number(u.rating||5),0)/c.length).toFixed(1):l.rating};i.innerHTML=`
    <!-- Blog Hero Header -->
    <div class="rounded-3xl bg-gradient-to-l from-isaco-blue-dark via-isaco-blue to-isaco-green-dark text-white p-7 sm:p-10 mb-8 shadow-xl relative overflow-hidden">
      <div class="absolute -left-16 -top-16 w-56 h-56 rounded-full bg-emerald-400/15 blur-3xl pointer-events-none"></div>
      <div class="max-w-3xl relative z-10 space-y-3">
        <span class="inline-flex px-3 py-1 rounded-full bg-white/15 text-emerald-300 text-xs font-bold">\u0645\u062C\u0644\u0647 \u0641\u0646\u06CC \u0648 \u0622\u0645\u0648\u0632\u0634\u06CC \u0622\u0633\u06A9\u0648</span>
        <h1 class="text-2xl sm:text-4xl font-black leading-tight">\u0645\u0642\u0627\u0644\u0627\u062A \u062A\u062E\u0635\u0635\u06CC \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u062E\u0648\u062F\u0631\u0648 \u0648 \u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u062E\u0631\u06CC\u062F \u0642\u0637\u0639\u0647 \u0627\u0635\u0644</h1>
        <p class="text-sm sm:text-base text-blue-100 leading-relaxed">
          \u0645\u062C\u0645\u0648\u0639\u0647\u200C\u0627\u06CC \u0627\u0632 \u0622\u0645\u0648\u0632\u0634\u200C\u0647\u0627\u06CC \u0641\u0646\u06CC\u060C \u0639\u06CC\u0628\u200C\u06CC\u0627\u0628\u06CC \u0645\u0648\u062A\u0648\u0631\u060C \u0686\u06A9\u06CC\u062F\u0647 \u0633\u0631\u0648\u06CC\u0633\u200C\u0647\u0627\u06CC \u062F\u0648\u0631\u0647\u200C\u0627\u06CC \u0648 \u062A\u062C\u0631\u0628\u0647\u200C\u0647\u0627\u06CC \u062A\u0639\u0645\u06CC\u0631\u06A9\u0627\u0631\u0627\u0646 \u0645\u062C\u0627\u0632 \u0627\u06CC\u0631\u0627\u0646\u200C\u062E\u0648\u062F\u0631\u0648.
        </p>
      </div>
    </div>

    <!-- Category Filter Pills -->
    <div class="flex flex-wrap items-center gap-2 mb-8">
      ${Mh.map(l=>`
          <button
            data-blog-cat="${l.id}"
            class="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${n===l.id?"bg-isaco-blue text-white border-isaco-blue shadow-sm":"bg-white text-slate-700 border-slate-200 hover:border-isaco-blue hover:text-isaco-blue"}"
          >
            ${l.name}
          </button>
        `).join("")}
    </div>

    <!-- Featured Article (shown on 'all') -->
    ${n==="all"&&a?`
      <article
        data-open-article="${a.id}"
        class="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition grid lg:grid-cols-12 mb-10 cursor-pointer"
      >
        <div class="lg:col-span-5 bg-slate-50 flex items-center justify-center p-6 border-b lg:border-b-0 lg:border-l border-slate-100">
          <img src="${a.image}" alt="${a.title}" class="w-full max-h-64 object-contain group-hover:scale-105 transition duration-300" />
        </div>
        <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-2.5 py-1 rounded-lg bg-emerald-50 text-isaco-green font-bold">\u0645\u0642\u0627\u0644\u0647 \u0648\u06CC\u0698\u0647</span>
            <span class="px-2.5 py-1 rounded-lg bg-blue-50 text-isaco-blue font-bold">${a.categoryLabel}</span>
            <span class="text-slate-400">\u0632\u0645\u0627\u0646 \u0645\u0637\u0627\u0644\u0639\u0647: ${a.readTime}</span>
            <span class="text-amber-500 font-bold">\u2605 ${Qe(o(a))}</span>
          </div>
          <h2 class="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-isaco-blue transition leading-snug">
            ${a.title}
          </h2>
          <p class="text-sm text-slate-600 leading-relaxed">${a.excerpt}</p>
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-full bg-gradient-to-br from-isaco-blue to-isaco-green text-white text-xs font-black flex items-center justify-center">
                ${a.author.initials}
              </div>
              <div>
                <div class="text-xs font-extrabold text-slate-900">${a.author.name}</div>
                <div class="text-[11px] text-slate-400">${a.date} \u2022 ${Qe(a.views)} \u0628\u0627\u0632\u062F\u06CC\u062F</div>
              </div>
            </div>
            <span class="inline-flex items-center gap-1.5 text-sm font-extrabold text-isaco-green">
              <span>\u0645\u0637\u0627\u0644\u0639\u0647 \u06A9\u0627\u0645\u0644 \u0645\u0642\u0627\u0644\u0647</span>
              <span>\u2190</span>
            </span>
          </div>
        </div>
      </article>
      `:""}

    <!-- Articles Grid -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      ${r.map(l=>{let c=o(l),d=(s[l.id]||[]).length;return`
            <article
              data-open-article="${l.id}"
              class="group rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg transition flex flex-col cursor-pointer"
            >
              <div class="h-48 bg-slate-50 flex items-center justify-center p-4 border-b border-slate-100 relative">
                <img src="${l.image}" alt="${l.title}" loading="lazy" class="w-full h-full object-contain group-hover:scale-105 transition duration-300" />
                <span class="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-white/95 border border-slate-200 text-[11px] font-bold text-isaco-blue shadow-xs">
                  ${l.categoryLabel}
                </span>
              </div>
              <div class="p-5 flex-1 flex flex-col">
                <div class="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                  <span>\u0632\u0645\u0627\u0646 \u0645\u0637\u0627\u0644\u0639\u0647: ${l.readTime}</span>
                  <span class="text-amber-500 font-bold">\u2605 ${Qe(c)} <span class="text-slate-400 font-normal">(${Qe(d)})</span></span>
                </div>
                <h3 class="font-extrabold text-slate-900 group-hover:text-isaco-blue text-base leading-snug mb-2 transition">
                  ${l.title}
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
                  ${l.excerpt}
                </p>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="w-7 h-7 rounded-full bg-isaco-blue/10 text-isaco-blue text-[11px] font-black flex items-center justify-center">
                      ${l.author.initials}
                    </span>
                    <span class="text-xs font-bold text-slate-700">${l.author.name}</span>
                  </div>
                  <span class="text-xs font-extrabold text-isaco-green">\u062E\u0648\u0627\u0646\u062F\u0646 \u2190</span>
                </div>
              </div>
            </article>
          `}).join("")}
    </div>
  `,i.querySelectorAll("[data-blog-cat]").forEach(l=>{l.addEventListener("click",()=>t.onCategoryChange(l.dataset.blogCat))}),i.querySelectorAll("[data-open-article]").forEach(l=>{l.addEventListener("click",()=>t.onOpenArticle(Number(l.dataset.openArticle)))})}function Ph(i,e,t,n){if(!i||!e)return;let{reviews:s=[],selectedRating:r=5,relatedArticles:a=[]}=t,o=s.length?(s.reduce((c,d)=>c+Number(d.rating||5),0)/s.length).toFixed(1):e.rating,l=[1,2,3,4,5].map(c=>`
        <button
          type="button"
          data-art-star="${c}"
          class="text-2xl leading-none transition hover:scale-110 cursor-pointer ${c<=r?"text-amber-400":"text-slate-300"}"
          aria-label="\u0627\u0645\u062A\u06CC\u0627\u0632 ${c}"
        >\u2605</button>
      `).join("");i.innerHTML=`
    <!-- Breadcrumb -->
    <nav class="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6">
      <button data-art-nav="home" class="hover:text-isaco-blue transition cursor-pointer">\u0635\u0641\u062D\u0647 \u0627\u0635\u0644\u06CC</button>
      <span>/</span>
      <button data-art-nav="blog" class="hover:text-isaco-blue transition cursor-pointer">\u0645\u062C\u0644\u0647 \u0641\u0646\u06CC</button>
      <span>/</span>
      <span class="text-slate-800 font-bold truncate max-w-xs">${e.title}</span>
    </nav>

    <div class="grid lg:grid-cols-12 gap-8 items-start">
      <!-- Main Article Content -->
      <article class="lg:col-span-8 space-y-6">
        <div class="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-5">
          <!-- Meta Chips -->
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-3 py-1 rounded-lg bg-blue-50 text-isaco-blue font-bold">${e.categoryLabel}</span>
            <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 font-semibold">\u23F1 \u0632\u0645\u0627\u0646 \u0645\u0637\u0627\u0644\u0639\u0647: ${e.readTime}</span>
            <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 font-semibold">\u{1F4C5} ${e.date}</span>
            <span class="px-3 py-1 rounded-lg bg-amber-50 text-amber-600 font-bold">\u2605 ${Qe(o)} (${Qe(s.length)} \u0646\u0638\u0631)</span>
            <span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-500">${Qe(e.views)} \u0628\u0627\u0632\u062F\u06CC\u062F</span>
          </div>

          <!-- Title -->
          <h1 class="text-2xl sm:text-3xl font-black text-slate-900 leading-snug">
            ${e.title}
          </h1>

          <!-- Hero Photo Stage -->
          <div class="h-64 sm:h-80 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-6">
            <img src="${e.image}" alt="${e.title}" class="w-full h-full object-contain" />
          </div>

          <!-- Abstract / Summary Box (\u0686\u06A9\u06CC\u062F\u0647 \u0645\u0642\u0627\u0644\u0647) -->
          <div class="rounded-2xl bg-gradient-to-l from-blue-50 to-emerald-50 border border-blue-100 p-5 space-y-3">
            <div class="flex items-center gap-2 text-sm font-black text-isaco-blue">
              <span class="w-2 h-2 rounded-full bg-isaco-green"></span>
              <span>\u0686\u06A9\u06CC\u062F\u0647 \u0645\u0642\u0627\u0644\u0647 \u0648 \u0646\u06A9\u0627\u062A \u06A9\u0644\u06CC\u062F\u06CC</span>
            </div>
            <p class="text-sm text-slate-700 leading-relaxed">${e.excerpt}</p>
            <ul class="space-y-2 pt-1">
              ${e.takeaways.map(c=>`
                    <li class="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <span class="text-isaco-green font-black mt-0.5">\u2713</span>
                      <span>${c}</span>
                    </li>
                  `).join("")}
            </ul>
          </div>

          <!-- Full Article Body -->
          <div class="space-y-6 pt-2">
            ${e.sections.map(c=>`
                  <section class="space-y-2">
                    <h2 class="text-lg sm:text-xl font-black text-slate-900">${c.heading}</h2>
                    <p class="text-sm sm:text-[15px] text-slate-700 leading-8">${c.body}</p>
                  </section>
                `).join("")}
          </div>

          <!-- Pro Tip Callout -->
          <div class="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-900 leading-relaxed font-medium">
            ${e.tip}
          </div>

          <!-- Tags -->
          <div class="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100">
            <span class="text-xs font-bold text-slate-500">\u0628\u0631\u0686\u0633\u0628\u200C\u0647\u0627:</span>
            ${e.tags.map(c=>`<span class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold">#${c}</span>`).join("")}
          </div>
        </div>

        <!-- Author Bio Box -->
        <div class="rounded-3xl bg-white border border-slate-200/90 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-xs">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-isaco-blue to-isaco-green text-white text-xl font-black flex items-center justify-center shrink-0">
            ${e.author.initials}
          </div>
          <div class="space-y-1">
            <div class="text-xs font-bold text-isaco-green">\u0646\u0648\u06CC\u0633\u0646\u062F\u0647 \u0645\u0642\u0627\u0644\u0647</div>
            <div class="text-lg font-black text-slate-900">${e.author.name}</div>
            <div class="text-xs font-semibold text-isaco-blue">${e.author.role}</div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">${e.author.bio}</p>
          </div>
        </div>

        <!-- User Comments & Star Rating Section -->
        <div class="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 class="text-xl font-black text-slate-900">\u0646\u0638\u0631\u0627\u062A \u0648 \u0627\u0645\u062A\u06CC\u0627\u0632\u062F\u0647\u06CC \u06A9\u0627\u0631\u0628\u0631\u0627\u0646</h2>
              <p class="text-xs text-slate-500 mt-0.5">\u062A\u062C\u0631\u0628\u0647 \u06CC\u0627 \u0633\u0648\u0627\u0644 \u0641\u0646\u06CC \u062E\u0648\u062F \u0631\u0627 \u062F\u0631\u0628\u0627\u0631\u0647 \u0627\u06CC\u0646 \u0645\u0642\u0627\u0644\u0647 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F.</p>
            </div>
            <div class="px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-center">
              <div class="text-lg font-black text-amber-600">\u2605 ${Qe(o)} / \u06F5</div>
              <div class="text-[11px] text-amber-700 font-semibold">${Qe(s.length)} \u062F\u06CC\u062F\u06AF\u0627\u0647 \u062B\u0628\u062A\u200C\u0634\u062F\u0647</div>
            </div>
          </div>

          <!-- Add Comment Form -->
          <form id="art-review-form" class="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs sm:text-sm font-extrabold text-slate-800">\u0627\u0645\u062A\u06CC\u0627\u0632 \u0634\u0645\u0627 \u0628\u0647 \u0627\u06CC\u0646 \u0645\u0642\u0627\u0644\u0647:</span>
              <div class="flex items-center gap-1">${l}</div>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <input
                id="art-review-author"
                type="text"
                required
                placeholder="\u0646\u0627\u0645 \u0648 \u0646\u0627\u0645 \u062E\u0627\u0646\u0648\u0627\u062F\u06AF\u06CC"
                class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"
              />
              <input
                id="art-review-car"
                type="text"
                placeholder="\u0645\u062F\u0644 \u062E\u0648\u062F\u0631\u0648 (\u0627\u062E\u062A\u06CC\u0627\u0631\u06CC)"
                class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"
              />
            </div>
            <textarea
              id="art-review-text"
              rows="3"
              required
              placeholder="\u062F\u06CC\u062F\u06AF\u0627\u0647 \u06CC\u0627 \u067E\u0631\u0633\u0634 \u0641\u0646\u06CC \u062E\u0648\u062F \u0631\u0627 \u0628\u0646\u0648\u06CC\u0633\u06CC\u062F..."
              class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-isaco-blue"
            ></textarea>
            <button type="submit" class="px-6 py-2.5 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white font-bold text-sm transition cursor-pointer shadow-sm">
              \u062B\u0628\u062A \u062F\u06CC\u062F\u06AF\u0627\u0647 \u0648 \u0627\u0645\u062A\u06CC\u0627\u0632
            </button>
          </form>

          <!-- Comments List -->
          <div class="space-y-3">
            ${s.length?s.map(c=>`
                        <div class="rounded-2xl border border-slate-200/80 p-4 space-y-2">
                          <div class="flex flex-wrap items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                              <span class="font-extrabold text-sm text-slate-900">${c.author}</span>
                              <span class="text-[11px] text-slate-400">${c.date}</span>
                            </div>
                            <span class="text-amber-400 text-sm tracking-tight">${"\u2605".repeat(c.rating)}${"\u2606".repeat(5-c.rating)}</span>
                          </div>
                          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${c.text}</p>
                        </div>
                      `).join(""):'<p class="text-sm text-slate-400 text-center py-4">\u0647\u0646\u0648\u0632 \u062F\u06CC\u062F\u06AF\u0627\u0647\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647 \u0627\u0633\u062A. \u0627\u0648\u0644\u06CC\u0646 \u0646\u0641\u0631 \u0628\u0627\u0634\u06CC\u062F!</p>'}
          </div>
        </div>
      </article>

      <!-- Sidebar: Quick Info & Related Articles -->
      <aside class="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
        <div class="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-3">
          <div class="text-sm font-black text-slate-900">\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u0633\u0631\u06CC\u0639 \u0645\u0642\u0627\u0644\u0647</div>
          <div class="text-xs text-slate-600 flex items-center justify-between py-2 border-b border-slate-100">
            <span>\u0646\u0648\u06CC\u0633\u0646\u062F\u0647</span>
            <span class="font-bold text-slate-900">${e.author.name}</span>
          </div>
          <div class="text-xs text-slate-600 flex items-center justify-between py-2 border-b border-slate-100">
            <span>\u0632\u0645\u0627\u0646 \u0645\u0637\u0627\u0644\u0639\u0647</span>
            <span class="font-bold text-isaco-blue">${e.readTime}</span>
          </div>
          <div class="text-xs text-slate-600 flex items-center justify-between py-2 border-b border-slate-100">
            <span>\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 \u0627\u0645\u062A\u06CC\u0627\u0632</span>
            <span class="font-bold text-amber-500">\u2605 ${Qe(o)}</span>
          </div>
          <div class="text-xs text-slate-600 flex items-center justify-between pt-2">
            <span>\u062F\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC</span>
            <span class="font-bold text-isaco-green">${e.categoryLabel}</span>
          </div>
          <button data-art-nav="blog" class="w-full mt-2 py-2.5 rounded-xl bg-slate-100 hover:bg-isaco-blue hover:text-white text-slate-700 text-xs font-bold transition cursor-pointer">
            \u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u0647\u0645\u0647 \u0645\u0642\u0627\u0644\u0627\u062A
          </button>
        </div>

        <div class="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
          <div class="text-sm font-black text-slate-900">\u0645\u0642\u0627\u0644\u0627\u062A \u0645\u0631\u062A\u0628\u0637</div>
          <div class="space-y-3">
            ${a.map(c=>`
                  <button
                    data-open-article="${c.id}"
                    class="w-full flex items-center gap-3 p-2 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition text-right cursor-pointer"
                  >
                    <div class="w-16 h-16 rounded-xl bg-slate-50 border border-slate-100 p-1.5 shrink-0 flex items-center justify-center">
                      <img src="${c.image}" alt="${c.title}" class="w-full h-full object-contain" />
                    </div>
                    <div class="min-w-0">
                      <div class="text-xs font-extrabold text-slate-900 leading-snug line-clamp-2">${c.title}</div>
                      <div class="text-[11px] text-slate-400 mt-1">${c.readTime} \u2022 ${c.date}</div>
                    </div>
                  </button>
                `).join("")}
          </div>
        </div>
      </aside>
    </div>
  `,i.querySelectorAll("[data-art-nav]").forEach(c=>{c.addEventListener("click",()=>n.onNavigate(c.dataset.artNav))}),i.querySelectorAll("[data-open-article]").forEach(c=>{c.addEventListener("click",()=>n.onOpenArticle(Number(c.dataset.openArticle)))}),i.querySelectorAll("[data-art-star]").forEach(c=>{c.addEventListener("click",()=>n.onRatingSelect(Number(c.dataset.artStar)))}),i.querySelector("#art-review-form")?.addEventListener("submit",c=>{c.preventDefault();let d=i.querySelector("#art-review-author")?.value.trim(),h=i.querySelector("#art-review-text")?.value.trim();!d||!h||n.onSubmitReview({author:d,text:h,rating:r})})}document.addEventListener("DOMContentLoaded",()=>{let i=document.getElementById("isaco-3d-canvas"),e=document.getElementById("assembly-stage"),t=document.getElementById("assembly-progress-bar"),n=document.getElementById("assembly-progress-text"),s=document.getElementById("assembly-status-badge"),r=document.querySelectorAll(".stage-card"),a=document.getElementById("btn-explode"),o=document.getElementById("btn-assemble"),l=document.getElementById("toggle-photo-cards-btn"),c=null,d=!0,h=i?yh({canvas:i,onProgressChange:I=>{let q=Math.round(I*100);t&&(t.style.width=`${q}%`),n&&(n.textContent=`${Qe(q)}\u066A`),s&&(q<25?(s.textContent="\u062D\u0627\u0644\u062A \u062F\u0645\u0648\u0646\u062A\u0627\u0698 (\u0646\u0645\u0627\u06CC \u0627\u0646\u0641\u062C\u0627\u0631\u06CC)",s.className="px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-200 border border-blue-400/30"):q<85?(s.textContent="\u062F\u0631 \u062D\u0627\u0644 \u0645\u0648\u0646\u062A\u0627\u0698 \u0642\u0637\u0639\u0627\u062A...",s.className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-200 border border-amber-400/30"):(s.textContent="\u0645\u0648\u0646\u062A\u0627\u0698 \u06A9\u0627\u0645\u0644 \u0648 \u0622\u0645\u0627\u062F\u0647 \u06A9\u0627\u0631\u06A9\u0631\u062F",s.className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/25 text-emerald-200 border border-emerald-400/40")),r.forEach((Ae,De)=>{let Ge=De*.25,ht=(De+1)*.25+.05,_t=I>=Ge&&(I<ht||De===3&&I>=.75);Ae.classList.toggle("is-active",_t)})}}):null;function u(){if(!e||!h||c!==null)return;let I=e.getBoundingClientRect(),q=e.offsetHeight-window.innerHeight;if(q<=0)return;let Ae=-I.top/q,De=Math.max(0,Math.min(1,Ae));h.setProgress(De)}window.addEventListener("scroll",()=>{c!==null&&(c=null),u()},{passive:!0}),r.forEach(I=>{let q=I.dataset.part;I.addEventListener("mouseenter",()=>h?.setHighlight(q)),I.addEventListener("mouseleave",()=>h?.setHighlight(null)),I.addEventListener("click",()=>{let Ae=parseFloat(I.dataset.progress||"0");c=Ae,h?.setProgress(Ae),h?.setHighlight(q)})}),a?.addEventListener("click",()=>{c=0,h?.setProgress(0)}),o?.addEventListener("click",()=>{c=1,h?.setProgress(1)}),l?.addEventListener("click",()=>{d=!d,h?.setShowPhotoCards(d),l.textContent=d?"\u0639\u06A9\u0633 \u0648\u0627\u0642\u0639\u06CC \u0642\u0637\u0639\u0627\u062A: \u0631\u0648\u0634\u0646":"\u0639\u06A9\u0633 \u0648\u0627\u0642\u0639\u06CC \u0642\u0637\u0639\u0627\u062A: \u062E\u0627\u0645\u0648\u0634",l.classList.toggle("bg-emerald-500/20",d),l.classList.toggle("border-emerald-400/40",d),l.classList.toggle("text-emerald-200",d),l.classList.toggle("bg-slate-900/75",!d),l.classList.toggle("border-white/15",!d),l.classList.toggle("text-slate-300",!d)}),u();function p(I,q){try{let Ae=localStorage.getItem(I);return Ae?JSON.parse(Ae):q}catch{return q}}function x(I,q){try{localStorage.setItem(I,JSON.stringify(q))}catch{}}let y="home",f="all",g="all",E="",T="default",S=!1,A=p("isaco_wishlist",[1,5]),b=p("isaco_cart",[]),m="orders",M=p("isaco_garage",[...bh]),U=p("isaco_orders",[...Bo]),C=1,F=1,B=5,N=p("isaco_reviews",{...Sh}),k="all",H=1,K=5,G=p("isaco_article_reviews",{...wh});function Q(){let I={};return b.forEach(q=>{I[q.id]=q.qty}),I}let z=p("isaco_user",null),te=document.getElementById("header-auth-btn"),ge=document.getElementById("header-auth-label"),Te=document.getElementById("auth-modal"),Ye=document.getElementById("close-auth-modal"),Z=document.getElementById("auth-tab-login"),ye=document.getElementById("auth-tab-register"),Le=document.getElementById("login-form"),ke=document.getElementById("register-form");function _e(){!te||!ge||(z?(ge.textContent=z.fullName.split(" ")[0]||"\u067E\u0631\u0648\u0641\u0627\u06CC\u0644 \u0645\u0646",te.className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-emerald-50 hover:bg-isaco-green text-isaco-green hover:text-white border border-emerald-200 font-bold text-xs sm:text-sm transition-colors cursor-pointer"):(ge.textContent="\u0648\u0631\u0648\u062F / \u062B\u0628\u062A\u200C\u0646\u0627\u0645",te.className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-isaco-green border border-slate-200 font-bold text-xs sm:text-sm transition-colors cursor-pointer"))}function Oe(I="login"){Te&&(ze(I),Te.classList.remove("hidden"))}function pt(){Te?.classList.add("hidden")}function ze(I){let q=I==="login";Le?.classList.toggle("hidden",!q),ke?.classList.toggle("hidden",q),Z&&ye&&(Z.className=q?"py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-isaco-blue shadow-xs cursor-pointer transition":"py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 cursor-pointer transition",ye.className=q?"py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 cursor-pointer transition":"py-2 rounded-lg text-xs sm:text-sm font-bold bg-white text-isaco-green shadow-xs cursor-pointer transition")}te?.addEventListener("click",()=>{z?ue("panel"):Oe("login")}),Ye?.addEventListener("click",pt),Te?.addEventListener("click",I=>{I.target===Te&&pt()}),Z?.addEventListener("click",()=>ze("login")),ye?.addEventListener("click",()=>ze("register")),Le?.addEventListener("submit",I=>{I.preventDefault();let q=document.getElementById("login-phone")?.value.trim()||kn.phone;z={fullName:kn.fullName,phone:q},x("isaco_user",z),_e(),pt(),ne(`\u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F\u060C ${z.fullName}!`),ue("panel")}),ke?.addEventListener("submit",I=>{I.preventDefault();let q=document.getElementById("reg-name")?.value.trim()||"\u06A9\u0627\u0631\u0628\u0631 \u0622\u0633\u06A9\u0648",Ae=document.getElementById("reg-phone")?.value.trim()||"09120000000";z={fullName:q,phone:Ae},x("isaco_user",z),_e(),pt(),ne(`\u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0646\u062C\u0627\u0645 \u0634\u062F! \u062E\u0648\u0634 \u0622\u0645\u062F\u06CC\u062F ${q}`),ue("panel")});let Ze={home:document.getElementById("page-home"),shop:document.getElementById("page-shop"),about:document.getElementById("page-about"),panel:document.getElementById("page-panel"),product:document.getElementById("page-product"),blog:document.getElementById("page-blog"),article:document.getElementById("page-article")};function We(I){I&&(I.querySelectorAll("[data-add-cart]").forEach(q=>{q.addEventListener("click",()=>ce(Number(q.dataset.addCart)))}),I.querySelectorAll("[data-quick-view]").forEach(q=>{q.addEventListener("click",()=>ae(Number(q.dataset.quickView)))}),I.querySelectorAll("[data-open-product]").forEach(q=>{q.addEventListener("click",()=>ee(Number(q.dataset.openProduct)))}),I.querySelectorAll("[data-wishlist-id]").forEach(q=>{q.addEventListener("click",()=>he(Number(q.dataset.wishlistId)))}))}function ee(I,q=!0){nn.find(De=>De.id===I)&&(C=I,F=1,B=5,ue("product",!1),q&&(window.location.hash=`product-${I}`))}function fe(){let I=nn.find(Ae=>Ae.id===C)||nn[0];if(!I)return;let q=N[I.id]||[];Rh(Ze.product,I,{wishlistIds:A,cartMap:Q(),reviews:q,selectedRating:B,qty:F},{onNavigate:Ae=>ue(Ae),onQtyChange:Ae=>{F=Ae,fe()},onAddToCart:(Ae,De)=>{for(let Ge=0;Ge<De;Ge++)ce(Ae,Ge===0)},onToggleWishlist:Ae=>he(Ae),onRatingSelect:Ae=>{B=Ae,fe()},onSubmitReview:({author:Ae,car:De,text:Ge,rating:ht})=>{let _t=N[I.id]||[];N[I.id]=[{id:Date.now(),author:Ae,car:De,rating:ht,date:"\u0647\u0645\u200C\u0627\u06A9\u0646\u0648\u0646",text:Ge,verified:!0},..._t],x("isaco_reviews",N),B=5,ne("\u0627\u0645\u062A\u06CC\u0627\u0632 \u0648 \u062F\u06CC\u062F\u06AF\u0627\u0647 \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062B\u0628\u062A \u0634\u062F!"),fe()},bindCardActions:We})}function he(I){A.includes(I)?(A=A.filter(q=>q!==I),ne("\u0642\u0637\u0639\u0647 \u0627\u0632 \u0644\u06CC\u0633\u062A \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627 \u062D\u0630\u0641 \u0634\u062F.")):(A=[...A,I],ne("\u0642\u0637\u0639\u0647 \u0628\u0647 \u0644\u06CC\u0633\u062A \u0639\u0644\u0627\u0642\u0647\u200C\u0645\u0646\u062F\u06CC\u200C\u0647\u0627 \u0627\u0636\u0627\u0641\u0647 \u0634\u062F.")),x("isaco_wishlist",A),w(),y==="shop"&&Se(),y==="panel"&&qe(),y==="product"&&fe()}function Se(){Th(Ze.shop,{selectedVehicle:f,selectedCategory:g,searchQuery:E,sortBy:T,onlyDiscounted:S,wishlistIds:A,cartMap:Q()},{onSearch:I=>{E=I,Se()},onVehicleChange:I=>{f=I,Se()},onCategoryChange:I=>{g=I,Se()},onDiscountToggle:I=>{S=I,Se()},onSortChange:I=>{T=I,Se()},onReset:()=>{f="all",g="all",E="",T="default",S=!1,Se()},bindCardActions:We})}function be(){Ah(Ze.about,{onNavigate:I=>ue(I)})}function qe(){Ch(Ze.panel,{user:z,activeTab:m,garage:M,orders:U,wishlistIds:A,cartMap:Q()},{onOpenAuth:()=>Oe("login"),onLogout:()=>{z=null;try{localStorage.removeItem("isaco_user")}catch{}_e(),ne("\u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0632 \u062D\u0633\u0627\u0628 \u06A9\u0627\u0631\u0628\u0631\u06CC \u062E\u0627\u0631\u062C \u0634\u062F\u06CC\u062F."),ue("home")},onTabChange:I=>{m=I,qe()},onCopyTracking:I=>{navigator.clipboard?.writeText(I).catch(()=>{}),ne(`\u06A9\u062F \u0631\u0647\u06AF\u06CC\u0631\u06CC ${I} \u06A9\u067E\u06CC \u0634\u062F.`)},onGarageShop:I=>{I.includes("\u06F2\u06F0\u06F6")||I.includes("\u06F2\u06F0\u06F7")?f="peugeot-206":I.includes("\u062F\u0646\u0627")?f="dena":I.includes("\u0633\u0645\u0646\u062F")||I.includes("\u0633\u0648\u0631\u0646")?f="samand-ef7":I.includes("\u062A\u0627\u0631\u0627")||I.includes("\u0631\u0627\u0646\u0627")?f="tara":f="pars",ue("shop")},onAddCar:({model:I,year:q,plate:Ae})=>{let De=I.includes("EF7")||I.includes("\u062F\u0646\u0627")?"EF7":I.includes("\u062A\u0627\u0631\u0627")||I.includes("\u06F2\u06F0\u06F7")?"TU5P":"XU7";M.push({id:Date.now(),model:I,year:q,engine:De,plate:Ae}),x("isaco_garage",M),ne(`\u062E\u0648\u062F\u0631\u0648 \xAB${I}\xBB \u0628\u0647 \u06AF\u0627\u0631\u0627\u0698 \u0634\u0645\u0627 \u0627\u0636\u0627\u0641\u0647 \u0634\u062F.`),qe()},onGoShop:()=>ue("shop"),bindCardActions:We})}function ue(I,q=!0){Ze[I]||(I="home"),y=I,Object.entries(Ze).forEach(([Ae,De])=>{De&&De.classList.toggle("hidden",Ae!==I)}),h?.setPaused(I!=="home"),document.querySelectorAll(".nav-link[data-nav-page]").forEach(Ae=>{let De=Ae.dataset.navPage===I;Ae.classList.toggle("is-nav-active",De)}),I==="shop"&&Se(),I==="about"&&be(),I==="panel"&&qe(),I==="product"&&fe(),I==="blog"&&it(),I==="article"&&at(),q&&(window.location.hash=I),window.scrollTo({top:0,behavior:"instant"})}function et(I,q=!0){H=Number(I)||1,K=5,ue("article",!1),q&&(window.location.hash=`article-${H}`)}function it(){Ih(Ze.blog,{selectedCategory:k,reviewsMap:G},{onCategoryChange:I=>{k=I,it()},onOpenArticle:I=>et(I)})}function at(){let I=hi.find(De=>De.id===H)||hi[0];if(!I)return;let q=G[I.id]||[],Ae=hi.filter(De=>De.id!==I.id).slice(0,3);Ph(Ze.article,I,{reviews:q,selectedRating:K,relatedArticles:Ae},{onNavigate:De=>ue(De),onOpenArticle:De=>et(De),onRatingSelect:De=>{K=De,at()},onSubmitReview:({author:De,text:Ge,rating:ht})=>{let _t=G[I.id]||[],Ut={id:Date.now(),author:De,rating:ht,date:"\u06F1\u06F4\u06F0\u06F5/\u06F1\u06F0/\u06F1\u06F0",text:Ge};G[I.id]=[Ut,..._t],x("isaco_article_reviews",G),K=5,ne("\u0627\u0645\u062A\u06CC\u0627\u0632 \u0648 \u062F\u06CC\u062F\u06AF\u0627\u0647 \u0634\u0645\u0627 \u062F\u0631\u0628\u0627\u0631\u0647 \u0645\u0642\u0627\u0644\u0647 \u062B\u0628\u062A \u0634\u062F!"),at()}})}document.querySelectorAll("[data-nav-page]").forEach(I=>{I.addEventListener("click",()=>ue(I.dataset.navPage))}),document.querySelectorAll("[data-open-article]").forEach(I=>{I.addEventListener("click",()=>et(Number(I.dataset.openArticle)))}),document.querySelector("[data-logo-home]")?.addEventListener("click",I=>{I.preventDefault(),ue("home")}),document.querySelector("[data-go-verify]")?.addEventListener("click",I=>{I.preventDefault(),ue("home"),setTimeout(()=>{document.getElementById("verify-section")?.scrollIntoView({behavior:"smooth"}),document.getElementById("verify-code-input")?.focus()},80)}),document.getElementById("home-view-all-shop")?.addEventListener("click",()=>{ue("shop")}),document.addEventListener("keydown",I=>{I.key==="Escape"&&(pt(),xe?.classList.add("hidden"),$(!1))}),window.addEventListener("hashchange",()=>{let I=window.location.hash.replace("#","");if(I.startsWith("product-")){let q=Number(I.replace("product-",""));q&&ee(q,!1);return}if(I.startsWith("article-")){let q=Number(I.replace("article-",""));q&&et(q,!1);return}["home","shop","about","panel","blog"].includes(I)&&I!==y&&ue(I,!1)});let L=document.getElementById("vehicle-filter-list"),St=document.getElementById("category-filter-list"),tt=document.getElementById("products-grid"),st=document.getElementById("products-count"),de=document.getElementById("global-search-input"),ct=document.getElementById("mobile-search-input");function He(){L&&(L.innerHTML=Fo.map(I=>`
      <button
        data-vehicle="${I.id}"
        class="vehicle-btn text-right px-4 py-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-0.5 ${f===I.id?"bg-isaco-blue text-white border-isaco-blue shadow-md shadow-isaco-blue/20":"bg-white text-slate-700 border-slate-200 hover:border-isaco-green hover:bg-emerald-50/40"}"
      >
        <span class="font-bold text-sm">${I.name}</span>
        <span class="text-[11px] ${f===I.id?"text-blue-100":"text-slate-400"}">${I.subtitle}</span>
      </button>
    `).join(""),L.querySelectorAll(".vehicle-btn").forEach(I=>{I.addEventListener("click",()=>{f=I.dataset.vehicle,He(),w()})}))}function Xe(){St&&(St.innerHTML=Oo.map(I=>`
      <button
        data-category="${I.id}"
        class="category-btn px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${g===I.id?"bg-isaco-green text-white shadow-sm shadow-isaco-green/30":"bg-white text-slate-600 border border-slate-200 hover:border-isaco-blue hover:text-isaco-blue"}"
      >
        ${I.name}
      </button>
    `).join(""),St.querySelectorAll(".category-btn").forEach(I=>{I.addEventListener("click",()=>{g=I.dataset.category,Xe(),w()})}))}function w(){if(!tt)return;let I=nn.filter(De=>{let Ge=f==="all"||De.vehicle===f,ht=g==="all"||De.category===g,_t=E.trim().toLowerCase(),Ut=!_t||De.name.toLowerCase().includes(_t)||De.code.toLowerCase().includes(_t)||De.vehicleLabel.toLowerCase().includes(_t);return Ge&&ht&&Ut}),q=I.slice(0,4);if(st&&(st.textContent=`\u0646\u0645\u0627\u06CC\u0634 ${Qe(q.length)} \u0627\u0632 ${Qe(I.length)} \u0642\u0637\u0639\u0647`),I.length===0){tt.innerHTML=`
        <div class="col-span-full py-14 text-center bg-white rounded-2xl border border-dashed border-slate-300">
          <p class="text-slate-600 font-bold text-lg mb-2">\u0642\u0637\u0639\u0647 \u0645\u0648\u0631\u062F \u0646\u0638\u0631 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F!</p>
          <p class="text-slate-400 text-sm mb-4">\u0641\u06CC\u0644\u062A\u0631 \u062E\u0648\u062F\u0631\u0648 \u06CC\u0627 \u0639\u0628\u0627\u0631\u062A \u062C\u0633\u062A\u062C\u0648 \u0631\u0627 \u062A\u063A\u06CC\u06CC\u0631 \u062F\u0647\u06CC\u062F.</p>
          <button id="reset-filters-btn" class="px-5 py-2 rounded-xl bg-isaco-blue text-white text-sm font-semibold hover:bg-isaco-blue-dark transition cursor-pointer">
            \u0646\u0645\u0627\u06CC\u0634 \u0647\u0645\u0647 \u0642\u0637\u0639\u0627\u062A
          </button>
        </div>
      `,document.getElementById("reset-filters-btn")?.addEventListener("click",()=>{f="all",g="all",E="",de&&(de.value=""),He(),Xe(),w()});return}let Ae=Q();tt.innerHTML=q.map(De=>Er(De,A,Ae)).join(""),We(tt)}document.querySelectorAll("[data-hero-vehicle]").forEach(I=>{I.addEventListener("click",()=>{f=I.dataset.heroVehicle,He(),w(),document.getElementById("catalog-section")?.scrollIntoView({behavior:"smooth"})})}),document.querySelectorAll("[data-quick-cat]").forEach(I=>{I.addEventListener("click",()=>{g=I.dataset.quickCat||"all",f="all",He(),Xe(),w(),document.getElementById("catalog-section")?.scrollIntoView({behavior:"smooth"})})});function v(I,q){E=I,de&&q!==de&&(de.value=I),ct&&q!==ct&&(ct.value=I),w(),y==="shop"&&Se()}function O(I){(I.key==="Enter"&&y!=="shop"&&y!=="home"||I.key==="Enter"&&y==="home"&&E.trim())&&ue("shop")}de?.addEventListener("input",I=>v(I.target.value,de)),de?.addEventListener("keydown",O),ct?.addEventListener("input",I=>v(I.target.value,ct)),ct?.addEventListener("keydown",O);let re=document.getElementById("cart-drawer"),j=document.getElementById("cart-backdrop"),le=document.getElementById("cart-items"),pe=document.getElementById("cart-count-badge"),J=document.getElementById("cart-total"),Y=document.getElementById("cart-shipping-msg"),me=document.getElementById("cart-shipping-bar"),Pe=document.getElementById("cart-footer"),R=document.getElementById("checkout-btn");function $(I){!re||!j||(I?(j.classList.remove("hidden"),re.classList.remove("-translate-x-full")):(j.classList.add("hidden"),re.classList.add("-translate-x-full")))}document.getElementById("open-cart-btn")?.addEventListener("click",()=>$(!0)),document.getElementById("close-cart-btn")?.addEventListener("click",()=>$(!1)),j?.addEventListener("click",()=>$(!1));function ne(I){let q=document.getElementById("toast-notification"),Ae=document.getElementById("toast-text");!q||!Ae||(Ae.textContent=I,q.classList.remove("translate-y-20","opacity-0"),setTimeout(()=>{q.classList.add("translate-y-20","opacity-0")},2800))}function ce(I,q=!0){let Ae=nn.find(Ge=>Ge.id===I);if(!Ae)return;let De=b.find(Ge=>Ge.id===I);De?De.qty+=1:b.push({...Ae,qty:1}),ve(),w(),y==="shop"&&Se(),y==="product"&&fe(),q&&ne(`\xAB${Ae.name}\xBB \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0627\u0636\u0627\u0641\u0647 \u0634\u062F.`)}function ve(){x("isaco_cart",b),Pe?.classList.toggle("hidden",b.length===0);let I=b.reduce((Ge,ht)=>Ge+ht.qty,0),q=b.reduce((Ge,ht)=>Ge+ht.price*ht.qty,0);pe&&(pe.textContent=Qe(I)),J&&(J.textContent=`${Qe(q)} \u062A\u0648\u0645\u0627\u0646`);let Ae=3e6,De=Math.min(100,Math.round(q/Ae*100));if(me&&(me.style.width=`${De}%`),Y)if(q===0)Y.textContent="\u0627\u0631\u0633\u0627\u0644 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0628\u0631\u0627\u06CC \u062E\u0631\u06CC\u062F\u0647\u0627\u06CC \u0628\u0627\u0644\u0627\u06CC \u06F3 \u0645\u06CC\u0644\u06CC\u0648\u0646 \u062A\u0648\u0645\u0627\u0646";else if(q>=Ae)Y.textContent="\u062A\u0628\u0631\u06CC\u06A9! \u0627\u0631\u0633\u0627\u0644 \u0633\u0641\u0627\u0631\u0634 \u0634\u0645\u0627 \u06A9\u0627\u0645\u0644\u0627\u064B \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0627\u0633\u062A.";else{let Ge=Ae-q;Y.textContent=`${Qe(Ge)} \u062A\u0648\u0645\u0627\u0646 \u062A\u0627 \u0627\u0631\u0633\u0627\u0644 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0628\u0627\u0642\u06CC \u0645\u0627\u0646\u062F\u0647 \u0627\u0633\u062A.`}if(le){if(b.length===0){le.innerHTML=`
        <div class="py-16 text-center text-slate-400 space-y-3">
          <p class="font-bold text-slate-700 text-base">\u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0634\u0645\u0627 \u062E\u0627\u0644\u06CC \u0627\u0633\u062A</p>
          <p class="text-xs">\u0642\u0637\u0639\u0627\u062A \u0645\u0648\u0631\u062F \u0646\u06CC\u0627\u0632 \u062E\u0648\u062F \u0631\u0627 \u0627\u0632 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u06CC\u062F.</p>
          <button id="empty-cart-shop-btn" class="px-5 py-2.5 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white text-xs font-bold transition cursor-pointer">
            \u0645\u0634\u0627\u0647\u062F\u0647 \u0641\u0631\u0648\u0634\u06AF\u0627\u0647 \u0642\u0637\u0639\u0627\u062A
          </button>
        </div>
      `,document.getElementById("empty-cart-shop-btn")?.addEventListener("click",()=>{$(!1),ue("shop")});return}le.innerHTML=b.map(Ge=>`
      <div class="flex gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
        <div class="w-16 h-14 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 p-1 overflow-hidden">
          <img src="${Ge.image||nn.find(ht=>ht.id===Ge.id)?.image||""}" alt="${Ge.name}" class="w-full h-full object-contain" />
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-xs font-mono text-slate-400">${Ge.code}</div>
          <h4 class="text-sm font-bold text-slate-800 truncate">${Ge.name}</h4>
          <div class="text-xs font-bold text-isaco-blue mt-1">${Qe(Ge.price*Ge.qty)} \u062A\u0648\u0645\u0627\u0646</div>
          <div class="flex items-center gap-2 mt-2">
            <button data-qty-inc="${Ge.id}" class="w-6 h-6 rounded bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-isaco-green hover:text-white cursor-pointer">+</button>
            <span class="text-xs font-bold px-1">${Qe(Ge.qty)}</span>
            <button data-qty-dec="${Ge.id}" class="w-6 h-6 rounded bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-red-500 hover:text-white cursor-pointer">-</button>
            <button data-remove="${Ge.id}" class="mr-auto text-[11px] text-red-500 hover:underline cursor-pointer">\u062D\u0630\u0641</button>
          </div>
        </div>
      </div>
    `).join(""),le.querySelectorAll("[data-qty-inc]").forEach(Ge=>{Ge.addEventListener("click",()=>{let ht=b.find(_t=>_t.id===Number(Ge.dataset.qtyInc));ht&&(ht.qty+=1),ve(),w(),y==="shop"&&Se()})}),le.querySelectorAll("[data-qty-dec]").forEach(Ge=>{Ge.addEventListener("click",()=>{let ht=Number(Ge.dataset.qtyDec),_t=b.find(Ut=>Ut.id===ht);_t&&(_t.qty-=1,_t.qty<=0&&(b=b.filter(Ut=>Ut.id!==ht))),ve(),w(),y==="shop"&&Se()})}),le.querySelectorAll("[data-remove]").forEach(Ge=>{Ge.addEventListener("click",()=>{let ht=Number(Ge.dataset.remove);b=b.filter(_t=>_t.id!==ht),ve(),w(),y==="shop"&&Se()})})}}R?.addEventListener("click",()=>{if(b.length===0){ne("\u0627\u0628\u062A\u062F\u0627 \u062D\u062F\u0627\u0642\u0644 \u06CC\u06A9 \u0642\u0637\u0639\u0647 \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F \u0627\u0636\u0627\u0641\u0647 \u06A9\u0646\u06CC\u062F.");return}let I=b.reduce((Ge,ht)=>Ge+ht.price*ht.qty,0),q=b.map(Ge=>Ge.qty>1?`${Ge.name} (${Qe(Ge.qty)} \u0639\u062F\u062F)`:Ge.name).join(" + "),Ae=`ISC-${Math.floor(95e3+Math.random()*4999)}`,De=`TRK-${Math.floor(1e7+Math.random()*89999999)}`;U=[{id:Ae,date:"\u0627\u0645\u0631\u0648\u0632",items:q,total:I,status:"\u062B\u0628\u062A\u200C\u0634\u062F\u0647 (\u062F\u0631 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0631\u0633\u0627\u0644)",statusColor:"blue",trackingCode:De},...U],x("isaco_orders",U),b=[],ve(),w(),y==="shop"&&Se(),Pe?.classList.add("hidden"),le&&(le.innerHTML=`
        <div class="py-10 px-4 text-center space-y-4">
          <div class="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-isaco-green border border-emerald-200 flex items-center justify-center text-2xl font-black">\u2713</div>
          <h4 class="text-lg font-black text-slate-900">\u0633\u0641\u0627\u0631\u0634 \u0634\u0645\u0627 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062B\u0628\u062A \u0634\u062F!</h4>
          <p class="text-xs text-slate-500">\u06A9\u062F \u0633\u0641\u0627\u0631\u0634: <strong dir="ltr" class="font-mono text-isaco-blue">${Ae}</strong></p>
          <p class="text-xs text-slate-500">\u06A9\u062F \u0631\u0647\u06AF\u06CC\u0631\u06CC \u067E\u0633\u062A\u06CC: <strong dir="ltr" class="font-mono text-slate-700">${De}</strong></p>
          <button id="cart-go-orders" class="w-full py-3 rounded-xl bg-isaco-blue hover:bg-isaco-green text-white text-xs font-bold transition cursor-pointer">
            \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0633\u0641\u0627\u0631\u0634 \u062F\u0631 \u067E\u0646\u0644 \u0645\u0634\u062A\u0631\u06CC\u0627\u0646
          </button>
        </div>
      `,document.getElementById("cart-go-orders")?.addEventListener("click",()=>{$(!1),m="orders",z?ue("panel"):Oe("login")})),ne(`\u0633\u0641\u0627\u0631\u0634 ${Ae} \u062B\u0628\u062A \u0634\u062F!`)});let xe=document.getElementById("product-modal"),Ve=document.getElementById("product-modal-body");function ae(I){let q=nn.find(Ae=>Ae.id===I);!q||!xe||!Ve||(Ve.innerHTML=`
      <div class="flex items-start justify-between gap-4 mb-4">
        <div>
          <span class="inline-block px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-isaco-green border border-emerald-200 mb-2">
            ${q.warranty}
          </span>
          <h3 class="text-xl font-extrabold text-slate-900">${q.name}</h3>
          <div class="text-xs text-slate-500 mt-1">\u06A9\u062F \u0641\u0646\u06CC \u0622\u0633\u06A9\u0648: <span dir="ltr" class="font-mono font-bold text-isaco-blue">${q.code}</span></div>
        </div>
        <button id="close-modal-inner" class="p-2 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer">\u2715</button>
      </div>
      <div class="p-4 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mb-5 h-48 overflow-hidden">
        <img src="${q.image}" alt="${q.name}" class="w-full h-full object-contain" />
      </div>
      <div class="space-y-2.5 text-sm text-slate-600 mb-6">
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">\u062A\u0627\u0645\u06CC\u0646\u200C\u06A9\u0646\u0646\u062F\u0647 / \u0633\u0627\u0632\u0646\u062F\u0647:</span>
          <span class="font-bold text-slate-800">${q.manufacturer||"\u0622\u0633\u06A9\u0648"}</span>
        </div>
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">\u062C\u0646\u0633 \u0648 \u0645\u062A\u0631\u06CC\u0627\u0644:</span>
          <span class="font-bold text-slate-800">${q.material||"\u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0634\u0631\u06A9\u062A\u06CC"}</span>
        </div>
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">\u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u0633\u0627\u0632\u06AF\u0627\u0631:</span>
          <span class="font-bold text-slate-800">${q.vehicleLabel}</span>
        </div>
        <div class="flex justify-between py-2 border-b border-slate-100">
          <span class="text-slate-400">\u0648\u0636\u0639\u06CC\u062A \u0645\u0648\u062C\u0648\u062F\u06CC:</span>
          <span class="font-bold text-isaco-green">\u0645\u0648\u062C\u0648\u062F (${Qe(q.stockCount||10)} \u0639\u062F\u062F \u062F\u0631 \u0627\u0646\u0628\u0627\u0631)</span>
        </div>
        ${q.compatibilityList?`<div class="flex flex-wrap gap-1.5 pt-1">${q.compatibilityList.map(Ae=>`<span class="text-[11px] px-2.5 py-1 rounded-lg bg-blue-50 text-isaco-blue font-semibold">${Ae}</span>`).join("")}</div>`:""}
        <p class="leading-relaxed pt-1">${q.specs}</p>
      </div>
      <div class="flex items-center justify-between gap-4">
        <div>
          <div class="text-xs text-slate-400">\u0642\u06CC\u0645\u062A \u0645\u0635\u0631\u0641\u200C\u06A9\u0646\u0646\u062F\u0647:</div>
          <div class="text-xl font-black text-isaco-blue">${Qe(q.price)} \u062A\u0648\u0645\u0627\u0646</div>
        </div>
        <button id="modal-add-btn" class="px-6 py-3 rounded-xl bg-isaco-green hover:bg-isaco-green-dark text-white font-bold text-sm transition cursor-pointer">
          \u0627\u0641\u0632\u0648\u062F\u0646 \u0628\u0647 \u0633\u0628\u062F \u062E\u0631\u06CC\u062F
        </button>
      </div>
    `,xe.classList.remove("hidden"),document.getElementById("close-modal-inner")?.addEventListener("click",()=>{xe.classList.add("hidden")}),document.getElementById("modal-add-btn")?.addEventListener("click",()=>{ce(q.id),xe.classList.add("hidden")}))}xe?.addEventListener("click",I=>{I.target===xe&&xe.classList.add("hidden")});let se=document.getElementById("verify-code-form"),ie=document.getElementById("verify-code-input"),oe=document.getElementById("verify-result");se?.addEventListener("submit",I=>{I.preventDefault();let q=(ie?.value||"").trim().toUpperCase();if(!oe)return;if(q.length<5){oe.className="mt-4 p-3 rounded-xl bg-red-500/15 border border-red-400/40 text-red-100 text-sm",oe.textContent="\u0644\u0637\u0641\u0627\u064B \u06A9\u062F \u0641\u0646\u06CC \u06CC\u0627 \u0634\u0646\u0627\u0633\u0647 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0645\u0639\u062A\u0628\u0631 (\u062D\u062F\u0627\u0642\u0644 \u06F5 \u06A9\u0627\u0631\u0627\u06A9\u062A\u0631) \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F.",oe.classList.remove("hidden");return}let Ae=nn.find(De=>De.code.toUpperCase()===q);oe.className="mt-4 p-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-100 text-sm",Ae?oe.innerHTML=`\u2705 <strong>\u0627\u0635\u0627\u0644\u062A \u062A\u0627\u06CC\u06CC\u062F \u0634\u062F:</strong> ${Ae.name} \u2014 \u062A\u0648\u0644\u06CC\u062F \u062A\u062D\u062A \u0644\u06CC\u0633\u0627\u0646\u0633 \u0627\u0633\u062A\u0627\u0646\u062F\u0627\u0631\u062F \u0622\u0633\u06A9\u0648 (${Ae.vehicleLabel}).`:oe.innerHTML=`\u2705 <strong>\u0634\u0646\u0627\u0633\u0647 ${q} \u0645\u0639\u062A\u0628\u0631 \u0627\u0633\u062A:</strong> \u0642\u0637\u0639\u0647 \u0634\u0631\u06A9\u062A\u06CC \u062A\u0627\u06CC\u06CC\u062F\u0634\u062F\u0647 \u0628\u0627 \u0647\u0648\u0644\u0648\u06AF\u0631\u0627\u0645 \u0627\u0635\u0644\u06CC \u0622\u0633\u06A9\u0648.`,oe.classList.remove("hidden")}),_e(),He(),Xe(),w(),ve();let Ne=window.location.hash.replace("#","");if(Ne.startsWith("article-")){let I=Number(Ne.replace("article-",""));I?et(I,!1):ue("blog",!1)}else if(Ne.startsWith("product-")){let I=Number(Ne.replace("product-",""));I?ee(I,!1):ue("home",!1)}else["home","shop","about","panel","blog"].includes(Ne)?ue(Ne,!1):ue("home",!1)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
