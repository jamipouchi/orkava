(()=>{var qf=0,Zu=1,Yf=2;var Cs=1,Zf=2,$a=3,Ka=0,Cn=1,Ei=2,br=0,bl=1,Tr=2,Ju=3,$u=4,Jf=5;var Qa=100,$f=101,Kf=102,Qf=103,tm=104,em=200,nm=201,im=202,rm=203,sm=204,am=205,om=206,lm=207,cm=208,hm=209,um=210,dm=211,pm=212,fm=213,mm=214,Ku=0,Qu=1,td=2,ch=3,ed=4,nd=5,id=6,rd=7,gm=0,vm=1,_m=2,wi=0,Tl=1,El=2,wl=3,Al=4,Rl=5,Cl=6,Pl=7;var Il=301,to=302,hh=303,uh=304,ym=1e3,dh=1001,xm=1002,ts=1003,Mm=1004;var Ll=1005;var Ai=1006,ph=1007;var es=1008;var Fi=1009,Sm=1010,bm=1011,Nl=1012,sd=1013,ns=1014,Er=1015,xn=1016,ad=1017,od=1018,Ps=1020,Tm=35902,Em=35899,wm=1021,Am=1022,wr=1023,eo=1026,is=1027,Rm=1028,ld=1029,Is=1030,cd=1031;var hd=1033,fh=33776,mh=33777,gh=33778,vh=33779,ud=35840,dd=35841,pd=35842,fd=35843,md=36196,gd=37492,vd=37496,_d=37488,yd=37489,_h=37490,xd=37491,Md=37808,Sd=37809,bd=37810,Td=37811,Ed=37812,wd=37813,Ad=37814,Rd=37815,Cd=37816,Pd=37817,Id=37818,Ld=37819,Nd=37820,Dd=37821,Ud=36492,Od=36494,Fd=36495,Bd=36283,zd=36284,yh=36285,Hd=36286;var Gd=0,Cm=1,Ls="",no="srgb",xh="srgb-linear",Vd="linear",Ie="srgb";var Pm=512,Im=513,Lm=514,kd=515,Nm=516,Dm=517,Wd=518,Xd=519;var jd=35048;var qd="300 es",Yd=2e3;function Y0(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Z0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Yo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Um(){let r=Yo("canvas");return r.style.display="block",r}var lf={},Ia=null;function Zo(...r){let t="THREE."+r.shift();Ia?Ia("log",t,...r):console.log(t,...r)}function Om(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function te(...r){let t="THREE."+(r=Om(r)).shift();if(Ia)Ia("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function ee(...r){let t="THREE."+(r=Om(r)).shift();if(Ia)Ia("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Wo(...r){let t=r.join(" ");t in lf||(lf[t]=!0,te(...r))}function Fm(r,t,e){return new Promise(function(n,i){setTimeout(function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}},e)})}var Bm={[Ku]:0,[td]:6,[ed]:4,[ch]:5,[Qu]:1,[id]:2,[rd]:7,[nd]:3},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n!==void 0&&n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cf=1234567,Ca=Math.PI/180,La=180/Math.PI;function Ar(){let r=4294967295*Math.random()|0,t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Un[255&r]+Un[r>>8&255]+Un[r>>16&255]+Un[r>>24&255]+"-"+Un[255&t]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[63&e|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[255&n]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function ae(r,t,e){return Math.max(t,Math.min(e,r))}function Zd(r,t){return(r%t+t)%t}function J0(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function $0(r,t,e){return r!==t?(e-r)/(t-r):0}function Xo(r,t,e){return(1-e)*r+e*t}function K0(r,t,e,n){return Xo(r,t,1-Math.exp(-e*n))}function Q0(r,t=1){return t-Math.abs(Zd(r,2*t)-t)}function tv(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*(3-2*r)}function ev(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t))*r*r*(r*(6*r-15)+10)}function nv(r,t){return r+Math.floor(Math.random()*(t-r+1))}function iv(r,t){return r+Math.random()*(t-r)}function rv(r){return r*(.5-Math.random())}function sv(r){r!==void 0&&(cf=r);let t=cf+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296}function av(r){return r*Ca}function ov(r){return r*La}function lv(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function cv(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Jd(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function hv(r,t,e,n,i){let s=Math.cos,a=Math.sin,o=s(e/2),l=a(e/2),c=s((t+n)/2),h=a((t+n)/2),u=s((t-n)/2),f=a((t-n)/2),p=s((n-t)/2),d=a((n-t)/2);switch(i){case"XYX":r.set(o*h,l*u,l*f,o*c);break;case"YZY":r.set(l*f,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*f,o*h,o*c);break;case"XZX":r.set(o*h,l*d,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*d,o*c);break;case"ZYZ":r.set(l*d,l*p,o*h,o*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(r,t){if(t.constructor===Float32Array)return r;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Kd(r,t){if(t.constructor===Float32Array)return r;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var io={DEG2RAD:Ca,RAD2DEG:La,generateUUID:Ar,clamp:ae,euclideanModulo:Zd,mapLinear:J0,inverseLerp:$0,lerp:Xo,damp:K0,pingpong:Q0,smoothstep:tv,smootherstep:ev,randInt:nv,randFloat:iv,randFloatSpread:rv,seededRandom:sv,degToRad:av,radToDeg:ov,isPowerOfTwo:lv,ceilPowerOfTwo:cv,floorPowerOfTwo:Jd,setQuaternionFromProperEuler:hv,normalize:Kd,denormalize:$d},ip=class ip{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ip.prototype.isVector2=!0;var at=ip,qe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[a+0],p=s[a+1],d=s[a+2],_=s[a+3];if(u!==_||l!==f||c!==p||h!==d){let v=l*f+c*p+h*d+u*_;v<0&&(f=-f,p=-p,d=-d,_=-_,v=-v);let m=1-o;if(v<.9995){let x=Math.acos(v),y=Math.sin(x);m=Math.sin(m*x)/y,l=l*m+f*(o=Math.sin(o*x)/y),c=c*m+p*o,h=h*m+d*o,u=u*m+_*o}else{l=l*m+f*o,c=c*m+p*o,h=h*m+d*o,u=u*m+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],p=s[a+2],d=s[a+3];return t[e]=o*d+h*u+l*p-c*f,t[e+1]=l*d+h*f+c*u-o*p,t[e+2]=c*d+h*p+o*f-l*u,t[e+3]=h*d-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),p=l(i/2),d=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rp=class rp{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fu.copy(this).projectOnVector(t),this.sub(fu)}reflect(t){return this.sub(fu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,4*e)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,3*e)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=2*Math.random()-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rp.prototype.isVector3=!0;var A=rp,fu=new A,hf=new qe,sp=class sp{constructor(t,e,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],_=i[0],v=i[3],m=i[6],x=i[1],y=i[4],R=i[7],w=i[2],b=i[5],I=i[8];return s[0]=a*_+o*x+l*w,s[3]=a*v+o*y+l*b,s[6]=a*m+o*R+l*I,s[1]=c*_+h*x+u*w,s[4]=c*v+h*y+u*b,s[7]=c*m+h*R+u*I,s[2]=f*_+p*x+d*w,s[5]=f*v+p*y+d*b,s[8]=f*m+p*R+d*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*s,p=c*s-a*l,d=e*u+n*f+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(h*e-i*l)*_,t[5]=(i*s-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Wo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mu.makeScale(t,e)),this}rotate(t){return Wo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mu.makeRotation(-t)),this}translate(t,e){return Wo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sp.prototype.isMatrix3=!0;var re=sp,mu=new re,uf=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uv(){let r={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(i,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer==="srgb"&&(i.r=_r(i.r),i.g=_r(i.g),i.b=_r(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer==="srgb"&&(i.r=Pa(i.r),i.g=Pa(i.g),i.b=Pa(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?"linear":this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[xh]:{primaries:t,whitePoint:n,transfer:"linear",toXYZ:uf,fromXYZ:df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[no]:{primaries:t,whitePoint:n,transfer:"srgb",toXYZ:uf,fromXYZ:df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),r}var me=uv();function _r(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function Pa(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var ua,Lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ua===void 0&&(ua=Yo("canvas")),ua.width=t.width,ua.height=t.height;let i=ua.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ua}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*_r(s[a]/255);return n.putImageData(i,0,0),e}if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(255*_r(e[n]/255)):e[n]=_r(e[n]);return{data:e,width:t.width,height:t.height}}return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dv=0,Na=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(gu(i[a].image)):s.push(gu(i[a]))}else s=gu(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function gu(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Lc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var pv=0,vu=new A,qn=class r extends Ki{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=Ar(),this.name="",this.source=new Na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n:te(`Texture.setValues(): property '${e}' does not exist.`)}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null,qn.DEFAULT_MAPPING=300,qn.DEFAULT_ANISOTROPY=1;var ap=class ap{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],_=l[2],v=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(d-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(d+v)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,R=(p+1)/2,w=(m+1)/2,b=(h+f)/4,I=(u+_)/4,B=(d+v)/4;return y>R&&y>w?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=b/n,s=I/n):R>w?R<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(R),n=b/i,s=B/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=I/s,i=B/s),this.set(n,i,s,e),this}let x=Math.sqrt((v-d)*(v-d)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(v-d)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ap.prototype.isVector4=!0;var Se=ap,Nc=class extends Ki{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new qn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Na(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jo=class extends qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dc=class extends qn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var lh=class lh{constructor(t,e,n,i,s,a,o,l,c,h,u,f,p,d,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,f,p,d,_,v)}set(t,e,n,i,s,a,o,l,c,h,u,f,p,d,_,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=_,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lh().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/da.setFromMatrixColumn(t,0).length(),s=1/da.setFromMatrixColumn(t,1).length(),a=1/da.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=a*h,p=a*u,d=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+d*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,d=c*h,_=c*u;e[0]=f+_*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,d=c*h,_=c*u;e[0]=f-_*o,e[4]=-a*u,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,d=o*h,_=o*u;e[0]=l*h,e[4]=d*c-p,e[8]=f*c+_,e[1]=l*u,e[5]=_*c+f,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=_-f*u,e[8]=d*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*l,p=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=a*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fv,t,mv)}lookAt(t,e,n){let i=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),zr.crossVectors(n,pi),zr.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),zr.crossVectors(n,pi)),zr.normalize(),nc.crossVectors(pi,zr),i[0]=zr.x,i[4]=nc.x,i[8]=pi.x,i[1]=zr.y,i[5]=nc.y,i[9]=pi.y,i[2]=zr.z,i[6]=nc.z,i[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],_=n[6],v=n[10],m=n[14],x=n[3],y=n[7],R=n[11],w=n[15],b=i[0],I=i[4],B=i[8],H=i[12],U=i[1],Q=i[5],G=i[9],z=i[13],J=i[2],ut=i[6],nt=i[10],k=i[14],et=i[3],gt=i[7],Nt=i[11],Ft=i[15];return s[0]=a*b+o*U+l*J+c*et,s[4]=a*I+o*Q+l*ut+c*gt,s[8]=a*B+o*G+l*nt+c*Nt,s[12]=a*H+o*z+l*k+c*Ft,s[1]=h*b+u*U+f*J+p*et,s[5]=h*I+u*Q+f*ut+p*gt,s[9]=h*B+u*G+f*nt+p*Nt,s[13]=h*H+u*z+f*k+p*Ft,s[2]=d*b+_*U+v*J+m*et,s[6]=d*I+_*Q+v*ut+m*gt,s[10]=d*B+_*G+v*nt+m*Nt,s[14]=d*H+_*z+v*k+m*Ft,s[3]=x*b+y*U+R*J+w*et,s[7]=x*I+y*Q+R*ut+w*gt,s[11]=x*B+y*G+R*nt+w*Nt,s[15]=x*H+y*z+R*k+w*Ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],_=t[7],v=t[11],m=t[15],x=l*p-c*f,y=o*p-c*u,R=o*f-l*u,w=a*p-c*h,b=a*f-l*h,I=a*u-o*h;return e*(_*x-v*y+m*R)-n*(d*x-v*w+m*b)+i*(d*y-_*w+m*I)-s*(d*R-_*b+v*I)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(s*h-o*l)+i*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],_=t[13],v=t[14],m=t[15],x=e*o-n*a,y=e*l-i*a,R=e*c-s*a,w=n*l-i*o,b=n*c-s*o,I=i*c-s*l,B=h*_-u*d,H=h*v-f*d,U=h*m-p*d,Q=u*v-f*_,G=u*m-p*_,z=f*m-p*v,J=x*z-y*G+R*Q+w*U-b*H+I*B;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ut=1/J;return t[0]=(o*z-l*G+c*Q)*ut,t[1]=(i*G-n*z-s*Q)*ut,t[2]=(_*I-v*b+m*w)*ut,t[3]=(f*b-u*I-p*w)*ut,t[4]=(l*U-a*z-c*H)*ut,t[5]=(e*z-i*U+s*H)*ut,t[6]=(v*R-d*I-m*y)*ut,t[7]=(h*I-f*R+p*y)*ut,t[8]=(a*G-o*U+c*B)*ut,t[9]=(n*U-e*G-s*B)*ut,t[10]=(d*b-_*R+m*x)*ut,t[11]=(u*R-h*b-p*x)*ut,t[12]=(o*H-a*Q-l*B)*ut,t[13]=(e*Q-n*H+i*B)*ut,t[14]=(_*y-d*w-v*x)*ut,t[15]=(h*w-u*y+f*x)*ut,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,f=s*c,p=s*h,d=s*u,_=a*h,v=a*u,m=o*u,x=l*c,y=l*h,R=l*u,w=n.x,b=n.y,I=n.z;return i[0]=(1-(_+m))*w,i[1]=(p+R)*w,i[2]=(d-y)*w,i[3]=0,i[4]=(p-R)*b,i[5]=(1-(f+m))*b,i[6]=(v+x)*b,i[7]=0,i[8]=(d+y)*I,i[9]=(v-x)*I,i[10]=(1-(f+_))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let a=da.set(i[0],i[1],i[2]).length(),o=da.set(i[4],i[5],i[6]).length(),l=da.set(i[8],i[9],i[10]).length();s<0&&(a=-a),Ni.copy(this);let c=1/a,h=1/o,u=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),d,_;if(l)d=s/(a-s),_=a*s/(a-s);else if(o===2e3)d=-(a+s)/(a-s),_=-2*a*s/(a-s);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-s),_=-a*s/(a-s)}return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=2e3,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),d,_;if(l)d=1/(a-s),_=a/(a-s);else if(o===2e3)d=-2/(a-s),_=-(a+s)/(a-s);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(a-s),_=-s/(a-s)}return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};lh.prototype.isMatrix4=!0;var Yt=lh,da=new A,Ni=new Yt,fv=new A(0,0,0),mv=new A(1,1,1),zr=new A,nc=new A,pi=new A,pf=new Yt,ff=new qe,gi=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(t){this.mask=1<<t>>>0}enable(t){this.mask|=1<<t}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t}disable(t){this.mask&=~(1<<t)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return!!(this.mask&1<<t)}},gv=0,mf=new A,pa=new qe,pr=new Yt,ic=new A,Do=new A,vv=new A,_v=new qe,gf=new A(1,0,0),vf=new A(0,1,0),_f=new A(0,0,1),yf={type:"added"},yv={type:"removed"},fa={type:"childadded",child:null},_u={type:"childremoved",child:null},un=class r extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new A,e=new gi,n=new qe,i=new A(1,1,1);e._onChange(function(){n.setFromEuler(e,!1)}),n._onChange(function(){e.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new re}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.multiply(pa),this}rotateOnWorldAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.premultiply(pa),this}rotateX(t){return this.rotateOnAxis(gf,t)}rotateY(t){return this.rotateOnAxis(vf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return mf.copy(t).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gf,t)}translateY(t){return this.translateOnAxis(vf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ic.copy(t):ic.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(Do,ic,this.up):pr.lookAt(ic,Do,this.up),this.quaternion.setFromRotationMatrix(pr),i&&(pr.extractRotation(i.matrixWorld),pa.setFromRotationMatrix(pr),this.quaternion.premultiply(pa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yf),fa.child=t,this.dispatchEvent(fa),fa.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yv),_u.child=t,this.dispatchEvent(_u),_u.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pr.multiply(t.parent.matrixWorld)),t.applyMatrix4(pr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yf),fa.child=t,this.dispatchEvent(fa),fa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,t,vv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,_v,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new A(0,1,0),un.DEFAULT_MATRIX_AUTO_UPDATE=!0,un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},xv={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let v=e.getJointPose(_,n),m=this._getHandJoint(c,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hr={h:0,s:0,l:0},rc={h:0,s:0,l:0};function yu(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+6*(t-r)*e:e<.5?t:e<2/3?r+6*(t-r)*(2/3-e):r}var Ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(255&t)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=Zd(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=yu(a,s,t+1/3),this.g=yu(a,s,t),this.b=yu(a,s,t-1/3)}return me.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){s!==void 0&&parseFloat(s)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=zm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}copyLinearToSRGB(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return me.workingToColorSpace(On.copy(this),t),65536*Math.round(ae(255*On.r,0,255))+256*Math.round(ae(255*On.g,0,255))+Math.round(ae(255*On.b,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(On.copy(this),e);let n=On.r,i=On.g,s=On.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t="srgb"){me.workingToColorSpace(On.copy(this),t);let e=On.r,n=On.g,i=On.b;return t!=="srgb"?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*e)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(t,e,n){return this.getHSL(Hr),this.setHSL(Hr.h+t,Hr.s+e,Hr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hr),t.getHSL(rc);let n=Xo(Hr.h,rc.h,e),i=Xo(Hr.s,rc.s,e),s=Xo(Hr.l,rc.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Ct;Ct.NAMES=zm;var Oa=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Di=new A,fr=new A,xu=new A,mr=new A,ma=new A,ga=new A,xf=new A,Mu=new A,Su=new A,bu=new A,Tu=new Se,Eu=new Se,wu=new Se,Ji=class r{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Di.subVectors(t,e),i.cross(Di);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Di.subVectors(i,e),fr.subVectors(n,e),xu.subVectors(t,e);let a=Di.dot(Di),o=Di.dot(fr),l=Di.dot(xu),c=fr.dot(fr),h=fr.dot(xu),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return s.set(1-p-d,d,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mr)!==null&&mr.x>=0&&mr.y>=0&&mr.x+mr.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,mr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,mr.x),l.addScaledVector(a,mr.y),l.addScaledVector(o,mr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,a){return Tu.setScalar(0),Eu.setScalar(0),wu.setScalar(0),Tu.fromBufferAttribute(t,e),Eu.fromBufferAttribute(t,n),wu.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Tu,s.x),a.addScaledVector(Eu,s.y),a.addScaledVector(wu,s.z),a}static isFrontFacing(t,e,n,i){return Di.subVectors(n,e),fr.subVectors(t,e),Di.cross(fr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),.5*Di.cross(fr).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;ma.subVectors(i,n),ga.subVectors(s,n),Mu.subVectors(t,n);let l=ma.dot(Mu),c=ga.dot(Mu);if(l<=0&&c<=0)return e.copy(n);Su.subVectors(t,i);let h=ma.dot(Su),u=ga.dot(Su);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ma,a);bu.subVectors(t,s);let p=ma.dot(bu),d=ga.dot(bu);if(d>=0&&p<=d)return e.copy(s);let _=p*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ga,o);let v=h*d-p*u;if(v<=0&&u-h>=0&&p-d>=0)return xf.subVectors(s,i),o=(u-h)/(u-h+(p-d)),e.copy(i).addScaledVector(xf,o);let m=1/(v+_+f);return a=_*m,o=f*m,e.copy(n).addScaledVector(ma,a).addScaledVector(ga,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ui):Ui.fromBufferAttribute(s,a),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sc.copy(n.boundingBox)),sc.applyMatrix4(t.matrixWorld),this.union(sc)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uo),ac.subVectors(this.max,Uo),va.subVectors(t.a,Uo),_a.subVectors(t.b,Uo),ya.subVectors(t.c,Uo),Gr.subVectors(_a,va),Vr.subVectors(ya,_a),xs.subVectors(va,ya);let e=[0,-Gr.z,Gr.y,0,-Vr.z,Vr.y,0,-xs.z,xs.y,Gr.z,0,-Gr.x,Vr.z,0,-Vr.x,xs.z,0,-xs.x,-Gr.y,Gr.x,0,-Vr.y,Vr.x,0,-xs.y,xs.x,0];return!!Au(e,va,_a,ya,ac)&&(e=[1,0,0,0,1,0,0,0,1],!!Au(e,va,_a,ya,ac)&&(oc.crossVectors(Gr,Vr),e=[oc.x,oc.y,oc.z],Au(e,va,_a,ya,ac)))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=.5*this.getSize(Ui).length()),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()||(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gr)),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gr=[new A,new A,new A,new A,new A,new A,new A,new A],Ui=new A,sc=new Rn,va=new A,_a=new A,ya=new A,Gr=new A,Vr=new A,xs=new A,Uo=new A,ac=new A,oc=new A,Ms=new A;function Au(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ms.fromArray(r,s);let o=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fS=Mv();function Mv(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var sn=new A,lc=new at,Sv=0,An=class extends Ki{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lc.fromBufferAttribute(this,e),lc.applyMatrix3(t),this.setXY(e,lc.x,lc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$d(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kd(t,this.array)}};var $o=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ko=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},bv=new Rn,Oo=new A,Ru=new A,Bn=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bv.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oo.subVectors(t,this.center);let e=Oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=.5*(n-this.radius);this.center.addScaledVector(Oo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oo.copy(t.center).add(Ru)),this.expandByPoint(Oo.copy(t.center).sub(Ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tv=0,bi=new Yt,Cu=new un,xa=new A,fi=new Rn,Fo=new Rn,yn=new A,Ce=class r extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Y0(t)?Ko:$o)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new re().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,n){return bi.makeTranslation(t,e,n),this.applyMatrix4(bi),this}scale(t,e,n){return bi.makeScale(t,e,n),this.applyMatrix4(bi),this}lookAt(t){return Cu.lookAt(t),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Fo.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(fi.min,Fo.min),fi.expandByPoint(yn),yn.addVectors(fi.max,Fo.max),fi.expandByPoint(yn)):(fi.expandByPoint(Fo.min),fi.expandByPoint(Fo.max))}fi.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)yn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(yn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(xa.fromBufferAttribute(t,c),yn.add(xa)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0)return void ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=e.position,i=e.normal,s=e.uv,a=this.getAttribute("tangent");a!==void 0&&a.count===n.count||(a=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)o[H]=new A,l[H]=new A;let h=new A,u=new A,f=new A,p=new at,d=new at,_=new at,v=new A,m=new A;function x(H,U,Q){c[H]=c[U]=c[Q]=1,h.fromBufferAttribute(n,H),u.fromBufferAttribute(n,U),f.fromBufferAttribute(n,Q),p.fromBufferAttribute(s,H),d.fromBufferAttribute(s,U),_.fromBufferAttribute(s,Q),u.sub(h),f.sub(h),d.sub(p),_.sub(p);let G=1/(d.x*_.y-_.x*d.y);isFinite(G)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(G),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(G),o[H].add(v),o[U].add(v),o[Q].add(v),l[H].add(m),l[U].add(m),l[Q].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let H=0,U=y.length;H<U;++H){let Q=y[H],G=Q.start;for(let z=G,J=G+Q.count;z<J;z+=3)x(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let R=new A,w=new A,b=new A,I=new A;function B(H){b.fromBufferAttribute(i,H),I.copy(b);let U=o[H];R.copy(U),R.sub(b.multiplyScalar(b.dot(U))).normalize(),w.crossVectors(I,U);let Q=w.dot(l[H])<0?-1:1;a.setXYZW(H,R.x,R.y,R.z,Q)}for(let H=0,U=n.count;H<U;++H)c[H]&&B(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(3*e.count),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new A,s=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),_=t.getX(f+1),v=t.getX(f+2);i.fromBufferAttribute(e,d),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,v),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let _=0,v=l.length;_<v;_++){p=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new An(f,h,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=t(i[o],n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=t(c[h],n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Ar()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Mf(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Ar()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var jn=new A,li=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?Mh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyMatrix4(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyNormalMatrix(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.transformDirection(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$d(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kd(t,this.data.array)}},Pu=new A,Ev=new A,wv=new re,Oi=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Pu.subVectors(n,e).cross(Ev.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Pu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wv.getNormalMatrix(t),i=this.coplanarPoint(Pu).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ma,Av=0,Qi=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Av++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n:te(`Material: '${e}' is not a property of THREE.${this.type}.`)}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ts=class extends Qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bo=new A,Sa=new A,ba=new A,Ta=new at,zo=new at,Hm=new Yt,cc=new A,Ho=new A,hc=new A,Sf=new at,Iu=new at,bf=new at,Ba=class extends un{constructor(t=new Ts){if(super(),this.isSprite=!0,this.type="Sprite",Ma===void 0){Ma=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fa(e,5);Ma.setIndex([0,1,2,0,2,3]),Ma.setAttribute("position",new li(n,3,0,!1)),Ma.setAttribute("uv",new li(n,2,3,!1))}this.geometry=Ma,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sa.setFromMatrixScale(this.matrixWorld),Hm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ba.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sa.multiplyScalar(-ba.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;uc(cc.set(-.5,-.5,0),ba,a,Sa,i,s),uc(Ho.set(.5,-.5,0),ba,a,Sa,i,s),uc(hc.set(.5,.5,0),ba,a,Sa,i,s),Sf.set(0,0),Iu.set(1,0),bf.set(1,1);let o=t.ray.intersectTriangle(cc,Ho,hc,!1,Bo);if(o===null&&(uc(Ho.set(-.5,.5,0),ba,a,Sa,i,s),Iu.set(0,1),o=t.ray.intersectTriangle(cc,hc,Ho,!1,Bo),o===null))return;let l=t.ray.origin.distanceTo(Bo);l<t.near||l>t.far||e.push({distance:l,point:Bo.clone(),uv:Ji.getInterpolation(Bo,cc,Ho,hc,Sf,Iu,bf,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function uc(r,t,e,n,i,s){Ta.subVectors(r,e).addScalar(.5).multiply(n),i!==void 0?(zo.x=s*Ta.x-i*Ta.y,zo.y=i*Ta.x+s*Ta.y):zo.copy(Ta),r.copy(t),r.x+=zo.x,r.y+=zo.y,r.applyMatrix4(Hm)}var mS=new A,gS=new A;var vr=new A,Lu=new A,dc=new A,pc=new A,jr=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vr.copy(this.origin).addScaledVector(this.direction,e),vr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Lu.copy(t).add(e).multiplyScalar(.5),dc.copy(e).sub(t).normalize(),pc.copy(this.origin).sub(Lu);let s=.5*t.distanceTo(e),a=-this.direction.dot(dc),o=pc.dot(this.direction),l=-pc.dot(dc),c=pc.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=s*h,u>=0)if(f>=-d)if(f<=d){let _=1/h;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Lu).addScaledVector(dc,f),p}intersectSphere(t,e){if(t.radius<0)return null;vr.subVectors(t.center,this.origin);let n=vr.dot(this.direction),i=vr.dot(vr)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return!(t.radius<0)&&this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,e)))}intersectsBox(t){return this.intersectBox(t,vr)!==null}intersectTriangle(t,e,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,p=t.z-a.z,d=e.x-a.x,_=e.y-a.y,v=e.z-a.z,m=n.x-a.x,x=n.y-a.y,y=n.z-a.z,R=Math.abs(l),w=Math.abs(c),b=Math.abs(h),I,B,H,U,Q,G,z,J,ut,nt,k,et;if(R>=w&&R>=b?(H=l,G=u,ut=d,et=m,l>=0?(I=c,B=h,U=f,Q=p,z=_,J=v,nt=x,k=y):(I=h,B=c,U=p,Q=f,z=v,J=_,nt=y,k=x)):w>=b?(H=c,G=f,ut=_,et=x,c>=0?(I=h,B=l,U=p,Q=u,z=v,J=d,nt=y,k=m):(I=l,B=h,U=u,Q=p,z=d,J=v,nt=m,k=y)):(H=h,G=p,ut=v,et=y,h>=0?(I=l,B=c,U=u,Q=f,z=d,J=_,nt=m,k=x):(I=c,B=l,U=f,Q=u,z=_,J=d,nt=x,k=m)),H===0)return null;let gt=I/H,Nt=B/H,Ft=U-gt*G,lt=Q-Nt*G,xt=z-gt*ut,Rt=J-Nt*ut,St=nt-gt*et,Bt=k-Nt*et,j=St*Rt-Bt*xt,Gt=Ft*Bt-lt*St,$t=xt*lt-Rt*Ft;if(i){if(j<0||Gt<0||$t<0)return null}else if((j<0||Gt<0||$t<0)&&(j>0||Gt>0||$t>0))return null;let mt=j+Gt+$t;if(mt===0)return null;let ht=1/H*(j*G+Gt*ut+$t*et);return(mt>0?ht<0:ht>0)?null:this.at(ht/mt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tf=new Yt,Ss=new jr,fc=new Bn,Ef=new A,mc=new A,gc=new A,vc=new A,Nu=new A,_c=new A,wf=new A,yc=new A,ve=class extends un{constructor(t=new Ce,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let n=t[e[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){_c.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Nu.fromBufferAttribute(u,t),a?_c.addScaledVector(Nu,h):_c.addScaledVector(Nu.sub(e),h))}e.add(_c)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(s),Ss.copy(t.ray).recast(t.near),fc.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(fc,Ef)===null||Ss.origin.distanceToSquared(Ef)>(t.far-t.near)**2))return;Tf.copy(s).invert(),Ss.copy(t.ray).applyMatrix4(Tf),n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1||this._computeIntersections(t,e,Ss)}}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=f.length;d<_;d++){let v=f[d],m=a[v.materialIndex];for(let x=Math.max(v.start,p.start),y=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));x<y;x+=3)i=xc(this,m,t,n,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let d=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);d<_;d+=3)i=xc(this,a,t,n,c,h,u,o.getX(d),o.getX(d+1),o.getX(d+2)),i&&(i.faceIndex=Math.floor(d/3),e.push(i));else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=f.length;d<_;d++){let v=f[d],m=a[v.materialIndex];for(let x=Math.max(v.start,p.start),y=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));x<y;x+=3)i=xc(this,m,t,n,c,h,u,x,x+1,x+2),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,e.push(i))}else for(let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);d<_;d+=3)i=xc(this,a,t,n,c,h,u,d,d+1,d+2),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}};function Rv(r,t,e,n,i,s,a,o){let l;if(l=t.side===1?n.intersectTriangle(a,s,i,!0,o):n.intersectTriangle(i,s,a,t.side===0,o),l===null)return null;yc.copy(o),yc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(yc);return c<e.near||c>e.far?null:{distance:c,point:yc.clone(),object:r}}function xc(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,mc),r.getVertexPosition(l,gc),r.getVertexPosition(c,vc);let h=Rv(r,t,e,n,mc,gc,vc,wf);if(h){let u=new A;Ji.getBarycoord(wf,mc,gc,vc,u),i&&(h.uv=Ji.getInterpolatedAttribute(i,o,l,c,u,new at)),s&&(h.uv1=Ji.getInterpolatedAttribute(s,o,l,c,u,new at)),a&&(h.normal=Ji.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new A,materialIndex:0};Ji.getNormal(mc,gc,vc,f.normal),h.face=f,h.barycoord=u}return h}var vS=new Se,_S=new Se,yS=new Se,xS=new Se,MS=new Yt,SS=new A,bS=new Bn,TS=new Yt,ES=new jr;var Qo=class extends qn{constructor(t=null,e=1,n=1,i,s,a,o,l,c=1003,h=1003,u,f){super(null,a,o,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wS=new Yt,AS=new Yt;var za=class extends An{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ea=new Yt,Af=new Yt,Mc=[],Rf=new Rn,Cv=new Yt,Go=new ve,Vo=new Bn,tl=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new za(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Cv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ea),Rf.copy(t.boundingBox).applyMatrix4(Ea),this.boundingBox.union(Rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ea),Vo.copy(t.boundingSphere).applyMatrix4(Ea),this.boundingSphere.union(Vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,3*t)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,16*t)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=t*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),t.ray.intersectsSphere(Vo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ea),Af.multiplyMatrices(n,Ea),Go.matrixWorld=Af,Go.raycast(t,Mc);for(let a=0,o=Mc.length;a<o;a++){let l=Mc[a];l.instanceId=s,l.object=this,e.push(l)}Mc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new za(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),e.toArray(this.instanceColor.array,3*t),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,16*t),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qo(new Float32Array(i*this.count),i,this.count,1028,1015));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bs=new Bn,Pv=new at(.5,.5),Sc=new A,yr=class{constructor(t=new Oi,e=new Oi,n=new Oi,i=new Oi,s=new Oi,a=new Oi){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],p=s[7],d=s[8],_=s[9],v=s[10],m=s[11],x=s[12],y=s[13],R=s[14],w=s[15];if(i[0].setComponents(c-a,p-h,m-d,w-x).normalize(),i[1].setComponents(c+a,p+h,m+d,w+x).normalize(),i[2].setComponents(c+o,p+u,m+_,w+y).normalize(),i[3].setComponents(c-o,p-u,m-_,w-y).normalize(),n)i[4].setComponents(l,f,v,R).normalize(),i[5].setComponents(c-l,p-f,m-v,w-R).normalize();else if(i[4].setComponents(c-l,p-f,m-v,w-R).normalize(),e===2e3)i[5].setComponents(c+l,p+f,m+v,w+R).normalize();else{if(e!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);i[5].setComponents(l,f,v,R).normalize()}return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=Pv.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sc.x=i.normal.x>0?t.max.x:t.min.x,Sc.y=i.normal.y>0?t.max.y:t.min.y,Sc.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cf=new Yt,el=class r{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Cf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new yr),n[i].setFromProjectionMatrix(Cf,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new yr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Hu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=t,o.count=e,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},RS=new Yt,CS=new Ct(1,1,1),PS=new yr,IS=new el,LS=new Rn,NS=new Bn,DS=new A,US=new A,OS=new A,FS=new A,BS=new Hu,zS=new ve;var HS=new A,GS=new A,VS=new Yt,kS=new jr,WS=new Bn,XS=new A,jS=new A;var qS=new A,YS=new A;var ZS=new Yt,JS=new jr,$S=new Bn,KS=new A;var nl=class extends qn{constructor(t=[],e=301,n,i,s,a,o,l,c,h){super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ha=class extends qn{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xr=class extends qn{constructor(t,e,n=1014,i,s,a,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:t,height:e,depth:u},i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},il=class extends xr{constructor(t,e=1014,n=301,i,s,a=1003,o=1003,l,c=1026){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},rl=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class r extends Ce{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;function d(_,v,m,x,y,R,w,b,I,B,H){let U=R/I,Q=w/B,G=R/2,z=w/2,J=b/2,ut=I+1,nt=B+1,k=0,et=0,gt=new A;for(let Nt=0;Nt<nt;Nt++){let Ft=Nt*Q-z;for(let lt=0;lt<ut;lt++){let xt=lt*U-G;gt[_]=xt*x,gt[v]=Ft*y,gt[m]=J,c.push(gt.x,gt.y,gt.z),gt[_]=0,gt[v]=0,gt[m]=b>0?1:-1,h.push(gt.x,gt.y,gt.z),u.push(lt/I),u.push(1-Nt/B),k+=1}}for(let Nt=0;Nt<B;Nt++)for(let Ft=0;Ft<I;Ft++){let lt=f+Ft+ut*Nt,xt=f+Ft+ut*(Nt+1),Rt=f+(Ft+1)+ut*(Nt+1),St=f+(Ft+1)+ut*Nt;l.push(lt,xt,St),l.push(xt,Rt,St),et+=6}o.addGroup(p,et,H),p+=et,f+=k}d("z","y","x",-1,-1,n,e,t,a,s,0),d("z","y","x",1,-1,n,e,-t,a,s,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,s,4),d("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Es=class r extends Ce{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=2*n+s,_=i+1,v=new A,m=new A;for(let x=0;x<=d;x++){let y=0,R=0,w=0,b=0;if(x<=n){let H=x/n,U=H*Math.PI/2;R=-h-t*Math.cos(U),w=t*Math.sin(U),b=-t*Math.cos(U),y=H*u}else if(x<=n+s){let H=(x-n)/s;R=H*e-h,w=t,b=0,y=u+H*f}else{let H=(x-n-s)/n,U=H*Math.PI/2;R=h+t*Math.sin(U),w=t*Math.cos(U),b=t*Math.sin(U),y=u+f+H*u}let I=Math.max(0,Math.min(1,y/p)),B=0;x===0?B=.5/i:x===d&&(B=-.5/i);for(let H=0;H<=i;H++){let U=H/i,Q=U*Math.PI*2,G=Math.sin(Q),z=Math.cos(Q);m.x=-w*z,m.y=R,m.z=w*G,o.push(m.x,m.y,m.z),v.set(-w*z,b,w*G),v.normalize(),l.push(v.x,v.y,v.z),c.push(U+B,I)}if(x>0){let H=(x-1)*_;for(let U=0;U<i;U++){let Q=H+U,G=H+U+1,z=x*_+U,J=x*_+U+1;a.push(Q,G,z),a.push(G,J,z)}}}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Mr=class r extends Ce{constructor(t=1,e=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new A,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Sr=class r extends Ce{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],p=[],d=0,_=[],v=n/2,m=0;function x(y){let R=d,w=new at,b=new A,I=0,B=y===!0?t:e,H=y===!0?1:-1;for(let Q=1;Q<=i;Q++)u.push(0,v*H,0),f.push(0,H,0),p.push(.5,.5),d++;let U=d;for(let Q=0;Q<=i;Q++){let G=Q/i*l+o,z=Math.cos(G),J=Math.sin(G);b.x=B*J,b.y=v*H,b.z=B*z,u.push(b.x,b.y,b.z),f.push(0,H,0),w.x=.5*z+.5,w.y=.5*J*H+.5,p.push(w.x,w.y),d++}for(let Q=0;Q<i;Q++){let G=R+Q,z=U+Q;y===!0?h.push(z,z+1,G):h.push(z+1,z,G),I+=3}c.addGroup(m,I,y===!0?1:2),m+=I}(function(){let y=new A,R=new A,w=0,b=(e-t)/n;for(let I=0;I<=s;I++){let B=[],H=I/s,U=H*(e-t)+t;for(let Q=0;Q<=i;Q++){let G=Q/i,z=G*l+o,J=Math.sin(z),ut=Math.cos(z);R.x=U*J,R.y=-H*n+v,R.z=U*ut,u.push(R.x,R.y,R.z),y.set(J,b,ut).normalize(),f.push(y.x,y.y,y.z),p.push(G,1-H),B.push(d++)}_.push(B)}for(let I=0;I<i;I++)for(let B=0;B<s;B++){let H=_[B][I],U=_[B+1][I],Q=_[B+1][I+1],G=_[B][I+1];(t>0||B!==0)&&(h.push(H,U,G),w+=3),(e>0||B!==s-1)&&(h.push(U,Q,G),w+=3)}c.addGroup(m,w,0),m+=w})(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Uc=class r extends Sr{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qr=class r extends Ce{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],a=[];function o(p,d,_,v){let m=v+1,x=[];for(let y=0;y<=m;y++){x[y]=[];let R=p.clone().lerp(_,y/m),w=d.clone().lerp(_,y/m),b=m-y;for(let I=0;I<=b;I++)x[y][I]=I===0&&y===m?R:R.clone().lerp(w,I/b)}for(let y=0;y<m;y++)for(let R=0;R<2*(m-y)-1;R++){let w=Math.floor(R/2);R%2==0?(l(x[y][w+1]),l(x[y+1][w]),l(x[y][w])):(l(x[y][w+1]),l(x[y+1][w+1]),l(x[y+1][w]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,d){let _=3*p;d.x=t[_+0],d.y=t[_+1],d.z=t[_+2]}function h(p,d,_,v){v<0&&p.x===1&&(a[d]=p.x-1),_.x===0&&_.z===0&&(a[d]=v/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new A,_=new A,v=new A;for(let m=0;m<e.length;m+=3)c(e[m+0],d),c(e[m+1],_),c(e[m+2],v),o(d,_,v,p)})(i),(function(p){let d=new A;for(let _=0;_<s.length;_+=3)d.x=s[_+0],d.y=s[_+1],d.z=s[_+2],d.normalize().multiplyScalar(p),s[_+0]=d.x,s[_+1]=d.y,s[_+2]=d.z})(n),(function(){let p=new A;for(let d=0;d<s.length;d+=3){p.x=s[d+0],p.y=s[d+1],p.z=s[d+2];let _=u(p)/2/Math.PI+.5,v=f(p)/Math.PI+.5;a.push(_,1-v)}(function(){let d=new A,_=new A,v=new A,m=new A,x=new at,y=new at,R=new at;for(let w=0,b=0;w<s.length;w+=9,b+=6){d.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),x.set(a[b+0],a[b+1]),y.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),m.copy(d).add(_).add(v).divideScalar(3);let I=u(m);h(x,b+0,d,I),h(y,b+2,_,I),h(R,b+4,v,I)}})(),(function(){for(let d=0;d<a.length;d+=6){let _=a[d+0],v=a[d+2],m=a[d+4],x=Math.max(_,v,m),y=Math.min(_,v,m);x>.9&&y<.1&&(_<.2&&(a[d+0]+=1),v<.2&&(a[d+2]+=1),m<.2&&(a[d+4]+=1))}})()})(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},Oc=class r extends qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},bc=new A,Tc=new A,Du=new A,Ec=new Ji,Ga=class extends Ce{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(Ca*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){a?(c[0]=a.getX(d),c[1]=a.getX(d+1),c[2]=a.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:_,b:v,c:m}=Ec;if(_.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Ec.getNormal(Du),u[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,u[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let y=(x+1)%3,R=u[x],w=u[y],b=Ec[h[x]],I=Ec[h[y]],B=`${R}_${w}`,H=`${w}_${R}`,U=f.get(H);U?(Du.dot(U.normal)<=s&&(p.push(b.x,b.y,b.z),p.push(I.x,I.y,I.z)),f.set(H,null)):f.has(B)||f.set(B,{index0:c[x],index1:c[y],normal:Du.clone()})}}for(let d of f.values())if(d){let{index0:_,index1:v}=d;bc.fromBufferAttribute(o,_),Tc.fromBufferAttribute(o,v),p.push(bc.x,bc.y,bc.z),p.push(Tc.x,Tc.y,Tc.z)}this.setAttribute("position",new Xt(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,a;a=e||t*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new at:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,i=[],s=[],a=[],o=new A,l=new Yt;for(let p=0;p<=t;p++){let d=p/t;i[p]=this.getTangentAt(d,new A)}s[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(ae(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(ae(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(p=-p);for(let d=1;d<=t;d++)s[d].applyMatrix4(l.makeRotationAxis(i[d],p*d)),a[d].crossVectors(i[d],s[d])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Va=class extends vi{constructor(t=0,e=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){let n=e,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fc=class extends Va{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qd(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,i(a,o,f,p)},calc:function(s){let a=s*s;return r+t*s+e*a+n*(a*s)}}}var Pf=new A,If=new A,Uu=new Qd,Ou=new Qd,Fu=new Qd,Yr=class extends vi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(If.subVectors(i[0],i[1]).add(i[0]),o=If);let u=i[c%s],f=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Pf.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Pf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(l),p);_<1e-4&&(_=1),d<1e-4&&(d=_),v<1e-4&&(v=_),Uu.initNonuniformCatmullRom(o.x,u.x,f.x,l.x,d,_,v),Ou.initNonuniformCatmullRom(o.y,u.y,f.y,l.y,d,_,v),Fu.initNonuniformCatmullRom(o.z,u.z,f.z,l.z,d,_,v)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(o.x,u.x,f.x,l.x,this.tension),Ou.initCatmullRom(o.y,u.y,f.y,l.y,this.tension),Fu.initCatmullRom(o.z,u.z,f.z,l.z,this.tension));return n.set(Uu.calc(h),Ou.calc(h),Fu.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lf(r,t,e,n,i){let s=.5*(n-t),a=.5*(i-e),o=r*r;return(2*e-2*n+s+a)*(r*o)+(-3*e+3*n-2*s-a)*o+s*r+e}function Iv(r,t){let e=1-r;return e*e*t}function Lv(r,t){return 2*(1-r)*r*t}function Nv(r,t){return r*r*t}function jo(r,t,e,n){return Iv(r,t)+Lv(r,e)+Nv(r,n)}function Dv(r,t){let e=1-r;return e*e*e*t}function Uv(r,t){let e=1-r;return 3*e*e*r*t}function Ov(r,t){return 3*(1-r)*r*r*t}function Fv(r,t){return r*r*r*t}function qo(r,t,e,n,i){return Dv(r,t)+Uv(r,e)+Ov(r,n)+Fv(r,i)}var sl=class extends vi{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(qo(t,i.x,s.x,a.x,o.x),qo(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends vi{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(qo(t,i.x,s.x,a.x,o.x),qo(t,i.y,s.y,a.y,o.y),qo(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},al=class extends vi{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends vi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends vi{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(jo(t,i.x,s.x,a.x),jo(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends vi{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(jo(t,i.x,s.x,a.x),jo(t,i.y,s.y,a.y),jo(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Lf(o,l.x,c.x,h.x,u.x),Lf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}},Hc=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:Yr,CubicBezierCurve:sl,CubicBezierCurve3:Bc,EllipseCurve:Va,LineCurve:al,LineCurve3:zc,QuadraticBezierCurve:ol,QuadraticBezierCurve3:ll,SplineCurve:cl}),Gc=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*t:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Hc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},hl=class extends Gc{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new al(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new ol(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new sl(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new cl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new Va(t,e,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zr=class extends hl{constructor(t){super(t),this.uuid=Ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new hl().fromJSON(i))}return this}};function Bv(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Gm(r,0,i,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=kv(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,u=l;for(let f=e;f<i;f+=e){let p=r[f],d=r[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ul(s,a,e,o,l,c,0),a}function Gm(r,t,e,n,i){let s;if(i===t_(r,t,e,n)>0)for(let a=t;a<e;a+=n)s=Nf(a/n|0,r[a],r[a+1],s);else for(let a=e-n;a>=t;a-=n)s=Nf(a/n|0,r[a],r[a+1],s);return s&&ka(s,s.next)&&(pl(s),s=s.next),s}function ws(r,t){if(!r)return r;t||(t=r);let e,n=r;do if(e=!1,n.steiner||!ka(n,n.next)&&Je(n.prev,n,n.next)!==0)n=n.next;else{if(pl(n),n=t=n.prev,n===n.next)break;e=!0}while(e||n!==t);return t}function ul(r,t,e,n,i,s,a){if(!r)return;!a&&s&&Yv(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Hv(r,n,i,s):zv(r))t.push(l.i,r.i,c.i),pl(r),r=c.next,o=c.next;else if((r=c)===o){a?a===1?ul(r=Gv(ws(r),t),t,e,n,i,s,2):a===2&&Vv(r,t,e,n,i,s):ul(ws(r),t,e,n,i,s,1);break}}}function zv(r){let t=r.prev,e=r,n=r.next;if(Je(t,e,n)>=0)return!1;let i=t.x,s=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),f=Math.max(i,s,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&ko(i,o,s,l,a,c,d.x,d.y)&&Je(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Hv(r,t,e,n){let i=r.prev,s=r,a=r.next;if(Je(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),_=Math.max(o,l,c),v=Math.max(h,u,f),m=Gu(p,d,t,e,n),x=Gu(_,v,t,e,n),y=r.prevZ,R=r.nextZ;for(;y&&y.z>=m&&R&&R.z<=x;){if(y.x>=p&&y.x<=_&&y.y>=d&&y.y<=v&&y!==i&&y!==a&&ko(o,h,l,u,c,f,y.x,y.y)&&Je(y.prev,y,y.next)>=0||(y=y.prevZ,R.x>=p&&R.x<=_&&R.y>=d&&R.y<=v&&R!==i&&R!==a&&ko(o,h,l,u,c,f,R.x,R.y)&&Je(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=_&&y.y>=d&&y.y<=v&&y!==i&&y!==a&&ko(o,h,l,u,c,f,y.x,y.y)&&Je(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;R&&R.z<=x;){if(R.x>=p&&R.x<=_&&R.y>=d&&R.y<=v&&R!==i&&R!==a&&ko(o,h,l,u,c,f,R.x,R.y)&&Je(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function Gv(r,t){let e=r;do{let n=e.prev,i=e.next.next;!ka(n,i)&&km(n,e,e.next,i)&&dl(n,i)&&dl(i,n)&&(t.push(n.i,e.i,i.i),pl(e),pl(e.next),e=r=i),e=e.next}while(e!==r);return ws(e)}function Vv(r,t,e,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$v(a,o)){let l=Wm(a,o);return a=ws(a,a.next),l=ws(l,l.next),ul(a,t,e,n,i,s,0),void ul(l,t,e,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function kv(r,t,e,n){let i=[];for(let s=0,a=t.length;s<a;s++){let o=Gm(r,t[s]*n,s<a-1?t[s+1]*n:r.length,n,!1);o===o.next&&(o.steiner=!0),i.push(Jv(o))}i.sort(Wv);for(let s=0;s<i.length;s++)e=Xv(i[s],e);return e}function Wv(r,t){let e=r.x-t.x;return e===0&&(e=r.y-t.y,e===0)&&(e=(r.next.y-r.y)/(r.next.x-r.x)-(t.next.y-t.y)/(t.next.x-t.x)),e}function Xv(r,t){let e=jv(r,t);if(!e)return t;let n=Wm(e,r);return ws(n,n.next),ws(e,e.next)}function jv(r,t){let e=t,n=r.x,i=r.y,s,a=-1/0;if(ka(r,e))return e;do{if(ka(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>a&&(a=u,s=e.x<e.next.x?e:e.next,u===n))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;e=s;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Vm(i<c?n:a,i,l,c,i<c?a:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);dl(e,r)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&qv(s,e)))&&(s=e,h=u)}e=e.next}while(e!==o);return s}function qv(r,t){return Je(r.prev,r,t.prev)<0&&Je(t.next,r,r.next)<0}function Yv(r,t,e,n){let i=r;do i.z===0&&(i.z=Gu(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Zv(i)}function Zv(r){let t,e=1;do{let n,i=r;r=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=a}s.nextZ=null,e*=2}while(t>1);return r}function Gu(r,t,e,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-e)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Jv(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Vm(r,t,e,n,i,s,a,o){return(i-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(i-a)*(n-o)}function ko(r,t,e,n,i,s,a,o){return!(r===a&&t===o)&&Vm(r,t,e,n,i,s,a,o)}function $v(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Kv(r,t)&&(dl(r,t)&&dl(t,r)&&Qv(r,t)&&(Je(r.prev,r,t.prev)||Je(r,t.prev,t))||ka(r,t)&&Je(r.prev,r,r.next)>0&&Je(t.prev,t,t.next)>0)}function Je(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function ka(r,t){return r.x===t.x&&r.y===t.y}function km(r,t,e,n){let i=Ac(Je(r,t,e)),s=Ac(Je(r,t,n)),a=Ac(Je(e,n,r)),o=Ac(Je(e,n,t));return i!==s&&a!==o||!(i!==0||!wc(r,e,t))||!(s!==0||!wc(r,n,t))||!(a!==0||!wc(e,r,n))||!(o!==0||!wc(e,t,n))}function wc(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ac(r){return r>0?1:r<0?-1:0}function Kv(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&km(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function dl(r,t){return Je(r.prev,r,r.next)<0?Je(r,t,r.next)>=0&&Je(r,r.prev,t)>=0:Je(r,t,r.prev)<0||Je(r,r.next,t)<0}function Qv(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Wm(r,t){let e=Vu(r.i,r.x,r.y),n=Vu(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Nf(r,t,e,n){let i=Vu(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function pl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Vu(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t_(r,t,e,n){let i=0;for(let s=t,a=e-n;s<e;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var ku=class{static triangulate(t,e,n=2){return Bv(t,e,n)}},$i=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return .5*n}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Df(t),Uf(n,t);let a=t.length;e.forEach(Df);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Uf(n,e[l]);let o=ku.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Df(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Uf(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var As=class r extends Ce{constructor(t=new Zr([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,l=t.length;o<l;o++)a(t[o]);function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled===void 0||e.bevelEnabled,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:e_,y,R,w,b,I,B=!1;if(m){y=m.getSpacedPoints(h),B=!0,f=!1;let ht=!!m.isCatmullRomCurve3&&m.closed;R=m.computeFrenetFrames(h,ht),w=new A,b=new A,I=new A}f||(v=0,p=0,d=0,_=0);let H=o.extractPoints(c),U=H.shape,Q=H.holes;if(!$i.isClockWise(U)){U=U.reverse();for(let ht=0,_t=Q.length;ht<_t;ht++){let D=Q[ht];$i.isClockWise(D)&&(Q[ht]=D.reverse())}}function G(ht){let _t=10000000000000001e-36,D=ht[0];for(let ot=1;ot<=ht.length;ot++){let S=ot%ht.length,M=ht[S],L=M.x-D.x,q=M.y-D.y,W=L*L+q*q,$=Math.max(Math.abs(M.x),Math.abs(M.y),Math.abs(D.x),Math.abs(D.y));W<=_t*$*$?(ht.splice(S,1),ot--):D=M}}G(U),Q.forEach(G);let z=Q.length,J=U;for(let ht=0;ht<z;ht++){let _t=Q[ht];U=U.concat(_t)}function ut(ht,_t,D){return _t||ee("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(_t,D)}let nt=U.length;function k(ht,_t,D){let ot,S,M,L=ht.x-_t.x,q=ht.y-_t.y,W=D.x-ht.x,$=D.y-ht.y,it=L*L+q*q,O=L*$-q*W;if(Math.abs(O)>Number.EPSILON){let st=Math.sqrt(it),Mt=Math.sqrt(W*W+$*$),Tt=_t.x-q/st,dt=_t.y+L/st,ne=((D.x-$/Mt-Tt)*$-(D.y+W/Mt-dt)*W)/(L*$-q*W);ot=Tt+L*ne-ht.x,S=dt+q*ne-ht.y;let bt=ot*ot+S*S;if(bt<=2)return new at(ot,S);M=Math.sqrt(bt/2)}else{let st=!1;L>Number.EPSILON?W>Number.EPSILON&&(st=!0):L<-Number.EPSILON?W<-Number.EPSILON&&(st=!0):Math.sign(q)===Math.sign($)&&(st=!0),st?(ot=-q,S=L,M=Math.sqrt(it)):(ot=L,S=q,M=Math.sqrt(it/2))}return new at(ot/M,S/M)}let et=[];for(let ht=0,_t=J.length,D=_t-1,ot=ht+1;ht<_t;ht++,D++,ot++)D===_t&&(D=0),ot===_t&&(ot=0),et[ht]=k(J[ht],J[D],J[ot]);let gt=[],Nt,Ft,lt=et.concat();for(let ht=0,_t=z;ht<_t;ht++){let D=Q[ht];Nt=[];for(let ot=0,S=D.length,M=S-1,L=ot+1;ot<S;ot++,M++,L++)M===S&&(M=0),L===S&&(L=0),Nt[ot]=k(D[ot],D[M],D[L]);gt.push(Nt),lt=lt.concat(Nt)}if(v===0)Ft=$i.triangulateShape(J,Q);else{let ht=[],_t=[];for(let D=0;D<v;D++){let ot=D/v,S=p*Math.cos(ot*Math.PI/2),M=d*Math.sin(ot*Math.PI/2)+_;for(let L=0,q=J.length;L<q;L++){let W=ut(J[L],et[L],M);Bt(W.x,W.y,-S),ot===0&&ht.push(W)}for(let L=0,q=z;L<q;L++){let W=Q[L];Nt=gt[L];let $=[];for(let it=0,O=W.length;it<O;it++){let st=ut(W[it],Nt[it],M);Bt(st.x,st.y,-S),ot===0&&$.push(st)}ot===0&&_t.push($)}}Ft=$i.triangulateShape(ht,_t)}let xt=Ft.length,Rt=d+_;for(let ht=0;ht<nt;ht++){let _t=f?ut(U[ht],lt[ht],Rt):U[ht];B?(b.copy(R.normals[0]).multiplyScalar(_t.x),w.copy(R.binormals[0]).multiplyScalar(_t.y),I.copy(y[0]).add(b).add(w),Bt(I.x,I.y,I.z)):Bt(_t.x,_t.y,0)}for(let ht=1;ht<=h;ht++)for(let _t=0;_t<nt;_t++){let D=f?ut(U[_t],lt[_t],Rt):U[_t];B?(b.copy(R.normals[ht]).multiplyScalar(D.x),w.copy(R.binormals[ht]).multiplyScalar(D.y),I.copy(y[ht]).add(b).add(w),Bt(I.x,I.y,I.z)):Bt(D.x,D.y,u/h*ht)}for(let ht=v-1;ht>=0;ht--){let _t=ht/v,D=p*Math.cos(_t*Math.PI/2),ot=d*Math.sin(_t*Math.PI/2)+_;for(let S=0,M=J.length;S<M;S++){let L=ut(J[S],et[S],ot);Bt(L.x,L.y,u+D)}for(let S=0,M=Q.length;S<M;S++){let L=Q[S];Nt=gt[S];for(let q=0,W=L.length;q<W;q++){let $=ut(L[q],Nt[q],ot);B?Bt($.x,$.y+y[h-1].y,y[h-1].x+D):Bt($.x,$.y,u+D)}}}function St(ht,_t){let D=ht.length;for(;--D>=0;){let ot=D,S=D-1;S<0&&(S=ht.length-1);for(let M=0,L=h+2*v;M<L;M++){let q=nt*M,W=nt*(M+1);Gt(_t+ot+q,_t+S+q,_t+S+W,_t+ot+W)}}}function Bt(ht,_t,D){l.push(ht),l.push(_t),l.push(D)}function j(ht,_t,D){$t(ht),$t(_t),$t(D);let ot=i.length/3,S=x.generateTopUV(n,i,ot-3,ot-2,ot-1);mt(S[0]),mt(S[1]),mt(S[2])}function Gt(ht,_t,D,ot){$t(ht),$t(_t),$t(ot),$t(_t),$t(D),$t(ot);let S=i.length/3,M=x.generateSideWallUV(n,i,S-6,S-3,S-2,S-1);mt(M[0]),mt(M[1]),mt(M[3]),mt(M[1]),mt(M[2]),mt(M[3])}function $t(ht){i.push(l[3*ht+0]),i.push(l[3*ht+1]),i.push(l[3*ht+2])}function mt(ht){s.push(ht.x),s.push(ht.y)}(function(){let ht=i.length/3;if(f){let _t=0,D=nt*_t;for(let ot=0;ot<xt;ot++){let S=Ft[ot];j(S[2]+D,S[1]+D,S[0]+D)}_t=h+2*v,D=nt*_t;for(let ot=0;ot<xt;ot++){let S=Ft[ot];j(S[0]+D,S[1]+D,S[2]+D)}}else{for(let _t=0;_t<xt;_t++){let D=Ft[_t];j(D[2],D[1],D[0])}for(let _t=0;_t<xt;_t++){let D=Ft[_t];j(D[0]+nt*h,D[1]+nt*h,D[2]+nt*h)}}n.addGroup(ht,i.length/3-ht,0)})(),(function(){let ht=i.length/3,_t=0;St(J,_t),_t+=J.length;for(let D=0,ot=Q.length;D<ot;D++){let S=Q[D];St(S,_t),_t+=S.length}n.addGroup(ht,i.length/3-ht,1)})()}this.setAttribute("position",new Xt(i,3)),this.setAttribute("uv",new Xt(s,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return n_(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,e){let n=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Hc[i.type]().fromJSON(i)),new r(n,t.options)}},e_={generateTopUV:function(r,t,e,n,i){let s=t[3*e],a=t[3*e+1],o=t[3*n],l=t[3*n+1],c=t[3*i],h=t[3*i+1];return[new at(s,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(r,t,e,n,i,s){let a=t[3*e],o=t[3*e+1],l=t[3*e+2],c=t[3*n],h=t[3*n+1],u=t[3*n+2],f=t[3*i],p=t[3*i+1],d=t[3*i+2],_=t[3*s],v=t[3*s+1],m=t[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-u),new at(f,1-d),new at(_,1-m)]:[new at(o,1-l),new at(h,1-u),new at(p,1-d),new at(v,1-m)]}};function n_(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vc=class r extends qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Wa=class r extends Ce{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new A,f=new at,p=new A,d=new A,_=new A,v=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:v=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=1*m,p.y=-v,p.z=0*m,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:v=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=1*m,p.y=-v,p.z=0*m,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(d)}for(let x=0;x<=e;x++){let y=n+x*h*i,R=Math.sin(y),w=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*R,u.y=t[b].y,u.z=t[b].x*w,a.push(u.x,u.y,u.z),f.x=x/e,f.y=b/(t.length-1),o.push(f.x,f.y);let I=l[3*b+0]*R,B=l[3*b+1],H=l[3*b+0]*w;c.push(I,B,H)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){let R=y+x*t.length,w=R,b=R+t.length,I=R+t.length+1,B=R+1;s.push(w,b,B),s.push(I,B,b)}this.setIndex(s),this.setAttribute("position",new Xt(a,3)),this.setAttribute("uv",new Xt(o,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},kc=class r extends qr{constructor(t=1,e=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},_i=class r extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,p=[],d=[],_=[],v=[];for(let m=0;m<h;m++){let x=m*f-a;for(let y=0;y<c;y++){let R=y*u-s;d.push(R,-x,0),_.push(0,0,1),v.push(y/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let y=x+c*m,R=x+c*(m+1),w=x+1+c*(m+1),b=x+1+c*m;p.push(y,R,b),p.push(R,w,b)}this.setIndex(p),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Xa=class r extends Ce{constructor(t=.5,e=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/(i=Math.max(1,i)),p=new A,d=new at;for(let _=0;_<=i;_++){for(let v=0;v<=n;v++){let m=s+v/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,h.push(d.x,d.y)}u+=f}for(let _=0;_<i;_++){let v=_*(n+1);for(let m=0;m<n;m++){let x=m+v,y=x,R=x+n+1,w=x+n+2,b=x+1;o.push(y,R,b),o.push(R,w,b)}}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Wc=class r extends Ce{constructor(t=new Zr([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;$i.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,m=d.length;v<m;v++){let x=d[v];$i.isClockWise(x)===!0&&(d[v]=x.reverse())}let _=$i.triangulateShape(p,d);for(let v=0,m=d.length;v<m;v++){let x=d[v];p=p.concat(x)}for(let v=0,m=p.length;v<m;v++){let x=p[v];i.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let v=0,m=_.length;v<m;v++){let x=_[v],y=x[0]+u,R=x[1]+u,w=x[2]+u;n.push(y,R,w),l+=3}}this.setIndex(n),this.setAttribute("position",new Xt(i,3)),this.setAttribute("normal",new Xt(s,3)),this.setAttribute("uv",new Xt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return i_(this.parameters.shapes,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let a=e[t.shapes[i]];n.push(a)}return new r(n,t.curveSegments)}};function i_(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var Ti=class r extends Ce{constructor(t=1,e=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,f=new A,p=[],d=[],_=[],v=[];for(let m=0;m<=n;m++){let x=[],y=m/n,R=a+y*o,w=t*Math.cos(R),b=Math.sqrt(t*t-w*w),I=0;m===0&&a===0?I=.5/e:m===n&&l===Math.PI&&(I=-.5/e);for(let B=0;B<=e;B++){let H=B/e,U=i+H*s;u.x=-b*Math.cos(U),u.y=w,u.z=b*Math.sin(U),d.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),v.push(H+I,1-y),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let y=h[m][x+1],R=h[m][x],w=h[m+1][x],b=h[m+1][x+1];(m!==0||a>0)&&p.push(y,R,b),(m!==n-1||l<Math.PI)&&p.push(R,w,b)}this.setIndex(p),this.setAttribute("position",new Xt(d,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Xc=class r extends qr{constructor(t=1,e=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},jc=class r extends Ce{constructor(t=1,e=.4,n=12,i=48,s=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new A,p=new A,d=new A;for(let _=0;_<=n;_++){let v=a+_/n*o;for(let m=0;m<=i;m++){let x=m/i*s;p.x=(t+e*Math.cos(v))*Math.cos(x),p.y=(t+e*Math.cos(v))*Math.sin(x),p.z=e*Math.sin(v),c.push(p.x,p.y,p.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(m/i),u.push(_/n)}}for(let _=1;_<=n;_++)for(let v=1;v<=i;v++){let m=(i+1)*_+v-1,x=(i+1)*(_-1)+v-1,y=(i+1)*(_-1)+v,R=(i+1)*_+v;l.push(m,x,R),l.push(x,y,R)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},qc=class r extends Ce{constructor(t=1,e=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new A,f=new A,p=new A,d=new A,_=new A,v=new A,m=new A;for(let y=0;y<=n;++y){let R=y/n*s*Math.PI*2;x(R,s,a,t,p),x(R+.01,s,a,t,d),v.subVectors(d,p),m.addVectors(d,p),_.crossVectors(v,m),m.crossVectors(_,v),_.normalize(),m.normalize();for(let w=0;w<=i;++w){let b=w/i*Math.PI*2,I=-e*Math.cos(b),B=e*Math.sin(b);u.x=p.x+(I*m.x+B*_.x),u.y=p.y+(I*m.y+B*_.y),u.z=p.z+(I*m.z+B*_.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(w/i)}}for(let y=1;y<=n;y++)for(let R=1;R<=i;R++){let w=(i+1)*(y-1)+(R-1),b=(i+1)*y+(R-1),I=(i+1)*y+R,B=(i+1)*(y-1)+R;o.push(w,b,B),o.push(b,I,B)}function x(y,R,w,b,I){let B=Math.cos(y),H=Math.sin(y),U=w/R*y,Q=Math.cos(U);I.x=b*(2+Q)*.5*B,I.y=b*(2+Q)*H*.5,I.z=b*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Yc=class r extends Ce{constructor(t=new ll(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new at,h=new A,u=[],f=[],p=[],d=[];function _(v){h=t.getPointAt(v/e,h);let m=a.normals[v],x=a.binormals[v];for(let y=0;y<=i;y++){let R=y/i*Math.PI*2,w=Math.sin(R),b=-Math.cos(R);l.x=b*m.x+w*x.x,l.y=b*m.y+w*x.y,l.z=b*m.z+w*x.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<e;v++)_(v);_(s===!1?e:0),(function(){for(let v=0;v<=e;v++)for(let m=0;m<=i;m++)c.x=v/e,c.y=m/i,p.push(c.x,c.y)})(),(function(){for(let v=1;v<=e;v++)for(let m=1;m<=i;m++){let x=(i+1)*(v-1)+(m-1),y=(i+1)*v+(m-1),R=(i+1)*v+m,w=(i+1)*(v-1)+m;d.push(x,y,w),d.push(y,R,w)}})()})(),this.setIndex(d),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Hc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ja=class extends Ce{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,i=new A,s=new A;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start;for(let p=f,d=f+u.count;p<d;p+=3)for(let _=0;_<3;_++){let v=o.getX(p+_),m=o.getX(p+(_+1)%3);i.fromBufferAttribute(a,v),s.fromBufferAttribute(a,m),Of(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Of(i,s,n)===!0&&(e.push(i.x,i.y,i.z),e.push(s.x,s.y,s.z))}}this.setAttribute("position",new Xt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Of(r,t,e){let n=`${r.x},${r.y},${r.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${r.x},${r.y},${r.z}`;return e.has(n)!==!0&&e.has(i)!==!0&&(e.add(n),e.add(i),!0)}var QS=Object.freeze({__proto__:null,BoxGeometry:zn,CapsuleGeometry:Es,CircleGeometry:Mr,ConeGeometry:Uc,CylinderGeometry:Sr,DodecahedronGeometry:Oc,EdgesGeometry:Ga,ExtrudeGeometry:As,IcosahedronGeometry:Vc,LatheGeometry:Wa,OctahedronGeometry:kc,PlaneGeometry:_i,PolyhedronGeometry:qr,RingGeometry:Xa,ShapeGeometry:Wc,SphereGeometry:Ti,TetrahedronGeometry:Xc,TorusGeometry:jc,TorusKnotGeometry:qc,TubeGeometry:Yc,WireframeGeometry:ja}),fl=class extends Qi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ct(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ns(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Ff(i))i.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ff(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Hn(r){let t={};for(let e=0;e<r.length;e++){let n=Ns(r[e]);for(let i in n)t[i]=n[i]}return t}function Ff(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function r_(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function tp(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Ri={clone:Ns,merge:Hn},s_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s_,this.fragmentShader=a_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=r_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(i.value);break;case"v2":this.uniforms[n].value=new at().fromArray(i.value);break;case"v3":this.uniforms[n].value=new A().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qa=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Jr=class extends Qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zc=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wa(r,t){return r&&r.constructor!==t?typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r):r}function Rc(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var $r=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$c=class extends $r{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=t,l=2*n-e;break;case 2402:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=.5*(n-e),h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(i-e),_=d*d,v=_*d,m=-f*v+2*f*_-f*d,x=(1+f)*v+(-1.5-2*f)*_+(-.5+f)*d+1,y=(-1-p)*v+(1.5+p)*_+.5*d,R=p*v-p*_;for(let w=0;w!==o;++w)s[w]=m*a[h+w]+x*a[c+w]+y*a[l+w]+R*a[u+w];return s}},Kc=class extends $r{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},Qc=class extends $r{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},th=class extends $r{interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(i-e),_=1-d;for(let v=0;v!==o;++v)s[v]=a[c+v]*_+a[l+v]*d;return s}let f=2*o,p=t-1;for(let d=0;d!==o;++d){let _=a[c+d],v=a[l+d],m=p*f+2*d,x=u[m],y=u[m+1],R=t*f+2*d,w=h[R],b=h[R+1],I=l_(n,e,x,w,i);s[d]=Xm(I,_,y,b,v)}return s}};function Xm(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function o_(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function l_(r,t,e,n,i){let s=(r-t)/(i-t);for(let a=0;a<8;a++){let o=Xm(s,t,e,n,i)-r;if(Math.abs(o)<1e-10)break;let l=o_(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var mi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Rc(t.settings)&&(n.settings={inTangents:wa(t.settings.inTangents,Array),outTangents:wa(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new th(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(t===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Rc(this.settings)&&(Bf(this.settings.inTangents,t),Bf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Rc(this.settings)&&(zf(this.settings.inTangents,t),zf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Z0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o];if(c!==t[o+1]&&(o!==1||c!==t[0]))if(i)l=!0;else{let h=o*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let d=e[h+p];if(d!==e[u+p]||d!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=new this.constructor(this.name,t,e);return n.createInterpolant=this.createInterpolant,Rc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Bf(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function zf(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}mi.prototype.ValueTypeName="",mi.prototype.TimeBufferType=Float32Array,mi.prototype.ValueBufferType=Float32Array,mi.prototype.DefaultInterpolation=2301;var Wr=class extends mi{constructor(t,e,n){super(t,e,n)}};Wr.prototype.ValueTypeName="bool",Wr.prototype.ValueBufferType=Array,Wr.prototype.DefaultInterpolation=2300,Wr.prototype.InterpolantFactoryMethodLinear=void 0,Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends mi{constructor(t,e,n,i){super(t,e,n,i)}};eh.prototype.ValueTypeName="color";var nh=class extends mi{constructor(t,e,n,i){super(t,e,n,i)}};nh.prototype.ValueTypeName="number";var ih=class extends $r{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)qe.slerpFlat(s,0,a,c-o,a,c,l);return s}},ml=class extends mi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}};ml.prototype.ValueTypeName="quaternion",ml.prototype.InterpolantFactoryMethodSmooth=void 0;var Xr=class extends mi{constructor(t,e,n){super(t,e,n)}};Xr.prototype.ValueTypeName="string",Xr.prototype.ValueBufferType=Array,Xr.prototype.DefaultInterpolation=2300,Xr.prototype.InterpolantFactoryMethodLinear=void 0,Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends mi{constructor(t,e,n,i){super(t,e,n,i)}};rh.prototype.ValueTypeName="vector";var sh=class{constructor(t,e,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jm=new sh,ah=class{constructor(t){this.manager=t!==void 0?t:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},gl=class extends Ya{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bu=new Yt,Hf=new A,Gf=new A,vl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bu,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===2001||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Bu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cc=new A,Pc=new qe,Zi=new A,Za=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cc,Pc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Pc,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Cc,Pc,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,Pc,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},kr=new A,Vf=new at,kf=new at,Fn=class extends Za{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=2*La*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(.5*Ca*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return 2*La*Math.atan(Math.tan(.5*Ca*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(kr.x,kr.y).multiplyScalar(-t/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kr.x,kr.y).multiplyScalar(-t/kr.z)}getViewSize(t,e){return this.getViewBounds(t,Vf,kf),e.subVectors(kf,Vf)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(.5*Ca*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wu=class extends vl{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0}},Kr=class extends Ya{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wu}get power(){return 4*this.intensity*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Rs=class extends Za{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xu=class extends vl{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_l=class extends Ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yl=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var tb=new Yt,eb=new Yt,nb=new Yt;var Ja=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Fn(-90,1,t,e);i.layers=this.layers,this.add(i);let s=new Fn(-90,1,t,e);s.layers=this.layers,this.add(s);let a=new Fn(-90,1,t,e);a.layers=this.layers,this.add(a);let o=new Fn(-90,1,t,e);o.layers=this.layers,this.add(o);let l=new Fn(-90,1,t,e);l.layers=this.layers,this.add(l);let c=new Fn(-90,1,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(t!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;v=t.isWebGLRenderer===!0?t.state.buffers.depth.getReversed():t.reversedDepthBuffer,t.setRenderTarget(n,0,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},oh=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},xl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=c_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function c_(){this._document.hidden===!1&&this.reset()}var ib=new A,rb=new qe,sb=new A,ab=new A,ob=new A;var lb=new A,cb=new qe,hb=new A,ub=new A;var h_=new RegExp("[\\[\\]\\.:\\/]","g"),ep="[^\\[\\]\\.:\\/]",u_="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",d_=/((?:WC+[\/:])*)/.source.replace("WC",ep),p_=/(WCOD+)?/.source.replace("WCOD",u_),f_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ep),m_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ep),g_=new RegExp("^"+d_+p_+f_+m_+"$"),v_=["material","materials","bones","map"],ju=class{constructor(t,e,n){let i=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h_,"")}static parseTrackName(t){let e=g_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);v_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void te("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material)return void ee("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void ee("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[n]===void 0)return void ee("PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[n]}if(c!==void 0){if(t[c]===void 0)return void ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}let a=t[i];if(a===void 0)return void ee("PropertyBinding: Trying to update property for track: "+e.nodeName+"."+i+" but it wasn't found.",t);let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry)return void ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=ju,ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray],ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var db=new Float32Array(1);var Qr=class extends Fa{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Wf=new Yt,Ml=class{constructor(t,e,n=0,i=1/0){this.ray=new jr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(t,e=!0,n=[]){return qu(t,this,n,e),n.sort(Xf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)qu(t[i],this,n,e);return n.sort(Xf),n}};function Xf(r,t){return r.distance-t.distance}function qu(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)qu(s[a],t,e,!0)}}var op=class op{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};op.prototype.isMatrix2=!0;var Yu=op,pb=new at;var jf=new A,Ic=new A,Aa=new A,Ra=new A,zu=new A,__=new A,y_=new A,Sl=class{constructor(t=new A,e=new A){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){jf.subVectors(t,this.start),Ic.subVectors(this.end,this.start);let n=Ic.dot(Ic);if(n===0)return 0;let i=Ic.dot(jf)/n;return e&&(i=ae(i,0,1)),i}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=__,n=y_){let i=10000000000000001e-32,s,a,o=this.start,l=t.start,c=this.end,h=t.end;Aa.subVectors(c,o),Ra.subVectors(h,l),zu.subVectors(o,l);let u=Aa.dot(Aa),f=Ra.dot(Ra),p=Ra.dot(zu);if(u<=i&&f<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=i)s=0,a=p/f,a=ae(a,0,1);else{let d=Aa.dot(zu);if(f<=i)a=0,s=ae(-d/u,0,1);else{let _=Aa.dot(Ra),v=u*f-_*_;s=v!==0?ae((_*p-d*f)/v,0,1):0,a=(_*s+p)/f,a<0?(a=0,s=ae(-d/u,0,1)):a>1&&(a=1,s=ae((_-d)/u,0,1))}}return e.copy(o).addScaledVector(Aa,s),n.copy(l).addScaledVector(Ra,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},fb=new A;var mb=new A,gb=new Yt,vb=new Yt;var _b=new A,yb=new Ct,xb=new Ct;var Mb=new A,Sb=new A,bb=new A;var Tb=new A,Eb=new Za;var wb=new Rn;var Ab=new A;function np(r,t,e,n){let i=x_(n);switch(e){case 1021:return r*t;case 1028:case 1029:return r*t/i.components*i.byteLength;case 1030:case 1031:return r*t*2/i.components*i.byteLength;case 1022:return r*t*3/i.components*i.byteLength;case 1023:case 1033:return r*t*4/i.components*i.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(r,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(r,8)*Math.max(t,8)/2;case 37809:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(r/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(r/4)*Math.ceil(t/4)*8}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x_(r){switch(r){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pg(){let r=null,t=!1,e=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function E_(r){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(e){e.isInterleavedBufferAttribute&&(e=e.data);let n=t.get(e);n&&(r.deleteBuffer(n.buffer),t.delete(e))},update:function(e,n){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let s=t.get(e);return void((!s||s.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version}))}let i=t.get(e);if(i===void 0)t.set(e,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=r.HALF_FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(e,n));else if(i.version<e.version){if(i.size!==e.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,f)=>u.start-f.start);let h=0;for(let u=1;u<c.length;u++){let f=c[h],p=c[u];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,f=c.length;u<f;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,e,n),i.version=e.version}}}}var w_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A_=`#ifdef USE_ALPHAHASH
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
#endif`,R_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L_=`#ifdef USE_AOMAP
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
#endif`,N_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D_=`#ifdef USE_BATCHING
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
#endif`,U_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z_=`#ifdef USE_IRIDESCENCE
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
#endif`,H_=`#ifdef USE_BUMPMAP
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z_=`#define PI 3.141592653589793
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
} // validated`,J_=`vec3 transformedNormal = objectNormal;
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
#endif`,$_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",ny=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dy=`#ifdef USE_GRADIENTMAP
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
}`,py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gy=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,vy=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sy=`PhysicalMaterial material;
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
#endif`,by=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ty=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,wy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ay=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uy=`#if defined( USE_POINTS_UV )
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
#endif`,Oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,By=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gy=`#ifdef USE_MORPHTARGETS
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
#endif`,Vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yy=`#ifdef USE_NORMALMAP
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
#endif`,Zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hx=`float getShadowMask() {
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Dx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,kx=`#define MATCAP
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
}`,Wx=`#define MATCAP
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
}`,Xx=`#define NORMAL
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
}`,jx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,Zx=`#define STANDARD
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
}`,Jx=`#define STANDARD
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
}`,$x=`#define TOON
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
}`,Kx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,de={alphahash_fragment:w_,alphahash_pars_fragment:A_,alphamap_fragment:R_,alphamap_pars_fragment:C_,alphatest_fragment:P_,alphatest_pars_fragment:I_,aomap_fragment:L_,aomap_pars_fragment:N_,batching_pars_vertex:D_,batching_vertex:U_,begin_vertex:O_,beginnormal_vertex:F_,bsdfs:B_,iridescence_fragment:z_,bumpmap_pars_fragment:H_,clipping_planes_fragment:G_,clipping_planes_pars_fragment:V_,clipping_planes_pars_vertex:k_,clipping_planes_vertex:W_,color_fragment:X_,color_pars_fragment:j_,color_pars_vertex:q_,color_vertex:Y_,common:Z_,defaultnormal_vertex:J_,displacementmap_pars_vertex:$_,displacementmap_vertex:K_,emissivemap_fragment:Q_,emissivemap_pars_fragment:ty,colorspace_fragment:ey,colorspace_pars_fragment:ny,envmap_fragment:iy,envmap_common_pars_fragment:ry,envmap_pars_fragment:sy,envmap_pars_vertex:ay,envmap_physical_pars_fragment:vy,envmap_vertex:oy,fog_vertex:ly,fog_pars_vertex:cy,fog_fragment:hy,fog_pars_fragment:uy,gradientmap_pars_fragment:dy,lightmap_pars_fragment:py,lights_lambert_fragment:fy,lights_lambert_pars_fragment:my,lights_pars_begin:gy,lights_toon_fragment:_y,lights_toon_pars_fragment:yy,lights_phong_fragment:xy,lights_phong_pars_fragment:My,lights_physical_fragment:Sy,lights_physical_pars_fragment:by,lights_fragment_begin:Ty,lights_fragment_maps:Ey,lights_fragment_end:wy,lightprobes_pars_fragment:Ay,logdepthbuf_fragment:Ry,logdepthbuf_pars_fragment:Cy,logdepthbuf_pars_vertex:Py,logdepthbuf_vertex:Iy,map_fragment:Ly,map_pars_fragment:Ny,map_particle_fragment:Dy,map_particle_pars_fragment:Uy,metalnessmap_fragment:Oy,metalnessmap_pars_fragment:Fy,morphinstance_vertex:By,morphcolor_vertex:zy,morphnormal_vertex:Hy,morphtarget_pars_vertex:Gy,morphtarget_vertex:Vy,normal_fragment_begin:ky,normal_fragment_maps:Wy,normal_pars_fragment:Xy,normal_pars_vertex:jy,normal_vertex:qy,normalmap_pars_fragment:Yy,clearcoat_normal_fragment_begin:Zy,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:$y,iridescence_pars_fragment:Ky,opaque_fragment:Qy,packing:tx,premultiplied_alpha_fragment:ex,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:rx,roughnessmap_fragment:sx,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:lx,shadowmap_vertex:cx,shadowmask_pars_fragment:hx,skinbase_vertex:ux,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:fx,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:vx,tonemapping_pars_fragment:_x,transmission_fragment:yx,transmission_pars_fragment:xx,uv_pars_fragment:Mx,uv_pars_vertex:Sx,uv_vertex:bx,worldpos_vertex:Tx,background_vert:Ex,background_frag:wx,backgroundCube_vert:Ax,backgroundCube_frag:Rx,cube_vert:Cx,cube_frag:Px,depth_vert:Ix,depth_frag:Lx,distance_vert:Nx,distance_frag:Dx,equirect_vert:Ux,equirect_frag:Ox,linedashed_vert:Fx,linedashed_frag:Bx,meshbasic_vert:zx,meshbasic_frag:Hx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:kx,meshmatcap_frag:Wx,meshnormal_vert:Xx,meshnormal_frag:jx,meshphong_vert:qx,meshphong_frag:Yx,meshphysical_vert:Zx,meshphysical_frag:Jx,meshtoon_vert:$x,meshtoon_frag:Kx,points_vert:Qx,points_frag:t1,shadow_vert:e1,shadow_frag:n1,sprite_vert:i1,sprite_frag:r1},At={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Zn={basic:{uniforms:Hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Hn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Hn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Hn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ct(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Hn([At.points,At.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Hn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Hn([At.common,At.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Hn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Hn([At.sprite,At.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Hn([At.common,At.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Hn([At.lights,At.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Zn.physical={uniforms:Hn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Sh={r:0,b:0,g:0},s1=new Yt,fg=new re;function a1(r,t,e,n,i,s){let a=new Ct(0),o,l,c=i===!0?0:1,h=null,u=0,f=null;function p(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let m=_.backgroundBlurriness>0;v=t.get(v,m)}return v}function d(_,v){_.getRGB(Sh,tp(r)),e.buffers.color.setClear(Sh.r,Sh.g,Sh.b,v,s)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:function(_){let v=!1,m=p(_);m===null?d(a,c):m&&m.isColor&&(d(m,1),v=!0);let x=r.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(_,v){let m=p(v);m&&m.isCubeTexture?(l===void 0&&(l=new ve(new zn(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Ns(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(fg),l.material.toneMapped=me.getTransfer(m.colorSpace)!==Ie,h===m&&u===m.version&&f===r.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,f=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new ve(new _i(2,2),new ze({name:"BackgroundMaterial",uniforms:Ns(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=me.getTransfer(m.colorSpace)!==Ie,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&f===r.toneMapping||(o.material.needsUpdate=!0,h=m,u=m.version,f=r.toneMapping),o.layers.enableAll(),_.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function o1(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(m){return r.bindVertexArray(m)}function l(m){return r.deleteVertexArray(m)}function c(m){let x=[],y=[],R=[];for(let w=0;w<e;w++)x[w]=0,y[w]=0,R[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:R,object:m,attributes:{},index:null}}function h(){let m=s.newAttributes;for(let x=0,y=m.length;x<y;x++)m[x]=0}function u(m){f(m,0)}function f(m,x){let y=s.newAttributes,R=s.enabledAttributes,w=s.attributeDivisors;y[m]=1,R[m]===0&&(r.enableVertexAttribArray(m),R[m]=1),w[m]!==x&&(r.vertexAttribDivisor(m,x),w[m]=x)}function p(){let m=s.newAttributes,x=s.enabledAttributes;for(let y=0,R=x.length;y<R;y++)x[y]!==m[y]&&(r.disableVertexAttribArray(y),x[y]=0)}function d(m,x,y,R,w,b,I){I===!0?r.vertexAttribIPointer(m,x,y,w,b):r.vertexAttribPointer(m,x,y,R,w,b)}function _(){v(),a=!0,s!==i&&(s=i,o(s.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(m,x,y,R,w){let b=!1,I=(function(B,H,U,Q){let G=Q.wireframe===!0,z=n[H.id];z===void 0&&(z={},n[H.id]=z);let J=B.isInstancedMesh===!0?B.id:0,ut=z[J];ut===void 0&&(ut={},z[J]=ut);let nt=ut[U.id];nt===void 0&&(nt={},ut[U.id]=nt);let k=nt[G];return k===void 0&&(k=c(r.createVertexArray()),nt[G]=k),k})(m,R,y,x);s!==I&&(s=I,o(s.object)),b=(function(B,H,U,Q){let G=s.attributes,z=H.attributes,J=0,ut=U.getAttributes();for(let nt in ut)if(ut[nt].location>=0){let k=G[nt],et=z[nt];if(et===void 0&&(nt==="instanceMatrix"&&B.instanceMatrix&&(et=B.instanceMatrix),nt==="instanceColor"&&B.instanceColor&&(et=B.instanceColor)),k===void 0||k.attribute!==et||et&&k.data!==et.data)return!0;J++}return s.attributesNum!==J||s.index!==Q})(m,R,y,w),b&&(function(B,H,U,Q){let G={},z=H.attributes,J=0,ut=U.getAttributes();for(let nt in ut)if(ut[nt].location>=0){let k=z[nt];k===void 0&&(nt==="instanceMatrix"&&B.instanceMatrix&&(k=B.instanceMatrix),nt==="instanceColor"&&B.instanceColor&&(k=B.instanceColor));let et={};et.attribute=k,k&&k.data&&(et.data=k.data),G[nt]=et,J++}s.attributes=G,s.attributesNum=J,s.index=Q})(m,R,y,w),w!==null&&t.update(w,r.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(B,H,U,Q){h();let G=Q.attributes,z=U.getAttributes(),J=H.defaultAttributeValues;for(let ut in z){let nt=z[ut];if(nt.location>=0){let k=G[ut];if(k===void 0&&(ut==="instanceMatrix"&&B.instanceMatrix&&(k=B.instanceMatrix),ut==="instanceColor"&&B.instanceColor&&(k=B.instanceColor)),k!==void 0){let et=k.normalized,gt=k.itemSize,Nt=t.get(k);if(Nt===void 0)continue;let Ft=Nt.buffer,lt=Nt.type,xt=Nt.bytesPerElement,Rt=lt===r.INT||lt===r.UNSIGNED_INT||k.gpuType===sd;if(k.isInterleavedBufferAttribute){let St=k.data,Bt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,j=k.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Gt=0;Gt<nt.locationSize;Gt++)f(nt.location+Gt,St.meshPerAttribute);B.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Gt=0;Gt<nt.locationSize;Gt++)u(nt.location+Gt);r.bindBuffer(r.ARRAY_BUFFER,Ft);for(let Gt=0;Gt<nt.locationSize;Gt++)d(nt.location+Gt,gt/nt.locationSize,lt,et,Bt*xt,(j+gt/nt.locationSize*Gt)*xt,Rt)}else{if(k.isInstancedBufferAttribute){for(let St=0;St<nt.locationSize;St++)f(nt.location+St,k.meshPerAttribute);B.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let St=0;St<nt.locationSize;St++)u(nt.location+St);r.bindBuffer(r.ARRAY_BUFFER,Ft);for(let St=0;St<nt.locationSize;St++)d(nt.location+St,gt/nt.locationSize,lt,et,gt*xt,gt/nt.locationSize*St*xt,Rt)}}else if(J!==void 0){let et=J[ut];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(nt.location,et);break;case 3:r.vertexAttrib3fv(nt.location,et);break;case 4:r.vertexAttrib4fv(nt.location,et);break;default:r.vertexAttrib1fv(nt.location,et)}}}}p()})(m,x,y,R),w!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))},reset:_,resetDefaultState:v,dispose:function(){_();for(let m in n){let x=n[m];for(let y in x){let R=x[y];for(let w in R){let b=R[w];for(let I in b)l(b[I].object),delete b[I];delete R[w]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let x=n[m.id];for(let y in x){let R=x[y];for(let w in R){let b=R[w];for(let I in b)l(b[I].object),delete b[I];delete R[w]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let x in n){let y=n[x],R=m.isInstancedMesh===!0?m.id:0,w=y[R];if(w!==void 0){for(let b in w){let I=w[b];for(let B in I)l(I[B].object),delete I[B];delete w[b]}delete y[R],Object.keys(y).length===0&&delete n[x]}}},releaseStatesOfProgram:function(m){for(let x in n){let y=n[x];for(let R in y){let w=y[R];if(w[m.id]===void 0)continue;let b=w[m.id];for(let I in b)l(b[I].object),delete b[I];delete w[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function l1(r,t,e){let n;this.setMode=function(i){n=i},this.render=function(i,s){r.drawArrays(n,i,s),e.update(s,n,1)},this.renderInstances=function(i,s,a){a!==0&&(r.drawArraysInstanced(n,i,s,a),e.update(s,n,a))},this.renderMultiDraw=function(i,s,a){if(a===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,i,0,s,0,a);let o=0;for(let l=0;l<a;l++)o+=s[l];e.update(o,n,1)}}function c1(r,t,e,n){let i;function s(h){if(h==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=s(a);o!==a&&(te("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&l===!1;return e.reversedDepthBuffer===!0&&l===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&l===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(h){return h===wr||n.convert(h)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==Fi&&h!==Er&&!u&&n.convert(h)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:r.getParameter(r.MAX_SAMPLES),samples:r.getParameter(r.SAMPLES)}}function h1(r){let t=this,e=null,n=0,i=!1,s=!1,a=new Oi,o=new re,l={value:null,needsUpdate:!1};function c(h,u,f,p){let d=h!==null?h.length:0,_=null;if(d!==0){if(_=l.value,p!==!0||_===null){let v=f+4*d,m=u.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<v)&&(_=new Float32Array(v));for(let x=0,y=f;x!==d;++x,y+=4)a.copy(h[x]).applyMatrix4(m,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=d,t.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=c(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,d=h.clipIntersection,_=h.clipShadows,v=r.get(h);if(!i||p===null||p.length===0||s&&!_)s?c(null):(function(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0})();else{let m=s?0:n,x=4*m,y=v.clippingState||null;l.value=y,y=c(p,u,x,f);for(let R=0;R!==x;++R)y[R]=e[R];v.clippingState=y,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}fg.set(-1,0,0,0,1,0,0,0,1);var Ol=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new nl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zn(5,5,5),s=new ze({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:br});s.uniforms.tEquirect.value=e;let a=new ve(i,s),o=e.minFilter;return e.minFilter===es&&(e.minFilter=Ai),new Ja(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}};var u1=new A,d1=new Ct,Th=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ja(1,10,null),this._boxMesh=new ve(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:a=256,position:o=u1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(d1));let v=new Ja(n,i,h);return v.position.copy(o),v.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(256,Jd(t))}_fromTexture(t,e){t.mapping===Il||t.mapping===to?this._setSize(t.image.length===0?256:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=qm(t,!1,!1),n=Math.log2(t)-3;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Il||t.mapping===to?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ym()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=p1(),this._integrationMaterial=f1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/16);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-3)s.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m1());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}};function qm(r,t,e){return new Ol(r,{minFilter:es,generateMipmaps:t,type:xn,colorSpace:xh,depthBuffer:e})}function Fl(r,t,e){return new ze({name:r,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:Cn,blending:br,depthTest:!1,depthWrite:!1})}function p1(){return Fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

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
	`)}function f1(){return Fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function m1(){return Fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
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
	`)}function Ym(){return Fl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zm(){return Fl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g1(r){let t=new WeakMap,e=new WeakMap,n=null;function i(o,l){return l===hh?o.mapping=Il:l===uh&&(o.mapping=to),o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===hh||h===uh,f=h===Il||h===to;if(u||f){let p=e.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new Th(r)),p=u?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),p.texture;if(p!==void 0)return p.texture;{let _=c.image;return u&&_&&_.height>0||f&&_&&(function(v){let m=0,x=6;for(let y=0;y<x;y++)v[y]!==void 0&&m++;return m===x})(_)?(n===null&&(n=new Th(r)),p=u?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),c.addEventListener("dispose",a),p.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===hh||h===uh){if(t.has(c))return i(t.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let f=new Ol(u.height);return f.fromEquirectangularTexture(r,c),t.set(c,f),c.addEventListener("dispose",s),i(f.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function v1(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Wo("WebGLRenderer: "+n+" extension not supported."),i}}}function _1(r,t,e,n){let i={},s=new WeakMap,a=new FinalizationRegistry(h=>delete i[h]);function o(h){l(h.target)}function l(h){h.index!==null&&t.remove(h.index);for(let f in h.attributes)t.remove(h.attributes[f]);h.removeEventListener("dispose",o),delete i[h.id],a.unregister(h);let u=s.get(h);u&&(t.remove(u),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function c(h){let u=h.index,f=h.attributes.position,p=0;if(f===void 0)return;let d=u!==null?u.array.length:f.array.length/3-1,_=new(f.count>=65535?Ko:$o)(6*Math.ceil(d/3),1),v=_.array;if(u!==null){let x=u.array;p=u.version;for(let y=0,R=0;y<d;y+=3){let w=x[y+0],b=x[y+1],I=x[y+2];v[R++]=w,v[R++]=b,v[R++]=b,v[R++]=I,v[R++]=I,v[R++]=w}}else{p=f.version;for(let x=0,y=0;x<d;x+=3){let R=x+0,w=x+1,b=x+2;v[y++]=R,v[y++]=w,v[y++]=w,v[y++]=b,v[y++]=b,v[y++]=R}}_.version=p;let m=s.get(h);m&&t.remove(m),s.set(h,_)}return{get:function(h,u){return i[u.id]!==void 0||(u.addEventListener("dispose",o),i[u.id]=new WeakRef(u),a.register(u,u.id,u),e.memory.geometries++),u},update:function(h){let u=h.attributes;for(let f in u)t.update(u[f],r.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=s.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return s.get(h)},dispose:function(){for(let h in i){let u=i[h].deref();u!==void 0&&l(u)}}}}function y1(r,t,e){let n,i,s;this.setMode=function(a){n=a},this.setIndex=function(a){i=a.type,s=a.bytesPerElement},this.render=function(a,o){r.drawElements(n,o,i,a*s),e.update(o,n,1)},this.renderInstances=function(a,o,l){l!==0&&(r.drawElementsInstanced(n,o,i,a*s,l),e.update(o,n,l))},this.renderMultiDraw=function(a,o,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,i,a,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];e.update(c,n,1)}}function x1(r){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(e,n,i){switch(t.calls++,n){case r.TRIANGLES:t.triangles+=i*(e/3);break;case r.LINES:t.lines+=i*(e/2);break;case r.LINE_STRIP:t.lines+=i*(e-1);break;case r.LINE_LOOP:t.lines+=i*e;break;case r.POINTS:t.points+=i*e;break;default:ee("WebGLInfo: Unknown draw mode:",n)}}}}function M1(r,t,e){let n=new WeakMap,i=new Se;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],x=0;f===!0&&(x=1),p===!0&&(x=2),d===!0&&(x=3);let y=a.attributes.position.count*x,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*R*4*h),b=new Jo(w,y,R,h);b.type=Er,b.needsUpdate=!0;let I=4*x;for(let B=0;B<h;B++){let H=_[B],U=v[B],Q=m[B],G=y*R*4*B;for(let z=0;z<H.count;z++){let J=z*I;f===!0&&(i.fromBufferAttribute(H,z),w[G+J+0]=i.x,w[G+J+1]=i.y,w[G+J+2]=i.z,w[G+J+3]=0),p===!0&&(i.fromBufferAttribute(U,z),w[G+J+4]=i.x,w[G+J+5]=i.y,w[G+J+6]=i.z,w[G+J+7]=0),d===!0&&(i.fromBufferAttribute(Q,z),w[G+J+8]=i.x,w[G+J+9]=i.y,w[G+J+10]=i.z,w[G+J+11]=Q.itemSize===4?i.w:1)}}u={count:h,texture:b,size:new at(y,R)},n.set(a,u),a.addEventListener("dispose",function B(){b.dispose(),n.delete(a),a.removeEventListener("dispose",B)})}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,e);else{let f=0;for(let d=0;d<l.length;d++)f+=l[d];let p=a.morphTargetsRelative?1:1-f;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function S1(r,t,e,n,i){let s=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:function(o){let l=i.render.frame,c=o.geometry,h=t.get(o,c);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),s.get(o)!==l&&(e.update(o.instanceMatrix,r.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,r.ARRAY_BUFFER),s.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h},dispose:function(){s=new WeakMap}}}var b1={[Tl]:"LINEAR_TONE_MAPPING",[El]:"REINHARD_TONE_MAPPING",[wl]:"CINEON_TONE_MAPPING",[Al]:"ACES_FILMIC_TONE_MAPPING",[Cl]:"AGX_TONE_MAPPING",[Pl]:"NEUTRAL_TONE_MAPPING",[Rl]:"CUSTOM_TONE_MAPPING"};function T1(r,t,e,n,i,s){let a=new tn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ve(h,u),p=new Rs(-1,1,1,-1,0,1),d,_=null,v=null,m=!1,x=null,y=[],R=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let I=0;I<y.length;I++){let B=y[I];B.setSize&&B.setSize(w,b)}},this.setEffects=function(w){y=w,R=y.length>0&&y[0].isRenderPass===!0;let b=a.width,I=a.height;y.length>0&&o===null&&(o=new tn(b,I,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(b,I,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let B=i===!0&&y.some(H=>H.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new xr(b,I),s===!0&&(c.format=is,c.type=Ps)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let H=0;H<y.length;H++){let U=y[H];U.setSize&&U.setSize(b,I),B&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,b){if(m||w.toneMapping===wi&&y.length===0)return!1;if(x=b,b!==null){let I=b.width,B=b.height;a.width===I&&a.height===B||this.setSize(I,B)}return R===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=wi,!0},this.hasRenderPass=function(){return R},this.end=function(w,b){w.toneMapping=d,m=!0;let I=a,B=o;for(let H=0;H<y.length;H++){let U=y[H];U.enabled!==!1&&(U.render(w,B,I,b),U.needsSwap!==!1&&(I=B,B=B===o?l:o))}if(_!==w.outputColorSpace||v!==w.toneMapping){_=w.outputColorSpace,v=w.toneMapping,u.defines={},me.getTransfer(_)===Ie&&(u.defines.SRGB_TRANSFER="");let H=b1[v];H&&(u.defines[H]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(x),w.render(f,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var mg=new qn,gg=new xr(1,1),vg=new il(1),_g=new Jo,yg=new Dc,xg=new nl,Jm=[],$m=[],Km=new Float32Array(16),Qm=new Float32Array(9),tg=new Float32Array(4);function so(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Jm[i];if(s===void 0&&(s=new Float32Array(i),Jm[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function dn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function pn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function wh(r,t){let e=$m[t];e===void 0&&(e=new Int32Array(t),$m[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function E1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function w1(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2fv(this.addr,t),pn(e,t)}}function A1(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)e[0]===t.r&&e[1]===t.g&&e[2]===t.b||(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;r.uniform3fv(this.addr,t),pn(e,t)}}function R1(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4fv(this.addr,t),pn(e,t)}}function C1(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;tg.set(n),r.uniformMatrix2fv(this.addr,!1,tg),pn(e,n)}}function P1(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;Qm.set(n),r.uniformMatrix3fv(this.addr,!1,Qm),pn(e,n)}}function I1(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(dn(e,n))return;Km.set(n),r.uniformMatrix4fv(this.addr,!1,Km),pn(e,n)}}function L1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function N1(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2iv(this.addr,t),pn(e,t)}}function D1(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;r.uniform3iv(this.addr,t),pn(e,t)}}function U1(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4iv(this.addr,t),pn(e,t)}}function O1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function F1(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y||(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;r.uniform2uiv(this.addr,t),pn(e,t)}}function B1(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z||(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;r.uniform3uiv(this.addr,t),pn(e,t)}}function z1(r,t){let e=this.cache;if(t.x!==void 0)e[0]===t.x&&e[1]===t.y&&e[2]===t.z&&e[3]===t.w||(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;r.uniform4uiv(this.addr,t),pn(e,t)}}function Ah(r){return r.version===0&&(r.compareFunction=Xd,r.needsUpdate=!0),r}function H1(r,t,e){let n=this.cache,i=e.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),s=this.type===r.SAMPLER_2D_SHADOW?Ah(gg):mg,e.setTexture2D(t||s,i)}function G1(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yg,i)}function V1(r,t,e){let n=this.cache,i=e.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),s=this.type===r.SAMPLER_CUBE_SHADOW?Ah(vg):xg,e.setTextureCube(t||s,i)}function k1(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_g,i)}function W1(r){switch(r){case 5126:return E1;case 35664:return w1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return P1;case 35676:return I1;case 5124:case 35670:return L1;case 35667:case 35671:return N1;case 35668:case 35672:return D1;case 35669:case 35673:return U1;case 5125:return O1;case 36294:return F1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return k1}}function X1(r,t){r.uniform1fv(this.addr,t)}function j1(r,t){let e=so(t,this.size,2);r.uniform2fv(this.addr,e)}function q1(r,t){let e=so(t,this.size,3);r.uniform3fv(this.addr,e)}function Y1(r,t){let e=so(t,this.size,4);r.uniform4fv(this.addr,e)}function Z1(r,t){let e=so(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function J1(r,t){let e=so(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function $1(r,t){let e=so(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function K1(r,t){r.uniform1iv(this.addr,t)}function Q1(r,t){r.uniform2iv(this.addr,t)}function tM(r,t){r.uniform3iv(this.addr,t)}function eM(r,t){r.uniform4iv(this.addr,t)}function nM(r,t){r.uniform1uiv(this.addr,t)}function iM(r,t){r.uniform2uiv(this.addr,t)}function rM(r,t){r.uniform3uiv(this.addr,t)}function sM(r,t){r.uniform4uiv(this.addr,t)}function aM(r,t,e){let n=this.cache,i=t.length,s=wh(e,i),a;dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s)),a=this.type===r.SAMPLER_2D_SHADOW?Ah(gg):mg;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,s[o])}function oM(r,t,e){let n=this.cache,i=t.length,s=wh(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||yg,s[a])}function lM(r,t,e){let n=this.cache,i=t.length,s=wh(e,i),a;dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s)),a=this.type===r.SAMPLER_CUBE_SHADOW?Ah(vg):xg;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,s[o])}function cM(r,t,e){let n=this.cache,i=t.length,s=wh(e,i);dn(n,s)||(r.uniform1iv(this.addr,s),pn(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||_g,s[a])}function hM(r){switch(r){case 5126:return X1;case 35664:return j1;case 35665:return q1;case 35666:return Y1;case 35674:return Z1;case 35675:return J1;case 35676:return $1;case 5124:case 35670:return K1;case 35667:case 35671:return Q1;case 35668:case 35672:return tM;case 35669:case 35673:return eM;case 5125:return nM;case 36294:return iM;case 36295:return rM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return cM}}var hp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W1(e.type)}},up=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hM(e.type)}},dp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},lp=/(\w+)(\])?(\[|\.)?/g;function eg(r,t){r.seq.push(t),r.map[t.id]=t}function uM(r,t,e){let n=r.name,i=n.length;for(lp.lastIndex=0;;){let s=lp.exec(n),a=lp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){eg(e,c===void 0?new hp(o,r,t):new up(o,r,t));break}{let h=e.map[o];h===void 0&&(h=new dp(o),eg(e,h)),e=h}}}var ro=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a);uM(o,t.getUniformLocation(e,o.name),this)}let i=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function ng(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var dM=0;function pM(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ig=new re;function fM(r){me._getMatrix(ig,me.workingColorSpace,r);let t=`mat3( ${ig.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(r)){case Vd:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function rg(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=(r.getShaderInfoLog(t)||"").trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+pM(r.getShaderSource(t),a)}return i}function mM(r,t){let e=fM(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gM={[Tl]:"Linear",[El]:"Reinhard",[wl]:"Cineon",[Al]:"ACESFilmic",[Cl]:"AgX",[Pl]:"Neutral",[Rl]:"Custom"};function vM(r,t){let e=gM[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bh=new A;function _M(){return me.getLuminanceCoefficients(bh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${bh.x.toFixed(4)}, ${bh.y.toFixed(4)}, ${bh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)}function xM(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function MM(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ul(r){return r!==""}function sg(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ag(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var SM=/^[ \t]*#include +<([\w\d./]+)>/gm;function pp(r){return r.replace(SM,bM)}function bM(r,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pp(e)}var TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function og(r){return r.replace(TM,EM)}function EM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function lg(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var wM={[Cs]:"SHADOWMAP_TYPE_PCF",[$a]:"SHADOWMAP_TYPE_VSM"};function AM(r){return wM[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RM={[to]:"ENVMAP_MODE_REFRACTION"};function CM(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":RM[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PM={[gm]:"ENVMAP_BLENDING_MULTIPLY",[vm]:"ENVMAP_BLENDING_MIX",[_m]:"ENVMAP_BLENDING_ADD"};function IM(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":PM[r.combine]||"ENVMAP_BLENDING_NONE"}function LM(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=AM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=CM(e),u=IM(e),f=yM(e),p=xM(s),d=i.createProgram(),_,v,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ul).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ul).join(`
`),v.length>0&&(v+=`
`)):(_=[lg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),v=[lg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?de.tonemapping_pars_fragment:"",e.toneMapping!==wi?vM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,mM("linearToOutputTexel",e.outputColorSpace),_M(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ul).join(`
`)),a=pp(a),a=sg(a,e),a=ag(a,e),o=pp(o),o=sg(o,e),o=ag(o,e),a=og(a),o=og(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",e.glslVersion===qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=m+_+a,y=m+v+o,R=ng(i,i.VERTEX_SHADER,x),w=ng(i,i.FRAGMENT_SHADER,y);function b(U){if(r.debug.checkShaderErrors){let Q=i.getProgramInfoLog(d)||"",G=i.getShaderInfoLog(R)||"",z=i.getShaderInfoLog(w)||"",J=Q.trim(),ut=G.trim(),nt=z.trim(),k=!0,et=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,d,R,w);else{let gt=rg(i,R,"vertex"),Nt=rg(i,w,"fragment");ee("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+J+`
`+gt+`
`+Nt)}else J!==""?te("WebGLProgram: Program Info Log:",J):ut!==""&&nt!==""||(et=!1);et&&(U.diagnostics={runnable:k,programLog:J,vertexShader:{log:ut,prefix:_},fragmentShader:{log:nt,prefix:v}})}i.deleteShader(R),i.deleteShader(w),I=new ro(i,d),B=MM(i,d)}let I,B;i.attachShader(d,R),i.attachShader(d,w),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d),this.getUniforms=function(){return I===void 0&&b(this),I},this.getAttributes=function(){return B===void 0&&b(this),B};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(d,37297)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dM++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=R,this.fragmentShader=w,this}var NM=0,fp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mp(t),e.set(t,n)),n}},mp=class{constructor(t){this.id=NM++,this.code=t,this.usedTimes=0}};function DM(r){return r===Is||r===_h||r===yh}function UM(r,t,e,n,i,s){let a=new Da,o=new fp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,_,v,m,x,y){let R=m.fog,w=x.geometry,b=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,I=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=t.get(d.envMap||b,I),H=f[d.type],U=n.precision;d.precision!==null&&(U=n.getMaxPrecision(d.precision),U!==d.precision&&te("WebGLProgram.getParameters:",d.precision,"not supported, using",U,"instead."));let Q=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,G=Q!==void 0?Q.length:0,z,J,ut,nt,k=0;if(w.morphAttributes.position!==void 0&&(k=1),w.morphAttributes.normal!==void 0&&(k=2),w.morphAttributes.color!==void 0&&(k=3),H){let We=Zn[H];z=We.vertexShader,J=We.fragmentShader}else{z=d.vertexShader,J=d.fragmentShader;let We=o.getVertexShaderStage(d),fn=o.getFragmentShaderStage(d);o.update(d,We,fn),ut=We.id,nt=fn.id}let et=r.getRenderTarget(),gt=r.state.buffers.depth.getReversed(),Nt=x.isInstancedMesh===!0,Ft=x.isBatchedMesh===!0,lt=!!d.map,xt=!!d.matcap,Rt=!!B,St=Rt&&B.isPMREMTexture===!0,Bt=!!d.aoMap,j=!!d.lightMap,Gt=!!d.bumpMap&&d.wireframe===!1,$t=!!d.normalMap,mt=!!d.displacementMap,ht=!!d.emissiveMap,_t=!!d.metalnessMap,D=!!d.roughnessMap,ot=d.anisotropy>0,S=d.clearcoat>0,M=d.diffuseRoughness>0,L=d.dispersion>0,q=d.retroreflectivity>0,W=d.iridescence>0,$=d.sheen>0,it=d.transmission>0,O=ot&&!!d.anisotropyMap,st=S&&!!d.clearcoatMap,Mt=S&&!!d.clearcoatNormalMap,Tt=S&&!!d.clearcoatRoughnessMap,dt=M&&!!d.diffuseRoughnessMap,ne=W&&!!d.iridescenceMap,bt=W&&!!d.iridescenceThicknessMap,Dt=$&&!!d.sheenColorMap,Ee=$&&!!d.sheenRoughnessMap,oe=!!d.specularMap,Et=!!d.specularColorMap,Jt=!!d.specularIntensityMap,ce=it&&!!d.transmissionMap,Pe=it&&!!d.thicknessMap,_e=!!d.gradientMap,Ue=!!d.alphaMap,Le=d.alphaTest>0,Ut=!!d.alphaHash,he=!!d.extensions,ue=wi;d.toneMapped&&(et!==null&&et.isXRRenderTarget!==!0||(ue=r.toneMapping));let an=St?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,en={shaderID:H,shaderType:d.type,shaderName:d.name,vertexShader:z,fragmentShader:J,defines:d.defines,customVertexShaderID:ut,customFragmentShaderID:nt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:U,batching:Ft,batchingColor:Ft&&x._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&x.instanceColor!==null,instancingMorph:Nt&&x.morphTexture!==null,outputColorSpace:et===null?r.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:lt,matcap:xt,envMap:Rt,envMapMode:Rt&&B.mapping,envMapPMREM:St,envMapMaxLod:St?an.length-1:null,envMapSize:St?an[0].width:null,aoMap:Bt,lightMap:j,bumpMap:Gt,normalMap:$t,displacementMap:mt,emissiveMap:ht,normalMapObjectSpace:$t&&d.normalMapType===Cm,normalMapTangentSpace:$t&&d.normalMapType===Gd,packedNormalMap:$t&&d.normalMapType===Gd&&DM(d.normalMap.format),metalnessMap:_t,roughnessMap:D,anisotropy:ot,anisotropyMap:O,clearcoat:S,clearcoatMap:st,clearcoatNormalMap:Mt,clearcoatRoughnessMap:Tt,diffuseRoughness:M,diffuseRoughnessMap:dt,dispersion:L,retroreflection:q,iridescence:W,iridescenceMap:ne,iridescenceThicknessMap:bt,sheen:$,sheenColorMap:Dt,sheenRoughnessMap:Ee,specularMap:oe,specularColorMap:Et,specularIntensityMap:Jt,transmission:it,transmissionMap:ce,thicknessMap:Pe,gradientMap:_e,opaque:d.transparent===!1&&d.blending===bl&&d.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Le,alphaHash:Ut,combine:d.combine,mapUv:lt&&p(d.map.channel),aoMapUv:Bt&&p(d.aoMap.channel),lightMapUv:j&&p(d.lightMap.channel),bumpMapUv:Gt&&p(d.bumpMap.channel),normalMapUv:$t&&p(d.normalMap.channel),displacementMapUv:mt&&p(d.displacementMap.channel),emissiveMapUv:ht&&p(d.emissiveMap.channel),metalnessMapUv:_t&&p(d.metalnessMap.channel),roughnessMapUv:D&&p(d.roughnessMap.channel),anisotropyMapUv:O&&p(d.anisotropyMap.channel),clearcoatMapUv:st&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(d.sheenRoughnessMap.channel),specularMapUv:oe&&p(d.specularMap.channel),specularColorMapUv:Et&&p(d.specularColorMap.channel),specularIntensityMapUv:Jt&&p(d.specularIntensityMap.channel),transmissionMapUv:ce&&p(d.transmissionMap.channel),thicknessMapUv:Pe&&p(d.thicknessMap.channel),alphaMapUv:Ue&&p(d.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&($t||ot),vertexNormals:!!w.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!w.attributes.uv&&(lt||Ue),fog:!!R,useFog:d.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||w.attributes.normal===void 0&&$t===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:x.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:k,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:y.filter(We=>We.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:ue,decodeVideoTexture:lt&&d.map.isVideoTexture===!0&&me.getTransfer(d.map.colorSpace)===Ie,decodeVideoTextureEmissive:ht&&d.emissiveMap.isVideoTexture===!0&&me.getTransfer(d.emissiveMap.colorSpace)===Ie,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ei,flipSided:d.side===Cn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:he&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&d.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return en.vertexUv1s=l.has(1),en.vertexUv2s=l.has(2),en.vertexUv3s=l.has(3),l.clear(),en},getProgramCacheKey:function(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let v in d.defines)_.push(v),_.push(d.defines[v]);return d.isRawShaderMaterial===!1&&((function(v,m){v.push(m.precision),v.push(m.outputColorSpace),v.push(m.envMapMode),v.push(m.envMapPMREM),v.push(m.envMapMaxLod),v.push(m.envMapSize),v.push(m.mapUv),v.push(m.alphaMapUv),v.push(m.lightMapUv),v.push(m.aoMapUv),v.push(m.bumpMapUv),v.push(m.normalMapUv),v.push(m.displacementMapUv),v.push(m.emissiveMapUv),v.push(m.metalnessMapUv),v.push(m.roughnessMapUv),v.push(m.anisotropyMapUv),v.push(m.clearcoatMapUv),v.push(m.clearcoatNormalMapUv),v.push(m.clearcoatRoughnessMapUv),v.push(m.diffuseRoughnessMapUv),v.push(m.iridescenceMapUv),v.push(m.iridescenceThicknessMapUv),v.push(m.sheenColorMapUv),v.push(m.sheenRoughnessMapUv),v.push(m.specularMapUv),v.push(m.specularColorMapUv),v.push(m.specularIntensityMapUv),v.push(m.transmissionMapUv),v.push(m.thicknessMapUv),v.push(m.combine),v.push(m.fogExp2),v.push(m.sizeAttenuation),v.push(m.morphTargetsCount),v.push(m.numSunLights),v.push(m.numDirLights),v.push(m.numPointLights),v.push(m.numSpotLights),v.push(m.numSpotLightMaps),v.push(m.numHemiLights),v.push(m.numRectAreaLights),v.push(m.numSunLightShadows),v.push(m.numDirLightShadows),v.push(m.numPointLightShadows),v.push(m.numSpotLightShadows),v.push(m.numSpotLightShadowsWithMaps),v.push(m.numLightProbes),v.push(m.numLightProbeGrids),v.push(m.shadowMapType),v.push(m.toneMapping),v.push(m.numClippingPlanes),v.push(m.numClipIntersection),v.push(m.depthPacking)})(_,d),(function(v,m){a.disableAll(),m.instancing&&a.enable(0),m.instancingColor&&a.enable(1),m.instancingMorph&&a.enable(2),m.matcap&&a.enable(3),m.envMap&&a.enable(4),m.normalMapObjectSpace&&a.enable(5),m.normalMapTangentSpace&&a.enable(6),m.clearcoat&&a.enable(7),m.iridescence&&a.enable(8),m.alphaTest&&a.enable(9),m.vertexColors&&a.enable(10),m.vertexAlphas&&a.enable(11),m.vertexUv1s&&a.enable(12),m.vertexUv2s&&a.enable(13),m.vertexUv3s&&a.enable(14),m.vertexTangents&&a.enable(15),m.anisotropy&&a.enable(16),m.alphaHash&&a.enable(17),m.batching&&a.enable(18),m.dispersion&&a.enable(19),m.retroreflection&&a.enable(24),m.diffuseRoughness&&a.enable(25),m.batchingColor&&a.enable(20),m.gradientMap&&a.enable(21),m.packedNormalMap&&a.enable(22),m.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),m.fog&&a.enable(0),m.useFog&&a.enable(1),m.flatShading&&a.enable(2),m.logarithmicDepthBuffer&&a.enable(3),m.reversedDepthBuffer&&a.enable(4),m.skinning&&a.enable(5),m.morphTargets&&a.enable(6),m.morphNormals&&a.enable(7),m.morphColors&&a.enable(8),m.premultipliedAlpha&&a.enable(9),m.shadowMapEnabled&&a.enable(10),m.doubleSided&&a.enable(11),m.flipSided&&a.enable(12),m.useDepthPacking&&a.enable(13),m.dithering&&a.enable(14),m.transmission&&a.enable(15),m.sheen&&a.enable(16),m.opaque&&a.enable(17),m.pointsUvs&&a.enable(18),m.decodeVideoTexture&&a.enable(19),m.decodeVideoTextureEmissive&&a.enable(20),m.alphaToCoverage&&a.enable(21),m.numLightProbeGrids>0&&a.enable(22),m.hasPositionAttribute&&a.enable(23),v.push(a.mask)})(_,d),_.push(r.outputColorSpace)),_.push(d.customProgramCacheKey),_.join()},getUniforms:function(d){let _=f[d.type],v;if(_){let m=Zn[_];v=Ri.clone(m.uniforms)}else v=d.uniforms;return v},acquireProgram:function(d,_){let v=h.get(_);return v!==void 0?++v.usedTimes:(v=new LM(r,_,d,i),c.push(v),h.set(_,v)),v},releaseProgram:function(d){if(--d.usedTimes===0){let _=c.indexOf(d);c[_]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function OM(){let r=new WeakMap;return{has:function(t){return r.has(t)},get:function(t){let e=r.get(t);return e===void 0&&(e={},r.set(t,e)),e},remove:function(t){r.delete(t)},update:function(t,e,n){r.get(t)[e]=n},dispose:function(){r=new WeakMap}}}function FM(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function cg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function hg(){let r=[],t=0,e=[],n=[],i=[];function s(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,f){let p=r[t];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,materialVariant:s(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:f},r[t]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.materialVariant=s(o),p.groupOrder=h,p.renderOrder=o.renderOrder,p.z=u,p.group=f),t++,p}return{opaque:e,transmissive:n,transparent:i,init:function(){t=0,e.length=0,n.length=0,i.length=0},push:function(o,l,c,h,u,f,p){p.reversedDepth===!0&&(u=-u);let d=a(o,l,c,h,u,f);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):e.push(d)},unshift:function(o,l,c,h,u,f){let p=a(o,l,c,h,u,f);c.transmission>0?n.unshift(p):c.transparent===!0?i.unshift(p):e.unshift(p)},finish:function(){for(let o=t,l=r.length;o<l;o++){let c=r[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){e.length>1&&e.sort(o||FM),n.length>1&&n.sort(l||cg),i.length>1&&i.sort(l||cg)}}}function BM(){let r=new WeakMap;return{get:function(t,e){let n=r.get(t),i;return n===void 0?(i=new hg,r.set(t,[i])):e>=n.length?(i=new hg,n.push(i)):i=n[e],i},dispose:function(){r=new WeakMap}}}function zM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new A,color:new Ct};break;case"SpotLight":e={position:new A,direction:new A,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new A,halfWidth:new A,halfHeight:new A}}return r[t.id]=e,e}}}function HM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3}}return r[t.id]=e,e}}}var GM=0;function VM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function kM(r){let t=new zM,e=HM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new A);let i=new A,s=new Yt,a=new Yt;return{setup:function(o){let l=0,c=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let u=0,f=0,p=0,d=0,_=0,v=0,m=0,x=0,y=0,R=0,w=0,b=0,I=0,B=0;o.sort(VM);for(let U=0,Q=o.length;U<Q;U++){let G=o[U],z=G.color,J=G.intensity,ut=G.distance,nt=null;if(G.shadow&&G.shadow.map&&(nt=G.shadow.map.texture.format===Is?G.shadow.map.texture:G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)l+=z.r*J,c+=z.g*J,h+=z.b*J;else if(G.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(G.sh.coefficients[k],J);B++}else if(G.isSunLight){let k=t.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let et=G.shadow,gt=e.get(G);gt.shadowIntensity=et.intensity,gt.shadowBias=et.bias,gt.shadowNormalBias=et.normalBias,gt.shadowRadius=et.radius,gt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),n.sunShadow[f]=gt,n.sunShadowMap[f]=nt;let Nt=et.getViewportCount();for(let Ft=0;Ft<Nt;Ft++)n.sunShadowMatrix[p+Ft]=et.getMatrix(Ft),n.sunShadowCascade[p+Ft]=et._cascadeData[Ft];p+=Nt,f++}n.sun[u]=k,u++}else if(G.isDirectionalLight){let k=t.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let et=G.shadow,gt=e.get(G);gt.shadowIntensity=et.intensity,gt.shadowBias=et.bias,gt.shadowNormalBias=et.normalBias,gt.shadowRadius=et.radius,gt.shadowMapSize=et.mapSize,n.directionalShadow[d]=gt,n.directionalShadowMap[d]=nt,n.directionalShadowMatrix[d]=G.shadow.matrix,y++}n.directional[d]=k,d++}else if(G.isSpotLight){let k=t.get(G);k.position.setFromMatrixPosition(G.matrixWorld),k.color.copy(z).multiplyScalar(J),k.distance=ut,k.coneCos=Math.cos(G.angle),k.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),k.decay=G.decay,n.spot[v]=k;let et=G.shadow;if(G.map&&(n.spotLightMap[b]=G.map,b++,et.updateMatrices(G),G.castShadow&&I++),n.spotLightMatrix[v]=et.matrix,G.castShadow){let gt=e.get(G);gt.shadowIntensity=et.intensity,gt.shadowBias=et.bias,gt.shadowNormalBias=et.normalBias,gt.shadowRadius=et.radius,gt.shadowMapSize=et.mapSize,n.spotShadow[v]=gt,n.spotShadowMap[v]=nt,w++}v++}else if(G.isRectAreaLight){let k=t.get(G);k.color.copy(z).multiplyScalar(J),k.halfWidth.set(.5*G.width,0,0),k.halfHeight.set(0,.5*G.height,0),n.rectArea[m]=k,m++}else if(G.isPointLight){let k=t.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),k.distance=G.distance,k.decay=G.decay,G.castShadow){let et=G.shadow,gt=e.get(G);gt.shadowIntensity=et.intensity,gt.shadowBias=et.bias,gt.shadowNormalBias=et.normalBias,gt.shadowRadius=et.radius,gt.shadowMapSize=et.mapSize,gt.shadowCameraNear=et.camera.near,gt.shadowCameraFar=et.camera.far,n.pointShadow[_]=gt,n.pointShadowMap[_]=nt,n.pointShadowMatrix[_]=G.shadow.matrix,R++}n.point[_]=k,_++}else if(G.isHemisphereLight){let k=t.get(G);k.skyColor.copy(G.color).multiplyScalar(J),k.groundColor.copy(G.groundColor).multiplyScalar(J),n.hemi[x]=k,x++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let H=n.hash;H.sunLength===u&&H.directionalLength===d&&H.pointLength===_&&H.spotLength===v&&H.rectAreaLength===m&&H.hemiLength===x&&H.numSunShadows===f&&H.numDirectionalShadows===y&&H.numPointShadows===R&&H.numSpotShadows===w&&H.numSpotMaps===b&&H.numLightProbes===B||(n.sun.length=u,n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=_,n.hemi.length=x,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=B,H.sunLength=u,H.directionalLength=d,H.pointLength=_,H.spotLength=v,H.rectAreaLength=m,H.hemiLength=x,H.numSunShadows=f,H.numDirectionalShadows=y,H.numPointShadows=R,H.numSpotShadows=w,H.numSpotMaps=b,H.numLightProbes=B,n.version=GM++)},setupView:function(o,l){let c=0,h=0,u=0,f=0,p=0,d=0,_=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let x=o[v];if(x.isSunLight){let y=n.sun[c];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(_),c++}else if(x.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(_),h++}else if(x.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(_),f++}else if(x.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),a.identity(),s.copy(x.matrixWorld),s.premultiply(_),a.extractRotation(s),y.halfWidth.set(.5*x.width,0,0),y.halfHeight.set(0,.5*x.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(x.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(_),u++}else if(x.isHemisphereLight){let y=n.hemi[d];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(_),d++}}},state:n}}function ug(r){let t=new kM(r),e=[],n=[],i=[],s={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(a){s.camera=a,e.length=0,n.length=0,i.length=0},state:s,setupLights:function(){t.setup(e),i.sort((a,o)=>a.priority-o.priority||a.id-o.id)},setupLightsView:function(a){t.setupView(e,a)},pushLight:function(a){a.isLightProbeGrid?i.push(a):e.push(a)},pushShadow:function(a){n.push(a)}}}function WM(r){let t=new WeakMap;return{get:function(e,n=0){let i=t.get(e),s;return i===void 0?(s=new ug(r),t.set(e,[s])):n>=i.length?(s=new ug(r),i.push(s)):s=i[n],s},dispose:function(){t=new WeakMap}}}var XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qM=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],YM=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],dg=new Yt,Dl=new A,cp=new A;function ZM(r,t,e){let n=new yr,i=new at,s=new at,a=new Se,o=new Zc,l=new Jc,c={},h=e.maxTextureSize,u={[Ka]:Cn,[Cn]:Ka,[Ei]:Ei},f=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:XM,fragmentShader:jM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Ce;d.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ve(d,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cs;let m=this.type;function x(b,I){let B=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new tn(i.x,i.y,{format:Is,type:xn}):b.mapPass.width===b.map.width&&b.mapPass.height===b.map.height||b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(I,null,B,f,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(I,null,B,p,_,null)}function y(b,I,B,H){let U=null,Q=B.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(Q!==void 0)U=Q;else if(U=B.isPointLight===!0?l:o,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let G=U.uuid,z=I.uuid,J=c[G];J===void 0&&(J={},c[G]=J);let ut=J[z];ut===void 0&&(ut=U.clone(),J[z]=ut,I.addEventListener("dispose",w)),U=ut}return U.visible=I.visible,U.wireframe=I.wireframe,U.side=H===$a?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],U.alphaMap=I.alphaMap,U.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,U.map=I.map,U.clipShadows=I.clipShadows,U.clippingPlanes=I.clippingPlanes,U.clipIntersection=I.clipIntersection,U.displacementMap=I.displacementMap,U.displacementScale=I.displacementScale,U.displacementBias=I.displacementBias,U.wireframeLinewidth=I.wireframeLinewidth,U.linewidth=I.linewidth,B.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(r.properties.get(U).light=B),U}function R(b,I,B,H,U,Q){if(b.visible===!1)return;if(b.layers.test(U)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&Q===$a)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld);let z=t.update(b),J=b.material;if(Array.isArray(J)){let ut=z.groups;for(let nt=0,k=ut.length;nt<k;nt++){let et=ut[nt],gt=J[et.materialIndex];if(gt&&gt.visible){let Nt=y(b,gt,H,Q);b.onBeforeShadow(r,b,I,B,z,Nt,et),r.renderBufferDirect(B,null,z,Nt,b,et),b.onAfterShadow(r,b,I,B,z,Nt,et)}}}else if(J.visible){let ut=y(b,J,H,Q);b.onBeforeShadow(r,b,I,B,z,ut,null),r.renderBufferDirect(B,null,z,ut,b,null),b.onAfterShadow(r,b,I,B,z,ut,null)}}let G=b.children;for(let z=0,J=G.length;z<J;z++)R(G[z],I,B,H,U,Q)}function w(b){b.target.removeEventListener("dispose",w);for(let I in c){let B=c[I],H=b.target.uuid;H in B&&(B[H].dispose(),delete B[H])}}this.render=function(b,I,B){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;this.type===Zf&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cs);let H=r.getRenderTarget(),U=r.getActiveCubeFace(),Q=r.getActiveMipmapLevel(),G=r.state;G.setBlending(br),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let z=m!==this.type;z&&I.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(ut=>ut.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,ut=b.length;J<ut;J++){let nt=b[J],k=nt.shadow;if(k===void 0){te("WebGLShadowMap:",nt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let et=k.getFrameExtents();i.multiply(et),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/et.x),i.x=s.x*et.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/et.y),i.y=s.y*et.y,k.mapSize.y=s.y));let gt=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=gt,k.map===null||z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===$a){if(nt.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new tn(i.x,i.y,{format:Is,type:xn,minFilter:Ai,magFilter:Ai,generateMipmaps:!1}),k.map.texture.name=nt.name+".shadowMap",k.map.depthTexture=new xr(i.x,i.y,Er),k.map.depthTexture.name=nt.name+".shadowMapDepth",k.map.depthTexture.format=eo,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ts,k.map.depthTexture.magFilter=ts}else nt.isPointLight?(k.map=new Ol(i.x),k.map.depthTexture=new il(i.x,ns)):(k.map=new tn(i.x,i.y),k.map.depthTexture=new xr(i.x,i.y,ns)),k.map.depthTexture.name=nt.name+".shadowMap",k.map.depthTexture.format=eo,this.type===Cs?(k.map.depthTexture.compareFunction=gt?Wd:kd,k.map.depthTexture.minFilter=Ai,k.map.depthTexture.magFilter=Ai):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ts,k.map.depthTexture.magFilter=ts);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget===!0||k.map.width===i.x&&k.map.height===i.y||k.map.setSize(i.x,i.y);let Nt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();nt.isPointLight!==!0&&k.updateMatrices(nt,B);let Ft=4294967294&k.camera.layers.mask?k.camera.layers:B.layers;for(let lt=0;lt<Nt;lt++){let xt=k.getCamera(lt);if(nt.isPointLight){let Rt=k.camera,St=k.matrix,Bt=nt.distance||Rt.far;Bt!==Rt.far&&(Rt.far=Bt,Rt.updateProjectionMatrix()),Dl.setFromMatrixPosition(nt.matrixWorld),Rt.position.copy(Dl),cp.copy(Rt.position),cp.add(qM[lt]),Rt.up.copy(YM[lt]),Rt.lookAt(cp),Rt.updateMatrixWorld(),St.makeTranslation(-Dl.x,-Dl.y,-Dl.z),dg.multiplyMatrices(Rt.projectionMatrix,Rt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(dg,Rt.coordinateSystem,Rt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,lt),r.clear();else{lt===0&&(r.setRenderTarget(k.map),r.clear());let Rt=k.getViewport(lt);a.set(s.x*Rt.x,s.y*Rt.y,s.x*Rt.z,s.y*Rt.w),G.viewport(a)}n=k.getFrustum(lt),R(I,B,xt,nt,Ft,this.type)}k.isPointLightShadow!==!0&&this.type===$a&&x(k,B),k.needsUpdate=!1}m=this.type,v.needsUpdate=!1,r.setRenderTarget(H,U,Q)}}function JM(r,t){let e=new function(){let D=!1,ot=new Se,S=null,M=new Se(0,0,0,0);return{setMask:function(L){S===L||D||(r.colorMask(L,L,L,L),S=L)},setLocked:function(L){D=L},setClear:function(L,q,W,$,it){it===!0&&(L*=$,q*=$,W*=$),ot.set(L,q,W,$),M.equals(ot)===!1&&(r.clearColor(L,q,W,$),M.copy(ot))},reset:function(){D=!1,S=null,M.set(-1,0,0,0)}}},n=new function(){let D=!1,ot=!1,S=null,M=null,L=null;return{setReversed:function(q){if(ot!==q){let W=t.get("EXT_clip_control");q?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),ot=q;let $=L;L=null,this.setClear($)}},getReversed:function(){return ot},setTest:function(q){q?St(r.DEPTH_TEST):Bt(r.DEPTH_TEST)},setMask:function(q){S===q||D||(r.depthMask(q),S=q)},setFunc:function(q){if(ot&&(q=Bm[q]),M!==q){switch(q){case Ku:r.depthFunc(r.NEVER);break;case Qu:r.depthFunc(r.ALWAYS);break;case td:r.depthFunc(r.LESS);break;case ch:r.depthFunc(r.LEQUAL);break;case ed:r.depthFunc(r.EQUAL);break;case nd:r.depthFunc(r.GEQUAL);break;case id:r.depthFunc(r.GREATER);break;case rd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}M=q}},setLocked:function(q){D=q},setClear:function(q){L!==q&&(L=q,ot&&(q=1-q),r.clearDepth(q))},reset:function(){D=!1,S=null,M=null,L=null,ot=!1}}},i=new function(){let D=!1,ot=null,S=null,M=null,L=null,q=null,W=null,$=null,it=null;return{setTest:function(O){D||(O?St(r.STENCIL_TEST):Bt(r.STENCIL_TEST))},setMask:function(O){ot===O||D||(r.stencilMask(O),ot=O)},setFunc:function(O,st,Mt){S===O&&M===st&&L===Mt||(r.stencilFunc(O,st,Mt),S=O,M=st,L=Mt)},setOp:function(O,st,Mt){q===O&&W===st&&$===Mt||(r.stencilOp(O,st,Mt),q=O,W=st,$=Mt)},setLocked:function(O){D=O},setClear:function(O){it!==O&&(r.clearStencil(O),it=O)},reset:function(){D=!1,ot=null,S=null,M=null,L=null,q=null,W=null,$=null,it=null}}},s={},a=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],f=null,p=!1,d=null,_=null,v=null,m=null,x=null,y=null,R=null,w=new Ct(0,0,0),b=0,I=!1,B=null,H=null,U=null,Q=null,G=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ut=0,nt=r.getParameter(r.VERSION);nt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(nt)[1]),J=ut>=1):nt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),J=ut>=2);let k=null,et={},gt=r.getParameter(r.SCISSOR_BOX),Nt=r.getParameter(r.VIEWPORT),Ft=new Se().fromArray(gt),lt=new Se().fromArray(Nt);function xt(D,ot,S,M){let L=new Uint8Array(4),q=r.createTexture();r.bindTexture(D,q),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let W=0;W<S;W++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(ot,0,r.RGBA,1,1,M,0,r.RGBA,r.UNSIGNED_BYTE,L):r.texImage2D(ot+W,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,L);return q}let Rt={};function St(D){o[D]!==!0&&(r.enable(D),o[D]=!0)}function Bt(D){o[D]!==!1&&(r.disable(D),o[D]=!1)}Rt[r.TEXTURE_2D]=xt(r.TEXTURE_2D,r.TEXTURE_2D,1),Rt[r.TEXTURE_CUBE_MAP]=xt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[r.TEXTURE_2D_ARRAY]=xt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Rt[r.TEXTURE_3D]=xt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),e.setClear(0,0,0,1),n.setClear(1),i.setClear(0),St(r.DEPTH_TEST),n.setFunc(ch),mt(!1),ht(Zu),St(r.CULL_FACE),$t(br);let j={[Qa]:r.FUNC_ADD,[$f]:r.FUNC_SUBTRACT,[Kf]:r.FUNC_REVERSE_SUBTRACT};j[Qf]=r.MIN,j[tm]=r.MAX;let Gt={[em]:r.ZERO,[nm]:r.ONE,[im]:r.SRC_COLOR,[sm]:r.SRC_ALPHA,[um]:r.SRC_ALPHA_SATURATE,[cm]:r.DST_COLOR,[om]:r.DST_ALPHA,[rm]:r.ONE_MINUS_SRC_COLOR,[am]:r.ONE_MINUS_SRC_ALPHA,[hm]:r.ONE_MINUS_DST_COLOR,[lm]:r.ONE_MINUS_DST_ALPHA,[dm]:r.CONSTANT_COLOR,[pm]:r.ONE_MINUS_CONSTANT_COLOR,[fm]:r.CONSTANT_ALPHA,[mm]:r.ONE_MINUS_CONSTANT_ALPHA};function $t(D,ot,S,M,L,q,W,$,it,O){if(D!==br){if(p===!1&&(St(r.BLEND),p=!0),D===Jf)L=L||ot,q=q||S,W=W||M,ot===_&&L===x||(r.blendEquationSeparate(j[ot],j[L]),_=ot,x=L),S===v&&M===m&&q===y&&W===R||(r.blendFuncSeparate(Gt[S],Gt[M],Gt[q],Gt[W]),v=S,m=M,y=q,R=W),$.equals(w)!==!1&&it===b||(r.blendColor($.r,$.g,$.b,it),w.copy($),b=it),d=D,I=!1;else if(D!==d||O!==I){if(_===Qa&&x===Qa||(r.blendEquation(r.FUNC_ADD),_=Qa,x=Qa),O)switch(D){case bl:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Tr:r.blendFunc(r.ONE,r.ONE);break;case Ju:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $u:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ee("WebGLState: Invalid blending: ",D)}else switch(D){case bl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Tr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Ju:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $u:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",D)}v=null,m=null,y=null,R=null,w.set(0,0,0),b=0,d=D,I=O}}else p===!0&&(Bt(r.BLEND),p=!1)}function mt(D){B!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),B=D)}function ht(D){D!==qf?(St(r.CULL_FACE),D!==H&&(D===Zu?r.cullFace(r.BACK):D===Yf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Bt(r.CULL_FACE),H=D}function _t(D,ot,S){D?(St(r.POLYGON_OFFSET_FILL),Q===ot&&G===S||(Q=ot,G=S,n.getReversed()&&(ot=-ot,S=-S),r.polygonOffset(ot,S))):Bt(r.POLYGON_OFFSET_FILL)}return{buffers:{color:e,depth:n,stencil:i},enable:St,disable:Bt,bindFramebuffer:function(D,ot){return c[D]!==ot&&(r.bindFramebuffer(D,ot),c[D]=ot,D===r.DRAW_FRAMEBUFFER&&(c[r.FRAMEBUFFER]=ot),D===r.FRAMEBUFFER&&(c[r.DRAW_FRAMEBUFFER]=ot),!0)},drawBuffers:function(D,ot){let S=u,M=!1;if(D){S=h.get(ot),S===void 0&&(S=[],h.set(ot,S));let L=D.textures;if(S.length!==L.length||S[0]!==r.COLOR_ATTACHMENT0){for(let q=0,W=L.length;q<W;q++)S[q]=r.COLOR_ATTACHMENT0+q;S.length=L.length,M=!0}}else S[0]!==r.BACK&&(S[0]=r.BACK,M=!0);M&&r.drawBuffers(S)},useProgram:function(D){return f!==D&&(r.useProgram(D),f=D,!0)},setBlending:$t,setMaterial:function(D,ot){D.side===Ei?Bt(r.CULL_FACE):St(r.CULL_FACE);let S=D.side===Cn;ot&&(S=!S),mt(S),D.blending===bl&&D.transparent===!1?$t(br):$t(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),n.setFunc(D.depthFunc),n.setTest(D.depthTest),n.setMask(D.depthWrite),e.setMask(D.colorWrite);let M=D.stencilWrite;i.setTest(M),M&&(i.setMask(D.stencilWriteMask),i.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),i.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_t(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?St(r.SAMPLE_ALPHA_TO_COVERAGE):Bt(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:mt,setCullFace:ht,setLineWidth:function(D){D!==U&&(J&&r.lineWidth(D),U=D)},setPolygonOffset:_t,setScissorTest:function(D){D?St(r.SCISSOR_TEST):Bt(r.SCISSOR_TEST)},activeTexture:function(D){D===void 0&&(D=r.TEXTURE0+z-1),k!==D&&(r.activeTexture(D),k=D)},bindTexture:function(D,ot,S){S===void 0&&(S=k===null?r.TEXTURE0+z-1:k);let M=et[S];M===void 0&&(M={type:void 0,texture:void 0},et[S]=M),M.type===D&&M.texture===ot||(k!==S&&(r.activeTexture(S),k=S),r.bindTexture(D,ot||Rt[D]),M.type=D,M.texture=ot)},unbindTexture:function(){let D=et[k];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D(...arguments)}catch(D){ee("WebGLState:",D)}},compressedTexImage3D:function(){try{r.compressedTexImage3D(...arguments)}catch(D){ee("WebGLState:",D)}},texImage2D:function(){try{r.texImage2D(...arguments)}catch(D){ee("WebGLState:",D)}},texImage3D:function(){try{r.texImage3D(...arguments)}catch(D){ee("WebGLState:",D)}},pixelStorei:function(D,ot){l[D]!==ot&&(r.pixelStorei(D,ot),l[D]=ot)},getParameter:function(D){return l[D]!==void 0?l[D]:r.getParameter(D)},updateUBOMapping:function(D,ot){let S=a.get(ot);S===void 0&&(S=new WeakMap,a.set(ot,S));let M=S.get(D);M===void 0&&(M=r.getUniformBlockIndex(ot,D.name),r.uniformBlockBinding(ot,M,M),S.set(D,M))},uniformBlockBinding:function(D,ot,S){let M=a.get(ot).get(D);s[M]!==S&&(r.bindBufferBase(r.UNIFORM_BUFFER,M,S),s[M]=S)},texStorage2D:function(){try{r.texStorage2D(...arguments)}catch(D){ee("WebGLState:",D)}},texStorage3D:function(){try{r.texStorage3D(...arguments)}catch(D){ee("WebGLState:",D)}},texSubImage2D:function(){try{r.texSubImage2D(...arguments)}catch(D){ee("WebGLState:",D)}},texSubImage3D:function(){try{r.texSubImage3D(...arguments)}catch(D){ee("WebGLState:",D)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D(...arguments)}catch(D){ee("WebGLState:",D)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D(...arguments)}catch(D){ee("WebGLState:",D)}},scissor:function(D){Ft.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),Ft.copy(D))},viewport:function(D){lt.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),lt.copy(D))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),o={},l={},k=null,et={},c={},s={},h=new WeakMap,u=[],f=null,p=!1,d=null,_=null,v=null,m=null,x=null,y=null,R=null,w=new Ct(0,0,0),b=0,I=!1,B=null,H=null,U=null,Q=null,G=null,Ft.set(0,0,r.canvas.width,r.canvas.height),lt.set(0,0,r.canvas.width,r.canvas.height),e.reset(),n.reset(),i.reset()}}}function $M(r,t,e,n,i,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,_=new FinalizationRegistry(S=>d.delete(S)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,M){return v?new OffscreenCanvas(S,M):Yo("canvas")}function x(S,M,L){let q=1,W=ot(S);if((W.width>L||W.height>L)&&(q=L/Math.max(W.width,W.height)),q<1){if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let $=Math.floor(q*W.width),it=Math.floor(q*W.height);f===void 0&&(f=m($,it));let O=M?m($,it):f;return O.width=$,O.height=it,O.getContext("2d").drawImage(S,0,0,$,it),te("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+$+"x"+it+")."),O}return"data"in S&&te("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),S}return S}function y(S){return S.generateMipmaps}function R(S){r.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?r.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(S,M,L,q,W,$=!1){if(S!==null){if(r[S]!==void 0)return r[S];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let it;q&&(it=t.get("EXT_texture_norm16"),it||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=M;if(M===r.RED&&(L===r.FLOAT&&(O=r.R32F),L===r.HALF_FLOAT&&(O=r.R16F),L===r.UNSIGNED_BYTE&&(O=r.R8),L===r.UNSIGNED_SHORT&&it&&(O=it.R16_EXT),L===r.SHORT&&it&&(O=it.R16_SNORM_EXT)),M===r.RED_INTEGER&&(L===r.UNSIGNED_BYTE&&(O=r.R8UI),L===r.UNSIGNED_SHORT&&(O=r.R16UI),L===r.UNSIGNED_INT&&(O=r.R32UI),L===r.BYTE&&(O=r.R8I),L===r.SHORT&&(O=r.R16I),L===r.INT&&(O=r.R32I)),M===r.RG&&(L===r.FLOAT&&(O=r.RG32F),L===r.HALF_FLOAT&&(O=r.RG16F),L===r.UNSIGNED_BYTE&&(O=r.RG8),L===r.UNSIGNED_SHORT&&it&&(O=it.RG16_EXT),L===r.SHORT&&it&&(O=it.RG16_SNORM_EXT)),M===r.RG_INTEGER&&(L===r.UNSIGNED_BYTE&&(O=r.RG8UI),L===r.UNSIGNED_SHORT&&(O=r.RG16UI),L===r.UNSIGNED_INT&&(O=r.RG32UI),L===r.BYTE&&(O=r.RG8I),L===r.SHORT&&(O=r.RG16I),L===r.INT&&(O=r.RG32I)),M===r.RGB_INTEGER&&(L===r.UNSIGNED_BYTE&&(O=r.RGB8UI),L===r.UNSIGNED_SHORT&&(O=r.RGB16UI),L===r.UNSIGNED_INT&&(O=r.RGB32UI),L===r.BYTE&&(O=r.RGB8I),L===r.SHORT&&(O=r.RGB16I),L===r.INT&&(O=r.RGB32I)),M===r.RGBA_INTEGER&&(L===r.UNSIGNED_BYTE&&(O=r.RGBA8UI),L===r.UNSIGNED_SHORT&&(O=r.RGBA16UI),L===r.UNSIGNED_INT&&(O=r.RGBA32UI),L===r.BYTE&&(O=r.RGBA8I),L===r.SHORT&&(O=r.RGBA16I),L===r.INT&&(O=r.RGBA32I)),M===r.RGB&&(L===r.UNSIGNED_SHORT&&it&&(O=it.RGB16_EXT),L===r.SHORT&&it&&(O=it.RGB16_SNORM_EXT),L===r.UNSIGNED_INT_5_9_9_9_REV&&(O=r.RGB9_E5),L===r.UNSIGNED_INT_10F_11F_11F_REV&&(O=r.R11F_G11F_B10F)),M===r.RGBA){let st=$?Vd:me.getTransfer(W);L===r.FLOAT&&(O=r.RGBA32F),L===r.HALF_FLOAT&&(O=r.RGBA16F),L===r.UNSIGNED_BYTE&&(O=st===Ie?r.SRGB8_ALPHA8:r.RGBA8),L===r.UNSIGNED_SHORT&&it&&(O=it.RGBA16_EXT),L===r.SHORT&&it&&(O=it.RGBA16_SNORM_EXT),L===r.UNSIGNED_SHORT_4_4_4_4&&(O=r.RGBA4),L===r.UNSIGNED_SHORT_5_5_5_1&&(O=r.RGB5_A1)}return O!==r.R16F&&O!==r.R32F&&O!==r.RG16F&&O!==r.RG32F&&O!==r.RGBA16F&&O!==r.RGBA32F||t.get("EXT_color_buffer_float"),O}function I(S,M){let L;return S?M===null||M===ns||M===Ps?L=r.DEPTH24_STENCIL8:M===Er?L=r.DEPTH32F_STENCIL8:M===Nl&&(L=r.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ns||M===Ps?L=r.DEPTH_COMPONENT24:M===Er?L=r.DEPTH_COMPONENT32F:M===Nl&&(L=r.DEPTH_COMPONENT16),L}function B(S,M){return y(S)===!0||S.isFramebufferTexture&&S.minFilter!==ts&&S.minFilter!==Ai?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function H(S){let M=new WeakRef(S);n.get(S).__ref=M,d.add(M),_.register(S,M,M)}function U(S){let M=n.get(S).__ref;M!==void 0&&(d.delete(M),_.unregister(M))}function Q(S){z(S.target)}function G(S){J(S.target)}function z(S){S.removeEventListener("dispose",Q),U(S),(function(M){let L=n.get(M);if(L.__webglInit===void 0)return;let q=M.source,W=p.get(q);if(W){let $=W[L.__cacheKey];$.usedTimes--,$.usedTimes===0&&ut(M),Object.keys(W).length===0&&p.delete(q)}n.remove(M)})(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&u.delete(S)}function J(S){S.removeEventListener("dispose",G),U(S),(function(M){let L=n.get(M);L.__depthDisposeCallback&&L.__depthDisposeCallback();let q=M.depthTexture;if(q&&q.renderTarget===M&&z(q),M.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(L.__webglFramebuffer[$]))for(let it=0;it<L.__webglFramebuffer[$].length;it++)r.deleteFramebuffer(L.__webglFramebuffer[$][it]);else r.deleteFramebuffer(L.__webglFramebuffer[$]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[$])}else{if(Array.isArray(L.__webglFramebuffer))for(let $=0;$<L.__webglFramebuffer.length;$++)r.deleteFramebuffer(L.__webglFramebuffer[$]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let $=0;$<L.__webglColorRenderbuffer.length;$++)L.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[$]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let W=M.textures;for(let $=0,it=W.length;$<it;$++){let O=n.get(W[$]);O.__webglTexture&&(r.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(W[$])}n.remove(M)})(S)}function ut(S){let M=n.get(S);r.deleteTexture(M.__webglTexture);let L=S.source;delete p.get(L)[M.__cacheKey],a.memory.textures--}let nt=0;function k(S,M){let L=n.get(S);if(S.isVideoTexture&&(function(q){let W=a.render.frame;h.get(q)!==W&&(h.set(q,W),q.update())})(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&L.__version!==S.version){let q=S.image;if(q===null)te("WebGLRenderer: Texture marked for update but no image data found.");else{if(q.complete!==!1)return void St(L,S,M);te("WebGLRenderer: Texture marked for update but image is incomplete")}}else S.isExternalTexture&&(L.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,L.__webglTexture,r.TEXTURE0+M)}function et(S,M){let L=n.get(S);S.version>0&&L.__version!==S.version?(function(q,W,$){if(W.image.length!==6)return;let it=xt(q,W),O=W.source;e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+$);let st=n.get(O);if(O.version!==st.__version||it===!0){e.activeTexture(r.TEXTURE0+$);let Mt=me.getPrimaries(me.workingColorSpace),Tt=W.colorSpace===Ls?null:me.getPrimaries(W.colorSpace),dt=W.colorSpace===Ls||Mt===Tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,W.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,W.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let ne=W.isCompressedTexture||W.image[0].isCompressedTexture,bt=W.image[0]&&W.image[0].isDataTexture,Dt=[];for(let Ut=0;Ut<6;Ut++)Dt[Ut]=ne||bt?bt?W.image[Ut].image:W.image[Ut]:x(W.image[Ut],!0,i.maxCubemapSize),Dt[Ut]=D(W,Dt[Ut]);let Ee=Dt[0],oe=s.convert(W.format,W.colorSpace),Et=s.convert(W.type),Jt=b(W.internalFormat,oe,Et,W.normalized,W.colorSpace),ce=W.isVideoTexture!==!0,Pe=st.__version===void 0||it===!0,_e=O.dataReady,Ue,Le=B(W,Ee);if(lt(r.TEXTURE_CUBE_MAP,W),W.isDepthTexture){if(Jt=I(W.format===is,W.type),Pe)if(ce)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,Jt,Ee.width,Ee.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Jt,Ee.width,Ee.height,0,oe,Et,null)}else if(ne){ce&&Pe&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Le,Jt,Ee.width,Ee.height);for(let Ut=0;Ut<6;Ut++){Ue=Dt[Ut].mipmaps;for(let he=0;he<Ue.length;he++){let ue=Ue[he];W.format!==wr?oe!==null?ce?_e&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,he,0,0,ue.width,ue.height,oe,ue.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,he,Jt,ue.width,ue.height,0,ue.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?_e&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,he,0,0,ue.width,ue.height,oe,Et,ue.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,he,Jt,ue.width,ue.height,0,oe,Et,ue.data)}}}else{if(Ue=W.mipmaps,ce&&Pe){Ue.length>0&&Le++;let Ut=ot(Dt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Le,Jt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(bt){ce?_e&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Dt[Ut].width,Dt[Ut].height,oe,Et,Dt[Ut].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Jt,Dt[Ut].width,Dt[Ut].height,0,oe,Et,Dt[Ut].data);for(let he=0;he<Ue.length;he++){let ue=Ue[he].image[Ut].image;ce?_e&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,he+1,0,0,ue.width,ue.height,oe,Et,ue.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,he+1,Jt,ue.width,ue.height,0,oe,Et,ue.data)}}else{ce?_e&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,oe,Et,Dt[Ut]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Jt,oe,Et,Dt[Ut]);for(let he=0;he<Ue.length;he++){let ue=Ue[he];ce?_e&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,he+1,0,0,oe,Et,ue.image[Ut]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,he+1,Jt,oe,Et,ue.image[Ut])}}}y(W)&&W.mipmapsAutoUpdate===!0&&R(r.TEXTURE_CUBE_MAP),st.__version=O.version,W.onUpdate&&W.onUpdate(W)}q.__version=W.version})(L,S,M):e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+M)}let gt={[ym]:r.REPEAT,[dh]:r.CLAMP_TO_EDGE,[xm]:r.MIRRORED_REPEAT},Nt={[ts]:r.NEAREST,[Mm]:r.NEAREST_MIPMAP_NEAREST,[Ll]:r.NEAREST_MIPMAP_LINEAR,[Ai]:r.LINEAR,[ph]:r.LINEAR_MIPMAP_NEAREST,[es]:r.LINEAR_MIPMAP_LINEAR},Ft={[Pm]:r.NEVER,[Xd]:r.ALWAYS,[Im]:r.LESS,[kd]:r.LEQUAL,[Lm]:r.EQUAL,[Wd]:r.GEQUAL,[Nm]:r.GREATER,[Dm]:r.NOTEQUAL};function lt(S,M){if(M.type!==Er||t.has("OES_texture_float_linear")!==!1||M.magFilter!==Ai&&M.magFilter!==ph&&M.magFilter!==Ll&&M.magFilter!==es&&M.minFilter!==Ai&&M.minFilter!==ph&&M.minFilter!==Ll&&M.minFilter!==es||te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(S,r.TEXTURE_WRAP_S,gt[M.wrapS]),r.texParameteri(S,r.TEXTURE_WRAP_T,gt[M.wrapT]),S!==r.TEXTURE_3D&&S!==r.TEXTURE_2D_ARRAY||r.texParameteri(S,r.TEXTURE_WRAP_R,gt[M.wrapR]),r.texParameteri(S,r.TEXTURE_MAG_FILTER,Nt[M.magFilter]),r.texParameteri(S,r.TEXTURE_MIN_FILTER,Nt[M.minFilter]),M.compareFunction&&(r.texParameteri(S,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(S,r.TEXTURE_COMPARE_FUNC,Ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ts||M.minFilter!==Ll&&M.minFilter!==es||M.type===Er&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");r.texParameterf(S,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function xt(S,M){let L=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",Q),H(M));let q=M.source,W=p.get(q);W===void 0&&(W={},p.set(q,W));let $=(function(it){let O=[];return O.push(it.wrapS),O.push(it.wrapT),O.push(it.wrapR||0),O.push(it.magFilter),O.push(it.minFilter),O.push(it.anisotropy),O.push(it.internalFormat),O.push(it.format),O.push(it.type),O.push(it.generateMipmaps),O.push(it.mipmapsAutoUpdate),O.push(it.premultiplyAlpha),O.push(it.flipY),O.push(it.unpackAlignment),O.push(it.colorSpace),O.join()})(M);if($!==S.__cacheKey){W[$]===void 0&&(W[$]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,L=!0),W[$].usedTimes++;let it=W[S.__cacheKey];it!==void 0&&(W[S.__cacheKey].usedTimes--,it.usedTimes===0&&ut(M)),S.__cacheKey=$,S.__webglTexture=W[$].texture}return L}function Rt(S,M,L){return Math.floor(Math.floor(S/L)/M)}function St(S,M,L){let q=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=r.TEXTURE_3D);let W=xt(S,M),$=M.source;e.bindTexture(q,S.__webglTexture,r.TEXTURE0+L);let it=n.get($);if($.version!==it.__version||W===!0){if(e.activeTexture(r.TEXTURE0+L),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let Et=me.getPrimaries(me.workingColorSpace),Jt=M.colorSpace===Ls?null:me.getPrimaries(M.colorSpace),ce=M.colorSpace===Ls||Et===Jt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment);let O=x(M.image,!1,i.maxTextureSize);O=D(M,O);let st=s.convert(M.format,M.colorSpace),Mt=s.convert(M.type),Tt,dt=b(M.internalFormat,st,Mt,M.normalized,M.colorSpace,M.isVideoTexture);lt(q,M);let ne=M.mipmaps,bt=M.isVideoTexture!==!0,Dt=it.__version===void 0||W===!0,Ee=$.dataReady,oe=B(M,O);if(M.isDepthTexture)dt=I(M.format===is,M.type),Dt&&(bt?e.texStorage2D(r.TEXTURE_2D,1,dt,O.width,O.height):e.texImage2D(r.TEXTURE_2D,0,dt,O.width,O.height,0,st,Mt,null));else if(M.isDataTexture)if(ne.length>0){bt&&Dt&&e.texStorage2D(r.TEXTURE_2D,oe,dt,ne[0].width,ne[0].height);for(let Et=0,Jt=ne.length;Et<Jt;Et++)Tt=ne[Et],bt?Ee&&e.texSubImage2D(r.TEXTURE_2D,Et,0,0,Tt.width,Tt.height,st,Mt,Tt.data):e.texImage2D(r.TEXTURE_2D,Et,dt,Tt.width,Tt.height,0,st,Mt,Tt.data);M.generateMipmaps=!1}else bt?(Dt&&e.texStorage2D(r.TEXTURE_2D,oe,dt,O.width,O.height),Ee&&(function(Et,Jt,ce,Pe){let _e=Et.updateRanges;if(_e.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,Jt.width,Jt.height,ce,Pe,Jt.data);else{_e.sort((ue,an)=>ue.start-an.start);let Ue=0;for(let ue=1;ue<_e.length;ue++){let an=_e[Ue],en=_e[ue],We=an.start+an.count,fn=Rt(en.start,Jt.width,4),Jn=Rt(an.start,Jt.width,4);en.start<=We+1&&fn===Jn&&Rt(en.start+en.count-1,Jt.width,4)===fn?an.count=Math.max(an.count,en.start+en.count-an.start):(++Ue,_e[Ue]=en)}_e.length=Ue+1;let Le=e.getParameter(r.UNPACK_ROW_LENGTH),Ut=e.getParameter(r.UNPACK_SKIP_PIXELS),he=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,Jt.width);for(let ue=0,an=_e.length;ue<an;ue++){let en=_e[ue],We=Math.floor(en.start/4),fn=Math.ceil(en.count/4),Jn=We%Jt.width,V=Math.floor(We/Jt.width),ss=fn;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Jn),e.pixelStorei(r.UNPACK_SKIP_ROWS,V),e.texSubImage2D(r.TEXTURE_2D,0,Jn,V,ss,1,ce,Pe,Jt.data)}Et.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Le),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(r.UNPACK_SKIP_ROWS,he)}})(M,O,st,Mt)):e.texImage2D(r.TEXTURE_2D,0,dt,O.width,O.height,0,st,Mt,O.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){bt&&Dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,oe,dt,ne[0].width,ne[0].height,O.depth);for(let Et=0,Jt=ne.length;Et<Jt;Et++)if(Tt=ne[Et],M.format!==wr)if(st!==null)if(bt){if(Ee)if(M.layerUpdates.size>0){let ce=np(Tt.width,Tt.height,M.format,M.type);for(let Pe of M.layerUpdates){let _e=Tt.data.subarray(Pe*ce/Tt.data.BYTES_PER_ELEMENT,(Pe+1)*ce/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Et,0,0,Pe,Tt.width,Tt.height,1,st,_e)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Et,0,0,0,Tt.width,Tt.height,O.depth,st,Tt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Et,dt,Tt.width,Tt.height,O.depth,0,Tt.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Ee&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Et,0,0,0,Tt.width,Tt.height,O.depth,st,Mt,Tt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Et,dt,Tt.width,Tt.height,O.depth,0,st,Mt,Tt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{bt&&Dt&&e.texStorage2D(r.TEXTURE_2D,oe,dt,ne[0].width,ne[0].height);for(let Et=0,Jt=ne.length;Et<Jt;Et++)Tt=ne[Et],M.format!==wr?st!==null?bt?Ee&&e.compressedTexSubImage2D(r.TEXTURE_2D,Et,0,0,Tt.width,Tt.height,st,Tt.data):e.compressedTexImage2D(r.TEXTURE_2D,Et,dt,Tt.width,Tt.height,0,Tt.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Ee&&e.texSubImage2D(r.TEXTURE_2D,Et,0,0,Tt.width,Tt.height,st,Mt,Tt.data):e.texImage2D(r.TEXTURE_2D,Et,dt,Tt.width,Tt.height,0,st,Mt,Tt.data)}else if(M.isDataArrayTexture)if(bt){if(Dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,oe,dt,O.width,O.height,O.depth),Ee)if(M.layerUpdates.size>0){let Et=np(O.width,O.height,M.format,M.type);for(let Jt of M.layerUpdates){let ce=O.data.subarray(Jt*Et/O.data.BYTES_PER_ELEMENT,(Jt+1)*Et/O.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Jt,O.width,O.height,1,st,Mt,ce)}M.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,st,Mt,O.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,dt,O.width,O.height,O.depth,0,st,Mt,O.data);else if(M.isData3DTexture)bt?(Dt&&e.texStorage3D(r.TEXTURE_3D,oe,dt,O.width,O.height,O.depth),Ee&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,st,Mt,O.data)):e.texImage3D(r.TEXTURE_3D,0,dt,O.width,O.height,O.depth,0,st,Mt,O.data);else if(M.isFramebufferTexture){if(Dt)if(bt)e.texStorage2D(r.TEXTURE_2D,oe,dt,O.width,O.height);else{let Et=O.width,Jt=O.height;for(let ce=0;ce<oe;ce++)e.texImage2D(r.TEXTURE_2D,ce,dt,Et,Jt,0,st,Mt,null),Et>>=1,Jt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in r){let Et=r.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),O.parentNode!==Et)return Et.appendChild(O),u.add(M),Et.onpaint=Jt=>{let ce=Jt.changedElements;for(let Pe of u)ce.includes(Pe.image)&&(Pe.needsUpdate=!0)},void Et.requestPaint();if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,O);else{let ce=r.RGBA,Pe=r.RGBA,_e=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ce,Pe,_e,O)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ne.length>0){if(bt&&Dt){let Et=ot(ne[0]);e.texStorage2D(r.TEXTURE_2D,oe,dt,Et.width,Et.height)}for(let Et=0,Jt=ne.length;Et<Jt;Et++)Tt=ne[Et],bt?Ee&&e.texSubImage2D(r.TEXTURE_2D,Et,0,0,st,Mt,Tt):e.texImage2D(r.TEXTURE_2D,Et,dt,st,Mt,Tt);M.generateMipmaps=!1}else if(bt){if(Dt){let Et=ot(O);e.texStorage2D(r.TEXTURE_2D,oe,dt,Et.width,Et.height)}Ee&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,st,Mt,O)}else e.texImage2D(r.TEXTURE_2D,0,dt,st,Mt,O);y(M)&&M.mipmapsAutoUpdate===!0&&R(q),it.__version=$.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function Bt(S,M,L,q,W,$){let it=s.convert(L.format,L.colorSpace),O=s.convert(L.type),st=b(L.internalFormat,it,O,L.normalized,L.colorSpace),Mt=n.get(M),Tt=n.get(L);if(Tt.__renderTarget=M,!Mt.__hasExternalTextures){let dt=Math.max(1,M.width>>$),ne=Math.max(1,M.height>>$);W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?e.texImage3D(W,$,st,dt,ne,M.depth,0,it,O,null):e.texImage2D(W,$,st,dt,ne,0,it,O,null)}e.bindFramebuffer(r.FRAMEBUFFER,S),_t(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,q,W,Tt.__webglTexture,0,ht(M)):(W===r.TEXTURE_2D||W>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,q,W,Tt.__webglTexture,$),e.bindFramebuffer(r.FRAMEBUFFER,null)}function j(S,M,L){if(r.bindRenderbuffer(r.RENDERBUFFER,S),M.depthBuffer){let q=M.depthTexture,W=q&&q.isDepthTexture?q.type:null,$=I(M.stencilBuffer,W),it=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;_t(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht(M),$,M.width,M.height):L?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht(M),$,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,$,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,it,r.RENDERBUFFER,S)}else{let q=M.textures;for(let W=0;W<q.length;W++){let $=q[W],it=s.convert($.format,$.colorSpace),O=s.convert($.type),st=b($.internalFormat,it,O,$.normalized,$.colorSpace);_t(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ht(M),st,M.width,M.height):L?r.renderbufferStorageMultisample(r.RENDERBUFFER,ht(M),st,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,st,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Gt(S,M,L){let q=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,S),!M.depthTexture||!M.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(M.depthTexture);W.__renderTarget=M;let $=q?M.depthTexture.image[0]:M.depthTexture.image;W.__webglTexture&&$.width===M.width&&$.height===M.height||($.width=M.width,$.height=M.height,M.depthTexture.needsUpdate=!0),q?et(M.depthTexture,0):k(M.depthTexture,0);let it=W.__webglTexture,O=ht(M),st=q?r.TEXTURE_CUBE_MAP_POSITIVE_X+L:r.TEXTURE_2D,Mt=M.depthTexture.format===is?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(M.depthTexture.format===eo)_t(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,st,it,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,st,it,0);else{if(M.depthTexture.format!==is)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");_t(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,st,it,0,O):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,st,it,0)}}function $t(S){let M=n.get(S),L=S.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==S.depthTexture){let q=S.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let W=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",W)};q.addEventListener("dispose",W),M.__depthDisposeCallback=W}M.__boundDepthTexture=q}if(S.depthTexture&&!M.__autoAllocateDepthBuffer)if(L)for(let q=0;q<6;q++)Gt(M.__webglFramebuffer[q],S,q);else S.texture.mipmaps.length>0?Gt(M.__webglFramebuffer[0],S,0):Gt(M.__webglFramebuffer,S,0);else if(L){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=r.createRenderbuffer(),j(M.__webglDepthbuffer[q],S,!1);else{let W=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[q];r.bindRenderbuffer(r.RENDERBUFFER,$),r.framebufferRenderbuffer(r.FRAMEBUFFER,W,r.RENDERBUFFER,$)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),j(M.__webglDepthbuffer,S,!1);else{let q=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,W=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,W),r.framebufferRenderbuffer(r.FRAMEBUFFER,q,r.RENDERBUFFER,W)}e.bindFramebuffer(r.FRAMEBUFFER,null)}let mt=[];function ht(S){return Math.min(i.maxSamples,S.samples)}function _t(S){let M=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function D(S,M){let L=S.colorSpace,q=S.format,W=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||L!==xh&&L!==Ls&&(me.getTransfer(L)===Ie?q===wr&&W===Fi||te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",L)),M}function ot(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=function(){let S=nt;return S>=i.maxTextures&&te("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+i.maxTextures),nt+=1,S},this.resetTextureUnits=function(){nt=0},this.getTextureUnits=function(){return nt},this.setTextureUnits=function(S){nt=S},this.setTexture2D=k,this.setTexture2DArray=function(S,M){let L=n.get(S);S.isRenderTargetTexture===!1&&S.version>0&&L.__version!==S.version?St(L,S,M):(S.isExternalTexture&&(L.__webglTexture=S.sourceTexture?S.sourceTexture:null),e.bindTexture(r.TEXTURE_2D_ARRAY,L.__webglTexture,r.TEXTURE0+M))},this.setTexture3D=function(S,M){let L=n.get(S);S.isRenderTargetTexture===!1&&S.version>0&&L.__version!==S.version?St(L,S,M):e.bindTexture(r.TEXTURE_3D,L.__webglTexture,r.TEXTURE0+M)},this.setTextureCube=et,this.rebindTextures=function(S,M,L){let q=n.get(S);M!==void 0&&Bt(q.__webglFramebuffer,S,S.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),L!==void 0&&$t(S)},this.setupRenderTarget=function(S){let M=S.texture,L=n.get(S),q=n.get(M);S.addEventListener("dispose",G),H(S);let W=S.textures,$=S.isWebGLCubeRenderTarget===!0,it=W.length>1;if(it||(q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture()),q.__version=M.version,a.memory.textures++),$){L.__webglFramebuffer=[];for(let O=0;O<6;O++)if(M.mipmaps.length>0){L.__webglFramebuffer[O]=[];for(let st=0;st<M.mipmaps.length;st++)L.__webglFramebuffer[O][st]=r.createFramebuffer()}else L.__webglFramebuffer[O]=r.createFramebuffer()}else{if(M.mipmaps.length>0){L.__webglFramebuffer=[];for(let O=0;O<M.mipmaps.length;O++)L.__webglFramebuffer[O]=r.createFramebuffer()}else L.__webglFramebuffer=r.createFramebuffer();if(it)for(let O=0,st=W.length;O<st;O++){let Mt=n.get(W[O]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=r.createTexture(),a.memory.textures++)}if(S.samples>0&&_t(S)===!1){L.__webglMultisampledFramebuffer=r.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let O=0;O<W.length;O++){let st=W[O];L.__webglColorRenderbuffer[O]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,L.__webglColorRenderbuffer[O]);let Mt=s.convert(st.format,st.colorSpace),Tt=s.convert(st.type),dt=b(st.internalFormat,Mt,Tt,st.normalized,st.colorSpace,S.isXRRenderTarget===!0),ne=ht(S);r.renderbufferStorageMultisample(r.RENDERBUFFER,ne,dt,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+O,r.RENDERBUFFER,L.__webglColorRenderbuffer[O])}r.bindRenderbuffer(r.RENDERBUFFER,null),S.depthBuffer&&(L.__webglDepthRenderbuffer=r.createRenderbuffer(),j(L.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if($){e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture),lt(r.TEXTURE_CUBE_MAP,M);for(let O=0;O<6;O++)if(M.mipmaps.length>0)for(let st=0;st<M.mipmaps.length;st++)Bt(L.__webglFramebuffer[O][st],S,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+O,st);else Bt(L.__webglFramebuffer[O],S,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);y(M)?R(r.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(it){for(let O=0,st=W.length;O<st;O++){let Mt=W[O],Tt=n.get(Mt),dt=r.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(dt=S.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,Tt.__webglTexture),lt(dt,Mt),Bt(L.__webglFramebuffer,S,Mt,r.COLOR_ATTACHMENT0+O,dt,0),y(Mt)&&R(dt)}e.unbindTexture()}else{let O=r.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(O=S.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(O,q.__webglTexture),lt(O,M),M.mipmaps.length>0)for(let st=0;st<M.mipmaps.length;st++)Bt(L.__webglFramebuffer[st],S,M,r.COLOR_ATTACHMENT0,O,st);else Bt(L.__webglFramebuffer,S,M,r.COLOR_ATTACHMENT0,O,0);y(M)?R(O):M.mipmaps.length>0&&r.texParameteri(O,r.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&$t(S)},this.updateRenderTargetMipmap=function(S){let M=S.textures;for(let L=0,q=M.length;L<q;L++){let W=M[L];if(y(W)&&W.mipmapsAutoUpdate===!0){let $=w(S),it=n.get(W).__webglTexture;e.bindTexture($,it),R($),e.unbindTexture()}}},this.updateMultisampleRenderTarget=function(S){if(S.samples>0){if(_t(S)===!1){let M=S.textures,L=S.width,q=S.height,W=r.COLOR_BUFFER_BIT,$=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,it=n.get(S),O=M.length>1;if(O)for(let st=0;st<M.length;st++)e.bindFramebuffer(r.FRAMEBUFFER,it.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,it.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let st=0;st<M.length;st++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(W|=r.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(W|=r.STENCIL_BUFFER_BIT)),O){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,it.__webglColorRenderbuffer[st]);let Mt=n.get(M[st]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Mt,0)}r.blitFramebuffer(0,0,L,q,0,0,L,q,W,r.NEAREST),l===!0&&(mt.length=0,mt.push(r.COLOR_ATTACHMENT0+st),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&mt.push($),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),O)for(let st=0;st<M.length;st++){e.bindFramebuffer(r.FRAMEBUFFER,it.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,it.__webglColorRenderbuffer[st]);let Mt=n.get(M[st]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,it.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.TEXTURE_2D,Mt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let M=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}},this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=_t,this.dispose=function(){for(let S of d){let M=S.deref();M!==void 0&&(M.isRenderTarget===!0?J(M):z(M))}d.clear(),u.clear()}}function KM(r,t){return{convert:function(e,n=Ls){let i,s=me.getTransfer(n);if(e===Fi)return r.UNSIGNED_BYTE;if(e===ad)return r.UNSIGNED_SHORT_4_4_4_4;if(e===od)return r.UNSIGNED_SHORT_5_5_5_1;if(e===Tm)return r.UNSIGNED_INT_5_9_9_9_REV;if(e===Em)return r.UNSIGNED_INT_10F_11F_11F_REV;if(e===Sm)return r.BYTE;if(e===bm)return r.SHORT;if(e===Nl)return r.UNSIGNED_SHORT;if(e===sd)return r.INT;if(e===ns)return r.UNSIGNED_INT;if(e===Er)return r.FLOAT;if(e===xn)return r.HALF_FLOAT;if(e===wm)return r.ALPHA;if(e===Am)return r.RGB;if(e===wr)return r.RGBA;if(e===eo)return r.DEPTH_COMPONENT;if(e===is)return r.DEPTH_STENCIL;if(e===Rm)return r.RED;if(e===ld)return r.RED_INTEGER;if(e===Is)return r.RG;if(e===cd)return r.RG_INTEGER;if(e===hd)return r.RGBA_INTEGER;if(e===fh||e===mh||e===gh||e===vh)if(s===Ie){if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(e===fh)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===mh)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===gh)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===vh)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(e===fh)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===mh)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===gh)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===vh)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(e===ud||e===dd||e===pd||e===fd){if(i=t.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(e===ud)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===dd)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===pd)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===fd)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(e===md||e===gd||e===vd||e===_d||e===yd||e===_h||e===xd){if(i=t.get("WEBGL_compressed_texture_etc"),i===null)return null;if(e===md||e===gd)return s===Ie?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(e===vd)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(e===_d)return i.COMPRESSED_R11_EAC;if(e===yd)return i.COMPRESSED_SIGNED_R11_EAC;if(e===_h)return i.COMPRESSED_RG11_EAC;if(e===xd)return i.COMPRESSED_SIGNED_RG11_EAC}if(e===Md||e===Sd||e===bd||e===Td||e===Ed||e===wd||e===Ad||e===Rd||e===Cd||e===Pd||e===Id||e===Ld||e===Nd||e===Dd){if(i=t.get("WEBGL_compressed_texture_astc"),i===null)return null;if(e===Md)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Sd)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===bd)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===Td)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Ed)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===wd)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===Ad)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Rd)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Cd)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Pd)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Id)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===Ld)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===Nd)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===Dd)return s===Ie?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(e===Ud||e===Od||e===Fd){if(i=t.get("EXT_texture_compression_bptc"),i===null)return null;if(e===Ud)return s===Ie?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===Od)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===Fd)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(e===Bd||e===zd||e===yh||e===Hd){if(i=t.get("EXT_texture_compression_rgtc"),i===null)return null;if(e===Bd)return i.COMPRESSED_RED_RGTC1_EXT;if(e===zd)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===yh)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===Hd)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return e===Ps?r.UNSIGNED_INT_24_8:r[e]!==void 0?r[e]:null}}}var QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tS=`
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

}`,gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new rl(t.texture);t.depthNear===e.depthNear&&t.depthFar===e.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:QM,fragmentShader:tS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vp=class extends Ki{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,_=typeof XRWebGLBinding<"u",v=new gp,m={},x=e.getContextAttributes(),y=null,R=null,w=[],b=[],I=new at,B=null,H=null,U=new Fn;U.viewport=new Se;let Q=new Fn;Q.viewport=new Se;let G=[U,Q],z=new oh,J=null,ut=null;function nt(lt){let xt=b.indexOf(lt.inputSource);if(xt===-1)return;let Rt=w[xt];Rt!==void 0&&(Rt.update(lt.inputSource,lt.frame,c||a),Rt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function k(){i.removeEventListener("select",nt),i.removeEventListener("selectstart",nt),i.removeEventListener("selectend",nt),i.removeEventListener("squeeze",nt),i.removeEventListener("squeezestart",nt),i.removeEventListener("squeezeend",nt),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",et);for(let lt=0;lt<w.length;lt++){let xt=b[lt];xt!==null&&(b[lt]=null,w[lt].disconnect(xt))}J=null,ut=null,v.reset();for(let lt in m)delete m[lt];if(t.setRenderTarget(y),p=null,f=null,u=null,i=null,R=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(I.width,I.height,!1),H!==null){let lt=H.camera;lt.fov=H.fov,lt.zoom=H.zoom,lt.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}function et(lt){for(let xt=0;xt<lt.removed.length;xt++){let Rt=lt.removed[xt],St=b.indexOf(Rt);St>=0&&(b[St]=null,w[St].disconnect(Rt))}for(let xt=0;xt<lt.added.length;xt++){let Rt=lt.added[xt],St=b.indexOf(Rt);if(St===-1){for(let j=0;j<w.length;j++){if(j>=b.length){b.push(Rt),St=j;break}if(b[j]===null){b[j]=Rt,St=j;break}}if(St===-1)break}let Bt=w[St];Bt&&Bt.connect(Rt)}}function gt(lt,xt){xt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(xt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let xt=w[lt];return xt===void 0&&(xt=new Ua,w[lt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(lt){let xt=w[lt];return xt===void 0&&(xt=new Ua,w[lt]=xt),xt.getGripSpace()},this.getHand=function(lt){let xt=w[lt];return xt===void 0&&(xt=new Ua,w[lt]=xt),xt.getHandSpace()},this.setFramebufferScaleFactor=function(lt){s=lt,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(lt){if(i=lt,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",nt),i.addEventListener("selectstart",nt),i.addEventListener("selectend",nt),i.addEventListener("squeeze",nt),i.addEventListener("squeezestart",nt),i.addEventListener("squeezeend",nt),i.addEventListener("end",k),i.addEventListener("inputsourceschange",et),x.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Rt=null,St=null;x.depth&&(St=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=x.stencil?is:eo,Rt=x.stencil?Ps:ns);let Bt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Bt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new tn(f.textureWidth,f.textureHeight,{format:wr,type:Fi,depthTexture:new xr(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new tn(p.framebufferWidth,p.framebufferHeight,{format:wr,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()},this.updateCamera=function(lt){if(i===null)return;let xt=lt.near,Rt=lt.far;v.texture!==null&&(v.depthNear>0&&(xt=v.depthNear),v.depthFar>0&&(Rt=v.depthFar)),z.near=Q.near=U.near=xt,z.far=Q.far=U.far=Rt,J===z.near&&ut===z.far||(i.updateRenderState({depthNear:z.near,depthFar:z.far}),J=z.near,ut=z.far),z.layers.mask=6|lt.layers.mask,U.layers.mask=-5&z.layers.mask,Q.layers.mask=-3&z.layers.mask;let St=lt.parent,Bt=z.cameras;gt(z,St);for(let j=0;j<Bt.length;j++)gt(Bt[j],St);z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse),H===null&&lt.isPerspectiveCamera&&(H={camera:lt,fov:lt.fov,zoom:lt.zoom}),(function(j,Gt,$t){$t===null?j.matrix.copy(Gt.matrixWorld):(j.matrix.copy($t.matrixWorld),j.matrix.invert(),j.matrix.multiply(Gt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Gt.projectionMatrix),j.projectionMatrixInverse.copy(Gt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=2*La*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)})(lt,z,St)},this.getCamera=function(){return z},this.getFoveation=function(){if(f!==null||p!==null)return l},this.setFoveation=function(lt){l=lt,f!==null&&(f.fixedFoveation=lt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=lt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(lt){return m[lt]};let Nt=null,Ft=new pg;Ft.setAnimationLoop(function(lt,xt){if(h=xt.getViewerPose(c||a),d=xt,h!==null){let Rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(R,p.framebuffer),t.setRenderTarget(R));let St=!1;Rt.length!==z.cameras.length&&(z.cameras.length=0,St=!0);for(let j=0;j<Rt.length;j++){let Gt=Rt[j],$t=null;if(p!==null)$t=p.getViewport(Gt);else{let ht=u.getViewSubImage(f,Gt);$t=ht.viewport,j===0&&(t.setRenderTargetTextures(R,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(R))}let mt=G[j];mt===void 0&&(mt=new Fn,mt.layers.enable(j),mt.viewport=new Se,G[j]=mt),mt.matrix.fromArray(Gt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Gt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set($t.x,$t.y,$t.width,$t.height),j===0&&(z.matrix.copy(mt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),St===!0&&z.cameras.push(mt)}let Bt=i.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let j=u.getDepthInformation(Rt[0]);j&&j.isValid&&j.texture&&v.init(j,i.renderState)}if(Bt&&Bt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let j=0;j<Rt.length;j++){let Gt=Rt[j].camera;if(Gt){let $t=m[Gt];$t||($t=new rl,m[Gt]=$t);let mt=u.getCameraImage(Gt);$t.sourceTexture=mt}}}}for(let Rt=0;Rt<w.length;Rt++){let St=b[Rt],Bt=w[Rt];St!==null&&Bt!==void 0&&Bt.update(St,xt,c||a)}Nt&&Nt(lt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),d=null}),this.setAnimationLoop=function(lt){Nt=lt},this.dispose=function(){}}},eS=new Yt,Mg=new re;function nS(r,t){function e(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,e(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,e(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,e(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===Cn&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,e(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===Cn&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,e(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,e(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,e(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=t.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,i.envMapRotation.value.setFromMatrix4(eS.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&i.envMapRotation.value.premultiply(Mg),i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,e(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,e(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,tp(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isNodeMaterial?s.uniformsNeedUpdate=!1:s.isMeshBasicMaterial?n(i,s):s.isMeshLambertMaterial?(n(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s),s.envMap&&(i.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Cn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let u=t.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,u,f){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*f,h.map&&(c.map.value=h.map,e(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,e(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,e(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function iS(r,t,e,n){let i={},s={};function a(u,f,p,d){if((function(_,v,m,x){let y=_.value,R=v+"_"+m;if(Array.isArray(y)){x[R]===void 0&&(x[R]=[]);let w=x[R],b=!1;for(let I=0;I<y.length;I++)l(y[I],w,I)===!0&&(b=!0);return b}return l(y,x,R)})(u,f,p,d)===!0){let _=u.__offset,v=u.value;if(Array.isArray(v)){let m=0;for(let x=0;x<v.length;x++){let y=v[x],R=c(y,!0);o(y,u.__data,m),m+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else o(v,u.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,u.__data)}}function o(u,f,p){typeof u=="number"||typeof u=="boolean"?f[p]=u:u.isMatrix3?(f[p]=u.elements[0],f[p+1]=u.elements[1],f[p+2]=u.elements[2],f[p+3]=0,f[p+4]=u.elements[3],f[p+5]=u.elements[4],f[p+6]=u.elements[5],f[p+7]=0,f[p+8]=u.elements[6],f[p+9]=u.elements[7],f[p+10]=u.elements[8],f[p+11]=0):ArrayBuffer.isView(u)?f.set(u.subarray(0,f.length-p),p):u.toArray(f,p)}function l(u,f,p){if(f[p]===void 0)return typeof u=="number"||typeof u=="boolean"?f[p]=u:ArrayBuffer.isView(u)?f[p]=u.slice():f[p]=u.clone(),!0;{let d=f[p];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return f[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,f){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):te("WebGLRenderer: Unsupported uniform value type.",u),f===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let f=u.target;f.removeEventListener("dispose",h),r.deleteBuffer(i[f.id]),delete i[f.id],delete s[f.id]}return{bind:function(u,f){let p=f.program;n.uniformBlockBinding(u,p,i[u.id])},update:function(u,f){let p=i[u.id];p===void 0&&((function(v){let m=v.uniforms,x=0,y=16;for(let w=0,b=m.length;w<b;w++){let I=Array.isArray(m[w])?m[w]:[m[w]];for(let B=0,H=I.length;B<H;B++){let U=I[B],Q=Array.isArray(U.value)?U.value:[U.value],G=Array.isArray(m[w])||Array.isArray(U.value),z=x;for(let ut=0,nt=Q.length;ut<nt;ut++){let k=c(Q[ut],G),et=x%y,gt=et%k.boundary,Nt=et+gt;x+=gt,Nt!==0&&y-Nt<k.storage&&(x+=y-Nt),ut===0&&(z=x),x+=k.storage}let J=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new J((x-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let R=x%y;R>0&&(x+=y-R),v.__size=x,v.__cache={}})(u),p=(function(v){let m=r.createBuffer(),x=v.__size,y=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,m),r.bufferData(r.UNIFORM_BUFFER,x,y),r.bindBuffer(r.UNIFORM_BUFFER,null),m})(u),i[u.id]=p,u.addEventListener("dispose",h));let d=f.program;n.updateUBOMapping(u,d);let _=t.render.frame;s[u.id]!==_&&((function(v){let m=i[v.id],x=v.uniforms,y=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,m);for(let R=0,w=x.length;R<w;R++){let b=x[R];if(Array.isArray(b))for(let I=0,B=b.length;I<B;I++)a(b[I],R,I,y);else a(b,R,0,y)}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=_)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);i={},s={}}}}Mg.set(-1,0,0,0,1,0,0,0,1);var rS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tr=null;function sS(){return tr===null&&(tr=new Qo(rS,16,16,Is,xn),tr.name="DFG_LUT",tr.minFilter=Ai,tr.magFilter=Ai,tr.wrapS=dh,tr.wrapT=dh,tr.generateMipmaps=!1,tr.needsUpdate=!0),tr}var Eh=class{constructor(t={}){let{canvas:e=Um(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Fi}=t,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=p,v=new Set([hd,cd,ld]),m=new Set([Fi,ns,Nl,Ps,ad,od]),x=new Uint32Array(4),y=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},w=null,b=null,I=[],B=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,Q=!1,G=null,z=null,J=null,ut=null;this._outputColorSpace=no;let nt=0,k=0,et=null,gt=-1,Nt=null,Ft=new Se,lt=new Se,xt=null,Rt=new Ct(0),St=0,Bt=e.width,j=e.height,Gt=1,$t=null,mt=null,ht=new Se(0,0,Bt,j),_t=new Se(0,0,Bt,j),D=!1,ot=new yr,S=new el,M=!1,L=!1,q=new Yt,W=new A,$=new Se,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function st(){return et===null?Gt:1}let Mt,Tt,dt,ne,bt,Dt,Ee,oe,Et,Jt,ce,Pe,_e,Ue,Le,Ut,he,ue,an,en,We,fn,Jn,V=n;function ss(T,X){return e.getContext(T,X)}try{let T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",as,!1),e.addEventListener("webglcontextrestored",$n,!1),e.addEventListener("webglcontextcreationerror",Kn,!1),V===null){let X="webgl2";if(V=ss(X,T),V===null)throw ss(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Us()}catch(T){throw e.removeEventListener("webglcontextlost",as,!1),e.removeEventListener("webglcontextrestored",$n,!1),e.removeEventListener("webglcontextcreationerror",Kn,!1),ee("WebGLRenderer: "+T.message),T}function Us(){Mt=new v1(V),Mt.init(),We=new KM(V,Mt),Tt=new c1(V,Mt,t,We),dt=new JM(V,Mt),Tt.reversedDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),z=V.createFramebuffer(),J=V.createFramebuffer(),ut=V.createFramebuffer(),ne=new x1(V),bt=new OM,Dt=new $M(V,Mt,dt,bt,Tt,We,ne),Ee=new g1(U),oe=new E_(V),fn=new o1(V,oe),Et=new _1(V,oe,ne,fn),Jt=new S1(V,Et,oe,fn,ne),ue=new M1(V,Tt,Dt),Le=new h1(bt),ce=new UM(U,Ee,Mt,Tt,fn,Le),Pe=new nS(U,bt),_e=new BM,Ue=new WM(Mt),he=new a1(U,Ee,dt,Jt,d,l),Ut=new ZM(U,Jt,Tt),Jn=new iS(V,ne,Tt,dt),an=new l1(V,Mt,ne),en=new y1(V,Mt,ne),ne.programs=ce.programs,U.capabilities=Tt,U.extensions=Mt,U.properties=bt,U.renderLists=_e,U.shadowMap=Ut,U.state=dt,U.info=ne}_!==Fi&&(H=new T1(_,e.width,e.height,o,i,s));let Xe=new vp(U,V);function as(T){T.preventDefault(),Zo("WebGLRenderer: Context Lost."),Q=!0}function $n(){Zo("WebGLRenderer: Context Restored."),Q=!1;let T=ne.autoReset,X=Ut.enabled,tt=Ut.autoUpdate,ct=Ut.needsUpdate,rt=Ut.type;Us(),ne.autoReset=T,Ut.enabled=X,Ut.autoUpdate=tt,Ut.needsUpdate=ct,Ut.type=rt}function Kn(T){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function co(T){let X=T.target;X.removeEventListener("dispose",co),(function(tt){(function(ct){let rt=bt.get(ct).programs;rt!==void 0&&(rt.forEach(function(wt){ce.releaseProgram(wt)}),ct.isShaderMaterial&&ce.releaseShaderCache(ct))})(tt),bt.remove(tt)})(X)}function Os(T,X,tt,ct){G!==null&&T.isNodeMaterial&&G.setObject(ct,T),M===!0&&Le.setState(T,tt,!1),T.transparent===!0&&T.side===Ei&&T.forceSinglePass===!1?(T.side=Cn,T.needsUpdate=!0,Ke(T,X,ct),T.side=Ka,T.needsUpdate=!0,Ke(T,X,ct),T.side=Ei):Ke(T,X,ct)}this.xr=Xe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=Mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Gt},this.setPixelRatio=function(T){T!==void 0&&(Gt=T,this.setSize(Bt,j,!1))},this.getSize=function(T){return T.set(Bt,j)},this.setSize=function(T,X,tt=!0){Xe.isPresenting?te("WebGLRenderer: Can't change size while VR device is presenting."):(Bt=T,j=X,e.width=Math.floor(T*Gt),e.height=Math.floor(X*Gt),tt===!0&&(e.style.width=T+"px",e.style.height=X+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,T,X))},this.getDrawingBufferSize=function(T){return T.set(Bt*Gt,j*Gt).floor()},this.setDrawingBufferSize=function(T,X,tt){Bt=T,j=X,Gt=tt,e.width=Math.floor(T*tt),e.height=Math.floor(X*tt),this.setViewport(0,0,T,X)},this.setEffects=function(T){if(_!==Fi){if(T){for(let X=0;X<T.length;X++)if(T[X].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(T||[])}else ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(T){return T.copy(Ft)},this.getViewport=function(T){return T.copy(ht)},this.setViewport=function(T,X,tt,ct){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,X,tt,ct),dt.viewport(Ft.copy(ht).multiplyScalar(st()).round())},this.getScissor=function(T){return T.copy(_t)},this.setScissor=function(T,X,tt,ct){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,X,tt,ct),dt.scissor(lt.copy(_t).multiplyScalar(st()).round())},this.getScissorTest=function(){return D},this.setScissorTest=function(T){dt.setScissorTest(D=T)},this.setOpaqueSort=function(T){$t=T},this.setTransparentSort=function(T){mt=T},this.getClearColor=function(T){return T.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,tt=!0){let ct=0;if(T){let rt=!1;if(et!==null){let wt=et.texture.format;rt=v.has(wt)}if(rt){let wt=et.texture.type,Pt=m.has(wt),It=he.getClearColor(),zt=he.getClearAlpha(),Zt=It.r,ge=It.g,ye=It.b;Pt?(x[0]=Zt,x[1]=ge,x[2]=ye,x[3]=zt,V.clearBufferuiv(V.COLOR,0,x)):(y[0]=Zt,y[1]=ge,y[2]=ye,y[3]=zt,V.clearBufferiv(V.COLOR,0,y))}else ct|=V.COLOR_BUFFER_BIT}X&&(ct|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(ct|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&V.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),G=T},this.dispose=function(){e.removeEventListener("webglcontextlost",as,!1),e.removeEventListener("webglcontextrestored",$n,!1),e.removeEventListener("webglcontextcreationerror",Kn,!1),he.dispose(),_e.dispose(),Ue.dispose(),Dt.dispose(),bt.dispose(),Ee.dispose(),Jt.dispose(),Et.dispose(),fn.dispose(),Jn.dispose(),ce.dispose(),Xe.dispose(),Xe.removeEventListener("sessionstart",ho),Xe.removeEventListener("sessionend",Bs),Qn.stop()},this.renderBufferDirect=function(T,X,tt,ct,rt,wt){X===null&&(X=it);let Pt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,It=(function(ie,Fe,nn,qt,Kt){Fe.isScene!==!0&&(Fe=it),Dt.resetTextureUnits();let ti=Fe.fog,ks=qt.isMeshStandardMaterial||qt.isMeshLambertMaterial||qt.isMeshPhongMaterial?Fe.environment:null,ei=et===null?U.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:me.workingColorSpace,sr=qt.isMeshStandardMaterial||qt.isMeshLambertMaterial&&!qt.envMap||qt.isMeshPhongMaterial&&!qt.envMap,ni=Ee.get(qt.envMap||ks,sr),Ci=qt.vertexColors===!0&&!!nn.attributes.color&&nn.attributes.color.itemSize===4,Nn=!!nn.attributes.tangent&&(!!qt.normalMap||qt.anisotropy>0),Ws=!!nn.morphAttributes.position,Gn=!!nn.morphAttributes.normal,fe=!!nn.morphAttributes.color,ls=wi;qt.toneMapped&&(et!==null&&et.isXRRenderTarget!==!0||(ls=U.toneMapping));let Xs=nn.morphAttributes.position||nn.morphAttributes.normal||nn.morphAttributes.color,Rr=Xs!==void 0?Xs.length:0,se=bt.get(qt),ci=b.state.lights;if(M===!0&&(L===!0||ie!==Nt)){let be=ie===Nt&&qt.id===gt;Le.setState(qt,ie,be)}let hi=!1,uo=!1;qt.version===se.__version?se.needsLights&&se.lightsStateVersion!==ci.state.version||Kt.isBatchedMesh&&se.batching===!1?hi=!0:Kt.isBatchedMesh||se.batching!==!0?Kt.isBatchedMesh&&se.batchingColor===!0&&Kt._colorsTexture===null||Kt.isBatchedMesh&&se.batchingColor===!1&&Kt._colorsTexture!==null||Kt.isInstancedMesh&&se.instancing===!1?hi=!0:Kt.isInstancedMesh||se.instancing!==!0?Kt.isSkinnedMesh&&se.skinning===!1?hi=!0:Kt.isSkinnedMesh||se.skinning!==!0?Kt.isInstancedMesh&&se.instancingColor===!0&&Kt.instanceColor===null||Kt.isInstancedMesh&&se.instancingColor===!1&&Kt.instanceColor!==null||Kt.isInstancedMesh&&se.instancingMorph===!0&&Kt.morphTexture===null||Kt.isInstancedMesh&&se.instancingMorph===!1&&Kt.morphTexture!==null||se.envMap!==ni||qt.fog===!0&&se.fog!==ti?hi=!0:se.numClippingPlanes===void 0||se.numClippingPlanes===Le.numPlanes&&se.numIntersection===Le.numIntersection?se.vertexAlphas!==Ci||se.vertexTangents!==Nn||se.morphTargets!==Ws||se.morphNormals!==Gn||se.morphColors!==fe||se.morphTargetsCount!==Rr||se.numLightProbeGrids!==mn(b.state.lightProbeGridArray)?hi=!0:se.outputColorSpace===ei&&se.toneMapping===ls||(uo=!0):hi=!0:hi=!0:hi=!0:hi=!0:(hi=!0,se.__version=qt.version);let ii=se.currentProgram;hi!==!0&&uo!==!0||(ii=uo===!0?(function(be,ri,si,Mi,kl){let Sn=bt.get(be),js=Sn.currentProgram.id+","+Mi+","+kl,ar=Sn.programVariants.get(js);return ar===void 0?(ar=Ke(be,ri,si),Sn.programVariants.set(js,ar)):(Sn.currentProgram=ar,Sn.uniformsList=null,Sn.outputColorSpace=Mi,Sn.toneMapping=kl),ar})(qt,Fe,Kt,ei,ls):Ke(qt,Fe,Kt),G&&qt.isNodeMaterial&&G.onUpdateProgram(qt,ii,se));let Vl=!1,cs=!1,Hi=!1,Ae=ii.getUniforms(),gn=se.uniforms;if(dt.useProgram(ii.program)&&(Vl=!0,cs=!0,Hi=!0),qt.id!==gt&&(gt=qt.id,cs=!0),Vl||Nt!==ie){dt.buffers.depth.getReversed()&&ie.reversedDepth!==!0&&(ie._reversedDepth=!0,ie.updateProjectionMatrix()),Ae.setValue(V,"projectionMatrix",ie.projectionMatrix),Ae.setValue(V,"viewMatrix",ie.matrixWorldInverse);let be=Ae.map.cameraPosition;be!==void 0&&be.setValue(V,W.setFromMatrixPosition(ie.matrixWorld)),Tt.logarithmicDepthBuffer&&Ae.setValue(V,"logDepthBufFC",2/(Math.log(ie.far+1)/Math.LN2)),(qt.isMeshPhongMaterial||qt.isMeshToonMaterial||qt.isMeshLambertMaterial||qt.isMeshBasicMaterial||qt.isMeshStandardMaterial||qt.isShaderMaterial)&&Ae.setValue(V,"isOrthographic",ie.isOrthographicCamera===!0),Nt!==ie&&(Nt=ie,cs=!0,Hi=!0)}if(se.needsLights&&(ci.state.sunShadowMap.length>0&&Ae.setValue(V,"sunShadowMap",ci.state.sunShadowMap,Dt),ci.state.directionalShadowMap.length>0&&Ae.setValue(V,"directionalShadowMap",ci.state.directionalShadowMap,Dt),ci.state.spotShadowMap.length>0&&Ae.setValue(V,"spotShadowMap",ci.state.spotShadowMap,Dt),ci.state.pointShadowMap.length>0&&Ae.setValue(V,"pointShadowMap",ci.state.pointShadowMap,Dt)),Kt.isSkinnedMesh){Ae.setOptional(V,Kt,"bindMatrix"),Ae.setOptional(V,Kt,"bindMatrixInverse");let be=Kt.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),Ae.setValue(V,"boneTexture",be.boneTexture,Dt))}Kt.isBatchedMesh&&(Ae.setOptional(V,Kt,"batchingTexture"),Ae.setValue(V,"batchingTexture",Kt._matricesTexture,Dt),Ae.setOptional(V,Kt,"batchingIdTexture"),Ae.setValue(V,"batchingIdTexture",Kt._indirectTexture,Dt),Ae.setOptional(V,Kt,"batchingColorTexture"),Kt._colorsTexture!==null&&Ae.setValue(V,"batchingColorTexture",Kt._colorsTexture,Dt));let Cr=nn.morphAttributes;if(Cr.position===void 0&&Cr.normal===void 0&&Cr.color===void 0||ue.update(Kt,nn,ii),(cs||se.receiveShadow!==Kt.receiveShadow)&&(se.receiveShadow=Kt.receiveShadow,Ae.setValue(V,"receiveShadow",Kt.receiveShadow)),(qt.isMeshStandardMaterial||qt.isMeshLambertMaterial||qt.isMeshPhongMaterial)&&qt.envMap===null&&Fe.environment!==null&&(gn.envMapIntensity.value=Fe.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=sS()),cs){if(Ae.setValue(V,"toneMappingExposure",U.toneMappingExposure),se.needsLights&&(Vn=Hi,(Mn=gn).ambientLightColor.needsUpdate=Vn,Mn.lightProbe.needsUpdate=Vn,Mn.sunLights.needsUpdate=Vn,Mn.sunLightShadows.needsUpdate=Vn,Mn.directionalLights.needsUpdate=Vn,Mn.directionalLightShadows.needsUpdate=Vn,Mn.pointLights.needsUpdate=Vn,Mn.pointLightShadows.needsUpdate=Vn,Mn.spotLights.needsUpdate=Vn,Mn.spotLightShadows.needsUpdate=Vn,Mn.rectAreaLights.needsUpdate=Vn,Mn.hemisphereLights.needsUpdate=Vn),ti&&qt.fog===!0&&Pe.refreshFogUniforms(gn,ti),Pe.refreshMaterialUniforms(gn,qt,Gt,j,b.state.transmissionRenderTarget[ie.id]),se.needsLights&&se.numLightProbeGrids>0){let be=R,ri=0;for(let si of b.state.lightProbeGridArray)si.texture!==null&&(be.textures[ri]=si.texture,be.min[ri]=si.boundingBox.min,be.max[ri]=si.boundingBox.max,be.resolution[ri]=si.resolution,ri++);for(let si in be)be[si].length=ri;gn.probesSH.value=be.textures,gn.probesMin.value=be.min,gn.probesMax.value=be.max,gn.probesResolution.value=be.resolution}ro.upload(V,Gs(se),gn,Dt)}var Mn,Vn;if(qt.isShaderMaterial&&qt.uniformsNeedUpdate===!0&&(ro.upload(V,Gs(se),gn,Dt),qt.uniformsNeedUpdate=!1),qt.isSpriteMaterial&&Ae.setValue(V,"center",Kt.center),Ae.setValue(V,"modelViewMatrix",Kt.modelViewMatrix),Ae.setValue(V,"normalMatrix",Kt.normalMatrix),Ae.setValue(V,"modelMatrix",Kt.matrixWorld),qt.uniformsGroups!==void 0){let be=qt.uniformsGroups;for(let ri=0,si=be.length;ri<si;ri++){let Mi=be[ri];Jn.update(Mi,ii),Jn.bind(Mi,ii)}}return ii})(T,X,tt,ct,rt);dt.setMaterial(ct,Pt);let zt=tt.index,Zt=1;if(ct.wireframe===!0){if(zt=Et.getWireframeAttribute(tt),zt===void 0)return;Zt=2}let ge=tt.drawRange,ye=tt.attributes.position,Ht=ge.start*Zt,le=(ge.start+ge.count)*Zt;wt!==null&&(Ht=Math.max(Ht,wt.start*Zt),le=Math.min(le,(wt.start+wt.count)*Zt)),zt!==null?(Ht=Math.max(Ht,0),le=Math.min(le,zt.count)):ye!=null&&(Ht=Math.max(Ht,0),le=Math.min(le,ye.count));let Ye=le-Ht;if(Ye<0||Ye===1/0)return;let Oe;fn.setup(rt,ct,It,tt,zt);let Ne=an;if(zt!==null&&(Oe=oe.get(zt),Ne=en,Ne.setIndex(Oe)),rt.isMesh)ct.wireframe===!0?(dt.setLineWidth(ct.wireframeLinewidth*st()),Ne.setMode(V.LINES)):Ne.setMode(V.TRIANGLES);else if(rt.isLine){let ie=ct.linewidth;ie===void 0&&(ie=1),dt.setLineWidth(ie*st()),rt.isLineSegments?Ne.setMode(V.LINES):rt.isLineLoop?Ne.setMode(V.LINE_LOOP):Ne.setMode(V.LINE_STRIP)}else rt.isPoints?Ne.setMode(V.POINTS):rt.isSprite&&Ne.setMode(V.TRIANGLES);if(rt.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Ne.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let ie=rt._multiDrawStarts,Fe=rt._multiDrawCounts,nn=rt._multiDrawCount,qt=zt?oe.get(zt).bytesPerElement:1,Kt=bt.get(ct).currentProgram.getUniforms();for(let ti=0;ti<nn;ti++)Kt.setValue(V,"_gl_DrawID",ti),Ne.render(ie[ti]/qt,Fe[ti])}else if(rt.isInstancedMesh)Ne.renderInstances(Ht,Ye,rt.count);else if(tt.isInstancedBufferGeometry){let ie=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Fe=Math.min(tt.instanceCount,ie);Ne.renderInstances(Ht,Ye,Fe)}else Ne.render(Ht,Ye)},this.compile=function(T,X,tt=null){tt===null&&(tt=T),G!==null&&G.renderStart(T,X,tt),b=Ue.get(tt),b.init(X),B.push(b),tt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(X.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),T!==tt&&T.traverseVisible(function(rt){rt.isLight&&rt.layers.test(X.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),L=this.localClippingEnabled,M=Le.init(this.clippingPlanes,L),M===!0&&Le.setGlobalState(this.clippingPlanes,X),G!==null&&Ut.render(b.state.shadowsArray,tt,X);let ct=new Set;return T.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let wt=rt.material;if(wt)if(Array.isArray(wt))for(let Pt=0;Pt<wt.length;Pt++){let It=wt[Pt];Os(It,tt,X,rt),ct.add(It)}else Os(wt,tt,X,rt),ct.add(wt)}),b=B.pop(),G!==null&&G.renderEnd(),ct},this.compileAsync=function(T,X,tt=null){let ct=this.compile(T,X,tt);return new Promise(rt=>{function wt(){ct.forEach(function(Pt){let It=bt.get(Pt).currentProgram;(It===void 0||It.isReady())&&ct.delete(Pt)}),ct.size!==0?setTimeout(wt,10):rt(T)}Mt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Fs=null;function ho(){Qn.stop()}function Bs(){Qn.start()}let Qn=new pg;function zs(T,X,tt,ct){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)tt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let wt=X.isArrayCamera?S:ot;if(!T.frustumCulled||T.intersectsFrustum(wt)){ct&&$.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);let Pt=Jt.update(T),It=T.material;It.visible&&w.push(T,Pt,It,tt,$.z,null,X)}}else if(T.isMesh||T.isLine||T.isPoints){let wt=X.isArrayCamera?S:ot;if(!T.frustumCulled||T.intersectsFrustum(wt)){let Pt=Jt.update(T),It=T.material;if(ct&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),$.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),$.copy(Pt.boundingSphere.center)),$.applyMatrix4(T.matrixWorld).applyMatrix4(q)),Array.isArray(It)){let zt=Pt.groups;for(let Zt=0,ge=zt.length;Zt<ge;Zt++){let ye=zt[Zt],Ht=It[ye.materialIndex];Ht&&Ht.visible&&w.push(T,Pt,Ht,tt,$.z,ye,X)}}else It.visible&&w.push(T,Pt,It,tt,$.z,null,X)}}}let rt=T.children;for(let wt=0,Pt=rt.length;wt<Pt;wt++)zs(rt[wt],X,tt,ct)}function os(T,X,tt,ct){let{opaque:rt,transmissive:wt,transparent:Pt}=T;b.setupLightsView(tt),M===!0&&Le.setGlobalState(U.clippingPlanes,tt),ct&&dt.viewport(Ft.copy(ct)),rt.length>0&&zi(rt,X,tt),wt.length>0&&zi(wt,X,tt),Pt.length>0&&zi(Pt,X,tt),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Hs(T,X,tt,ct){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ct.id]===void 0){let ye=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ct.id]=new tn(1,1,{generateMipmaps:!0,type:ye?xn:Fi,minFilter:es,samples:Math.max(4,Tt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let rt=b.state.transmissionRenderTarget[ct.id],wt=ct.viewport||Ft;rt.setSize(wt.z*U.transmissionResolutionScale,wt.w*U.transmissionResolutionScale);let Pt=U.getRenderTarget(),It=U.getActiveCubeFace(),zt=U.getActiveMipmapLevel();U.setRenderTarget(rt),U.getClearColor(Rt),St=U.getClearAlpha(),St<1&&U.setClearColor(16777215,.5),U.clear(),O&&he.render(tt);let Zt=U.toneMapping;U.toneMapping=wi;let ge=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),b.setupLightsView(ct),M===!0&&Le.setGlobalState(U.clippingPlanes,ct),zi(T,tt,ct),Dt.updateMultisampleRenderTarget(rt),Dt.updateRenderTargetMipmap(rt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ht=0,le=X.length;Ht<le;Ht++){let Ye=X[Ht],{object:Oe,geometry:Ne,material:ie,group:Fe}=Ye;if(ie.side===Ei&&Oe.layers.test(ct.layers)){let nn=ie.side;ie.side=Cn,ie.needsUpdate=!0,$e(Oe,tt,ct,Ne,ie,Fe),ie.side=nn,ie.needsUpdate=!0,ye=!0}}ye===!0&&(Dt.updateMultisampleRenderTarget(rt),Dt.updateRenderTargetMipmap(rt))}U.setRenderTarget(Pt,It,zt),U.setClearColor(Rt,St),ge!==void 0&&(ct.viewport=ge),U.toneMapping=Zt}function zi(T,X,tt){let ct=X.isScene===!0?X.overrideMaterial:null;for(let rt=0,wt=T.length;rt<wt;rt++){let Pt=T[rt],{object:It,geometry:zt,group:Zt}=Pt,ge=Pt.material;ge.allowOverride===!0&&ct!==null&&(ge=ct),It.layers.test(tt.layers)&&$e(It,X,tt,zt,ge,Zt)}}function $e(T,X,tt,ct,rt,wt){G!==null&&rt.isNodeMaterial&&G.setObject(T,rt),T.onBeforeRender(U,X,tt,ct,rt,wt),T.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),rt.onBeforeRender(U,X,tt,ct,T,wt),rt.transparent===!0&&rt.side===Ei&&rt.forceSinglePass===!1?(rt.side=Cn,rt.needsUpdate=!0,U.renderBufferDirect(tt,X,ct,rt,T,wt),rt.side=Ka,rt.needsUpdate=!0,U.renderBufferDirect(tt,X,ct,rt,T,wt),rt.side=Ei):U.renderBufferDirect(tt,X,ct,rt,T,wt),T.onAfterRender(U,X,tt,ct,rt,wt)}function mn(T){let X=0;for(let tt of T)tt.texture!==null&&X++;return X}function Ke(T,X,tt){X.isScene!==!0&&(X=it);let ct=bt.get(T),rt=b.state.lights,wt=b.state.shadowsArray,Pt=rt.state.version,It=ce.getParameters(T,rt.state,wt,X,tt,b.state.lightProbeGridArray),zt=ce.getProgramCacheKey(It),Zt=ct.programs;ct.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?X.environment:null,ct.fog=X.fog;let ge=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ct.envMap=Ee.get(T.envMap||ct.environment,ge),ct.envMapRotation=ct.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,Zt===void 0&&(T.addEventListener("dispose",co),Zt=new Map,ct.programs=Zt,ct.programVariants=new Map);let ye=Zt.get(zt);if(ye!==void 0){if(ct.currentProgram===ye&&ct.lightsStateVersion===Pt)return Vs(T,It),ye}else It.uniforms=ce.getUniforms(T),G!==null&&T.isNodeMaterial&&G.build(T,tt,It),T.onBeforeCompile(It,U),ye=ce.acquireProgram(It,zt),Zt.set(zt,ye),ct.uniforms=It.uniforms;let Ht=ct.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(Ht.clippingPlanes=Le.uniform),Vs(T,It),ct.needsLights=(function(le){return le.isMeshLambertMaterial||le.isMeshToonMaterial||le.isMeshPhongMaterial||le.isMeshStandardMaterial||le.isShadowMaterial||le.isShaderMaterial&&le.lights===!0})(T),ct.lightsStateVersion=Pt,ct.needsLights&&(Ht.ambientLightColor.value=rt.state.ambient,Ht.lightProbe.value=rt.state.probe,Ht.sunLights.value=rt.state.sun,Ht.sunLightShadows.value=rt.state.sunShadow,Ht.directionalLights.value=rt.state.directional,Ht.directionalLightShadows.value=rt.state.directionalShadow,Ht.spotLights.value=rt.state.spot,Ht.spotLightShadows.value=rt.state.spotShadow,Ht.rectAreaLights.value=rt.state.rectArea,Ht.ltc_1.value=rt.state.rectAreaLTC1,Ht.ltc_2.value=rt.state.rectAreaLTC2,Ht.pointLights.value=rt.state.point,Ht.pointLightShadows.value=rt.state.pointShadow,Ht.hemisphereLights.value=rt.state.hemi,Ht.sunShadowMatrix.value=rt.state.sunShadowMatrix,Ht.sunShadowCascade.value=rt.state.sunShadowCascade,Ht.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Ht.spotLightMatrix.value=rt.state.spotLightMatrix,Ht.spotLightMap.value=rt.state.spotLightMap,Ht.pointShadowMatrix.value=rt.state.pointShadowMatrix),ct.numLightProbeGrids=mn(b.state.lightProbeGridArray),ct.currentProgram=ye,ct.uniformsList=null,ye}function Gs(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=ro.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function Vs(T,X){let tt=bt.get(T);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function rr(T){let X=bt.get(T);return X.__readFormat===T.format&&X.__readType===T.type||(X.__readFormat=T.format,X.__readType=T.type,X.__formatReadable=Tt.textureFormatReadable(T.format),X.__typeReadable=Tt.textureTypeReadable(T.type)),X}Qn.setAnimationLoop(function(T){Fs&&Fs(T)}),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(T){Fs=T,Xe.setAnimationLoop(T),T===null?Qn.stop():Qn.start()},Xe.addEventListener("sessionstart",ho),Xe.addEventListener("sessionend",Bs),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0)return void ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(Q===!0)return;G!==null&&G.renderStart(T,X);let tt=Xe.enabled===!0&&Xe.isPresenting===!0,ct=H!==null&&(et===null||tt)&&H.begin(U,et);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Xe.enabled!==!0||Xe.isPresenting!==!0||H!==null&&H.isCompositing()!==!1||(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(X),X=Xe.getCamera()),T.isScene===!0&&T.onBeforeRender(U,T,X,et),b=Ue.get(T,B.length),b.init(X),b.state.textureUnits=Dt.getTextureUnits(),B.push(b),q.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?S.setFromArrayCamera(X):ot.setFromProjectionMatrix(q,Yd,X.reversedDepth),L=this.localClippingEnabled,M=Le.init(this.clippingPlanes,L),w=_e.get(T,I.length),w.init(),I.push(w),this.info.render.frame++,Xe.enabled===!0&&Xe.isPresenting===!0){let wt=U.xr.getDepthSensingMesh();wt!==null&&zs(wt,X,-1/0,U.sortObjects)}zs(T,X,0,U.sortObjects),w.finish(),G!==null&&G.updateLights(b.state.lightsArray),U.sortObjects===!0&&w.sort($t,mt),O=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,O&&he.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),M===!0&&Le.beginShadows();let rt=b.state.shadowsArray;if(Ut.render(rt,T,X),M===!0&&Le.endShadows(),(ct&&H.hasRenderPass())===!1){let wt=w.opaque,Pt=w.transmissive;if(b.setupLights(),X.isArrayCamera){let It=X.cameras;if(Pt.length>0)for(let zt=0,Zt=It.length;zt<Zt;zt++)Hs(wt,Pt,T,It[zt]);O&&he.render(T);for(let zt=0,Zt=It.length;zt<Zt;zt++){let ge=It[zt];os(w,T,ge,ge.viewport)}}else Pt.length>0&&Hs(wt,Pt,T,X),O&&he.render(T),os(w,T,X)}et!==null&&k===0&&(Dt.updateMultisampleRenderTarget(et),Dt.updateRenderTargetMipmap(et)),ct&&H.end(U),T.isScene===!0&&T.onAfterRender(U,T,X),fn.resetDefaultState(),gt=-1,Nt=null,B.pop(),B.length>0?(b=B[B.length-1],Dt.setTextureUnits(b.state.textureUnits),M===!0&&Le.setGlobalState(U.clippingPlanes,b.state.camera)):b=null,I.pop(),w=I.length>0?I[I.length-1]:null,G!==null&&G.renderEnd()},this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(T,X,tt){let ct=bt.get(T);ct.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),bt.get(T.texture).__webglTexture=X,bt.get(T.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:tt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let tt=bt.get(T);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,tt=0){et=T,nt=X,k=tt;let ct=null,rt=!1,wt=!1;if(T){let Pt=bt.get(T);if(Pt.__useDefaultFramebuffer!==void 0)return dt.bindFramebuffer(V.FRAMEBUFFER,Pt.__webglFramebuffer),Ft.copy(T.viewport),lt.copy(T.scissor),xt=T.scissorTest,dt.viewport(Ft),dt.scissor(lt),dt.setScissorTest(xt),void(gt=-1);if(Pt.__webglFramebuffer===void 0)Dt.setupRenderTarget(T);else if(Pt.__hasExternalTextures)Dt.rebindTextures(T,bt.get(T.texture).__webglTexture,bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Zt=T.depthTexture;if(Pt.__boundDepthTexture!==Zt){if(Zt!==null&&bt.has(Zt)&&(T.width!==Zt.image.width||T.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);let zt=bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(ct=Array.isArray(zt[X])?zt[X][tt]:zt[X],rt=!0):ct=T.samples>0&&Dt.useMultisampledRTT(T)===!1?bt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?zt[tt]:zt,Ft.copy(T.viewport),lt.copy(T.scissor),xt=T.scissorTest}else Ft.copy(ht).multiplyScalar(Gt).floor(),lt.copy(_t).multiplyScalar(Gt).floor(),xt=D;if(tt!==0&&(ct=z),dt.bindFramebuffer(V.FRAMEBUFFER,ct)&&dt.drawBuffers(T,ct),dt.viewport(Ft),dt.scissor(lt),dt.setScissorTest(xt),rt){let Pt=bt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pt.__webglTexture,tt)}else if(wt){let Pt=X;for(let It=0;It<T.textures.length;It++){let zt=bt.get(T.textures[It]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+It,zt.__webglTexture,tt,Pt)}}else if(T!==null&&tt!==0){let Pt=bt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,tt)}gt=-1},this.readRenderTargetPixels=function(T,X,tt,ct,rt,wt,Pt,It=0){if(!T||!T.isWebGLRenderTarget)return void ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt],Array.isArray(zt)&&(zt=zt[0])),zt){dt.bindFramebuffer(V.FRAMEBUFFER,zt);try{let Zt=T.textures[It],ge=Zt.format,ye=Zt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+It);let Ht=rr(Zt);if(Ht.__formatReadable===!1)return void ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)return void ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");X>=0&&X<=T.width-ct&&tt>=0&&tt<=T.height-rt&&V.readPixels(X,tt,ct,rt,We.convert(ge),We.convert(ye),wt)}finally{let Zt=et!==null?bt.get(et).__webglFramebuffer:null;dt.bindFramebuffer(V.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(T,X,tt,ct,rt,wt,Pt,It=0){if(!T||!T.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt],Array.isArray(zt)&&(zt=zt[0])),zt){if(X>=0&&X<=T.width-ct&&tt>=0&&tt<=T.height-rt){dt.bindFramebuffer(V.FRAMEBUFFER,zt);let Zt=T.textures[It],ge=Zt.format,ye=Zt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+It);let Ht=rr(Zt);if(Ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,le),V.bufferData(V.PIXEL_PACK_BUFFER,wt.byteLength,V.STREAM_READ),V.readPixels(X,tt,ct,rt,We.convert(ge),We.convert(ye),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Ye=et!==null?bt.get(et).__webglFramebuffer:null;dt.bindFramebuffer(V.FRAMEBUFFER,Ye);let Oe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Fm(V,Oe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,le),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,wt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(le),V.deleteSync(Oe),wt}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,X=null,tt=0){let ct=Math.pow(2,-tt),rt=Math.floor(T.image.width*ct),wt=Math.floor(T.image.height*ct),Pt=X!==null?X.x:0,It=X!==null?X.y:0;Dt.setTexture2D(T,0),V.copyTexSubImage2D(V.TEXTURE_2D,tt,0,0,Pt,It,rt,wt),dt.unbindTexture()},this.copyTextureToTexture=function(T,X,tt=null,ct=null,rt=0,wt=0){let Pt,It,zt,Zt,ge,ye,Ht,le,Ye,Oe=T.isCompressedTexture?T.mipmaps[wt]:T.image;if(tt!==null)Pt=tt.max.x-tt.min.x,It=tt.max.y-tt.min.y,zt=tt.isBox3?tt.max.z-tt.min.z:1,Zt=tt.min.x,ge=tt.min.y,ye=tt.isBox3?tt.min.z:0;else{let ni=Math.pow(2,-rt);Pt=Math.floor(Oe.width*ni),It=Math.floor(Oe.height*ni),zt=T.isDataArrayTexture?Oe.depth:T.isData3DTexture?Math.floor(Oe.depth*ni):1,Zt=0,ge=0,ye=0}ct!==null?(Ht=ct.x,le=ct.y,Ye=ct.z):(Ht=0,le=0,Ye=0);let Ne=We.convert(X.format),ie=We.convert(X.type),Fe;X.isData3DTexture?(Dt.setTexture3D(X,0),Fe=V.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Dt.setTexture2DArray(X,0),Fe=V.TEXTURE_2D_ARRAY):(Dt.setTexture2D(X,0),Fe=V.TEXTURE_2D),dt.activeTexture(V.TEXTURE0),dt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,X.flipY),dt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),dt.pixelStorei(V.UNPACK_ALIGNMENT,X.unpackAlignment);let nn=dt.getParameter(V.UNPACK_ROW_LENGTH),qt=dt.getParameter(V.UNPACK_IMAGE_HEIGHT),Kt=dt.getParameter(V.UNPACK_SKIP_PIXELS),ti=dt.getParameter(V.UNPACK_SKIP_ROWS),ks=dt.getParameter(V.UNPACK_SKIP_IMAGES);dt.pixelStorei(V.UNPACK_ROW_LENGTH,Oe.width),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Oe.height),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,Zt),dt.pixelStorei(V.UNPACK_SKIP_ROWS,ge),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,ye);let ei=T.isDataArrayTexture||T.isData3DTexture,sr=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let ni=bt.get(T),Ci=bt.get(X),Nn=bt.get(ni.__renderTarget),Ws=bt.get(Ci.__renderTarget);dt.bindFramebuffer(V.READ_FRAMEBUFFER,Nn.__webglFramebuffer),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ws.__webglFramebuffer);for(let Gn=0;Gn<zt;Gn++)ei&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,bt.get(T).__webglTexture,rt,ye+Gn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,bt.get(X).__webglTexture,wt,Ye+Gn)),V.blitFramebuffer(Zt,ge,Zt+Pt,ge+It,Ht,le,Ht+Pt,le+It,V.DEPTH_BUFFER_BIT,V.NEAREST);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(rt!==0||T.isRenderTargetTexture||bt.has(T)){let ni=bt.get(T),Ci=bt.get(X);dt.bindFramebuffer(V.READ_FRAMEBUFFER,J),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ut);for(let Nn=0;Nn<zt;Nn++)ei?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ni.__webglTexture,rt,ye+Nn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ni.__webglTexture,rt),sr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ci.__webglTexture,wt,Ye+Nn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ci.__webglTexture,wt),rt!==0?V.blitFramebuffer(Zt,ge,Zt+Pt,ge+It,Ht,le,Ht+Pt,le+It,V.COLOR_BUFFER_BIT,V.NEAREST):sr?V.copyTexSubImage3D(Fe,wt,Ht,le,Ye+Nn,Zt,ge,Pt,It):V.copyTexSubImage2D(Fe,wt,Ht,le,Zt,ge,Pt,It);dt.bindFramebuffer(V.READ_FRAMEBUFFER,null),dt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else sr?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Fe,wt,Ht,le,Ye,Pt,It,zt,Ne,ie,Oe.data):X.isCompressedArrayTexture?V.compressedTexSubImage3D(Fe,wt,Ht,le,Ye,Pt,It,zt,Ne,Oe.data):V.texSubImage3D(Fe,wt,Ht,le,Ye,Pt,It,zt,Ne,ie,Oe):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,wt,Ht,le,Pt,It,Ne,ie,Oe.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,wt,Ht,le,Oe.width,Oe.height,Ne,Oe.data):V.texSubImage2D(V.TEXTURE_2D,wt,Ht,le,Pt,It,Ne,ie,Oe);dt.pixelStorei(V.UNPACK_ROW_LENGTH,nn),dt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,qt),dt.pixelStorei(V.UNPACK_SKIP_PIXELS,Kt),dt.pixelStorei(V.UNPACK_SKIP_ROWS,ti),dt.pixelStorei(V.UNPACK_SKIP_IMAGES,ks),wt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&V.generateMipmap(Fe),dt.unbindTexture()},this.initRenderTarget=function(T){bt.get(T).__webglFramebuffer===void 0&&Dt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Dt.setTextureCube(T,0):T.isData3DTexture?Dt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Dt.setTexture2DArray(T,0):Dt.setTexture2D(T,0),dt.unbindTexture()},this.resetState=function(){nt=0,k=0,et=null,dt.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Sg=new Rn,Rh=new A,yi=class extends yl{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry",this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute("position",new Xt([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute("uv",new Xt([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Qr(e,6,1);return this.setAttribute("instanceStart",new li(n,3,0)),this.setAttribute("instanceEnd",new li(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Qr(e,6,1);return this.setAttribute("instanceColorStart",new li(n,3,0)),this.setAttribute("instanceColorEnd",new li(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ja(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Sg.setFromBufferAttribute(e),this.boundingBox.union(Sg))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Rh.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Rh)),Rh.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Rh));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};At.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new at},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},Zn.line={uniforms:Ri.merge([At.common,At.fog,At.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ao=class extends ze{constructor(t){super({type:"LineMaterial",uniforms:Ri.clone(Zn.line.uniforms),vertexShader:Zn.line.vertexShader,fragmentShader:Zn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var _p=new Se,bg=new A,Tg=new A,Pn=new Se,In=new Se,er=new Se,yp=new A,xp=new Yt,Ln=new Sl,Eg=new A,Ch=new Rn,Ph=new Bn,nr=new Se,ir,Ds;function wg(r,t,e){return nr.set(0,0,-t,1).applyMatrix4(r.projectionMatrix),nr.multiplyScalar(1/nr.w),nr.x=Ds/e.width,nr.y=Ds/e.height,nr.applyMatrix4(r.projectionMatrixInverse),nr.multiplyScalar(1/nr.w),Math.abs(Math.max(nr.x,nr.y))}function oS(r,t){let e=r.matrixWorld,n=r.geometry,i=n.attributes.instanceStart,s=n.attributes.instanceEnd;for(let a=0,o=Math.min(n.instanceCount,i.count);a<o;a++){Ln.start.fromBufferAttribute(i,a),Ln.end.fromBufferAttribute(s,a),Ln.applyMatrix4(e);let l=new A,c=new A;ir.distanceSqToSegment(Ln.start,Ln.end,c,l),c.distanceTo(l)<.5*Ds&&t.push({point:c,pointOnLine:l,distance:ir.origin.distanceTo(c),object:r,face:null,faceIndex:a,uv:null,uv1:null})}}function lS(r,t,e){let n=t.projectionMatrix,i=r.material.resolution,s=r.matrixWorld,a=r.geometry,o=a.attributes.instanceStart,l=a.attributes.instanceEnd,c=Math.min(a.instanceCount,o.count),h=-t.near;ir.at(1,er),er.w=1,er.applyMatrix4(t.matrixWorldInverse),er.applyMatrix4(n),er.multiplyScalar(1/er.w),er.x*=i.x/2,er.y*=i.y/2,er.z=0,yp.copy(er),xp.multiplyMatrices(t.matrixWorldInverse,s);for(let u=0,f=c;u<f;u++){if(Pn.fromBufferAttribute(o,u),In.fromBufferAttribute(l,u),Pn.w=1,In.w=1,Pn.applyMatrix4(xp),In.applyMatrix4(xp),Pn.z>h&&In.z>h)continue;if(Pn.z>h){let m=Pn.z-In.z,x=(Pn.z-h)/m;Pn.lerp(In,x)}else if(In.z>h){let m=In.z-Pn.z,x=(In.z-h)/m;In.lerp(Pn,x)}Pn.applyMatrix4(n),In.applyMatrix4(n),Pn.multiplyScalar(1/Pn.w),In.multiplyScalar(1/In.w),Pn.x*=i.x/2,Pn.y*=i.y/2,In.x*=i.x/2,In.y*=i.y/2,Ln.start.copy(Pn),Ln.start.z=0,Ln.end.copy(In),Ln.end.z=0;let p=Ln.closestPointToPointParameter(yp,!0);Ln.at(p,Eg);let d=io.lerp(Pn.z,In.z,p),_=d>=-1&&d<=1,v=yp.distanceTo(Eg)<.5*Ds;if(_&&v){Ln.start.fromBufferAttribute(o,u),Ln.end.fromBufferAttribute(l,u),Ln.start.applyMatrix4(s),Ln.end.applyMatrix4(s);let m=new A,x=new A;ir.distanceSqToSegment(Ln.start,Ln.end,x,m),e.push({point:x,pointOnLine:m,distance:ir.origin.distanceTo(x),object:r,face:null,faceIndex:u,uv:null,uv1:null})}}}var Bi=class extends ve{constructor(t=new yi,e=new ao({color:16777215*Math.random()})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,i=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)bg.fromBufferAttribute(e,a),Tg.fromBufferAttribute(n,a),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+bg.distanceTo(Tg);let s=new Qr(i,2,1);return t.setAttribute("instanceDistanceStart",new li(s,1,0)),t.setAttribute("instanceDistanceEnd",new li(s,1,1)),this}raycast(t,e){let n=this.material.worldUnits,i=t.camera;if(i!==null||n||console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let s=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ir=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material,c,h;Ds=l.linewidth+s,o.boundingSphere===null&&o.computeBoundingSphere(),Ph.copy(o.boundingSphere).applyMatrix4(a),n?c=.5*Ds:c=wg(i,Math.max(i.near,Ph.distanceToPoint(ir.origin)),l.resolution),Ph.radius+=c,ir.intersectsSphere(Ph)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),Ch.copy(o.boundingBox).applyMatrix4(a),n?h=.5*Ds:h=wg(i,Math.max(i.near,Ch.distanceToPoint(ir.origin)),l.resolution),Ch.expandByScalar(h),ir.intersectsBox(Ch)!==!1&&(n?oS(this,e):lS(this,i,e)))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(_p),this.material.uniforms.resolution.value.set(_p.z,_p.w))}};function Bl(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Ce;l.morphTargetsRelative=o;let c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==r[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else{if(u.attributes.position===void 0)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;d=u.attributes.position.count}l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<r.length;++f){let p=r[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Ag(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][f]);let d=Ag(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function Ag(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new An(a,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let _=h.getComponent(f,d);o.setComponent(f+u,d,_)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function Mp(r,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=r.getIndex(),i=r.getAttribute("position"),s=n?n.count:i.count,a=0,o=Object.keys(r.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],f=.5*t,p=Math.log10(1/t),d=Math.pow(10,p),_=f*d;for(let m=0;m<s;m++){let x=n?n.getX(m):m,y="";for(let R=0,w=o.length;R<w;R++){let b=o[R],I=r.getAttribute(b),B=I.itemSize;for(let H=0;H<B;H++)y+=`${Math.trunc(I[u[H]](x)*d+_)},`}y in e?h.push(e[y]):(l.push(x),e[y]=a,h.push(a),a++)}let v=r.clone();for(let m in r.attributes)v.setAttribute(m,Rg(r.attributes[m],l,c));for(let m in r.morphAttributes)v.morphAttributes[m]=r.morphAttributes[m].map(x=>Rg(x,l,c));return v.setIndex(h),v}function Rg(r,t,e=new Map){let n=r.isInterleavedBufferAttribute,i=n?r.data:r,s=n?i.stride:r.itemSize,a=n?e.get(i):void 0;if(a===void 0){let l=new i.array.constructor(t.length*s);for(let c=0;c<t.length;c++)for(let h=0;h<s;h++)l[c*s+h]=i.array[t[c]*s+h];a=n?new i.constructor(l,s,i.meshPerAttribute):new r.constructor(l,r.itemSize,r.normalized,r.meshPerAttribute),a.setUsage(i.usage),n&&e.set(i,a)}let o=n?new r.constructor(a,r.itemSize,r.offset,r.normalized):a;return o.name=r.name,n||(o.gpuType=r.gpuType),o}var oo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var xi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cS=new Rs(-1,1,1,-1,0,1),Sp=class extends Ce{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},hS=new Sp,rs=class{constructor(t){this._mesh=new ve(hS,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cS)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ih=class extends xi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ri.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var zl=class extends xi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),s=t.state,a,o;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Lh=class extends xi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Nh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new at);this._width=n.width,this._height=n.height,(e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn})).texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ih(oo),this.copyPass.material.blending=br,this.timer=new xl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zl!==void 0&&(a instanceof zl?n=!0:a instanceof Lh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new at);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,(t=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Dh=class extends xi{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ct}render(t,e,n){let i=t.autoClear,s,a;t.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var Cg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ct(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var lo=class r extends xi{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new at(t.x,t.y):new at(256,256),this.clearColor=new Ct(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(s,a,{type:xn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let h=new tn(s,a,{type:xn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let u=new tn(s,a,{type:xn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),a=Math.round(a/2)}let o=Cg;this.highPassUniforms=Ri.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new at(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1,this.compositeMaterial.uniforms.bloomFactors.value=[1,.8,.6,.4,.2],this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ri.clone(oo.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader,premultipliedAlpha:!0,blending:Tr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ct,this._oldClearAlpha=1,this._basic=new Yn,this._fsQuad=new rs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new at(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],s=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),s.push(c)}return new ze({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new at(.5,.5)},direction:{value:new at(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};lo.BlurDirectionX=new at(1,0),lo.BlurDirectionY=new at(0,1);var Hl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Gl=class extends xi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ri.clone(Hl.uniforms),this.material=new qa({name:Hl.name,uniforms:this.uniforms,vertexShader:Hl.vertexShader,fragmentShader:Hl.fragmentShader}),this._fsQuad=new rs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,this._outputColorSpace===t.outputColorSpace&&this._toneMapping===t.toneMapping||(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},me.getTransfer(this._outputColorSpace)===Ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===El?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Al?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Rl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};(()=>{"use strict";let r=document.documentElement,t=window.rebotica,e=window.orkavaBoot,n=new URLSearchParams(location.search),i=n.get("poster"),s=matchMedia("(prefers-reduced-motion: reduce)").matches,a=matchMedia("(max-width: 760px)"),o=(x,y,R)=>{let w=Math.min(1,Math.max(0,(x-y)/(R-y)));return w*w*(3-2*w)},l=()=>new Promise(x=>globalThis.scheduler?.yield?scheduler.yield().then(x):setTimeout(x,0)),c=/swiftshader|llvmpipe|softpipe|software|basic render|lavapipe/i,h=()=>r.classList.contains("story"),u,f="";p();async function p(){if(!(!h()||!await e.verdict||!h())&&(await t.released,!!h())){try{u=new Eh({canvas:document.getElementById("scene"),antialias:!0,powerPreference:"high-performance",alpha:!1,failIfMajorPerformanceCaveat:!i});let x=u.getContext();if(!x)throw new Error("no gl");let y=x.getExtension("WEBGL_debug_renderer_info");if(f=String(x.getParameter(y?y.UNMASKED_RENDERER_WEBGL:x.RENDERER)),!i&&c.test(f))throw new Error("software");u.domElement.addEventListener("webglcontextlost",()=>console.warn("webglcontextlost"))}catch{u?.dispose(),t.goPlain(!0);return}addEventListener("orkava:plain",()=>{u.setAnimationLoop(null),u.dispose(),u.forceContextLoss()},{once:!0}),await d()}}async function d(){u.setPixelRatio(t.pixelRatio()),u.debug.checkShaderErrors=!1,u.toneMapping=wi,u.setClearColor(921362,1),u.shadowMap.enabled=!0,u.shadowMap.type=Cs;let x=new Oa,y=new Fn(27,1,.1,200),R=_(7),w=new Ct(921362),b=new Ct(2073436),I=new Ct(8225940),B=[9427380,10336234,15247805].map(g=>new Ct(g)),H=new Ct(16766888),U={card:new Ct(16777215),alt:new Ct(15592938),grey:new Ct(13816526),mid:new Ct(11842735),poche:new Ct(4540237)},Q=0;function G(g){return g.userData.glow={value:0},g.onBeforeCompile=E=>{E.uniforms.uGlow=g.userData.glow,E.fragmentShader=`uniform float uGlow;
`+E.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          totalEmissiveRadiance += diffuseColor.rgb * uGlow;
          diffuseColor.rgb *= 1.0 - uGlow;`)},g}let z=.06,J=z+.76,ut=[],nt=(g,E={})=>{let P=new ao({color:E.color??921362,linewidth:g,transparent:!!E.opacity,opacity:E.opacity??1,vertexColors:!!E.vertexColors});return P.userData.base=g,ut.push(P),P},k=nt(1.3),et=nt(.8,{opacity:.75}),gt=nt(1.1,{color:16777215,vertexColors:!0}),Nt=nt(2.2,{color:16777215,vertexColors:!0}),Ft=nt(1.5,{color:15263973}),lt=[k,et],xt=[],Rt=[],St=[],Bt=[],j=(g,E,P)=>new A(g,E,P);function Gt(g,E,P){g.applyMatrix4(E);let N=g.attributes.position.count,F=new Float32Array(N*3),Z=U[P]??U.card;for(let K=0;K<N;K++)F[K*3]=Z.r,F[K*3+1]=Z.g,F[K*3+2]=Z.b;g.setAttribute("color",new An(F,3)),xt.push(g)}function $t(g,E,P,N,F){let Z=[];for(let K=0;K<8;K++)Z.push(j(K&4?E/2:-E/2,K&2?P/2:-P/2,K&1?N/2:-N/2).applyMatrix4(g));for(let K=0;K<8;K++)for(let vt of[1,2,4])K&vt||F.push(Z[K],Z[K|vt])}function mt(g,E,P,N,F,Z,K={}){let vt=new Yt().makeRotationY(K.ry??0).setPosition(g,E+F/2,P);ht(vt,N,F,Z,K)}function ht(g,E,P,N,F={}){Gt(new zn(E,P,N),g,F.tone??"card"),F.edges!==!1&&$t(g,E,P,N,F.fine?Bt:St)}function _t(g,E){let P=g.clone();P.deleteAttribute("normal"),P.deleteAttribute("uv");let N=Mp(P,1e-4);N.computeVertexNormals(),N.applyMatrix4(E),Rt.push(N)}function D(g,E,P,N,F,Z={}){let K=new Yt().makeTranslation(g,E+F/2,P),vt=new Sr(N,N,F,28);_t(vt,K),Gt(vt,K,Z.tone??"card");let yt=Z.fine?Bt:St;for(let Y of[E,E+F])for(let Ot=0;Ot<28;Ot++){let Lt=Ot/28*Math.PI*2,kt=(Ot+1)/28*Math.PI*2;yt.push(j(g+Math.cos(Lt)*N,Y,P+Math.sin(Lt)*N),j(g+Math.cos(kt)*N,Y,P+Math.sin(kt)*N))}}function ot(g,E,P,N,F={}){let Z=new Yt().makeTranslation(g,E,P),K=new Ti(N,28,18);_t(K,Z),Gt(K,Z,F.tone??"card")}function S(g,E,P,N,F){mt(g,z,E,P,N,F),mt(g,z+N,E,P,.004,F,{tone:"poche",edges:!1})}mt(-.2,-.3,.15,9.8,.3,7.1),mt(-.2,0,0,8.14,z,5.14);let M=.14,L=2.4,q=.42;S(-.2,-2.5,8+M,L,M),S(3.8,.07,M,L,5+M),S(-4.2,0,M,q,5-M),S(-3.85,2.5,.7,q,M),S(.6,2.5,6.4,q,M),S(.6,-2.29,M,1.25,.42-M),S(.6,.73,M,1.25,3.54),mt(-4.2,z,2.5,.3,2.62,.3),mt(-4.2,z+2.62,2.5,.3,.004,.3,{tone:"poche",edges:!1}),await l();let W=-2.43+.2;mt(-1.85,z,W,4.3,.46,.4);for(let g of[.86,1.26,1.66,2.04])mt(-1.85,z+g-.025,W,4.3,.025,.4);for(let g of[-4,-2.925,-1.85,-.775,.3])mt(g,z+.46,W,.03,1.6,.4);for(let g of[.46,.86,1.26,1.66])for(let E=0;E<4;E++){let P=-4+E*1.075+.03,N=P+1.045;v(P,N,(F,Z,K,vt,yt)=>mt(F,z+g,W+.2-vt/2-.02,Z,K,vt,{tone:yt,fine:!0}),.36,g>1.5?.2:.28)}mt(-2,z,-.65,2.6,.92,.56),mt(-2,z+.92,-.62,2.72,.035,.66),mt(-2,z+.2,-.36,2.6,.005,.005,{fine:!0,edges:!1});{let g=z+.955;mt(-1.25,g,-.7,.24,.07,.2);let E=new Yt().makeRotationX(-.38).setPosition(-1.25,g+.17,-.74);ht(E,.26,.17,.02);let P=new Yt().makeRotationX(-.38).setPosition(-1.25,g+.17,-.729);ht(P,.22,.13,.002,{tone:"grey",edges:!1}),mt(-1.25,g,-.76,.04,.1,.04,{fine:!0}),mt(-2.75,g,-.6,.3,.08,.2,{tone:"alt"})}mt(-.55,z,1.55,1.3,.55,.5),mt(-.55,z+.55,1.55,1.36,.025,.56),v(-1.18,.08,(g,E,P,N,F)=>mt(g,z+.575,1.55,E,P,N,{tone:F,fine:!0}),.3,.22),await l(),mt(1.02,z,-2.08,.035,.72,.6),mt(2.78,z,-2.08,.035,.72,.6),mt(1.9,z+.72,-2.08,1.84,.04,.64),mt(1.32,z+.12,-2.08,.5,.6,.58),mt(1.32,z+.42,-1.787,.44,.002,.002,{fine:!0,edges:!1});let $=j(2.38,J,-2.12);mt($.x,J,$.z-.03,.32,.3,.3),mt($.x,J,$.z+.07,.44,.38,.22),mt($.x,J+.075,$.z+.181,.33,.25,.004,{tone:"grey"}),mt($.x-.02,J,-1.86,.38,.022,.12,{fine:!1}),mt(1.88,J,-2.2,.17,.055,.14),mt(1.88,J+.055,-2.22,.19,.035,.05);let it=j(1.36,J,-2);mt(it.x,J,it.z,.42,.012,.32),mt(it.x,J+.012,it.z-.155,.42,.05,.01),mt(it.x,J+.012,it.z+.155,.42,.05,.01),mt(it.x-.205,J+.012,it.z,.01,.05,.3),mt(it.x+.205,J+.012,it.z,.01,.05,.3);let O=new Yt().makeRotationX(-.28).setPosition(1.72,J+.085,-1.93);ht(O,.085,.16,.012),ht(O.clone().multiply(new Yt().makeTranslation(0,0,.0065)),.07,.135,.002,{tone:"grey",edges:!1}),mt(1.72,J,-1.955,.07,.02,.06,{fine:!0}),D(2.05,z,-1.4,.03,.42,{fine:!0}),mt(2.05,z+.42,-1.4,.4,.04,.38),mt(2.05,z+.46,-1.21,.4,.36,.035);let st=3.505,Mt=-2.2,Tt=1.2,dt=[.08,.55,1.02,1.49,1.96];for(let g of dt)mt(st,z+g-.025,(Mt+Tt)/2,.45,.025,Tt-Mt);for(let g of[Mt,-1.067,.067,Tt])mt(st,z,g,.45,1.96,.03);for(let g of[0,3]){let E=z+dt[g];m(Mt+.03,Tt-.03,(P,N,F,Z,K)=>mt(st+.04,E,P,Z,F,N,{tone:K}),g===3?.4:.42)}mt(1.18,z,1.95,.46,.34,.4,{ry:.08}),mt(1.2,z+.34,1.93,.38,.28,.34,{ry:-.12}),mt(1.74,z,2.08,.36,.3,.3,{ry:.3,tone:"alt"}),mt(3.25,z,2,.44,.4,.44,{ry:-.05}),mt(3.27,z+.4,2.02,.34,.26,.32,{ry:.2,tone:"alt"});let ne=(g,E,P,N)=>mt(g,E,P,.21,.003,.29,{ry:N,fine:!0});ne(2,J,-1.98,.3),ne(1.9,J+.003,-2.02,-.2),ne(1.55,z,.6,.7),ne(2.55,z,-.2,-.4),ne(1.25,z,-.85,1.2),D(4.25,0,3.1,.035,.85,{fine:!0}),ot(4.25,1.22,3.1,.4),await l();let bt=new wn;x.add(bt);let Dt=new Jr({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),Ee=new ve(Bl(xt),Dt);Ee.castShadow=Ee.receiveShadow=!0,bt.add(Ee),await l();let oe=new ze({side:Cn,uniforms:{res:{value:new at(1,1)},width:{value:1.25},color:{value:w.clone()}},vertexShader:`
        uniform vec2 res; uniform float width;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec4 clip = projectionMatrix * mv;
          vec3 nv = normalize(normalMatrix * normal);
          vec4 clip2 = projectionMatrix * (mv + vec4(nv * 0.01, 0.0));
          vec2 dir = normalize(clip2.xy / clip2.w - clip.xy / clip.w + 1e-7);
          clip.xy += dir * width * 2.0 / res * clip.w;
          gl_Position = clip;
        }`,fragmentShader:`
        uniform vec3 color;
        void main() {
          gl_FragColor = vec4(color, 1.0);
          #include <colorspace_fragment>
        }`});bt.add(new ve(Bl(Rt),oe)),await l();let Et=g=>{let E=new Float32Array(g.length*3);return g.forEach((P,N)=>{E[N*3]=P.x,E[N*3+1]=P.y,E[N*3+2]=P.z}),E},Jt=new Bi(new yi().setPositions(Et(St)),k),ce=new Bi(new yi().setPositions(Et(Bt)),et);bt.add(Jt,ce),await l();let Pe=1.4,_e=j(0,1.125,0),Ue=.112,Le=[[0,.32],[.1,.33],[.128,.38],[.133,.5],[.148,.68],[.153,.8],[.143,.87],[.108,.92],[.05,.95],[0,.955]],Ut=g=>{for(let E=1;E<Le.length;E++){let[P,N]=Le[E-1],[F,Z]=Le[E];if(g<=Z)return P+(F-P)*(g-N)/(Z-N)}return 0},he=(g,E)=>{g.deleteAttribute("uv");let P=g.attributes.position.count,N=new Float32Array(P*3);for(let F=0;F<P;F++)N[F*3]=E.r,N[F*3+1]=E.g,N[F*3+2]=E.b;return g.setAttribute("color",new An(N,3)),g},ue=g=>Bl(g.map(E=>{let P=new Ce().setAttribute("position",E.attributes.position.clone());P.setIndex(E.index.clone());let N=Mp(P,1e-4);return N.computeVertexNormals(),N})),an=(g,E,P,N=24)=>{for(let F=0;F<N;F++){let Z=F/N*Math.PI*2,K=(F+1)/N*Math.PI*2;P.push(j(Math.sin(Z)*E,g,Math.cos(Z)*E),j(Math.sin(K)*E,g,Math.cos(K)*E))}},en=new Yn({colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});function We(g,E,P){let N=new wn,F=Bl(g),Z=new ve(F,P?.solid??Dt);if(Z.castShadow=Z.receiveShadow=!0,N.add(Z,new ve(ue(g),P?.hull??oe)),P){let K=new ve(F,en);K.renderOrder=-1,N.add(K)}return E?.length&&N.add(new Bi(new yi().setPositions(Et(E)),P?.line??k)),N}function fn(){let g=F=>new Jr({color:F,vertexColors:!0,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),E=oe.uniforms,P=new ze({side:Cn,transparent:!0,uniforms:{res:E.res,width:E.width,color:E.color,opacity:{value:1}},vertexShader:oe.vertexShader,fragmentShader:oe.fragmentShader.replace("uniform vec3 color;","uniform vec3 color; uniform float opacity;").replace("vec4(color, 1.0)","vec4(color, opacity)")}),N=nt(1.3);return N.transparent=!0,lt.push(N),{body:g(U.grey),limb:g(U.mid),skin:g(U.card),hair:g(U.poche),shoe:g(U.poche),bag:g(U.card),hull:P,line:N}}let Jn=(g,E,P=Ue+.009)=>new Ti(P,28,14,0,Math.PI*2,0,g).rotateX(-E).translate(_e.x,_e.y,_e.z),V=[()=>[Jn(1.6,.5)],()=>[Jn(1.9,.75,Ue+.012)],()=>[Jn(1.55,.55),new Ti(.058,18,12).translate(0,_e.y+.075,-.105)],()=>[Jn(1.55,.55),new Es(.036,.1,6,12).rotateX(.25).translate(0,_e.y-.06,-.14)]],ss=()=>new Sr(Ut(.67)+.006,.195,.42,32).translate(0,.46,0),Us=()=>{let g=[];return an(.67,Ut(.67)+.006,g),an(.25,.195,g),g};function Xe(g,E){let P=g==="ph",N=P?null:fn(),F=(Me,Ge,Ve,ln)=>We(Me.map(Wn=>Wn.attributes.color?Wn:he(Wn,P?Ve:U.card)),Ge,N&&{solid:N[ln],hull:N.hull,line:N.line}),Z=U.card,K=new Ct(9211273),vt=U.card,yt=U.poche,Y=U.poche,Ot=new wn,Lt=new wn;Lt.scale.setScalar(Pe),Ot.add(Lt);let kt=[new Wa(Le.map(([Me,Ge])=>new at(Me,Ge)),32)],Vt=[],jt=null;if(P){kt.push(ss()),Vt.push(...Us());let Me=null;for(let Ge=0;Ge<=12;Ge++){let Ve=Ge/12,ln=(Ve*2-1)*.07,Wn=.76+(.9-.76)*Math.abs(Ve*2-1),ur=Ut(Wn),cn=j(ln,Wn,Math.sqrt(Math.max(0,ur*ur-ln*ln))+.004);Me&&Vt.push(Me,cn),Me=cn}}if(P){let Ve=Ut(.7),ln=Math.sqrt(Ve*Ve- -.075*-.075),Wn=new Yt().makeRotationY(Math.atan2(-.075,ln)).setPosition(-.075,.7,ln);for(let[ur,cn]of[[.055,.055*.34],[.055*.34,.055]])kt.push(he(new zn(ur,cn,.008).applyMatrix4(Wn),b))}Lt.add(F(kt,Vt,Z,"body")),P||(jt=F([ss()],Us(),Z,"body"),jt.visible=!1,Lt.add(jt)),Lt.add(F([new Sr(.04,.046,.1,16).translate(0,.985,0),new Ti(Ue,28,18).translate(_e.x,_e.y,_e.z)],null,vt,"skin"));let Wt=V.map((Me,Ge)=>{let Ve=F(Me(),null,yt,"hair");return Ve.visible=Ge===(P?2:0),Lt.add(Ve),Ve}),we=(Me,Ge,Ve,ln,Wn,ur,cn,oi)=>{let Re=new wn,di=new wn;return Re.position.set(Me,Ge,0),di.rotation.z=cn,Re.add(di),di.add(F([new Es(Ve,ln,6,14).translate(0,-(Ve+ln/2),0)],null,Wn,ur)),di.add(oi),Lt.add(Re),Re},Te=()=>F([new Ti(1,16,10).scale(.055,.034,.088).translate(0,-.352,.026)],null,Y,"shoe"),pe=()=>F([new Ti(.043,16,10).translate(0,-.312,0)],null,vt,"skin"),Dn=[-1,1].map(Me=>we(Me*.064,.38,.05,.27,P?K:U.card,"limb",0,Te())),rn=[-1,1].map(Me=>we(Me*.158,.865,.039,.24,Z,"body",Me*.12,pe())),xe=P?null:rn.map(Me=>{let Ge=new wn;Ge.position.set(0,-.35,.02);let Ve=[];for(let ln of[.012,-.012])Ve.push(j(-.035,-.06,ln),j(0,0,0),j(0,0,0),j(.035,-.06,ln));return Ge.add(F([new zn(.13,.15,.07).translate(0,-.135,0)],Ve,U.card,"bag")),Ge.visible=!1,Me.children[0].add(Ge),Ge});return bt.add(Ot),Ot.position.copy(E),Ot.visible=!1,{outer:Ot,pivot:Lt,legs:Dn,arms:rn,home:E,mats:N,bags:xe,hairs:Wt,coat:jt,w:1}}function as(g,E){let P=g.mats,N=(F,Z)=>F.color.setRGB(Z,Z,Z,no);N(P.body,E.body),N(P.limb,E.limb),N(P.skin,E.skin),N(P.hair,E.hair),g.hairs.forEach((F,Z)=>F.visible=Z===E.cut),g.coat.visible=E.coat,g.w=E.w}let $n=[Xe("ph",j(-2.3,z,-1.24)),Xe("cu",j(-1.72,z,.12))],Kn=[$n[1]];for(let g=0;g<3;g++)Kn.push(Xe("cu",$n[1].home));let co={body:.82,limb:.42,skin:1,hair:.27,cut:0,coat:!1,w:1};for(let g of Kn)as(g,co);$n[0].path=new Yr([j(1.3,z,-1.55),j(.2,z,-1.5),j(-1.2,z,-1.32),$n[0].home],!1,"centripetal"),$n[1].path=new Yr([j(-3.05,z,3.5),j(-3.05,z,2.4),j(-2.55,z,1.3),$n[1].home],!1,"centripetal");for(let[g,E]of $n.entries()){E.len=E.path.getLength(),E.stride=E.len/Math.max(1,Math.round(E.len/(.34*Pe)));let P=$n[1-g].home;E.rest=Math.atan2(P.x-E.home.x,P.z-E.home.z)}let Os=new A;function Fs(g,E,P=!1){if(g.outer.visible=E>.001,!g.outer.visible)return;g.path.getPointAt(E,g.outer.position);let N=E*g.len,F=s?0:o(N,0,.3)*o(g.len-N,0,.3),Z=Math.PI*N/g.stride,K=Math.sin(Z)*.55*F;g.legs[0].rotation.x=K,g.legs[1].rotation.x=-K,g.arms[0].rotation.x=-K*.8,g.arms[1].rotation.x=K*.8,g.pivot.position.y=Math.abs(Math.cos(Z))*.025*Pe*F,g.pivot.rotation.x=.07*F,g.path.getTangentAt(Math.min(E,.999),Os);let vt=Math.atan2(Os.x,Os.z)+(P?Math.PI:0),yt=g.rest-vt;yt=Math.atan2(Math.sin(yt),Math.cos(yt)),g.outer.rotation.y=vt+yt*o(E,.8,1)}await l();let ho=new Yn({color:b.clone()}),Bs=new Jr({color:16777215}),Qn=j(-4.86,z+2.12,2.5);{let N=[[.095,.29],[.095,.095],[.29,.095],[.29,-.095],[.095,-.095],[.095,-.29],[-.095,-.29],[-.095,-.095],[-.29,-.095],[-.29,.095],[-.095,.095],[-.095,.29]],F=new Zr(N.map(([kt,Vt])=>new at(kt,Vt))),Z=new As(F,{depth:.075,bevelEnabled:!1});Z.translate(0,0,-.075/2);let K=new ve(Z,[ho,Bs]);K.position.copy(Qn),K.castShadow=!0,bt.add(K);let vt=[];for(let kt=0;kt<N.length;kt++){let[Vt,jt]=N[kt],[Wt,we]=N[(kt+1)%N.length];for(let Te of[-.075/2,.075/2])vt.push(j(Vt,jt,Te).add(Qn),j(Wt,we,Te).add(Qn));vt.push(j(Vt,jt,-.075/2).add(Qn),j(Vt,jt,.075/2).add(Qn))}bt.add(new Bi(new yi().setPositions(Et(vt)),k));let yt=[],Y=new Yt().makeTranslation(-4.5,z+2.12,2.5),Ot=new zn(.3,.035,.035);$t(Y,.3,.035,.035,yt);let Lt=new ve(Ot,Bs);Lt.applyMatrix4(Y),bt.add(Lt),bt.add(new Bi(new yi().setPositions(Et(yt)),k))}await l();let zs=[new Ct(4872826),new Ct(658191)],os=new gl(4872826,658191,.5);x.add(os);let Hs=new Kr(3134588,0,2.6,2);Hs.position.set(-4.8,z+2,2.85);let zi=new Kr(10336511,0,5,2);zi.position.set(2,1.75,-.3);let $e=new Kr(16777215,0,2.2,2);x.add(Hs,zi,$e);let mn=new _l(10466006,.5);mn.position.set(-5.5,10,-3.2),mn.target.position.set(.2,0,0),mn.castShadow=!0;let Ke=mn.shadow;Ke.mapSize.set(2048,2048),Ke.camera.left=Ke.camera.bottom=-11,Ke.camera.right=Ke.camera.top=11,Ke.camera.near=1,Ke.camera.far=60,Ke.bias=-4e-4,Ke.normalBias=.02,Ke.radius=2.2;let Gs=new ve(new _i(.31,.23),new Yn({color:16777215}));Gs.position.set(2.38,z+.76+.075+.125,-2.12+.07+.111+.0035);let Vs=new Kr(15922675,0,3.2,1.6);Vs.position.set(2.3,z+.76+.34,-1.4),x.add(Gs,Vs),x.add(mn,mn.target);let rr=new ve(new _i(60,60),new fl({color:0,opacity:.35}));rr.rotation.x=-Math.PI/2,rr.position.y=-.3,rr.receiveShadow=!0,bt.add(rr);let T=new wn;x.add(T);let X="varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";function tt(g,E,P,N=0){let F=new ze({uniforms:{color:{value:new Ct(P)},amt:{value:0},shape:{value:N}},transparent:!0,depthWrite:!1,blending:Tr,vertexShader:X,fragmentShader:`
          uniform vec3 color; uniform float amt, shape; varying vec2 vUv;
          void main() {
            vec2 q = vUv * 2.0 - 1.0;
            float a;
            if (shape < 0.5) a = pow(max(1.0 - length(q), 1e-4), 1.7);
            else if (shape < 1.5) a = exp(-q.x * q.x * 9.0) * (1.0 - smoothstep(0.55, 1.0, abs(q.y)));
            else if (shape < 2.5) a = (1.0 - smoothstep(0.35, 1.0, abs(q.x))) * (1.0 - smoothstep(0.3, 1.0, abs(q.y)));
            else { float r = length(q); float k = (r - 0.86) / 0.07; a = exp(-k * k) * (1.0 - smoothstep(0.95, 1.0, r)) + 0.18 * (1.0 - smoothstep(0.0, 0.86, r)); }
            gl_FragColor = vec4(color * amt * a, 1.0);
            #include <colorspace_fragment>
          }`}),Z=new ve(new _i(g,E),F);return Z.renderOrder=2,T.add(Z),Z}let ct=(g,E,P,N)=>(g.rotation.x=-Math.PI/2,g.position.set(E,P,N),g),rt=ct(tt(1,1.2,3134588),-4.6,.006,3),wt=ct(tt(3.2,4.4,10336511),2.15,z+.003,-.2),Pt=tt(.9,1.5,10354632,1);Pt.rotation.y=-Math.PI/2;let It=tt(2.3,1.6,16777215,2);It.position.set(1.9,z+1.73,-2.425);let zt=(()=>{let g=document.createElement("canvas");g.width=g.height=128;let E=g.getContext("2d"),P=E.createRadialGradient(64,64,0,64,64,64);return P.addColorStop(0,"rgba(255,255,255,1)"),P.addColorStop(.25,"rgba(255,255,255,0.45)"),P.addColorStop(.6,"rgba(255,255,255,0.1)"),P.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=P,E.fillRect(0,0,128,128),new Ha(g)})(),Zt=(g,E)=>{let P=new Ba(new Ts({map:zt,color:g,transparent:!0,depthWrite:!1,blending:Tr}));return P.scale.setScalar(E),P.userData.size=E,P.renderOrder=3,T.add(P),P},ge=Zt(3134588,1.5);ge.position.copy(Qn);let ye=Zt(6545572,.45);ye.position.set(-1.25,z+1.13,-.72);let Ht=Zt(14221288,.32),le=ct(tt(1,1,15660031,3),2.2,z+.004,0);le.visible=!1;let Ye=new ze({depthTest:!1,depthWrite:!1,uniforms:{A:{value:-.3},G:{value:.5},warm:{value:0},sunX:{value:.04},stars:{value:1},px:{value:1},view:{value:new at(1,1)},rampC:{value:t.RAMP.map(([,g])=>new A(g[0]/255,g[1]/255,g[2]/255))},tint:{value:new A(...t.TINT.map(g=>g/255))}},vertexShader:"void main() { gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }",fragmentShader:`
        uniform float A, G, warm, sunX, stars, px;
        uniform vec2 view;
        uniform vec3 rampC[5];
        uniform vec3 tint;
        float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float sh(uvec2 c, uint s) {
          uint k = c.x * 0x8da6b343u + c.y * 0xd8163841u + s * 0xcb1ab31fu;
          k ^= k >> 16u; k *= 0x7feb352du; k ^= k >> 15u; k *= 0x846ca68bu; k ^= k >> 16u;
          return float(k >> 8u) / 16777216.0;
        }
        vec3 ramp(float s) {
          if (s < 0.3) return mix(rampC[0], rampC[1], s / 0.3);
          if (s < 0.55) return mix(rampC[1], rampC[2], (s - 0.3) / 0.25);
          if (s < 0.8) return mix(rampC[2], rampC[3], (s - 0.55) / 0.25);
          return mix(rampC[3], rampC[4], (s - 0.8) / 0.2);
        }
        vec3 toLinear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
        void main() {
          vec2 q = gl_FragCoord.xy / px;
          float d = length(vec2(q.x - sunX * view.x, q.y + 0.1 * view.y)) / view.y;
          float s = clamp(A - G * d, 0.0, 1.0);
          vec3 c = ramp(s) + tint * warm * 4.0 * s * (1.0 - s);
          // stars: still points, only where the sky is dark
          vec2 cell = floor(q / 58.0);
          uvec2 uc = uvec2(cell);
          if (sh(uc, 0u) > 0.955) {
            vec2 sc = (cell + 0.15 + 0.7 * vec2(sh(uc, 1u), sh(uc, 2u))) * 58.0;
            float r = 0.55 + 0.75 * sh(uc, 3u);
            float b = (1.0 - smoothstep(0.0, r, length(q - sc))) * (0.35 + 0.5 * sh(uc, 4u));
            c += vec3(0.82, 0.86, 0.95) * b * stars * (1.0 - smoothstep(0.0, 0.16, s));
          }
          c += (h(q + 0.37) - 0.5) / 255.0;
          gl_FragColor = vec4(toLinear(clamp(c, 0.0, 1.0)), 1.0);
          #include <colorspace_fragment>
        }`}),Oe=new ve(new _i(1,1),Ye);Oe.frustumCulled=!1,Oe.renderOrder=-10,x.add(Oe),await l();let Ne=()=>G(new Jr({color:16777215,emissive:0})),ie=[Ne(),Ne(),Ne(),Ne()],Fe=.32,nn=.19,qt=.05,Kt=.016,ti=(()=>{let g=new Zr,E=-Fe/2,P=Fe/2,N=-nn/2,F=nn/2;return g.moveTo(E+qt,N),g.lineTo(E+.075,N),g.lineTo(E+.06,N-.065),g.lineTo(E+.12,N),g.lineTo(P-qt,N),g.quadraticCurveTo(P,N,P,N+qt),g.lineTo(P,F-qt),g.quadraticCurveTo(P,F,P-qt,F),g.lineTo(E+qt,F),g.quadraticCurveTo(E,F,E,F-qt),g.lineTo(E,N+qt),g.quadraticCurveTo(E,N,E+qt,N),g})(),ks=new As(ti,{depth:Kt,bevelEnabled:!1,curveSegments:5});ks.translate(0,0,-Kt/2);let ei=ti.getPoints(5);ei[0].distanceTo(ei[ei.length-1])<1e-6&&ei.pop();let sr=[];for(let g of[-Kt/2,Kt/2])for(let E=0;E<ei.length;E++){let P=ei[E],N=ei[(E+1)%ei.length];sr.push(P.x,P.y,g,N.x,N.y,g)}for(let[g,E]of[[.04,.19],[.005,.21],[-.03,.11]])sr.push(-.11,g,Kt/2+5e-4,-.11+E,g,Kt/2+5e-4);let ni=(g,E,P)=>{let N=[],F=[];for(let Z=0;Z<8;Z++)F.push([Z&4?g/2:-g/2,Z&2?E/2:-E/2,Z&1?P/2:-P/2]);for(let Z=0;Z<8;Z++)for(let K of[1,2,4])Z&K||N.push(...F[Z],...F[Z|K]);return N},Ci=.3,Nn=.012,Ws=ni(Ci,Ci,Nn);for(let[g,E]of[[-.085,.2],[-.112,.13]])Ws.push(-.11,g,Nn/2+5e-4,-.11+E,g,Nn/2+5e-4);let Gn=[],fe=(g,E)=>g+R()*(E-g),ls=()=>new qe().setFromEuler(new gi(fe(0,6.28),fe(0,6.28),fe(0,6.28))),Xs=(g,E=0,P=0)=>{let N=new qe().setFromAxisAngle(j(0,1,0),g);return N.multiply(new qe().setFromAxisAngle(j(1,0,0),-Math.PI/2+E)),N.multiply(new qe().setFromAxisAngle(j(0,1,0),P)),N},Rr={x0:.95,x1:3,y0:.5,y1:2.3,z0:-1.6,z1:1.9},se=()=>j(fe(Rr.x0,Rr.x1),fe(Rr.y0,Rr.y1),fe(Rr.z0,Rr.z1)),ci=40,hi=["card","alt","grey"],uo=0;for(let g=0;g<ci;g++){let E=R()<.74,P,N;if(E)P=se(),N=ls();else{if(R()<.3)P=j(fe(1.7,2.6),J+.01+R()*.02,fe(-2.25,-1.85));else{let K=fe(0,6.28),vt=Math.sqrt(R())*.5;P=j(1.85+Math.cos(K)*vt*1.3,z+.009+uo++%6*.017,.55+Math.sin(K)*vt)}N=Xs(fe(0,6.28),fe(-.25,.25))}let F=Xs(Math.PI+fe(-.06,.06));Gn.push({g:0,idx:g,n:ci,tone:hi[g%3],hue:B[g%3],air:E,p:P,q:N,tp:j(it.x+fe(-.01,.01),J+.012+Kt/2+g*(Kt+.001),it.z+.01+fe(-.008,.008)),tq:F,local:sr,th:fe(1.5,2.3)})}let ii=20,Vl=[j(1.45,0,.95),j(2.65,0,.75),j(2.2,0,-.75)],cs=[0,0,0];for(let g=0;g<ii;g++){let E=g%4===3,P=E?j(.17,.25,.1):j(fe(.17,.25),fe(.12,.2),fe(.15,.2)),N=R()<.45,F,Z;if(N)F=se(),Z=ls();else{let Ot=g%3,Lt=Vl[Ot],kt=cs[Ot]++;F=j(Lt.x+fe(-.17,.17),z+P.y/2+(kt>>1)*.19,Lt.z+fe(-.17,.17)),Z=new qe().setFromEuler(new gi(fe(-.06,.06)*(kt>1),fe(0,6.28),fe(-.08,.08)*(kt>1)))}let K=g<10?1:2,vt=g%10,yt=Mt+.2+vt*((Tt-Mt-.4)/9),Y=ni(P.x,P.y,P.z);E?Y.push(-P.x/2,P.y/2-.05,P.z/2+5e-4,P.x/2,P.y/2-.05,P.z/2+5e-4):Y.push(-P.x/2+.02,P.y/2+5e-4,0,P.x/2-.02,P.y/2+5e-4,0),Gn.push({g:1,idx:g,n:ii,tone:E?"alt":"card",hue:H,air:N,p:F,q:Z,s:P,tp:j(st-.02,z+dt[K]+P.y/2,yt),tq:new qe().setFromAxisAngle(j(0,1,0),-Math.PI/2+fe(-.05,.05)),local:Y,th:fe(1.5,2.3)})}let Hi=12;for(let g=0;g<Hi;g++){let E=R()<.66,P,N;E?(P=se(),N=ls()):(P=j(fe(1,3),z+.007+R()*.01,fe(-1.4,1.8)),N=Xs(fe(0,6.28),fe(-.1,.1)));let F=g%4,Z=Math.floor(g/4);Gn.push({g:2,idx:g,n:Hi,tone:"card",hue:B[1+g%2],air:E,p:P,q:N,tp:j(1.3+F*.4,z+2.12-Z*.39,-2.43+Nn/2+.006),tq:new qe,local:Ws,th:fe(1.5,2.3)})}for(let g of Gn)g.spinAxis=j(fe(-1,1),fe(-1,1),fe(-1,1)).normalize(),g.spin=fe(.25,.7)*(R()<.5?-1:1)*(g.g===1?.6:1),g.ph=fe(0,100),g.amp=g.air?fe(.03,.08):0,g.cur={p:new A,q:new qe,sc:0,lt:0},g.lineCol=new Ct;await l();let Ae=(g,E,P)=>{let N=new tl(g,P,E);return N.instanceMatrix.setUsage(jd),N.castShadow=!0,N.receiveShadow=!0,N.frustumCulled=!1,x.add(N),N},gn=Ae(ks,ci,ie[0]),Cr=Ae(new zn(1,1,1),ii,ie[1]),Mn=Ae(new zn(Ci,Ci,Nn),Hi,ie[2]),Vn=new _i(.24,.15).translate(0,.035,Nn/2+8e-4),be=Ae(Vn,Hi,ie[3]);be.castShadow=!1;let ri=new zn(.075,.048,.005),si=Ae(ri,ii,ie[1]),Mi=Ae(new Mr(.017,16).translate(.016,0,.0032),ii,new Yn({color:16777215}));Mi.castShadow=!1;for(let g of Gn)[gn,Cr,Mn][g.g].setColorAt(g.idx,U[g.tone]),g.g===2&&be.setColorAt(g.idx,g.hue),g.g===1&&Mi.setColorAt(g.idx,b);let kl=ni(.075,.048,.005),Sn=new Bi(new yi,gt),js=7e3;Sn.geometry.setPositions(new Float32Array(js*6)),Sn.frustumCulled=!1,x.add(Sn),Sn.geometry.setColors(new Float32Array(js*6));let ar=Sn.geometry.attributes.instanceStart.data.array,Uh=Sn.geometry.attributes.instanceColorStart.data.array;await l();let qs=(()=>{let g=[j($.x,J+.3,$.z-.12),j($.x-.15,J+.75,$.z+.1),j(1.6,1.95,-1.45),j(.6,2,-1.2),j(-.5,1.75,-.95),j(-1.15,1.35,-.8),j(-1.25,z+1.12,-.76)];return new Yr(g,!1,"centripetal").getSpacedPoints(260)})(),Oh=[];for(let g=0;g<qs.length-1;g++)Oh.push(qs[g],qs[g+1]);let hs=new Bi(new yi().setPositions(Et(Oh)),Nt);hs.geometry.setColors(new Float32Array(Oh.length*3));let Ys=hs.geometry.attributes.instanceColorStart.data.array;hs.frustumCulled=!1,x.add(hs);let po=qs.length-1,Fh=new ve(new zn(.05,.03,.05),Bs);x.add(Fh);let Pg=(()=>{let g=document.createElement("canvas");g.width=g.height=128;let E=g.getContext("2d");E.fillStyle="#1FA35C",E.beginPath(),E.arc(64,64,60,0,Math.PI*2),E.fill(),E.strokeStyle="#ffffff",E.lineWidth=13,E.lineCap="round",E.lineJoin="round",E.beginPath(),E.moveTo(37,66),E.lineTo(56,85),E.lineTo(92,46),E.stroke();let P=new Ha(g);return P.colorSpace=no,P})(),Ig=[j(it.x+.25,J+.72,it.z+.05),j(st-.25,z+1.42,Tt-.05),j(2.82,z+2.24,-2.4),j($.x+.3,J+.5,$.z+.1)].map(g=>{let E=new Ba(new Ts({map:Pg,transparent:!0}));return E.position.copy(g),E.scale.setScalar(0),x.add(E),E}),bp=B[0].clone().multiplyScalar(2.2),Zs=new ve(new Mr(.018,20),new Yn({color:bp}));Zs.applyMatrix4(O.clone().multiply(new Yt().makeTranslation(0,.02,.0075))),Zs.matrixAutoUpdate=!1,Zs.updateMatrix=()=>{};let Lg=Zs.matrix.clone();x.add(Zs);let Bh=new ve(new Mr(.03,24),new Yn({color:bp}));Bh.position.set($.x,J+.2,$.z+.1845),x.add(Bh);let Ng=new Yn({color:B[0].clone().multiplyScalar(1.6),transparent:!0,opacity:1,depthWrite:!1,blending:Tr}),Tp=[0,1].map(()=>{let g=new ve(new Xa(.92,1,48),Ng.clone());return x.add(g),g}),Js=new ve(new Ti(.02,12,8),new Yn({color:new Ct(2.4,2.6,2.4)}));x.add(Js);let Ep=new A().setFromMatrixPosition(O);await l();let ai=Dg(.9);x.add(ai.group);function Dg(g){let E={T:[0,1,0],UL:[-1,.465,0],UR:[1,.465,0],LL:[-1,-.465,0],LR:[1,-.465,0],C:[0,.465,g],Cp:[0,.465,-g],B:[0,-1,g],Bp:[0,-1,-g]},P=[["UL","LL","B","C"],["C","B","LR","UR"],["UR","LR","Bp","Cp"],["Cp","Bp","LL","UL"],["T","UL","C"],["T","C","UR"],["T","UR","Cp"],["T","Cp","UL"],["LL","Bp","B"],["LR","B","Bp"]],N=[],F=[];for(let Te of P){let pe=Te.map(xe=>j(...E[xe])),Dn=new A().subVectors(pe[1],pe[0]).cross(new A().subVectors(pe[2],pe[0])).normalize(),rn=pe.length===4?[[0,1,2],[0,2,3]]:[[0,1,2]];for(let xe of rn)for(let Me of xe)N.push(pe[Me].x,pe[Me].y,pe[Me].z),F.push(Dn.x,Dn.y,Dn.z)}let Z=new Ce;Z.setAttribute("position",new Xt(N,3)),Z.setAttribute("normal",new Xt(F,3));let K={L:{value:j(-1,.15,.5).normalize()},tLight:{value:.8},tMid:{value:-.16},lightTop:{value:new Ct(16777215)},lightBot:{value:new Ct(15263973)},midTop:{value:new Ct(13224389)},midBot:{value:new Ct(10921633)},ink:{value:w.clone()},uLS:{value:j(-.7,.55,.45).normalize()},uRest:{value:1},uBright:{value:1}},vt=`
        uniform vec3 L; uniform float tLight, tMid;
        uniform vec3 lightTop, lightBot, midTop, midBot, ink;
        uniform vec3 uLS; uniform float uRest, uBright;
        vec3 logoTone(vec3 n, float vLight, float vMid) {
          float t = dot(normalize(n), L);
          if (t > tLight) return mix(lightTop, lightBot, clamp(vLight, 0.0, 1.0));
          if (t > tMid) return mix(midTop, midBot, clamp(vMid, 0.0, 1.0));
          return ink;
        }
        vec3 tone(vec3 n, float vLight, float vMid, float pupil) {
          float s = smoothstep(-0.55, 0.95, dot(normalize(n), normalize(uLS)));
          vec3 w = mix(lightTop, lightBot, clamp(vLight, 0.0, 1.0));
          vec3 dark = pupil > 0.5 ? vec3(0.42, 0.42, 0.40) : vec3(0.021, 0.022, 0.025);
          return mix(mix(dark, w, s) * uBright, logoTone(n, vLight, vMid), uRest);
        }`,yt=new ze({uniforms:K,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,vertexShader:`
          varying vec3 vN; varying float vY;
          void main() { vN = normalMatrix * normal; vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
          varying vec3 vN; varying float vY;
          ${vt}
          void main() {
            gl_FragColor = vec4(tone(vN, (1.0 - vY) * 0.5, (1.0 - vY) / 0.535, 0.0), 1.0);
            #include <colorspace_fragment>
          }`}),Y=new wn,Ot=new ve(Z,yt);Ot.castShadow=!0,Y.add(Ot);let Lt=new Bi(new yi().fromEdgesGeometry(new Ga(Z,1)),Ft);Y.add(Lt);let kt=(Te,pe,Dn,rn)=>({...K,center:{value:new at(Te*.465,-.116)},radii:{value:new at(...pe)},side:{value:Te},d:{value:g},lift:{value:Dn},blink:{value:1},look:{value:new at},isPupil:{value:rn?1:0}}),Vt=`
        uniform vec2 center, radii, look; uniform float side, d, lift, blink, isPupil;
        varying vec3 vN; varying float vV;
        void main() {
          vec2 off = position.xy * radii + look * isPupil;
          vec2 p = center + vec2(off.x, off.y * blink);
          vec3 n = normalize(vec3(side * d, 0.0, 1.0));
          vec3 q = vec3(p, d * (1.0 - abs(p.x))) + n * lift;
          vN = normalMatrix * n;
          vV = 0.5 - position.y * 0.5;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.0);
        }`,jt=`
        uniform float isPupil;
        varying vec3 vN; varying float vV;
        ${vt}
        void main() {
          vec3 c = isPupil > 0.5 ? tone(vN, vV, vV, 1.0) : ink;
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`,Wt=new Mr(1,48),we=[];for(let Te of[-1,1])for(let[pe,Dn,rn]of[[[.256,.302],.006,!1],[[.105,.14],.012,!0]]){let xe=new ve(Wt,new ze({uniforms:kt(Te,pe,Dn,rn),vertexShader:Vt,fragmentShader:jt,side:Ei}));xe.frustumCulled=!1,Y.add(xe),we.push(xe)}return{group:Y,mesh:Ot,eyes:we,U:K}}await l();let zh=1,fo=2,mo=3,je=4,Gi=8,us=9,$s=[{t:j(-.25,.55,.1),az:-36,el:30,r:5.6},{t:j(-.3,.9,.05),az:-34,el:29,r:4.6},{t:j(2,.8,-.1),az:-30,el:33,r:2.7},{t:j(2.05,.95,-.35),az:-27,el:40,r:2.8},{t:j(1.75,1,-1.6),az:-18,el:36,r:1.95},{t:j(2.85,.95,-.55),az:-44,el:32,r:2.2},{t:j(1.95,1.45,-1.85),az:-12,el:22,r:1.95},{t:j(.45,1.15,-1.15),az:-22,el:36,r:2.75},{t:j(-.25,.55,.1),az:-36,el:30,r:5.6},{t:j(-.25,.55,.1),az:-36,el:30,r:5.6}],Hh=g=>g===0||g>=Gi,Ug=g=>Hh(g)||g===zh?1:0,wp=.5,Ap=29.2,Rp=[j(2.1,3.6,-.3),j(2.1,3.6,-.3),j(2.1,3.6,-.3),j(2,1.55,-.15),j(2.3,1.48,-1.05),j(2.35,1.55,-.2),j(1.95,1.3,-.95),j(1.9,1.35,-.55),j(2.38,1.5,-2.02),j(2.38,1.5,-2.02)],Og=[j(it.x,J+.25,it.z),j(st,z+.8,-.5),j(1.9,z+1.75,-2.43),j($.x,J+.2,$.z)],Fg=j(1.62,1.28,-1.62),go=g=>g*g*g*(g*(g*6-15)+10),vo=g=>g<.5?4*g*g*g:1-Math.pow(-2*g+2,3)/2,Ze=g=>Math.min(1,Math.max(0,g)),De=(g,E,P)=>g+(E-g)*P,Wl=(g,E,P)=>Math.exp(De(Math.log(g),Math.log(E),P)),Vi=Math.PI/180,Pr=Math.tan(y.fov*Vi/2),Bg=g=>[0,1,2,3].map(E=>Ze((g-(je+E))/(E===3?.46:.42)));function Cp(g,E,P,N,F){let Z=Math.cos(N*Vi);g.position.set(E.x+Math.sin(P*Vi)*Z*F,E.y+Math.sin(N*Vi)*F,E.z+Math.cos(P*Vi)*Z*F),g.lookAt(E)}function zg(){let g=y.clone();Cp(g,$s[0].t,$s[0].az,$s[0].el,Ap),g.updateMatrixWorld(!0);let E=g.matrixWorldInverse;bt.updateMatrixWorld(!0);let P=new A,N=new A,F={u0:1/0,u1:-1/0,v0:1/0,v1:-1/0},Z=vt=>{N.copy(vt).applyMatrix4(E);let yt=N.x/-N.z,Y=N.y/-N.z;F.u0=Math.min(F.u0,yt),F.u1=Math.max(F.u1,yt),F.v0=Math.min(F.v0,Y),F.v1=Math.max(F.v1,Y)};bt.traverse(vt=>{if(!vt.isMesh||vt.isLineSegments2||vt===rr)return;let yt=vt.geometry.attributes.position;for(let Y=0;Y<yt.count;Y++)Z(P.fromBufferAttribute(yt,Y).applyMatrix4(vt.matrixWorld))});let K=.03*Math.max(F.u1-F.u0,F.v1-F.v0);return F.u0-=K,F.u1+=K,F.v0-=K,F.v1+=K,F}await l();let kn=zg(),ui=r.clientWidth,vn=r.clientHeight,_o=a.matches,Hg=document.querySelector(".stage"),ds={l:0,t:0,w:1,h:1},Pi={zoom:1,zoomY:1,lx:0,ly:0,ls:1},Pp=()=>document.querySelector(".poster.open .poster-img"),Gh=()=>_o?"P":"D";for(let g of document.querySelectorAll(".poster-img"))g.dataset.rD||g.style.setProperty("--a",((kn.u1-kn.u0)/(kn.v1-kn.v0)).toFixed(5));function Gg(){ui=r.clientWidth,vn=r.clientHeight,_o=a.matches;let g=Hg.getBoundingClientRect();Object.assign(ds,{l:g.left,t:g.top,w:Math.max(1,g.width),h:Math.max(1,g.height)});let E=Pp(),P=(E.dataset["r"+Gh()]||"").split(",").map(Number),N=P.length===4&&P.every(Number.isFinite)?{u0:P[0],v0:P[1],u1:P[2],v1:P[3]}:kn,F=E.getBoundingClientRect(),Z=F.width/(N.u1-N.u0),K=F.height>0?F.height/(N.v1-N.v0):Z,vt=F.left+F.width/2,yt=F.top+scrollY+(F.height>0?F.height:K*(N.v1-N.v0))/2;Pi.zoom=2*Z*Pr/vn,Pi.zoomY=2*K*Pr/vn,Pi.lx=2*(vt-Z*(N.u0+N.u1)/2)/ui-1,Pi.ly=1-2*(yt+K*(N.v0+N.v1)/2)/vn,Pi.ls=Number(E.dataset["s"+Gh()])>0?Z/Number(E.dataset["s"+Gh()]):1}let ki={t:new A},Wi={t:new A};function Ip(g,E){let P=$s[g];if(E.t.copy(P.t),E.az=P.az,E.el=P.el,Hh(g))return Object.assign(E,{dist:Ap,zoom:Pi.zoom,zoomY:Pi.zoomY,lx:Pi.lx,ly:Pi.ly,ls:Pi.ls});let N=_o?Ug(g)?.72:.94:1;E.dist=P.r*vn/(Pr*Math.min(ds.w,ds.h)*N),E.zoom=E.zoomY=1,E.ls=1,E.lx=2*(ds.l+ds.w/2)/ui-1,E.ly=1-2*(ds.t+ds.h/2)/vn}let Vh=g=>{let E=Math.min($s.length-2,Math.floor(g));return[E,go(Ze((g-E-wp)/(1-wp)))]},kh=new A,Xi={},Lp=0,Np=0,Ks=1,Dp=1,Up=1,Wh=1;function Op(g,E,P,N){let[F,Z]=Vh(g);Ip(F,ki),Ip(F+1,Wi),kh.lerpVectors(ki.t,Wi.t,Z);let K=De(ki.az,Wi.az,Z),vt=De(ki.el,Wi.el,Z),yt=Wl(ki.dist,Wi.dist,Z);Xi.cam&&({az:K,el:vt,dist:yt}=Xi.cam(K,vt,yt)),Ks=Wl(ki.zoom,Wi.zoom,Z),Dp=Wl(ki.zoomY,Wi.zoomY,Z),Lp=De(ki.lx,Wi.lx,Z),Np=De(ki.ly,Wi.ly,Z),Up=Wl(ki.ls,Wi.ls,Z);let Y=s?0:go(Ze((E-1)/4));K+=Y*P*1.6,vt+=Y*N*.9,Cp(y,kh,K,vt,yt)}function Fp(){y.updateProjectionMatrix();let g=y.projectionMatrix.elements;g[0]*=Ks,g[5]*=Dp,g[8]=-Lp,g[9]=-Np,y.projectionMatrixInverse.copy(y.projectionMatrix).invert()}let Qs=0,ta=0,Xh=0,jh=0,qh=(g,E)=>{Xh=g/ui*2-1,jh=E/vn*2-1};addEventListener("pointermove",g=>qh(g.clientX,g.clientY),{passive:!0}),addEventListener("touchstart",g=>g.touches[0]&&qh(g.touches[0].clientX,g.touches[0].clientY),{passive:!0}),addEventListener("touchmove",g=>g.touches[0]&&qh(g.touches[0].clientX,g.touches[0].clientY),{passive:!0});let Yh=new at;function Bp(g,E){Yh.set(g,E);for(let P of ut)P.resolution.copy(Yh);oe.uniforms.res.value.copy(Yh),Ye.uniforms.view.value.set(g,E),Ye.uniforms.px.value=u.getPixelRatio()}function Zh(){Gg();let g=oa(ys);Ke.mapSize.x!==g.shadow&&(Ke.mapSize.set(g.shadow,g.shadow),Ke.map?.dispose(),Ke.map=null),u.setPixelRatio(g.pr),u.setSize(ui,vn,!1),Tn&&(Tn.setPixelRatio(u.getPixelRatio()),Tn.setSize(ui,vn)),y.aspect=ui/vn,Bp(ui,vn)}let yo=new Yt,Ir=new Yt,or=new qe,xo=new qe,_n=new A,Lr=new A,Vg=j(1,1,1),kg=j(0,0,0),Wg=j(1,1,1),Xg=j(0,0,1),Mo=new un,bn=0,zp=0,Hp=0,Jh=!0,Ii=!1,ps=1,Gp=2.5,fs=-1,So=[0,0,0,0],ji=g=>1-.74*So[g],bo=s?0:1,ms=g=>g>0&&g<1?Math.sin(Math.PI*g):0,$h=io.smoothstep,lr=new Ct,cr=new Ct(16777215),gs=new A,Xl=0,jl=0,Kh=0,ql=0,Vp=new A,Qh=!1,kp=-10,To=new A,Nr=new A;function jg(g,E){if(!ai.group.visible||E<=.001)return;To.subVectors(ai.group.position,y.position);let P=To.length();To.divideScalar(P);let N=Nr.subVectors(g,y.position).dot(To);if(N<0||N>P+.35)return;Nr.copy(y.position).addScaledVector(To,Math.min(N,P)),Nr.subVectors(g,Nr);let F=Nr.length(),Z=.56;F>=Z||(F<1e-4?Nr.copy(y.up):Nr.divideScalar(F),g.addScaledVector(Nr,(Z-F)*E))}function tu(g,E,P,N){let F=E.elements;for(let Z=0;Z<g.length;Z+=3){if(P>=js*2)return P;let K=g[Z],vt=g[Z+1],yt=g[Z+2],Y=P*3;ar[Y]=F[0]*K+F[4]*vt+F[8]*yt+F[12],ar[Y+1]=F[1]*K+F[5]*vt+F[9]*yt+F[13],ar[Y+2]=F[2]*K+F[6]*vt+F[10]*yt+F[14],Uh[Y]=N.r,Uh[Y+1]=N.g,Uh[Y+2]=N.b,P++}return P}function qg(g){let E=t.active,P=E>=je&&E<je+4?E-je:-1;for(let N=0;N<4;N++){let F=P>=0&&N!==P?1:0;So[N]=s||i||!Ii?F:So[N]+(F-So[N])*(1-Math.exp(-g*6))}}function Yg(g,E,P,N){let F=0;gs.copy(Fg);let Z=Tt-Mt+.4,K=Ze((N[1]-.68)/.32),vt=Mt-.2+Z*K;jl=ms(K),Xl=0;for(let Y of Gn){let Ot=Ze((g-Y.th)/.2),Lt=N[Y.g],kt=Y.idx/Y.n*(Y.g===1?.45:.55),Vt=vo(Ze((Lt-kt)/.45)),jt=Y.cur,Wt=ji(Y.g),we=(1-Vt)*Y.amp,Te=E+Y.ph;if(_n.copy(Y.p),Y.air?(_n.x+=Math.sin(Te*.9)*we,_n.y+=Math.sin(Te*.7+2)*we*1.3,_n.z+=Math.cos(Te*.8)*we,or.setFromAxisAngle(Y.spinAxis,Te*Y.spin*(s?0:.5)).multiply(Y.q)):or.copy(Y.q),_n.y+=Math.pow(1-Ot,3)*2.2,Y.g===0&&Vt>0&&Vt<1){let xe=_n.x-gs.x,Me=_n.z-gs.z,Ge=$h(Vt,0,.5),Ve=De(Math.hypot(xe,Me),.24+.07*Math.sin(Y.ph*3),Ge),ln=Math.atan2(Me,xe)+Vt*Vt*12;Lr.set(gs.x+Math.cos(ln)*Ve,De(_n.y,gs.y+Math.sin(Y.ph*5)*.17,Ge),gs.z+Math.sin(ln)*Ve);let Wn=Math.pow($h(Vt,.6,1),2.4);jt.p.lerpVectors(Lr,Y.tp,Wn),or.multiply(xo.setFromAxisAngle(Y.spinAxis,Vt*8)),jt.q.slerpQuaternions(or,Y.tq,Wn)}else{jt.p.lerpVectors(_n,Y.tp,Vt);let xe=_n.distanceTo(Y.tp);jt.p.y+=Math.sin(Math.PI*Vt)*(.25+xe*.22),jt.q.slerpQuaternions(or,Y.tq,Vt)}let pe=ms((Vt-.8)/.2)*bo;jt.sc=Ot>0||Vt>0?Math.min(1,Ot*3+Vt)*(1+.12*pe):0,jt.lt=Vt,Xi.item&&jt.sc>0&&Xi.item(Y,jt,P),jt.sc>0&&jg(jt.p,1-$h(Vt,.7,1)),Y.g===1?yo.compose(jt.p,jt.q,Lr.copy(Y.s).multiplyScalar(jt.sc)):yo.compose(jt.p,jt.q,Lr.setScalar(jt.sc)),[gn,Cr,Mn][Y.g].setMatrixAt(Y.idx,yo),Y.g===2&&be.setMatrixAt(Y.idx,yo);let rn;if(Y.g===0)rn=(De(1.25,.55,Vt)+.25*ms(Vt*1.1)+.35*pe)*Wt,gn.setColorAt(Y.idx,lr.copy(Y.hue).multiplyScalar(rn).lerp(U[Y.tone],Q)),Y.lineCol.copy(Y.hue).lerp(cr,.45).multiplyScalar(rn*1.15);else if(Y.g===1)rn=(De(.85,.42,Vt)+.5*pe)*Wt,Y.lineCol.copy(Y.hue).multiplyScalar(rn);else{let xe=Ze((Lt-kt-.46)/.03),Me=ms((Lt-kt-.46)/.2)*bo*.35;Xl+=xe,rn=((1-xe)*De(.95,.12,Vt)+xe*1.25+2.4*Me)*Wt,be.setColorAt(Y.idx,lr.copy(Y.hue).multiplyScalar(rn).lerp(U.mid,Q)),Y.lineCol.copy(Y.hue).lerp(cr,.6).multiplyScalar((De(.8,.4,Vt)+.8*Me)*Wt)}if(Y.lineCol.lerp(w,Q),jt.sc>.001&&(Y.g===1?(Ir.compose(jt.p,jt.q,Lr.setScalar(jt.sc)),F=tu(Y.local,Ir,F,Y.lineCol)):F=tu(Y.local,yo,F,Y.lineCol)),Y.g===1){let xe=Ze((Vt-.85)/.15);Lr.set(Y.s.x*.18,-Y.s.y*.12,Y.s.z/2+.004).applyQuaternion(jt.q).add(jt.p),xo.setFromAxisAngle(Xg,.12).premultiply(jt.q),Ir.compose(Lr,xo,xe>0?Vg:kg),si.setMatrixAt(Y.idx,Ir),xe>.01&&(F=tu(kl,Ir,F,Y.lineCol));let Me=(vt-Y.tp.z)/.12,Ge=Ze(Me)*xe,Ve=ms(Me/5)*bo*xe*.4;Ir.compose(Lr,xo,Wg.setScalar(Ge+1e-4)),Mi.setMatrixAt(Y.idx,Ir),Mi.setColorAt(Y.idx,lr.copy(B[0]).multiplyScalar((2.2+4*Ve)*(.4+.6*Wt)).lerp(b,Q))}}for(let Y of[gn,Cr,Mn,be,si,Mi])Y.instanceMatrix.needsUpdate=!0;for(let Y of[gn,Cr,Mn,be,Mi])Y.instanceColor.needsUpdate=!0;Sn.geometry.attributes.instanceStart.data.needsUpdate=!0,Sn.geometry.attributes.instanceColorStart.data.needsUpdate=!0,Sn.geometry.instanceCount=F>>1;let yt=Ze((g-1.6)/.75);ie[1].emissive.copy(H).multiplyScalar(.07*yt*(1-.6*N[1])*ji(1)*(1-Q)),ie[2].emissive.copy(B[1]).multiplyScalar(.05*yt*(1-.6*N[2])*ji(2)*(1-Q)),Pt.position.set(st-.27,z+.88,vt),Pt.material.uniforms.amt.value=jl*2.2*ji(1),Pt.visible=jl>0,It.material.uniforms.amt.value=Xl/Hi*.22*ji(2)}function Zg(g,E,P,N){let F=ai.group,Z=g>fo+.62;F.visible=Z,g>mo-.03&&!Qh&&(Qh=!0,kp=Ii?E:-10),g<fo+.66&&(Qh=!1);let K=(E-kp)/1.5;if(le.visible=Z&&bo>0&&K>=0&&K<1,le.visible&&(le.scale.set(.3+(1-Math.pow(1-K,3))*2.9,.3+(1-Math.pow(1-K,3))*4.2,1),le.material.uniforms.amt.value=Math.sin(Math.PI*Math.min(1,K*1.6))*(1-K)*.8),Wp=Z&&bo>0&&K>=0&&K<1?Math.pow(Math.sin(Math.PI*K),2):0,!Z)return;let[vt,yt]=Vh(g),Y=vt===fo?vo(yt):yt;F.position.lerpVectors(Rp[vt],Rp[vt+1],Y),vt===fo&&(F.position.y+=Math.sin(Math.PI*Y)*.8),s||(F.position.y+=Math.sin(E*1.6)*.035),F.scale.setScalar(.27),Mo.position.copy(F.position),Mo.lookAt(y.position),or.copy(Mo.quaternion);let Ot=0,Lt=-1;for(let Wt=0;Wt<4;Wt++){let we=Math.sin(Math.PI*Ze(P[Wt]*1.15));we>Ot&&(Ot=we,Lt=Wt)}Lt>=0&&(Mo.lookAt(Og[Lt]),or.slerp(Mo.quaternion,Ot*.6));let kt=yt>.002&&yt<.998||Ot>.06||Math.abs(g-na)>.08;ea+=((kt?0:1)-ea)*(1-Math.exp(-N/.18)),s&&(ea=kt?0:1);let Vt=1-ea;s||or.multiply(xo.setFromEuler(new gi(Math.sin(E*.7)*.05*Vt,Math.sin(E*.5)*.12*Vt,0))),F.quaternion.copy(or),ai.U.uRest.value=ea;let jt=1;if(!s&&(fs<0&&E>Gp&&(fs=0),fs>=0)){fs+=N;let Wt=fs/.12;jt=Wt<1?1-Math.sin(Math.PI*Wt)*.92:1,Wt>=1&&(fs=-1,Gp=E+3+Math.random()*4)}for(let Wt of ai.eyes)Wt.material.uniforms.blink.value=jt,Wt.material.uniforms.look.value.set(Qs*.085,-ta*.09)}let Wp=0,ea=1,na=0,Jg=j(-.35,1,.45).normalize();function $g(){let g=ai.U;_n.subVectors(mn.position,mn.target.position).normalize(),_n.lerp(Jg,1-ia).normalize(),g.uLS.value.copy(_n).transformDirection(y.matrixWorldInverse),g.uBright.value=De(De(.62,.78,ia),1,Q)}function Kg(g,E,P){let N=y.position.distanceTo(kh)/Ks;for(let Wt=0;Wt<4;Wt++){let we=go(Ze((P[Wt]-.9)/.1));Ig[Wt].scale.setScalar(we*Math.min(.1,Math.max(.07,N*.009)))}let F=P[3],Z=Math.floor(po*vo(F));hs.geometry.instanceCount=Z,hs.visible=Z>0,Fh.visible=Z>0,Z>0&&Fh.position.copy(qs[Z]);let K=-1e3,vt=0;Z>0&&F<1&&(K=Z,vt=3.2);let yt=ji(3),Y=.5*yt+.35*Ze((g-Gi+.5)/.5);for(let Wt=0;Wt<po;Wt++){let we=(K-Wt)/9,Te=Y+(Wt<=K+1?vt*Math.exp(-we*we):0)*yt;lr.copy(B[0]).lerp(cr,.55).multiplyScalar(Te).lerp(w,Q);let pe=Wt*6;Ys[pe]=Ys[pe+3]=lr.r,Ys[pe+1]=Ys[pe+4]=lr.g,Ys[pe+2]=Ys[pe+5]=lr.b}hs.geometry.attributes.instanceColorStart.data.needsUpdate=!0,Kh=vt>0&&K>=0&&K<=po?vt/3.2:0,Kh>0&&Vp.copy(qs[Math.min(po,Math.max(0,Math.round(K)))]),Ht.visible=Kh>0&&Z>0,Ht.position.copy(Vp),Ht.material.opacity=.9*yt;let Ot=F<1?ms((F-.86)/.14):K>=0?Math.exp(-Math.pow((K-po)/22,2)):0;ql=Z>0?s?Ze((F-.9)/.1)*.5:Math.max(Ot,.25*Ze((F-.9)/.1)):0,ye.material.opacity=ql*1.1,ye.visible=ql>.01,Bh.scale.setScalar(go(Ze((F-.92)/.08))+1e-4);let Lt=P[1]>=.98&&g<Gi,kt=go(Ze((P[1]-.9)/.1))+1e-4;if(Zs.matrix.copy(Lg).multiply(Ir.makeScale(kt,kt,kt)),!Lt){Js.visible=!1,Tp.forEach(Wt=>Wt.visible=!1);return}let Vt=j(st-.25,z+1.2,-.5),jt=s?.75:E%2.6/2.6;if(jt<.42){let Wt=vo(jt/.42);Js.visible=!0,Js.position.lerpVectors(Vt,Ep,Wt),Js.position.y+=Math.sin(Math.PI*Wt)*.5}else Js.visible=!1;Tp.forEach((Wt,we)=>{let Te=Ze((jt-.42-we*.12)/.4);Wt.visible=Te>0&&Te<1,Wt.position.copy(Ep),Wt.quaternion.copy(y.quaternion),Wt.scale.setScalar(.04+Te*.16),Wt.material.opacity=(1-Te)*.85})}let eu=new Ct,Qg=new Ct(13227775),t0=new Ct(10466006),e0=new Ct(16769734),n0=new Ct(12171701),i0=new Ct(9211016),r0=new Ct(15263973),nu=(g,E)=>{if(E<=g[0][0])return g[0][1];for(let P=0;P<g.length-1;P++){let[N,F]=g[P],[Z,K]=g[P+1];if(E<=Z)return De(F,K,(E-N)/(Z-N))}return g[g.length-1][1]},s0=[[0,38],[zh,34],[fo,28],[mo,20],[je,9],[je+.55,0],[je+1,-8]],a0=[[je+.55,-6],[je+.75,0],[je+1,4],[je+2,12],[je+3,22],[Gi,34],[us,46]],o0=j(Math.cos(-36*Vi),0,-Math.sin(-36*Vi)),l0=j(-Math.sin(-36*Vi),0,-Math.cos(-36*Vi)),c0=j(0,1,0),ia=0,ra=-10,Dr=!1,h0=g=>1-(1-g)*(1-g);function u0(g,E){let P=E!==void 0&&Dr?E:Dr?De(-.05,.6,h0(Ze((g-je-.7)/(us-je-.7)))):De(.66,1.05,Math.pow(Ze(g/(je+.55)),1.3));return[Math.min(.5,(P-.5)*2),-.45]}let d0=[[0,-8],[.22,-1],[.45,5],[1,46]];function p0(g){let E=nu(s0,g);ra=nu(a0,g);let P;ps>0&&(ra=nu(d0,ps),P=De(1.05,.6,ps));let N=o(E,-1,8)*(1-o(ps,.04,.22)),F=o(ra,-1,4);Dr=ra>-1;let[Z,K]=u0(g,P),vt=(Dr?ra:E)*Vi;_n.copy(o0).multiplyScalar(Z).addScaledVector(l0,K).normalize().multiplyScalar(Math.cos(vt)).addScaledVector(c0,Math.sin(vt)),_n.y<.04&&(_n.y=.04),_n.normalize(),mn.position.copy(mn.target.position).addScaledVector(_n,26),ia=Dr?F:N;let yt=o(ra,6,40);Dr?(mn.color.copy(e0).lerp(cr,yt),mn.intensity=F*3):(mn.color.copy(t0),mn.intensity=.6*N),mn.shadow.radius=De(2.4,1,yt),t.setSky(g);let Y=Ye.uniforms,Ot=t.SKY;return Y.A.value=Ot.A,Y.G.value=Ot.G,Y.warm.value=Ot.warm,Y.sunX.value=Ot.sunX,Y.stars.value=i?0:1-o(Ot.day,.2,.45),yt}function f0(g,E,P){let N=Q,F=1-N,Z=p0(g),K=Ze((g-1.6)/.75),vt=(P[0]+P[1]+P[2]+P[3])/4;os.color.copy(zs[0]).lerp(cr,N),os.groundColor.copy(zs[1]).lerp(lr.copy(n0).lerp(i0,Math.max(ia*.6,Z)*+Dr),N),os.intensity=De(.38,De(1.35,1.95,Z),N),rr.material.opacity=Dr?ia*De(.2,.15,Z):.3*ia,eu.copy(B[1]).lerp(B[0],.35).lerp(Qg,1-.4*Ze(K*(1-vt)*1.3));let yt=De(0,2.3,K)*(1-.4*vt);zi.intensity=yt*F,zi.color.copy(eu),zi.position.set(2,2.2,-.3),wt.material.uniforms.color.value.copy(eu),wt.material.uniforms.amt.value=yt*.03*F,ho.color.copy(b).multiplyScalar(De(2.2,1,N)),Hs.intensity=2.2*F,ge.material.opacity=.42*F,rt.material.uniforms.amt.value=.3*F,Gs.material.color.setScalar(De(.98,.74,N)),Vs.intensity=1.3*F*F,g<mo+.7?($e.color.setRGB(1,1,1),$e.position.copy(ai.group.position),$e.intensity=ai.group.visible?(.5+1.4*Wp)*(1-o(g,mo+.35,mo+.68)):0):g<je+.7?($e.color.copy(B[1]).lerp(cr,.4),$e.position.copy(gs),$e.position.y+=.8,$e.intensity=.7*ms(P[0])*ji(0)):g<je+1.7?($e.color.copy(B[0]).lerp(cr,.3),$e.position.set(st-.5,z+1,Pt.position.z),$e.intensity=1.8*jl*ji(1)):g<je+2.7?($e.color.copy(B[2]).lerp(B[1],.5).lerp(cr,.3),$e.position.set(1.9,z+1.75,-1.55),$e.intensity=1.8*(Xl/Hi)*ji(2)*(1-o(g,je+2.4,je+2.68))):($e.color.copy(B[0]).lerp(cr,.4),$e.position.set(-1.25,z+1.3,-.5),$e.intensity=.8*ql*ji(3)),$e.intensity*=F;for(let Ot of[Pt,It,le])Ot.material.uniforms.amt.value*=F;ye.material.opacity*=F,Ht.material.opacity*=F,ie[0].userData.glow.value=ie[3].userData.glow.value=F;let Y=lr.copy(I).lerp(w,N);for(let Ot of lt)Ot.color.copy(Y);et.opacity=De(.5,.75,N),oe.uniforms.color.value.copy(Y),Ft.color.copy(r0).lerp(w,N),aa.pose(g)}let m0=document.getElementById("ov"),g0=64,v0=[...document.querySelectorAll("[data-key]")],_0=[...document.querySelectorAll(".beat-key")],Xp=v0.map(g=>{if(!g.hasAttribute("data-orky"))return"";let E=_0.indexOf(g);return(E>=0?document.querySelectorAll(".beats strong")[E]:g.querySelector("h2")).textContent.trim()}),sa=new A,y0=g=>(sa.copy(g).project(y),{x:(sa.x+1)/2*ui,y:(1-sa.y)/2*vn,on:sa.z<1&&Math.abs(sa.x)<1.02&&Math.abs(sa.y)<1.02}),Ur=document.createElement("div");Ur.className="say ovh d r",Ur.style.opacity=0,Ur.innerHTML='<div class="bub"></div>',m0.appendChild(Ur);let Or=Ur.firstChild,jp=-1,vs=1,x0={update(){let g=Math.max(0,t.active);g!==jp&&(jp=g,Or.textContent=Xp[g],Or.classList.remove("pop"),Ii&&(Or.offsetWidth,Or.classList.add("pop")));let E=y0(ai.group.position),P=y.position.distanceTo(ai.group.position),N=.27*Ks/(P*Pr)*vn*.5,F=Or.offsetWidth,Z=Or.offsetHeight,K=Math.max(10,N*.95),vt=16,yt=ui-16;vs>0&&E.x+K+F>yt?vs=-1:vs<0&&E.x+K+F<yt-40&&(vs=1);let Y=vs>0?E.x+K:E.x-K-F,Ot=E.y-N*.6-Z-10,Lt=Ot<g0+12;Lt&&(Ot=E.y+N*.95+16),Y=Math.min(Math.max(Y,vt),yt-F),Ur.className=`say ovh ${Lt?"u":"d"} ${vs>0?"r":"l"}`,Or.style.setProperty("--ox",vs>0?"0%":"100%"),Or.style.setProperty("--oy",Lt?"0%":"100%"),Ur.style.transform=`translate(${Y.toFixed(1)}px, ${Ot.toFixed(1)}px)`,Ur.style.opacity=E.on&&ai.group.visible&&Xp[g]&&t.wordsOn?1:0}},Yl=(g,E,P)=>Math.min(P,Math.max(E,g)),qp=new Ml,Yp=new at,M0=(g,E)=>(Yp.set(g/ui*2-1,-(E/vn*2-1)),qp.setFromCamera(Yp,y),qp.ray),on={x:-1,y:-1,on:!1,down:!1},Eo={},iu=[];function Zl(g,E,P){on.x=E,on.y=P,on.on=g!=="leave",g==="down"&&(on.down=!0),Eo[g]?.(E,P),g==="up"&&(on.down=!1)}let S0=g=>!!g?.closest?.("a, button, input, textarea, label, .block.is-on, .site-header, .site-footer");document.addEventListener("pointerdown",g=>{g.button!==0||S0(g.target)||(g.pointerType==="mouse"&&g.preventDefault(),Zl("down",g.clientX,g.clientY))}),addEventListener("pointermove",g=>Zl("move",g.clientX,g.clientY),{passive:!0}),addEventListener("pointerup",g=>Zl("up",g.clientX,g.clientY)),addEventListener("pointercancel",()=>{on.down=!1,Eo.up?.()}),r.addEventListener("pointerleave",()=>Zl("leave",on.x,on.y));let Zp=()=>!1,ru=!1;{r.classList.add("gl");let g=0,E=0,P=0,N=!1,F=0,Z=0,K=0,vt=0;Eo.down=(Y,Ot)=>{N=!0,F=Y,Z=Ot,K=performance.now(),P=0,r.classList.add("dragging")},Eo.move=(Y,Ot)=>{if(!N)return;let Lt=performance.now(),kt=Math.max(.008,(Lt-K)/1e3),Vt=(Y-F)*.45;g+=Vt,E=Yl(E+(Ot-Z)*.2,-25,30),P=De(P,Vt/kt,.5),F=Y,Z=Ot,K=Lt,vt=0},Eo.up=()=>{N&&(N=!1,vt=0,r.classList.remove("dragging"),performance.now()-K>90&&(P=0))},iu.push(Y=>{if(!N&&(g+=P*Y,P*=Math.exp(-Y*2.4),Math.abs(P)<12&&(vt+=Y),vt>.8)){let Ot=Math.round(g/360)*360,Lt=1-Math.exp(-Y*2.6);g+=(Ot-g)*Lt,E-=E*Lt,Math.abs(Ot-g)<.05&&(g-=Ot)}}),Zp=()=>N||Math.abs(P)>.5||Math.abs(g)>.05||Math.abs(E)>.05;let yt=$s.map((Y,Ot)=>Hh(Ot)||Ot===zh?150:24);Xi.cam=(Y,Ot,Lt)=>{let[kt,Vt]=Vh(bn),jt=De(yt[kt],yt[kt+1],Vt),Wt=jt>100?25:12;return g=Yl(g,-2.2*jt,2.2*jt),E=Yl(E,-2*Wt,2*Wt),{az:Y-jt*Math.tanh(g/jt),el:Yl(Ot+Wt*Math.tanh(E/Wt),4,80),dist:Lt}}}{for(let Lt of Gn)Lt.off=new A,Lt.vel=new A;let E=null,P=-1,N=-1,F=new at,Z=new A,K=new A,vt=new A,yt=new A,Y=new A,Ot=new qe;iu.push(Lt=>{ru=!1,E=on.on?M0(on.x,on.y).clone():null;let kt=1-Math.exp(-Lt*12),Vt=on.on&&P>=0&&Lt>0?(on.x-P)/Lt:0,jt=on.on&&N>=0&&Lt>0?(on.y-N)/Lt:0;F.x+=(Math.max(-2500,Math.min(2500,Vt))-F.x)*kt,F.y+=(Math.max(-2500,Math.min(2500,jt))-F.y)*kt,P=on.on?on.x:-1,N=on.on?on.y:-1,Z.setFromMatrixColumn(y.matrixWorld,0),K.setFromMatrixColumn(y.matrixWorld,1)}),Xi.item=(Lt,kt,Vt)=>{if(E){E.closestPointToPoint(kt.p,vt),yt.subVectors(kt.p,vt);let we=yt.length();if(we<1.05){let Te=(1-we/1.05)*(1-we/1.05)*(1-.88*kt.lt);Lt.vel.addScaledVector(yt.multiplyScalar(1/(we+1e-4)),Te*230*Vt);let pe=2*Pr*y.position.distanceTo(kt.p)/(vn*Ks);Lt.vel.addScaledVector(Z,F.x*pe*Te*7*Vt).addScaledVector(K,-F.y*pe*Te*7*Vt)}}Lt.vel.addScaledVector(Lt.off,-11*Vt).multiplyScalar(Math.exp(-Vt*2.4)),Lt.off.addScaledVector(Lt.vel,Vt),Lt.vel.lengthSq()>1e-6&&(ru=!0);let jt=De(.8,.12,kt.lt);Lt.off.length()>jt&&(Lt.off.setLength(jt),Lt.vel.multiplyScalar(.5)),kt.p.add(Lt.off);let Wt=Lt.off.length();Math.hypot(Lt.off.x,Lt.off.z)>1e-4&&(Y.set(Lt.off.z,0,-Lt.off.x).normalize(),kt.q.premultiply(Ot.setFromAxisAngle(Y,Wt*3)))}}Xi.update=g=>{for(let E of iu)E(g)},Xi.busy=()=>Zp()||ru;let aa=(()=>{let g=parseInt(n.get("seed")??"",10),E=Number.isFinite(g)?g>>>0:Math.random()*4294967296>>>0;t.daySeed=E;let P=_(E),N=(C,pt)=>C+P()*(pt-C),F=(C,pt)=>j(C,z,pt),Z=$n[0],K=$n[1],vt=[K.home,F(-1.16,.42),F(-.62,.72)],yt=F(-2.55,3.35),Y=F(-3.05,2.95),Ot=F(-3.05,2.1),Lt=F(-2.35,1.45),kt=F(-1.45,1.02),Vt=F(-.95,1.02),jt=F(-1.5,2.05),Wt=F(-1.85,1.5),we=F(-.9,1.55),Te=[F(-2.5,.32),F(-3.2,.95),F(-3.25,1.45),Ot,Y,F(-3.45,3.3),F(-4.9,3.4)],pe=C=>C.x<-2.4&&C.z>1.6&&C.z<3.25,Dn=.4,rn=.35,xe=.55,Me=.56,Ge=120,Ve=(C,pt)=>Math.atan2(pt.x-C.x,pt.z-C.z),ln=Math.atan2(Math.sin(Math.PI-Z.rest),Math.cos(Math.PI-Z.rest)),Wn=()=>!!document.activeElement?.matches?.(".contact-form :is(input, textarea)"),ur=()=>Wn()?N(18,32):Math.min(22,1.5-Math.log(1-P())*6);for(let C of Kn)Object.assign(C,{state:C===K?"script":"off",pts:Array.from({length:10},()=>new A),cum:new Float32Array(10),n:0,plen:0,s:0,v:0,speed:1,h:1,yaw:0,face:0,walkS:0,m:0,at:0,goal:"",until:0,readyAt:0,leaving:!1,alpha:1,dying:!1,bag:0,bagOn:!1,side:1,reach:0,reachT:0,fadeIn:!1,fadeOut:!1,claim:!1,yieldTo:null,stuck:0,shownA:-1,cast:!0,meshes:[]}),C.outer.traverse(pt=>pt.isMesh&&pt.castShadow&&C.meshes.push(pt));let cn=[],oi={c:null,t0:0,a:0,shelf:0},Re={turn:0,step:0,reach:0,next:0,tripEnd:0},di=!1,Ql=!1,Fr=!1,Co=1/0,Li=1/0,uu=0,Po=0,la=C=>{C<Co&&(Co=C)},qi=new Float64Array(8);function du(C){C.leaving=C.dying=C.bagOn=C.claim=C.fadeIn=C.fadeOut=!1,C.alpha=1,C.bag=C.reach=C.reachT=C.stuck=0,C.yieldTo=null}let tc=1;function ec(C,pt,Qt){let ft=1;for(;ft<C.n-1&&C.cum[ft]<pt;)ft++;tc=ft;let He=C.cum[ft]-C.cum[ft-1];return Qt.lerpVectors(C.pts[ft-1],C.pts[ft],He>1e-6?Ze((pt-C.cum[ft-1])/He):1)}function hn(C,pt){let Qt=C.n++;C.pts[Qt].set(pt.x,z,pt.z),C.cum[Qt]=Qt?C.cum[Qt-1]+C.pts[Qt].distanceTo(C.pts[Qt-1]):0}function Io(C){C.n=0,hn(C,C.outer.position)}function ca(C,pt){C.plen=C.cum[C.n-1],C.s=0,C.state="walk",C.goal=pt}let nf=Array.from({length:10},()=>new A),I0=C=>C.distanceToSquared(kt)<1e-6||C.distanceToSquared(Vt)<1e-6||vt.some(pt=>C.distanceToSquared(pt)<1e-6);function L0(C,pt){ec(C,C.s,dr);let Qt=0;for(let ft=tc;ft<C.n;ft++)I0(C.pts[ft])||nf[Qt++].copy(C.pts[ft]);Io(C);for(let ft=0;ft<Qt;ft++)hn(C,nf[ft]);pt===2&&(hn(C,kt),hn(C,Vt)),hn(C,vt[pt]),C.at=pt,ca(C,"slot")}function N0(C,pt){let Qt=cn.length;cn.push(C),Io(C),pt&&hn(C,pt),Qt===2&&(hn(C,kt),hn(C,Vt)),hn(C,vt[Qt]),C.at=Qt,ca(C,"slot")}function D0(C){C.h=N(.9,1.07),C.speed=N(.7,1.15);let pt=P()<.3?N(.1,.3):N(.3,.92);if(as(C,{body:pt,limb:P()<.5?pt*N(.6,.85):N(.18,.4),skin:N(.9,1),hair:P()<.2?N(.55,.66):N(.12,.42),cut:Math.floor(P()*V.length),coat:P()<.3,w:N(.92,1.12)}),C.side=P()<.5?0:1,du(C),C.outer.position.set(N(-.7,.1),z,3.3+N(-.05,.05)),C.yaw=C.face=-Math.PI/2,C.walkS=0,C.v=C.speed,C.m=1,Io(C),hn(C,yt),hn(C,Y),hn(C,Ot),P()<.35)hn(C,jt),ca(C,"browse");else{let Qt=cn.length;cn.push(C),hn(C,Lt),Qt===2&&(hn(C,kt),hn(C,Vt)),hn(C,vt[Qt]),C.at=Qt,ca(C,"slot")}C.fadeIn=!0}function U0(C){cn.shift(),C.leaving=!0,C.reachT=0,Io(C);for(let pt=0;pt<Te.length;pt++)hn(C,Te[pt]);ca(C,"out"),C.fadeOut=!0}function pu(C,pt){du(C),C.state="script",C.alpha=pt,C.h=1,as(C,co)}function rf(C){C===K&&!di?pu(C,0):(du(C),C.state="off",C.outer.visible=!1)}function O0(C){uu=C,Li=C+N(2.5,5),Re.next=C+N(4,9),Re.tripEnd=0;let pt=K;pt.state==="script"&&(pt.state="queue",pt.at=0,pt.readyAt=C+N(1,2),pt.yaw=pt.face=pt.rest,pt.h=1,pt.speed=N(.75,1.1),pt.side=1,pt.m=pt.walkS=pt.v=0,pt.outer.position.copy(pt.home),cn.push(pt))}function F0(){oi.c=null,cn.length=0,Li=1/0;for(let C of Kn){if(C.reachT=0,C.state==="off"){C===K&&pu(C,0);continue}if(C.state!=="script"){if(C===K&&!C.bagOn&&C.at===0&&(C.state==="queue"||C.state==="serve")&&C.outer.position.distanceToSquared(C.home)<1e-4){pu(C,C.alpha);continue}C.dying=!0}}}let dr=new A;function B0(C,pt,Qt){let ft=C.outer.position;ec(C,C.s+Dn,dr);let He=!1;C.yieldTo=null;let Be=dr.x-ft.x,Si=dr.z-ft.z,Xn=Math.hypot(Be,Si);if(Xn>1e-4)for(let Qe of Kn){if(Qe===C||!Qe.outer.visible||Qe.yieldTo===C||C.leaving&&!Qe.leaving||C.stuck>1.2&&Qe.state!=="walk")continue;let Yi=Qe.outer.position.x-ft.x,No=Qe.outer.position.z-ft.z,of=(Yi*Be+No*Si)/Xn,q0=Math.abs(Yi*Si-No*Be)/Xn;if(of>.05&&of<Xn+rn&&q0<xe){He=!0,C.yieldTo=Qe;break}}C.stuck=He&&C.yieldTo.state!=="walk"?C.stuck+pt:0;let En=!pe(ft)&&pe(dr);if(!He&&En){for(let Qe of Kn)if(Qe!==C&&Qe.claim&&Qe.leaving!==C.leaving){He=!0;break}}C.claim=pe(ft)||!He&&pe(dr);let Br=C.plen-C.s,j0=He?0:Math.min(C.speed,.15+Br*2.2);C.v+=(j0-C.v)*(1-Math.exp(-pt*9)),He&&C.v<.03&&(C.v=0);let ha=Math.min(Br,C.v*pt);if(ha>0){ec(C,C.s+ha,dr);for(let Qe of Kn){if(Qe===C||!Qe.outer.visible||Qe.yieldTo===C||C.leaving&&!Qe.leaving)continue;let Yi=Qe.outer.position,No=Math.hypot(dr.x-Yi.x,dr.z-Yi.z);if(No<Me&&No<Math.hypot(ft.x-Yi.x,ft.z-Yi.z)){ha=0,C.v=0;break}}}if(C.s+=ha,C.walkS+=ha,ec(C,C.s,ft),ha>1e-6){let Qe=C.pts[tc-1],Yi=C.pts[tc];C.face=Math.atan2(Yi.x-Qe.x,Yi.z-Qe.z),Fr=!0}else Br>1e-4&&la(Qt+.3)}function z0(C,pt){C.fadeIn=!1,C.v=0,C.goal==="browse"?(C.state="browse",C.until=pt+N(1.8,4.2),C.face=Ve(C.outer.position,we)):C.goal==="slot"?(C.state="queue",C.face=Ve(C.outer.position,Z.home),C.at===0&&(C.readyAt=pt+N(.4,1.2))):rf(C)}function Lo(C,pt,Qt,ft){let He=C+(pt-C)*(1-Math.exp(-Qt*ft));return Math.abs(pt-He)<.001?pt:(Fr=!0,He)}function sf(C,pt){let Qt=Math.atan2(Math.sin(C.face-C.yaw),Math.cos(C.face-C.yaw));Math.abs(Qt)>.001?(C.yaw+=Qt*(1-Math.exp(-pt*7)),Fr=!0):C.yaw=C.face,C.m=Lo(C.m,C.state==="walk"?Math.min(1,C.v/(.5*C.speed)):0,pt,10),C.reach=Lo(C.reach,C.reachT,pt,8),C.bagOn&&C.bag<1&&(C.bag=Math.min(1,C.bag+pt/.3),Fr=!0),!C.dying&&C.alpha<1&&(C.alpha=Math.min(1,C.alpha+pt/.45),Fr=!0)}function H0(C,pt,Qt){if(C.state!=="off"){if(C.state==="script"){sf(C,pt);return}if(C.dying){C.alpha-=pt/.4,Fr=!0,C.alpha<=0&&rf(C);return}if(C.state==="walk"){if(C.goal==="slot"){let ft=cn.indexOf(C);ft>=0&&ft<C.at&&L0(C,ft)}B0(C,pt,Qt),C.s>=C.plen-1e-4&&z0(C,Qt)}else if(C.state==="browse")Qt>=C.until?N0(C,Wt):la(C.until);else if(C.state==="queue"){let ft=cn.indexOf(C);ft<C.at?(Io(C),hn(C,vt[ft]),C.at=ft,ca(C,"slot")):ft===0&&!oi.c&&(Qt>=C.readyAt?(oi.c=C,oi.t0=Qt,oi.a=N(.6,1.5),oi.shelf=P()<.7?N(.9,2):0,C.state="serve"):la(C.readyAt))}C.state!=="off"&&sf(C,pt)}}function G0(C,pt){let Qt=0,ft=0,He=oi.c;if(He){let Be=C-oi.t0,Si=oi.a,Xn=oi.shelf,En=Si+(Xn?Xn+1.1:0);if(Xn&&Be>=Si&&Be<Si+.55+Xn&&(Qt=1),Be>=En&&Be<En+.6&&(ft=1),He.reachT=Be>=En+.1&&Be<En+.7?1:0,Be>=En+.35&&(He.bagOn=!0),Be>=En+1.05)U0(He),oi.c=null,Re.next=Math.max(Re.next,C+N(2.5,6));else{qi[0]=Si,qi[1]=Si+.55+Xn,qi[2]=En,qi[3]=En+.1,qi[4]=En+.35,qi[5]=En+.6,qi[6]=En+.7,qi[7]=En+1.05;for(let Br=0;Br<8;Br++)if(qi[Br]>Be){la(oi.t0+qi[Br]);break}}}else if(di&&!Ql){let Be=cn.length>0&&cn[0].state==="queue"&&cn[0].at===0;!Be&&C>=Re.next&&C>=Re.tripEnd&&(Re.tripEnd=C+N(1.2,2.6),Re.next=Re.tripEnd+N(5,12)),!Be&&C<Re.tripEnd&&(Qt=1),la(C<Re.tripEnd?Re.tripEnd:Re.next)}Re.turn=Lo(Re.turn,Qt,pt,4.5),Re.step=Lo(Re.step,Qt,pt,4.5),Re.reach=Lo(Re.reach,ft,pt,9)}function V0(C){let pt=performance.now()/1e3;Fr=!1,Co=1/0;let Qt=!s&&Ii&&(na>=us&&bn>=us||na<=0&&bn<=.001)&&ys<su.length-1;if(Qt!==di&&(di=Qt,di?O0(pt):F0()),Ql=pt-uu>Ge,di&&!Ql){if(Li===1/0&&(Li=pt+ur()),pt>=Li){let ft=0,He=null;for(let Be of Kn)Be.state==="off"?He??=Be:Be.leaving&&Be.outer.position.z>2.6||ft++;ft<3&&He&&D0(He),Li=pt+ur()}la(Li)}else Li=1/0;G0(pt,C);for(let ft of Kn)H0(ft,C,pt)}function af(C,pt){if(C.outer.visible=C.outer.visible&&pt>.004,pt===C.shownA)return;C.shownA=pt;let Qt=C.mats;Qt.body.opacity=Qt.limb.opacity=Qt.skin.opacity=Qt.hair.opacity=Qt.shoe.opacity=Qt.bag.opacity=Qt.line.opacity=pt,Qt.hull.uniforms.opacity.value=pt;let ft=pt>.5;if(ft!==C.cast){C.cast=ft;for(let He of C.meshes)He.castShadow=ft}}function k0(C){let pt=Z,Qt=C<Gi;if(Fs(pt,Math.max(o(C,Gi+.05,Gi+.4),o(ps,.3,.75)),Qt),pt.outer.visible&&Re.turn+Re.step+Re.reach>0){pt.outer.rotation.y+=Re.turn*ln,pt.outer.position.z-=Re.step*.3;let ft=Math.sin(Math.PI*Re.step)*.32;pt.legs[0].rotation.x=ft,pt.legs[1].rotation.x=-ft,pt.arms[0].rotation.x=-ft*.6,pt.arms[1].rotation.x=ft*.6-Re.reach*1.2}for(let ft of Kn){if(ft.state==="off"){ft.outer.visible=!1;continue}if(ft.state==="script"){Fs(ft,Math.max(o(C,Gi+.2,Gi+.7),o(ps,.65,1)),Qt),ft.pivot.scale.set(Pe*ft.w,Pe,Pe*ft.w),ft.bags[0].visible=ft.bags[1].visible=!1,af(ft,ft.alpha);continue}let He=ft.alpha*(ft.fadeIn?Math.min(1,ft.walkS/.8):1)*(ft.fadeOut?Math.min(1,(ft.plen-ft.s)/.9):1);ft.outer.visible=!0,ft.outer.rotation.y=ft.yaw;let Be=Pe*ft.h,Si=Math.PI*ft.walkS/(.34*Be),Xn=Math.sin(Si)*.55*ft.m;ft.legs[0].rotation.x=Xn,ft.legs[1].rotation.x=-Xn,ft.arms[0].rotation.x=-Xn*.8,ft.arms[1].rotation.x=Xn*.8,ft.arms[ft.side].rotation.x-=ft.reach*1.05,ft.pivot.scale.set(Be*ft.w,Be,Be*ft.w),ft.pivot.position.y=Math.abs(Math.cos(Si))*.025*Be*ft.m,ft.pivot.rotation.x=.07*ft.m;let En=ft.bags[ft.side];En.visible=ft.bag>0,En.scale.setScalar(Math.max(.001,vo(ft.bag))),ft.bags[1-ft.side].visible=!1,af(ft,He)}}let W0=()=>{Po=0,Ao()},X0=()=>{uu=performance.now()/1e3,di&&Ql&&Ao()};for(let C of["scroll","pointermove","pointerdown","wheel","touchstart","keydown"])addEventListener(C,X0,{passive:!0});return document.querySelector(".contact-form")?.addEventListener("focusin",()=>{!di||Li===1/0||(Li=Math.max(Li,performance.now()/1e3+N(12,20)))}),{update:V0,pose:k0,get moving(){return Fr},alarm(){clearTimeout(Po),Po=Co<1/0?setTimeout(W0,Math.max(0,Co*1e3-performance.now())+5):0},disarm(){clearTimeout(Po),Po=0}}})();function Jp(g,E,P,N,F){i||t.apply(g),Op(g,E,N,F),Fp();let Z=Up*Wh;for(let Y of ut)Y!==Ft&&(Y.linewidth=Y.userData.base*Z);oe.uniforms.width.value=1.25*Z,qg(P);let K=Bg(g);ps=t.openAt(g),Q=o(t.skyState(g).day,.2,.92),Zg(g,E,K,P),Yg(g,E,P,K),Kg(g,E,K),f0(g,E,K),y.updateMatrixWorld(),$g();let vt=y.position.distanceTo(ai.group.position),yt=2*.27*Ks/(2*vt*Pr)*vn;Ft.linewidth=Math.max(1.1,yt*.016)*Wh,E0(),x0.update?.(g)}let $p=n.get("bloom"),Tn=null,_s=null,hr=0;if($p!=="0"){let g=new tn(1,1,{type:xn,samples:4});Tn=new Nh(u,g),Tn.addPass(new Dh(x,y)),_s=new lo(new at(1,1),.32,.12,1),Tn.addPass(_s),Tn.addPass(new Gl)}let su=[{pr:2,shadow:2048,bloom:!0,every:1},{pr:1.5,shadow:2048,bloom:!0,every:1},{pr:1,shadow:2048,bloom:!1,every:1},{pr:1,shadow:1024,bloom:!1,every:2},{pr:.75,shadow:1024,bloom:!1,every:3}],ys=i?0:(g=>/intel.*\bhd graphics|uhd graphics [56]\d\d|mali-(t|g[57]\d\b)|adreno\D*[3-5]\d\d\b|powervr/i.test(g)?1:0)(f),Kp=0,oa=g=>{let E=su[g];return{pr:Math.min(t.pixelRatio(),E.pr),shadow:E.shadow,bloom:!_o&&E.bloom,every:E.every}},Jl=()=>!!Tn&&($p!==null||oa(ys).bloom);function b0(){let g=JSON.stringify(oa(ys));for(let E=ys+1;E<su.length;E++)if(JSON.stringify(oa(E))!==g)return E;return-1}function T0(g){ys=g,Zh()}function E0(){Kp%oa(ys).every===0&&(u.shadowMap.needsUpdate=!0),hr>.002&&Q<.98&&(Ii||au>0||i)?(_s.strength=.32*(1-Q)*hr,Tn.render()):u.render(x,y),t.frames+=1}let au=0,w0=g=>[...g].sort((E,P)=>E-P)[g.length>>1],ou=[],lu=0,Qp=!1,wo=-1;function A0(g){if(document.hidden||g<=0||(scrollY>8&&(Qp=!0),ou.push(g),lu+=g,lu<1.2))return;let E=w0(ou);if(ou=[],lu=0,E<=1/40)return;let P=b0();P>=0?wo=P:E>1/24&&!Qp&&bn<.001&&t.goPlain(!0)}let $l=!1,cu=0,R0=Math.min(...Gn.map(g=>g.th));function C0(g){return bn!==na||!(bn<R0||bn>=us)||Math.abs(Xh-Qs)>.001||Math.abs(jh-ta)>.001||g<5&&Math.abs(Qs)+Math.abs(ta)>.001||wo>=0||hr!==(Jl()?1:0)||ai.group.visible&&(fs>=0||Math.abs(1-ea)>.001)||So.some((E,P)=>Math.abs(E-(t.active>=je&&t.active<je+4&&P!==t.active-je?1:0))>.001)?!1:!Xi.busy?.()}function Ao(){$l||!Ro||!Ii||!h()||(aa.disarm(),$l=!0,Jh=!0,cu=0,u.setAnimationLoop(hu))}function tf(){$l=!1,u.setAnimationLoop(null)}function hu(g){let E=Jh?0:(g-zp)/1e3,P=Math.min(.05,E);Jh=!1,zp=g,Kp+=1,s||(Hp+=P);let N=Hp,F=s?0:1-Math.exp(-P*4);Qs+=(Xh-Qs)*F,ta+=(jh-ta)*F,wo>=0&&(T0(wo),wo=-1);let Z=t.storyT(scrollY),K=je+3.5,vt=Z>=K-.001;if(na=vt?us:Z,s||!Ii)bn=na;else if(vt&&bn>=K-.01)bn=Math.min(us,bn+P*(bn<Gi?.6:.3));else{let Y=vt?K:Z;bn+=(Y-bn)*(1-Math.exp(-P*5)),Math.abs(Y-bn)<1e-4&&(bn=Y)}let yt=Jl()?1:0;if(hr=!Ii||Math.abs(yt-hr)<.01?yt:hr+(yt-hr)*(1-Math.exp(-P*3)),Xi.update?.(P),aa.update(P),Jp(bn,N,P,Qs,ta),Ii){A0(E),!C0(N)||aa.moving?cu=0:++cu>=2&&(tf(),aa.alarm());return}au+=1,!(au<2||!h())&&(Ii=!0,$l=!0,t.driven=!0,r.classList.add("live"),(scrollY>=2||Z>=.001)&&r.classList.add("fade"),t.unlock())}function P0(){let g=_o?"phone":"desktop";if(i!==g){window.__poster={error:`asked for the ${i} still but the page is in its ${g} layout`};return}let E=Number(n.get("dpr"))||(g==="phone"?1.5:2),P=Number(n.get("t"))||0,N=Number(n.get("q"))||.9,F=Pp(),Z=(kn.u1-kn.u0)/(kn.v1-kn.v0);F.style.setProperty("--a",Z.toFixed(5)),F.style.setProperty("--wmax","100vw");let K=F.getBoundingClientRect(),vt=E*(g==="phone"?2:1),yt=Math.round(K.width*E),Y=Math.round(yt/Z/vt)*vt,Ot=(kn.v0+kn.v1)/2,Lt=(kn.u1-kn.u0)*Y/yt,kt={u0:kn.u0,u1:kn.u1,v0:Ot-Lt/2,v1:Ot+Lt/2},Vt=yt/(kt.u1-kt.u0),jt=oa(0).shadow;Ke.mapSize.set(jt,jt),u.setPixelRatio(1),u.setSize(yt,Y,!1),Tn&&(Tn.setPixelRatio(1),Tn.setSize(yt,Y)),hr=Jl()?1:0,ui=yt,vn=Y,y.aspect=yt/Y,Bp(yt,Y),Object.assign(Pi,{zoom:2*Vt*Pr/Y,zoomY:2*Vt*Pr/Y,lx:2*(yt/2-Vt*(kt.u0+kt.u1)/2)/yt-1,ly:1-2*(Y/2+Vt*Ot)/Y,ls:1}),Wh=E,Jp(P,0,0,0,0);let Wt=document.createElement("canvas");Wt.width=yt,Wt.height=Y;let we=Wt.getContext("2d",{willReadFrequently:!0});we.drawImage(u.domElement,0,0);let Te=we.getImageData(0,0,yt,Y),pe=Te.data,Dn=t.RAMP[Q<.5?0:t.RAMP.length-1][1];for(let xe=0;xe<pe.length;xe+=4)Math.abs(pe[xe]-Dn[0])<=2&&Math.abs(pe[xe+1]-Dn[1])<=2&&Math.abs(pe[xe+2]-Dn[2])<=2&&(pe[xe+3]=0);we.putImageData(Te,0,0);let rn=xe=>xe.toFixed(6);window.__poster={layout:g,dpr:E,t:P,uri:Wt.toDataURL("image/webp",N),width:yt,height:Y,r:[kt.u0,kt.v0,kt.u1,kt.v1].map(rn).join(","),s:(K.width/(kt.u1-kt.u0)).toFixed(4),a:(yt/Y).toFixed(5),wmax:K.width}}if(i){P0();return}addEventListener("resize",()=>{Zh(),Ao()});let Ro=!document.hidden;document.addEventListener("visibilitychange",()=>{h()&&(Ro=!document.hidden,Ro?Ii?Ao():u.setAnimationLoop(hu):(tf(),aa.disarm()))});for(let g of["scroll","pointermove","pointerdown","pointerup","touchstart","touchmove","wheel"])addEventListener(g,Ao,{passive:!0});addEventListener("orkava:plain",()=>{Ro=!1},{once:!0}),u.shadowMap.autoUpdate=!1,Zh(),hr=Jl()?1:0,Op(t.storyT(scrollY),0,0,0),Fp(),await l();let ef=[];x.traverse(g=>{g.visible||(ef.push(g),g.visible=!0)});let Kl=[u.compileAsync(x,y)];if(Tn){Tn.setSize(ui,vn);let g=new _i(2,2).deleteAttribute("normal"),E=N=>{let F=new Oa;for(let Z of N)if(Z){let K=new ve(g,Z);K.frustumCulled=!1,F.add(K)}return F},P=Tn.passes.find(N=>N instanceof Gl);P.material.defines={SRGB_TRANSFER:""},Object.assign(P,{_outputColorSpace:u.outputColorSpace,_toneMapping:u.toneMapping}),Kl.push(u.compileAsync(E([P.material]),y)),u.setRenderTarget(Tn.renderTarget1),Kl.push(u.compileAsync(x,y)),Kl.push(u.compileAsync(E([_s.materialHighPassFilter,..._s.separableBlurMaterials,_s.compositeMaterial,_s.blendMaterial,Tn.copyPass?.material]),y)),u.setRenderTarget(null)}for(let g of ef)g.visible=!1;await Promise.all(Kl.map(g=>g.catch(()=>{}))),Ro&&h()&&u.setAnimationLoop(hu)}function _(x){return function(){x|=0,x=x+1831565813|0;let y=Math.imul(x^x>>>15,1|x);return y=y+Math.imul(y^y>>>7,61|y)^y,((y^y>>>14)>>>0)/4294967296}}function v(x,y,R,w,b){let I=v.rng||(v.rng=_(11)),B=x+.015;for(;B<y-.05;){let H=.06+I()*.08;if(B+H>y-.01)break;if(I()<.1){B+=H*.9;continue}let U=.1+I()*(b-.1),Q=w*(.6+I()*.35);R(B+H/2,H,U,Q,I()<.28?"alt":"card"),B+=H+.006+I()*.012}}function m(x,y,R,w){let b=m.rng||(m.rng=_(5)),I=x+.02;for(;I<y-.1;){let B=.22+b()*.16;if(I+B>y-.01)break;if(b()<.15){I+=B*.7;continue}R(I+B/2,B,.16+b()*(w-.2),.3+b()*.08,b()<.35?"alt":"card"),I+=B+.02+b()*.03}}})();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
