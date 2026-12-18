(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const vu="180",J0=0,Qu=1,Q0=2,Ef=1,Tf=2,Bi=3,bs=0,Sn=1,Se=2,Gi=0,Ir=1,li=2,th=3,eh=4,td=5,Hs=100,ed=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,cd=203,vl=204,xl=205,ld=206,ud=207,hd=208,fd=209,dd=210,pd=211,md=212,gd=213,vd=214,_l=0,yl=1,Ml=2,kr=3,Sl=4,bl=5,wl=6,El=7,xu=0,xd=1,_d=2,Ss=0,yd=1,Md=2,Sd=3,bd=4,wd=5,Ed=6,Td=7,Af=300,Hr=301,Vr=302,Tl=303,Al=304,yc=306,Gr=1e3,Ws=1001,Cl=1002,Hn=1003,Ad=1004,la=1005,oi=1006,Cc=1007,gs=1008,ui=1009,Cf=1010,Rf=1011,Uo=1012,_u=1013,Ks=1014,wi=1015,tr=1016,yu=1017,Mu=1018,No=1020,Pf=35902,Lf=35899,Df=1021,If=1022,ai=1023,Fo=1026,zo=1027,Su=1028,bu=1029,Uf=1030,wu=1031,Eu=1033,tc=33776,ec=33777,nc=33778,ic=33779,Rl=35840,Pl=35841,Ll=35842,Dl=35843,Il=36196,Ul=37492,Nl=37496,Fl=37808,zl=37809,Ol=37810,Bl=37811,kl=37812,Hl=37813,Vl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,$l=37819,Yl=37820,jl=37821,Zl=36492,Kl=36494,Jl=36495,Ql=36283,tu=36284,eu=36285,nu=36286,Cd=3200,Nf=3201,Tu=0,Rd=1,ds="",An="srgb",Wr="srgb-linear",cc="linear",_e="srgb",ir=7680,nh=519,Pd=512,Ld=513,Dd=514,Ff=515,Id=516,Ud=517,Nd=518,Fd=519,iu=35044,Oo=35048,ih="300 es",Ei=2e3,lc=2001;class jr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sh=1234567;const wo=Math.PI/180,Bo=180/Math.PI;function Wi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Au(i,t){return(i%t+t)%t}function zd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Od(i,t,e){return i!==t?(e-i)/(t-i):0}function Eo(i,t,e){return(1-e)*i+e*t}function Bd(i,t,e,n){return Eo(i,t,1-Math.exp(-e*n))}function kd(i,t=1){return t-Math.abs(Au(i,t*2)-t)}function Hd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wd(i,t){return i+Math.random()*(t-i)}function Xd(i){return i*(.5-Math.random())}function qd(i){i!==void 0&&(sh=i);let t=sh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $d(i){return i*wo}function Yd(i){return i*Bo}function jd(i){return(i&i-1)===0&&i!==0}function Zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Te={DEG2RAD:wo,RAD2DEG:Bo,generateUUID:Wi,clamp:Kt,euclideanModulo:Au,mapLinear:zd,inverseLerp:Od,lerp:Eo,damp:Bd,pingpong:kd,smoothstep:Hd,smootherstep:Vd,randInt:Gd,randFloat:Wd,randFloatSpread:Xd,seededRandom:qd,degToRad:$d,radToDeg:Yd,isPowerOfTwo:jd,ceilPowerOfTwo:Zd,floorPowerOfTwo:Kd,setQuaternionFromProperEuler:Jd,normalize:ve,denormalize:ri};class _t{constructor(t=0,e=0){_t.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class er{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=v;return}if(h!==v||c!==f||l!==d||u!==p){let g=1-a;const m=c*f+l*d+u*p+h*v,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const b=Math.sqrt(_),S=Math.atan2(b,m*x);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b}const y=a*x;if(c=c*g+f*y,l=l*g+d*y,u=u*g+p*y,h=h*g+v*y,g===1-a){const b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+c*d-l*f,t[e+1]=c*p+u*f+l*h-a*d,t[e+2]=l*p+u*d+a*f-c*h,t[e+3]=u*p-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rc.copy(this).projectOnVector(t),this.sub(Rc)}reflect(t){return this.sub(Rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rc=new U,rh=new er;class Jt{constructor(t,e,n,s,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],x=s[1],_=s[4],y=s[7],b=s[2],S=s[5],A=s[8];return r[0]=o*v+a*x+c*b,r[3]=o*g+a*_+c*S,r[6]=o*m+a*y+c*A,r[1]=l*v+u*x+h*b,r[4]=l*g+u*_+h*S,r[7]=l*m+u*y+h*A,r[2]=f*v+d*x+p*b,r[5]=f*g+d*_+p*S,r[8]=f*m+d*y+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=e*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Pc=new Jt;function zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){const i=ko("canvas");return i.style.display="block",i}const oh={};function Ho(i){i in oh||(oh[i]=!0,console.warn(i))}function tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ah=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){const i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?cc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ho("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ho("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:t,whitePoint:n,transfer:cc,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}const fe=ep();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let sr;class np{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sr===void 0&&(sr=ko("canvas")),sr.width=t.width,sr.height=t.height;const s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ko("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ip=0;class Cu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?np.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sp=0;const Dc=new U;class $e extends jr{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Ws,s=Ws,r=oi,o=gs,a=ai,c=ui,l=$e.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Wi(),this.name="",this.source=new Cu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case Ws:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case Ws:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Af;$e.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,y=(d+1)/2,b=(m+1)/2,S=(u+f)/4,A=(h+v)/4,C=(p+g)/4;return _>y&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=A/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=A/r,s=C/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rp extends jr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new $e(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cu(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends rp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Of extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class op extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(so),ha.subVectors(this.max,so),rr.subVectors(t.a,so),or.subVectors(t.b,so),ar.subVectors(t.c,so),Qi.subVectors(or,rr),ts.subVectors(ar,or),Cs.subVectors(rr,ar);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-Cs.z,Cs.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,Cs.z,0,-Cs.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-Cs.y,Cs.x,0];return!Ic(e,rr,or,ar,ha)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,rr,or,ar,ha))?!1:(fa.crossVectors(Qi,ts),e=[fa.x,fa.y,fa.z],Ic(e,rr,or,ar,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Di=[new U,new U,new U,new U,new U,new U,new U,new U],ni=new U,ua=new fi,rr=new U,or=new U,ar=new U,Qi=new U,ts=new U,Cs=new U,so=new U,ha=new U,fa=new U,Rs=new U;function Ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);const a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=t.dot(Rs),l=e.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const ap=new fi,ro=new U,Uc=new U;class ei{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);const e=ro.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(Uc)),this.expandByPoint(ro.copy(t.center).sub(Uc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Ii=new U,Nc=new U,da=new U,es=new U,Fc=new U,pa=new U,zc=new U;class Ru{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nc.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),es.copy(this.origin).sub(Nc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(da),a=es.dot(this.direction),c=-es.dot(da),l=es.lengthSq(),u=Math.abs(1-o*o);let h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){const v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nc).addScaledVector(da,f),d}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);const n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){Fc.subVectors(e,t),pa.subVectors(n,t),zc.crossVectors(Fc,pa);let o=this.direction.dot(zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);const c=a*this.direction.dot(pa.crossVectors(es,pa));if(c<0)return null;const l=a*this.direction.dot(Fc.cross(es));if(l<0||c+l>o)return null;const u=-a*es.dot(zc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,p,v,g){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,p,v,g)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,d=o*h,p=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+p*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,p=l*u,v=l*h;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,p=l*u,v=l*h;e[0]=f-v*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,d=o*h,p=a*u,v=a*h;e[0]=c*u,e[4]=p*l-d,e[8]=f*l+v,e[1]=c*h,e[5]=v*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*u,e[4]=v-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+p,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*c,d=o*l,p=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+v,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cp,t,lp)}lookAt(t,e,n){const s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ns.crossVectors(n,Un),ns.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ns.crossVectors(n,Un)),ns.normalize(),ma.crossVectors(Un,ns),s[0]=ns.x,s[4]=ma.x,s[8]=Un.x,s[1]=ns.y,s[5]=ma.y,s[9]=Un.y,s[2]=ns.z,s[6]=ma.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],_=n[7],y=n[11],b=n[15],S=s[0],A=s[4],C=s[8],w=s[12],E=s[1],T=s[5],M=s[9],R=s[13],L=s[2],I=s[6],O=s[10],V=s[14],B=s[3],Y=s[7],k=s[11],W=s[15];return r[0]=o*S+a*E+c*L+l*B,r[4]=o*A+a*T+c*I+l*Y,r[8]=o*C+a*M+c*O+l*k,r[12]=o*w+a*R+c*V+l*W,r[1]=u*S+h*E+f*L+d*B,r[5]=u*A+h*T+f*I+d*Y,r[9]=u*C+h*M+f*O+d*k,r[13]=u*w+h*R+f*V+d*W,r[2]=p*S+v*E+g*L+m*B,r[6]=p*A+v*T+g*I+m*Y,r[10]=p*C+v*M+g*O+m*k,r[14]=p*w+v*R+g*V+m*W,r[3]=x*S+_*E+y*L+b*B,r[7]=x*A+_*T+y*I+b*Y,r[11]=x*C+_*M+y*O+b*k,r[15]=x*w+_*R+y*V+b*W,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+v*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+m*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=h*g*l-v*f*l+v*c*d-a*g*d-h*c*m+a*f*m,_=p*f*l-u*g*l-p*c*d+o*g*d+u*c*m-o*f*m,y=u*v*l-p*h*l+p*a*d-o*v*d-u*a*m+o*h*m,b=p*h*c-u*v*c-p*a*f+o*v*f+u*a*g-o*h*g,S=e*x+n*_+s*y+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/S;return t[0]=x*A,t[1]=(v*f*r-h*g*r-v*s*d+n*g*d+h*s*m-n*f*m)*A,t[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*m+n*c*m)*A,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*A,t[4]=_*A,t[5]=(u*g*r-p*f*r+p*s*d-e*g*d-u*s*m+e*f*m)*A,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*A,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*A,t[8]=y*A,t[9]=(p*h*r-u*v*r-p*n*d+e*v*d+u*n*m-e*h*m)*A,t[10]=(o*v*r-p*a*r+p*n*l-e*v*l-o*n*m+e*a*m)*A,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*A,t[12]=b*A,t[13]=(u*v*s-p*h*s+p*n*f-e*v*f-u*n*g+e*h*g)*A,t[14]=(p*a*s-o*v*s-p*n*c+e*v*c+o*n*g-e*a*g)*A,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,v=o*u,g=o*h,m=a*h,x=c*l,_=c*u,y=c*h,b=n.x,S=n.y,A=n.z;return s[0]=(1-(v+m))*b,s[1]=(d+y)*b,s[2]=(p-_)*b,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+m))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(p+_)*A,s[9]=(g-x)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=cr.set(s[0],s[1],s[2]).length();const o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ii.copy(this);const l=1/r,u=1/o,h=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,e.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ei,c=!1){const l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===Ei)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===lc)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ei,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===Ei)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===lc)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const cr=new U,ii=new ce,cp=new U(0,0,0),lp=new U(1,1,1),ns=new U,ma=new U,Un=new U,lh=new ce,uh=new er;class di{constructor(t=0,e=0,n=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class Bf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let up=0;const hh=new U,lr=new er,Ui=new ce,ga=new U,oo=new U,hp=new U,fp=new er,fh=new U(1,0,0),dh=new U(0,1,0),ph=new U(0,0,1),mh={type:"added"},dp={type:"removed"},ur={type:"childadded",child:null},Oc={type:"childremoved",child:null};class le extends jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=le.DEFAULT_UP.clone();const t=new U,e=new di,n=new er,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(ph,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(oo,ga,this.up):Ui.lookAt(ga,oo,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Ui),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mh),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dp),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mh),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}le.DEFAULT_UP=new U(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const si=new U,Ni=new U,Bc=new U,Fi=new U,hr=new U,fr=new U,gh=new U,kc=new U,Hc=new U,Vc=new U,Gc=new me,Wc=new me,Xc=new me;class Bn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),si.subVectors(t,e),s.cross(si);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){si.subVectors(s,e),Ni.subVectors(n,e),Bc.subVectors(t,e);const o=si.dot(si),a=si.dot(Ni),c=si.dot(Bc),l=Ni.dot(Ni),u=Ni.dot(Bc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Gc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(t,e,n,s){return si.subVectors(n,e),Ni.subVectors(t,e),si.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),si.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Bn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;hr.subVectors(s,n),fr.subVectors(r,n),kc.subVectors(t,n);const c=hr.dot(kc),l=fr.dot(kc);if(c<=0&&l<=0)return e.copy(n);Hc.subVectors(t,s);const u=hr.dot(Hc),h=fr.dot(Hc);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(hr,o);Vc.subVectors(t,r);const d=hr.dot(Vc),p=fr.dot(Vc);if(p>=0&&d<=p)return e.copy(r);const v=d*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(fr,a);const g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return gh.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(gh,a);const m=1/(g+v+f);return o=v*m,a=f*m,e.copy(n).addScaledVector(hr,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},va={h:0,s:0,l:0};function qc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Au(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=qc(o,r,t+1/3),this.g=qc(o,r,t),this.b=qc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){const n=kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return fe.workingToColorSpace(an.copy(this),t),Math.round(Kt(an.r*255,0,255))*65536+Math.round(Kt(an.g*255,0,255))*256+Math.round(Kt(an.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(an.copy(this),e);const n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=An){fe.workingToColorSpace(an.copy(this),t);const e=an.r,n=an.g,s=an.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(va);const n=Eo(is.h,va.h,e),s=Eo(is.s,va.s,e),r=Eo(is.l,va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new ut;ut.NAMES=kf;let pp=0;class Zi extends jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Ir,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=xl,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(n.blending=this.blending),this.side!==bs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vl&&(n.blendSrc=this.blendSrc),this.blendDst!==xl&&(n.blendDst=this.blendDst),this.blendEquation!==Hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==kr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Xe extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new U,xa=new _t;let mp=0;class Je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=iu,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==iu&&(t.usage=this.usage),t}}class Hf extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vf extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Rt extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let gp=0;const Wn=new ce,$c=new le,dr=new U,Nn=new fi,ao=new fi,Ze=new U;class re extends jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zf(t)?Vf:Hf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Nn.min,ao.min),Nn.expandByPoint(Ze),Ze.addVectors(Nn.max,ao.max),Nn.expandByPoint(Ze)):(Nn.expandByPoint(ao.min),Nn.expandByPoint(ao.max))}Nn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ze.fromBufferAttribute(a,l),c&&(dr.fromBufferAttribute(t,l),Ze.add(dr)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new U,c[C]=new U;const l=new U,u=new U,h=new U,f=new _t,d=new _t,p=new _t,v=new U,g=new U;function m(C,w,E){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,E),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,E),u.sub(l),h.sub(l),d.sub(f),p.sub(f);const T=1/(d.x*p.y-p.x*d.y);isFinite(T)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(T),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(T),a[C].add(v),a[w].add(v),a[E].add(v),c[C].add(g),c[w].add(g),c[E].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,w=x.length;C<w;++C){const E=x[C],T=E.start,M=E.count;for(let R=T,L=T+M;R<L;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const _=new U,y=new U,b=new U,S=new U;function A(C){b.fromBufferAttribute(s,C),S.copy(b);const w=a[C];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(S,w);const T=y.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,T)}for(let C=0,w=x.length;C<w;++C){const E=x[C],T=E.start,M=E.count;for(let R=T,L=T+M;R<L;R+=3)A(t.getX(R+0)),A(t.getX(R+1)),A(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new Je(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new re,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vh=new ce,Ps=new Ru,_a=new ei,xh=new U,ya=new U,Ma=new U,Sa=new U,Yc=new U,ba=new U,_h=new U,wa=new U;class te extends le{constructor(t=new re,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Yc.fromBufferAttribute(h,t),o?ba.addScaledVector(Yc,u):ba.addScaledVector(Yc.sub(e),u))}e.add(ba)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(_a.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(_a,xh)===null||Ps.origin.distanceToSquared(xh)>(t.far-t.near)**2))&&(vh.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,b=_;y<b;y+=3){const S=a.getX(y),A=a.getX(y+1),C=a.getX(y+2);s=Ea(this,m,t,n,l,u,h,S,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const x=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Ea(this,o,t,n,l,u,h,x,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){const g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,b=_;y<b;y+=3){const S=y,A=y+1,C=y+2;s=Ea(this,m,t,n,l,u,h,S,A,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const x=g,_=g+1,y=g+2;s=Ea(this,o,t,n,l,u,h,x,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function vp(i,t,e,n,s,r,o,a){let c;if(t.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bs,a),c===null)return null;wa.copy(a),wa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(wa);return l<e.near||l>e.far?null:{distance:l,point:wa.clone(),object:i}}function Ea(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ya),i.getVertexPosition(c,Ma),i.getVertexPosition(l,Sa);const u=vp(i,t,e,n,ya,Ma,Sa,_h);if(u){const h=new U;Bn.getBarycoord(_h,ya,Ma,Sa,h),s&&(u.uv=Bn.getInterpolatedAttribute(s,a,c,l,h,new _t)),r&&(u.uv1=Bn.getInterpolatedAttribute(r,a,c,l,h,new _t)),o&&(u.normal=Bn.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};Bn.getNormal(ya,Ma,Sa,f.normal),u.face=f,u.barycoord=h}return u}class Zr extends re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(h,2));function p(v,g,m,x,_,y,b,S,A,C,w){const E=y/A,T=b/C,M=y/2,R=b/2,L=S/2,I=A+1,O=C+1;let V=0,B=0;const Y=new U;for(let k=0;k<O;k++){const W=k*T-R;for(let rt=0;rt<I;rt++){const Ot=rt*E-M;Y[v]=Ot*x,Y[g]=W*_,Y[m]=L,l.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[m]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(rt/A),h.push(1-k/C),V+=1}}for(let k=0;k<C;k++)for(let W=0;W<A;W++){const rt=f+W+I*k,Ot=f+W+I*(k+1),Pt=f+(W+1)+I*(k+1),dt=f+(W+1)+I*k;c.push(rt,Ot,dt),c.push(Ot,Pt,dt),B+=6}a.addGroup(d,B,w),d+=B,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){const t={};for(let e=0;e<i.length;e++){const n=Xr(i[e]);for(const s in n)t[s]=n[s]}return t}function xp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Pu={clone:Xr,merge:vn};var _p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wf extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ss=new U,yh=new _t,Mh=new _t;class xn extends Wf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,yh,Mh),e.subVectors(Mh,yh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const pr=-90,mr=1;class Mp extends le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xn(pr,mr,t,e);s.layers=this.layers,this.add(s);const r=new xn(pr,mr,t,e);r.layers=this.layers,this.add(r);const o=new xn(pr,mr,t,e);o.layers=this.layers,this.add(o);const a=new xn(pr,mr,t,e);a.layers=this.layers,this.add(a);const c=new xn(pr,mr,t,e);c.layers=this.layers,this.add(c);const l=new xn(pr,mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Xf extends $e{constructor(t=[],e=Hr,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Sp extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zr(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Gi});r.uniforms.tEquirect.value=e;const o=new te(s,r),a=e.minFilter;return e.minFilter===gs&&(e.minFilter=oi),new Mp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ze extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bp={type:"move"};class jc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Lu{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(t),this.near=e,this.far=n}clone(){return new Lu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wp extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=iu,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new U;class qr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ri(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),r=ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Du extends Zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let gr;const co=new U,vr=new U,xr=new U,_r=new _t,lo=new _t,$f=new ce,Ta=new U,uo=new U,Aa=new U,Sh=new _t,Zc=new _t,bh=new _t;class uc extends le{constructor(t=new Du){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qf(e,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new qr(n,3,0,!1)),gr.setAttribute("uv",new qr(n,2,3,!1))}this.geometry=gr,this.material=t,this.center=new _t(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),$f.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-xr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ca(Ta.set(-.5,-.5,0),xr,o,vr,s,r),Ca(uo.set(.5,-.5,0),xr,o,vr,s,r),Ca(Aa.set(.5,.5,0),xr,o,vr,s,r),Sh.set(0,0),Zc.set(1,0),bh.set(1,1);let a=t.ray.intersectTriangle(Ta,uo,Aa,!1,co);if(a===null&&(Ca(uo.set(-.5,.5,0),xr,o,vr,s,r),Zc.set(0,1),a=t.ray.intersectTriangle(Ta,Aa,uo,!1,co),a===null))return;const c=t.ray.origin.distanceTo(co);c<t.near||c>t.far||e.push({distance:c,point:co.clone(),uv:Bn.getInterpolation(co,Ta,uo,Aa,Sh,Zc,bh,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ca(i,t,e,n,s,r){_r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lo.x=r*_r.x-s*_r.y,lo.y=s*_r.x+r*_r.y):lo.copy(_r),i.copy(t),i.x+=lo.x,i.y+=lo.y,i.applyMatrix4($f)}class Yf extends $e{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Hn,u=Hn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vo extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const yr=new ce,wh=new ce,Ra=[],Eh=new fi,Ep=new ce,ho=new te,fo=new ei;class sn extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ep)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),Eh.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(Eh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yr),fo.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),t.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),wh.multiplyMatrices(n,yr),ho.matrixWorld=wh,ho.raycast(t,Ra);for(let o=0,a=Ra.length;o<a;o++){const c=Ra[o];c.instanceId=r,c.object=this,e.push(c)}Ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yf(new Float32Array(s*this.count),s,this.count,Su,wi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Kc=new U,Tp=new U,Ap=new Jt;class _i{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Kc.subVectors(n,e).cross(Tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ap.getNormalMatrix(t),s=this.coplanarPoint(Kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ls=new ei,Cp=new _t(.5,.5),Pa=new U;class Iu{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,m-p,b-x).normalize(),s[1].setComponents(l+o,d+u,m+p,b+x).normalize(),s[2].setComponents(l+a,d+h,m+v,b+_).normalize(),s[3].setComponents(l-a,d-h,m-v,b-_).normalize(),n)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(l-c,d-f,m-g,b-y).normalize();else if(s[4].setComponents(l-c,d-f,m-g,b-y).normalize(),e===Ei)s[5].setComponents(l+c,d+f,m+g,b+y).normalize();else if(e===lc)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);const e=Cp.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Pa.x=s.normal.x>0?t.max.x:t.min.x,Pa.y=s.normal.y>0?t.max.y:t.min.y,Pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Rp extends Zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const hc=new U,fc=new U,Th=new ce,po=new Ru,La=new ei,Jc=new U,Ah=new U;class Pp extends le{constructor(t=new re,e=new Rp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)hc.fromBufferAttribute(e,s-1),fc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=hc.distanceTo(fc);t.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,t.ray.intersectsSphere(La)===!1)return;Th.copy(s).invert(),po.copy(t.ray).applyMatrix4(Th);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=u.getX(v),x=u.getX(v+1),_=Da(this,t,po,c,m,x,v);_&&e.push(_)}if(this.isLineLoop){const v=u.getX(p-1),g=u.getX(d),m=Da(this,t,po,c,v,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,g=p-1;v<g;v+=l){const m=Da(this,t,po,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=Da(this,t,po,c,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Da(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(hc.fromBufferAttribute(a,s),fc.fromBufferAttribute(a,r),e.distanceSqToSegment(hc,fc,Jc,Ah)>n)return;Jc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Jc);if(!(l<t.near||l>t.far))return{distance:l,point:Ah.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}class Jo extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ch=new ce,su=new Ru,Ia=new ei,Ua=new U;class Yi extends le{constructor(t=new re,e=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,t.ray.intersectsSphere(Ia)===!1)return;Ch.copy(s).invert(),su.copy(t.ray).applyMatrix4(Ch);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,v=d;p<v;p++){const g=l.getX(p);Ua.fromBufferAttribute(h,g),Rh(Ua,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,v=d;p<v;p++)Ua.fromBufferAttribute(h,p),Rh(Ua,p,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Rh(i,t,e,n,s,r,o){const a=su.distanceSqToPoint(i);if(a<e){const c=new U;su.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Uu extends $e{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jf extends $e{constructor(t,e,n=Ks,s,r,o,a=Hn,c=Hn,l,u=Fo,h=1){if(u!==Fo&&u!==zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Zf extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Mc extends re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new U,u=new _t;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(a,3)),this.setAttribute("uv",new Rt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Es extends re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let p=0;const v=[],g=n/2;let m=0;x(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function x(){const y=new U,b=new U;let S=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const w=[],E=C/r,T=E*(e-t)+t;for(let M=0;M<=s;M++){const R=M/s,L=R*c+a,I=Math.sin(L),O=Math.cos(L);b.x=T*I,b.y=-E*n+g,b.z=T*O,h.push(b.x,b.y,b.z),y.set(I,A,O).normalize(),f.push(y.x,y.y,y.z),d.push(R,1-E),w.push(p++)}v.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){const E=v[w][C],T=v[w+1][C],M=v[w+1][C+1],R=v[w][C+1];(t>0||w!==0)&&(u.push(E,T,R),S+=3),(e>0||w!==r-1)&&(u.push(T,M,R),S+=3)}l.addGroup(m,S,0),m+=S}function _(y){const b=p,S=new _t,A=new U;let C=0;const w=y===!0?t:e,E=y===!0?1:-1;for(let M=1;M<=s;M++)h.push(0,g*E,0),f.push(0,E,0),d.push(.5,.5),p++;const T=p;for(let M=0;M<=s;M++){const L=M/s*c+a,I=Math.cos(L),O=Math.sin(L);A.x=w*O,A.y=g*E,A.z=w*I,h.push(A.x,A.y,A.z),f.push(0,E,0),S.x=I*.5+.5,S.y=O*.5*E+.5,d.push(S.x,S.y),p++}for(let M=0;M<s;M++){const R=b+M,L=T+M;y===!0?u.push(L,L+1,R):u.push(L+1,L,R),C+=3}l.addGroup(m,C,y===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class dc extends Es{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new dc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qo extends re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const _=new U,y=new U,b=new U;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],y),d(e[S+2],b),c(_,y,b,x)}function c(x,_,y,b){const S=b+1,A=[];for(let C=0;C<=S;C++){A[C]=[];const w=x.clone().lerp(y,C/S),E=_.clone().lerp(y,C/S),T=S-C;for(let M=0;M<=T;M++)M===0&&C===S?A[C][M]=w:A[C][M]=w.clone().lerp(E,M/T)}for(let C=0;C<S;C++)for(let w=0;w<2*(S-C)-1;w++){const E=Math.floor(w/2);w%2===0?(f(A[C][E+1]),f(A[C+1][E]),f(A[C][E])):(f(A[C][E+1]),f(A[C+1][E+1]),f(A[C+1][E]))}}function l(x){const _=new U;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){const x=new U;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const y=g(x)/2/Math.PI+.5,b=m(x)/Math.PI+.5;o.push(y,1-b)}p(),h()}function h(){for(let x=0;x<o.length;x+=6){const _=o[x+0],y=o[x+2],b=o[x+4],S=Math.max(_,y,b),A=Math.min(_,y,b);S>.9&&A<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){const y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){const x=new U,_=new U,y=new U,b=new U,S=new _t,A=new _t,C=new _t;for(let w=0,E=0;w<r.length;w+=9,E+=6){x.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(o[E+0],o[E+1]),A.set(o[E+2],o[E+3]),C.set(o[E+4],o[E+5]),b.copy(x).add(_).add(y).divideScalar(3);const T=g(b);v(S,E+0,x,T),v(A,E+2,_,T),v(C,E+4,y,T)}}function v(x,_,y,b){b<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=b/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qo(t.vertices,t.indices,t.radius,t.details)}}class Ki extends Qo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ki(t.radius,t.detail)}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new _t:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new U,s=[],r=[],o=[],a=new U,c=new ce;for(let d=0;d<=t;d++){const p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Kf extends Ji{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new _t){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Lp extends Kf{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Nu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Na=new U,Qc=new Nu,tl=new Nu,el=new Nu;class pi extends Ji{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Na.subVectors(s[0],s[1]).add(s[0]),l=Na);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Na.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Na),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Qc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,v,g),tl.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,v,g),el.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),tl.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),el.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Qc.calc(c),tl.calc(c),el.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ph(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Dp(i,t){const e=1-i;return e*e*t}function Ip(i,t){return 2*(1-i)*i*t}function Up(i,t){return i*i*t}function To(i,t,e,n){return Dp(i,t)+Ip(i,e)+Up(i,n)}function Np(i,t){const e=1-i;return e*e*e*t}function Fp(i,t){const e=1-i;return 3*e*e*i*t}function zp(i,t){return 3*(1-i)*i*i*t}function Op(i,t){return i*i*i*t}function Ao(i,t,e,n,s){return Np(i,t)+Fp(i,e)+zp(i,n)+Op(i,s)}class Bp extends Ji{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kp extends Ji{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ao(t,s.x,r.x,o.x,a.x),Ao(t,s.y,r.y,o.y,a.y),Ao(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hp extends Ji{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vp extends Ji{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gp extends Ji{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(To(t,s.x,r.x,o.x),To(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fu extends Ji{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(To(t,s.x,r.x,o.x),To(t,s.y,r.y,o.y),To(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wp extends Ji{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Ph(a,c.x,l.x,u.x,h.x),Ph(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new _t().fromArray(s))}return this}}var Xp=Object.freeze({__proto__:null,ArcCurve:Lp,CatmullRomCurve3:pi,CubicBezierCurve:Bp,CubicBezierCurve3:kp,EllipseCurve:Kf,LineCurve:Hp,LineCurve3:Vp,QuadraticBezierCurve:Gp,QuadraticBezierCurve3:Fu,SplineCurve:Wp});class zu extends Qo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zu(t.radius,t.detail)}}class Kr extends re{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/e,h=new U,f=new _t,d=new U,p=new U,v=new U;let g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(p)}for(let x=0;x<=e;x++){const _=n+x*u*s,y=Math.sin(_),b=Math.cos(_);for(let S=0;S<=t.length-1;S++){h.x=t[S].x*y,h.y=t[S].y,h.z=t[S].x*b,o.push(h.x,h.y,h.z),f.x=x/e,f.y=S/(t.length-1),a.push(f.x,f.y);const A=c[3*S+0]*y,C=c[3*S+1],w=c[3*S+0]*b;l.push(A,C,w)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){const y=_+x*t.length,b=y,S=y+t.length,A=y+t.length+1,C=y+1;r.push(b,S,C),r.push(A,C,S)}this.setIndex(r),this.setAttribute("position",new Rt(o,3)),this.setAttribute("uv",new Rt(a,2)),this.setAttribute("normal",new Rt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.points,t.segments,t.phiStart,t.phiLength)}}class Pi extends Qo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pi(t.radius,t.detail)}}class hn extends re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){const x=m*f-o;for(let _=0;_<l;_++){const y=_*h-r;p.push(y,-x,0),v.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const _=x+l*m,y=x+l*(m+1),b=x+1+l*(m+1),S=x+1+l*m;d.push(_,y,S),d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ws extends re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new U,f=new U,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const x=[],_=m/n;let y=0;m===0&&o===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){const S=b/e;h.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(S+y,1-_),x.push(l++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const _=u[m][x+1],y=u[m][x],b=u[m+1][x],S=u[m+1][x+1];(m!==0||o>0)&&d.push(_,y,S),(m!==n-1||c<Math.PI)&&d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new Rt(p,3)),this.setAttribute("normal",new Rt(v,3)),this.setAttribute("uv",new Rt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ws(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ta extends re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new U,h=new U,f=new U;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const v=p/s*r,g=d/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const v=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,x=(s+1)*d+p;o.push(v,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ji extends re{constructor(t=new Fu(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,c=new U,l=new _t;let u=new U;const h=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(f,3)),this.setAttribute("uv",new Rt(d,2));function v(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),x(),m()}function g(_){u=t.getPointAt(_/e,u);const y=o.normals[_],b=o.binormals[_];for(let S=0;S<=s;S++){const A=S/s*Math.PI*2,C=Math.sin(A),w=-Math.cos(A);c.x=w*y.x+C*b.x,c.y=w*y.y+C*b.y,c.z=w*y.z+C*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){const b=(s+1)*(_-1)+(y-1),S=(s+1)*_+(y-1),A=(s+1)*_+y,C=(s+1)*(_-1)+y;p.push(b,S,C),p.push(S,A,C)}}function x(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ji(new Xp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Go extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ue extends Zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jf extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qp extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const nl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class $p{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Yp=new $p;class Ou{constructor(t){this.manager=t!==void 0?t:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Ou.DEFAULT_MATERIAL_NAME="__DEFAULT";const Mr=new WeakMap;class jp extends Ou{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=nl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Mr.get(o);h===void 0&&(h=[],Mr.set(o,h)),h.push({onLoad:e,onError:s})}return o}const a=ko("img");function c(){u(),e&&e(this);const h=Mr.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}Mr.delete(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),nl.remove(`image:${t}`);const f=Mr.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(h)}Mr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),nl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Zp extends Ou{constructor(t){super(t)}load(t,e,n,s){const r=new $e,o=new jp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Bu extends le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Kp extends Bu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const il=new ce,Lh=new U,Dh=new U;class Qf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Iu,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Dh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dh),e.updateMatrixWorld(),il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(il,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ih=new ce,mo=new U,sl=new U;class Jp extends Qf{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _t(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mo.setFromMatrixPosition(t.matrixWorld),n.position.copy(mo),sl.copy(n.position),sl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(sl),n.updateMatrixWorld(),s.makeTranslation(-mo.x,-mo.y,-mo.z),Ih.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih,n.coordinateSystem,n.reversedDepth)}}class Qp extends Bu{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ku extends Wf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class tm extends Qf{constructor(){super(new ku(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class t0 extends Bu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new tm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class em extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class nm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Uh=new U,Fa=new U,Sr=new U,br=new U,rl=new U,im=new U,sm=new U;class e0{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Uh.subVectors(t,this.start),Fa.subVectors(this.end,this.start);const n=Fa.dot(Fa);let r=Fa.dot(Uh)/n;return e&&(r=Kt(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=im,n=sm){const s=10000000000000001e-32;let r,o;const a=this.start,c=t.start,l=this.end,u=t.end;Sr.subVectors(l,a),br.subVectors(u,c),rl.subVectors(a,c);const h=Sr.dot(Sr),f=br.dot(br),d=br.dot(rl);if(h<=s&&f<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(h<=s)r=0,o=d/f,o=Kt(o,0,1);else{const p=Sr.dot(rl);if(f<=s)o=0,r=Kt(-p/h,0,1);else{const v=Sr.dot(br),g=h*f-v*v;g!==0?r=Kt((v*d-p*f)/g,0,1):r=0,o=(v*r+d)/f,o<0?(o=0,r=Kt(-p/h,0,1)):o>1&&(o=1,r=Kt((v-p)/h,0,1))}}return e.copy(a).add(Sr.multiplyScalar(r)),n.copy(c).add(br.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function Nh(i,t,e,n){const s=rm(n);switch(e){case Df:return i*t;case Su:return i*t/s.components*s.byteLength;case bu:return i*t/s.components*s.byteLength;case Uf:return i*t*2/s.components*s.byteLength;case wu:return i*t*2/s.components*s.byteLength;case If:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case Eu:return i*t*4/s.components*s.byteLength;case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Rl:case Ll:return Math.max(i,8)*Math.max(t,8)/2;case Il:case Ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zl:case Kl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ql:case tu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case eu:case nu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rm(i){switch(i){case ui:case Cf:return{byteLength:1,components:1};case Uo:case Rf:case tr:return{byteLength:2,components:1};case yu:case Mu:return{byteLength:2,components:4};case Ks:case _u:case wi:return{byteLength:4,components:1};case Pf:case Lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vu);function n0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function om(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],v=h[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,h[f]=v)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s1=`PhysicalMaterial material;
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
#endif`,r1=`struct PhysicalMaterial {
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
}`,o1=`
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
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
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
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
}`,_g=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Cg=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:am,alphahash_pars_fragment:cm,alphamap_fragment:lm,alphamap_pars_fragment:um,alphatest_fragment:hm,alphatest_pars_fragment:fm,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:vm,beginnormal_vertex:xm,bsdfs:_m,iridescence_fragment:ym,bumpmap_pars_fragment:Mm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Em,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Cm,color_vertex:Rm,common:Pm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Im,displacementmap_vertex:Um,emissivemap_fragment:Nm,emissivemap_pars_fragment:Fm,colorspace_fragment:zm,colorspace_pars_fragment:Om,envmap_fragment:Bm,envmap_common_pars_fragment:km,envmap_pars_fragment:Hm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:$m,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:jm,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:Km,lights_pars_begin:Jm,lights_toon_fragment:t1,lights_toon_pars_fragment:e1,lights_phong_fragment:n1,lights_phong_pars_fragment:i1,lights_physical_fragment:s1,lights_physical_pars_fragment:r1,lights_fragment_begin:o1,lights_fragment_maps:a1,lights_fragment_end:c1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:f1,map_fragment:d1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:x1,morphinstance_vertex:_1,morphcolor_vertex:y1,morphnormal_vertex:M1,morphtarget_pars_vertex:S1,morphtarget_vertex:b1,normal_fragment_begin:w1,normal_fragment_maps:E1,normal_pars_fragment:T1,normal_pars_vertex:A1,normal_vertex:C1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:D1,iridescence_pars_fragment:I1,opaque_fragment:U1,packing:N1,premultiplied_alpha_fragment:F1,project_vertex:z1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:V1,shadowmap_pars_vertex:G1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:q1,skinning_pars_vertex:$1,skinning_vertex:Y1,skinnormal_vertex:j1,specularmap_fragment:Z1,specularmap_pars_fragment:K1,tonemapping_fragment:J1,tonemapping_pars_fragment:Q1,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:og,background_frag:ag,backgroundCube_vert:cg,backgroundCube_frag:lg,cube_vert:ug,cube_frag:hg,depth_vert:fg,depth_frag:dg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:vg,linedashed_vert:xg,linedashed_frag:_g,meshbasic_vert:yg,meshbasic_frag:Mg,meshlambert_vert:Sg,meshlambert_frag:bg,meshmatcap_vert:wg,meshmatcap_frag:Eg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Cg,meshphong_frag:Rg,meshphysical_vert:Pg,meshphysical_frag:Lg,meshtoon_vert:Dg,meshtoon_frag:Ig,points_vert:Ug,points_frag:Ng,shadow_vert:Fg,shadow_frag:zg,sprite_vert:Og,sprite_frag:Bg},bt={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},yi={basic:{uniforms:vn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:vn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ut(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:vn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:vn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:vn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ut(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:vn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:vn([bt.points,bt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:vn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:vn([bt.common,bt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:vn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:vn([bt.sprite,bt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:vn([bt.common,bt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:vn([bt.lights,bt.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};yi.physical={uniforms:vn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const za={r:0,b:0,g:0},Ds=new di,kg=new ce;function Hg(i,t,e,n,s,r,o){const a=new ut(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1;const b=p(_);b===null?m(a,c):b&&b.isColor&&(m(b,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){const b=p(y);b&&(b.isCubeTexture||b.mapping===yc)?(u===void 0&&(u=new te(new Zr(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Xr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ds.copy(y.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(Ds)),u.material.toneMapped=fe.getTransfer(b.colorSpace)!==_e,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new te(new hn(2,2),new Ae({name:"BackgroundMaterial",uniforms:Xr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=fe.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(za,Gf(i)),n.buffers.color.setClear(za.r,za.g,za.b,y,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:v,addToRenderList:g,dispose:x}}function Vg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(E,T,M,R,L){let I=!1;const O=h(R,M,T);r!==O&&(r=O,l(r.object)),I=d(E,R,M,L),I&&p(E,R,M,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,y(E,T,M,R),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function h(E,T,M){const R=M.wireframe===!0;let L=n[E.id];L===void 0&&(L={},n[E.id]=L);let I=L[T.id];I===void 0&&(I={},L[T.id]=I);let O=I[R];return O===void 0&&(O=f(c()),I[R]=O),O}function f(E){const T=[],M=[],R=[];for(let L=0;L<e;L++)T[L]=0,M[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:M,attributeDivisors:R,object:E,attributes:{},index:null}}function d(E,T,M,R){const L=r.attributes,I=T.attributes;let O=0;const V=M.getAttributes();for(const B in V)if(V[B].location>=0){const k=L[B];let W=I[B];if(W===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),k===void 0||k.attribute!==W||W&&k.data!==W.data)return!0;O++}return r.attributesNum!==O||r.index!==R}function p(E,T,M,R){const L={},I=T.attributes;let O=0;const V=M.getAttributes();for(const B in V)if(V[B].location>=0){let k=I[B];k===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(k=E.instanceColor));const W={};W.attribute=k,k&&k.data&&(W.data=k.data),L[B]=W,O++}r.attributes=L,r.attributesNum=O,r.index=R}function v(){const E=r.newAttributes;for(let T=0,M=E.length;T<M;T++)E[T]=0}function g(E){m(E,0)}function m(E,T){const M=r.newAttributes,R=r.enabledAttributes,L=r.attributeDivisors;M[E]=1,R[E]===0&&(i.enableVertexAttribArray(E),R[E]=1),L[E]!==T&&(i.vertexAttribDivisor(E,T),L[E]=T)}function x(){const E=r.newAttributes,T=r.enabledAttributes;for(let M=0,R=T.length;M<R;M++)T[M]!==E[M]&&(i.disableVertexAttribArray(M),T[M]=0)}function _(E,T,M,R,L,I,O){O===!0?i.vertexAttribIPointer(E,T,M,L,I):i.vertexAttribPointer(E,T,M,R,L,I)}function y(E,T,M,R){v();const L=R.attributes,I=M.getAttributes(),O=T.defaultAttributeValues;for(const V in I){const B=I[V];if(B.location>=0){let Y=L[V];if(Y===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(Y=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(Y=E.instanceColor)),Y!==void 0){const k=Y.normalized,W=Y.itemSize,rt=t.get(Y);if(rt===void 0)continue;const Ot=rt.buffer,Pt=rt.type,dt=rt.bytesPerElement,j=Pt===i.INT||Pt===i.UNSIGNED_INT||Y.gpuType===_u;if(Y.isInterleavedBufferAttribute){const et=Y.data,yt=et.stride,Ft=Y.offset;if(et.isInstancedInterleavedBuffer){for(let Lt=0;Lt<B.locationSize;Lt++)m(B.location+Lt,et.meshPerAttribute);E.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Lt=0;Lt<B.locationSize;Lt++)g(B.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let Lt=0;Lt<B.locationSize;Lt++)_(B.location+Lt,W/B.locationSize,Pt,k,yt*dt,(Ft+W/B.locationSize*Lt)*dt,j)}else{if(Y.isInstancedBufferAttribute){for(let et=0;et<B.locationSize;et++)m(B.location+et,Y.meshPerAttribute);E.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let et=0;et<B.locationSize;et++)g(B.location+et);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let et=0;et<B.locationSize;et++)_(B.location+et,W/B.locationSize,Pt,k,W*dt,W/B.locationSize*et*dt,j)}}else if(O!==void 0){const k=O[V];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(B.location,k);break;case 3:i.vertexAttrib3fv(B.location,k);break;case 4:i.vertexAttrib4fv(B.location,k);break;default:i.vertexAttrib1fv(B.location,k)}}}}x()}function b(){C();for(const E in n){const T=n[E];for(const M in T){const R=T[M];for(const L in R)u(R[L].object),delete R[L];delete T[M]}delete n[E]}}function S(E){if(n[E.id]===void 0)return;const T=n[E.id];for(const M in T){const R=T[M];for(const L in R)u(R[L].object),delete R[L];delete T[M]}delete n[E.id]}function A(E){for(const T in n){const M=n[T];if(M[E.id]===void 0)continue;const R=M[E.id];for(const L in R)u(R[L].object),delete R[L];delete M[E.id]}}function C(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Gg(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v]*f[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ai&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===tr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ui&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wi&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function Xg(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new _i,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{const x=r?0:n,_=x*4;let y=m.clippingState||null;c.value=y,y=u(p,f,_,d);for(let b=0;b!==_;++b)y[b]=e[b];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==v;++_,y+=4)o.copy(h[_]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function qg(i){let t=new WeakMap;function e(o,a){return a===Tl?o.mapping=Hr:a===Al&&(o.mapping=Vr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Tl||a===Al)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Sp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Lr=4,Fh=[.125,.215,.35,.446,.526,.582],Vs=20,ol=new ku,zh=new ut;let al=null,cl=0,ll=0,ul=!1;const ks=(1+Math.sqrt(5))/2,wr=1/ks,Oh=[new U(-ks,wr,0),new U(ks,wr,0),new U(-wr,0,ks),new U(wr,0,ks),new U(0,ks,-wr),new U(0,ks,wr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],$g=new U;class Bh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=$g}=r;al=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(al,cl,ll),this._renderer.xr.enabled=ul,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hr||t.mapping===Vr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),al=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:tr,format:ai,colorSpace:Wr,depthBuffer:!1},s=kh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yg(r)),this._blurMaterial=jg(r,t,e)}return s}_compileMaterial(t){const e=new te(this._lodPlanes[0],t);this._renderer.compile(e,ol)}_sceneToCubeUV(t,e,n,s,r){const c=new xn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(zh),h.toneMapping=Ss,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new Xe({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),g=new te(new Zr,v);let m=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,m=!0):(v.color.copy(zh),m=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));const b=this._cubeSize;Oa(s,y*b,_>2?b:0,b,b),h.setRenderTarget(s),m&&h.render(g,c),h.render(t,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Hr||t.mapping===Vr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Oa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ol)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Oh[(s-r-1)%Oh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new te(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Vs-1),v=r/p,g=isFinite(r)?1+Math.floor(u*v):Vs;g>Vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vs}`);const m=[];let x=0;for(let A=0;A<Vs;++A){const C=A/v,w=Math.exp(-C*C/2);m.push(w),A===0?x+=w:A<g&&(x+=2*w)}for(let A=0;A<m.length;A++)m[A]=m[A]/x;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;const y=this._sizeLods[s],b=3*y*(s>_-Lr?s-_+Lr:0),S=4*(this._cubeSize-y);Oa(e,b,S,3*y,2*y),c.setRenderTarget(e),c.render(h,ol)}}function Yg(i){const t=[],e=[],n=[];let s=i;const r=i-Lr+1+Fh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Lr?c=Fh[o-i+Lr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,v=3,g=2,m=1,x=new Float32Array(v*p*d),_=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let S=0;S<d;S++){const A=S%3*2/3-1,C=S>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(w,v*p*S),_.set(f,g*p*S);const E=[S,S,S,S,S,S];y.set(E,m*p*S)}const b=new re;b.setAttribute("position",new Je(x,v)),b.setAttribute("uv",new Je(_,g)),b.setAttribute("faceIndex",new Je(y,m)),t.push(b),s>Lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kh(i,t,e){const n=new hi(i,t,e);return n.texture.mapping=yc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function jg(i,t,e){const n=new Float32Array(Vs),s=new U(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Hh(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hu(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Vh(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Hu(){return`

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
	`}function Zg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Tl||c===Al,u=c===Hr||c===Vr;if(l||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Bh(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Bh(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Kg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ho("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Jg(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,p=h.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){const b=x[_+0],S=x[_+1],A=x[_+2];f.push(b,S,S,A,A,b)}}else if(p!==void 0){const x=p.array;v=p.version;for(let _=0,y=x.length/3-1;_<y;_+=3){const b=_+0,S=_+1,A=_+2;f.push(b,S,S,A,A,b)}}else return;const g=new(zf(f)?Vf:Hf)(f,1);g.version=v;const m=r.get(h);m&&t.remove(m),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Qg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function h(f,d,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*v[x];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function t2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e2(i,t,e){const n=new WeakMap,s=new me;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let E=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",E)};var d=E;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let b=a.attributes.position.count*y,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const A=new Float32Array(b*S*4*h),C=new Of(A,b,S,h);C.type=wi,C.needsUpdate=!0;const w=y*4;for(let T=0;T<h;T++){const M=m[T],R=x[T],L=_[T],I=b*S*4*T;for(let O=0;O<M.count;O++){const V=O*w;p===!0&&(s.fromBufferAttribute(M,O),A[I+V+0]=s.x,A[I+V+1]=s.y,A[I+V+2]=s.z,A[I+V+3]=0),v===!0&&(s.fromBufferAttribute(R,O),A[I+V+4]=s.x,A[I+V+5]=s.y,A[I+V+6]=s.z,A[I+V+7]=0),g===!0&&(s.fromBufferAttribute(L,O),A[I+V+8]=s.x,A[I+V+9]=s.y,A[I+V+10]=s.z,A[I+V+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:C,size:new _t(b,S)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function n2(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const i0=new $e,Gh=new jf(1,1),s0=new Of,r0=new op,o0=new Xf,Wh=[],Xh=[],qh=new Float32Array(16),$h=new Float32Array(9),Yh=new Float32Array(4);function Jr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sc(i,t){let e=Xh[t];e===void 0&&(e=new Int32Array(t),Xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function s2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function r2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function o2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function a2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),je(e,n)}}function c2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;$h.set(n),i.uniformMatrix3fv(this.addr,!1,$h),je(e,n)}}function l2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ye(e,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),je(e,n)}}function u2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function f2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function d2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function p2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function g2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function v2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function x2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gh.compareFunction=Ff,r=Gh):r=i0,e.setTexture2D(t||r,s)}function _2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||r0,s)}function y2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||o0,s)}function M2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||s0,s)}function S2(i){switch(i){case 5126:return i2;case 35664:return s2;case 35665:return r2;case 35666:return o2;case 35674:return a2;case 35675:return c2;case 35676:return l2;case 5124:case 35670:return u2;case 35667:case 35671:return h2;case 35668:case 35672:return f2;case 35669:case 35673:return d2;case 5125:return p2;case 36294:return m2;case 36295:return g2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return _2;case 35680:case 36300:case 36308:case 36293:return y2;case 36289:case 36303:case 36311:case 36292:return M2}}function b2(i,t){i.uniform1fv(this.addr,t)}function w2(i,t){const e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function E2(i,t){const e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function T2(i,t){const e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function A2(i,t){const e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C2(i,t){const e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R2(i,t){const e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P2(i,t){i.uniform1iv(this.addr,t)}function L2(i,t){i.uniform2iv(this.addr,t)}function D2(i,t){i.uniform3iv(this.addr,t)}function I2(i,t){i.uniform4iv(this.addr,t)}function U2(i,t){i.uniform1uiv(this.addr,t)}function N2(i,t){i.uniform2uiv(this.addr,t)}function F2(i,t){i.uniform3uiv(this.addr,t)}function z2(i,t){i.uniform4uiv(this.addr,t)}function O2(i,t,e){const n=this.cache,s=t.length,r=Sc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||i0,r[o])}function B2(i,t,e){const n=this.cache,s=t.length,r=Sc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||r0,r[o])}function k2(i,t,e){const n=this.cache,s=t.length,r=Sc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||o0,r[o])}function H2(i,t,e){const n=this.cache,s=t.length,r=Sc(e,s);Ye(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||s0,r[o])}function V2(i){switch(i){case 5126:return b2;case 35664:return w2;case 35665:return E2;case 35666:return T2;case 35674:return A2;case 35675:return C2;case 35676:return R2;case 5124:case 35670:return P2;case 35667:case 35671:return L2;case 35668:case 35672:return D2;case 35669:case 35673:return I2;case 5125:return U2;case 36294:return N2;case 36295:return F2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return O2;case 35679:case 36299:case 36307:return B2;case 35680:case 36300:case 36308:case 36293:return k2;case 36289:case 36303:case 36311:case 36292:return H2}}class G2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S2(e.type)}}class W2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V2(e.type)}}class X2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const hl=/(\w+)(\])?(\[|\.)?/g;function jh(i,t){i.seq.push(t),i.map[t.id]=t}function q2(i,t,e){const n=i.name,s=n.length;for(hl.lastIndex=0;;){const r=hl.exec(n),o=hl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){jh(e,l===void 0?new G2(a,i,t):new W2(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new X2(a),jh(e,h)),e=h}}}class sc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);q2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Zh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const $2=37297;let Y2=0;function j2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Kh=new Jt;function Z2(i){fe._getMatrix(Kh,fe.workingColorSpace,i);const t=`mat3( ${Kh.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case cc:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+j2(i.getShaderSource(t),a)}else return r}function K2(i,t){const e=Z2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function J2(i,t){let e;switch(t){case yd:e="Linear";break;case Md:e="Reinhard";break;case Sd:e="Cineon";break;case bd:e="ACESFilmic";break;case Ed:e="AgX";break;case Td:e="Neutral";break;case wd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ba=new U;function Q2(){fe.getLuminanceCoefficients(Ba);const i=Ba.x.toFixed(4),t=Ba.y.toFixed(4),e=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function ev(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yo(i){return i!==""}function Qh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(i){return i.replace(iv,rv)}const sv=new Map;function rv(i,t){let e=ee[t];if(e===void 0){const n=sv.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ru(e)}const ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(i){return i.replace(ov,av)}function av(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function cv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ef?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function lv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hr:case Vr:t="ENVMAP_TYPE_CUBE";break;case yc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function uv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vr&&(t="ENVMAP_MODE_REFRACTION"),t}function hv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xu:t="ENVMAP_BLENDING_MULTIPLY";break;case xd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function fv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function dv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=cv(e),l=lv(e),u=uv(e),h=hv(e),f=fv(e),d=tv(e),p=ev(r),v=s.createProgram();let g,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(g=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ss?"#define TONE_MAPPING":"",e.toneMapping!==Ss?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ss?J2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,K2("linearToOutputTexel",e.outputColorSpace),Q2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),o=ru(o),o=Qh(o,e),o=tf(o,e),a=ru(a),a=Qh(a,e),a=tf(a,e),o=ef(o),a=ef(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=x+g+o,y=x+m+a,b=Zh(s,s.VERTEX_SHADER,_),S=Zh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(T){if(i.debug.checkShaderErrors){const M=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(S)||"",I=M.trim(),O=R.trim(),V=L.trim();let B=!0,Y=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,b,S);else{const k=Jh(s,b,"vertex"),W=Jh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+k+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(O===""||V==="")&&(Y=!1);Y&&(T.diagnostics={runnable:B,programLog:I,vertexShader:{log:O,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(b),s.deleteShader(S),C=new sc(s,v),w=nv(s,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,$2)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}let pv=0;class mv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new gv(t),e.set(t,n)),n}}class gv{constructor(t){this.id=pv++,this.code=t,this.usedTimes=0}}function vv(i,t,e,n,s,r,o){const a=new Bf,c=new mv,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,E,T,M,R){const L=M.fog,I=R.geometry,O=w.isMeshStandardMaterial?M.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||O),B=V&&V.mapping===yc?V.image.height:null,Y=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,W=k!==void 0?k.length:0;let rt=0;I.morphAttributes.position!==void 0&&(rt=1),I.morphAttributes.normal!==void 0&&(rt=2),I.morphAttributes.color!==void 0&&(rt=3);let Ot,Pt,dt,j;if(Y){const ue=yi[Y];Ot=ue.vertexShader,Pt=ue.fragmentShader}else Ot=w.vertexShader,Pt=w.fragmentShader,c.update(w),dt=c.getVertexShaderID(w),j=c.getFragmentShaderID(w);const et=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Ft=R.isInstancedMesh===!0,Lt=R.isBatchedMesh===!0,jt=!!w.map,oe=!!w.matcap,z=!!V,ie=!!w.aoMap,Vt=!!w.lightMap,Bt=!!w.bumpMap,at=!!w.normalMap,ae=!!w.displacementMap,Mt=!!w.emissiveMap,kt=!!w.metalnessMap,we=!!w.roughnessMap,ye=w.anisotropy>0,N=w.clearcoat>0,P=w.dispersion>0,q=w.iridescence>0,J=w.sheen>0,ot=w.transmission>0,tt=ye&&!!w.anisotropyMap,Ct=N&&!!w.clearcoatMap,pt=N&&!!w.clearcoatNormalMap,It=N&&!!w.clearcoatRoughnessMap,zt=q&&!!w.iridescenceMap,ct=q&&!!w.iridescenceThicknessMap,St=J&&!!w.sheenColorMap,Ht=J&&!!w.sheenRoughnessMap,Ut=!!w.specularMap,vt=!!w.specularColorMap,qt=!!w.specularIntensityMap,H=ot&&!!w.transmissionMap,ht=ot&&!!w.thicknessMap,gt=!!w.gradientMap,Tt=!!w.alphaMap,lt=w.alphaTest>0,nt=!!w.alphaHash,Dt=!!w.extensions;let $t=Ss;w.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&($t=i.toneMapping);const pe={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:Ot,fragmentShader:Pt,defines:w.defines,customVertexShaderID:dt,customFragmentShaderID:j,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Lt,batchingColor:Lt&&R._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&R.instanceColor!==null,instancingMorph:Ft&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Wr,alphaToCoverage:!!w.alphaToCoverage,map:jt,matcap:oe,envMap:z,envMapMode:z&&V.mapping,envMapCubeUVHeight:B,aoMap:ie,lightMap:Vt,bumpMap:Bt,normalMap:at,displacementMap:f&&ae,emissiveMap:Mt,normalMapObjectSpace:at&&w.normalMapType===Rd,normalMapTangentSpace:at&&w.normalMapType===Tu,metalnessMap:kt,roughnessMap:we,anisotropy:ye,anisotropyMap:tt,clearcoat:N,clearcoatMap:Ct,clearcoatNormalMap:pt,clearcoatRoughnessMap:It,dispersion:P,iridescence:q,iridescenceMap:zt,iridescenceThicknessMap:ct,sheen:J,sheenColorMap:St,sheenRoughnessMap:Ht,specularMap:Ut,specularColorMap:vt,specularIntensityMap:qt,transmission:ot,transmissionMap:H,thicknessMap:ht,gradientMap:gt,opaque:w.transparent===!1&&w.blending===Ir&&w.alphaToCoverage===!1,alphaMap:Tt,alphaTest:lt,alphaHash:nt,combine:w.combine,mapUv:jt&&v(w.map.channel),aoMapUv:ie&&v(w.aoMap.channel),lightMapUv:Vt&&v(w.lightMap.channel),bumpMapUv:Bt&&v(w.bumpMap.channel),normalMapUv:at&&v(w.normalMap.channel),displacementMapUv:ae&&v(w.displacementMap.channel),emissiveMapUv:Mt&&v(w.emissiveMap.channel),metalnessMapUv:kt&&v(w.metalnessMap.channel),roughnessMapUv:we&&v(w.roughnessMap.channel),anisotropyMapUv:tt&&v(w.anisotropyMap.channel),clearcoatMapUv:Ct&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:pt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:St&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&v(w.sheenRoughnessMap.channel),specularMapUv:Ut&&v(w.specularMap.channel),specularColorMapUv:vt&&v(w.specularColorMap.channel),specularIntensityMapUv:qt&&v(w.specularIntensityMap.channel),transmissionMapUv:H&&v(w.transmissionMap.channel),thicknessMapUv:ht&&v(w.thicknessMap.channel),alphaMapUv:Tt&&v(w.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(at||ye),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(jt||Tt),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:R.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:rt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:jt&&w.map.isVideoTexture===!0&&fe.getTransfer(w.map.colorSpace)===_e,decodeVideoTextureEmissive:Mt&&w.emissiveMap.isVideoTexture===!0&&fe.getTransfer(w.emissiveMap.colorSpace)===_e,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Se,flipSided:w.side===Sn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function m(w){const E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(const T in w.defines)E.push(T),E.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(x(E,w),_(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function x(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function _(w,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const E=p[w.type];let T;if(E){const M=yi[E];T=Pu.clone(M.uniforms)}else T=w.uniforms;return T}function b(w,E){let T;for(let M=0,R=u.length;M<R;M++){const L=u[M];if(L.cacheKey===E){T=L,++T.usedTimes;break}}return T===void 0&&(T=new dv(i,E,w,r),u.push(T)),T}function S(w){if(--w.usedTimes===0){const E=u.indexOf(w);u[E]=u[u.length-1],u.pop(),w.destroy()}}function A(w){c.remove(w)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:C}}function xv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function sf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,p,v,g){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},i[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),t++,m}function a(h,f,d,p,v,g){const m=o(h,f,d,p,v,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(h,f,d,p,v,g){const m=o(h,f,d,p,v,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,f){e.length>1&&e.sort(h||_v),n.length>1&&n.sort(f||sf),s.length>1&&s.sort(f||sf)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function yv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new rf,i.set(n,[o])):s>=r.length?(o=new rf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new ut};break;case"SpotLight":e={position:new U,direction:new U,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Sv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let bv=0;function wv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ev(i){const t=new Mv,e=Sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new ce,o=new ce;function a(l){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,v=0,g=0,m=0,x=0,_=0,y=0,b=0,S=0,A=0;l.sort(wv);for(let w=0,E=l.length;w<E;w++){const T=l[w],M=T.color,R=T.intensity,L=T.distance,I=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=M.r*R,h+=M.g*R,f+=M.b*R;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],R);A++}else if(T.isDirectionalLight){const O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const V=T.shadow,B=e.get(T);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=T.shadow.matrix,x++}n.directional[d]=O,d++}else if(T.isSpotLight){const O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(M).multiplyScalar(R),O.distance=L,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[v]=O;const V=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,V.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[v]=V.matrix,T.castShadow){const B=e.get(T);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=I,y++}v++}else if(T.isRectAreaLight){const O=t.get(T);O.color.copy(M).multiplyScalar(R),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=O,g++}else if(T.isPointLight){const O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){const V=T.shadow,B=e.get(T);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=I,n.pointShadowMatrix[p]=T.shadow.matrix,_++}n.point[p]=O,p++}else if(T.isHemisphereLight){const O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(R),O.groundColor.copy(T.groundColor).multiplyScalar(R),n.hemi[m]=O,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==b||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=d,C.pointLength=p,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=b,C.numLightProbes=A,n.version=bv++)}function c(l,u){let h=0,f=0,d=0,p=0,v=0;const g=u.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const _=l[m];if(_.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(_.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function of(i){const t=new Ev(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Tv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new of(i),t.set(s,[a])):r>=o.length?(a=new of(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`;function Rv(i,t,e){let n=new Iu;const s=new _t,r=new _t,o=new me,a=new Jf({depthPacking:Nf}),c=new qp,l={},u=e.maxTextureSize,h={[bs]:Sn,[Sn]:bs,[Se]:Se},f=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Av,fragmentShader:Cv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new re;p.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new te(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ef;let m=this.type;this.render=function(S,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;const w=i.getRenderTarget(),E=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),M=i.state;M.setBlending(Gi),M.buffers.depth.getReversed()===!0?M.buffers.color.setClear(0,0,0,0):M.buffers.color.setClear(1,1,1,1),M.buffers.depth.setTest(!0),M.setScissorTest(!1);const R=m!==Bi&&this.type===Bi,L=m===Bi&&this.type!==Bi;for(let I=0,O=S.length;I<O;I++){const V=S[I],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Y=B.getFrameExtents();if(s.multiply(Y),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y)),B.map===null||R===!0||L===!0){const W=this.type!==Bi?{minFilter:Hn,magFilter:Hn}:{};B.map!==null&&B.map.dispose(),B.map=new hi(s.x,s.y,W),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const k=B.getViewportCount();for(let W=0;W<k;W++){const rt=B.getViewport(W);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),M.viewport(o),B.updateMatrices(V,W),n=B.getFrustum(),y(A,C,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===Bi&&x(B,C),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(w,E,T)};function x(S,A){const C=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,d,v,null)}function _(S,A,C,w){let E=null;const T=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)E=T;else if(E=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const M=E.uuid,R=A.uuid;let L=l[M];L===void 0&&(L={},l[M]=L);let I=L[R];I===void 0&&(I=E.clone(),L[R]=I,A.addEventListener("dispose",b)),E=I}if(E.visible=A.visible,E.wireframe=A.wireframe,w===Bi?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:h[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const M=i.properties.get(E);M.light=C}return E}function y(S,A,C,w,E){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&E===Bi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const R=t.update(S),L=S.material;if(Array.isArray(L)){const I=R.groups;for(let O=0,V=I.length;O<V;O++){const B=I[O],Y=L[B.materialIndex];if(Y&&Y.visible){const k=_(S,Y,w,E);S.onBeforeShadow(i,S,A,C,R,k,B),i.renderBufferDirect(C,null,R,k,S,B),S.onAfterShadow(i,S,A,C,R,k,B)}}}else if(L.visible){const I=_(S,L,w,E);S.onBeforeShadow(i,S,A,C,R,I,null),i.renderBufferDirect(C,null,R,I,S,null),S.onAfterShadow(i,S,A,C,R,I,null)}}const M=S.children;for(let R=0,L=M.length;R<L;R++)y(M[R],A,C,w,E)}function b(S){S.target.removeEventListener("dispose",b);for(const C in l){const w=l[C],E=S.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}const Pv={[_l]:yl,[Ml]:wl,[Sl]:El,[kr]:bl,[yl]:_l,[wl]:Ml,[El]:Sl,[bl]:kr};function Lv(i,t){function e(){let H=!1;const ht=new me;let gt=null;const Tt=new me(0,0,0,0);return{setMask:function(lt){gt!==lt&&!H&&(i.colorMask(lt,lt,lt,lt),gt=lt)},setLocked:function(lt){H=lt},setClear:function(lt,nt,Dt,$t,pe){pe===!0&&(lt*=$t,nt*=$t,Dt*=$t),ht.set(lt,nt,Dt,$t),Tt.equals(ht)===!1&&(i.clearColor(lt,nt,Dt,$t),Tt.copy(ht))},reset:function(){H=!1,gt=null,Tt.set(-1,0,0,0)}}}function n(){let H=!1,ht=!1,gt=null,Tt=null,lt=null;return{setReversed:function(nt){if(ht!==nt){const Dt=t.get("EXT_clip_control");nt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ht=nt;const $t=lt;lt=null,this.setClear($t)}},getReversed:function(){return ht},setTest:function(nt){nt?et(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(nt){gt!==nt&&!H&&(i.depthMask(nt),gt=nt)},setFunc:function(nt){if(ht&&(nt=Pv[nt]),Tt!==nt){switch(nt){case _l:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=nt}},setLocked:function(nt){H=nt},setClear:function(nt){lt!==nt&&(ht&&(nt=1-nt),i.clearDepth(nt),lt=nt)},reset:function(){H=!1,gt=null,Tt=null,lt=null,ht=!1}}}function s(){let H=!1,ht=null,gt=null,Tt=null,lt=null,nt=null,Dt=null,$t=null,pe=null;return{setTest:function(ue){H||(ue?et(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(ue){ht!==ue&&!H&&(i.stencilMask(ue),ht=ue)},setFunc:function(ue,Qe,Ln){(gt!==ue||Tt!==Qe||lt!==Ln)&&(i.stencilFunc(ue,Qe,Ln),gt=ue,Tt=Qe,lt=Ln)},setOp:function(ue,Qe,Ln){(nt!==ue||Dt!==Qe||$t!==Ln)&&(i.stencilOp(ue,Qe,Ln),nt=ue,Dt=Qe,$t=Ln)},setLocked:function(ue){H=ue},setClear:function(ue){pe!==ue&&(i.clearStencil(ue),pe=ue)},reset:function(){H=!1,ht=null,gt=null,Tt=null,lt=null,nt=null,Dt=null,$t=null,pe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,_=null,y=null,b=null,S=null,A=new ut(0,0,0),C=0,w=!1,E=null,T=null,M=null,R=null,L=null;const I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,V=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=V>=2);let Y=null,k={};const W=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),Ot=new me().fromArray(W),Pt=new me().fromArray(rt);function dt(H,ht,gt,Tt){const lt=new Uint8Array(4),nt=i.createTexture();i.bindTexture(H,nt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<gt;Dt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(ht+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return nt}const j={};j[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(kr),Bt(!1),at(Qu),et(i.CULL_FACE),ie(Gi);function et(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function yt(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function Ft(H,ht){return h[H]!==ht?(i.bindFramebuffer(H,ht),h[H]=ht,H===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ht),H===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Lt(H,ht){let gt=d,Tt=!1;if(H){gt=f.get(ht),gt===void 0&&(gt=[],f.set(ht,gt));const lt=H.textures;if(gt.length!==lt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Dt=lt.length;nt<Dt;nt++)gt[nt]=i.COLOR_ATTACHMENT0+nt;gt.length=lt.length,Tt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(gt)}function jt(H){return p!==H?(i.useProgram(H),p=H,!0):!1}const oe={[Hs]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};oe[id]=i.MIN,oe[sd]=i.MAX;const z={[rd]:i.ZERO,[od]:i.ONE,[ad]:i.SRC_COLOR,[vl]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[ld]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[ud]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(H,ht,gt,Tt,lt,nt,Dt,$t,pe,ue){if(H===Gi){v===!0&&(yt(i.BLEND),v=!1);return}if(v===!1&&(et(i.BLEND),v=!0),H!==td){if(H!==g||ue!==w){if((m!==Hs||y!==Hs)&&(i.blendEquation(i.FUNC_ADD),m=Hs,y=Hs),ue)switch(H){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,_=null,b=null,S=null,A.set(0,0,0),C=0,g=H,w=ue}return}lt=lt||ht,nt=nt||gt,Dt=Dt||Tt,(ht!==m||lt!==y)&&(i.blendEquationSeparate(oe[ht],oe[lt]),m=ht,y=lt),(gt!==x||Tt!==_||nt!==b||Dt!==S)&&(i.blendFuncSeparate(z[gt],z[Tt],z[nt],z[Dt]),x=gt,_=Tt,b=nt,S=Dt),($t.equals(A)===!1||pe!==C)&&(i.blendColor($t.r,$t.g,$t.b,pe),A.copy($t),C=pe),g=H,w=!1}function Vt(H,ht){H.side===Se?yt(i.CULL_FACE):et(i.CULL_FACE);let gt=H.side===Sn;ht&&(gt=!gt),Bt(gt),H.blending===Ir&&H.transparent===!1?ie(Gi):ie(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const Tt=H.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Mt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(H){E!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),E=H)}function at(H){H!==J0?(et(i.CULL_FACE),H!==T&&(H===Qu?i.cullFace(i.BACK):H===Q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),T=H}function ae(H){H!==M&&(O&&i.lineWidth(H),M=H)}function Mt(H,ht,gt){H?(et(i.POLYGON_OFFSET_FILL),(R!==ht||L!==gt)&&(i.polygonOffset(ht,gt),R=ht,L=gt)):yt(i.POLYGON_OFFSET_FILL)}function kt(H){H?et(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function we(H){H===void 0&&(H=i.TEXTURE0+I-1),Y!==H&&(i.activeTexture(H),Y=H)}function ye(H,ht,gt){gt===void 0&&(Y===null?gt=i.TEXTURE0+I-1:gt=Y);let Tt=k[gt];Tt===void 0&&(Tt={type:void 0,texture:void 0},k[gt]=Tt),(Tt.type!==H||Tt.texture!==ht)&&(Y!==gt&&(i.activeTexture(gt),Y=gt),i.bindTexture(H,ht||j[H]),Tt.type=H,Tt.texture=ht)}function N(){const H=k[Y];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function J(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(H){Ot.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Ot.copy(H))}function Ht(H){Pt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Pt.copy(H))}function Ut(H,ht){let gt=l.get(ht);gt===void 0&&(gt=new WeakMap,l.set(ht,gt));let Tt=gt.get(H);Tt===void 0&&(Tt=i.getUniformBlockIndex(ht,H.name),gt.set(H,Tt))}function vt(H,ht){const Tt=l.get(ht).get(H);c.get(ht)!==Tt&&(i.uniformBlockBinding(ht,Tt,H.__bindingPointIndex),c.set(ht,Tt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,k={},h={},f=new WeakMap,d=[],p=null,v=!1,g=null,m=null,x=null,_=null,y=null,b=null,S=null,A=new ut(0,0,0),C=0,w=!1,E=null,T=null,M=null,R=null,L=null,Ot.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:yt,bindFramebuffer:Ft,drawBuffers:Lt,useProgram:jt,setBlending:ie,setMaterial:Vt,setFlipSided:Bt,setCullFace:at,setLineWidth:ae,setPolygonOffset:Mt,setScissorTest:kt,activeTexture:we,bindTexture:ye,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:q,texImage2D:zt,texImage3D:ct,updateUBOMapping:Ut,uniformBlockBinding:vt,texStorage2D:pt,texStorage3D:It,texSubImage2D:J,texSubImage3D:ot,compressedTexSubImage2D:tt,compressedTexSubImage3D:Ct,scissor:St,viewport:Ht,reset:qt}}function Dv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _t,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,P){return d?new OffscreenCanvas(N,P):ko("canvas")}function v(N,P,q){let J=1;const ot=ye(N);if((ot.width>q||ot.height>q)&&(J=q/Math.max(ot.width,ot.height)),J<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const tt=Math.floor(J*ot.width),Ct=Math.floor(J*ot.height);h===void 0&&(h=p(tt,Ct));const pt=P?p(tt,Ct):h;return pt.width=tt,pt.height=Ct,pt.getContext("2d").drawImage(N,0,0,tt,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+tt+"x"+Ct+")."),pt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,P,q,J,ot=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let tt=P;if(P===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8)),P===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),P===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8)),P===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),P===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),P===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),P===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),P===i.RGBA){const Ct=ot?cc:fe.getTransfer(J);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=Ct===_e?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(N,P){let q;return N?P===null||P===Ks||P===No?q=i.DEPTH24_STENCIL8:P===wi?q=i.DEPTH32F_STENCIL8:P===Uo&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ks||P===No?q=i.DEPTH_COMPONENT24:P===wi?q=i.DEPTH_COMPONENT32F:P===Uo&&(q=i.DEPTH_COMPONENT16),q}function b(N,P){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Hn&&N.minFilter!==oi?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function S(N){const P=N.target;P.removeEventListener("dispose",S),C(P),P.isVideoTexture&&u.delete(P)}function A(N){const P=N.target;P.removeEventListener("dispose",A),E(P)}function C(N){const P=n.get(N);if(P.__webglInit===void 0)return;const q=N.source,J=f.get(q);if(J){const ot=J[P.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&w(N),Object.keys(J).length===0&&f.delete(q)}n.remove(N)}function w(N){const P=n.get(N);i.deleteTexture(P.__webglTexture);const q=N.source,J=f.get(q);delete J[P.__cacheKey],o.memory.textures--}function E(N){const P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(P.__webglFramebuffer[J]))for(let ot=0;ot<P.__webglFramebuffer[J].length;ot++)i.deleteFramebuffer(P.__webglFramebuffer[J][ot]);else i.deleteFramebuffer(P.__webglFramebuffer[J]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[J])}else{if(Array.isArray(P.__webglFramebuffer))for(let J=0;J<P.__webglFramebuffer.length;J++)i.deleteFramebuffer(P.__webglFramebuffer[J]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let J=0;J<P.__webglColorRenderbuffer.length;J++)P.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[J]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const q=N.textures;for(let J=0,ot=q.length;J<ot;J++){const tt=n.get(q[J]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(q[J])}n.remove(N)}let T=0;function M(){T=0}function R(){const N=T;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),T+=1,N}function L(N){const P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function I(N,P){const q=n.get(N);if(N.isVideoTexture&&kt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){const J=N.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(q,N,P);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+P)}function O(N,P){const q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){j(q,N,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+P)}function V(N,P){const q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){j(q,N,P);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+P)}function B(N,P){const q=n.get(N);if(N.version>0&&q.__version!==N.version){et(q,N,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+P)}const Y={[Gr]:i.REPEAT,[Ws]:i.CLAMP_TO_EDGE,[Cl]:i.MIRRORED_REPEAT},k={[Hn]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[Cc]:i.LINEAR_MIPMAP_NEAREST,[gs]:i.LINEAR_MIPMAP_LINEAR},W={[Pd]:i.NEVER,[Fd]:i.ALWAYS,[Ld]:i.LESS,[Ff]:i.LEQUAL,[Dd]:i.EQUAL,[Nd]:i.GEQUAL,[Id]:i.GREATER,[Ud]:i.NOTEQUAL};function rt(N,P){if(P.type===wi&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===oi||P.magFilter===Cc||P.magFilter===la||P.magFilter===gs||P.minFilter===oi||P.minFilter===Cc||P.minFilter===la||P.minFilter===gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Y[P.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Y[P.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Y[P.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,k[P.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,k[P.minFilter]),P.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,W[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Hn||P.minFilter!==la&&P.minFilter!==gs||P.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Ot(N,P){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",S));const J=P.source;let ot=f.get(J);ot===void 0&&(ot={},f.set(J,ot));const tt=L(P);if(tt!==N.__cacheKey){ot[tt]===void 0&&(ot[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ot[tt].usedTimes++;const Ct=ot[N.__cacheKey];Ct!==void 0&&(ot[N.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(P)),N.__cacheKey=tt,N.__webglTexture=ot[tt].texture}return q}function Pt(N,P,q){return Math.floor(Math.floor(N/q)/P)}function dt(N,P,q,J){const tt=N.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,q,J,P.data);else{tt.sort((ct,St)=>ct.start-St.start);let Ct=0;for(let ct=1;ct<tt.length;ct++){const St=tt[Ct],Ht=tt[ct],Ut=St.start+St.count,vt=Pt(Ht.start,P.width,4),qt=Pt(St.start,P.width,4);Ht.start<=Ut+1&&vt===qt&&Pt(Ht.start+Ht.count-1,P.width,4)===vt?St.count=Math.max(St.count,Ht.start+Ht.count-St.start):(++Ct,tt[Ct]=Ht)}tt.length=Ct+1;const pt=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),zt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let ct=0,St=tt.length;ct<St;ct++){const Ht=tt[ct],Ut=Math.floor(Ht.start/4),vt=Math.ceil(Ht.count/4),qt=Ut%P.width,H=Math.floor(Ut/P.width),ht=vt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),e.texSubImage2D(i.TEXTURE_2D,0,qt,H,ht,gt,q,J,P.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,zt)}}function j(N,P,q){let J=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(J=i.TEXTURE_3D);const ot=Ot(N,P),tt=P.source;e.bindTexture(J,N.__webglTexture,i.TEXTURE0+q);const Ct=n.get(tt);if(tt.version!==Ct.__version||ot===!0){e.activeTexture(i.TEXTURE0+q);const pt=fe.getPrimaries(fe.workingColorSpace),It=P.colorSpace===ds?null:fe.getPrimaries(P.colorSpace),zt=P.colorSpace===ds||pt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let ct=v(P.image,!1,s.maxTextureSize);ct=we(P,ct);const St=r.convert(P.format,P.colorSpace),Ht=r.convert(P.type);let Ut=_(P.internalFormat,St,Ht,P.colorSpace,P.isVideoTexture);rt(J,P);let vt;const qt=P.mipmaps,H=P.isVideoTexture!==!0,ht=Ct.__version===void 0||ot===!0,gt=tt.dataReady,Tt=b(P,ct);if(P.isDepthTexture)Ut=y(P.format===zo,P.type),ht&&(H?e.texStorage2D(i.TEXTURE_2D,1,Ut,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Ut,ct.width,ct.height,0,St,Ht,null));else if(P.isDataTexture)if(qt.length>0){H&&ht&&e.texStorage2D(i.TEXTURE_2D,Tt,Ut,qt[0].width,qt[0].height);for(let lt=0,nt=qt.length;lt<nt;lt++)vt=qt[lt],H?gt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,vt.width,vt.height,St,Ht,vt.data):e.texImage2D(i.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,St,Ht,vt.data);P.generateMipmaps=!1}else H?(ht&&e.texStorage2D(i.TEXTURE_2D,Tt,Ut,ct.width,ct.height),gt&&dt(P,ct,St,Ht)):e.texImage2D(i.TEXTURE_2D,0,Ut,ct.width,ct.height,0,St,Ht,ct.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){H&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ut,qt[0].width,qt[0].height,ct.depth);for(let lt=0,nt=qt.length;lt<nt;lt++)if(vt=qt[lt],P.format!==ai)if(St!==null)if(H){if(gt)if(P.layerUpdates.size>0){const Dt=Nh(vt.width,vt.height,P.format,P.type);for(const $t of P.layerUpdates){const pe=vt.data.subarray($t*Dt/vt.data.BYTES_PER_ELEMENT,($t+1)*Dt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,$t,vt.width,vt.height,1,St,pe)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,vt.width,vt.height,ct.depth,St,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Ut,vt.width,vt.height,ct.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,vt.width,vt.height,ct.depth,St,Ht,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Ut,vt.width,vt.height,ct.depth,0,St,Ht,vt.data)}else{H&&ht&&e.texStorage2D(i.TEXTURE_2D,Tt,Ut,qt[0].width,qt[0].height);for(let lt=0,nt=qt.length;lt<nt;lt++)vt=qt[lt],P.format!==ai?St!==null?H?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,vt.width,vt.height,St,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?gt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,vt.width,vt.height,St,Ht,vt.data):e.texImage2D(i.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,St,Ht,vt.data)}else if(P.isDataArrayTexture)if(H){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Ut,ct.width,ct.height,ct.depth),gt)if(P.layerUpdates.size>0){const lt=Nh(ct.width,ct.height,P.format,P.type);for(const nt of P.layerUpdates){const Dt=ct.data.subarray(nt*lt/ct.data.BYTES_PER_ELEMENT,(nt+1)*lt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ct.width,ct.height,1,St,Ht,Dt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,St,Ht,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,ct.width,ct.height,ct.depth,0,St,Ht,ct.data);else if(P.isData3DTexture)H?(ht&&e.texStorage3D(i.TEXTURE_3D,Tt,Ut,ct.width,ct.height,ct.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,St,Ht,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,ct.width,ct.height,ct.depth,0,St,Ht,ct.data);else if(P.isFramebufferTexture){if(ht)if(H)e.texStorage2D(i.TEXTURE_2D,Tt,Ut,ct.width,ct.height);else{let lt=ct.width,nt=ct.height;for(let Dt=0;Dt<Tt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Ut,lt,nt,0,St,Ht,null),lt>>=1,nt>>=1}}else if(qt.length>0){if(H&&ht){const lt=ye(qt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Ut,lt.width,lt.height)}for(let lt=0,nt=qt.length;lt<nt;lt++)vt=qt[lt],H?gt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,St,Ht,vt):e.texImage2D(i.TEXTURE_2D,lt,Ut,St,Ht,vt);P.generateMipmaps=!1}else if(H){if(ht){const lt=ye(ct);e.texStorage2D(i.TEXTURE_2D,Tt,Ut,lt.width,lt.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ht,ct)}else e.texImage2D(i.TEXTURE_2D,0,Ut,St,Ht,ct);g(P)&&m(J),Ct.__version=tt.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function et(N,P,q){if(P.image.length!==6)return;const J=Ot(N,P),ot=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+q);const tt=n.get(ot);if(ot.version!==tt.__version||J===!0){e.activeTexture(i.TEXTURE0+q);const Ct=fe.getPrimaries(fe.workingColorSpace),pt=P.colorSpace===ds?null:fe.getPrimaries(P.colorSpace),It=P.colorSpace===ds||Ct===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const zt=P.isCompressedTexture||P.image[0].isCompressedTexture,ct=P.image[0]&&P.image[0].isDataTexture,St=[];for(let nt=0;nt<6;nt++)!zt&&!ct?St[nt]=v(P.image[nt],!0,s.maxCubemapSize):St[nt]=ct?P.image[nt].image:P.image[nt],St[nt]=we(P,St[nt]);const Ht=St[0],Ut=r.convert(P.format,P.colorSpace),vt=r.convert(P.type),qt=_(P.internalFormat,Ut,vt,P.colorSpace),H=P.isVideoTexture!==!0,ht=tt.__version===void 0||J===!0,gt=ot.dataReady;let Tt=b(P,Ht);rt(i.TEXTURE_CUBE_MAP,P);let lt;if(zt){H&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,qt,Ht.width,Ht.height);for(let nt=0;nt<6;nt++){lt=St[nt].mipmaps;for(let Dt=0;Dt<lt.length;Dt++){const $t=lt[Dt];P.format!==ai?Ut!==null?H?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,$t.width,$t.height,Ut,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,qt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,$t.width,$t.height,Ut,vt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,qt,$t.width,$t.height,0,Ut,vt,$t.data)}}}else{if(lt=P.mipmaps,H&&ht){lt.length>0&&Tt++;const nt=ye(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,qt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ct){H?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,St[nt].width,St[nt].height,Ut,vt,St[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,qt,St[nt].width,St[nt].height,0,Ut,vt,St[nt].data);for(let Dt=0;Dt<lt.length;Dt++){const pe=lt[Dt].image[nt].image;H?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,pe.width,pe.height,Ut,vt,pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,qt,pe.width,pe.height,0,Ut,vt,pe.data)}}else{H?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ut,vt,St[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,qt,Ut,vt,St[nt]);for(let Dt=0;Dt<lt.length;Dt++){const $t=lt[Dt];H?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,Ut,vt,$t.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,qt,Ut,vt,$t.image[nt])}}}g(P)&&m(i.TEXTURE_CUBE_MAP),tt.__version=ot.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function yt(N,P,q,J,ot,tt){const Ct=r.convert(q.format,q.colorSpace),pt=r.convert(q.type),It=_(q.internalFormat,Ct,pt,q.colorSpace),zt=n.get(P),ct=n.get(q);if(ct.__renderTarget=P,!zt.__hasExternalTextures){const St=Math.max(1,P.width>>tt),Ht=Math.max(1,P.height>>tt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,tt,It,St,Ht,P.depth,0,Ct,pt,null):e.texImage2D(ot,tt,It,St,Ht,0,Ct,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Mt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ot,ct.__webglTexture,0,ae(P)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ot,ct.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(N,P,q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),P.depthBuffer){const J=P.depthTexture,ot=J&&J.isDepthTexture?J.type:null,tt=y(P.stencilBuffer,ot),Ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=ae(P);Mt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,tt,P.width,P.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,tt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,tt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,N)}else{const J=P.textures;for(let ot=0;ot<J.length;ot++){const tt=J[ot],Ct=r.convert(tt.format,tt.colorSpace),pt=r.convert(tt.type),It=_(tt.internalFormat,Ct,pt,tt.colorSpace),zt=ae(P);q&&Mt(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,It,P.width,P.height):Mt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,It,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,It,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(P.depthTexture);J.__renderTarget=P,(!J.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),I(P.depthTexture,0);const ot=J.__webglTexture,tt=ae(P);if(P.depthTexture.format===Fo)Mt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(P.depthTexture.format===zo)Mt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function jt(N){const P=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){const J=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),J){const ot=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,J.removeEventListener("dispose",ot)};J.addEventListener("dispose",ot),P.__depthDisposeCallback=ot}P.__boundDepthTexture=J}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const J=N.texture.mipmaps;J&&J.length>0?Lt(P.__webglFramebuffer[0],N):Lt(P.__webglFramebuffer,N)}else if(q){P.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[J]),P.__webglDepthbuffer[J]===void 0)P.__webglDepthbuffer[J]=i.createRenderbuffer(),Ft(P.__webglDepthbuffer[J],N,!1);else{const ot=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=P.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,tt)}}else{const J=N.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Ft(P.__webglDepthbuffer,N,!1);else{const ot=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(N,P,q){const J=n.get(N);P!==void 0&&yt(J.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&jt(N)}function z(N){const P=N.texture,q=n.get(N),J=n.get(P);N.addEventListener("dispose",A);const ot=N.textures,tt=N.isWebGLCubeRenderTarget===!0,Ct=ot.length>1;if(Ct||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=P.version,o.memory.textures++),tt){q.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer[pt]=[];for(let It=0;It<P.mipmaps.length;It++)q.__webglFramebuffer[pt][It]=i.createFramebuffer()}else q.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){q.__webglFramebuffer=[];for(let pt=0;pt<P.mipmaps.length;pt++)q.__webglFramebuffer[pt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let pt=0,It=ot.length;pt<It;pt++){const zt=n.get(ot[pt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Mt(N)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let pt=0;pt<ot.length;pt++){const It=ot[pt];q.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[pt]);const zt=r.convert(It.format,It.colorSpace),ct=r.convert(It.type),St=_(It.internalFormat,zt,ct,It.colorSpace,N.isXRRenderTarget===!0),Ht=ae(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,St,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,q.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),rt(i.TEXTURE_CUBE_MAP,P);for(let pt=0;pt<6;pt++)if(P.mipmaps&&P.mipmaps.length>0)for(let It=0;It<P.mipmaps.length;It++)yt(q.__webglFramebuffer[pt][It],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It);else yt(q.__webglFramebuffer[pt],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);g(P)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let pt=0,It=ot.length;pt<It;pt++){const zt=ot[pt],ct=n.get(zt);let St=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(St=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ct.__webglTexture),rt(St,zt),yt(q.__webglFramebuffer,N,zt,i.COLOR_ATTACHMENT0+pt,St,0),g(zt)&&m(St)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,J.__webglTexture),rt(pt,P),P.mipmaps&&P.mipmaps.length>0)for(let It=0;It<P.mipmaps.length;It++)yt(q.__webglFramebuffer[It],N,P,i.COLOR_ATTACHMENT0,pt,It);else yt(q.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0,pt,0);g(P)&&m(pt),e.unbindTexture()}N.depthBuffer&&jt(N)}function ie(N){const P=N.textures;for(let q=0,J=P.length;q<J;q++){const ot=P[q];if(g(ot)){const tt=x(N),Ct=n.get(ot).__webglTexture;e.bindTexture(tt,Ct),m(tt),e.unbindTexture()}}}const Vt=[],Bt=[];function at(N){if(N.samples>0){if(Mt(N)===!1){const P=N.textures,q=N.width,J=N.height;let ot=i.COLOR_BUFFER_BIT;const tt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(N),pt=P.length>1;if(pt)for(let zt=0;zt<P.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const It=N.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let zt=0;zt<P.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[zt]);const ct=n.get(P[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,q,J,0,0,q,J,ot,i.NEAREST),c===!0&&(Vt.length=0,Bt.length=0,Vt.push(i.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Vt.push(tt),Bt.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Bt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let zt=0;zt<P.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[zt]);const ct=n.get(P[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const P=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ae(N){return Math.min(s.maxSamples,N.samples)}function Mt(N){const P=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function kt(N){const P=o.render.frame;u.get(N)!==P&&(u.set(N,P),N.update())}function we(N,P){const q=N.colorSpace,J=N.format,ot=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==Wr&&q!==ds&&(fe.getTransfer(q)===_e?(J!==ai||ot!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),P}function ye(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=M,this.setTexture2D=I,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=oe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Mt}function Iv(i,t){function e(n,s=ds){let r;const o=fe.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===yu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cf)return i.BYTE;if(n===Rf)return i.SHORT;if(n===Uo)return i.UNSIGNED_SHORT;if(n===_u)return i.INT;if(n===Ks)return i.UNSIGNED_INT;if(n===wi)return i.FLOAT;if(n===tr)return i.HALF_FLOAT;if(n===Df)return i.ALPHA;if(n===If)return i.RGB;if(n===ai)return i.RGBA;if(n===Fo)return i.DEPTH_COMPONENT;if(n===zo)return i.DEPTH_STENCIL;if(n===Su)return i.RED;if(n===bu)return i.RED_INTEGER;if(n===Uf)return i.RG;if(n===wu)return i.RG_INTEGER;if(n===Eu)return i.RGBA_INTEGER;if(n===tc||n===ec||n===nc||n===ic)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ec)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ul||n===Nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ul)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fl||n===zl||n===Ol||n===Bl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===$l||n===Yl||n===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zl||n===Kl||n===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zl)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===tu||n===eu||n===nu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===No?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`;class Fv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Zf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:Uv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zv extends jr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new Fv,m={},x=e.getContextAttributes();let _=null,y=null;const b=[],S=[],A=new _t;let C=null;const w=new xn;w.viewport=new me;const E=new xn;E.viewport=new me;const T=[w,E],M=new em;let R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let et=b[j];return et===void 0&&(et=new jc,b[j]=et),et.getTargetRaySpace()},this.getControllerGrip=function(j){let et=b[j];return et===void 0&&(et=new jc,b[j]=et),et.getGripSpace()},this.getHand=function(j){let et=b[j];return et===void 0&&(et=new jc,b[j]=et),et.getHandSpace()};function I(j){const et=S.indexOf(j.inputSource);if(et===-1)return;const yt=b[et];yt!==void 0&&(yt.update(j.inputSource,j.frame,l||o),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let j=0;j<b.length;j++){const et=S[j];et!==null&&(S[j]=null,b[j].disconnect(et))}R=null,L=null,g.reset();for(const j in m)delete m[j];t.setRenderTarget(_),d=null,f=null,h=null,s=null,y=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ft=null,Lt=null;x.depth&&(Lt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=x.stencil?zo:Fo,Ft=x.stencil?No:Ks);const jt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new hi(f.textureWidth,f.textureHeight,{format:ai,type:ui,depthTexture:new jf(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const yt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new hi(d.framebufferWidth,d.framebufferHeight,{format:ai,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(j){for(let et=0;et<j.removed.length;et++){const yt=j.removed[et],Ft=S.indexOf(yt);Ft>=0&&(S[Ft]=null,b[Ft].disconnect(yt))}for(let et=0;et<j.added.length;et++){const yt=j.added[et];let Ft=S.indexOf(yt);if(Ft===-1){for(let jt=0;jt<b.length;jt++)if(jt>=S.length){S.push(yt),Ft=jt;break}else if(S[jt]===null){S[jt]=yt,Ft=jt;break}if(Ft===-1)break}const Lt=b[Ft];Lt&&Lt.connect(yt)}}const B=new U,Y=new U;function k(j,et,yt){B.setFromMatrixPosition(et.matrixWorld),Y.setFromMatrixPosition(yt.matrixWorld);const Ft=B.distanceTo(Y),Lt=et.projectionMatrix.elements,jt=yt.projectionMatrix.elements,oe=Lt[14]/(Lt[10]-1),z=Lt[14]/(Lt[10]+1),ie=(Lt[9]+1)/Lt[5],Vt=(Lt[9]-1)/Lt[5],Bt=(Lt[8]-1)/Lt[0],at=(jt[8]+1)/jt[0],ae=oe*Bt,Mt=oe*at,kt=Ft/(-Bt+at),we=kt*-Bt;if(et.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(we),j.translateZ(kt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const ye=oe+kt,N=z+kt,P=ae-we,q=Mt+(Ft-we),J=ie*z/N*ye,ot=Vt*z/N*ye;j.projectionMatrix.makePerspective(P,q,J,ot,ye,N),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function W(j,et){et===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(et.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let et=j.near,yt=j.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),M.near=E.near=w.near=et,M.far=E.far=w.far=yt,(R!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,L=M.far),M.layers.mask=j.layers.mask|6,w.layers.mask=M.layers.mask&3,E.layers.mask=M.layers.mask&5;const Ft=j.parent,Lt=M.cameras;W(M,Ft);for(let jt=0;jt<Lt.length;jt++)W(Lt[jt],Ft);Lt.length===2?k(M,w,E):M.projectionMatrix.copy(w.projectionMatrix),rt(j,M,Ft)};function rt(j,et,yt){yt===null?j.matrix.copy(et.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(et.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(et.projectionMatrix),j.projectionMatrixInverse.copy(et.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Bo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(j){return m[j]};let Ot=null;function Pt(j,et){if(u=et.getViewerPose(l||o),p=et,u!==null){const yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ft=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,Ft=!0);for(let z=0;z<yt.length;z++){const ie=yt[z];let Vt=null;if(d!==null)Vt=d.getViewport(ie);else{const at=h.getViewSubImage(f,ie);Vt=at.viewport,z===0&&(t.setRenderTargetTextures(y,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(y))}let Bt=T[z];Bt===void 0&&(Bt=new xn,Bt.layers.enable(z),Bt.viewport=new me,T[z]=Bt),Bt.matrix.fromArray(ie.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(ie.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),z===0&&(M.matrix.copy(Bt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Ft===!0&&M.cameras.push(Bt)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const z=h.getDepthInformation(yt[0]);z&&z.isValid&&z.texture&&g.init(z,s.renderState)}if(Lt&&Lt.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let z=0;z<yt.length;z++){const ie=yt[z].camera;if(ie){let Vt=m[ie];Vt||(Vt=new Zf,m[ie]=Vt);const Bt=h.getCameraImage(ie);Vt.sourceTexture=Bt}}}}for(let yt=0;yt<b.length;yt++){const Ft=S[yt],Lt=b[yt];Ft!==null&&Lt!==void 0&&Lt.update(Ft,et,l||o)}Ot&&Ot(j,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}const dt=new n0;dt.setAnimationLoop(Pt),this.setAnimationLoop=function(j){Ot=j},this.dispose=function(){}}}const Is=new di,Ov=new ce;function Bv(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Gf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,x,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=t.get(m),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,Is.copy(y),Is.x*=-1,Is.y*=-1,Is.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),g.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(Is)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){const y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=s[x.id];y===void 0&&(p(x),y=u(x),s[x.id]=y,x.addEventListener("dispose",g));const b=_.program;n.updateUBOMapping(x,b);const S=t.render.frame;r[x.id]!==S&&(f(x),r[x.id]=S)}function u(x){const _=h();x.__bindingPointIndex=_;const y=i.createBuffer(),b=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const _=s[x.id],y=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,A=y.length;S<A;S++){const C=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,E=C.length;w<E;w++){const T=C[w];if(d(T,S,w,b)===!0){const M=T.__offset,R=Array.isArray(T.value)?T.value:[T.value];let L=0;for(let I=0;I<R.length;I++){const O=R[I],V=v(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,M+L,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,M,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,y,b){const S=x.value,A=_+"_"+y;if(b[A]===void 0)return typeof S=="number"||typeof S=="boolean"?b[A]=S:b[A]=S.clone(),!0;{const C=b[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function p(x){const _=x.uniforms;let y=0;const b=16;for(let A=0,C=_.length;A<C;A++){const w=Array.isArray(_[A])?_[A]:[_[A]];for(let E=0,T=w.length;E<T;E++){const M=w[E],R=Array.isArray(M.value)?M.value:[M.value];for(let L=0,I=R.length;L<I;L++){const O=R[L],V=v(O),B=y%b,Y=B%V.boundary,k=B+Y;y+=Y,k!==0&&b-k<V.storage&&(y+=b-k),M.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),M.__offset=y,y+=V.storage}}}const S=y%b;return S>0&&(y+=b-S),x.__size=y,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){const _=x.target;_.removeEventListener("dispose",g);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Hv{constructor(t={}){const{canvas:e=Qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let b=!1;this._outputColorSpace=An;let S=0,A=0,C=null,w=-1,E=null;const T=new me,M=new me;let R=null;const L=new ut(0);let I=0,O=e.width,V=e.height,B=1,Y=null,k=null;const W=new me(0,0,O,V),rt=new me(0,0,O,V);let Ot=!1;const Pt=new Iu;let dt=!1,j=!1;const et=new ce,yt=new U,Ft=new me,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function oe(){return C===null?B:1}let z=n;function ie(D,G){return e.getContext(D,G)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vu}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),z===null){const G="webgl2";if(z=ie(G,D),z===null)throw ie(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Vt,Bt,at,ae,Mt,kt,we,ye,N,P,q,J,ot,tt,Ct,pt,It,zt,ct,St,Ht,Ut,vt,qt;function H(){Vt=new Kg(z),Vt.init(),Ut=new Iv(z,Vt),Bt=new Wg(z,Vt,t,Ut),at=new Lv(z,Vt),Bt.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),ae=new t2(z),Mt=new xv,kt=new Dv(z,Vt,at,Mt,Bt,Ut,ae),we=new qg(y),ye=new Zg(y),N=new om(z),vt=new Vg(z,N),P=new Jg(z,N,ae,vt),q=new n2(z,P,N,ae),ct=new e2(z,Bt,kt),pt=new Xg(Mt),J=new vv(y,we,ye,Vt,Bt,vt,pt),ot=new Bv(y,Mt),tt=new yv,Ct=new Tv(Vt),zt=new Hg(y,we,ye,at,q,d,c),It=new Rv(y,q,Bt),qt=new kv(z,ae,Bt,at),St=new Gg(z,Vt,ae),Ht=new Qg(z,Vt,ae),ae.programs=J.programs,y.capabilities=Bt,y.extensions=Vt,y.properties=Mt,y.renderLists=tt,y.shadowMap=It,y.state=at,y.info=ae}H();const ht=new zv(y,z);this.xr=ht,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const D=Vt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Vt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(D){D!==void 0&&(B=D,this.setSize(O,V,!1))},this.getSize=function(D){return D.set(O,V)},this.setSize=function(D,G,Z=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=D,V=G,e.width=Math.floor(D*B),e.height=Math.floor(G*B),Z===!0&&(e.style.width=D+"px",e.style.height=G+"px"),this.setViewport(0,0,D,G)},this.getDrawingBufferSize=function(D){return D.set(O*B,V*B).floor()},this.setDrawingBufferSize=function(D,G,Z){O=D,V=G,B=Z,e.width=Math.floor(D*Z),e.height=Math.floor(G*Z),this.setViewport(0,0,D,G)},this.getCurrentViewport=function(D){return D.copy(T)},this.getViewport=function(D){return D.copy(W)},this.setViewport=function(D,G,Z,K){D.isVector4?W.set(D.x,D.y,D.z,D.w):W.set(D,G,Z,K),at.viewport(T.copy(W).multiplyScalar(B).round())},this.getScissor=function(D){return D.copy(rt)},this.setScissor=function(D,G,Z,K){D.isVector4?rt.set(D.x,D.y,D.z,D.w):rt.set(D,G,Z,K),at.scissor(M.copy(rt).multiplyScalar(B).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(D){at.setScissorTest(Ot=D)},this.setOpaqueSort=function(D){Y=D},this.setTransparentSort=function(D){k=D},this.getClearColor=function(D){return D.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(D=!0,G=!0,Z=!0){let K=0;if(D){let X=!1;if(C!==null){const ft=C.texture.format;X=ft===Eu||ft===wu||ft===bu}if(X){const ft=C.texture.type,Et=ft===ui||ft===Ks||ft===Uo||ft===No||ft===yu||ft===Mu,Nt=zt.getClearColor(),At=zt.getClearAlpha(),Xt=Nt.r,Yt=Nt.g,Gt=Nt.b;Et?(p[0]=Xt,p[1]=Yt,p[2]=Gt,p[3]=At,z.clearBufferuiv(z.COLOR,0,p)):(v[0]=Xt,v[1]=Yt,v[2]=Gt,v[3]=At,z.clearBufferiv(z.COLOR,0,v))}else K|=z.COLOR_BUFFER_BIT}G&&(K|=z.DEPTH_BUFFER_BIT),Z&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),zt.dispose(),tt.dispose(),Ct.dispose(),Mt.dispose(),we.dispose(),ye.dispose(),q.dispose(),vt.dispose(),qt.dispose(),J.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Ln),ht.removeEventListener("sessionend",ia),Li.stop()};function gt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const D=ae.autoReset,G=It.enabled,Z=It.autoUpdate,K=It.needsUpdate,X=It.type;H(),ae.autoReset=D,It.enabled=G,It.autoUpdate=Z,It.needsUpdate=K,It.type=X}function lt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function nt(D){const G=D.target;G.removeEventListener("dispose",nt),Dt(G)}function Dt(D){$t(D),Mt.remove(D)}function $t(D){const G=Mt.get(D).programs;G!==void 0&&(G.forEach(function(Z){J.releaseProgram(Z)}),D.isShaderMaterial&&J.releaseShaderCache(D))}this.renderBufferDirect=function(D,G,Z,K,X,ft){G===null&&(G=Lt);const Et=X.isMesh&&X.matrixWorld.determinant()<0,Nt=no(D,G,Z,K,X);at.setMaterial(K,Et);let At=Z.index,Xt=1;if(K.wireframe===!0){if(At=P.getWireframeAttribute(Z),At===void 0)return;Xt=2}const Yt=Z.drawRange,Gt=Z.attributes.position;let se=Yt.start*Xt,xe=(Yt.start+Yt.count)*Xt;ft!==null&&(se=Math.max(se,ft.start*Xt),xe=Math.min(xe,(ft.start+ft.count)*Xt)),At!==null?(se=Math.max(se,0),xe=Math.min(xe,At.count)):Gt!=null&&(se=Math.max(se,0),xe=Math.min(xe,Gt.count));const Ne=xe-se;if(Ne<0||Ne===1/0)return;vt.setup(X,K,Nt,Z,At);let be,Me=St;if(At!==null&&(be=N.get(At),Me=Ht,Me.setIndex(be)),X.isMesh)K.wireframe===!0?(at.setLineWidth(K.wireframeLinewidth*oe()),Me.setMode(z.LINES)):Me.setMode(z.TRIANGLES);else if(X.isLine){let Wt=K.linewidth;Wt===void 0&&(Wt=1),at.setLineWidth(Wt*oe()),X.isLineSegments?Me.setMode(z.LINES):X.isLineLoop?Me.setMode(z.LINE_LOOP):Me.setMode(z.LINE_STRIP)}else X.isPoints?Me.setMode(z.POINTS):X.isSprite&&Me.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Ho("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Me.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Wt=X._multiDrawStarts,Ce=X._multiDrawCounts,he=X._multiDrawCount,Dn=At?N.get(At).bytesPerElement:1,nr=Mt.get(K).currentProgram.getUniforms();for(let In=0;In<he;In++)nr.setValue(z,"_gl_DrawID",In),Me.render(Wt[In]/Dn,Ce[In])}else if(X.isInstancedMesh)Me.renderInstances(se,Ne,X.count);else if(Z.isInstancedBufferGeometry){const Wt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ce=Math.min(Z.instanceCount,Wt);Me.renderInstances(se,Ne,Ce)}else Me.render(se,Ne)};function pe(D,G,Z){D.transparent===!0&&D.side===Se&&D.forceSinglePass===!1?(D.side=Sn,D.needsUpdate=!0,Zt(D,G,Z),D.side=bs,D.needsUpdate=!0,Zt(D,G,Z),D.side=Se):Zt(D,G,Z)}this.compile=function(D,G,Z=null){Z===null&&(Z=D),m=Ct.get(Z),m.init(G),_.push(m),Z.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),D!==Z&&D.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();const K=new Set;return D.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ft=X.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){const Nt=ft[Et];pe(Nt,Z,X),K.add(Nt)}else pe(ft,Z,X),K.add(ft)}),m=_.pop(),K},this.compileAsync=function(D,G,Z=null){const K=this.compile(D,G,Z);return new Promise(X=>{function ft(){if(K.forEach(function(Et){Mt.get(Et).currentProgram.isReady()&&K.delete(Et)}),K.size===0){X(D);return}setTimeout(ft,10)}Vt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ue=null;function Qe(D){ue&&ue(D)}function Ln(){Li.stop()}function ia(){Li.start()}const Li=new n0;Li.setAnimationLoop(Qe),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(D){ue=D,ht.setAnimationLoop(D),D===null?Li.stop():Li.start()},ht.addEventListener("sessionstart",Ln),ht.addEventListener("sessionend",ia),this.render=function(D,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(G),G=ht.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,G,C),m=Ct.get(D,_.length),m.init(G),_.push(m),et.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Pt.setFromProjectionMatrix(et,Ei,G.reversedDepth),j=this.localClippingEnabled,dt=pt.init(this.clippingPlanes,j),g=tt.get(D,x.length),g.init(),x.push(g),ht.enabled===!0&&ht.isPresenting===!0){const ft=y.xr.getDepthSensingMesh();ft!==null&&eo(ft,G,-1/0,y.sortObjects)}eo(D,G,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Y,k),jt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,jt&&zt.addToRenderList(g,D),this.info.render.frame++,dt===!0&&pt.beginShadows();const Z=m.state.shadowsArray;It.render(Z,D,G),dt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=g.opaque,X=g.transmissive;if(m.setupLights(),G.isArrayCamera){const ft=G.cameras;if(X.length>0)for(let Et=0,Nt=ft.length;Et<Nt;Et++){const At=ft[Et];$(K,X,D,At)}jt&&zt.render(D);for(let Et=0,Nt=ft.length;Et<Nt;Et++){const At=ft[Et];sa(g,D,At,At.viewport)}}else X.length>0&&$(K,X,D,G),jt&&zt.render(D),sa(g,D,G);C!==null&&A===0&&(kt.updateMultisampleRenderTarget(C),kt.updateRenderTargetMipmap(C)),D.isScene===!0&&D.onAfterRender(y,D,G),vt.resetDefaultState(),w=-1,E=null,_.pop(),_.length>0?(m=_[_.length-1],dt===!0&&pt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function eo(D,G,Z,K){if(D.visible===!1)return;if(D.layers.test(G.layers)){if(D.isGroup)Z=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(G);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Pt.intersectsSprite(D)){K&&Ft.setFromMatrixPosition(D.matrixWorld).applyMatrix4(et);const Et=q.update(D),Nt=D.material;Nt.visible&&g.push(D,Et,Nt,Z,Ft.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Pt.intersectsObject(D))){const Et=q.update(D),Nt=D.material;if(K&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ft.copy(D.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ft.copy(Et.boundingSphere.center)),Ft.applyMatrix4(D.matrixWorld).applyMatrix4(et)),Array.isArray(Nt)){const At=Et.groups;for(let Xt=0,Yt=At.length;Xt<Yt;Xt++){const Gt=At[Xt],se=Nt[Gt.materialIndex];se&&se.visible&&g.push(D,Et,se,Z,Ft.z,Gt)}}else Nt.visible&&g.push(D,Et,Nt,Z,Ft.z,null)}}const ft=D.children;for(let Et=0,Nt=ft.length;Et<Nt;Et++)eo(ft[Et],G,Z,K)}function sa(D,G,Z,K){const X=D.opaque,ft=D.transmissive,Et=D.transparent;m.setupLightsView(Z),dt===!0&&pt.setGlobalState(y.clippingPlanes,Z),K&&at.viewport(T.copy(K)),X.length>0&&it(X,G,Z),ft.length>0&&it(ft,G,Z),Et.length>0&&it(Et,G,Z),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function $(D,G,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new hi(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?tr:ui,minFilter:gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const ft=m.state.transmissionRenderTarget[K.id],Et=K.viewport||T;ft.setSize(Et.z*y.transmissionResolutionScale,Et.w*y.transmissionResolutionScale);const Nt=y.getRenderTarget(),At=y.getActiveCubeFace(),Xt=y.getActiveMipmapLevel();y.setRenderTarget(ft),y.getClearColor(L),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),jt&&zt.render(Z);const Yt=y.toneMapping;y.toneMapping=Ss;const Gt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),dt===!0&&pt.setGlobalState(y.clippingPlanes,K),it(D,Z,K),kt.updateMultisampleRenderTarget(ft),kt.updateRenderTargetMipmap(ft),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let xe=0,Ne=G.length;xe<Ne;xe++){const be=G[xe],Me=be.object,Wt=be.geometry,Ce=be.material,he=be.group;if(Ce.side===Se&&Me.layers.test(K.layers)){const Dn=Ce.side;Ce.side=Sn,Ce.needsUpdate=!0,wt(Me,Z,K,Wt,Ce,he),Ce.side=Dn,Ce.needsUpdate=!0,se=!0}}se===!0&&(kt.updateMultisampleRenderTarget(ft),kt.updateRenderTargetMipmap(ft))}y.setRenderTarget(Nt,At,Xt),y.setClearColor(L,I),Gt!==void 0&&(K.viewport=Gt),y.toneMapping=Yt}function it(D,G,Z){const K=G.isScene===!0?G.overrideMaterial:null;for(let X=0,ft=D.length;X<ft;X++){const Et=D[X],Nt=Et.object,At=Et.geometry,Xt=Et.group;let Yt=Et.material;Yt.allowOverride===!0&&K!==null&&(Yt=K),Nt.layers.test(Z.layers)&&wt(Nt,G,Z,At,Yt,Xt)}}function wt(D,G,Z,K,X,ft){D.onBeforeRender(y,G,Z,K,X,ft),D.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),X.onBeforeRender(y,G,Z,K,D,ft),X.transparent===!0&&X.side===Se&&X.forceSinglePass===!1?(X.side=Sn,X.needsUpdate=!0,y.renderBufferDirect(Z,G,K,X,D,ft),X.side=bs,X.needsUpdate=!0,y.renderBufferDirect(Z,G,K,X,D,ft),X.side=Se):y.renderBufferDirect(Z,G,K,X,D,ft),D.onAfterRender(y,G,Z,K,X,ft)}function Zt(D,G,Z){G.isScene!==!0&&(G=Lt);const K=Mt.get(D),X=m.state.lights,ft=m.state.shadowsArray,Et=X.state.version,Nt=J.getParameters(D,X.state,ft,G,Z),At=J.getProgramCacheKey(Nt);let Xt=K.programs;K.environment=D.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(D.isMeshStandardMaterial?ye:we).get(D.envMap||K.environment),K.envMapRotation=K.environment!==null&&D.envMap===null?G.environmentRotation:D.envMapRotation,Xt===void 0&&(D.addEventListener("dispose",nt),Xt=new Map,K.programs=Xt);let Yt=Xt.get(At);if(Yt!==void 0){if(K.currentProgram===Yt&&K.lightsStateVersion===Et)return mi(D,Nt),Yt}else Nt.uniforms=J.getUniforms(D),D.onBeforeCompile(Nt,y),Yt=J.acquireProgram(Nt,At),Xt.set(At,Yt),K.uniforms=Nt.uniforms;const Gt=K.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Gt.clippingPlanes=pt.uniform),mi(D,Nt),K.needsLights=oa(D),K.lightsStateVersion=Et,K.needsLights&&(Gt.ambientLightColor.value=X.state.ambient,Gt.lightProbe.value=X.state.probe,Gt.directionalLights.value=X.state.directional,Gt.directionalLightShadows.value=X.state.directionalShadow,Gt.spotLights.value=X.state.spot,Gt.spotLightShadows.value=X.state.spotShadow,Gt.rectAreaLights.value=X.state.rectArea,Gt.ltc_1.value=X.state.rectAreaLTC1,Gt.ltc_2.value=X.state.rectAreaLTC2,Gt.pointLights.value=X.state.point,Gt.pointLightShadows.value=X.state.pointShadow,Gt.hemisphereLights.value=X.state.hemi,Gt.directionalShadowMap.value=X.state.directionalShadowMap,Gt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Gt.spotShadowMap.value=X.state.spotShadowMap,Gt.spotLightMatrix.value=X.state.spotLightMatrix,Gt.spotLightMap.value=X.state.spotLightMap,Gt.pointShadowMap.value=X.state.pointShadowMap,Gt.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=Yt,K.uniformsList=null,Yt}function ke(D){if(D.uniformsList===null){const G=D.currentProgram.getUniforms();D.uniformsList=sc.seqWithValue(G.seq,D.uniforms)}return D.uniformsList}function mi(D,G){const Z=Mt.get(D);Z.outputColorSpace=G.outputColorSpace,Z.batching=G.batching,Z.batchingColor=G.batchingColor,Z.instancing=G.instancing,Z.instancingColor=G.instancingColor,Z.instancingMorph=G.instancingMorph,Z.skinning=G.skinning,Z.morphTargets=G.morphTargets,Z.morphNormals=G.morphNormals,Z.morphColors=G.morphColors,Z.morphTargetsCount=G.morphTargetsCount,Z.numClippingPlanes=G.numClippingPlanes,Z.numIntersection=G.numClipIntersection,Z.vertexAlphas=G.vertexAlphas,Z.vertexTangents=G.vertexTangents,Z.toneMapping=G.toneMapping}function no(D,G,Z,K,X){G.isScene!==!0&&(G=Lt),kt.resetTextureUnits();const ft=G.fog,Et=K.isMeshStandardMaterial?G.environment:null,Nt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Wr,At=(K.isMeshStandardMaterial?ye:we).get(K.envMap||Et),Xt=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Yt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Gt=!!Z.morphAttributes.position,se=!!Z.morphAttributes.normal,xe=!!Z.morphAttributes.color;let Ne=Ss;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ne=y.toneMapping);const be=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Me=be!==void 0?be.length:0,Wt=Mt.get(K),Ce=m.state.lights;if(dt===!0&&(j===!0||D!==E)){const fn=D===E&&K.id===w;pt.setState(K,D,fn)}let he=!1;K.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ce.state.version||Wt.outputColorSpace!==Nt||X.isBatchedMesh&&Wt.batching===!1||!X.isBatchedMesh&&Wt.batching===!0||X.isBatchedMesh&&Wt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Wt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Wt.instancing===!1||!X.isInstancedMesh&&Wt.instancing===!0||X.isSkinnedMesh&&Wt.skinning===!1||!X.isSkinnedMesh&&Wt.skinning===!0||X.isInstancedMesh&&Wt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Wt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Wt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Wt.instancingMorph===!1&&X.morphTexture!==null||Wt.envMap!==At||K.fog===!0&&Wt.fog!==ft||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==pt.numPlanes||Wt.numIntersection!==pt.numIntersection)||Wt.vertexAlphas!==Xt||Wt.vertexTangents!==Yt||Wt.morphTargets!==Gt||Wt.morphNormals!==se||Wt.morphColors!==xe||Wt.toneMapping!==Ne||Wt.morphTargetsCount!==Me)&&(he=!0):(he=!0,Wt.__version=K.version);let Dn=Wt.currentProgram;he===!0&&(Dn=Zt(K,G,X));let nr=!1,In=!1,io=!1;const Re=Dn.getUniforms(),Vn=Wt.uniforms;if(at.useProgram(Dn.program)&&(nr=!0,In=!0,io=!0),K.id!==w&&(w=K.id,In=!0),nr||E!==D){at.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Re.setValue(z,"projectionMatrix",D.projectionMatrix),Re.setValue(z,"viewMatrix",D.matrixWorldInverse);const bn=Re.map.cameraPosition;bn!==void 0&&bn.setValue(z,yt.setFromMatrixPosition(D.matrixWorld)),Bt.logarithmicDepthBuffer&&Re.setValue(z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Re.setValue(z,"isOrthographic",D.isOrthographicCamera===!0),E!==D&&(E=D,In=!0,io=!0)}if(X.isSkinnedMesh){Re.setOptional(z,X,"bindMatrix"),Re.setOptional(z,X,"bindMatrixInverse");const fn=X.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Re.setValue(z,"boneTexture",fn.boneTexture,kt))}X.isBatchedMesh&&(Re.setOptional(z,X,"batchingTexture"),Re.setValue(z,"batchingTexture",X._matricesTexture,kt),Re.setOptional(z,X,"batchingIdTexture"),Re.setValue(z,"batchingIdTexture",X._indirectTexture,kt),Re.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&Re.setValue(z,"batchingColorTexture",X._colorsTexture,kt));const Gn=Z.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&ct.update(X,Z,Dn),(In||Wt.receiveShadow!==X.receiveShadow)&&(Wt.receiveShadow=X.receiveShadow,Re.setValue(z,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Vn.envMap.value=At,Vn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(Vn.envMapIntensity.value=G.environmentIntensity),In&&(Re.setValue(z,"toneMappingExposure",y.toneMappingExposure),Wt.needsLights&&ra(Vn,io),ft&&K.fog===!0&&ot.refreshFogUniforms(Vn,ft),ot.refreshMaterialUniforms(Vn,K,B,V,m.state.transmissionRenderTarget[D.id]),sc.upload(z,ke(Wt),Vn,kt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(sc.upload(z,ke(Wt),Vn,kt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Re.setValue(z,"center",X.center),Re.setValue(z,"modelViewMatrix",X.modelViewMatrix),Re.setValue(z,"normalMatrix",X.normalMatrix),Re.setValue(z,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const fn=K.uniformsGroups;for(let bn=0,Ac=fn.length;bn<Ac;bn++){const As=fn[bn];qt.update(As,Dn),qt.bind(As,Dn)}}return Dn}function ra(D,G){D.ambientLightColor.needsUpdate=G,D.lightProbe.needsUpdate=G,D.directionalLights.needsUpdate=G,D.directionalLightShadows.needsUpdate=G,D.pointLights.needsUpdate=G,D.pointLightShadows.needsUpdate=G,D.spotLights.needsUpdate=G,D.spotLightShadows.needsUpdate=G,D.rectAreaLights.needsUpdate=G,D.hemisphereLights.needsUpdate=G}function oa(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,G,Z){const K=Mt.get(D);K.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Mt.get(D.texture).__webglTexture=G,Mt.get(D.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Z,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,G){const Z=Mt.get(D);Z.__webglFramebuffer=G,Z.__useDefaultFramebuffer=G===void 0};const aa=z.createFramebuffer();this.setRenderTarget=function(D,G=0,Z=0){C=D,S=G,A=Z;let K=!0,X=null,ft=!1,Et=!1;if(D){const At=Mt.get(D);if(At.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(z.FRAMEBUFFER,null),K=!1;else if(At.__webglFramebuffer===void 0)kt.setupRenderTarget(D);else if(At.__hasExternalTextures)kt.rebindTextures(D,Mt.get(D.texture).__webglTexture,Mt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Gt=D.depthTexture;if(At.__boundDepthTexture!==Gt){if(Gt!==null&&Mt.has(Gt)&&(D.width!==Gt.image.width||D.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(D)}}const Xt=D.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Et=!0);const Yt=Mt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Yt[G])?X=Yt[G][Z]:X=Yt[G],ft=!0):D.samples>0&&kt.useMultisampledRTT(D)===!1?X=Mt.get(D).__webglMultisampledFramebuffer:Array.isArray(Yt)?X=Yt[Z]:X=Yt,T.copy(D.viewport),M.copy(D.scissor),R=D.scissorTest}else T.copy(W).multiplyScalar(B).floor(),M.copy(rt).multiplyScalar(B).floor(),R=Ot;if(Z!==0&&(X=aa),at.bindFramebuffer(z.FRAMEBUFFER,X)&&K&&at.drawBuffers(D,X),at.viewport(T),at.scissor(M),at.setScissorTest(R),ft){const At=Mt.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,At.__webglTexture,Z)}else if(Et){const At=G;for(let Xt=0;Xt<D.textures.length;Xt++){const Yt=Mt.get(D.textures[Xt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,Z,At)}}else if(D!==null&&Z!==0){const At=Mt.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(D,G,Z,K,X,ft,Et,Nt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At){at.bindFramebuffer(z.FRAMEBUFFER,At);try{const Xt=D.textures[Nt],Yt=Xt.format,Gt=Xt.type;if(!Bt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=D.width-K&&Z>=0&&Z<=D.height-X&&(D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Nt),z.readPixels(G,Z,K,X,Ut.convert(Yt),Ut.convert(Gt),ft))}finally{const Xt=C!==null?Mt.get(C).__webglFramebuffer:null;at.bindFramebuffer(z.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(D,G,Z,K,X,ft,Et,Nt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At)if(G>=0&&G<=D.width-K&&Z>=0&&Z<=D.height-X){at.bindFramebuffer(z.FRAMEBUFFER,At);const Xt=D.textures[Nt],Yt=Xt.format,Gt=Xt.type;if(!Bt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,se),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Nt),z.readPixels(G,Z,K,X,Ut.convert(Yt),Ut.convert(Gt),0);const xe=C!==null?Mt.get(C).__webglFramebuffer:null;at.bindFramebuffer(z.FRAMEBUFFER,xe);const Ne=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await tp(z,Ne,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,se),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.deleteBuffer(se),z.deleteSync(Ne),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,G=null,Z=0){const K=Math.pow(2,-Z),X=Math.floor(D.image.width*K),ft=Math.floor(D.image.height*K),Et=G!==null?G.x:0,Nt=G!==null?G.y:0;kt.setTexture2D(D,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Et,Nt,X,ft),at.unbindTexture()};const ca=z.createFramebuffer(),Ts=z.createFramebuffer();this.copyTextureToTexture=function(D,G,Z=null,K=null,X=0,ft=null){ft===null&&(X!==0?(Ho("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=X,X=0):ft=0);let Et,Nt,At,Xt,Yt,Gt,se,xe,Ne;const be=D.isCompressedTexture?D.mipmaps[ft]:D.image;if(Z!==null)Et=Z.max.x-Z.min.x,Nt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Xt=Z.min.x,Yt=Z.min.y,Gt=Z.isBox3?Z.min.z:0;else{const Gn=Math.pow(2,-X);Et=Math.floor(be.width*Gn),Nt=Math.floor(be.height*Gn),D.isDataArrayTexture?At=be.depth:D.isData3DTexture?At=Math.floor(be.depth*Gn):At=1,Xt=0,Yt=0,Gt=0}K!==null?(se=K.x,xe=K.y,Ne=K.z):(se=0,xe=0,Ne=0);const Me=Ut.convert(G.format),Wt=Ut.convert(G.type);let Ce;G.isData3DTexture?(kt.setTexture3D(G,0),Ce=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(kt.setTexture2DArray(G,0),Ce=z.TEXTURE_2D_ARRAY):(kt.setTexture2D(G,0),Ce=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);const he=z.getParameter(z.UNPACK_ROW_LENGTH),Dn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),nr=z.getParameter(z.UNPACK_SKIP_PIXELS),In=z.getParameter(z.UNPACK_SKIP_ROWS),io=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,be.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Xt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Yt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Gt);const Re=D.isDataArrayTexture||D.isData3DTexture,Vn=G.isDataArrayTexture||G.isData3DTexture;if(D.isDepthTexture){const Gn=Mt.get(D),fn=Mt.get(G),bn=Mt.get(Gn.__renderTarget),Ac=Mt.get(fn.__renderTarget);at.bindFramebuffer(z.READ_FRAMEBUFFER,bn.__webglFramebuffer),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ac.__webglFramebuffer);for(let As=0;As<At;As++)Re&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.get(D).__webglTexture,X,Gt+As),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.get(G).__webglTexture,ft,Ne+As)),z.blitFramebuffer(Xt,Yt,Et,Nt,se,xe,Et,Nt,z.DEPTH_BUFFER_BIT,z.NEAREST);at.bindFramebuffer(z.READ_FRAMEBUFFER,null),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||D.isRenderTargetTexture||Mt.has(D)){const Gn=Mt.get(D),fn=Mt.get(G);at.bindFramebuffer(z.READ_FRAMEBUFFER,ca),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ts);for(let bn=0;bn<At;bn++)Re?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gn.__webglTexture,X,Gt+bn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Gn.__webglTexture,X),Vn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fn.__webglTexture,ft,Ne+bn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fn.__webglTexture,ft),X!==0?z.blitFramebuffer(Xt,Yt,Et,Nt,se,xe,Et,Nt,z.COLOR_BUFFER_BIT,z.NEAREST):Vn?z.copyTexSubImage3D(Ce,ft,se,xe,Ne+bn,Xt,Yt,Et,Nt):z.copyTexSubImage2D(Ce,ft,se,xe,Xt,Yt,Et,Nt);at.bindFramebuffer(z.READ_FRAMEBUFFER,null),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Vn?D.isDataTexture||D.isData3DTexture?z.texSubImage3D(Ce,ft,se,xe,Ne,Et,Nt,At,Me,Wt,be.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Ce,ft,se,xe,Ne,Et,Nt,At,Me,be.data):z.texSubImage3D(Ce,ft,se,xe,Ne,Et,Nt,At,Me,Wt,be):D.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ft,se,xe,Et,Nt,Me,Wt,be.data):D.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ft,se,xe,be.width,be.height,Me,be.data):z.texSubImage2D(z.TEXTURE_2D,ft,se,xe,Et,Nt,Me,Wt,be);z.pixelStorei(z.UNPACK_ROW_LENGTH,he),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Dn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,nr),z.pixelStorei(z.UNPACK_SKIP_ROWS,In),z.pixelStorei(z.UNPACK_SKIP_IMAGES,io),ft===0&&G.generateMipmaps&&z.generateMipmap(Ce),at.unbindTexture()},this.initRenderTarget=function(D){Mt.get(D).__webglFramebuffer===void 0&&kt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?kt.setTextureCube(D,0):D.isData3DTexture?kt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?kt.setTexture2DArray(D,0):kt.setTexture2D(D,0),at.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,at.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const Xn=i=>Math.floor(i/12),af=(i,t,e)=>i+1024*(t+1024*e),ka=.6;class a0{grid=new Map;dynamic=[];point=new U;nearest=new U;register(t,e){const{min:n,max:s}=t.expandByScalar(ka);for(let r=Xn(n.x);r<=Xn(s.x);r++)for(let o=Xn(n.y);o<=Xn(s.y);o++)for(let a=Xn(n.z);a<=Xn(s.z);a++){const c=af(r,o,a),l=this.grid.get(c);l?l.push(e):this.grid.set(c,[e])}}blocked(t,e,n,s){const r=this.point.set(t,e,n);for(const a of this.dynamic)if(a(r,s))return!0;const o=Math.max(0,s-ka);for(let a=Xn(t-o);a<=Xn(t+o);a++)for(let c=Xn(e-o);c<=Xn(e+o);c++)for(let l=Xn(n-o);l<=Xn(n+o);l++){const u=this.grid.get(af(a,c,l));if(u){for(const h of u)if(h(r,s))return!0}}return!1}moving(t){this.dynamic.push(t)}segment(t,e,n){const s=new e0(t.clone(),e.clone()),r=new fi().setFromPoints([t,e]).expandByScalar(n);this.register(r,(o,a)=>(s.closestPointToPoint(o,!0,this.nearest),this.nearest.distanceToSquared(o)<(n+a)**2))}mesh(t,e,n=0,s=t.index?.count??t.attributes.position.count){const r=t.attributes.position,o=a=>{const c=new U().fromBufferAttribute(r,t.index?t.index.getX(a):a);return e&&c.applyMatrix4(e),c};for(let a=n;a<s;a+=3){const c=new Bn(o(a),o(a+1),o(a+2));if(c.getArea()<1e-7)continue;const l=new fi().setFromPoints([c.a,c.b,c.c]);this.register(l,(u,h)=>h<=ka&&!l.containsPoint(u)?!1:c.closestPointToPoint(u,this.nearest).distanceToSquared(u)<h*h)}}instances(t){const e=t.geometry,n=e.attributes.position,s=[],r=l=>new U().fromBufferAttribute(n,e.index?e.index.getX(l):l);for(let l=0;l<(e.index?.count??n.count);l+=3){const u=new _i().setFromCoplanarPoints(r(l),r(l+1),r(l+2));u.normal.lengthSq()<.5||s.some(h=>h.normal.dot(u.normal)>.99999&&Math.abs(h.constant-u.constant)<1e-4)||s.push(u)}const o=new ce,a=new Jt,c=new _i;e.computeBoundingBox();for(let l=0;l<t.count;l++){t.getMatrixAt(l,o);const u=e.boundingBox.clone().applyMatrix4(o);if(u.getSize(this.nearest).length()<.1)continue;const h=new Float32Array(s.length*4);a.getNormalMatrix(o);for(let f=0;f<s.length;f++)c.copy(s[f]).applyMatrix4(o,a),c.normal.toArray(h,f*4),h[f*4+3]=c.constant;this.register(u,(f,d)=>{if(d<=ka&&!u.containsPoint(f))return!1;for(let p=0;p<h.length;p+=4)if(h[p]*f.x+h[p+1]*f.y+h[p+2]*f.z+h[p+3]>=d)return!1;return!0})}}}const yn=1.14,ea=[{x:-115,z:103,rx:32,rz:34},{x:123,z:98,rx:32,rz:31},{x:46,z:140,rx:15,rz:17}],Ti=[{x:-130,z:86,r:9},{x:-100,z:119,r:10.5,arc:Math.PI/4},{x:-130,z:119,r:7,rz:10},{x:108,z:83,r:9.5,arc:-3*Math.PI/4},{x:138,z:111,r:8.5},{x:138,z:82,r:9,rz:6},{x:46,z:140,r:9.5,arc:-Math.PI/2}];function Wo(i,t,e){const n=Math.abs(t-i.x),s=Math.abs(e-i.z);return i.rz?Math.max(n-i.r,s-i.rz):Math.hypot(n,s)-i.r}function bc(i,t){if(t<42||t>172||i>180||i<-174||Math.abs(i)<15)return 1/0;let e=1/0;for(const n of ea)e=Math.min(e,Math.max(Math.abs(i-n.x)-n.rx,Math.abs(t-n.z)-n.rz));return e}function Vu(i,t){let e=1/0;for(const n of Ti)e=Math.min(e,Wo(n,i,t));return e}function ne(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const{sin:F,cos:Q,hypot:nn,abs:Oe,atan2:Xo,PI:mt,max:Gu,min:Wu}=Math,rn=i=>Gu(0,Wu(i,1)),xt=(i,t,e)=>{const n=rn((e-i)/(t-i));return n*n*(3-2*n)},qe=(i,t,e)=>i+(t-i)*e;function jn(i){return 217+10*F(3*i+.2)+6*Q(5*i)+5*F(8*i+4)+3*Q(15*i)+1.9*F(33*i)+1.2*Q(56*i)}const Vv=[{angle:1,width:15,head:[33,86],bend:-9},{angle:1.96,width:8,head:[-32,85],bend:13},{angle:-.35,width:6,head:[98,-45],bend:13}],qi=Vv.map(({angle:i,width:t,head:e,bend:n})=>{const s=Q(i)*jn(i),r=F(i)*jn(i),[o,a]=e,c=s-o,l=r-a,u=nn(c,l),h=c/u,f=l/u,d=p=>n*F(p*mt*2)*F(p*mt);return{x:s,z:r,width:t,len:u,ux:h,uz:f,angle:i,point:p=>[o+c*p-f*d(p),a+l*p+h*d(p)],distance:(p,v)=>{const g=((p-o)*h+(v-a)*f)/u;return g<0?nn(p-o,v-a):g>1.15?100:Oe((p-o)*-f+(v-a)*h-d(g))}}});function Gv(i,t){const e=Xo(t-76,i);return nn(i*.673,t-76)-35+F(e*5)*1.6+F(e*11)*.65}function c0(i,t){let e=Gv(i,t);for(const n of qi)e=Wu(e,n.distance(i,t)-n.width*.5);return e}function $r(i,t){const e=c0(i,t);return bc(i,t)<10?Wu(e,Vu(i,t)):e}function cf(i,t,e=0){return $r(i,t)<e}function Nr(i,t){const e=xt(44,112,Oe(i))*xt(145,-90,t),n=xt(9,46,Oe(i))*Gu(xt(47,95,Oe(i)),xt(22,52,t),xt(-110,-153,t)),s=F(i*.116+t*.058)*1.8+Q(t*.17-i*.028)*1.6+Q(i*.068+t*.042)*3+F(i*.36)*Q(t*.3)*.52,r=4+n*(3.1+s+e*17),o=c0(i,t),a=qe(-2.9,xt(0,10,o)*r,xt(-6,0,o)),c=bc(i,t);if(c>=16||o<=1)return a;const l=c<0?qe(-1.65,yn,xt(-.85,1.25,Vu(i,t))):yn;return qe(a,l,xt(16,2.5,c)*xt(0,1.85,o))}function lf(i,t){return nn(i,t)>jn(Xo(t,i))?-1e3:Nr(i,t)}const Xs=[[0,1],[-9,1.006],[-17,.998],[-21,.962],[-46,.951],[-54,.938],[-63,.875],[-81,.85],[-95,.766],[-113,.729],[-125,.62],[-151,.51],[-175,.35],[-190,.29],[-211,.13],[-219,0]];function Tr(i,t){let e=1;for(;e<Xs.length-1&&Xs[e][0]>t;)e++;const[n,s]=Xs[e-1],[r,o]=Xs[e],a=qe(s,o,rn((t-n)/(r-n))),c=xt(0,-110,t);return(jn(i)+c*(13*F(6*i+t*.024)+9*Q(13*i)+7*F(29*i+.012*t)+19*Q(i+.4)))*a}function Wv(i,t,e){const n=[],s=[],r=[],o=[],a=new a0;return{w:{scene:i,camera:t,night:0,quality:e,ground:lf,radius:jn,wet:cf,player:new U(0,4,178),waterTint:new ut,collider:a,blocked:(l,u,h,f)=>a.blocked(l,u,h,f),solid(l,u,h){if(u>=36||u<-219)return!1;const f=Xo(h,l);return nn(l,h)<Tr(f,u)&&(u<-3||u<Nr(l,h))},floor:l=>n.push(l),height(l,u){let h=lf(l,u);for(const f of n)h=Gu(h,f(l,u)??-1e3);return h},clear(l,u,h=0){return nn(l,u)>jn(Xo(u,l))-h||cf(l,u,h)||bc(l,u)<1+h||Oe(l)<5.6+h&&u>=-90&&u<189+h||nn(l,u+24)<28+h||nn(l-9,u-23)<5+h||nn(l+15,u-20)<6+h?!1:!o.some(f=>Oe(f.x-l)<f.halfX+h&&Oe(f.z-u)<f.halfZ+h&&(!f.r||nn(f.x-l,f.z-u)<f.r+h)&&(!f.bounds||f.bounds(l,u,h)))},obstacles:o,circle:(l,u,h,f,d)=>o.push({x:l,z:u,r:h,halfX:h,halfZ:h,bottom:f,top:d}),box:(l,u,h,f,d,p)=>o.push({x:l,z:u,r:0,halfX:h/2,halfZ:f/2,bottom:d,top:p}),volume:(l,u,h,f,d,p,v)=>o.push({x:l,z:u,r:0,halfX:h/2,halfZ:f/2,bottom:d,top:p,bounds:v}),interact:(l,u,h,f,d,p)=>r.push({x:l,y:u,z:h,range:f,label:d,action:p}),tick:l=>s.push(l)},ticks:s,points:r}}function wc(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new re;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=uf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);const p=uf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function uf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new Je(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){const v=u.getComponent(f,p);a.setComponent(f+h,p,v)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function hf(i,t){i.onBeforeCompile=e=>{e.uniforms.windTime=t,e.vertexShader=`varying vec3 vLand;
`+e.vertexShader.replace("#include <project_vertex>",`
    vec4 land=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    land=instanceMatrix*land;
    #endif
    vLand=(modelMatrix*land).xyz;
    #include <project_vertex>`),e.fragmentShader=`varying vec3 vLand;
    uniform float windTime;
    float hash(vec2 p){
      vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }
    float noise(vec2 p){
      vec2 a=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
    }
    `+e.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 p=vLand.xz+vLand.y*vec2(.47,.85);
    float patches=noise(p*.55)+noise(p*1.6)*.6+noise(p*5.1)*.35;
    float line=fract(vLand.y*.27+noise(p*.054)*1.45+patches*.1);
    float cut=1.-.2*smoothstep(.91,1.,line)*(1.-smoothstep(-12.,0.,vLand.y));
    float shade=noise(vLand.xz*.009+vec2(windTime*.018,0.));
    diffuseColor.rgb*=cut*(.78+.22*patches)*(.83+.21*smoothstep(.17,.67,shade));
    `)}}function Xv(i,t,e){const n=new re;return n.setAttribute("position",new Rt(i,3)),n.setAttribute("color",new Rt(t,3)),n.setIndex(e),n.computeVertexNormals(),n}function qv(i){const t=ne(4801),e={value:0},n=new Ue({vertexColors:!0,side:Se});hf(n,e);const s=[],r=[],o=[],a=384,c=114,l=new ut,u=new ut("#40926a"),h=["#817765","#817263","#6f6657","#4a4944","#75614f","#655947","#474037","#645347","#4c4440","#514940","#3a3740","#514743","#4b4242","#41383a","#37373b","#322e33"];for(let E=0;E<=c+Xs.length;E++)for(let T=0;T<a;T++){const M=T/a*2*mt,R=E-c-1,L=R>=0?Xs[R][0]:0,I=R<0?jn(M)*E/c:Tr(M,L),O=I*Q(M),V=I*F(M);let B=Nr(O,V);if(R<0){const Y=F(O*.074+V*.05)+Q(V*.13-O*.045)+F(O*.29-V*.22)*.38;l.set("#57974b").lerp(new ut("#b9ca59"),rn(.48+.2*Y+.16*t())).lerp(new ut("#b6a475"),xt(3,-.3,$r(O,V))).multiplyScalar(.86+.16*t()),l.lerp(u,xt(6,-2,bc(O,V))*.57)}else B=L+xt(0,-28,L)*(F(M*5+1)*4+F(M*11)*3+Q(M*31)*1.2+t()*.8),R===Xs.length-1&&(B=L),R===0&&(B=Math.min(-.15,Nr(O,V)-1)),l.set(h[R]).multiplyScalar(.8+.12*F(M*43)+.09*Q(M*57)+.25*t()),R<=1&&l.lerp(new ut(5272370),rn(F(M*22)+.3));if(s.push(O,B,V),r.push(l.r,l.g,l.b),E>0){const Y=E*a+T,k=E*a+(T+1)%a;o.push(Y-a,k-a,Y,Y,k-a,k)}}const f=new te(Xv(s,r,o),n);f.castShadow=f.receiveShadow=!0,i.scene.add(f),i.collider.mesh(f.geometry,void 0,c*a*6);const d=new Ki(1,0),p=new Ue;hf(p,e);const v=new le;function g(E,T,M,R){const L=new sn(T,M,E);for(let I=0;I<E;I++){v.rotation.set(0,0,0);const O=R(I,v);v.updateMatrix(),L.setMatrixAt(I,v.matrix),L.setColorAt(I,O)}return L.receiveShadow=!0,L.castShadow=!0,i.scene.add(L),L}const m=[7692875,7365205,5721415,5984590,7762016,6117461],x=[];x.push(g(1040,d,p,(E,T)=>{const M=E*2.39996,R=-9-187*t(),L=(5+t()*13)*(1-.0025*Oe(R)),I=Tr(M,R)-L*.21;return T.position.set(I*Q(M),R,I*F(M)),T.rotation.set(t()*.35,-M,t()*.3-.16),T.scale.set(L*.83,Math.min(-R,1.1*L+t()*22),L*(.65+.56*t())),l.set(m[Math.floor(t()*6)]).multiplyScalar(.61+.32*t()+R*.001)}));const _=new Es(.93,.82,1,10,1);x.push(g(125,_,p,(E,T)=>{const M=E*mt*2/125,R=jn(M)-6,L=21+15*F(M*6)+t()*42;return T.position.set(R*Q(M),-L*.5-1.9,R*F(M)),T.rotation.set(0,-M,-.13),T.scale.set(9,L,6.1),l.set(10783591).multiplyScalar(.7+t()*.3)}));for(const E of x)E instanceof sn&&i.collider.instances(E);const y=g(1200,d,p,(E,T)=>{const M=E*2.39996,R=jn(M)-1,L=R*Q(M),I=R*F(M),O=$r(L,I)<2,V=O?.001:1+t()*6;return T.position.set(L,Nr(L,I)-V*.5,I),T.scale.set(V,t()*V*1.65+.01,1.5*V),I>190&&Oe(L)<16&&(T.position.y-=V*.83+1.2,T.scale.multiplyScalar(.44)),T.rotation.set(0,-M,.32),l.set([4945207,6523966,3690276,7638845][E%4])});i.collider.instances(y);const b=[];for(let E=0;E<220;E++){const T=E<78?-45-t()*67:0,M=E*2.39996,R=T?45+t()*93:9+t()*38,L=T?.5+t()*3:.14+t()*.59;if(E!==77&&E!==219&&qi.some(k=>nn(k.x-Q(M)*jn(M),k.z-F(M)*jn(M))<k.width))continue;const I=[];for(let k=0;k<=9;k++){const W=k/9,rt=T-R*W,Ot=M+.11*F(4*W+M)*W+.015*F(k*1.77),Pt=Math.max(Tr(Ot,rt)+6*F(W*mt)+2,Tr(Ot,T)-R*W*.43)+t()*4;I.push(new U(Pt*Q(Ot),rt,Pt*F(Ot)))}const O=new pi(I),V=new ji(O,20,L,5,!1),B=O.getSpacedPoints(20);for(let k=0;k<20;k++){const W=L*(1-(k/20)**2);W>.17&&i.collider.segment(B[k],B[k+1],W)}const Y=V.getAttribute("position");for(let k=0;k<Y.count;k++){const W=new U().fromBufferAttribute(Y,k),rt=Math.floor(k/6)/20;W.lerp(O.getPointAt(rt),rt*rt),Y.setXYZ(k,W.x,W.y,W.z)}if(b.push(V),E===77||E===219){const k=new te(wc(b),new Ue({color:E===77?5848617:4678442}));x.push(k),i.scene.add(k),b.length=0}}const S=g(42,d,p,(E,T)=>{const M=E*2.4,R=-84-t()*155,L=Tr(M,R)+36+95*t(),I=1+Math.pow(t(),2)*8;return T.position.set(L*Q(M),R,L*F(M)),T.rotation.set(M,M,0),T.scale.set(I,I*1.24,I*.9),l.set(5852742)});x.push(S);const A=new a0,C=new U,w=new ce;A.instances(S),i.collider.moving((E,T)=>E.y>-64||E.y<-260?!1:(C.copy(E).applyMatrix4(w),A.blocked(C.x,C.y,C.z,T))),i.tick(E=>{const{x:T,y:M,z:R}=i.camera.position,L=M<0||nn(T,R)>jn(Xo(R,T))-24;for(const I of x)I.visible=L;e.value=E,S.position.y=F(E*.31)*2,S.rotation.y=.023*F(E*.25),S.updateMatrix(),w.copy(S.matrix).invert()})}function $v(){const t=new Uint8Array(16384),e=ne(6381);for(const[s,r]of[11,43,151,699].entries()){const o=Array.from({length:r},e);for(let a=0;a<4096;a++){const c=(a+.5)*r/4096,l=Math.floor(c),u=c-l;t[a*4+s]=Math.round(255*qe(o[l],o[(l+1)%r],u*u*(3-2*u)))}}const n=new Yf(t,4096,1);return n.wrapS=Gr,n.magFilter=oi,n.minFilter=gs,n.generateMipmaps=!0,n.needsUpdate=!0,n}const Yv=`
  uniform sampler2D grain;
  uniform float aurora;
  vec4 stripe(float u){
    // atan wraps once at true north. Reject that full-turn jump when
    // choosing a mipmap, otherwise a vertical seam appears above the bridge.
    vec2 du=vec2(dFdx(u),dFdy(u));
    du-=round(du);
    return textureGrad(grain,vec2(u,.5),vec2(du.x,0.),vec2(du.y,0.));
  }
  vec3 curtain(float az,float elevation,float layer){
    float phase=time*(.13-.053*layer)+layer*3.77;
    float a=az+layer*2.91;
    float swell=sin(3.*a+phase+.64*sin(5.*a-phase));
    float bend=sin(8.*a-1.2*phase+1.14*swell);
    float u=a*.15915494+phase*.015+swell*.014+bend*.006;
    vec4 broad=stripe(u);
    float base=.102+layer*.207+(.052+layer*.065)*swell
      +(.024+layer*.037)*bend+(.072+layer*.095)*(broad.r-.5)
      +.037*(broad.g-.5);
    float dy=elevation-base;
    // A pinched, luminous lower lip opens up into long, wind-sheared rays.
    float v=u+dy*(.041*swell-.022)+.007*broad.g-.009*phase;
    vec4 rays=stripe(v);
    float filaments=.23+.35*rays.b+.49*rays.a*rays.a;
    float energy=(.36+.64*broad.r)*(.38+.62*rays.g)*(.55+.45*broad.b);
    float rise=max(0.,dy)/((.15+.23*layer)*(.57+.7*rays.r+.25*rays.b));
    float beam=smoothstep(-.026,.009,dy)*exp(-2.8*rise)*filaments;
    float halo=exp(-abs(dy)*12.)*(.17+.09*rays.b);
    float lip=exp(-abs(dy)*66.)*.28;
    vec3 teal=mix(vec3(.018,1.,.41),vec3(.02,.64,1.),.34+.32*bend+.22*layer);
    vec3 violet=vec3(.59,.14,1.);
    vec3 color=mix(teal,violet,smoothstep(.12,.81,rise+.19*layer));
    return energy*(color*(beam+halo)+teal*lip);
  }
`,jv=[{top:4423614,mid:10473454,horizon:16768955,lit:16773332,dim:10398663,sun:16764810,sky:16769735,soil:10199485,power:2.9,fill:1.6,dir:[-1,.45,-.16],far:2620},{top:2387386,mid:3447770,horizon:12971002,lit:16777206,dim:8498137,sun:16773067,sky:16776436,soil:11255001,power:2.87,fill:1.38,dir:[-.84,.84,.54],far:3720},{top:3819915,mid:14449015,horizon:16760176,lit:16767897,dim:9920129,sun:16751953,sky:16763033,soil:11049674,power:3.55,fill:1.28,dir:[.97,.32,-.49],far:3100},{top:265252,mid:1188691,horizon:5009560,lit:7968707,dim:1977938,sun:9550591,sky:9812479,soil:5468078,power:.95,fill:.78,dir:[.44,.67,-.55],far:2090},{top:198681,mid:858169,horizon:2507628,lit:6855356,dim:1385030,sun:9626879,sky:9361910,soil:7958445,power:1.03,fill:.85,dir:[.44,.67,-.55],far:2110}],Zv=jv.map(i=>({...i,dir:new U(...i.dir).normalize(),top:new ut(i.top),mid:new ut(i.mid),horizon:new ut(i.horizon),lit:new ut(i.lit),dim:new ut(i.dim),sun:new ut(i.sun),sky:new ut(i.sky),soil:new ut(i.soil)})),l0=new hn(1,1),u0=new WeakMap;function Kv(i,t){const e=ne(40),n=new t0,s=new Kp;n.castShadow=!0,n.shadow.normalBias=.15,n.shadow.bias=-28e-5,Object.assign(n.shadow.camera,{near:5,far:950,left:-255,right:255,bottom:-255,top:255}),n.shadow.camera.updateProjectionMatrix();const r=new Lu(12971002,260,2350);i.scene.fog=r,i.scene.add(n,n.target,s);const o={topSky:{value:new ut},mid:{value:new ut},horizon:{value:r.color},night:{value:0},lit:{value:new ut},dim:{value:new ut},angle:{value:new U},time:{value:0}},a=new te(new ws(4e3,32,20),new Ae({uniforms:{...o,aurora:{value:0},grain:{value:$v()}},side:Sn,depthWrite:!1,vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
    uniform vec3 topSky,mid,horizon,lit,dim,angle;
    uniform float time,night;
    ${Yv}
    float hash(vec2 p){
      vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
      v+=dot(v,v.yzx+33.33);
      return fract((v.x+v.y)*v.z);
    }
    float noise(vec2 p){
      vec2 u=fract(p); u=u*u*(3.-2.*u); p=floor(p);
      return mix(mix(hash(p),hash(p+vec2(1,0)),u.x),mix(hash(p+vec2(0,1)),hash(p+1.),u.x),u.y);
    }
    float fbm(vec2 p){
      float n=0.; float k=.54;
      for(int i=0;i<5;i++){n+=noise(p)*k; k*=.48; p=mat2(1.7,1.23,-1.23,1.7)*p;}
      return n;
    }
    void main(){
      vec3 d=normalize(ray);
      float h=max(0.,d.y);
      vec3 c=mix(horizon,mid,smoothstep(-.19,.125,d.y));
      c=mix(c,topSky,smoothstep(.04,.43,h));
      float align=max(0.,dot(d,angle));
      if(d.y>0.){
        vec2 uv=d.xz/(d.y+.08);
        float cloud=fbm(uv*vec2(1.55,4.)+time*.006);
        c=mix(c,lit,(.41-.35*aurora)*smoothstep(.49,.88,cloud)*smoothstep(0.,.22,h));
        vec2 angles=vec2(atan(d.x,d.z),asin(min(h,1.)));
        vec2 s=angles*85.;
        float star=smoothstep(.962,1.,hash(floor(s)))*(1.-smoothstep(.0,.12,length(fract(s)-.5)));
        c+=night*star*smoothstep(0.,.11,h)*(.74+.26*cos(s.x+time));
        if(aurora>.001){
          vec3 light=curtain(angles.x,angles.y,0.)+curtain(angles.x,angles.y,1.);
          c+=aurora*light*smoothstep(0.,.065,h)*(1.-smoothstep(.78,.99,h));
        }
      }else{
        vec2 uv=(cameraPosition.xz+d.xz*(cameraPosition.y+315.)/max(.001,-d.y))*.003+time*.009;
        float cloud=fbm(uv);
        vec3 sea=mix(dim,lit,smoothstep(.29,.71,cloud));
        c=mix(c,sea,smoothstep(.015,.36,-d.y));
      }
      c+=lit*((1.-.85*aurora)*(.17*pow(align,5.)+.48*pow(align,130.))+1.2*smoothstep(.9992,.99945,align));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));a.renderOrder=100,a.frustumCulled=!1,i.scene.add(a);const c=new Zp,u=["/clouds/bank0.png","/clouds/bank1.png","/clouds/bank2.png","/clouds/bank3.png","/clouds/bank4.png"].map(S=>new Ae({transparent:!0,depthWrite:!1,side:Se,forceSinglePass:!0,uniforms:{...o,bank:{value:c.load(S)}},vertexShader:`varying vec2 vUv;varying float distanceToCloud;
      void main(){
        vUv=uv;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        distanceToCloud=length(mv.xyz);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`varying vec2 vUv;varying float distanceToCloud;
      uniform vec3 lit,dim,horizon;
      uniform sampler2D bank;
      uniform float time;
      void main(){
        vec2 uv=vUv+.005*vec2(sin(vUv.y*23.+time*.16),cos(vUv.x*18.+time*.11));
        vec4 c=texture2D(bank,uv);
        float opacity=c.a*smoothstep(0.,55.,distanceToCloud);
        vec3 col=mix(dim,lit,smoothstep(.05,1.,c.r));
        col=mix(col,horizon,.7*smoothstep(630.,2520.,distanceToCloud));
        gl_FragColor=vec4(col,opacity);
        #include <colorspace_fragment>
      }`}));u0.set(i,u);const h=[];function f(S,A,C,w,E=0){const T=new te(l0,u[h.length%5]);T.position.set(S,A,C),T.scale.set(w,w*(.36+.19*e()),1),i.scene.add(T),h.push({mesh:T,x:S,y:A,speed:.5+e(),lod:E})}for(let S=0;S<46;S++){const A=S*2.4,C=1500+520*e();f(Q(A)*C,-225+e()*245,F(A)*C,480+e()*770,S%3===0?1:0)}for(let S=0;S<74;S++){const A=S*2.4,C=310+780*e();f(Q(A)*C,-309+e()*112,F(A)*C,360+e()*550,S%3)}for(let S=0;S<16;S++){const A=S*2.4,C=269+190*e();f(Q(A)*C,-178+e()*85,F(A)*C,90+e()*174,S%2)}f(-334,-69,192,342),f(345,-76,150,374),f(115,-183,179,227),f(-170,-139,151,161),f(-59,-126,332,252),f(280,-99,343,319),f(24,-176,274,233),f(-540,-66,-320,460),f(550,154,-420,590);const d=new sn(new Ki(1),new Ue({color:5665146}),110),p=new le;for(let S=0;S<110;S++){const A=Math.floor(S/11)*2.4,C=2490+175*Q(A*7),w=24+e()*64;p.position.set(Q(A)*C+e()*95,-122+42*F(A*4)-w*.74,F(A)*C+e()*74),p.scale.set(w*.7,w*1.53,w*.82),p.rotation.set(.13,A,.32),p.updateMatrix(),d.setMatrixAt(S,p.matrix)}i.scene.add(d);let v=1,g=-1,m=!0,x=!1,_=0;const y=a.material.uniforms.aurora;function b(S,A){const C=Zv[x?4:v],w=m?1:1-Math.exp(-A*(x?1.55:2));if(x?(_=m?4:Math.min(4,_+A),y.value=xt(.9,3.9,_)):y.value*=1-w,g!==i.quality){g=i.quality;const E=[1024,2048,4096][g];n.shadow.mapSize.set(E,E),n.shadow.map?.dispose(),n.shadow.map=null,t.shadowMap.needsUpdate=!0}i.night=qe(i.night,v===3?1:0,w),o.night.value=i.night,o.time.value=S,o.topSky.value.lerp(C.top,w),o.mid.value.lerp(C.mid,w),o.lit.value.lerp(C.lit,w),i.waterTint.copy(o.lit.value),o.dim.value.lerp(C.dim,w),o.angle.value.lerp(C.dir,w).normalize(),r.color.lerp(C.horizon,w),r.far=qe(r.far,C.far,w),n.position.copy(o.angle.value).multiplyScalar(500),n.color.lerp(C.sun,w),n.intensity=qe(n.intensity,C.power,w),s.color.lerp(C.sky,w),s.groundColor.lerp(C.soil,w),s.intensity=qe(s.intensity,C.fill,w),a.position.copy(i.camera.position);for(const{mesh:E,x:T,y:M,speed:R,lod:L}of h)E.visible=g>=L,E.visible&&(E.position.x=T+F(S*.012*R)*72,E.position.y=M+F(S*.032*R)*10,E.quaternion.copy(i.camera.quaternion));m=!1}return b(0,0),i.tick(b),(S,A=!1,C=!1)=>{v=S,m=A,x=S===3&&C,x||(_=0)}}function Jv(i){const t=u0.get(i);if(!t)return;const{lit:e,dim:n,time:s,bank:r}=t[1].uniforms,o=new Ae({uniforms:{lit:e,dim:n,time:s,bank:r,tracer:t[3].uniforms.bank},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec2 veil;
      varying vec2 vUv;
      varying vec2 drift;
      void main(){
        vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.);
        vUv=uv;
        drift=vec2(veil.x*smoothstep(17.,83.,-mv.z),veil.y);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform sampler2D bank,tracer;
      uniform vec3 lit,dim;
      uniform float time;
      varying vec2 drift,vUv;
      void main(){
        float a=drift.y+time*.15;
        vec2 p=vUv+vec2(.024*sin(a+vUv.y*5.),.076*cos(vUv.x*9.+a*.81)+.037*sin(vUv.x*19.-a));
        vec4 cloud=texture2D(bank,p);
        vec4 thread=texture2D(tracer,vec2(1.-p.x,p.y+.08*sin(a+p.x*8.)));
        float edge=sin(3.14159*vUv.x)*sin(3.14159*vUv.y);
        float opacity=drift.x*edge*(.68*cloud.a+.37*thread.a);
        gl_FragColor=vec4(mix(dim,lit,.46+.48*cloud.r),opacity);
        #include <colorspace_fragment>
      }`}),a=[[-63,237,175,66,121,.815,.45],[-19,213,143,41,99,.17,.36],[19,112,117,25,115,.055,.29],[46,48,154,31,129,.76,.25],[84,-72,194,47,158,.31,.3],[10,-218,151,39,103,.52,.34]],c=a.length*3,l=new Vo(new Float32Array(c*2),2),u=l0.clone();u.setAttribute("veil",l.setUsage(Oo));const h=new sn(u,o,c);h.name="Island • low cloud ribbons",h.frustumCulled=!1,h.instanceMatrix.setUsage(Oo),i.scene.add(h);const f=new le;i.tick(d=>{let p=0;for(const[v,g,m,x,_,y,b]of a){const S=(d/_+y)%1,A=Math.min(1,S*8,(1-S)*8);for(let C=0;C<3;C++){const w=d*.079+y*37+C*4.7;f.position.set((S-.5)*730-C*m*.31,v+4*F(w)+C*x*.155,g+10*F(w*.47)+C*12),f.quaternion.copy(i.camera.quaternion),f.rotateZ(.093*F(w*.26)),f.scale.set(m*(1+.12*F(w)),x/(1+C*1.13),1),f.updateMatrix(),h.setMatrixAt(p,f.matrix),l.setXY(p++,b*A*(.81+.19*Q(w*.69))/(1+C*.38),y*32+C*3)}}l.needsUpdate=h.instanceMatrix.needsUpdate=!0})}const{abs:Cn,max:ln,min:Mi,sin:Qv,cos:ou,sqrt:h0,hypot:tx,atan2:ex,PI:nx}=Math;function f0(i,t,e,n,s,r,o,a,c){const l=Qv(n),u=ou(n);i.volume(t,e,Cn(u)*s+Cn(l)*r,Cn(l)*s+Cn(u)*r,o,a,(h,f,d)=>{const p=(h-t)*u-(f-e)*l,v=(h-t)*l+(f-e)*u,g=ln(0,Cn(p)-s/2),m=ln(0,Cn(v)-r/2);if(!(g*g+m*m>d*d))return c(p,v,d)})}function qo(i,t,e,n,s,r,o,a,c){if(!a&&!c)return i.box(t,n,s,o,e,e+r);const l=c/o;f0(i,t,n,a,s,o,e-Cn(c)/2,e+r+Cn(c)/2,(u,h,f)=>{if(!c)return[e,e+r];const d=h0(ln(0,f*f-ln(0,Cn(u)-s/2)**2));return[e+ln(-Cn(c)/2,h*l-d*Cn(l)),e+r+Mi(Cn(c)/2,h*l+d*Cn(l))]})}function ix(i,t,e,n,s,r,o){const a=o.reduce((l,u)=>l[1]>u[1]?l:u);function c(l,u){if(u<=l[0][0])return l[0][1];for(let h=1;h<l.length;h++){const[f,d]=l[h];if(u>f)continue;const[p,v]=l[h-1];return v+(d-v)*(u-p)/(f-p)}return l[l.length-1][1]}f0(i,t,e,n,2*o[o.length-1][0],s,Mi(r[0][1],r[r.length-1][1]),a[1],(l,u,h)=>{const f=h0(ln(0,h*h-ln(0,Cn(u)-s/2)**2)),d=l-f,p=l+f;return[Mi(c(r,d),c(r,p)),c(o,ln(d,Mi(p,a[0])))]})}function We(i,t,e,n,s,r,o=0){const a=s.length,c=[[0,s[0][1]],...s,[0,s[a-1][1]]],l=ln(...s.map(d=>d[0]))*2,u=2*nx/r,h=ou(u/2),f=s.map(d=>d[1]+n);i.volume(t,e,l,l,Mi(...f),ln(...f),(d,p,v)=>{const g=d-t,m=p-e,x=tx(g,m);if(x>l*.5+v)return;const _=ex(g,m)-o,y=x*ou(_-Math.round(_/u)*u),b=ln(0,(y-v)/h),S=(y+v)/h;let A=1/0,C=-1/0;for(let w=1;w<c.length;w++){const[E,T]=c[w-1],[M,R]=c[w];if(ln(E,M)<b||Mi(E,M)>S)continue;if(E===M){A=Mi(A,T,R),C=ln(C,T,R);continue}const L=(R-T)/(M-E),I=T+(ln(b,Mi(E,M))-E)*L,O=T+(Mi(S,ln(E,M))-E)*L;A=Mi(A,I,O),C=ln(C,I,O)}if(A<=C)return[n+A,n+C]})}const sx=Math.PI*2,ff=new U,go=new U,Us=new U,Ha=new ut,Le=(i,t)=>new ut(i).multiplyScalar(t),Be=(i,t,e,n)=>[i+Math.sin(n)*e,t+Math.cos(n)*e];function rx(i){const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");for(let r=0;r<8;r++){const o=r%3?128:102.4,a=i()*o;for(let c=-1;c*o<512;c++){const l=Math.round(c*o+a),u=64*r,h=223+i()*30;if(e.fillStyle="rgb("+h+","+h+","+h+")",e.fillRect(l,u,Math.ceil(o)+1,64),e.fillStyle="rgba(80,65,60,.25)",e.fillRect(l,u,o+1,1),e.fillRect(l,u,1,64),e.fillStyle="#ffffff6b",e.fillRect(l,u+1,o,1),i()>.45)continue;e.strokeStyle="#5e524945",e.beginPath();let f=l+i()*o;e.moveTo(f,u);for(let d=1;d<7;d++)e.lineTo(f+=i()*10-4,u+d*5);e.stroke()}}for(let r=0;r<3e3;r++)e.fillStyle=r%4?"#6b635109":"#7a745419",e.fillRect(i()*512,i()*512,i()*6+1,i()**3*42+1);const n=e.getImageData(0,0,512,512);for(let r=0;r<n.data.length;r+=4){const o=i()*22-11;for(let a=0;a<3;a++)n.data[r+a]+=o}e.putImageData(n,0,0);const s=new Uu(t);return s.wrapS=s.wrapT=Gr,s.colorSpace=An,s.anisotropy=4,new Ue({map:s,vertexColors:!0,side:Se})}class Ci{constructor(t,e,n){this.material=t,this.random=e,this.onDetail=n}material;random;onDetail;foliage;positions=[];normals=[];colors=[];uvs=[];indices=[];face(t,e,n,s,r){const o=this.positions.length/3;Ha.set(t),ff.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]),go.set(s[0]-e[0],s[1]-e[1],s[2]-e[2]),Us.crossVectors(ff,go).normalize();const a=Math.abs(Us.y)>.68;go.set(Us.z,0,-Us.x).normalize();for(const[c,l,u]of r?[e,n,s,r]:[e,n,s])this.positions.push(c,l,u),this.colors.push(Ha.r,Ha.g,Ha.b),this.normals.push(Us.x,Us.y,Us.z),this.uvs.push((a?c:c*go.x+u*go.z)/12,(a?u:l)/12);this.indices.push(o,o+1,o+2),r&&this.indices.push(o,o+2,o+3)}axes(t,e,n,s){const r=Math.sin(s),o=Math.cos(s);return(a,c,l)=>[t+o*a+r*l,e+c,n-r*a+o*l]}block(t,e,n,s,r,o,a,c=0,l=0,u){u&&qo(u,e,n,s,r,o,a,c,l);const h=this.axes(e,n,s,c),f=r/2,d=a/2,p=h(-f,l/2,d),v=h(f,l/2,d),g=h(f,-l/2,-d),m=h(-f,-l/2,-d),x=h(-f,o+l/2,d),_=h(f,o+l/2,d),y=h(f,o-l/2,-d),b=h(-f,o-l/2,-d);this.face(t,p,v,_,x),this.face(t,v,g,y,_),this.face(t,g,m,b,y),this.face(t,m,p,x,b),this.face(t,x,_,y,b),this.face(t,p,m,g,v)}drum(t,e,n,s,r,o,a=r,c=14,l=!0){const u=(h,f)=>{const[d,p]=Be(e,s,f?a:r,(h-.5)*sx/c);return[d,n+f*o,p]};for(let h=0;h<c;h++){const f=u(h,0),d=u(h+1,0),p=u(h+1,1),v=u(h,1);this.face(t,f,d,p,v),l&&this.face(t,v,p,[e,n+o,s])}}arch(t,e,n,s,r,o,a,c,l,u=12,h=0,f,d){const p=this.axes(e,n,s,r),v=_=>Array.from({length:u+1},(y,b)=>{const S=(b/u-.5)*Math.PI,A=Math.sin(S)*(o+(h?0:_)),C=_&&h?h:Math.cos(S)*(a+_);return[A,n+C+(d?.(A)??0)]}),g=v(0),m=v(c);f&&ix(f,e,s,r,l,g,m);const x=(_,y,b)=>{const[S,A]=(y?m:g)[_];return p(S,A-n,b*l*.5)};for(let _=0;_<u;_++){const y=Le(t,.88+.24*this.random());for(const b of[-1,1])this.face(y,x(_,0,b),x(_+1,0,b),x(_+1,c,b),x(_,c,b));this.face(Le(t,.72),x(_,0,-1),x(_+1,0,-1),x(_+1,0,1),x(_,0,1)),this.face(t,x(_,c,-1),x(_+1,c,-1),x(_+1,c,1),x(_,c,1))}}ivy(t,e,n,s,r,o){const a=this.axes(t,e,n,s);for(let c=0;c<r*1.5;c++){const l=(this.random()-.5)*r,u=(.15+this.random()**2)*o,h=.035+this.random()*.17,f=.09+this.random()*.22,d=Le(6725448,.58+this.random()*.66);this.face(d,a(l-f,.19,h),a(l+f,.16,h),a(l+f*.15,-u,h+.12),a(l-f*.17,-u,h+.12));const p=this.foliage??=new Ci(this.material,this.random);for(let v=0;v<u;v+=.7){const g=this.random()>.5?1:-1,m=(.77+.25*Math.cos(35*v+l))*(1-.4*v/u),x=(_,y,b)=>a(l+_*g*m,-v+y*m,h+.12*v/u+b*m);p.face(Le(d,1.09+.39*Math.cos(19*v)),x(0,.08,.02),x(.46,.26,.18),x(.76,-.41,.22),x(.18,-.33,.16)),p.face(Le(d,.86),x(.18,-.33,.16),x(.76,-.41,.22),x(.6,-.64,.15)),p.face(Le(d,1.13),x(0,-.16,.04),x(-.66,-.47,.29),x(-.46,-.99,.18),x(-.08,-.83,.14))}}}flush(t,e,n=!0){const s=new re;s.setAttribute("position",new Rt(this.positions,3)),s.setAttribute("normal",new Rt(this.normals,3)),s.setAttribute("color",new Rt(this.colors,3)),s.setAttribute("uv",new Rt(this.uvs,2)),s.setIndex(this.indices);const r=new te(s,this.material);if(r.name=e,r.castShadow=n,r.receiveShadow=!0,t.add(r),this.foliage){const o=this.foliage.flush(t,e+" · vine leaves",!1);this.onDetail?.(o),this.foliage=void 0}return this.positions=[],this.normals=[],this.colors=[],this.uvs=[],this.indices=[],r}}const kn=Math.PI*2,Ke=15841126,pc=16770495,Hi=3690073,$i=2061187;function Xu(i,t,e,n,s,r){const o=(a,c)=>{const[l,u]=Be(0,t,n+c,a*kn/80);return[l,e,u]};for(let a=0;a<80;a++)i.face(r,o(a,0),o(a+1,0),o(a+1,s),o(a,s))}function ox(i,t){const e=[[25.7,24.8],[22.8,26.3],[17.5,28.1],[10,29.28],[4.6,29.5]],n=e.slice().reverse().map(([r,o])=>[r-.18,o-.1]);We(i,0,-24,0,[[4.6,28.94],...n,[25.88,24.7],[25.88,30]],32,Math.PI/32);function s(r,o,a=0){const[c,l]=e[o],[u,h]=Be(0,-24,c,r);return[u,l+a,h]}for(let r=0;r<32;r++){const o=r*kn/32,a=o+kn/32;for(let c=1;c<e.length;c++)t.face(Le(r%2?$i:Hi,.72+.15*c),s(o,c-1),s(o,c),s(a,c),s(a,c-1)),t.face(Ke,s(o-.007,c-1,-.04),s(o-.007,c,-.04),s(o+.007,c,-.04),s(o+.007,c-1,-.04))}for(const[r,o]of e)Xu(t,-24,o-.1,r-.18,.36,Ke);t.drum($i,0,29,-24,4.65,.43,4.65,32),t.drum(Ke,0,29,-24,4.75,.09,4.79,32),t.drum(pc,0,28.94,-24,3.95,.08,3.95,32)}function ax(i){for(const[e,n,s]of[[6,.73,Hi],[5.89,.13,Ke],[6.7,.13,Ke],[11,.15,$i],[13,.21,Hi],[18,.87,Hi],[18.2,.09,Ke],[18.68,.09,Ke],[22,.17,$i]])Xu(i,-24,4.218+(s===Ke?.006:0),e,n,s);for(let e=0;e<32;e++){const n=e*kn/32,s=i.axes(0,4.218+.004,-24,n),r=e%4===0?17:e%2===0?14.8:10;i.face($i,s(-.61,0,7.4),s(0,0,r),s(0,0,6.96)),i.face(Ke,s(.61,0,7.4),s(0,0,r),s(0,0,6.96));for(let o=0;o<5;o++){const[a,c]=Be(0,-24,19.1,n+o*kn/160);i.block(Hi,a,4.218,c,.069,o%2?.009:.012,o?.39:.83,n)}}}function cx(i,t){for(let e=0;e<16;e++){const n=e*kn/16,[s,r]=Be(0,-24,20.4,n),o=t.axes(s,4.2,r,n);if(e%8===0)continue;t.block(Hi,...o(0,.3,0),5.6,.29,1.27,n),t.block(pc,...o(0,.59,0),5.75,.11,1.35,n),qo(i,s,4.2,r,5.75,.7,1.35,n,0);for(const u of[-1,1])t.block(Ke,...o(2.2*u,0,0),.4,.41,1.09,n);if(e%2===0)continue;const[a,c]=Be(0,-24,23.9,n+kn/32),l=t.axes(a,0,c,n+kn/32);t.block(Ke,...l(0,21.33,0),3.27,.18,.18,n+kn/32,0,i),qo(i,...l(0,8,-.23),2.6,13.4,.52,n+kn/32,0);for(const u of[-1,1])t.face(u>0?$i:3049362,l(0,21.4,-.2),l(u*1.3,21.4,0),l(u*1.28,10,-.28),l(0,8,-.39)),t.face(Ke,l(u*1.18,21.4,-.11),l(u*1.27,21.4,-.11),l(u*1.25,10,-.34),l(u*1.16,10,-.34)),t.face(Ke,l(0,17.4,-.4),l(u*.78,14.8,-.4),l(0,11,-.5)),t.face($i,l(0,16.15,-.46),l(u*.44,14.8,-.46),l(0,12.7,-.52))}}function lx(i){const t=new ze,e=[],n=[],s=[[.01,-2.12],[.87,-.18],[.93,.43],[.61,1.29],[.01,2.07]],r=[1469658,4644604,4173043,12976127,6000122,8847103,2062010];function o(b,S){const[A,C]=s[S],[w,E]=Be(0,0,A,(b+.16*S)*kn/7);e.push(w,C,E);const T=Le(r[(b+2*S)%7],.94);n.push(T.r,T.g,T.b)}for(let b=0;b<7;b++)for(let S=0;S<4;S++)o(b,S),o(b+1,S),o(b+1,S+1),o(b,S),o(b+1,S+1),o(b,S+1);const a=new re;a.setAttribute("position",new Rt(e,3)),a.setAttribute("color",new Rt(n,3)),a.computeVertexNormals();const c=new te(a,new Go({vertexColors:!0,flatShading:!0,transparent:!0,roughness:.22,opacity:.67,emissive:1329567,emissiveIntensity:.74})),l=new te(new Pi(.63),new Xe({color:12648447}));l.scale.y=2.47,t.add(c,l);const u=new Qp(5036543,115,24,1.78),h=new te(new Mc(1.34,36),new Xe({color:4379903}));h.rotation.x=-Math.PI/2,h.position.set(0,5.794,-30),i.scene.add(t,u,h);const f=[2.42,2.73,3.03].map((b,S)=>{const A=new te(new ta(b,S===1?.095:.052,6,72),new Go({color:S===1?16763748:10936319,emissive:S===1?5845780:4162477,roughness:.61}));return A.position.set(0,8.68,-30),i.scene.add(A),A}),d=4;i.volume(0,-30,2*d,2*d,5.5,13.85,(b,S,A)=>{const C=Math.max(0,Math.hypot(b,S+30)-A);if(C>=d)return;const w=Math.sqrt(d*d-C*C);return[Math.max(5.5,8.51-w),9.85+w]});const p=new Float32Array(378),v=new re;v.setAttribute("position",new Je(p,3));const g=new Yi(v,new Jo({color:9173759,size:.078,blending:li,depthWrite:!1}));g.position.set(0,5.8,-30),v.boundingSphere=new ei(new U(0,4,0),9),i.scene.add(g);let m=0,x=0,_=0;const y=()=>(m=8,"风轮再度转动，穹顶深处传来悠长的回响。");return i.interact(0,6,-30,8,"唤醒风之心",y),i.tick((b,S)=>{if(i.camera.position.distanceToSquared(h.position)>170**2){t.visible=h.visible=g.visible=!1;for(const C of f)C.visible=!1;u.intensity=0;return}t.visible=h.visible=g.visible=!0,m=Math.max(0,m-S),x=Te.damp(x,m>0?1:0,1.8,S),_+=S*(1+x*3);const A=8.68+.17*Math.sin(_*.85)+x;t.position.set(0,A,-30),t.rotation.y=_*.38,l.rotation.y=_,u.position.copy(t.position),u.intensity=161+41*Math.cos(_*1.35)+x*249,c.material.emissiveIntensity=.67+.3*Math.cos(_*1.35)+x*.4;for(const[C,w]of f.entries())w.visible=!0,w.position.y=A,w.rotation.set(.46+.52*Math.sin(_*.28+C*2.1),_*(.21+.05*C)+C*1.7,0),w.scale.setScalar(1+.28*x);for(let C=0;C<p.length/3;C++){const w=(C*.1149+_*(.04+C%15*.005))%1,E=C*12.135+_*.58,T=(.81+5*w*w+.73*Math.sin(C))*(1+.34*x);p[3*C]=T*Math.cos(E),p[3*C+1]=w*8.6,p[3*C+2]=T*Math.sin(E)}v.attributes.position.needsUpdate=!0}),y}function ux(i,t){ox(i,t),ax(t),cx(i,t),t.drum(Hi,0,4.2,-30,4.35,.17,4,40),t.drum(pc,0,4.37,-30,3.7,.16,3.44,40),t.drum(Ke,0,4.53,-30,3.11,.18,2.71,40),t.drum($i,0,4.71,-30,2.55,.77,2.18,20),t.drum(Ke,0,5.48,-30,2.24,.16,2.42,40),t.drum(Hi,0,5.64,-30,2.42,.14,2.5,40),Xu(t,-30,5.79,1.43,.12,Ke),i.floor((n,s)=>{const r=Math.hypot(n,s+30);return r<3.44?4.53:r<4.05?4.37:void 0}),We(i,0,-30,0,[[4.35,4.2],[4,4.37],[3.7,4.37],[3.44,4.53],[3.11,4.53],[2.71,4.71],[2.6,4.71],[2.6,4.81],[2.32,5.48],[2.42,5.64],[2.5,5.79]],40);for(let n=0;n<20;n++){const s=n*kn/20,[r,o]=Be(0,-30,2.39,s),a=t.axes(r,4.81,o,s);if(t.face(Ke,a(0,0,.21),a(.27,.28,.032),a(0,.59,-.068),a(-.27,.28,.032)),n%5!==2)continue;const[c,l]=Be(0,-30,3.32,s+kn/40);t.drum(Hi,c,4.37,l,.56,.43,.4,8),t.drum(pc,c,4.8,l,.39,1.54,.32,8),t.drum(Ke,c,6.34,l,.43,.14,.39,8),t.drum($i,c,6.48,l,.4,.64,.014,8),i.circle(c,l,.49,4.2,7.12)}const e=t.flush(i.scene,"Nautical vault · meridian floor and seats");return i.tick(()=>{e.visible=i.camera.position.distanceToSquared(e.geometry.boundingSphere?.center??e.position)<270**2}),lx(i)}const Gs=14265208,vs=16767652,qs=11695439,au=7836995,Mo=272,qu=[{start:.09,end:.884,r:239,y:14,count:7,breaches:[2]},{start:1.115,end:1.859,r:233,y:5.5,count:7,breaches:[3,4,5,6]},{start:2.08,end:2.93,r:237,y:10,count:8,breaches:[2]}];function hx(i,t){for(const{start:e,end:n,r:s,y:r,count:o}of qu){const a=(n-e)/o,c=Math.sin(a/2)*s;for(let l=0;l<=o;l++){const u=e+a*l,h=Math.PI/2-u,[f,d]=Be(0,0,s,h),p=-30-t.random()*22,v=t.axes(f,r,d,h),g=l===0||l===o,m=g||l%4===0,x=m?5.1:3.6;if(t.drum(qs,f,p,d,.37*x,11,x,10,!1),t.drum(Gs,f,p+11,d,x,r-p-12.1,.92*x,12,!1),t.drum(vs,f,r-1.19,d,x+.35,1.33,x+.47,12),t.drum(qs,f,r-22.5,d,x+.18,.91,x+.18,12,!1),t.block(qs,...v(0,p-r+10,-23),5.1,5.3,45,h,0,i),t.block(Gs,...v(0,p*.5-r+1,-23),4.45,5.1,45,h,p+12,i),We(i,f,d,0,[[.37*x,p],[x,p+11]],10),We(i,f,d,0,[[x,p+11],[.92*x,r-1.19],[x+.35,r-1.19],[x+.47,r+.14]],12),i.circle(f,d,x+.18,r-22.5,r-21.59),m&&(t.drum(Gs,f,r,d,x*.91,4.5,x*.88),t.drum(vs,f,r+4.46,d,x*.92,.77,x*.96),i.circle(f,d,x*.96,r,r+5.23),g?(t.drum(4489076,f,r+5.23,d,x*.95,2.5,x*.61,12,!1),t.drum(5541495,f,r+7.73,d,x*.61,2.27,.82,12),t.drum(14921034,f,r+10,d,.82,2.17,.03,10),We(i,f,d,r,[[x*.95,5.23],[x*.61,7.73],[.82,10],[.03,12.17]],12)):(t.drum(au,f,r+5.2,d,x*.94,.5,x*.84),i.circle(f,d,x*.94,r+5.2,r+5.7)),t.ivy(...v(0,4.8,x*.91),h,x*1.15,13)),l===o)continue;const _=h-a/2,[y,b]=Be(0,0,s*Math.cos(a/2),_),S=t.axes(y,r,b,_),A=15+l%3*1.9,C=c-2.09;t.arch(Le(Gs,.94+.13*t.random()),y,r-A-5,b,_,C,A,1.25,6.26,16,A+3,i),t.arch(vs,y,r-A-5,b,_,C,A,1.19,7.2,16,0,i),t.block(qs,y,r-2.1,b,2*c,1.3,7.25,_,0,i),t.block(vs,y,r-.8,b,2*c,.8,7.47,_,0,i);for(const w of[-1,1])t.block(Gs,...S(0,0,w*3.43),c*2,.81,.64,_,0,i);t.block(5803907,...S(0,0,0),c*2,.21,6.2,_,0,i),l%4!==2&&(t.block(au,...S(0,.77,3.49),1.68*c,.34,.96,_,0,i),t.ivy(...S((t.random()-.5)*c,.91,4.01),_,c*.8,A*.83))}t.flush(i.scene,"Suspended aqueduct · "+e)}fx(i,new Ci(t.material,ne(8931),t.onDetail))}function fx(i,t){for(const{start:o,end:a,r:c,y:l,count:u,breaches:h}of qu){const f=(a-o)/u,d=Mo*Math.sin(f/2),p=Mo-c,v=l-24,g=m=>m>=0&&m<u&&!h.includes(m);for(let m=0;m<=u;m++){const x=g(m-1),_=g(m);if(!x&&!_)continue;const y=Math.PI/2-o-m*f,[b,S]=Be(0,0,Mo,y),A=t.axes(b,v,S,y),C=!x||!_,w=C||m%3===0,E=w?5.95:4.8,T=-25-t.random()*12,M=[[0,T],[E*.38,T],[E*.82,T+6],[E*.88,-15],[E,-14.4],[E,-13.2],[E*.93,-12.7],[E,-3],[E+.43,-2.5],[E+.43,.44]];w?M.push([E*.9,.5],[E*.89,3.4],[E*.93,3.55],[E*.93,4.1],[E*.79,6.2],[E*.56,7.85],[E*.19,9.1],[.12,9.26]):M.push([E*.81,.7],[E*.73,1.07]),We(i,b,S,v,M,12);for(let Y=1;Y<M.length;Y++){const[k,W]=M[Y-1],[rt,Ot]=M[Y],Pt=Y>=14?7831914:Y===5||Y===9||Y===13?14868415:Y<4?8223082:11710368;t.drum(Le(Pt,.86+t.random()*.22),b,v+W,S,k,Ot-W,rt,12,Y===M.length-1)}if(t.block(8223082,...A(0,-5,-p/2),4.8,3.6,p,y,0,i),t.block(14868415,...A(0,-1.4,-p/2),5.05,.82,p,y,0,i),t.block(11710368,...A(0,-12,-p/2),3.3,3.2,p,y,-16,i),C){const Y=x?-1:1;for(let k=0;k<3;k++){const W=3.9-k*.95+t.random();t.block(k===2?14868415:11710368,...A(Y*(4.5+W/2),-5.9+k*1.96,-.31),W,1.98,8.8-k*.35,y,0,i)}t.ivy(...A(0,3.3,E*.92),y,4.1,18)}if(!_)continue;const R=y-f/2,[L,I]=Be(0,0,Mo*Math.cos(f/2),R),O=t.axes(L,v,I,R),V=11.4+2.8*t.random(),B=d-3.75;t.arch(Le(11710368,.87+.22*t.random()),L,v-6-V,I,R,B,V,1,8,10,V+3,i),t.arch(8223082,L,v-6-V,I,R,B,V,1.14,8.56,10,0,i),t.block(8223082,L,v-3,I,2*d,1.26,8.9,R,0,i),t.block(14868415,L,v-1.74,I,2*d,1.74,9.2,R,0,i),t.block(7707274,L,v,I,2*d,.12,4.7,R,0,i);for(const Y of[-1,1]){if(t.block(14868415,...O(0,0,Y*4.23),d*2,.8,.72,R,0,i),t.random()<.3)continue;const k=(t.random()-.5)*7,W=6+8*t.random();t.block(au,...O(k,.77,Y*4.23),W,.43,1.09,R,0,i),t.ivy(...O(k,.96,Y*4.7),Y<0?R+Math.PI:R,W*.64,10+t.random()*10)}}t.flush(i.scene,"Broken outer aqueduct · "+o)}}function dx(i,t){t.drum(qs,-15,3.8,20,4.8,.44,4.6,36),t.drum(Gs,-15,4.24,20,4.38,.57,4.49,36,!1),t.drum(vs,-15,4.81,20,4.59,.25,4.55,36,!1),t.drum(vs,-15,5.06,20,4.55,0,4.03,36,!1),t.drum(qs,-15,5.06,20,4.03,-.6,4.03,36,!1),t.drum(5290431,-15,4.52,20,4.04,.3,4.04,36),t.drum(Gs,-15,4.83,20,1.35,1.13,.68),t.drum(vs,-15,5.96,20,.68,.63,1.61),t.drum(5487561,-15,6.59,20,1.6,.06,1.61),t.drum(qs,-15,6.65,20,.66,1.05,.29),t.drum(vs,-15,7.7,20,.37,.21,.42),We(i,-15,20,0,[[4.8,3.8],[4.6,4.24],[4.38,4.24],[4.49,4.81],[4.59,4.81],[4.55,5.06],[4.03,5.06],[4.03,4.82]],36),We(i,-15,20,0,[[1.35,4.82],[.68,5.96],[1.61,6.59],[1.61,6.65],[.66,6.65],[.29,7.7],[.42,7.91]],14),t.flush(i.scene,"Rain cistern");const s=new Float32Array(3*960),r=new re;r.setAttribute("position",new Je(s,3));const o=new Yi(r,new Jo({color:13630207,size:.105,transparent:!0,opacity:.71,depthWrite:!1}));r.boundingSphere=new ei(new U(0,3,0),6),o.position.set(-15,4,20),i.scene.add(o);let a=0;i.interact(-15,5,20,7.5,"轻触泉水",()=>(a=1,"水珠升入风中，落在铜制的莲瓣上。")),i.tick((c,l)=>{if(o.visible=i.camera.position.distanceToSquared(o.position)<200**2,!!o.visible){a=Math.max(0,a-l*.21);for(let u=0;u<960;u++){const h=(c*.86+u%80/80)%1,f=Math.floor(u/80)*Math.PI/6,d=.03+3.31*h+.031*Math.sin(u);s[u*3]=Math.sin(f)*d,s[u*3+1]=3.9-3.06*h+(8.5+9*a+.32*Math.cos(c*1.2+f))*h*(1-h)+.04*Math.sin(u*17),s[u*3+2]=Math.cos(f)*d}r.attributes.position.needsUpdate=!0}})}const Ys=15127468,Fr=16777183,mc=13015903,$u=7838587,$o=Math.PI,d0=-1.82,p0=[[-.96,.43,$u],[-.1,.73,mc],[.76,1.02,Ys],[1.88,1.29,Fr]];function px(i,t,e){const{x:n,z:s,r,rz:o}=e,a=o?4:48,c=(h,f,d)=>{if(o)return[n+(h===1||h===2?1:-1)*(r+f),d,s+(h===0||h===1?1:-1)*(o+f)];const p=h*2*$o/a;return[n+Math.sin(p)*(r+f),d,s+Math.cos(p)*(r+f)]};let l=d0,u=-1.7;for(const[h,f,d]of p0){const p=l,v=u;for(let g=0;g<a;g++){const m=(g+1)%a,x=c(g,p,f),_=c(m,p,f);t.face(Le(d,.75),c(m,p,v),c(g,p,v),x,_),t.face(Le(d,.84+.16*t.random()),x,c(g,h,f),c(m,h,f),_),f>yn&&t.face(Ys,c(g,h,yn-.25),c(m,h,yn-.25),c(m,h,f),c(g,h,f))}i.volume(n,s,2*(r+h),2*((o??r)+h),v,f,(g,m,x)=>{const _=Wo(e,g,m);if(_>=p-x&&_<=h+x)return[v,f]}),l=h,u=f}}function Yu(i,t,e,n,s,r,o,a=!1){const c=a?[[1.45,-.36],[1.45,.31],[1.15,.57],[1,.94],[.9,r],[.74,r+.21]]:[[1.45,-.36],[1.45,.31],[1.15,.57],[1,.94],[.76,r-1.02],[.93,r-.86],[.92,r-.65],[1.34,r-.36],[1.38,r]],l=[Ys,Fr,mc,Ys,Fr,$u,Fr,Ys],u=c.map(([h,f])=>[h*o,f]);for(let h=1;h<u.length;h++){const[f,d]=u[h-1],[p,v]=u[h];t.drum(l[h-1],e,s+d,n,f,v-d,p,10,h===u.length-1)}We(i,e,n,s,u,10)}function mx(i,t,e){if(e.arc===void 0)return;const n=7,s=$o/n,r=e.r+1.24,o=5.9,a=1.29;for(let c=0;c<=n;c++){const l=s*c-e.arc,[u,h]=Be(e.x,e.z,r,l);if(Yu(i,t,u,h,a,c===n?2.18:o,.47,c===n),c>=n-1)continue;const f=l+s/2,d=r*Math.sin(s/2),[p,v]=Be(e.x,e.z,r*Math.cos(s/2),f);t.arch(Ys,p,a+o,v,f,d-.38,1.55,.46,1.06,8,2.09,i),t.block(Fr,p,a+o+2.09,v,2*d+.37,.27,1.38,f,0,i),c%3===0&&(t.block($u,p,a+o+2.36,v,1.93*d,.16,1.24,f,0,i),t.ivy(p,a+o+2.46,v,f+$o,d*1.52,3))}}function gx(i,t,e,n){Yu(i,t,e+4.55,n-6.12,yn,1.62,1.09,!0);const s=-.7;for(const[r,o,a,c]of[[-4,1.04,4.72,.06],[.33,.96,3.3,-.11],[3.71,.89,2.9,.12],[5.95,1.33,.75,.16]]){const[l,u]=Be(e,n,r,s),h=yn+o-.054,f=t.axes(l,h,u,s+c),d=a/2,p=(v,g)=>f(Math.cos(v*$o/6)*o,Math.sin(v*$o/6)*o,g);for(let v=0;v<12;v++)t.face(v%2?Ys:Fr,p(v,-d),p(v+1,-d),p(v+1,d),p(v,d)),t.face(mc,p(v,d),p(v+1,d),f(0,0,d)),t.face(mc,p(v+1,-d),p(v,-d),f(0,0,-d));qo(i,l,h-o,u,o*2,o*2,a,s+c,0)}}function vx(i,t){const e=ne(1704),n=new Ci(t.material,e,t.onDetail);for(const o of Ti)px(i,n,o),mx(i,n,o);i.floor((o,a)=>{for(const c of Ti){if(Math.abs(o-c.x)>c.r+2||Math.abs(a-c.z)>(c.rz??c.r)+2)continue;const l=Wo(c,o,a);if(l>=d0){for(const[u,h]of p0)if(l<=u)return h}}});const s=ne(2718),r=(o,a,c,l)=>{const u=c>l,h=Math.max(c,l),f=Math.ceil(h/2.1),d=Math.min(c,l)/2,p=d<1,v=(g,m)=>u?[o+g,yn+.032,a+m]:[o+m,yn+.032,a+g];for(let g=0;g<f;g++){if(p&&s()<.135)continue;const m=(g/f-.5)*h,x=m+h/f,_=()=>s()**4*(p?.72:.38),y=Le(p?14534545:16176024,.79+s()*.22);n.face(y,v(m+_(),d-_()),v(x-_(),d-_()),v(x-_(),-d+_()),v(m+_(),-d+_()))}};for(const{x:o,z:a,rx:c,rz:l}of ea){const u=c-1.5,h=l-1.5;for(const f of[-1,1])r(o+f*u,a,1.44,2*h+1.44),r(o,a+f*h,2*u-1.44,1.44);if(!(c<20)){r(o,a,2*u-1.44,2.28);for(const f of[-1,1])r(o,a+f*(h+.42)/2,2.2,h-1.86);gx(i,n,o+(o<0?16:-15),a+(o<0?-16:14));for(let f=0;f<6;f++){if(o>0&&f===2)continue;const d=o-2.97,p=a+(f-2.5)*9.5,v=[18.3,16.9,2.1,15.2,1.19,12.8][f];Yu(i,n,d,p,yn,v,1.08,v<3),(f===1||f===3)&&n.ivy(d,yn+v,p+1.12,0,2.3,7.5)}}}n.flush(i.scene,"Garden porticoes and stepped cisterns"),xx(i,ne(1457))}function xx(i,t){const e=new Ki(1,0),{position:n,normal:s}=e.attributes,r=[];for(let u=0;u<n.count;u++){const h=.81+.35*n.getY(u);r.push(h,h,h*.9),s.setXYZ(u,n.getX(u),n.getY(u),n.getZ(u))}e.setAttribute("color",new Rt(r,3));const o=new sn(e,new Ue({vertexColors:!0}),2250),a=new le;let c=0;function l(u,h,f,d){d>4&&i.circle(u,h,.34,yn,yn+.64*d);for(let p=0;p<5;p++){const v=f*(p?.35+.35*t():.78);a.position.set(u+(p?.55*f*Math.sin(2.4*p):0),yn+(p?.32:.48)*d,h+(p?.55*f*Math.cos(2.4*p):0)),a.scale.set(v,d*(p?.39:.62),v),a.rotation.y=t()*6.28,a.updateMatrix(),o.setMatrixAt(c,a.matrix),o.setColorAt(c++,Le(p?3703880:5410902,.72+.53*t()))}}for(const{x:u,z:h,rx:f,rz:d}of ea){for(let p=0;p<132;p++){const v=(t()*2-1)*(f-4),g=(t()*2-1)*(d-4);if(f>20&&(Math.abs(v)<5.8||Math.abs(g)<3.6)||Ti.some(x=>Wo(x,u+v,h+g)<3.44))continue;const m=.71+t()*1.33;l(u+v,h+g,m,m*(.79+t()*.69))}if(f>20)for(const p of[-1,1])for(let v=0;v<4;v++){const g=u+3.14,m=h+p*(7.8+v*5.78);if(Ti.some(_=>Wo(_,g,m)<3.6))continue;const x=4.5+2.3*t();u<0&&p>0&&v===0?l(g,m,.87,1.12):l(g,m,1.27,x)}}o.count=c,o.castShadow=o.receiveShadow=!0,i.scene.add(o)}const m0=[{height:35,r:4.1,points:[[54,65],[78,64],[103,63],[128,60],[151,52],[175,41],[186,16],[190,-9],[188,-34],[179,-57]]},{height:58,r:3.8,points:[[34,18],[55,22],[77,20],[99,14],[118,4],[133,-11],[144,-31]]}];function _x(i,t){const e=ne(5389),n=new Ci(t.material,e,t.onDetail),s=9860177,r=15586197,o=8165452;for(const[a,{height:c,r:l,points:u}]of m0.entries()){const h=a?14270352:12098935;for(const f of[-1,1]){for(const[d,[p,v]]of u.entries()){const g=p*f,m=d===0||d===u.length-1,x=l*(m?1.28:1),_=Math.min(0,i.ground(g,v)-2),y=c+(m?5:1);n.drum(h,g,_,v,x*1.18,y-_,x*.89,12),i.circle(g,v,x*1.18,_,y);for(const[B,Y,k]of[[c-4,.99,s],[c-3,1.07,r],[y,1,s],[y+.62,1.04,r]])n.drum(k,g,B,v,x*Y,.66,x*Y,12),i.circle(g,v,x*Y,B,B+.66);if(n.drum(m?3370600:8951878,g,y+1.28,v,x*.93,m?3.8:2.15,x*.53,12),n.drum(m?12031312:9936977,g,y+(m?5.08:3.43),v,x*.53,1.8,.17,12),i.circle(g,v,x*.93,y+1.28,y+(m?6.88:5.23)),d===u.length-1)break;const[b,S]=u[d+1],A=(b-p)*f,C=S-v,w=Math.hypot(A,C),E=Math.atan2(-C*f,A*f),T=g+A/2,M=v+C/2,R=n.axes(T,0,M,E),L=w*.5-l*.59,I=Math.min(16,L*1.54),O=c-I-5.4,V=Le(h,.91+e()*.15);n.arch(V,T,O,M,E,L,I,1.5,8,12,I+3.45,i),n.arch(s,T,O,M,E,L,I,.77,8.67,12,0,i),n.arch(r,T,O,M,E,L+.77,I+.77,.46,8.45,12,0,i);for(const B of[-1,1])n.block(V,...R(B*(w/2-l*.31),O,0),l*.64,I+3.5,8,E,0,i),n.block(s,...R(B*(L+.36),3,0),.75,O-3,8.7,E,0,i),n.block(r,...R(B*(L+.77),O-.5,0),1.78,.71,9.05,E,0,i);n.block(s,...R(0,c-2,0),w,.76,9.25,E,0,i),n.block(r,...R(0,c-1.24,0),w,1.25,10.3,E,0,i),n.block(o,...R(0,c,0),w,.41,9.82,E,0,i),n.block(14007436,...R(0,c+.4,0),w,.12,3.6,E,0,i);for(const B of[-1,1])n.block(r,...R(0,c+.28,B*4.75),w,.88,.71,E,0,i);n.block(14266468,...R(0,c-5.66,0),1.43,2.6,8.92,E,0,i),d%3!==2&&n.ivy(...R((e()-.5)*w*.59,c+1.29,5.19),E,4+e()*8,5+10*e())}n.flush(i.scene,"Hanging gardens "+a+" / "+f)}}}const Ns=14393948,df=16768912,zi=2650734,Fs=7685422,pf=3157301,Ar=4.15,gc=206,g0=213.55,yx=2.49,tn=i=>Ar+yx*Math.max(0,(i-gc)/(g0-gc));function Mx(i){const t=ne(2675),e=new Ci(new Ue({vertexColors:!0,side:Se}),t);function n(h,f,d,p){const v=f-h,g=tn(f)-tn(h),m=(h+f)/2,x=.38;i.floor((y,b)=>b>=h&&b<=f&&Math.abs(y)<=d/2?tn(b):void 0),e.block(Fs,0,tn(m)-x,m,d,x-.097,v,0,g,i);const _=v/p;i.volume(0,m,d,v,tn(h)-.12,tn(f),(y,b,S)=>[Math.max(tn(h),tn(b-S))-.12,Math.min(tn(f),tn(b+S))]);for(let y=0;y<p;y++){const b=h+(y+.5)*_,S=tn(b),A=Le(y%3?11958855:12945238,.81+.26*t());e.block(A,0,S-.107,b,d,.107,_-.019,0,(_-.019)*g/v);for(const C of[-1,1]){const w=C*(d/2-.39);e.drum(pf,w,S-.022,b,.039,.028,.032,6);const E=(.05+.29*t())*(d-1.88)*C,T=(t()-.5)*_*.58,M=(R,L)=>[E+R*C,tn(b+L)+.004,b+L];e.face(Le(A,.72),M(0,T),M(.36,T+.017),M(.94,T),M(.42,T-.011))}}for(const y of[-1,1])e.block(pf,y*(d/2-.56),tn(m)-.73,m,.32,.36,v,0,g,i),e.block(zi,y*(d/2-.07),tn(m)-.21,m,.16,.268,v,0,g,i)}n(187,198,8,21),n(198,gc,10.8,15),n(gc,g0,2.83,17);for(const h of[-1,1])e.block(Fs,h*3.38,-2.45,204,.55,6.28,.58,0,0,i),e.block(Fs,h*3.38,.43,201.36,.38,.46,5.4,0,-5.22,i),e.block(Fs,h*.84,.16,206,.35,3.64,.38,0,0,i),e.block(Fs,h*.84,2.63,208.7,.32,.39,5.42,0,4.38,i);const s=new Xe({vertexColors:!0}),r=new Ci(s,t);function o(h,f,d){const p=tn(f),v=(g,m,x,_,y=m,b=e)=>{b.drum(_,h,p+g,f,m,x,y,12),i.circle(h,f,Math.max(m,y),p+g,p+g+x)};v(-.17,.25,.3,zi),v(.12,.174,1.25,Fs);for(const g of[.21,.88,1,1.12])v(g,.189,.079,g===.21?Ns:15121529);if(v(1.32,.237,.125,Ns),d){v(1.43,.143,.42,zi),v(1.82,.326,.161,Ns,.251),v(1.976,.235,.524,16770210,.293,r);for(const g of[-1,1])for(const m of[-1,1])e.block(zi,h+.181*g,p+1.94,f+.181*m,.054,.62,.054,0,0,i);v(2.49,.397,.245,zi,.121),v(2.73,.096,.157,df,.047)}else v(1.435,.196,.104,zi,.107)}function a(h,f,d){const p=v=>tn(f+v*(d-f))+1.084-.28*Math.sin(Math.PI*v);for(let v=0;v<8;v++){const g=p(v/8),m=p((v+1)/8);e.block(12750419,h,(g+m)/2-.053,f+(v+.5)*(d-f)/8,.108,.106,(d-f)/8,0,m-g,i)}}for(const h of[-1,1]){for(const[d,p]of[[3.64,[188.8,193,197.2]],[5,[198.5,202,205.5]],[1.31,[206.24,209.43,213.22]]])p.forEach((v,g)=>{o(d*h,v,v===193||v===205.5),g&&a(d*h,p[g-1],v)});const f=h*3.54;for(let d=0;d<(h>0?2:1);d++){const p=199.53+d*1.44;e.block(11100468,f,Ar,p,1.28,1.19,1.22,0,0,i);for(const v of[-1,1])e.block(zi,f+v*.416,Ar,p,.114,1.208,1.25,0,0,i),e.block(Fs,f,Ar+.54+v*.48,p,1.31,.15,1.257,0,0,i)}e.block(Ns,h*.85,Ar-.016,205.815,1.12,.053,.281,0,0,i)}const c=213.22,l=tn(c)+.96;e.block(zi,0,l,c,2.62,.125,.116,0,0,i);for(const h of[-1.05,0,1.05])e.block(Ns,h,l-.018,c,.19,.161,.153,0,0,i);const u=(h,f,d)=>[h*Math.sin(f),Ar+d,193+h*Math.cos(f)];for(let h=0;h<48;h++){const f=h*Math.PI/24,d=f+Math.PI/24;e.face(zi,u(0,f,.009),u(1.21,f,.009),u(1.21,d,.009)),e.face(Ns,u(1.21,f,.009),u(1.31,f,.009),u(1.31,d,.009),u(1.21,d,.009))}for(let h=0;h<8;h++){const f=h*Math.PI/4,d=u(h%2?.66:1.1,f,.019);e.face(df,u(0,f,.019),u(.27,f-.39,.019),d),e.face(Ns,u(0,f,.019),d,u(.27,f+.39,.019))}e.flush(i.scene,"South quay • boarding ramp"),r.flush(i.scene,"South quay • navigation lamps",!1),i.tick(()=>s.color.setScalar(1+xt(0,1,i.night)*.37))}const Mn=15386519,Qn=10191721,Fe=16772544,ju=3508612,Pn=15313999,Sx=7116868,Rn=Math.PI,Js=Rn*2;function Qs(i,t,e,n,s,r,o=16,a){a&&We(a,e,n,s,r,o);for(let c=1;c<r.length;c++){const[l,u]=r[c-1],[h,f]=r[c];i.drum(t,e,s+u,n,l,f-u,h,o,c===r.length-1)}}function rc(i,t,e,n,s,r,o,a=!1){t.block(Qn,e,n-.3,s,r*3,.65,r*3,0,0,i),Qs(t,Fe,e,s,n,[[1.46*r,.35],[1.45*r,.61],[1.12*r,.87],[r,1],[.8*r,o-1.1]],12,i),t.drum(Pn,e,n+.9,s,r*1.06,.17),i.circle(e,s,r*1.06,n+.9,n+1.07),a?(t.drum(Qn,e,n+o-1.11,s,.81*r,.4,.64*r),i.circle(e,s,.81*r,n+o-1.11,n+o-.71),t.ivy(e,n+o-.65,s+.68*r,0,r*1.4,o*.54)):(Qs(t,Fe,e,s,n+o,[[.84*r,-1.12],[.84*r,-.8],[1.25*r,-.43],[1.29*r,-.18]],16,i),t.drum(Pn,e,n+o-.89,s,r*.92,.17),i.circle(e,s,r*.92,n+o-.89,n+o-.72),t.block(Mn,e,n+o-.19,s,2.56*r,.3,2.56*r,0,0,i))}function v0(i,t,e,n,s,r,o,a){const c=Le(ju,.68+.58*t.random()),l=[[1,0],[.95,.14],[.83,.39],[.66,.59],[.4,.78],[.16,.9],[.07,1]];We(i,e,s,n,l.map(([h,f])=>[r*h+.07,o*f]),a,Rn/a);const u=(h,f,d)=>{const[p,v]=l[f],[g,m]=Be(e,s,r*p+d,h);return[g,n+o*v,m]};for(let h=0;h<a;h++){const f=h*Js/a,d=(h+1)*Js/a,p=Le(c,.88+t.random()*.21);for(let v=1;v<l.length;v++)t.face(Le(p,.84+.06*v),u(f,v-1,0),u(d,v-1,0),u(d,v,0),u(f,v,0)),h%2===0&&t.face(Pn,u(f-.014,v-1,.07),u(f+.014,v-1,.07),u(f+.014,v,.07),u(f-.014,v,.07))}t.drum(Pn,e,n-.15,s,r*1.02,.42,r,a,!1),i.circle(e,s,r*1.02,n-.15,n+.27),Qs(t,Pn,e,s,n+o,[[.1*r,-.07*o],[.1*r,.01*o],[.044*r,.045*o],[.044*r,.15*o],[.075*r,.18*o],[.045*r,.23*o],[.006*r,.48*o]],10,i)}function vc(i,t,e,n,s,r,o,a,c){const l=o*Math.cos(Rn/c),u=Math.min(a*.31,o*Math.sin(Rn/c)*.5),h=(l+.307)/Math.cos(Rn/c),f=(l+.197)/Math.cos(Rn/c);We(i,n,r,s,[[h,-.21],[h,.01],[f,.01],[f,a+.18]],c);for(let d=0;d<c;d++){const p=d*Js/c,[v,g]=Be(n,r,l+.032,p),m=t.axes(v,s,g,p),x=a-u;e.face(1782330,m(-u,0,0),m(u,0,0),m(u,x,0),m(-u,x,0));for(let _=0;_<6;_++){const y=b=>m(u*Math.sin(b*Rn/6),x+u*Math.cos(b*Rn/6),0);e.face(1782330,m(0,x,0),y(_-3),y(_-2))}t.block(Fe,v,s-.21,g,u*2.7,.22,.55,p),t.arch(Fe,v,s+x,g,p,u,u,.18,.33,6);for(const _ of[-1,1])t.block(Qn,...m(_*(u+.085),0,0),.17,x,.3,p);d%3===0&&t.block(Pn,v,s,g,.13,a,.17,p)}}function bx(i,t,e,n,s,r,o,a,c=!1){const l=i.ground(s,r),u=l+a,h=o>13?20:12,f=Le(t.random()>.5?Mn:Fe,.89+.23*t.random());Qs(t,f,s,r,l,[[o*1.12,-10],[o*1.1,.19*a],[o,.24*a],[o,.62*a],[.91*o,.69*a],[.91*o,a]],h,i),t.drum(Qn,s,l+a*.22,r,o*1.09,.68,o*1.06,h,!1),t.drum(Pn,s,l+a*.65,r,o*.99,.51,o*.99,h,!1),We(i,s,r,l+a*.22,[[o*1.09,0],[o*1.06,.68]],h),We(i,s,r,l+a*.65,[[o*.99,0],[o*.99,.51]],h),vc(i,e,n,s,l+a*.34,r,o,Math.min(10,a*.2),h),vc(i,e,n,s,l+a*.77,r,.91*o,Math.min(8,a*.15),h);for(let d=0;d<h;d+=2){const p=(d+.5)*Js/h,[v,g]=Be(s,r,o*.99,p);t.drum(Mn,v,l-6,g,o*.14,6+a*.61,o*.094,8),t.drum(Fe,v,l+a*.61,g,o*.118,1,o*.075,8),We(i,v,g,l,[[o*.14,-6],[o*.094,a*.61],[o*.118,a*.61],[o*.075,a*.61+1]],8),t.random()<.6&&t.ivy(v,l+a*.62,g,p,o*.46,a*.3),c&&d%3&&t.block(Mn,v,u,g,o*.35,2+t.random()*5,o*.32,p,0,i)}t.drum(Qn,s,u-1.7,r,o*.92,.45,o*.96,h,!1),t.drum(Fe,s,u-1.25,r,o*.96,1.25,o*1.02,h),We(i,s,r,u,[[o*.92,-1.7],[o*.96,-1.25],[o*1.02,0]],h),c?(t.drum(Sx,s,u,r,o,.52,.92*o,h),i.circle(s,r,o,u,u+.52),t.ivy(s,u+.5,r+o,0,o*.9,a*.41)):v0(i,t,s,u,r,o*.98,o*(.7+t.random()*.63),h)}function wx(i,t,e){const r=26*Math.tan(Rn/16);t.drum(Qn,0,3.91,-24,28,.21,28,48),t.drum(Mn,0,4.12,-24,27,.08,27,48),i.circle(0,-24,28,3.91,4.12),i.circle(0,-24,27,4.12,4.2),i.floor((o,a)=>Math.hypot(o,a+24)<27?4.2:void 0);for(let o=0;o<16;o++){const a=o*Js/16,[c,l]=Be(0,-24,26,a),u=t.axes(c,4,l,a),h=o%8===0,f=h?4.25:3.18,d=h?0:3.8;d&&(t.block(Mn,c,4,l,r*2,d,2.25,a,0,i),t.block(Fe,c,4+d-.27,l,r*2,.4,2.9,a,0,i));for(const g of[-1,1]){const m=(r+f)*.5*g;t.block(Fe,...u(m,d,0),r-f+.44,21-d,2.2,a,0,i),h&&t.block(Qn,...u(m,1,0),r-f+.47,1,2.34,a,0,i)}t.arch(Mn,c,18,l,a,f,5.8,1,2.2,14,7,i),t.arch(Fe,c,18,l,a,f,5.8,.58,3,14,0,i),t.arch(Pn,c,18,l,a,f+.23,6.03,.12,3.08,16,0,i),t.block(Fe,c,25,l,r*2+.45,1.2,3.6,a,0,i),t.block(Pn,c,26.2,l,r*2+.45,.39,3.81,a,0,i),t.block(Mn,c,26.59,l,r*2+.45,2.5,3.25,a,0,i);const[p,v]=Be(0,-24,27.63,a+Rn/16);rc(i,t,p,4,v,1.26,14),o%3!==0&&t.ivy(p,26.6,v,a+Rn/16,4.7,7+t.random()*7)}Qs(t,Fe,0,-24,29,[[28.6,0],[28.6,.7],[26,1.1],[25.9,3],[23.3,5],[23.3,12],[22,13]],32,i),vc(i,t,e,0,34.8,-24,23.3,4.7,32),t.drum(Pn,0,41.2,-24,23.4,.63,23.45,32,!1),t.drum(ju,0,41.83,-24,23.55,5,18.2,32,!1),t.drum(Fe,0,46.83,-24,18.55,15,18.55,24),vc(i,t,e,0,49,-24,18.55,10.5,24),t.drum(Qn,0,61,-24,18.91,.7,19.2,32,!1),t.drum(Fe,0,61.7,-24,19.2,1.5,19.9,32),We(i,0,-24,0,[[23.4,41.2],[23.55,41.83],[18.2,46.83]],32),We(i,0,-24,0,[[18.55,46.83],[18.55,61.83]],24),We(i,0,-24,0,[[18.91,61],[19.2,61.7],[19.9,63.2]],32),v0(i,t,0,63.2,-24,19.55,19,32),t.flush(i.scene,"Observatory · arcaded hall")}function Ex(i,t){const e=s=>4.15+(s>35&&s<117?4.5*Math.sin((s-35)*Rn/82):0),n=(s,r,o)=>{const a=(r-s)/o;(r<=35||s>=117)&&i.box(0,(s+r)/2,8,r-s,2.6050000000000004,4.15);for(let c=0;c<o;c++){const l=s+a*(c+.5),u=e(l),h=e(l+a/2)-e(l-a/2),f=l>35&&l<117;t.block(Qn,0,u-(f?1:1.5)-.045,l,f?10.24:8,f?1:1.5,a+.005,0,h);const d=c%2?5:4,p=f?9:7.85;for(let v=0;v<d;v++){const g=(v-(d-1)/2)*p/d;t.block(Le(Mn,.8+t.random()*.36),g,u-.18,l,p/d-.028,.18,a-.032,0,h)}if(f)for(const v of[-1,1])t.block(Qn,v*4.83,u-.18,l,.65,.47,a,0,h),t.block(Fe,v*4.83,u+.85,l,.52,.18,a,0,h),t.block(Mn,v*4.83,u+.22,l,.31,.68,.36)}};n(-89,-50,23),n(2.5,35,19),n(35,117,50),n(117,187,41),i.floor((s,r)=>Math.abs(s)<(r>=35&&r<=117?5.12:4)&&r>=-89&&r<=187?e(r):void 0),i.volume(0,76,10.24,82,3.1,8.65,(s,r,o)=>{const a=e(r);return[a-1.05-.18*o,a]});for(const s of[-1,1])i.volume(s*4.83,76,.65,82,3.97,9.68,(r,o,a)=>{const c=e(o);return[c-.18-.18*a,c+1.03+.18*a]});for(let s=0;s<=5;s++){const r=35+16.4*s;t.block(Qn,0,-4,r,10.52,e(r)+3.2,2.6,0,0,i);for(const c of[-1,1]){const l=c*4.84;t.drum(Mn,l,-4,r,1.7,e(r)+3.48,1,10),We(i,l,r,0,[[1.7,-4],[1,e(r)-.52]],10),Qs(t,Fe,l,r,e(r),[[1.17,-.55],[1.17,-.21],[.58,.03],[.48,1.33],[.63,1.37],[.58,1.57],[.07,1.92]],8,i)}if(s===5)continue;const o=e(r+8.2),a=c=>e(r+8.2-c)-o;t.arch(Mn,0,-.19,r+8.2,Rn*.5,6.95,o-1.46,.67,9.7,18,o-.81,i,a),t.arch(Fe,0,-.19,r+8.2,Rn*.5,6.87,o-1.55,.59,10.18,18,0,i,a)}t.flush(i.scene,"Sun bridge and pilgrim path")}function Tx(i,t){const s=i.ground(-6,153);Qs(t,Mn,-6,153,s,[[1.09,-.2],[1.09,.23],[.8,.43],[.63,1.54],[.93,1.61],[.87,1.82]],8),t.drum(Pn,-6,s+1.5,153,.86,.13,.86,12);const r=t.axes(-6,s+2.88,153,.6);for(const o of[-1,1])for(let a=0;a<6;a++){const c=r(o*.26,-.92+a*.17,0),l=r(o*(1.31+a*.11),-.59+a*.29,.11),u=r(o*(1.51+a*.12),-.49+a*.31,.06),h=r(o*.25,-.58+a*.17,0),f=r(o*.93,-.58+a*.22,.23);t.face(Fe,c,f,h),t.face(Mn,c,l,u,f),t.face(Fe,f,u,h)}for(let o=0;o<40;o++){const a=(c,l,u)=>r(l*Math.cos(c*Js/40),l*Math.sin(c*Js/40),u);t.face(Qn,a(o,.92,-.22),a(o,.92,.22),a(o+1,.92,.22),a(o+1,.92,-.22));for(const c of[-1,1])t.face(Pn,a(o,.92,c*.22),a(o,.8,c*.235),a(o+1,.8,c*.235),a(o+1,.92,c*.22)),t.face(ju,a(o,.8,c*.23),r(0,0,c*.23),a(o+1,.8,c*.23)),o%5===0&&(t.face(Pn,a(o-1.2,.29,c*.24),a(o,.72,c*.24),a(o+1.2,.29,c*.24)),t.face(Fe,a(o,.22,c*.24),r(0,0,c*.46),a(o+5,.22,c*.24)))}i.circle(-6,153,1.09,s,s+1.82),qo(i,-6,s+1.84,153,4.22,2.1,.53,.6,0),i.circle(-6,153,.47,s+2.64,s+3.12),i.interact(-6,s+2,153,5,"端详日轮石像",()=>"八根金色指针，朝向同一片天空。")}function Ax(i,t){for(const e of[-1,1]){const n=6.32*e;rc(i,t,n,4,145,1.47,11);for(let s=0;s<7;s++){const r=120+s*9;if(Math.abs(r-145)<4||s===5)continue;const o=e*(7.5+t.random()*1.7),a=4+t.random()*11;rc(i,t,o,4,r,1,a,s%3!==0)}for(let s=0;s<4;s++){const r=8+s*7;s===2||s===1&&e<0||rc(i,t,e*6,4,r,.78,8,s===3)}}t.arch(Mn,0,15,145,0,5.1,5.1,2.39,2.7,19,0,i),t.arch(Fe,0,15,145,0,5.06,5.06,.31,3.03,19,0,i),t.arch(Pn,0,15,145,0,5.97,5.97,.18,2.92,19,0,i),t.ivy(-5.2,20.2,146.6,0,2.73,6.6),t.ivy(6.2,18,146.54,0,2.52,4.9),t.ivy(-6.32,15,146.95,0,2.38,5.3),t.ivy(6.32,15,146.95,0,2.54,3.6),t.block(Fe,0,19.45,145,1.59,3.5,3.22,0,0,i),Tx(i,t),i.interact(0,5,145,6,"读石门铭文",()=>"越过五道拱影，沿着风声寻到蓝色的心脏。"),t.flush(i.scene,"Gate of the winds")}function Cx(i){const t=ne(23741),e=(l,u=68)=>{l.geometry.computeBoundingSphere();const h=l.geometry.boundingSphere;i.tick(()=>{const f=h.radius+u+i.quality*74;l.visible=i.camera.position.distanceToSquared(h.center)<f*f})},n=new Ci(rx(t),t,e),s=new Ci(n.material,t),r=new Ue({vertexColors:!0,side:Se}),o=new Ci(r,t);Ex(i,n),Ax(i,n),wx(i,n,o);const a=[[[-39,-15,13,47],[-35,-47,11,57],[-65,-38,14,38],[-84,-12,11,28],[-58,5,12,26]],[[38,-15,12,43],[35,-45,11,38],[60,-34,14,48],[59,0,9,35],[78,-8,10,25]],[[-92,-65,15,69],[-72,-79,9,46],[-115,-60,10,43],[-138,-32,13,29],[-132,-9,8,21]],[[89,-88,15,30],[120,-94,10,56],[135,-81,7,34],[146,-16,13,38],[164,4,8,22]],[[-67,43,8,38],[-85,39,9,19],[-107,35,12,34],[-126,37,7,41],[-145,28,7,23]],[[82,39,10,33],[126,30,11,31],[107,40,9,31],[99,32,7,42],[146,26,9,24]],[[-88,-127,12,42],[-58,-140,15,27],[42,-150,9,41],[66,-145,12,32],[78,-125,7,19]]];for(const[l,u]of a.entries()){for(const[f,d,p,v]of u)i.wet(f,d,p)||bx(i,n,s,o,f,d,p,v,v<25);n.flush(i.scene,"Wind towers "+l);const h=s.flush(i.scene,"Carved window surrounds "+l,!1);e(h,110)}o.flush(i.scene,"Celestial windows",!1);const c=ux(i,n);return vx(i,n),_x(i,n),hx(i,n),dx(i,n),Mx(i),i.tick(()=>r.emissive.setHex(16759370).multiplyScalar(i.night*1.28)),c}class Ec extends te{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new xn;const n=this,s=e.color!==void 0?new ut(e.color):new ut(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Ec.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,u=new _i,h=new U,f=new U,d=new U,p=new ce,v=new U(0,0,-1),g=new me,m=new U,x=new U,_=new me,y=new ce,b=this.camera,S=new hi(r,o,{samples:l,type:tr}),A=new Ae({name:c.name!==void 0?c.name:"unspecified",uniforms:Pu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=S.texture,A.uniforms.color.value=s,A.uniforms.textureMatrix.value=y,this.material=A,this.onBeforeRender=function(C,w,E){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(E.matrixWorld),p.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),m.subVectors(f,d),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(f),p.extractRotation(E.matrixWorld),v.set(0,0,-1),v.applyMatrix4(p),v.add(d),x.subVectors(f,v),x.reflect(h).negate(),x.add(f),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(p),b.up.reflect(h),b.lookAt(x),b.far=E.far,b.updateMatrixWorld(),b.projectionMatrix.copy(E.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(b.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const M=b.projectionMatrix;_.x=(Math.sign(g.x)+M.elements[8])/M.elements[0],_.y=(Math.sign(g.y)+M.elements[9])/M.elements[5],_.z=-1,_.w=(1+M.elements[10])/M.elements[14],g.multiplyScalar(2/g.dot(_)),M.elements[2]=g.x,M.elements[6]=g.y,M.elements[10]=g.z+1-a,M.elements[14]=g.w,n.visible=!1;const R=C.getRenderTarget(),L=C.xr.enabled,I=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(w,b),C.xr.enabled=L,C.shadowMap.autoUpdate=I,C.setRenderTarget(R);const O=E.viewport;O!==void 0&&C.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}}Ec.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Rx(i){const t=ne(9217),e={clock:{value:0},light:{value:i.waterTint}},n=new Ae({uniforms:e,side:Se,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`varying vec2 coord;
    uniform float clock;
    void main(){
      coord=uv;
      vec3 p=position;
      p.x+=.25*sin(uv.y*34.+clock*2.)*uv.y;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec2 coord;
    uniform vec3 light;uniform float clock;
    float hash(vec2 p){ return fract(52.982*fract(dot(p,vec2(.06711056,.00583715)))); }
    float noise(vec2 p) {
      vec2 i=floor(p), f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      float t=clock;
      float u=coord.x;
      float v=coord.y;
      vec2 p=vec2(u*27.+v*sin(v*15.+t),sqrt(v)*20.-t*2.25);
      float f=noise(p)*.55+.29*noise(2.3*p)+.16*noise(6.*p);
      float a=smoothstep(.04,.49,f-v*.27)*(1.-smoothstep(.38,1.,v))*smoothstep(0.,.15,min(u,1.-u));
      vec3 c=mix(vec3(.09,.48,.65),vec3(1.),smoothstep(.25,.85,f+v*.34));
      gl_FragColor=vec4(c*light,a*(.82-v*.35));
      #include <colorspace_fragment>
    }`}),s=[],r=[];for(const u of qi){for(let h=0;h<4;h++){const f=new hn(1,1,22,62),d=f.attributes.position;for(let p=0;p<d.count;p++){const v=f.attributes.uv.getX(p)-.5,g=f.attributes.uv.getY(p),m=2+g*(36+4*h)+h*.48-4*(1-xt(0,.19,g))+g*F(6*v+h),x=v*u.width*(1.02+g*.64+.023*F(58*g+h))+.34*F(15*v+h)+.22*h,_=.19-g*g*(220+18*h)+.12*Q(25*v+h);d.setXYZ(p,u.x+u.ux*m-u.uz*x,_,u.z+u.uz*m+u.ux*x)}s.push(f)}for(let h=0;h<620;h++)r.push(u.x,t(),u.z,u.ux,u.uz,(t()-.5)*u.width)}const o=new te(wc(s),n);o.renderOrder=1,i.scene.add(o);const a=new re,c=new qf(new Float32Array(r),6);a.setAttribute("position",new qr(c,3,0)),a.setAttribute("direction",new qr(c,3,3)),a.boundingSphere=new ei(new U(0,-95,0),324);const l=new Yi(a,new Ae({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`uniform float clock;varying float haze;attribute vec3 direction;
    void main(){
      vec3 p=position;
      float f=fract(p.y+clock*.127);
      float d=f*f;
      float spread=direction.z*(1.32+2.8*d)+sin(p.y*381.)*6.*f;
      p.xz+=direction.xy*(2.+f*46.+8.*sin(p.y*173.))+vec2(-direction.y,direction.x)*spread;
      p.y=-205.*d;
      haze=smoothstep(.0,.5,d)*(1.-smoothstep(.52,1.,d));
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp((500.+9000.*haze)/max(1.,-mv.z),1.,85.);
    }`,fragmentShader:`uniform vec3 light;varying float haze;
    void main(){
      gl_FragColor=vec4(vec3(.78,.94,1.)*light,(1.-smoothstep(0.,.5,length(gl_PointCoord-.5)))*(.18-.15*haze));
      #include <colorspace_fragment>
    }`}));i.scene.add(l),i.tick(u=>{e.clock.value=u,l.visible=i.quality!==0})}function Px(i){Rx(i);const t=[new hn(118,82,80,60).translate(0,-76,0)],e=t[0].attributes.position.count;for(const{x,z:_,r:y,rz:b}of Ti)t.push(new hn(2*y,2*(b??y),16,16).translate(x,-_,0));const n=t.reduce((x,_)=>x+_.attributes.position.count,0);for(const x of qi){const _=new hn(1,1,8,96),y=_.attributes.position;for(let b=0;b<y.count;b++){const S=_.attributes.uv.getX(b)-.5,A=_.attributes.uv.getY(b),[C,w]=x.point(A),E=S*(x.width+2);y.setXYZ(b,C-x.uz*E,-w-x.ux*E,0)}t.push(_)}const s=wc(t),r=s.attributes.position,o=Array.from({length:r.count},(x,_)=>{const y=rn(-$r(r.getX(_),-r.getY(_))/7);return _>=e&&_<n?-.78-.22*y:y});s.setAttribute("depth",new Rt(o,1));const a=new Ec(s,{textureWidth:512,textureHeight:320,multisample:0,clipBias:.002,shader:{name:"Rain glass",uniforms:{tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null},clock:{value:0},light:{value:new ut},useMap:{value:0},rings:{value:Array.from({length:4},()=>new U(0,0,-5))}},vertexShader:`attribute float depth;
      uniform mat4 textureMatrix; uniform float clock;
      varying vec4 vUv;varying vec3 world;varying float level;
      void main(){
        vec3 p=position;
        level=depth;
        p.z=.065+(sin(p.x*2.+p.y+clock*1.7)*.04+cos(p.y*1.2+clock)*.032)*(level<0.?.32:1.);
        vUv=textureMatrix*vec4(p,1.);
        world=(modelMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`uniform sampler2D tDiffuse;
      uniform vec3 rings[4];
      uniform float clock,useMap;uniform vec3 light;
      varying vec4 vUv;varying vec3 world;varying float level;
      void main(){
        vec2 p=world.xz;
        float wave=sin(p.x*2.51+p.y*4.+clock)+sin(p.x*.7-p.y*3.87-clock*1.17)+cos(p.y*7.+clock+sin(p.x+.5*clock));
        float wake=0.;
        for(int i=0;i<4;i++){
          float age=clock-rings[i].z;
          if(age<1.8){
            float d=length(p-rings[i].xy)-.16-1.69*age;
            wake+=exp(-abs(d)*4.)*cos(d*25.)*(1.-age/1.8);
          }
        }
        wave+=wake*3.;
        vec3 eye=normalize(cameraPosition-world);
        float fresnel=pow(1.-max(0.,eye.y),3.);
        bool sheltered=level<0.;
        float depth=abs(level);
        vec3 tint=sheltered?mix(vec3(.021,.29,.31),vec3(.009,.079,.16),smoothstep(.78,1.,depth)):
          mix(vec3(.25,.88,.71),vec3(.012,.30,.43),smoothstep(0.,.91,depth));
        vec3 reflection=vec3(.51,.81,1.)*light;
        if(useMap>.5)reflection=texture2D(tDiffuse,vUv.xy/vUv.w+vec2(.009,.015)*wave).rgb;
        vec3 c=mix(tint*light,reflection,(sheltered?.054:.15)+.64*fresnel);
        c+=light*((sheltered?.01:.045)*wave+.83*smoothstep(2.63,2.96,wave)+.22*(1.-smoothstep(.0,.08,depth))+.19*max(0.,wake));
        gl_FragColor=vec4(c,.68+.22*depth);
        #include <colorspace_fragment>
      }`}});a.rotation.x=-mt*.5;const c=a.material;c.transparent=!0,c.depthWrite=!1;const l=a.onBeforeRender.bind(a);let u=1e3;a.onBeforeRender=(...x)=>{c.uniforms.useMap.value&&u>1/(i.quality===2?24:10)&&(l(...x),u=0)},i.scene.add(a),i.volume(0,0,520,520,-3,.14,(x,_,y)=>{if(!($r(x,_)>y+.18||i.ground(x,_)===-1e3))return[-3,.14]});const h=new U(0,0,76),f=c.uniforms.rings.value;let d=0;i.tick((x,_)=>{const y=i.player,b=f[d];y.y>=0&&y.y<.42&&x-b.z>.19&&Math.hypot(y.x-b.x,y.z-b.y)>.72&&i.wet(y.x,y.z)&&(d=(d+1)%f.length,f[d].set(y.x,y.z,x)),u+=_;const S=i.camera.position;c.uniforms.useMap.value=Number(i.quality>0&&(S.distanceTo(h)<94||Ti.some(A=>(S.x-A.x)**2+S.y**2+(S.z-A.z)**2<2500))),c.uniforms.clock.value=x,c.uniforms.light.value.copy(i.waterTint)});const p=ne(800),v=new le,g=new sn(new Ki(1),new Ue,235),m=new sn(new Mc(1,13,.23,mt*1.86),new Ue({side:Se}),88+8*Ti.length);for(const x of[g,m]){const _=x===g;for(let y=0;y<x.count;y++){if(!_&&y>=88){const E=Math.floor((y-88)/8),T=Ti[E],M=2.4*E+.78*p(),R=.48+.19*p();v.position.set(T.x+T.r*R*Q(M),.151+.002*(y%8),T.z+(T.rz??T.r)*R*F(M)),v.rotation.set(-mt/2,0,M*4),v.scale.setScalar(.18+.28*p()),v.updateMatrix(),x.setMatrixAt(y,v.matrix),x.setColorAt(y,new ut(8895573).multiplyScalar(.65+.69*p()));continue}const b=p()*mt*2,S=.79+p()*(_?.29:.116),A=52*S*Q(b),C=76+35*S*F(b),w=_?.24+p()*1.11:.12+p()*.32;v.position.set(A,_?i.ground(A,C)-w*.32:.154,C),v.rotation.set(_?p():-mt/2,0,b),v.scale.set(w,w*.81,w*.76),v.updateMatrix(),x.setMatrixAt(y,v.matrix),x.setColorAt(y,new ut(_?9009491:8302148).multiplyScalar(.5+.6*p()))}x.receiveShadow=!0,i.scene.add(x)}return i.collider.instances(g),i.interact(0,9,76,7,"俯瞰湖心",()=>"风推着涟漪，湖水沿三道溪流，从云间落下。"),()=>a.dispose()}const x0={text:"那一夜，希达从飞艇上坠落。黑暗里，一点蓝光托住了她。"},_0={text:"矿镇的少年巴鲁，接住了从天而降的女孩。"},y0={text:"那是父亲拍下的拉普达。巴鲁想亲眼看看，云上那座城。"},M0={text:"矿石回应着飞行石的光。可走出矿井，军队已经等在了那里。"},S0={text:"为了救回困在要塞的希达，巴鲁登上了朵拉的飞艇。"},b0={text:"机器人护住了希达。巴鲁救出了她，飞行石却落在了穆斯卡手中。"},w0={text:"风暴扯断了缆绳。穿过云墙，滑翔机落在一片柔软的草地上。"},E0={text:"园丁移开滑翔机，露出几朵小花。拉普达已经很久没有访客了。"},T0={text:"园丁递来一朵白花，领着他们走向树荫下的墓碑。"},A0={text:"白花刚刚放下，远处传来一声巨响。军队登岛，朵拉他们被俘了。"},C0={text:"巴鲁解开了绳索。此时，穆斯卡已经把希达带进了城的深处。"},R0={text:"希达抢回飞行石，交给巴鲁。两个人决定，一起念出最后的咒语。"},P0={text:"一道白光过后，城的下层崩塌了。大树的根须，护住了两个孩子。"},L0={text:"滑翔机掠过栈桥。他们向朵拉挥手，身后的庭园越升越高。"},D0={opening:x0,gem:_0,photo:y0,ore:M0,ship:S0,signal:b0,storm:w0,glider:E0,keeper:T0,grave:A0,rescue:C0,heart:R0,roots:P0,farewell:L0},Lx=Object.freeze(Object.defineProperty({__proto__:null,default:D0,farewell:L0,gem:_0,glider:E0,grave:A0,heart:R0,keeper:T0,opening:x0,ore:M0,photo:y0,rescue:C0,roots:P0,ship:S0,signal:b0,storm:w0},Symbol.toStringTag,{value:"Module"})),cu=["从天而降的少女","要塞与风暴","云上的庭园","最后的咒语"],Zu=i=>"第"+"一二三四"[i]+"章";function En(i,t,e,n=t,s=e-6){return{name:i,x:t,z:e,look:{x:n,z:s}}}const Yr=En("南岸栈桥",0,185.6,0,193),Va=[En("南庭花园",0,178),En("日轮石门",0,149),En("湖心长桥",0,80),En("园丁庭院",1.7,26.5,9,23),En("白石喷泉",-10,24,-15,20),En("穹顶大厅",0,-23),En("生命之树",0,-71,0,-90),En("西庭水院",-115,103,-100,119),En("东庭水院",123,98,108,83),Yr];function zn(i,t,e,n,s,r,o=0,a=3){return{id:i,title:t,guide:e,result:Lx[i].text,x:n,z:s,radius:r,landing:En(t,n+o,s+a,n,s)}}const lu=zn("ship","登上朵拉的飞艇","回到石路，向南走到岛边的木栈桥",0,193,7.8,0,Yr.z-193),Cr=zn("roots","一同念出咒语","绕开晶体基座，从北门走向大树",0,-76,6.8,0,4.4),xs=zn("farewell","让滑翔机起飞","去南岸栈桥，找到航灯旁的滑翔机",0,200,9.7,0,-9),js=[[zn("gem","拾起飞行石","沿石路向北，寻找左侧的蓝光",-1.9,163,4.6,1,3.6),zn("photo","查看巴鲁的旧照片","向西走，在花丛里寻找相框",-20,161,4.7,3.65,1.7),zn("ore","点亮矿石","回到石路，去石门东边找矿石",16,151,4.7,-3,2.3)],[lu,zn("signal","循光营救希达","向北穿过石门，触碰长桥左侧的蓝色光柱",-2.5,110,4.8,1.6,3.3),zn("storm","穿过龙之巢","沿桥向北走穿三道风环，也可以飞过",0,96,3.2)],[zn("glider","移开滑翔机","过桥左转，沿湖岸找滑翔机",-17,31,5,1.5,4),zn("keeper","接过园丁的花","从喷泉南侧向东，去找园丁",9,23,7.6,-6,3),zn("grave","在碑前献花","绕到喷泉西北侧，在碑前献花",-23,11.5,4.6,2,3.2)],[zn("rescue","解开绳结","穿过柱廊，到大厅东侧解开绳结",17,11.5,4.6,-1.5,3.5),zn("heart","夺回飞行石","向西回到正门，进大厅找蓝色晶体",0,-30,7.9,0,6.5),Cr,xs]],oc=[96,76,55],fs=js.flat(),mf="sky.journey.v1";class Dx{index=0;wind=0;tracking=!1;constructor(){try{const t=JSON.parse(localStorage.getItem(mf)??"null");Number.isInteger(t?.index)&&t.index>=0&&t.index<=fs.length&&(this.index=t.index),fs[this.index]?.id==="storm"&&Number.isInteger(t.wind)&&t.wind>=0&&t.wind<oc.length&&(this.wind=t.wind)}catch{}}get done(){return this.index>=fs.length}get chapter(){return this.done?3:js.findIndex(t=>t.includes(fs[this.index]))}get part(){return this.done?js[3].length:js[this.chapter].indexOf(fs[this.index])+1}get current(){const t=fs[this.index];if(t?.id!=="storm")return t;const e=oc[this.wind];return{...t,z:e,landing:En("第"+(this.wind+1)+"道风环",0,e+6,0,e)}}get target(){return this.tracking?this.current:void 0}get label(){return Zu(this.chapter)+" · "+cu[this.chapter]}save(){try{localStorage.setItem(mf,JSON.stringify({index:this.index,wind:this.wind}))}catch{}}restart(){this.index=this.wind=0,this.tracking=!0,this.save()}complete(){const t=this.target;t&&(t.id==="storm"&&this.wind<oc.length-1?this.wind++:(this.index++,this.wind=0),this.save())}canRideWind(t){const e=t.player;return this.target===xs&&Math.hypot(e.x-Cr.x,e.z-Cr.z,e.y-t.height(Cr.x,Cr.z))<Cr.radius+1}ready(t){const e=this.target;if(!e)return!1;const n=t.player,s=n.y-t.height(e.x,e.z);if(e.id==="storm")return Math.abs(n.x)<3.45&&Math.abs(n.z-e.z)<1.65&&s>=-.48&&s<4.7;if(e.id==="ship"){const r=n.z>206?1.42:n.z>198?5.4:4;return n.z>=e.z-e.radius&&n.z<=213.55&&Math.abs(n.x)<=r&&n.y>=3.7&&Math.abs(n.y-t.height(n.x,n.z))<3.9}return Math.hypot(e.x-n.x,e.z-n.z,s)<e.radius&&Math.abs(s)<3.9}}function uu(i,t){if(i.y>15)return t;if(t.id==="photo"&&i.x>-6&&i.z>163)return{x:-3,z:161,via:"走向花丛"};if(t.id==="ore"){if(i.x<-2)return{x:0,z:161,via:"回石路"};if(i.x<4&&i.z>152)return{x:0,z:150,via:"走到门前"}}if(t.id==="ship"&&Math.abs(i.x)>2.7&&i.z<165)return{x:0,z:152,via:"回到石路"};if(t.id==="signal"&&i.z>139)return{x:0,z:134,via:"穿过石门"};if(t.id==="signal"&&i.x<-2&&i.z>115)return{x:0,z:124,via:"回桥头"};if(t.id==="glider"&&i.z>31.7&&i.x>-5)return{x:0,z:31,via:"走下长桥"};if(t.id==="keeper"&&i.x<-4)return i.x<-8&&i.z>27?{x:-10,z:26,via:"绕过喷泉"}:{x:0,z:26,via:"穿过石柱"};if(t.id==="grave"&&i.z>13&&i.x>-9)return{x:-4,z:11.5,via:"绕过喷泉"};if(t.id==="heart"&&i.x>2&&i.z>0)return{x:0,z:11.5,via:"回到正门"};if(t.id==="farewell"){if(i.z<=-61)return{x:0,z:-53,via:"回到北门"};if(i.z>=-33&&i.z<-20)return{x:i.x<0?-7:7,z:-18,via:"绕过基座"};if(i.z>=-20&&i.z<-7)return{x:0,z:-4,via:"对准正门"};if(i.z>=-7&&i.z<33)return{x:0,z:34,via:"走上长桥"};if(i.z>=33&&i.z<117)return{x:0,z:118,via:"走过长桥"};if(i.z>=117&&i.z<148)return{x:0,z:149,via:"穿过石门"}}if(t.z<-48&&i.z<=-37&&i.z>-52&&Math.abs(i.x)<16){if(i.z>-44)return{x:0,z:-47,via:"穿过北门"};if(Math.abs(i.x)>2.5)return{x:0,z:i.z,via:"回到门中央"}}if(t.z<-48&&i.z>-37&&i.z<4){const e=i.x<0?-7:7;return Math.abs(i.x)<5&&i.z>-30?{x:e,z:Math.max(-23,i.z-8),via:"绕过基座"}:{x:e,z:-39,via:"绕过基座"}}if(t.z>-25&&i.z<-33&&i.z>-61){const e=i.x<0?-7:7;return i.z<-44&&Math.abs(i.x)>2.5?{x:0,z:-49,via:"对准北门"}:i.z<-43?{x:0,z:-40,via:"穿过北门"}:Math.abs(i.x)<5?{x:e,z:Math.min(-37,i.z+8),via:"绕过基座"}:{x:e,z:-20,via:"绕过基座"}}return t}const I0=[{id:"bugle",x:-15,z:177,title:"矿镇的晨号",action:"吹响晨号",hint:"南庭花园起点向西，听听白鸽等候的晨曲。",message:"晨号越过矿镇的屋顶，巴鲁的白鸽迎着朝阳飞了起来。"},{id:"mine",x:-20,z:-66,title:"矿洞里的星河",action:"熄灭矿灯",hint:"沿生命之树西南侧的树根，找一盏小矿灯。",message:"矿灯熄灭时，岩壁也能像夜空一样。希达的飞行石曾唤醒整座矿洞。"},{id:"camera",x:-87,z:152,title:"父亲的底片",action:"架好老相机",hint:"西庭水院东南方，溪边的高地上架着一台老相机。",message:"云层散开，一座浮岛留在了底片上。巴鲁一直珍藏着父亲拍下的这张照片。"},{id:"stew",x:26,z:171,title:"飞艇上的晚餐",action:"打开炖锅",hint:"从南庭起点向东北，越过风车，寻找冒热气的锅。",message:"香气飘满了朵拉的飞艇，大家都挤到了希达掌勺的厨房门口。"},{id:"wind",x:88,z:71,title:"龙之巢的风向仪",action:"校准风向仪",hint:"东庭水院西北角，往长桥方向看，找到小小的双翼机。",message:"从两阵风之间穿过，滑翔机越过云墙，眼前终于出现了天空之城。"}],gf=[0,2,1,2],vf=[1,0,2];class Ix{constructor(t,e,n,s,r,o){this.id=t,this.title=e,this.x=n,this.y=s,this.z=r,this.collect=o}id;title;x;y;z;collect;stage=0;lights=[!1,!0,!1];focus=1;elapsed=0;feedback="";solved=!1;get pose(){return this.solved?0:this.id==="mine"?this.lights.filter(Boolean).length:this.id==="camera"?Math.min(3,this.focus):Math.min(3,this.stage+1)}get wind(){return .5-.48*Math.cos(this.elapsed*1.05)}get target(){return this.stage===0?.72:.29}get aligned(){return Math.abs(this.wind-this.target)<.145}get choices(){switch(this.id){case"bugle":return["低音","中音","高音"];case"stew":return["胡萝卜","土豆","香草"];case"mine":return["左晶石","中晶石","右晶石"];case"camera":return["拉近","按快门","推远"];case"wind":return["锁定风向"]}}get steps(){const t=this.choices;return this.id==="bugle"?gf.map(e=>t[e]):this.id==="stew"?vf.map(e=>t[e]):[]}get hint(){switch(this.id){case"bugle":return"照着谱子吹四个音，唤醒屋顶的白鸽。";case"stew":return"按食谱依次下锅，最后用香草提味。";case"mine":return"点两侧会连带切换中间的光。让三颗晶石一起亮起。";case"camera":return this.focus===4?"画面清晰了，按下快门。":"调节镜头，等岛屿轮廓清晰后再按快门。";case"wind":return"指针进入绿色区域时锁定两次。"}}press(t){if(!(this.solved||!Number.isInteger(t)||t<0||t>=this.choices.length)){if(this.feedback="",this.id==="wind"){if(!this.aligned){this.feedback="风向还没对准，等指针进入绿色区域。";return}this.solved=++this.stage===2}else if(this.id==="mine")this.lights[t]=!this.lights[t],t!==1&&(this.lights[1]=!this.lights[1]),this.solved=this.lights.every(Boolean);else if(this.id==="camera")t===1?(this.solved=this.focus===4,this.solved||(this.feedback="焦点还差一点，再调一调镜头。")):this.focus=Math.max(0,Math.min(6,this.focus+(t===0?1:-1)));else{const e=this.id==="stew"?vf:gf;t===e[this.stage]?this.solved=++this.stage===e.length:this.feedback=(this.id==="stew"?"下一样放":"下一个音是")+this.choices[e[this.stage]]+"。"}this.solved&&this.collect()}}}const de=U,Zs=2*mt,Pe=(i,t,e)=>new de(Q(i)*t,e,F(i)*t);class Co{pos=[];uv=[];colour=[];idx=[];get indexCount(){return this.idx.length}grow(t,e,n,s,r,o=1){const a=new pi(t);a.arcLengthDivisions=r*2;const c=a.computeFrenetFrames(r,!1),l=this.pos.length/3,u=a.getLength(),h=Math.max(1,Math.ceil(e*.7));for(let f=0;f<=r;f++){const d=f/r,p=a.getPointAt(d),v=qe(e,n,d**.82)*(1+.07*F(13*d+t[0].z));for(let g=0;g<=s;g++){const m=g/s*Zs,x=Q(m*5-d*3)+.32*Q(m*11+d*5),_=c.normals[f].clone().multiplyScalar(Q(m)).addScaledVector(c.binormals[f],F(m)).multiplyScalar(v*(1+x*.095));_.y*=o,this.pos.push(p.x+_.x,p.y+_.y,p.z+_.z),this.uv.push(h*g/s,d*u/11);const y=rn(_.y/v*.75+.28*F(m*3+d*8)+.12),b=new ut(7886407).lerp(new ut(8229943),y).multiplyScalar(.85+x*.16);if(this.colour.push(b.r,b.g,b.b),f>0&&g>0){const S=l+f*(s+1)+g;this.idx.push(S-s-2,S-s-1,S,S-s-2,S,S-1)}}}}commit(t,e){const n=new re;n.setAttribute("position",new Rt(this.pos,3)),n.setAttribute("uv",new Rt(this.uv,2)),n.setAttribute("color",new Rt(this.colour,3)),n.setIndex(this.idx),n.computeVertexNormals();const s=new te(n,new Ue({map:e,vertexColors:!0,side:Se}));return s.castShadow=s.receiveShadow=!0,s.name="Grove • cambium",t.add(s),s}static bark(){const t=Qr(256,512,(e,n)=>{e.fillStyle="#dfd9cd",e.fillRect(0,0,256,512);for(let s=0;s<880;s++){const r=n()*256,o=n()*512,a=6+n()**2*230;e.strokeStyle=s%3?"rgba(43,32,27,.14)":"rgba(255,255,242,.27)",e.lineWidth=.42+n()**5*7;for(const c of[0,-512]){e.beginPath();for(let l=0;l<=a;l+=4){const u=o+l;e.lineTo(r+4*F(u*mt/64+r*.045)+1.3*Q(u*.174),u+c)}e.stroke()}}});return t.wrapS=t.wrapT=Gr,t}}function Qr(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),ne(5481));const s=new Uu(n);return s.colorSpace=An,s}function U0(){return Qr(384,384,(i,t)=>{for(let e=0;e<151;e++){const n=e*2.39996,s=(144+14*F(5*n)+11*Q(9*n)+5*F(13*n))*t()**.59,r=192+s*Q(n),o=192+s*F(n),a=179+t()*48-(o-192)*.17;for(let c=0;c<17;c++){const l=c/17,u=n+F(c*4)*1.12,h=3+5*t(),f=rn((a+45*(l-.5)+t()*17)/255)*255;i.fillStyle="rgb("+f+","+f+","+f+")",i.beginPath(),i.ellipse(r+(24*l+3)*Q(u),o+(24*l+3)*F(u),h,h*.61,u,0,Zs),i.fill()}}})}class hu{pos=[];colour=[];normals=[];uv=[];index=[];accents=[];rnd=ne(347);tuft(t,e,n,s,r,o=!1,a=this.rnd){const c=a()*Zs,l=new ut(o?1002073:1464147),u=o?new ut(2658921).lerp(new ut(2196604),a()):new ut(4362560).lerp(new ut(2919528),a()*.9),h=new ut(o?8573825:11521861),f=e*(s<10?2.42:s<=18?1.97:1.36);for(let d=0;d<s;d++){const p=c+d*2.4,v=(d+.5)*2/s-1,g=Math.sqrt(1-v*v),m=Pe(p,g,v),x=m.clone().multiply(new de(e,n,e*.84)).multiplyScalar(.49+a()*.53).add(t),_=m.clone().multiplyScalar(.49);_.y+=.81,_.normalize();const y=Pe(p+mt/2+a()-.5,1,a()*.65-.32).normalize(),b=new de().crossVectors(m,y).normalize();y.multiplyScalar((.36+a()*.24)*f),b.multiplyScalar((.28+a()*.2)*f);const S=rn(.45+v*.26+.17*a()+r),A=S<.52?l.clone().lerp(u,S/.52):u.clone().lerp(h,(S-.52)/.48),C=this.pos.length/3;for(const[E,T]of[[0,0],[1,0],[1,1],[0,1]]){const M=x.clone().addScaledVector(y,E*2-1).addScaledVector(b,T*2-1);this.pos.push(M.x,M.y,M.z),this.normals.push(_.x,_.y+(M.y-x.y)/f*.3,_.z),this.colour.push(A.r,A.g,A.b),this.uv.push(E,T)}(s>9&&d%3===1?this.accents:this.index).push(C,C+1,C+2,C,C+2,C+3)}}commit(t,e,n,s=!1,r){const o=new re;o.setAttribute("position",new Rt(this.pos,3)),o.setAttribute("color",new Rt(this.colour,3)),o.setAttribute("normal",new Rt(this.normals,3)),o.setAttribute("uv",new Rt(this.uv,2));const a=this.index.length,c=this.index.concat(this.accents);o.setIndex(c);const l=c.length;r&&!s&&r.tick(()=>{o.setDrawRange(0,r.quality===0||r.camera.position.length()>510?a:l)});const u={map:e,alphaTest:.34,side:Se},h=new Ue({...u,vertexColors:!0}),f=new te(o,h);f.name=s?"Grove • young leaves":"Grove • boughs",f.customDepthMaterial=new Jf({...u,depthPacking:Nf});for(const d of[h,f.customDepthMaterial])d.onBeforeCompile=p=>{p.uniforms.uBreeze=n,p.vertexShader=`uniform float uBreeze;
`+p.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float sway=sin(position.x*.21+position.z*.13+uBreeze*.92);
          transformed.x+=sway*(.068+position.y*.0014);
          transformed.y+=sin(position.y*.53+uBreeze*1.76+position.x*.2)*.044;
        `),p.fragmentShader=p.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);")};return f.receiveShadow=!0,f.castShadow=!s,t.add(f),f}}function N0(i,t,e,n,s){for(const r of i.obstacles??[])if(!(Math.abs(e.x-r.x)>r.halfX+2||Math.abs(e.z-r.z)>r.halfZ+2)&&(n=Math.min(n,e.y-r.top-3),n<6))return;t.grow([e,e.clone().add(new de(-.4,-n*.36,.32)),e.clone().add(new de(1,-n,.65))],s,.035,4,5)}function Ux(i,t,e,n,s){const r=ne(3311),o=ne(593),a=new de(36,74,-70),c=new de(74,79,-48),l=new de(103,65,-12),u=new de(125,62,5),h=new de(151,55,24);e.grow([t,a,c,l,u,h],7.6,2.3,12,34,.86);function f(p,v){const g=new de(p.x,i.ground(p.x,p.z)-.65,p.z),m=g.clone().lerp(p,.49).add(new de(-1.1,0,1.4));e.grow([g,m,p],v,v*.58,10,12),i.collider?.segment(g,m,v*.82),i.collider?.segment(m,p,v*.61);for(let x=0;x<5;x++){const _=x*Zs/5,y=g.clone().add(Pe(_,6+r()*4,0));y.y=i.ground(y.x,y.z)-.45;const b=g.clone().lerp(y,.44);b.y=i.ground(b.x,b.z)+1.3,e.grow([p,m.clone().add(Pe(_+.5,v*.72,0)),g.clone().add(Pe(_,v*.8,6)),b,y],.82,.18,5,12)}}f(l,3.5),f(h,2.8);const d=[[c,77,94,-26,22],[c,100,87,-37,23],[c,126,79,-45,21],[l,87,66,1,20],[l,96,81,20,19],[l,118,72,-12,23],[u,114,67,25,21],[u,122,62,45,19],[u,140,74,11,21],[h,143,58,38,17],[h,157,60,22,21],[h,169,52,12,15]];for(const[p,v,g,m,x]of d){const _=new de(v,g,m),y=p.clone().lerp(_,.55).add(new de(1,-3,1)),b=new pi([p,y,_]);e.grow(b.points,3,.56,7,8);for(let S=0;S<4;S++){const A=S*2.4+v,C=_.clone().add(Pe(A,S===0?0:x*.81,6*r()-3)),w=x*(S===0?.9:.64);S&&e.grow([y,_,C],1.16,.11,5,5);const E=(g-70)*.002+.09*r()-.08;n.tuft(C,w,w*.54,23,E,!0,o);for(let T=0;T<3;T++){const M=C.clone().add(Pe(A+2.1*T,.91*w,w*(r()-.4)));n.tuft(M,.46*w,.31*w,11,E+.04,!0,o),s?.tuft(M,.22*w,.11*w,9,E+.06,!0,o)}}for(let S=0;S<4;S++){const A=b.getPoint(.58+.12*S);N0(i,e,A,10+18*r(),.24+.3*r())}}}function F0(i,t,e,n,s){const r=(d,p,v)=>Pe(d,p,v+4).add(new de(0,0,-90)),o=[new de(0,-1,-90),new de(-1,14,-90),new de(3,33,-88),new de(-3,57,-87),new de(-1,81,-95),new de(7,106,-99),new de(3,132,-96),new de(14,160,-94)];e.grow(o,13,1.5,30,46),i.circle(0,-90,13,2,24);for(let d=1;d<o.length-1;d++){const p=o[d];i.circle(p.x,p.z,Math.max(3,14-2*d),p.y,o[d+1].y)}for(let d=0;d<19;d++){const p=d*2.39996,v=22+31*t(),g=F(p)>.24?Math.sign(Q(p))*.37:0,m=(b,S)=>{const A=r(p-g*b+F(b*8)*.09,b*v,0);return A.y=i.ground(A.x,A.z)+S,A},x=[r(p+.75,6,35+t()*24),r(p+.55,9,22),r(p,10,9)];if(Oe(Q(p))<.37&&F(p)>0)continue;x.push(m(.51,.45),m(.77,.95),m(1,-1)),e.grow(x,4+t(),.15,12,20,.8);const _=new pi(x);for(let b=0;b<9;b++){const S=_.getPoint(.51+b*.052),A=2.25-b*.18;i.circle(S.x,S.z,A,S.y-A,S.y+A)}const y=m(.77,.95);e.grow([y,m(.89,.3).add(Pe(p+1,3,0)),m(1,-1).add(Pe(p+1,8,0))],.85,.03,6,7)}const a=(d,p,v)=>new de(1.41*Q(d)*p,v+4,-90+1.075*F(d)*p);function c(d){for(const[p,v,g]of[[-92,-65,121],[120,-94,110],[0,-24,102]])d.y+=xt(34,10,nn(d.x-p,d.z-v))*Math.max(0,g-d.y)}const l=ne(282);for(let d=0;d<19;d++){const p=d/18,v=2.4*d+.27,g=(1-.66*p*p)*(65+t()*25),m=84+75*p+t()*10-Math.max(0,Q(v))*4,x=o[2+Math.round(p*4)],_=a(v+.32,g*.35,qe(x.y-4,m,.52)),y=a(v-.06,g*.69,m-15),b=a(v,g,m);for(const A of[_,y,b])c(A);const S=new pi([x,_,y,b]);if(e.grow(S.points,7-3*p,1.2,10,14),d<8)for(let A=0;A<6;A++){const C=S.getPoint(.46+.37*l());N0(i,e,C,15+l()*23,.31+.51*l())}for(let A=0;A<5;A++){const C=v+A*2.4,w=11+t()*15,E=b.clone().add(Pe(C,w,-7+15*t())),T=E.clone().lerp(A%2?b:y,.5).add(Pe(C+.6,2,-3));c(T),c(E),e.grow([A%2?b:y,T,E],2,.13,6,4);const M=16+t()*6.5,R=(p-.6)*.22+t()*.18-.09;n.tuft(E,M,M*.62,32,R,!0);for(let L=0;L<5;L++){const I=E.clone().add(Pe(C+L*2.4,M*.98,M*(t()-.5)));n.tuft(I,M*.43,M*.26,11,R+.04,!0),s?.tuft(I.clone().add(Pe(C+L*2.4,M*.42,M*.07)),M*.135,M*.12,9,R+.07,!0)}}}n.tuft(new de(8,162,-92),23,16,38,.13,!0);const u=new de(-89,112,-96),h=new de(-120,102,-78);e.grow([o[4],new de(-41,93,-93),u,h],5.3,1.24,9,16);const f=ne(647);for(let d=0;d<6;d++){const p=h.clone().add(Pe(d*2.4,10+d,Math.sin(d*3.8)*7));e.grow([u,h,p],1.4,.09,5,7),n.tuft(p,15,10,26,-.09+d*.03,!0,f);for(let v=0;v<4;v++){const g=p.clone().add(Pe(2*v+d,13,2+f()*5));n.tuft(g,6.5,4,12,.04,!0,f)}}i.collider&&Ux(i,o[3],e,n,s)}function Nx(i,t){const e=new Co,n=new hu;F0({ground:()=>4,circle:()=>{}},ne(404),e,n);const s=new ze;s.position.set(0,-4,90),i.add(s),e.commit(s,Co.bark()),n.commit(s,U0(),t)}function Fx(i,t){const e=new Co,n=new Co,s=new hu,r=new hu,o=ne(404);F0(i,o,e,s,r);const a=e.indexCount;function c(v,g,m){if(!i.clear(v,g,m*.24))return;const x=new de(v,i.ground(v,g),g),_=o()*Zs,y=x.clone().add(Pe(_,m*.07,m*.38)),b=x.clone().add(Pe(_+1,m*.05,m*.86));e.grow([x.clone().add(new de(0,-.8,0)),y,b],m*.049,.08,5,3),i.circle(v,g,m*.045,x.y-1,x.y+m*.7),i.collider.segment(y,b,m*.025);const S=o()*.29-.17;for(let A=0;A<4;A++){const C=x.clone().add(Pe(_+A*2.4,m*(A===3?.04:.22),m*(.49+.125*A)));n.grow([y,y.clone().lerp(C,.54).add(Pe(_+A*2.4,m*.05,-.3)),C],m*.024,.07,4,2),m>12&&i.collider.segment(y,C,.018*m),s.tuft(C,m*(.19+o()*.09),m*.16,15,S+.06*A),r.tuft(C.clone().add(Pe(_+A*2.4,m*.19,m*.06)),m*.113,m*.08,9,S+.1)}}c(-14,166,16),c(22,153,21),c(-26,122,17),c(18,177,11);for(let v=0;v<103;v++){const g=Pe(o()*Zs,56+153*Math.sqrt(o()),0);if(!(g.z>0&&Oe(g.x)<33))for(let m=0;m<5;m++){const x=g.x+34*(o()-.5),_=g.z+34*(o()-.5);c(x,_,(.48+.72*o())*(_<60?22:14))}}for(let v=0;v<1340;v++){const g=Pe(o()*Zs,214*Math.sqrt(o()),0),m=.7+o()**2*2.35;if(!i.clear(g.x,g.z,m*.48))continue;const x=o()*.31-.1,y=fs.some(b=>nn(b.x-g.x,b.z-g.z)<3.4+1.65*m||nn(b.landing.x-g.x,b.landing.z-g.z)<1.8+1.65*m)||I0.some(b=>nn(b.x-g.x,b.z+1.7-g.z)<2.9+1.65*m)?Math.min(.46,m):m;g.y=i.ground(g.x,g.z)+y*.17,s.tuft(g,y,y*.6,8,x)}const l=ne(897);for(const{x:v,z:g,rx:m,rz:x}of ea)for(let _=0;_<(m>20?14:5);_++){const y=l()<.5?-1:1,b=_%2===0,S=(l()-.5)*1.72,A=b?m:x;for(let C=0;C<10;C++){const w=A*S+(l()-.5)*14,E=y*((b?x:m)-2-l()*6),T=b?w:E,M=b?E:w;if(Math.abs(w)>A||m>20&&Math.min(Oe(T),Oe(M))<5.1)continue;const R=1.2+l()**2*2.45;Vu(v+T,g+M)<R+.6||s.tuft(new de(v+T,yn+R*.38,g+M),R,R*.89,9,-.11+l()*.15,!1,l)}}const u=Co.bark(),h=e.commit(i.scene,u);i.collider.mesh(h.geometry,void 0,0,a);const f=n.commit(i.scene,u);f.castShadow=!1;const d=U0();s.commit(i.scene,d,t,!1,i);const p=r.commit(i.scene,d,t,!0);i.tick(()=>{f.visible=i.camera.position.length()<420,p.visible=i.quality>0&&i.camera.position.length()<(i.quality===1?300:430)})}function zx(){return Qr(1024,512,(t,e)=>{function n(s,r,o,a,c,l){t.beginPath(),t.fillStyle=l,t.ellipse(s,r,o,a,c,0,2*mt),t.fill()}for(let s=0;s<8;s++){t.save(),t.translate(s%4*256+128,Math.floor(s/4)*256+252),t.beginPath(),t.rect(-125,-250,250,250),t.clip();for(let r=0;r<58;r++){const o=(e()-.5)*150,c=-(s<2?80+136*e():42+78*e())+Oe(o)*.53,l=o*.32+30*(e()-.5),u=t.createLinearGradient(o,0,o,c);u.addColorStop(0,s===1?"#567634":"#416631"),u.addColorStop(.78,["#85be4d","#9fc351","#a1d856","#79ba57"][r%4]),u.addColorStop(1,r%2?"#cadf6a":"#b9db7f"),t.fillStyle=u,t.beginPath(),t.moveTo(o,0),t.quadraticCurveTo(o+l*.25,c*.64,o+l,c),t.quadraticCurveTo(o+l*.25+6,c*.6,o+4+e()*6,0),t.fill()}if(s===7)for(let r=0;r<7;r++){t.save(),t.rotate(r*.34-1);const o=165+e()*80-Oe(r-3)*46;for(let a=0;a<14;a++){const c=a/14,l=-o*c;for(const u of[-1,1])n(u*10,l,23-14*c,4.8-1.9*c,u*-.56,["#3d7f43","#639739","#7eba39","#acd33e"][Math.floor(c*4)]);n(0,l,2,10,0,"#688c30")}t.restore()}else if(s>1)for(let r=0;r<(s===6?4:8);r++){const o=(e()-.5)*184,a=-118-e()*104,c=s===6?6+e()*3:3.2+e()*3.8;t.strokeStyle="#698d33",t.lineWidth=2.4,t.beginPath(),t.moveTo(o*.45,0),t.quadraticCurveTo(o*.6,a*.62,o,a),t.stroke(),n(o*.74-4,a*.65,12,4,1,"#9ac33f"),n(o*.71+9,a*.55,14,5,-.91,"#84bf3a"),t.save(),t.translate(o,a),t.rotate(e()-.5),t.scale(1,.46+.53*e());const l=["","","#fffdf0","#ffe25c","#a2bcff","#ffaea5","#fffdd7"];for(let u=0;u<9;u++){const h=u*2*mt/9;n(Q(h)*c,F(h)*c,c,c*.52,h,l[s])}n(0,0,c*.66,c*.66,0,s===3?"#c2712b":"#fbbc3c"),n(0,-c*.17,c*.42,c*.27,0,"#ffe560"),t.restore()}t.restore()}})}function Ox(){const i=new re,t=[],e=[],n=[],s=[];for(let r=0;r<2;r++){const o=mt*r/2,a=Q(o)*.5,c=F(o)*.5;t.push(-a,0,-c,a,0,c,a+c*.27,1,c-a*.27,-a+c*.27,1,-c-a*.27),e.push(0,0,1,0,1,1,0,1);for(let u=0;u<4;u++)n.push(0,1,0);const l=4*r;s.push(l,l+1,l+2,l+2,l+3,l)}return i.setAttribute("position",new Rt(t,3)),i.setAttribute("normal",new Rt(n,3)),i.setAttribute("uv",new Rt(e,2)),i.setIndex(s),i}function Bx(i,t){const e=ne(2207),n=new Ue({map:zx(),side:Se,alphaTest:.39});n.onBeforeCompile=u=>{u.uniforms.uBreeze=t,u.vertexShader=`uniform float uBreeze; attribute float species;
`+u.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vMapUv = (vMapUv+vec2(mod(species,4.),1.-floor(species*.25)))*vec2(.25,.5);
      `).replace("#include <project_vertex>",`
        vec4 plant = instanceMatrix * vec4(transformed,1.);
        float wind=sin(plant.z*.97+plant.x*.48+uBreeze*2.3);
        float gust=sin(plant.x*.73-plant.z*.33+uBreeze*1.17);
        plant.xz+=vec2(.05+.052*wind,.048*gust)*uv.y;
        vec4 mvPosition = modelViewMatrix * plant;
        gl_Position = projectionMatrix * mvPosition;
      `),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);")};const s=new Map;function r(u,h,f,d){const p=Math.floor(u/42)*30+Math.floor(h/42);s.has(p)||s.set(p,[]),s.get(p).push({x:u,y:i.ground(u,h)-d*.145,z:h,id:f,size:d})}for(let u=0;u<9300;u++){const h=e()*2*mt,f=Math.sqrt(e())*217,d=Q(h)*f,p=F(h)*f;if(!i.clear(d,p,1.6))continue;const g=e()<.17?2+Math.floor(e()*5):e()<.88?Math.floor(e()*2):7;for(let m=0;m<7;m++){const x=m*2.4,_=e()*1.55;r(d+Q(x)*_,p+F(x)*_,m%4===0?1:g,.39+.64*e())}}for(const u of[-1,1])for(let h=0;h<1140;h++){const f=117+72*e(),d=u*(4.18+.22*F(f*1.5)+.3*Q(f*.23)+10*e()**1.55);if(!i.clear(u*Math.max(Oe(d),5.67),f))continue;const p=F(d*.61+f*.43)+F(d*.36-f*.21),v=e(),g=v<.25?6:v<.56?2:v<.78?3:v<.88?4:v<.95?5:7;for(let m=0;m<5;m++){const x=m===0?0:e()*1.34,_=(p>-.19||m===1)&&m%3!==0?g:m%2,y=.32+.49*e()+(_>=2?.25:0);r(d+u*x,f+e(),_,y*(.46+.54*xt(4,5.32,Oe(d)+x)))}}const o=new le,a=new ut,c=Ox(),l=[];for(const u of s.values()){if(u.length<3)continue;const h=c.clone(),f=u.length,d=new sn(h,n,f),p=new Float32Array(f);d.name="Garden • field";for(let v=f-1;v>=0;v--){const g=Math.floor(e()*(v+1)),{x:m,y:x,z:_,id:y,size:b}=u[g];u[g]=u[v],o.position.set(m,x,_),o.rotation.y=e()*mt,o.scale.set(b*1.24,b,b*1.24),o.updateMatrix(),d.setMatrixAt(v,o.matrix),d.setColorAt(v,a.setRGB(1,.95+e()*.15,.79+e()*.29).multiplyScalar(.75+e()*.52)),p[v]=y}h.setAttribute("species",new Vo(p,1)),d.receiveShadow=!0,d.computeBoundingSphere(),l.push({mesh:d,count:f,bounds:d.boundingSphere}),i.scene.add(d)}i.tick(()=>{const u=45+i.quality*17;for(const{mesh:h,count:f,bounds:d}of l){const p=d.distanceToPoint(i.camera.position);h.visible=p<u,h.visible&&(h.count=Math.round(f*(.41+.295*i.quality)*rn(xt(u,7,p))))}})}function kx(i){const t=new ze;t.name="Garden • wind lily",t.position.set(-5.67,i.ground(-5.67,169),169);const e=new te(new Es(.014,.031,1.25,7),new Ue({color:5538868}));e.position.y=.58,t.add(e);const n=new ws(1,9,6),s=new Ue({color:10272092}),r=new Ue({color:12517119,emissive:2197958}),o=new le,a=new sn(n,s,8);t.add(a);for(let u=0;u<8;u++){const h=u*2.4;o.position.set(.13*Q(h),.18+u*.097,.13*F(h)),o.rotation.set(0,-h,.65,"YXZ"),o.scale.set(.2,.024,.074),o.updateMatrix(),a.setMatrixAt(u,o.matrix)}const c=new ze,l=new sn(n,r,12);c.add(l);for(let u=0;u<12;u++){const h=u*mt/6,f=u%2===0?.14:.108;o.position.set(f*Q(h),u%2===0?.04:.086,f*F(h)),o.rotation.set(0,-h,u%2===0?.28:.89,"YXZ"),o.scale.set(.16,.029,.068),o.updateMatrix(),l.setMatrixAt(u,o.matrix)}return c.add(new te(new ws(.103,12,8),new Xe({color:16773012}))),c.position.y=1.19,t.add(c),i.scene.add(t),{group:t,petals:c,blue:r}}function Hx(i){const t=ne(71),e=Qr(64,64,m=>{const x=m.createRadialGradient(32,32,0,32,32,32);x.addColorStop(0,"#fffff8"),x.addColorStop(.26,"#fffbd3dd"),x.addColorStop(.39,"#fffdb369"),x.addColorStop(1,"#fff5a500"),m.fillStyle=x,m.fillRect(0,0,64,64)}),n=960,s=new Float32Array(3*n),r=new re;r.setAttribute("position",new Je(s,3));const o=new Jo({map:e,transparent:!0,blending:li,depthWrite:!1,size:.2,color:16772512}),a=new Yi(r,o);a.frustumCulled=!1,i.scene.add(a);const c=Array.from({length:n},()=>new U(t(),t(),t())),l=new U(0,6,-76),{group:u,petals:h,blue:f}=kx(i),d=u.position.clone().add(new U(0,1.19,0)),p=new U;let v=10;function g(m){v=0,p.copy(m)}i.interact(l.x,l.y,l.z,7,"倾听生命之树",()=>(g(l),"树根深处传来潮声，仿佛整座岛都在呼吸。")),i.interact(d.x,d.y,d.z,6,"轻触风铃花",()=>(g(d),"花粉乘风而起，越过石桥，飘向北面的穹顶。")),i.tick((m,x)=>{v+=x;const _=p.z>0?xt(4,0,v):0;h.scale.set(1+_*.48,1-_*.43,1+_*.48),f.emissiveIntensity=.62+.28*F(m*1.83)+_,u.rotation.z=.046*F(m*1.57);const y=i.camera.position;if(u.visible=y.distanceTo(d)<80,a.visible=y.y<80&&y.y>-22&&y.length()<268||v<4,!a.visible)return;const b=(i.quality+1)*320;r.setDrawRange(0,b);const S=xt(44,7,y.distanceTo(l));o.opacity=.69+.22*S;for(let A=0;A<b;A++){const{x:C,y:w,z:E}=c[A],T=A*2.4;if(A%6===0){const M=rn(v/4),R=(1-(1-M)**4)*(1+C*3);s[3*A]=p.x+R*Q(T)+M*F(m),s[3*A+1]=p.y+v*(1+w)+.32*F(7*M),s[3*A+2]=p.z+R*F(T)-E*v*2,v>=4&&(s[3*A+1]=-1e3)}else A%3===0?(s[3*A]=C*48-24+F(1.11*m+T),s[3*A+1]=6+(w*19+m*.39)%19,s[3*A+2]=-61-E*51+Q(T+m*.47)):(s[3*A]=C*48+F(m*.75+T)+48*Math.round(y.x/48-C),s[3*A+1]=5.32+w*8+F(T+m*.59),s[3*A+2]=E*48+.7*Q(m*.41+T)+48*Math.round(y.z/48-E))}r.attributes.position.needsUpdate=!0})}function Vx(i){const t=Qr(128,128,a=>{const c=a.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,"#fffde8"),c.addColorStop(.62,"#ffeebd79"),c.addColorStop(1,"#fff3bb00"),a.fillStyle=c,a.fillRect(0,0,128,128)}),e=new Xe({map:t,transparent:!0,depthWrite:!1,side:Se,blending:li}),n=new sn(new hn(1,1),e,16),s=ne(985),r=new le;for(let a=0;a<16;a++)r.position.set(-31+41*s(),27+s()*6,-79+s()*19),r.scale.set(1+8*s(),96,1),r.rotation.set(.47,0,.67,"XZY"),r.updateMatrix(),n.setMatrixAt(a,r.matrix);i.scene.add(n);const o=new U(0,9,-85);i.tick(a=>{const c=xt(117,64,i.camera.position.distanceTo(o))*(1-i.night);n.visible=c>.01&&i.quality>0,n.position.x=.54*F(a*.19),e.opacity=(.079+.016*F(a*.4))*c})}function Gx(i){const t={value:0};i.tick(e=>t.value=e),Fx(i,t),Bx(i,t),Hx(i),Vx(i)}const{abs:zs,hypot:rs,sin:Os,cos:gi,max:qn,min:os}=Math,{clamp:Er,damp:vo}=Te,cn=.36,wn=1.89,Ga=.39,en=1e-5,Wa=wn-cn,z0=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],Wx=[...z0,[0,1,0],[0,-1,0]];class Xx{constructor(t,e){this.w=t,this.camera=e,this.originalNear=e.near,this.reset()}w;camera;position=new U;flying=!1;firstPerson=!0;velocity=new U;yaw=0;pitch=.075;grounded=!0;jumpPressed=!1;jumpBuffer=0;boom=5.5;followHeight=4;originalNear;near=[];obstacleCount=0;lastQuery=new U(1/0,1/0,1/0);reset(){this.firstPerson=!0,this.place(0,this.w.height(0,178),178,0)}place(t,e,n,s){this.flying=this.jumpPressed=!1,this.jumpBuffer=0,this.grounded=!0,this.yaw=s,this.pitch=.075,this.boom=5.5,this.velocity.setScalar(0),this.followHeight=e,this.position.set(t,e,n),this.lastQuery.setScalar(1/0),this.update(0,new Set),this.w.player.copy(this.position),this.camera.updateMatrixWorld()}teleport(t,e,n,s){const r=this.w;if(!Number.isFinite(t)||!Number.isFinite(e)||r.ground(t,e)===-1e3)return!1;const o=36,a=r.obstacles.filter(l=>zs(t-l.x)<=l.halfX+o+2&&zs(e-l.z)<=l.halfZ+o+2),c=(l,u)=>{if(rs(l,u)+2*cn>r.radius(Math.atan2(u,l)))return!1;const h=r.height(l,u);if(h===-1e3)return!1;const f=h<0&&r.wet(l,u)?0:h,d=this.fit(l,u,f,Ga,a);if(d===void 0||!z0.some(([v,,g])=>this.fit(l+v*cn*2,u+g*cn*2,d,Ga,a)!==void 0))return!1;let p=0;return n!==void 0&&s!==void 0&&Number.isFinite(n)&&Number.isFinite(s)&&rs(n-l,s-u)>en&&(p=Math.atan2(n-l,u-s)),this.place(l,d,u,p),!0};if(c(t,e))return!0;for(let l=.5;l<=o;l+=l<4?.5:1){const u=4*Math.ceil(Math.PI*l/(l<=4?1:2));for(let h=0;h<u;h++){const f=2*Math.PI*h/u;if(c(t+Os(f)*l,e+gi(f)*l))return!0}}return!1}look(t,e){this.yaw+=t*.00275,this.pitch=Er(this.pitch-e*.00275,-1.38,1.45)}toggleCamera(){this.firstPerson=!this.firstPerson}toggleFlight(){this.flying=!this.flying,this.jumpBuffer=0,this.flying?(this.grounded=!1,this.velocity.y=qn(7.2,this.velocity.y)):this.velocity.y=os(0,this.velocity.y)}query(){const t=this.position;this.obstacleCount===this.w.obstacles.length&&this.lastQuery.distanceToSquared(t)<16||(this.obstacleCount=this.w.obstacles.length,this.near=this.w.obstacles.filter(e=>zs(e.x-t.x)<e.halfX+20&&zs(e.z-t.z)<e.halfZ+20),this.lastQuery.copy(t))}span(t,e,n,s){const r=zs(t-n.x),o=zs(e-n.z);if(!(r>n.halfX+s||o>n.halfZ+s)){if(n.bounds)return n.bounds(t,e,s);if(!(n.r?r*r+o*o>=(n.r+s)**2:qn(0,r-n.halfX)**2+qn(0,o-n.halfZ)**2>=s*s))return[n.bottom,n.top]}}shell(t,e,n,s){const r=this.w;return r.solid(t,e,n)||r.solid(t-s,e,n-s)||r.solid(t+s,e,n-s)||r.solid(t-s,e,n+s)||r.solid(t+s,e,n+s)}blocked(t,e,n){const s=this.w;if(s.solid(t,e+en,n)||this.shell(t,e+wn,n,cn)||this.shell(t,e+Wa,n,cn))return!0;for(let r=0;r<4;r++)if(s.blocked(t,e+cn+r*(Wa-cn)/3,n,cn))return!0;return!1}contact(t,e,n,s){for(let r=0;r<8;r++){const o=(n+s)*.5;this.blocked(t,o,e)?s=o:n=o}return n}fit(t,e,n=this.position.y,s=this.grounded?Ga:en,r=this.near){const o=this.w.height(t,e),a=o>=n+wn-en,c=a?this.w.ground(t,e):o;if(!a&&c>n+s)return;let l=c<=n+s?qn(c,n):n,u=a?o:1/0;for(const f of r){if(f.bottom>=n+wn+s||f.top<=l)continue;const d=this.span(t,e,f,cn);if(!d)continue;const[p,v]=d;if(p>=n+wn-en)u=os(u,p);else{if(v>n+s)return;l=qn(l,v)}}const h=os(n+s,u-wn);if(!(l>h+en)){if(this.blocked(t,l,e)){if(s<=en||h<=l||this.blocked(t,h,e))return;l=this.contact(t,e,h,l)}return l}}horizontal(t,e){const n=this.fit(t,e);return n===void 0?!1:(this.position.set(t,n,e),!0)}unstick(){const t=this.position;if(this.blocked(t.x,t.y,t.z))for(let e=.03;e<=.48;e*=2)for(const[n,s,r]of Wx){const o=t.x+n*e,a=t.z+r*e,c=this.fit(o,a,t.y+s*e,0);if(c!==void 0){t.set(o,c,a);return}}}move(t){const e=this.position,n=this.velocity;if(!n.x&&!n.z)return;const s=e.x+n.x*t,r=e.z+n.z*t;if(!this.horizontal(s,r)){for(const o of this.near){if(o.bounds||o.bottom>=e.y+wn||o.top<=e.y||!this.span(s,r,o,cn))continue;const a=o.r?o.x:Er(s,o.x-o.halfX,o.x+o.halfX),c=o.r?o.z:Er(r,o.z-o.halfZ,o.z+o.halfZ),l=s-a,u=r-c,h=rs(l,u);if(h<en||o.r+cn-h>rs(s-e.x,r-e.z)+en)continue;const f=(o.r+cn+en)/h;if(this.horizontal(a+l*f,c+u*f)){const d=os(0,(n.x*l+n.z*u)/(h*h));n.x-=d*l,n.z-=d*u;return}}for(const o of[.52,1.05,1.36]){const a=gi(o)**2,c=Os(o)*gi(o),l=e.x+t*n.x*a,u=e.z+t*n.z*a,h=t*n.z*c,f=-t*n.x*c,d=this.fit(l+h,u+f),p=this.fit(l-h,u-f);if(d===void 0&&p===void 0)continue;if(d!==void 0&&p!==void 0)break;const v=d===void 0?-1:1;n.set(n.x*a+v*n.z*c,n.y,n.z*a-v*n.x*c),e.set(l+v*h,d??p,u+v*f);return}s!==e.x&&!this.horizontal(s,e.z)&&(n.x=0),r!==e.z&&!this.horizontal(e.x,r)&&(n.z=0)}}vertical(t){const e=this.position,n=this.velocity;let s=Er(e.y+n.y*t,-350,440);const r=this.w.height(e.x,e.z);if(n.y>0){let o=r>=e.y+wn-en?r:1/0;for(const a of this.near){if(a.top<e.y+wn-en||a.bottom>=s+wn)continue;const c=this.span(e.x,e.z,a,cn);c&&c[0]>=e.y+wn-en&&(o=os(o,c[0]))}s+wn>=o&&(s=qn(e.y,o-wn),n.y=0),s>e.y&&this.blocked(e.x,s,e.z)&&(s=this.contact(e.x,e.z,e.y,s),n.y=0),this.grounded=!1}else{let o=r>e.y+en?this.w.ground(e.x,e.z):r;o>e.y+en&&(o=-1e3);for(const c of this.near){if(c.bottom>e.y+en||c.top<=o)continue;const l=this.span(e.x,e.z,c,cn);l&&l[1]<=e.y+en&&(o=qn(o,l[1]))}let a=s<=o+(this.grounded?Ga:0);a&&(s=o),s<e.y&&this.blocked(e.x,s,e.z)&&(s=this.contact(e.x,e.z,e.y,s),a=!0),a?(n.y=0,this.grounded=!this.flying):(this.grounded=!1,!this.flying&&n.y<-10&&o<-500&&(this.flying=!0,n.y=-2))}(s===-350||s===440)&&(n.y=0),e.y=s}cameraBlocked(t,e,n,s){if(this.w.blocked(t,e,n,s)||this.shell(t,e-s,n,s)||this.shell(t,e+s,n,s))return!0;const r=this.w.height(t,n);if(zs(r-e)<s)return!0;for(const o of this.near){if(e+s<o.bottom||e-s>o.top)continue;const a=this.span(t,n,o,s);if(a&&e+s>=a[0]&&e-s<=a[1])return!0}return!1}trackCamera(t){const e=this.position,n=this.camera;n.rotation.set(this.pitch,-this.yaw,0,"YXZ");const s=Math.tan(n.fov*Math.PI/360)/n.zoom,r=rs(1,s,s*n.aspect),o=os(this.originalNear,.32/r);n.near!==o&&(n.near=o,n.updateProjectionMatrix());const a=o*r+.012;if(this.followHeight=vo(this.followHeight,e.y,this.grounded?17:38,t),this.followHeight=Er(this.followHeight,e.y-.19,e.y+.18),this.firstPerson){const p=Er(this.followHeight+1.61,e.y+Wa-cn+a,e.y+wn-a);n.position.set(e.x,p,e.z);return}const c=this.pitch-.215,l=-Os(this.yaw)*gi(c),u=-Os(c),h=gi(this.yaw)*gi(c),f=this.followHeight+1.33;let d=this.flying?8.1:5.5;for(let p=0;p<=d+.12;p+=.12){const v=e.x+l*p,g=e.z+h*p,m=f+u*p;if(this.cameraBlocked(v,m,g,a+.012)){if(!p){this.boom=0,n.position.set(e.x,e.y+Wa,e.z);return}d=qn(0,p-.12);break}}this.boom=os(d,vo(this.boom,d,8,t)),n.position.set(e.x+l*this.boom,f+u*this.boom,e.z+h*this.boom)}update(t,e){const n=os(t,.1),s=this.velocity,r=this.position,o=e.has("ShiftLeft")||e.has("ShiftRight"),a=this.flying?o?55:20:o?10:5,c=Number(e.has("KeyW"))-Number(e.has("KeyS")),l=Number(e.has("KeyD"))-Number(e.has("KeyA")),u=Number(e.has("Space"))-Number(e.has("KeyQ")),h=this.flying?this.pitch:0,f=gi(this.yaw)*l+Os(this.yaw)*c*gi(h),d=Os(this.yaw)*l-gi(this.yaw)*c*gi(h),p=this.flying?u+Os(h)*c:0,v=a/qn(1,rs(f,p,d)),g=this.flying?4.2:this.grounded?14:5;s.x=vo(s.x,f*v,g,n),s.z=vo(s.z,d*v,g,n),this.flying&&(s.y=vo(s.y,p*v,3.7,n)),!this.flying&&e.has("Space")&&!this.jumpPressed&&(this.jumpBuffer=.1),this.jumpPressed=e.has("Space");const m=Math.ceil(qn(1,n*90,s.length()*n/.145)),x=n/m;this.query(),this.unstick();for(let _=0;_<m;_++){if(!this.flying&&this.grounded&&this.jumpBuffer>0&&(s.y=8.4,this.grounded=!1,this.jumpBuffer=0),this.jumpBuffer=qn(0,this.jumpBuffer-x),this.flying||(s.y=qn(-18,s.y-23*x)),this.move(x),rs(r.x,r.z)>1100){const y=1100/rs(r.x,r.z);r.x*=y,r.z*=y}this.vertical(x)}this.trackCamera(n)}}function Qt(i,t=0,e=0,n=0){const s=new ze;return s.position.set(t,e,n),i.add(s),s}function O0(){const i=new hn(1.44,1.44,14,14).rotateX(-Math.PI/2),t=i.getAttribute("position"),e=[];for(let n=0;n<t.count;n++){const s=Math.hypot(t.getX(n),t.getZ(n))/.72;e.push(.052,.021,.046,Math.max(0,1-s*s)**3)}return i.setAttribute("color",new Rt(e,4)),new te(i,new Xe({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))}class ti{constructor(t,e=0){this.material=t,this.age=e}material;age;parts=[];shape(t,e,n,s,r,o=0,a=0,c=0){t.index&&(t=t.toNonIndexed()),t.deleteAttribute("uv"),t.rotateX(o).rotateY(a).rotateZ(c).translate(n,s,r);const l=t.getAttribute("position"),u=new ut(e),h=new Float32Array(l.count*3);for(let f=0;f<l.count;f++){const d=l.getX(f),p=l.getY(f),v=l.getZ(f),g=1-this.age*(.42+.14*Math.sin(27*p+38*d)*Math.cos(v*54)+.28*Math.sin(9*p+11*v)+.19*Math.sin(14*d-24*v));h[3*f]=u.r*g,h[3*f+1]=u.g*g,h[3*f+2]=u.b*g}t.setAttribute("color",new Je(h,3)),this.parts.push(t)}oval(t,e,n,s,r,o,a,c=0,l=0,u=0,h=12){this.shape(new ws(1,h,8).scale(r,o,a),t,e,n,s,c,l,u)}turned(t,e,n,s,r,o=1,a=20){const c=r.map(([l,u])=>new _t(l,u));this.shape(new Kr(c,a).scale(1,1,o),t,e,n,s)}rod(t,e,n,s,r,o,a=r,c=0,l=0,u=0){this.shape(new Es(a,r,o,14),t,e,n,s,c,l,u)}ring(t,e,n,s,r,o,a=0,c=0,l=0){this.shape(new ta(r,o,6,36),t,e,n,s,a,c,l)}bar(t,e,n,s,r,o,a,c=0,l=0,u=0){this.shape(new Zr(r,o,a),t,e,n,s,c,l,u)}seal(t){const e=new te(wc(this.parts),this.material);return this.parts.length=0,e.castShadow=e.receiveShadow=!0,t.add(e),e}}const{sin:Xa,cos:fl,PI:qx}=Math,pn=U;class $x extends ti{roll=ne(643890);constructor(){super(new Ue({vertexColors:!0,side:Se}),.15)}leaf(t,e,n,s){const r=t.clone().add(e),o=t.clone().lerp(r,.53);o.y+=n*.45;const a=new pn(-e.z,0,e.x).normalize().multiplyScalar(n),c=o.clone().sub(a),l=o.clone().add(a);o.y+=n*.46;const u=new re().setFromPoints([t,c,o,o,c,r,o,r,l,t,o,l]);u.computeVertexNormals(),this.shape(u,s,0,0,0)}vine(t,e,n,s,r){const o=[],a=s*.27;for(let c=0;c<=9;c++){const l=c/9,u=new pn(t+r*l+.036*Xa(c),e-l*s,n+a*(1-Math.exp(-6*l)));o.push(u);const h=c%2?1:-1;this.leaf(u,new pn(h*(.048+this.roll()*.12),-.05-.14*this.roll(),.08),.037+.022*this.roll(),c%3===0?7640622:5800763)}this.shape(new ji(new pi(o),12,.011,4),4740128,0,0,0)}cushion(t,e,n,s,r=16){const o=this.roll;for(let a=0;a<r;a++){const c=a*2.39996,l=Math.sqrt(o())*s,u=1-l/s,h=new pn(t+fl(c)*l,e+s*(.17*u-.055),n+Xa(c)*l*.82),f=s*(.14+.41*o())*(.67+.47*u),d=[5268268,7704901,6389549,10201405,4481067][a%5];this.shape(new Ki(f).scale(1,.53,1),d,h.x,h.y,h.z),h.y+=f*.25;for(let p=0;p<4;p++){const v=.05+o()*.12;this.leaf(h,new pn(.11*fl(p*4+c),v,.11*Xa(p*4+c)),.022+.024*o(),p%2?10074182:6394173)}}}bloom(t,e,n,s,r,o=8){const a=new pn(t,e,n),c=new er().setFromAxisAngle(new pn(1,0,0),r);for(let l=0;l<o;l++){const u=l*2*qx/o,h=new pn(.62*s*fl(u),s*.095,.62*s*Xa(u)).applyQuaternion(c).add(a),f=new ws(1,6,4).scale(.52*s,.111*s,.245*s).rotateZ(.21).rotateY(-u).applyQuaternion(c);this.shape(f,l%2===0?16776698:16771797,h.x,h.y,h.z)}this.oval(16757787,t,e,n,.34*s,.235*s,.34*s,r)}posy(){const t=new pn(.06,.5,.16);this.shape(new ji(new Fu(new pn(.01,-.15,-.21),new pn(.12,.14,.04),t),10,.017,6),6851122,0,0,0),this.leaf(new pn(.06,.15,.01),new pn(-.29,.12,.09),.085,7836985),this.leaf(new pn(.078,.21,.045),new pn(.23,.11,.035),.082,9878343),this.bloom(t.x,t.y,t.z,.235,1.17,11)}}const{cos:dl,sin:as,PI:vi}=Math,us=9859147,$n=11635285,xi=7096367,Fn=3747626,pl=15315552,cs=5404004,Yx=2041904;function jx(){const i=new Go({vertexColors:!0,metalness:.17,roughness:.82});return i.onBeforeCompile=t=>{t.vertexShader=`varying vec3 casting;
`+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      casting=position;`),t.fragmentShader=`
      varying vec3 casting;
      float grain(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float fleck(vec2 p){
        vec2 a=floor(p), b=fract(p); b=b*b*(3.-2.*b);
        return mix(mix(grain(a),grain(a+vec2(1.,0.)),b.x),mix(grain(a+vec2(0.,1.)),grain(a+1.),b.x),b.y);
      }
    `+t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 p=casting.xy+casting.z*vec2(.67,-.48);
      float f=.50*fleck(p*4.)+.24*fleck(p*15.)+.17*fleck(p*61.)+.09*fleck(p*187.);
      float rain=fleck(p*vec2(59.,3.7));
      diffuseColor.rgb*=.62+.64*f+.09*rain+.16*grain(floor(234.*p));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.067,.148,.119),.64*smoothstep(.605,.77,f));
      diffuseColor.rgb*=.63+.37*smoothstep(.18,.29,f);
    `)},i}function qa(i,t,e,n,s,r,o){const a=e.length-1;for(let c=0;c<a;c++){const l=t*s[c],u=t*s[c+1]-l,h=e[c],f=e[c+1]-h,d=r[c],p=r[c+1]-d,v=n[c],g=n[c+1],m=(x,_)=>{const y=new Kr(x.map(([S,A])=>new _t(A*(v+(g-v)*S),S*f)),22),b=y.getAttribute("position");for(let S=0;S<b.count;S++){const A=b.getY(S)/f;b.setXYZ(S,b.getX(S)+A*u,b.getY(S),b.getZ(S)*o+A*p)}y.computeVertexNormals(),i.shape(y,_,l,h,d)};m([[-.02,.85],[.005,.93],[.046,.992],[.22,1.01],[.85,1.012],[.953,1],[.99,.955],[1.012,.83],[1.03,0]],c%3===1?8873546:us),m([[-.05,.82],[.024,.94],[.05,.98]],Fn),m([[.051,.99],[.072,1.006],[.115,1]],c===0||c===a-1?$n:xi);for(const x of[-1,1])i.oval(xi,l+u*.24+x*v*.92,h+.24*f,d+.24*p+v*.35,.035,.034,.035,0,0,0,6)}}function Zx(i){const t=Qt(i.scene,9,i.height(9,23),23);t.name="Garden keeper · Bronze & anemone",t.rotation.y=-1.13;const{x:e,y:n,z:s}=t.position,r=new ti(jx(),.19),o=new $x,a=new Go({vertexColors:!0,emissive:16754488,emissiveIntensity:.8}),c=new ti(a),l=O0();l.position.set(0,.023,.07),l.scale.set(4.3,1,2.5),l.material.opacity=.44,t.add(l),i.circle(e,s,1.05,n,n+5.52);const u=ne(6711);for(const T of[-1,1]){const M=.51*T,R=.1*T,L=l.clone();L.position.set(M,.032,R+.08),L.scale.set(1.43,1,2.05),t.add(L),r.turned(Fn,M,0,R+.09,[[.24,.012],[.323,.025],[.33,.1],[.27,.17]],1.58),r.turned(us,M,0,R+.098,[[.33,.1],[.345,.15],[.336,.24],[.29,.31],[.22,.39],[0,.424]],1.54);for(let I=-1;I<=1;I++)r.oval($n,M+.153*I,.165,R+.416-.044*Math.abs(I),.115,.125,.225,0,I*.18,0,10);r.rod(Fn,M,.4,R,.175,.26),qa(r,T,[.4,.62,.94,1.19],[.198,.23,.294,.265],[.51,.53,.575,.54],[R,R*.87,.092+R*.46,.1+R*.45],1.11),r.oval(Fn,T*.54,1.245,.09+R*.45,.228,.25,.25),r.rod(cs,T*.55,1.245,.09+R*.45,.163,.525,.163,0,0,vi/2),r.oval(xi,T*.54,1.25,.257+R*.45,.224,.222,.104),qa(r,T,[1.31,1.65,1.975,2.205],[.265,.34,.337,.287],[.54,.53,.464,.413],[.096+R*.45,.054,0,-.03],1.08),r.oval(Fn,.42*T,2.235,0,.237,.24,.241),o.cushion(M,.285,R+.217,.17,7);for(let I=0;I<14;I++){const O=u()*2*vi,V=.45+u()*1.56,B=M+V*dl(O),Y=R+V*as(O);o.cushion(B,.02,Y,.13+u()*.24,6),I%2&&o.bloom(B,.17,Y,.055+u()*.056,u()*.9)}}r.turned(xi,0,0,0,[[.05,2.08],[.49,2.152],[.63,2.234],[.65,2.33],[.47,2.51],[0,2.57]],.71),r.rod(Fn,0,2.53,0,.33,.37,.38);for(let T=0;T<3;T++)r.rod(T===2?cs:$n,0,2.446+.095*T,0,.395+T*.038,.055);r.seal(t),o.seal(t);const h=Qt(t,0,2.575,0),f=Qt(h,0,1.993,.112);r.turned(us,0,0,0,[[.05,-.01],[.49,.036],[.68,.15],[.866,.39],[.94,.63],[.955,.773],[.92,.833],[0,.833]],.785,44),r.turned(Fn,0,0,0,[[.91,.77],[.956,.779],[.98,.87]],.8,44),r.turned($n,0,0,0,[[.953,.79],[.99,.835],[1.006,.887]],.799,44),r.turned(9991251,0,0,0,[[1,.867],[1.053,1.061],[1.059,1.19],[1.021,1.36],[.911,1.527],[.713,1.652],[.403,1.751],[.12,1.787],[.005,1.788]],.8,44);for(let T=0;T<22;T++){const M=T*vi/11;r.oval(xi,as(M)*1.01,.915,dl(M)*.81,.029,.029,.029,0,0,0,6)}for(const T of[-1,1])r.oval(cs,.71*T,.634,.498,.142,.37,.106,-.27,T*.625,-T*.34),r.oval($n,.71*T,.634,.542,.092,.264,.076,-.27,T*.625,-T*.34),r.oval(pl,T*.089,1.14,.86,.044,.119,.022,0,0,-T*.76),r.oval(pl,T*.07,1.258,.84,.03,.084,.018,0,0,-T*.66);r.rod(pl,0,1.18,.859,.013,.323,.013,-.12),r.oval(cs,0,1.364,.82,.047,.086,.027,.3),r.turned(Fn,0,0,.068,[[.311,1.704],[.24,1.781],[.136,1.87],[.148,2.146],[0,2.16]],1);for(let T=0;T<3;T++)r.rod(T===2?cs:xi,0,1.79+T*.09,.075,.195-T*.018,.035);o.cushion(-.75,1.55,.098,.399),o.cushion(.66,1.6,-.2,.385),o.cushion(.103,1.718,-.37,.32),o.vine(-.665,1.556,.452,.66,.16),o.vine(.78,1.51,.38,.444,-.05),r.seal(h),o.seal(h),r.turned(xi,0,0,0,[[.01,-.025],[.278,.005],[.402,.102],[.438,.276],[.42,.531],[.19,.646],[0,.653]],.92,32),r.oval(Yx,0,.308,.183,.444,.266,.347,0,0,0,36),r.turned(9467477,0,0,0,[[.48,.412],[.463,.535],[.382,.682],[.265,.738],[.135,.776],[0,.78]],1.136,36),r.turned($n,0,0,0,[[.43,.399],[.502,.411],[.493,.444],[.467,.459]],1.142,36),r.turned(us,0,0,0,[[.245,-.015],[.392,.04],[.424,.123],[.367,.153]],1.218,32);for(const T of[-1,1])r.rod(Fn,.421*T,.302,0,.16,.115,.163,0,0,vi/2),r.rod($n,.486*T,.302,0,.108,.037,.108,0,0,vi/2),r.rod(cs,.51*T,.302,0,.068,.014,.068,0,0,vi/2),c.oval(16770214,T*.149,.284,.51,.042,.085,.026,0,T*.3);o.cushion(.136,.74,-.007,.223),o.bloom(.21,.882,.1,.081,.98),o.bloom(.095,.9,.074,.067,.71),r.seal(f),o.seal(f),c.seal(f);const d=[-1,1].map(T=>{const M=Qt(h,1.098*T,1.342,0),R=Qt(M,.35*T,-1.427,.04),L=Qt(R,-.015*T,-1.375,.046);r.oval(Fn,0,0,0,.303,.297,.315),r.rod(xi,.08*T,0,0,.209,.552,.209,0,0,vi/2),r.oval(us,.121*T,.078,0,.408,.355,.412),r.rod(cs,.475*T,.03,0,.166,.107,.134,0,0,vi/2),r.ring($n,.525*T,.033,0,.11,.019,0,vi/2),qa(r,T,[-1.366,-1.006,-.61,-.158],[.297,.319,.303,.236],[.35,.319,.232,.1],[.04,.008,0,0],1.045),o.cushion(.14*T,.338,0,.36),o.cushion(.269*T,.265,.192,.215),o.vine(T*.28,.294,.277,.61,.094*T),T===1&&(o.vine(.14,.31,.301,.81,.12),o.bloom(.215,.558,.073,.091,.74)),r.seal(M),o.seal(M),r.oval(Fn,0,0,0,.265,.269,.28),r.rod($n,0,0,0,.154,.596,.154,0,0,vi/2),qa(r,T,[-1.325,-1.087,-.821,-.436,-.079],[.174,.22,.274,.326,.29],[-.015,.047,.083,.061,0],[.046,.032,.02,.016,0],1.07);for(let I=0;I<2;I++)r.rod(I?cs:$n,.027*T,-1.169+I*.054,.037,.217,.031);r.oval(Fn,-.015*T,-1.361,.04,.16,.168,.16),r.seal(R),r.oval(us,0,-.171,0,.26,.239,.14),r.oval(xi,0,-.19,.095,.17,.148,.063);for(let I=0;I<4;I++){const O=(I-1.5)*.119,V=.212-.039*Math.abs(O/.18);r.oval(Fn,O,-.344,0,.062,.078,.064),r.rod($n,O,-.39-V*.42,.008,.059,V,.051,-.12),r.oval(xi,O,-.392-V,.024,.055,.066,.055),r.oval(us,O,-.45-V,.063,.055,.118,.053,-.453)}return r.oval($n,-T*.245,-.209,.098,.075,.161,.075,-.41,0,-T*.77),r.oval(us,-T*.298,-.328,.166,.063,.101,.076,-.42,0,T*.24),r.seal(L),{s:T,shoulder:M,elbow:R,palm:L}}),p=Qt(d[0].palm,0,-.34,.16);o.posy(),o.seal(p);const v=d.flatMap(({shoulder:T,elbow:M,palm:R})=>[{a:T,b:M,tip:new U,r:.4},{a:M,b:R,tip:new U,r:.33},{a:R,b:R,tip:new U(0,-.65,.06),r:.31}]);v.push({a:p,b:p,tip:new U(.06,.5,.16),r:.245});const g=v.map(()=>new e0),m=new U,x=new U;function _(){t.updateWorldMatrix(!0,!0);for(let T=0;T<g.length;T++){const M=v[T];g[T].start.setFromMatrixPosition(M.a.matrixWorld),g[T].end.copy(M.tip).applyMatrix4(M.b.matrixWorld)}}function y(T,M){if(Math.abs(T.x-e)>5+M||Math.abs(T.z-s)>5+M||Math.abs(T.y-n-2.6)>3+M)return!1;for(let R=0;R<g.length;R++)if(g[R].closestPointToPoint(T,!0,m),T.distanceToSquared(m)<(M+v[R].r)**2)return!0;return!1}_(),i.collider.moving(y);const b=[h,f,p,...d.flatMap(T=>[T.shoulder,T.elbow,T.palm])],S=b.map(T=>T.rotation.clone());let A=1/0,C=0,w=0;const E=()=>(A=0,"守望者俯下身，把一朵白花递到你面前。");return i.interact(e,n+2.45,s,10.2,"接过守望者的花",E),i.tick((T,M)=>{A+=M;const R=i.player.x-e,L=i.player.z-s,I=xt(20,5,Math.hypot(R,L,i.player.y-n)),O=Math.atan2(R,L)-t.rotation.y,V=Te.clamp(Math.atan2(as(O),dl(O)),-.78,.78),B=xt(0,2.55,A)*(1-xt(7,10,A)),Y=w,k=C;w+=Te.clamp(B-w,-.75*M,.75*M);for(let W=0;W<b.length;W++)S[W].copy(b[W].rotation);C=Te.damp(C,I,1.85,M),f.rotation.y=Te.damp(f.rotation.y,C*V+.038*as(T*.36),1.38,M),f.rotation.x=.118+.21*C+.154*w,f.rotation.z=-.095+.11*w+.03*as(T*.53),h.rotation.x=.048+.049*C+.091*w+.008*as(T*1.31),a.emissiveIntensity=.31+.78*C+1.24*w+.18*as(T*1.9);for(const{s:W,shoulder:rt,elbow:Ot,palm:Pt}of d){const dt=W<0?w:0;rt.rotation.set(-.038-.34*dt-.013*as(T+W),-.14*W*dt,W*(.126+.054*w)),Ot.rotation.set(-.142-1.334*dt,-W*.23*dt,-W*(.165+.28*dt),"ZYX"),Pt.rotation.x=-.15-.32*dt}if(p.rotation.x=w*1.75+.38,_(),Math.abs(R)<5&&Math.abs(L)<5){for(let W=0;W<4;W++)if(x.copy(i.player).y+=.36+.39*W,!!y(x,.36)){for(let rt=0;rt<b.length;rt++)b[rt].rotation.copy(S[rt]);w=Y,C=k,A-=M,_();break}}}),{offer:E,reset(){A=1/0,w=0}}}class Kx{constructor(t,e){this.ctx=t,this.music=t.createGain(),this.music.gain.value=0,this.duck=t.createGain(),this.music.connect(this.duck).connect(e),this.start()}ctx;track;music;duck;cueUntil=0;level=0;loader=new AbortController;async start(){try{const t=await fetch("/music/sky-theme.mp3",{signal:this.loader.signal});if(!t.ok)throw new Error("Audio file unavailable");const e=await this.ctx.decodeAudioData(await t.arrayBuffer());if(this.loader.signal.aborted)return;const n=this.track=this.ctx.createBufferSource();n.buffer=e,n.loop=!0,n.connect(this.music),n.start(),this.music.gain.setTargetAtTime(this.level,this.ctx.currentTime,.19)}catch(t){this.loader.signal.aborted||console.warn("未能加载配乐，保留游戏音效。",t)}}setLevel(t){this.level=t,this.track&&this.music.gain.setTargetAtTime(t,this.ctx.currentTime,.042)}soften(t){const e=this.ctx.currentTime;this.cueUntil=Math.max(this.cueUntil,e+t);const n=this.duck.gain;n.cancelScheduledValues(e),n.setTargetAtTime(.32,e,.024),n.setTargetAtTime(1,this.cueUntil,.32)}dispose(){this.loader.abort(),this.track?.stop(),this.track?.disconnect(),this.music.disconnect(),this.duck.disconnect()}}const Oi=(i,t)=>xt(t,0,i);class Jx{context;volume=.6;output;score;voices=new Map;noise;breeze;aloft=!1;lastMix=-1;lastX=NaN;lastZ=NaN;step=0;bird=2;bells=6;start(){if(!window.AudioContext)return;if(this.context){this.context.state==="suspended"&&this.context.resume();return}const t=this.context=new AudioContext,e=this.output=t.createGain();e.gain.value=this.volume,e.connect(t.destination),this.score=new Kx(t,e);const n=this.noise=t.createBuffer(1,t.sampleRate*5,t.sampleRate),s=n.getChannelData(0);for(let o=0;o<s.length;o++)s[o]=2*Math.random()-1;const r=(o,a,c,l)=>{const u=t.createBufferSource();u.buffer=n,u.loop=!0,u.playbackRate.value=l;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.value=a,h.Q.value=c;const f=t.createGain();if(f.gain.value=0,u.connect(h),o==="sky"){const d=t.createBiquadFilter(),p=t.createStereoPanner();d.type="lowpass",d.frequency.value=620,h.connect(d).connect(p).connect(f),this.breeze={pitch:h.frequency,pan:p.pan}}else h.connect(f);f.connect(e),u.start(0,Math.random()*3),this.voices.set(o,{source:u,gain:f})};r("air",180,.63,.71),r("gust",570,1.81,.62),r("sky",340,5.2,.84),r("water",830,.52,.84),r("brook",3400,.93,1.13),r("forest",5200,1.35,.83);for(const o of["resonance","clock"]){const a=t.createOscillator();a.type=o==="clock"?"triangle":"sine",a.frequency.value=o==="clock"?110.28:109.99;const c=t.createGain();c.gain.value=0,a.connect(c).connect(e),a.start(),this.voices.set(o,{source:a,gain:c})}t.state==="suspended"&&t.resume()}chime(t,e=!1){if(!this.context||!this.output)return;this.score?.soften(e?1.35:.85);const n=this.context.currentTime,s=[392,440,523.25,587.33][t];(e?[1,.75,1,1.5,2]:[1,1.5]).forEach((o,a)=>this.tone(n+a*.16,s*o,s*o,1.7,.064/(1+.5*a)))}playNote(t){if(!this.context||!this.output)return;const e=[392,493.88,587.33][t];if(!e)return;const n=this.context.currentTime;this.score?.soften(.5),this.tone(n,e,e,.94,.06),this.tone(n,2.01*e,2.01*e,.31,.012)}setMix(t){this.score?.setLevel(t)}focusSound(){this.score?.soften(.85)}setVolume(t){this.volume=Math.min(1,Math.max(0,t)),this.context&&this.output&&this.output.gain.setTargetAtTime(this.volume,this.context.currentTime,.043)}tone(t,e,n,s,r,o=0,a){if(r<33e-5)return;const c=this.context,l=c.createOscillator();l.frequency.setValueAtTime(e,t),a&&l.frequency.exponentialRampToValueAtTime(a,t+s*.19),l.frequency.exponentialRampToValueAtTime(n,t+s*.73);const u=c.createGain(),h=c.createStereoPanner();h.pan.value=o,u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(r,t+Math.min(.022,s*.24)),a&&u.gain.exponentialRampToValueAtTime(r*.56,t+s*.53),u.gain.exponentialRampToValueAtTime(1e-4,t+s),l.connect(u).connect(h).connect(this.output),l.start(t),l.stop(t+s)}stepSound(t,e){const n=this.context,s=n.currentTime,r=n.createBufferSource();r.buffer=this.noise,r.playbackRate.value=.74+Math.random()*.23;const o=n.createBiquadFilter();o.type="bandpass",o.frequency.value=e?520:2200,o.Q.value=e?1.3:.96;const a=n.createGain();a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(t,s+.024),a.gain.exponentialRampToValueAtTime(1e-4,s+.19),r.connect(o).connect(a).connect(this.output),r.start(s,Math.random()*4),r.stop(s+.21),this.tone(s,e?154:112,65,.118,t*.22)}update(t,e,n,s){const r=this.context;if(!r||r.state!=="running")return;const{x:o,y:a,z:c}=e,l=r.currentTime;if(!n&&this.volume>0){const A=Math.hypot(o-this.lastX,c-this.lastZ);A<2&&(this.step+=A),this.step>1.21&&(this.step%=1.21,this.stepSound(.094,Math.abs(o)<5&&c>=-90))}if(this.lastX=o,this.lastZ=c,this.bird-=t,this.bells-=t,l-this.lastMix<.08)return;this.lastMix=l;const u=(A,C,w=.33)=>this.voices.get(A).gain.gain.setTargetAtTime(C,l,w),h=.7+.17*Math.cos(.36*l)+.12*Math.cos(.82*l),f=(A,C,w=4)=>Math.hypot(o-A,c-C,a-w),d=Oi(f(0,-24),39),p=Oi(f(0,-90),108),v=Oi(Math.abs(a-5),66)*Oi(Math.hypot(o,c),264)*(1-d),g=Math.max(xt(12,44,a),xt(232,310,Math.hypot(o,c))),m=Math.sqrt(rn(-a/247)),x=2+m*42-4*(1-xt(0,.19,m)),_=Math.min(...qi.map(A=>Math.hypot(o-A.x-A.ux*x,c-A.z-A.uz*x,Math.max(0,a*1.65,-247-a)))),y=Oi(_,56),b=Math.max(Oi(Math.hypot($r(o,c),a),17),Oi(f(-15,20),19)),S=Oi(f(9,23),18);if(u("air",((n?.32:.24)*(1-g)+.064*g)*h*(1-.79*d)),u("gust",(n?.09:.041)*(1-g)*h*(1-.72*d)),u("sky",g*(.12+.043*Math.sin(.54*l)+.026*Math.sin(.93*l))*(1-d)),this.breeze?.pitch.setTargetAtTime(340+62*Math.sin(l*.46)+34*Math.cos(l*.87),l,.28),this.breeze?.pan.setTargetAtTime(.54*Math.sin(l*.33)+.13*Math.cos(l*.61),l,.33),u("water",.38*y+.081*b,.16),u("brook",.097*b+.064*y,.16),u("forest",(.044*p+.024*v)*h*(1-g)),u("resonance",(.037*d+.022*S)*(.84+.12*Math.sin(l*2.6))),u("clock",.016*d+.025*S),!!this.volume){if(!this.aloft&&g>.66?(this.aloft=!0,this.bird=Math.min(this.bird,1.4)):g<.3&&(this.aloft=!1),this.bird<=0){this.bird=this.aloft?3+Math.random()*3.8+s*4:2.2+Math.random()*6.1;const A=(.021*v+.019*p+.005*Oi(f(0,178),43))*(1-s)*(1-g),C=1460+Math.random()*570,w=Math.random()*1.6-.8;this.tone(l,C*.79,C*1.24,.182,A,w),this.tone(l+.179,C*1.19,C*.91,.221,A*.7,w),Math.random()<.55&&this.tone(l+.419,C*.98,C*1.16,.144,A*.63,w);const E=.023*g*(1-.78*s)*(1-d);if(E>.001){const T=1050+Math.random()*510;this.tone(l,T*.83,T*.72,.24+Math.random()*.1,E,w,T*1.13),this.tone(l+.28+Math.random()*.14,T*.91,T*.87,.19,E*.66,w*.87,T*1.28),Math.random()<.46&&this.tone(l+.84,T*.82,T*.65,.32,E*.35,-w,T*.96)}for(let T=0;T<4;T++)this.tone(l+T*.161,3700,3811,.12,s*v*.011,-w)}if(this.bells<=0){this.bells=9+Math.random()*12;const A=(.009+.008*s+.019*p+.013*d)*(1-.72*g),C=Math.random()-.5;for(const[w,E]of[659.25,987.77,880].entries()){const T=l+w*.48+Math.random()*.27;this.tone(T,E,E,3.4,A,C),this.tone(T,E*2.029,E*2.015,1.2,A*.35,C)}}b>.2&&Math.random()<.135&&this.tone(l,430+Math.random()*210,1e3,.097,.014*b)}}dispose(){this.score?.dispose(),this.score=void 0;for(const{source:t}of this.voices.values())t.stop();this.voices.clear(),this.context?.close(),this.context=this.output=this.noise=void 0,this.breeze=void 0,this.aloft=!1,this.lastMix=-1}}function Qx(){const i=[],t=[],e=[],n=[],c=new ut;function l(f,d,p,v,g=0){const m=i.length/3;return i.push(f,d,p),c.setHex(v),t.push(c.r,c.g,c.b),e.push(g),m}function u(f,d,p){const v=i.length/3;for(const[g,[m,x,_,y,b]]of p.entries())for(let S=0;S<d;S++){const A=2*Math.PI*S/d;if(l(f+_*F(A),x+y*Q(A),m,b),!g)continue;const C=v+g*d+S,w=v+g*d+(S+1)%d;n.push(C-d,C,w,w,w-d,C-d)}}u(0,10,[[-.51,.034,.01,.01,7112859],[-.33,.047,.103,.089,13293274],[-.1,.017,.164,.147,16774361],[.15,.009,.173,.162,16774361],[.29,.041,.132,.125,16774361],[.37,.106,.116,.118,16774361],[.47,.115,.104,.103,16774361],[.54,.106,.044,.059,16774361]]),u(0,6,[[.51,.115,.054,.048,15310393],[.638,.098,.031,.03,16762179],[.71,.074,0,0,12150821]]);for(const f of[-1,1]){u(.109*f,6,[[.399,.139,0,0,2571860],[.425,.139,.013,.021,1254451],[.446,.139,0,0,2571860]]);let d=0;for(const[p,v,g,m,x]of[[.092,.22,-.22,.065,16774361],[.38,.24,-.19,.052,13293274],[.78,.155,-.193,.042,7112859],[1.04,.073,-.208,.031,7112859],[1.28,-.08,-.255,.018,2571860],[1.52,-.282,-.308,.008,2571860]]){const _=l(f*p,.056,v,x,1);if(l(f*p,.056+m,.64*v+.36*g,x,1),l(f*p,.052,g,x,1),l(f*p,.056-m*.57,.64*v+.36*g,13293274,1),d)for(let y=0;y<4;y++){const b=(y+1)%4;n.push(d+y,_+y,_+b,d+y,_+b,d+b)}d=_}for(let p=0;p<11;p++){const v=.2+.113*p,g=.045-.17*v*v,m=.024+.144*v,x=.34-.073*v,_=l(f*(v-.082),.054,g,7112859,1);l(f*(v+.072),.052,g,7112859,1),l(f*(v+m+.064),.029,g-x*.76,p<7?13293274:2571860,1),l(f*(v+m),.018,g-x,p<7?16774361:2571860,1),l(f*(v+m-.076),.034,g-x*.87,p<7?13293274:2571860,1),n.push(_,_+1,_+2,_,_+2,_+3,_,_+3,_+4)}}for(let f=-3;f<=3;f++){const d=.069*f,p=-.736+.012*Math.abs(f),v=l(d*.26-.05,.056,-.291,7112859);l(d*.26+.05,.056,-.291,7112859),l(d+.041,.076,p+.04,13293274),l(d,.08,p,16774361),l(d-.044,.076,p+.04,13293274),n.push(v,v+1,v+2,v,v+2,v+3,v,v+3,v+4)}const h=new re;return h.setAttribute("position",new Rt(i,3)),h.setAttribute("color",new Rt(t,3)),h.setAttribute("wing",new Rt(e,1)),h.setIndex(n),h.computeVertexNormals(),h}function t_(i){const t=ne(319),n=[{count:5,rx:44,rz:24,z:98,y:28.8,phase:1.06,rate:.251,size:.73},{count:9,rx:350,rz:345,z:0,y:161,phase:1.69,rate:.039,size:1.57},{count:7,rx:387,rz:383,z:0,y:77,phase:-.18,rate:-.033,size:1.41},{count:8,rx:319,rz:320,z:0,y:54,phase:3.15,rate:.042,size:1.22}].flatMap((l,u)=>Array.from({length:l.count},(h,f)=>{const d=Math.ceil(f/2),v=(f%2?1:-1)*d*(u?7.26:2.51);return{...l,rx:l.rx+v,rz:l.rz+v,lag:d*(u?1.42:.46)+t()*.14,y:l.y+(t()-.5)*(u?14:1.7),lift:u?13:7.4,size:l.size*(.89+t()*.22),seed:t()*6.28}})),s=new Vo(new Float32Array(n.length*2),2),r=Qx();r.setAttribute("pose",s.setUsage(Oo));const o=new Ue({vertexColors:!0,side:Se});o.onBeforeCompile=l=>{l.vertexShader=`
      attribute float wing;
      attribute vec2 pose;
      vec2 turnWing(vec2 p,float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c)*p;
      }
      vec3 fold(vec3 p,bool isPosition){
        if(wing<0.5)return p;
        float s=sign(position.x);
        bool tip=abs(position.x)>.78;
        vec2 joint=vec2(.095,.056);
        vec2 reach=vec2(.685,0.);
        vec2 v=vec2(s*p.x,p.y);
        if(isPosition)v-=joint+(tip?reach:vec2(0.));
        v=turnWing(v,tip?pose.y:pose.x);
        if(isPosition)v+=joint+(tip?turnWing(reach,pose.x):vec2(0.));
        return vec3(v.x*s,v.y,p.z);
      }
    `+l.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=fold(objectNormal,false);`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed=fold(transformed,true);`).replace("#include <project_vertex>",`#include <project_vertex>
vColor*=1.-.956*smoothstep(85.,410.,-mvPosition.z);`)};const a=new sn(r,o,n.length);a.name="Gulls • lake and outer currents",a.frustumCulled=!1,a.instanceMatrix.setUsage(Oo),i.scene.add(a);const c=new le;i.tick(l=>{n.forEach((u,h)=>{const f=u.phase+(l-u.lag)*u.rate,d=F(f),p=Q(f),v=-u.rx*d*u.rate,g=u.rz*p*u.rate,m=-2*u.lift*F(2*f)*u.rate,x=Math.hypot(v,g),_=Math.atan(u.rx*u.rz*u.rate**3/(9.81*x)),y=xt(-.36,.68,F(l*(.79+u.seed*.029)+u.seed)+.11*m),b=l*(10.2+u.seed*.39)/Math.sqrt(u.size)+u.seed,S=.13+y*F(b)*.67;s.setXY(h,S,-.085+y*(.89*F(b-.64)-.11)),c.position.set(u.rx*p,u.y+u.lift*Q(2*f)-.07*y*F(b),u.z+u.rz*d),c.rotation.set(-Math.atan2(m,x),Math.atan2(v,g),_+.063*Q(l*1.38+u.seed),"YXZ");const A=i.camera.position.distanceTo(c.position)/u.size;c.scale.setScalar(u.size*Math.max(1e-4,xt(.7,3,A))),c.updateMatrix(),a.setMatrixAt(h,c.matrix)}),s.needsUpdate=a.instanceMatrix.needsUpdate=!0})}function e_(i){t_(i),Jv(i)}function n_(i,t){const e=i.aspect,n=e<1.08;i.position.set(242+F(t*.047)*53,156+F(t*.063)*10,834),i.lookAt(0,-14,0),i.fov=Te.radToDeg(2*Math.atan(n?Math.max(.52,.348/e):Math.max(.319,.51/e))),i.updateProjectionMatrix(),i.projectionMatrix.elements[8]=n?0:-.355,i.projectionMatrix.elements[9]=n?e<.55?-.34:-.395:-.024,i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}function B0(i,t){const e=.39-.28*t,n=642+122*t;i.position.set(n*F(e),80+39*t,n*Q(e)),i.lookAt(0,79+25*t,0),i.fov=Te.radToDeg(2*Math.atan(Math.max(.422,.49/i.aspect))),i.updateProjectionMatrix()}const fu=["环岛巡航","云上俯瞰","朝向穹顶","飞瀑入云","生命之树","石庭守望者","穿行回廊","远空全景"];function i_(i,t,e,n,s,r){const o=e*.081,a=.5-.5*Q(e*.19);function c(l,u,h,f,d,p,v=52){i.position.set(l,u,h),i.lookAt(f,d,p),i.rotateY(-n),i.rotateX(-s),i.fov=Te.clamp(v*r/Math.min(1,i.aspect),20,95),i.updateProjectionMatrix()}switch(t){case 0:return c(650*F(o+.38),-19+213*Q(o*2+.92),650*Q(o+.38),0,-23,0,44);case 1:return c(F(o*.76)*177,404+90*F(o),Q(o*.76)*191,0,0,0,61);case 2:return c((-21+8*a)*(1-a),42-35*a,179-160*a,0,34-25*a,-16,55);case 3:{const l=qi[0],u=-16-144*a,h=3+42*Math.sqrt(-u/247);return c(171+26*a,46-236*a,278+35*a,l.x+l.ux*h,u,l.z+l.uz*h,58)}case 4:return c(182*F(o+.75),127+24*F(o*1.8),-90+182*Q(o+.75),0,95,-90,64);case 5:return c(9+8.8*F(-1.42+.51*a),6.3+1.18*a,23+8.8*Q(-1.42+.51*a),9,6.87,23,43);case 6:return c(-.8,7+6*F(mt*a),180-194*a,0,10,125-155*a,62);default:return c(-441+303*a,199-97*a,1080-480*a,0,-17,0,44)}}const s_={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Tc{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const r_=new ku(-1,1,1,-1,0,1);class o_ extends re{constructor(){super(),this.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rt([0,2,0,0,2,0],2))}}const a_=new o_;class c_{constructor(t){this._mesh=new te(a_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,r_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class k0 extends Tc{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Pu.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new c_(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class xf extends Tc{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class l_ extends Tc{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class u_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new _t);this._width=n.width,this._height=n.height,e=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tr}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new k0(s_),this.copyPass.material.blending=Gi,this.clock=new nm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xf!==void 0&&(o instanceof xf?n=!0:o instanceof l_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class h_ extends Tc{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ut}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}function f_(i,t){const e=new hi(1,1,{samples:2,type:ui}),n=new u_(t,e),s=new h_(i.scene,i.camera),r=new k0({uniforms:{tDiffuse:{value:null},full:{value:!1},night:{value:0},size:{value:new _t}},vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 vUv;uniform sampler2D tDiffuse;
      uniform vec2 size;uniform bool full;uniform float night;
      void main(){
        vec3 c=texture2D(tDiffuse,vUv).rgb;
        if(full){
          vec3 glow=vec3(0.);
          for(int i=0;i<12;i++){
            float a=float(i)*2.4;
            vec2 uv=vUv+vec2(cos(a),sin(a))*(3.+float(i))/size;
            vec3 pix=texture2D(tDiffuse,uv).rgb;
            glow+=smoothstep(.72,1.,max(pix.r,max(pix.g,pix.b)))*pix;
          }
          c+=glow*.009;
        }
        float brightness=dot(c,vec3(.2126,.7152,.0722));
        c=mix(vec3(brightness),c,1.115);
        c=max(vec3(0.),(c-.22)*1.105+.233);
        c+=vec3(.004,.015,.026)*(1.-smoothstep(.0,.22,brightness))*(1.-night*.85);
        c*=1.-.32*dot(vUv-.5,vUv-.5);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});return n.addPass(s),n.addPass(r),{draw(){if(i.quality===0){t.render(i.scene,i.camera);return}r.uniforms.full.value=i.quality===2,r.uniforms.night.value=i.night,n.render()},resize(){const o=t.getDrawingBufferSize(r.uniforms.size.value);n.setSize(o.x,o.y)},dispose(){r.dispose(),s.dispose(),n.dispose()}}}const d_={code:'<path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"/>',document:'<path d="M14 2H5v20h14V7l-5-5Zm0 0v6h5M8.5 12h7m-7 4h5"/>',external:'<path d="M5 19 19 5M6 5h13v13"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-2.8 6.2-6.2 2.8 2.8-6.2ZM10.3 10.3l3.4 3.4"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.3M8.5 9h.3M12 9h.3M15.5 9h.3M19 9h.3M5 12h.3M8.5 12h.3M12 12h.3M15.5 12h.3M19 12h.3M8 15h8"/>',star:'<path d="m10.5 3 2.4 7.6 7.6 2.4-7.6 2.4-2.4 7.1-2.4-7.1L1 13l7.1-2.4Z" /><path d="M19 1v6m-3-3h6"/>',flag:'<path d="M5 22V3c5-4 9 3 15 0l-3 5 3 5c-6 3-10-4-15 0"/>',check:'<path d="m4 12 5 5L20 6"/>',sound:'<path d="M11 4 5 9H2v6h3l6 5zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>',mute:'<path d="M11 4 5 9H2v6h3l6 5zM16 9l6 6M22 9l-6 6"/>',fullscreen:'<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>',settings:'<circle cx="12" cy="12" r="3.6"/><path d="m10 2-.6 2.2-2 .9-2.1-1.2-2.4 2.6 1.3 2.1-.8 1.8L1.5 11v3l2.3.8.7 1.7-1 2 2.6 2.3 2.1-1.1 1.6.6.7 2h3.3l.6-2.1 1.9-.8 2 1 2.5-2.5-1.1-2 .8-1.8 2-.6V10l-2.1-.6-.9-1.9 1.1-2-2.5-2.3-1.9 1-1.9-.7-.7-1.5Z"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',sunrise:'<path d="M2 17h20M6 21h12M7 17a5 5 0 0 1 10 0M12 9V2m-3 3 3-3 3 3M4 9l2 2M18 11l2-2M2 13l1.5.6m17 0L22 13"/>',sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2.4 2.4M17.6 17.6 20 20M4 20l2.4-2.4M17.6 6.4 20 4"/>',sunset:'<path d="M2 16h20M5 19h14M8 22h8M6 16a6 6 0 0 1 12 0M12 3v4M4 7l2 2M18 9l2-2M2 12l1.5.6m17 0L22 12"/>',moon:'<path d="M20.8 14A9.2 9.2 0 1 1 10 3.2 7.85 7.85 0 0 0 20.8 14Z"/><path d="M17 2v6M14 5h6M20 9v2m-1-1h2"/>',camera:'<path d="M2 8Q2 6 4 6h4l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2Z"/><circle cx="12" cy="12.8" r="4.25"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',play:'<path d="m6 3 14 9-14 9Z"/>',prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',hide:'<path d="M2 12q10-15 20 0-10 15-20 0ZM3 3l18 18"/><circle cx="12" cy="12" r="3"/>',fly:'<path d="M12 20q0-9 10-15-2 10-10 15ZM12 20Q12 11 2 5q2 10 10 15Z"/>',view:'<path d="M2 12q10-15 20 0-10 15-20 0Z"/><circle cx="12" cy="12" r="3"/>'},ge=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d_[i]}</svg>`,mn=(i,t,e)=>`<button type="button" id="${i}" title="${e}" aria-label="${e}">${ge(t)}</button>`,p_=`<svg class="seal" viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="jewel" x2=".7" y2="1"><stop stop-color="#fafffb"/><stop offset=".36" stop-color="#86fff7"/><stop offset="1" stop-color="#167ca4"/></linearGradient>
    <g id="wing" fill="currentColor">
      <path d="M111 46C92 33 60 42 18 21Q33 39 78 42L97 44Q77 45 60 44 87 48 102 52Z"/>
      <path d="M104 54Q69 47 38 43Q60 57 91 56L102 58Z"/>
      <path d="M103 60 60 56Q77 66 104 63ZM107 65 79 65Q92 72 109 68Z"/>
      <path d="m105 70-14 5q10 1 20-5ZM76 33l-15-7 29 7ZM45 28 14 14l12 10Z"/>
      <path d="M40 10q22 15 60 22" fill="none" stroke="currentColor" stroke-width=".9"/>
    </g>
  </defs>
  <g stroke="currentColor"><circle cx="130" cy="51" r="35" stroke-dasharray="1 4"/><circle cx="130" cy="51" r="30" stroke-width=".8"/>
  <path d="M130 11 151 51 130 91 109 51Z" stroke-width="1.5"/>
  <path d="M130 25 143 50 130 75 117 50Z" fill="url(#jewel)" stroke-width="1.7"/><path d="m130 25-3 25 3 25 4-25ZM117 50h26" stroke-width=".8"/></g>
  <use href="#wing"/><use href="#wing" transform="translate(260 0) scale(-1 1)"/>
  <path fill="currentColor" d="m130 0 2 7 5 1-5 2-2 7-2-7-5-2 5-1ZM130 87l2 9 5 1-5 2-2 8-2-8-5-2 5-1Z"/>
</svg>`,H0=["柔和清晨","晴朗午后","梦幻黄昏","宁静星夜"],st=i=>document.getElementById(i);function m_(){st("interface").innerHTML=`
  <section id="title">
    ${p_}
    <h1>LAPUTA</h1>
    <div class="subtitle"><i></i>THE LOST KINGDOM<i></i></div>
    <button id="storyStart"><span>开始冒险</span></button>
    <div id="titleLinks"><button id="enter">${ge("fly")}自由探索</button><i></i>
    <button id="recap">${ge("play")}剧情回顾</button><i></i>
    <button id="options">${ge("settings")}设置</button></div>
    <nav id="projectLinks" aria-label="项目资源">
      <a href="https://github.com/Grente/SkyCityGame" target="_blank" rel="noopener noreferrer"
        title="在新标签页查看 GitHub 项目源码">${ge("code")}项目源码${ge("external")}</a>
      <a href="https://github.com/Grente/SkyCityGame/blob/main/docs/PRD.md" target="_blank" rel="noopener noreferrer"
        title="在新标签页查看游戏开发提示词">${ge("document")}提示词${ge("external")}</a>
    </nav>
  </section>
  <section id="story" aria-label="剧情模式">
    <button id="storyExit" aria-label="返回标题">${ge("prev")}<span>返回标题</span></button>
    <nav id="chapters" aria-label="选择章节">
      ${["I","II","III","IV"].map((i,t)=>`<button id="chapter${t}">${i}</button>`).join("<i></i>")}
    </nav>
    <div id="caption">
      <div id="passage" aria-live="polite" aria-atomic="true">
        <div id="chapterName"></div>
        <h2 id="storyTitle"></h2>
        <p id="storyText"></p>
      </div>
      <button id="storyNext"><kbd>E</kbd><span id="storyAction"></span>${ge("next")}</button>
    </div>
  </section>
  <div id="tools">
    <button id="collection" aria-label="彩蛋图鉴" title="彩蛋图鉴">${ge("star")}<span id="secretCount"></span></button>
    ${mn("photo","camera","摄影模式 P")}${mn("options2","settings","设置与暂停 Esc")}
  </div>
  <div id="audio"><button id="sound"></button><i></i>${mn("full","fullscreen","切换全屏")}</div>
  <div id="time">${["sunrise","sun","sunset","moon"].map((i,t)=>mn("time"+t,i,H0[t]+" · "+(t+1))).join("<i></i>")}</div>
  <aside id="expedition">
    <button id="minimap" title="打开全图传送 · Tab" aria-label="打开全图传送">
      <span id="lens"><img id="tile" alt="">
        <svg viewBox="0 0 200 200" id="compassRose" aria-hidden="true">
          <path id="smallRoute"/><circle cx="100" cy="100" r="94" stroke-dasharray="1 8.84" stroke-width="4" fill="none" stroke="#fff9dcab"/>
        </svg>
        <i id="miniGoal"></i><i id="miniSelf" class="you"></i>
      </span>
      <b class="magnetic">N</b><span class="mapLink">${ge("map")}全图</span>
    </button>
    <button id="taskCard" title="打开任务手册" aria-label="查看任务和路线">
      <span class="taskHead"><span id="taskName"></span><span id="stepCount"></span></span>
      <strong id="goalTitle"></strong>
      <span id="goalHint"></span>
      <span class="direction">${ge("compass")}<span id="distance"></span>${ge("next")}</span>
    </button>
  </aside>
  <div id="beacon"><span id="beaconRange"></span><i></i></div>
  <aside id="controls">
    <div id="shortcuts">
      <span><kbd>WASD</kbd>移动</span><span><kbd>拖动</kbd>环视</span>
      <button id="quickFly"><kbd>F</kbd><span>飞行</span></button>
      <button id="quickJump"><kbd>空格</kbd><span>跳跃</span></button>
      <button id="quickUse"><kbd>E</kbd>互动</button><button id="quickView"><kbd>C</kbd>视角</button>
    </div>
    <button id="how" aria-label="如何控制" aria-controls="howPanel" aria-expanded="false">${ge("keyboard")}如何控制 ${ge("next")}</button>
    <div id="howPanel" hidden>
      <strong>操作指南</strong>${mn("closeHow","close","收起操作指南")}
      <div id="guideLines"></div>
      <p>点击左上角小地图，可传送到岛上任意地点。</p>
    </div>
  </aside>
  <button id="action"></button>
  <div id="flight">空中飞行　 Space 上升　 Q 下降　 F 着陆</div>
  <div id="notice" role="status"></div>
  <div id="memory" role="status"></div>
  <div id="finale" hidden>
    <div id="skyFade"></div>
    <div id="finaleText">
      <div class="subtitle"><i></i>四章完成<i></i></div>
      <strong>愿你一路顺风</strong>
    </div>
    <button id="leaveFinale" type="button">继续探索 ${ge("next")}</button>
  </div>
  <dialog id="atlas" aria-label="全图传送">
    <div id="mapLayout">
      <div id="islandChart" title="点击岛面传送">
        <img id="chartImage" alt="天空之城全图，北方朝上" draggable="false">
        <svg id="course" viewBox="0 0 530 530" aria-hidden="true"><path id="fullRoute"/></svg>
        <div id="landmarks"></div><div id="pins"></div>
        <button id="searchZone" hidden aria-label="传送到彩蛋搜索区域"></button>
        <i id="onMap" class="you"></i><b class="magnetic">N</b>
        <span id="mapFeedback" role="status">点击岛面或地标传送</span>
      </div>
      <div id="mapBook">
        <header><span>天空之城</span>${mn("closeAtlas","close","关闭地图")}</header>
        <nav id="sheets">${["全图传送","章节任务","彩蛋图鉴"].map((i,t)=>`<button id="sheet${t}">${i}</button>`).join("")}</nav>
        <section id="pageNotes" tabindex="-1"></section>
      </div>
    </div>
  </dialog>
  <nav id="film">
    ${mn("back","prev","上一镜头 ←")}
    <select id="shots" aria-label="摄影路线">${fu.map((i,t)=>`<option value="${t}">${t+1}　${i}</option>`).join("")}</select>
    ${mn("forward","next","下一镜头 →")}<i></i>
    ${mn("freeze","pause","播放或暂停 空格")}${mn("snap","camera","保存画面 K")}${mn("hide","hide","隐藏界面 H")}${mn("exit","close","退出摄影 Esc")}
  </nav>
  <div id="touch"><div id="stick"><i></i></div><div id="pad">
    ${mn("switch","view","切换视角")}${mn("wings","fly","飞行或降落")}<button id="up" aria-label="跳跃或上升">↑</button><button id="down" aria-label="下降">↓</button>
  </div></div>
  <dialog id="panel">
    <form method="dialog">
      ${mn("dismiss","close","关闭设置")}
      <header>SETTINGS</header>
      <div class="row"><label>画面质量</label><div id="levels">${["低","中","高"].map((i,t)=>`<button type="button" id="level${t}">${i}</button>`).join("")}</div></div>
      ${[["volume","总音量"],["musicVolume","背景音乐"]].map(([i,t])=>`<div class="row mixer"><label for="${i}">${t}</label><output for="${i}" id="${i}Readout"></output><input id="${i}" type="range" min="0" max="100" step="1"></div>`).join("")}
      <div class="row"><label for="sense">视角灵敏度</label><input id="sense" type="range" min="25" max="200" step="5"></div>
      <h2>操作指南</h2>
      <dl>
        <dt>Tab · ?</dt><dd>全图传送 · 如何控制</dd>
        <dt>W A S D · Shift</dt><dd>移动 · 加速</dd>
        <dt>鼠标拖动 · C</dt><dd>环视 · 切换视角</dd>
        <dt>Space · E</dt><dd>跳跃 · 互动</dd>
        <dt>F · Space / Q</dt><dd>飞行 · 上升 / 下降</dd>
        <dt>1 – 4 · H</dt><dd>时间 · 隐藏界面</dd>
        <dt>P · K</dt><dd>摄影模式 · 截图</dd>
        <dt>Esc</dt><dd>暂停或返回</dd>
      </dl>
      <div id="return">
        <button id="respawn" type="button">回到花园</button>
        <button id="restart" type="button">重新开始游戏</button>
        <button id="home" type="button">返回标题</button>
      </div>
      <button id="done">完成</button>
    </form>
  </dialog>
  <dialog id="restartDialog" aria-labelledby="restartTitle" aria-describedby="restartHint">
    <header id="restartTitle">重新开始游戏？</header>
    <p id="restartHint">将从第一章重新出发，清空全部章节进度和已收集的彩蛋。音量和画面设置会保留。</p>
    <div><button id="cancelReset" autofocus>取消</button><button id="confirmReset">确认重新开始</button></div>
  </dialog>`}const Ge=(i,t)=>new ut(i).multiplyScalar(t),$a=new ut,ml=new U,gl=new U,Ya=new U,ja=new U,xo=new U,Za=new U,g_=new U(0,1,0),v_=new U(1,0,0);class Ie{positions=[];normals=[];colors=[];indices=[];face(t,e,n,s,r){const o=this.positions.length/3;ml.fromArray(n).sub(gl.fromArray(e)),gl.set(s[0]-e[0],s[1]-e[1],s[2]-e[2]),Ya.crossVectors(ml,gl).normalize(),$a.set(t);for(const a of r?[e,n,s,r]:[e,n,s])this.positions.push(a[0],a[1],a[2]),this.normals.push(Ya.x,Ya.y,Ya.z),this.colors.push($a.r,$a.g,$a.b);this.indices.push(o,o+1,o+2),r&&this.indices.push(o,o+2,o+3)}box(t,e,n,s,r,o,a){const c=e-r*.5,l=e+r*.5,u=s+a*.5,h=s-a*.5,f=n+o;this.face(t,[c,n,u],[l,n,u],[l,f,u],[c,f,u]),this.face(t,[l,n,u],[l,n,h],[l,f,h],[l,f,u]),this.face(t,[l,n,h],[c,n,h],[c,f,h],[l,f,h]),this.face(t,[c,n,h],[c,n,u],[c,f,u],[c,f,h]),this.face(t,[c,f,u],[l,f,u],[l,f,h],[c,f,h]),this.face(t,[c,n,h],[l,n,h],[l,n,u],[c,n,u])}beam(t,e,n,s,r=s,o=5){ja.fromArray(n).sub(ml.fromArray(e)).normalize(),xo.crossVectors(ja,Math.abs(ja.y)<.94?g_:v_).normalize(),Za.crossVectors(ja,xo);const a=(u,h,f)=>{const d=f*Q(h),p=f*F(h);return[u[0]+xo.x*d+Za.x*p,u[1]+xo.y*d+Za.y*p,u[2]+xo.z*d+Za.z*p]};let c=a(e,0,s),l=a(n,0,r);for(let u=1;u<=o;u++){const h=2*mt*u/o,f=a(e,h,s),d=a(n,h,r);this.face(t,c,f,d,l),o>=8&&(this.face(t,f,c,e),this.face(t,l,d,n)),c=f,l=d}}rope(t,e,n,s){let r=s(0);for(let o=1;o<=n;o++){const a=s(o/n);this.beam(t,r,a,e,e,4),r=a}}finish(t,e,n="paint"){const s=new re;s.setAttribute("position",new Rt(this.positions,3)),s.setAttribute("normal",new Rt(this.normals,3)),s.setAttribute("color",new Rt(this.colors,3)),s.setIndex(this.indices);const r={side:Se,vertexColors:!0},o=n==="paint"?new Ue(r):new Xe(r),a=new te(s,o);return a.name=e,a.castShadow=a.receiveShadow=n==="paint",t.add(a),a}}function V0(i,t=!1){const e=new Ie,n=ne(t?763:578),s=new ut(t?11785696:15781799);for(let r=0;r<4;r++){const o=(t?290:185)+r*158,a=new ut([3757668,5862279,8756131,11319477][r]),c=n()*35,l=190;let u=[];for(let h=0;h<=l;h++){const f=(h/l-.5)*2.85,d=.108*F(c+f*7)+.064*F(f*11-r)+.042*F(f*21+r)+.011*F(f*67)+.009*Q(f*95)+n()*.013,p=t?98+o*(.038*r+d):137+o*(.021*r+d*.73),v=[];for(let g=0;g<9;g++){const m=g/8,x=qe(p,-215,m),_=[f*o+m*o*.08*F(c+f*9),x,-o+o*(.22*m+.045*Q(f*33)+n()*.015)];if(v.push(_),g===0||h===0)continue;const y=.89+.13*F(f*32)+n()*.085,b=Ge(a,y).lerp(s,.68*rn((129-x)*.007));e.face(b,u[g-1],u[g],_,v[g-1])}u=v}}e.finish(i,"Distant rain ridges","matte")}const Yn=6438965,ki=3687504,Ai=5522244,_f=13997908,Yo=10572862,yf=[15978385,15521712,12817516,13867371,14200451],Mf=[11883577,8864568,13728581,4678250,7553334];function Ro(i,t){const e=Math.abs(i+4*F((t-14)*.046)),n=xt(8,20,e),s=122+1.93*F(i*.25)+1.12*F(t*.3)-t*.18+Math.max(0,e-29)*.45;return qe(27+Q(t*.07)*9,s,n)}function x_(i,t){const e=ne(763),n=(o,a)=>[o,Ro(o,a),a],s=new Ie;for(let o=-185;o<62;o+=3)for(let a=-170;a<170;a+=2){const c=n(a,o),l=Ge(c[1]>115?7897929:6902090,.76+e()*.19+.16*F(o*.13+a*.15));l.lerp(new ut(12038050),.63*xt(122,35,c[1])+.52*xt(-40,-172,o)),s.face(l,c,n(a,o+3),n(a+2,o+3),n(a+2,o))}function r(o,a,c,l,u){const h=c*(u?.88:1.04+e()*.53),f=c*.5,d=Ro(o,a),p=d+l,v=p+f*(.76+e()*.48),g=new ut(10336197),m=.58*xt(-10,-135,a),x=new ut(yf[Math.floor(e()*yf.length)]).lerp(g,m),_=new ut(u?5075309:Mf[Math.floor(e()*Mf.length)]).lerp(g,m*.62);i.box(x,o,d-4,a,c,l+4,h),i.box(Yn,o,p-.29,a,c+.14,.24,h+.12);const y=a+h/2;for(const b of[-1,1]){const S=a+b*h*.5,A=a-h*.5-.42,C=y+.42;i.face(x,[o-f,p,S],[o+f,p,S],[o,v,S]);const w=o+b*(f+.42);if(i.face(Ge(_,b===1?.86:1.12),[o,v+.12,A],[o,v+.12,C],[w,p-.33,C],[w,p-.33,A]),i.beam(Yn,[o,v+.07,C],[w,p-.38,C],.15),i.beam(Yn,[w,p-.38,C],[w,p-.38,A],.127),a>-54)for(let E=1;E<6;E++){const T=E/6,M=qe(o,w,T),R=qe(v+.12,p-.33,T);i.beam(Ge(_,.77),[M,R,A],[M,R,C],.051,.051,4)}}i.beam(_,[o,v+.12,y+.45],[o,v+.12,a-h/2-.44],.135),u?(i.box(Yn,o,p-3.5,a,c+.32,.38,h+.3),i.beam(ki,[o,v,a],[o,v+3.9,a],.098,.047),i.face(12665901,[o,v+3.8,a],[o-3.6,v+3.26,a+.3],[o,v+2.56,a]),i.beam(Ai,[o,p-1.74,y],[o,p-1.74,y+.23],1.35,1.35,20),i.beam(16308378,[o,p-1.74,y+.23],[o,p-1.74,y+.28],1.12,1.12,20),i.beam(Ai,[o-.52,p-1.19,y+.35],[o,p-1.74,y+.35],.1),i.beam(Ai,[o,p-1.74,y+.35],[o+.73,p-1.97,y+.35],.09)):(i.box(Yo,o+f*.49,p,a-.18*h,.86,v-p+1.35,.85),i.box(Yn,o+f*.49,v+1.07,a-.18*h,1.04,.3,1.04));for(let b=0;b<l/3;b++){const S=p-2.6-b*2.75;if(!(u&&b<2))for(const A of[-1,1]){const C=o+A*f*.53;i.box(Yn,C,S,y,1.16,1.62,.25);const w=new ut(e()>.42?16761964:4412256).lerp(g,m);t.face(w,[C-.42,S+.16,y+.142],[C+.42,S+.16,y+.142],[C+.42,S+1.48,y+.142],[C-.42,S+1.48,y+.142]),a>-54&&(i.box(Yn,C,S+.89,y+.152,1.12,.09,.067),i.box(Yn,C,S+.11,y+.152,.076,1.5,.067));const E=o-Math.sign(o)*f;i.box(Ai,E,S,a+A*h*.25,.13,1.58,1.17)}}}r(27,-6,6.2,21,!0);for(const o of[-1,1])for(let a=0;a<10;a++){const c=40-a*18;if(!(c>8&&c<28))for(let l=0;l<9;l++){const u=o*(24+9*l+e()*2);o>0&&l===0&&Math.abs(c+6)<10||e()<.31||r(u,c+e()*3,4.6+e()*3.15,4+7*e(),!1)}}for(let o=0;o<365;o++){const c=(e()>.5?-1:1)*(19+e()*114),l=e()*184-147,u=Ro(c,l);if(l>10&&l<23)continue;const h=3+e()*8,f=Ge(o%3?5731400:3234384,e()*.39+.74);i.beam(Yn,[c,u-.9,l],[c,u+h*.43,l],.17,.16),i.beam(f,[c,u+.7,l],[c,u+h*.9,l],.17*h,.03,7),i.beam(Ge(f,1.22),[c,u+h*.38,l],[c,u+h,l],.149*h,.03,7)}return s}function __(i,t){t.box(Yn,0,128,16,160,1,5.45);for(let f=-80;f<80;f+=.95)t.box(8280387,f,129,16,.32,.21,4.62);for(const f of[-1,1]){t.box(ki,0,129+.18,16+f*1.15,160,.18,.19);const d=16+f*2.55;t.box(Ai,0,129-5.7,d,160,.45,.48);for(let p=-80;p<80;p+=5)t.beam(Yo,[p,129-5.5,d],[p+5,129-.3,d],.19),t.beam(Yo,[p+5,129-5.5,d],[p,129-.3,d],.19),t.box(Ai,p,129-5.8,d,.38,5.8,.38),t.box(ki,p,129,d,.11,1.31,.11);t.box(ki,0,129+1.21,d,160,.125,.125)}for(let f=-36;f<=36;f+=18){const d=Ro(f,16)-1;t.box(7430738,f,d,16,3.3,129-d-5,5.6),t.box(9926226,f,122,16,4.7,1.41,6.34)}const r=new Ie;for(let f=0;f<4;f++){const d=-f*6.87;r.box(Ai,d,.66,0,6.75,.48,3.1);for(const p of[-1,1])for(const v of[-1.83,1.83])r.beam(2435635,[d+v,.67,p],[d+v,.67,1.53*p],.69,.69,12),r.beam(_f,[d+v,.67,1.53*p],[d+v,.67,1.63*p],.29,.29,9);if(f){r.box(f%2?10699826:3629146,d,1.14,0,5.97,2.43,2.74),r.box(ki,d,3.57,0,6.27,.28,3.23);for(let p=-2;p<=2;p++)r.box(16570256,d+1.1*p,2.1,1.37,.72,1,.11)}}r.box(4024672,-1.98,1.1,0,2.18,2.86,2.88),r.box(16764292,-1.98,2.1,1.46,1.48,1.46,.08),r.box(ki,-1.98,3.9,0,2.71,.33,3.22),r.beam(3816770,[-1,2.12,0],[2.96,2.12,0],1.07,1.07,14),r.beam(_f,[2.96,2.12,0],[3.19,2.12,0],1.08,.89,14),r.beam(ki,[1.8,2.91,0],[1.8,4.39,0],.44,.72,11);const o=r.finish(i,"Mountain passenger train"),a=document.createElement("canvas");a.width=a.height=64;const c=a.getContext("2d"),l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,"#fffcef"),l.addColorStop(.54,"#fffcefbc"),l.addColorStop(1,"#fffcef00"),c.fillStyle=l,c.fillRect(0,0,64,64);const u=new Uu(a),h=Array.from({length:11},()=>{const f=new uc(new Du({map:u,transparent:!0,depthWrite:!1}));return i.add(f),f});return f=>{const d=(f*4.8+72)%174-78;o.position.set(d,129+.36,16),o.visible=d<94,h.forEach((p,v)=>{const g=(f*.27+v/h.length)%1,m=1.08*F(23*g-2*f)+.46*Q(5*v);p.position.set(d+1.8-g*20,129+4.78+g*(9+m),16+g*Q(2*f+v)),p.scale.setScalar(2.2+g*(5.9+1.5*F(v*4))),p.material.opacity=d>94?0:.58*(1-g)})}}function y_(i,t){const s=Ro(-24,8),r=149;for(const c of[-1,1]){const l=8+2.6*c;for(const u of[-1,1]){t.beam(Ai,[-24+u*4.47,s-2,l],[-24+u*1.74,r,l],.43,.31);for(let h=0;h<4;h++){const f=h/4,d=f+.25;t.beam(Ai,[-24+u*qe(4.47,1.74,f),qe(s,r,f),l],[-24-u*qe(4.47,1.74,d),qe(s,r,d),l],.18)}}t.box(Yn,-24,r-1.62,l,6,.7,.91),t.beam(Yn,[-24-2.2,r,l],[-24+2.2,r,l],.24),t.rope(ki,.072,18,u=>[-24-72*u,r+3.4-15*u-7*F(u*mt),l])}t.beam(ki,[-24,r,4],[-24,r,8+4.36],.63,.63,14);const o=new Ie;for(const c of[-1,1]){const l=c*3.43;o.rope(Yo,.26,36,u=>[3.55*Q(u*mt*2),3.55*F(u*mt*2),l]),o.rope(Ai,.23,36,u=>[3.18*Q(u*mt*2),3.18*F(u*mt*2),l]);for(let u=0;u<12;u++){const h=u*mt/6;o.beam(Yo,[0,0,l],[3.21*F(h),3.21*Q(h),l],.13)}}const a=o.finish(i,"Turning head sheave");return a.position.set(-24,r,8),a}function M_(i){V0(i);const t=new Ie,e=new Ie;x_(t,e).finish(i,"Quarry terraces");const n=__(i,t),s=y_(i,t);return t.finish(i,"Southbank mining town"),e.finish(i,"Sunlit windows","lamp"),r=>{s.rotation.z=-r*.28,n(r)}}function S_(i){const t=new ze,e=new Xe({color:10157311,transparent:!0,depthWrite:!1,blending:li}),n=e.clone();for(const[o,a]of[[.52,e],[2.8,n]]){const c=new te(new Es(o*3,o*.38,1,9,1,!0),a);c.geometry.translate(0,.5,0),t.add(c)}const s=new U(1,.085,-.43).normalize();t.quaternion.setFromUnitVectors(new U(0,1,0),s);const r=new te(new hn(1,1),new Ae({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},strength:{value:0}},vertexShader:`varying vec2 p;
      void main(){
        p=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 p;uniform float time,strength;
      float hash(vec2 x){
        vec3 a=fract(x.xyx*vec3(.1031,.103,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noise(vec2 p){
        vec2 f=fract(p),a=floor(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),
          mix(hash(a+vec2(0,1)),hash(a+vec2(1)),f.x),f.y);
      }
      void main(){
        vec2 q=p-vec2(.079,.038);
        float r=length(q),a=4.*r-time*.85;
        vec2 uv=mat2(cos(a),sin(a),-sin(a),cos(a))*q*18.;
        float n=0.;
        for(int i=0;i<6;i++){
          n+=exp2(-float(i)-1.)*noise(uv+time*.34);
          uv=mat2(1.8,1.14,-1.14,1.8)*uv+2.2;
        }
        float bank=r+.112*n+.009*sin(80.*r+7.*n-time);
        float edge=smoothstep(.072,.112,bank);
        float lit=.68*smoothstep(.24,.84,n)+.23*cos(85.*bank-4.*time)+.16;
        vec3 color=mix(vec3(.021,.047,.107),vec3(.195,.305,.437),lit);
        color=mix(vec3(.78,.934,1.),color,edge);
        color+=.08*pow(n,4.)+.075*exp(-r*10.);
        gl_FragColor=vec4(color,strength);
        #include <colorspace_fragment>
      }`}));return r.position.set(0,167,-74),r.scale.set(396,396,1),i.add(t,r),(o,a,c)=>{const l=xt(.56,.92,a);r.visible=l>0,r.material.uniforms.time.value=o*.18,r.material.uniforms.strength.value=l,t.visible=a>0&&l<1,t.position.copy(c),t.position.x-=8,t.position.y+=195,t.scale.y=435*xt(.01,.23,a),e.opacity=(1-l)*.92,n.opacity=e.opacity*.25}}const un=14000219,Zn=7881004,du=4667705,G0=11353900,_s=2382179,b_=16772533,w_=15715985,$s=2*mt;function E_(i){function n(s,r,o=0){const a=s/34*mt,c=r/24*$s,l=6.25*F(a)*(1-.19*Q(a))*(1+.021*F(r*mt)**2)+o;return[-17*Q(a),l*Q(c),.92*l*F(c)]}for(let s=0;s<34;s++)for(let r=0;r<24;r++){let o=s<6||s>=30?_s:b_;(s===6||s===29||s===9||s===26)&&(o=un),(s===7||s===8||s===27||s===28)&&(o=G0),s>10&&s<26&&(r===8||r===15)&&(o=_s);for(let a=0;a<2;a++){const c=r+a*.5,l=.99-.043*a-.03*(r%2)-.035*F(s*2.1);i.face(Ge(o,l),n(s,c),n(s+1,c),n(s+1,c+.5),n(s,c+.5))}}for(const s of[6,9.9,14,18,22,26,30])i.rope(s===6||s===30?un:Zn,.067,48,r=>n(s,r*24,.087));for(let s=0;s<24;s+=2)i.rope(s%6?12558444:un,.052,34,r=>n(r*34,s,.044));for(const s of[-1,1]){for(const a of[9.9,14,18,22,26]){const c=n(a,s*7,.1),l=c[0]*.61;i.beam(du,c,[l,-8,1.88*s],.044),i.beam(du,c,[l-2,-8,1.88*s],.042),i.beam(un,c,[c[0],c[1]-.38,c[2]],.13,.081,9)}const r=18,o=(a,c)=>n(r+a*Q(c)/1.58,s*(6-a*F(c)/1.67),.27);i.rope(_s,.092,48,a=>o(1.56,a*$s));for(let a=0;a<8;a++){const c=a*mt/4,l=o(a%2===0?2.34:1.28,c),u=o(0,0);i.face(_s,u,o(.54,c-mt/8),l),i.face(un,u,o(.54,c+mt/8),l)}}i.beam(un,[16.6,0,0],[17.4,0,0],1.41,.43,16),i.beam(un,[17.3,0,0],[19.4,0,0],.31,.02,10)}function T_(i){for(let t=0;t<4;t++){const e=t*mt*.5,n=(a,c)=>[a,c*Q(e),c*F(e)],s=[n(-17,.45),n(-21.8,7.82),n(-18.62,7.63),n(-10.2,2.58)],r=n(-20.65,6.17),o=n(-16.02,6.1);i.face(_s,s[0],r,o,s[3]),i.face(G0,r,s[1],s[2],o);for(let a=0;a<4;a++)i.beam(un,s[a],s[(a+1)%4],.095);for(let a=1;a<4;a++)i.beam(Zn,n(-16.2,1.3),n(-18.62+a*2,7.63-1.2*a),.063)}i.beam(Zn,[-16,0,0],[-19,0,0],1.02,.92,12),i.beam(un,[-19,0,0],[-21.24,0,0],.63,.12,12)}function A_(i,t){const e=(n,s,r)=>{const o=n/11-1,a=s/6,c=o*(10+a*1.45),l=-11.49+3.53*a+o*o*1.28+o*.43,u=r*Math.pow(Math.max(0,1-o*o),.55)*(.35+Math.sqrt(a)*1.84);return[c,l,u]};for(let n=0;n<22;n++){for(const s of[-1,1])for(let r=0;r<6;r++){const o=r===5?_s:r===4||r===0?un:r%2?Zn:9720886;i.face(Ge(o,.91+.05*Q(n*2.4)),e(n,r,s),e(n+1,r,s),e(n+1,r+1,s),e(n,r+1,s))}for(const s of[0,6])i.face(s?11761480:Zn,e(n,s,-1),e(n+1,s,-1),e(n+1,s,1),e(n,s,1));for(const s of[-1,1]){const r=e(n,6,s),o=e(n+1,6,s),a=[r[0],r[1]+.7,r[2]];if(i.beam(un,r,o,.072),i.beam(Zn,r,a,.067),i.beam(Zn,a,[o[0],o[1]+.7,o[2]],.064),n>=3&&n<=19&&n%2===1){const[c,l,u]=e(n,3.4,s);i.beam(un,[c,l,u-s*.04],[c,l,u+s*.19],.304,.302,12),t.beam(16762984,[c,l,u+s*.19],[c,l,u+s*.21],.217,.217,12)}}}i.box(Zn,1,-8,0,10,1.52,3.14),i.box(_s,1,-6.62,0,10.57,.26,3.54);for(let n=-3;n<=5;n++)t.box(16767892,n,-7.58,0,.81,.86,3.2);for(const n of[-8,8])for(const s of[-1,1])i.beam(du,[n,-7.3,s*1.27],[n*1.69,-.92,s*4.1],.061);for(const n of[-1,1])i.beam(Zn,[-8,-8,1.8*n],[-15,-7,3.6*n],.14),i.beam(un,[-15,-7,3.6*n],[-17,-5,4.1*n],.087)}function Sf(i,t,e){for(const r of[-5.8,-1.7,2.6])i.beam(Zn,[r,-9.1,1.9*e],[-2.45,-7.4,6.12*e],.146),i.beam(un,[r,-8.32,2*e],[-1.84,-6.83,6.34*e],.08);i.beam(_s,[-3.8,-7,6.28*e],[.2,-7,6.28*e],.87,.78,14);for(let r=0;r<4;r++){const o=-3.76+r*.98;i.beam(un,[o,-7,6.28*e],[o+.17,-7,6.28*e],.91,.89,14)}i.beam(Zn,[-4.32,-7,6.28*e],[-3.8,-7,6.28*e],.17,.62,12),i.beam(un,[.2,-7,6.28*e],[1.22,-7,6.28*e],.46,.17,12);const n=new Ie;for(let r=0;r<3;r++){const o=$s*r/3,a=(c,l)=>[l*.26,c*Q(o)-l*F(o),c*F(o)+l*Q(o)];n.face(Zn,a(.2,-.1),a(2.94,-.38),a(3.06,.31),a(.2,.14)),n.face(w_,a(2.94,-.38),a(3.24,-.29),a(3.29,.13),a(3.06,.31))}const s=n.finish(t,"Brass-tipped propeller");return s.position.set(.87,-7,6.28*e),s.castShadow=!1,s}function C_(i){const t=new hn(1,1,18,1),e=new te(t,new Ue({color:12270120,side:Se}));return e.position.set(-21.78,7.82,0),e.frustumCulled=!1,i.add(e),n=>{const s=t.attributes.position;for(let r=0;r<s.count;r++){const o=r%19/18;s.setXYZ(r,-6*o+ +(r%19===18)*.16,-.4*o+(r<19?.22:-.48)*(1-o)+.36*o*Q(o*9-6*n),.86*o*F(o*12-n*5))}s.needsUpdate=!0,t.computeVertexNormals()}}function R_(i){const t=ne(970),e=new Ie,n=7761782,s=9602435,r=4017250,o=16760699;e.beam(r,[0,-116,0],[0,122,0],137,58,16);for(let c=0;c<23;c++){const l=c/23*$s,u=53,h=u*F(l),f=u*Q(l);e.beam(Ge(5464179,.78+t()*.42),[h*1.45,12,f*1.45],[h,124+t()*4,f],13,7,7)}e.beam(n,[0,115,0],[0,143,0],58,53,24),e.beam(s,[0,141,0],[0,144,0],55,55,24),e.box(7170164,0,135,-4,71,32,34),e.box(s,0,166,-4,73,2,36);for(let c=0;c<12;c++)e.box(r,-32+c*5.7,156,13,2,7,1),e.box(s,-32+c*5.7,167,13,3,3,2);function a(c,l,u,h,f=!1){e.beam(n,[c,120,l],[c,h,l],u+2,u,12),e.beam(r,[c,h-6,l],[c,h-4,l],u+.8,u+.8,12),e.beam(s,[c,h-4,l],[c,h,l],u+1,u+1,12),f&&e.beam(r,[c,h,l],[c,h+8,l],u+2,u*.55,12);for(let d=0;d<12;d++){const p=d*$s/12,v=F(p),g=Q(p);f||e.box(s,c+u*v,h,l+u*g,2,2.2,2);for(let m=h-12;m>=Math.max(130,h-22);m-=8){const x=u+2*(h-m)/(h-120);e.box(t()<.22?o:r,c+x*v,m,l+x*g,1.2,3.7,1.2)}}}for(let c=0;c<8;c++)a(50*F(c*$s/8),50*Q(c*$s/8),8,147+t()*8);return a(-32,0,10,177,!0),a(32,0,10,177,!0),a(-8,-7,16,188),a(-8,-7,10,196,!0),e.beam(r,[-8,203,-7],[-8,222,-7],.55,.27),e.face(11879481,[-8,222,-7],[-24,219,-7],[-8,215,-7]),e.box(r,0,122,60,9,10,.7),e.beam(r,[0,132,58],[0,132,60.4],4.5,4.5,16),e.finish(i,"Citadel at the edge of the clouds","matte")}function W0(i){const t=new Ie,e=new Ie;E_(t),T_(t),A_(t,e);const n=[Sf(t,i,1),Sf(t,i,-1)],s=C_(i);return t.finish(i,"Courier airship"),e.finish(i,"Cabin lamps","lamp"),(r,o=0)=>{n[0].rotation.x=r*15+o*8,n[1].rotation.x=-r*15-o*8,s(r)}}function P_(i){V0(i,!0);const t=R_(i),e=S_(i),n=new ze;i.add(n);const s=W0(n);return(r,o,a)=>{t.position.set(-128+89*a,28*a,-211),e(r,o,t.position),n.position.set(o*8+1.3*F(r*.24),173+F(r*.67)*.78+4*o,-13*o),n.rotation.set(.03*F(r*.69),.36+.14*F(r*.25)+.45*o,.023*F(r*.56)+.067*o),s(r,o)}}function L_(i){const t=new ze,e=new ze;t.name="The railway valley",e.name="Air passage",t.visible=e.visible=!1,i.scene.add(t,e);let n,s;const r=i.camera;return(o,a,c)=>{if(t.visible=o===0,e.visible=o===1,o===0){n??=M_(t),n(a);const l=rn((.95-r.aspect)*2);r.position.set(-2+4.4*F(.096*a),148+.52*F(.16*a)+c*7,88-4.3*F(.051*a)-c*10+24*l),r.lookAt(-4*l,134+12*c,0),r.fov=42+Math.max(0,1.32-r.aspect)*28}else if(o===1){s??=P_(e);const l=rn((1.68-r.aspect)/1.12);s(a,c,l);const u=Math.max(1,1.42/r.aspect);r.position.set(-6+2*F(a*.13)+4*c,174+1.75*Q(a*.19),58*u-8*c),r.lookAt(-6+3*l+6*c,167+c*3-4.8*(u-1),0),r.fov=40}else return;r.updateProjectionMatrix(),r.updateMatrixWorld()}}function X0(i){const t=new ti(new Go({vertexColors:!0,roughness:.45,metalness:.28})),e=16766588;t.ring(e,0,.9,0,.118,.035),t.turned(13207865,0,0,0,[[.157,.614],[.174,.662],[.109,.724],[.075,.858],[0,.874]],1),t.ring(e,0,.659,0,.164,.022,Math.PI/2);for(const p of[-1,1]){const v=new pi([new U(0,.832,0),new U(p*.24,.412,0),new U(.43*p,-.048,0),new U(.23*p,-.53,0),new U(0,-.925,0)]);t.shape(new ji(v,26,.022,6),e,0,0,0),t.oval(e,.43*p,-.048,0,.047,.06,.05)}t.oval(e,0,-.885,0,.06,.092,.056),t.seal(i).castShadow=!1;const n=new Kr([new _t(0,-.848),new _t(.295,-.226),new _t(.354,-.056),new _t(.314,.132),new _t(0,.803)],9).toNonIndexed(),s=[],r=n.getAttribute("position");for(let p=0;p<r.count;p++){const v=Math.floor(p/3)*2.39,g=new ut(1130668).lerp(new ut(4389631),.41+.27*F(v)-r.getY(p)*.36);p%3===0&&g.multiplyScalar(.51),p%3===1&&g.lerp(new ut(14745599),.3),s.push(g.r,g.g,g.b)}n.setAttribute("color",new Rt(s,3));const o=new te(n,new Xe({vertexColors:!0}));i.add(o);const a=new te(new hn(5.6,5.6),new Ae({transparent:!0,depthWrite:!1,blending:li,uniforms:{power:{value:1}},vertexShader:`varying vec2 point;
      void main(){
        point=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`varying vec2 point;uniform float power;
      void main(){
        float r=length(point),a=atan(point.y,point.x);
        float s=pow(max(0.,1.-r*2.),3.)*(.81+.19*sin(a*15.+r));
        gl_FragColor=vec4(.16,.7,1.,s*power);
      }`}));a.position.z=-.41,i.add(a);const c=ne(41),l=new Float32Array(180),u=new re,h=new Je(l,3);u.setAttribute("position",h);const f=Array.from({length:l.length/3},()=>[c(),c()*6.28,c()]),d=new Yi(u,new Jo({color:13107199,size:.029,depthWrite:!1,blending:li}));return d.frustumCulled=!1,i.add(d),(p,v)=>{a.material.uniforms.power.value=1.02+.32*F(p*2.4)+v,o.rotation.y=p*.72,i.rotation.set(.11*F(p*1.5),.34*F(p),-.15+.12*F(p*.83));for(let g=0;g<f.length;g++){const[m,x,_]=f[g],y=(m+p*.21)%1,b=(.65+.74*_)*F(y*Math.PI);h.setXYZ(g,Math.cos(x+p)*b,(y-.5)*3,F(x+p)*b)}h.needsUpdate=!0}}function q0(i,t,e){const n=new hi(768,512,{samples:2}),s=new xn(39,1.5,.4,5500);s.position.set(256,122,760),s.lookAt(0,-20,0);const r=t.getRenderTarget();try{t.setRenderTarget(n),t.render(i.scene,s)}finally{t.setRenderTarget(r)}const o=new te(new hn(3.25,2.32),new Ae({uniforms:{photo:{value:n.texture},opacity:{value:1}},vertexShader:`varying vec2 p;
      void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D photo;uniform float opacity;varying vec2 p;
      void main(){
        vec2 uv=(p-vec2(.038,.084))*vec2(1.08225,1.16);
        vec3 pix=texture2D(photo,uv).rgb;
        float l=dot(pix,vec3(.299,.587,.114));
        float dust=fract(sin(dot(floor(p*2200.),vec2(5.781,17.711)))*43758.);
        vec3 col=vec3(1.,.875,.64);
        if(all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)))){
          col=mix(vec3(.085,.054,.041),vec3(.98,.86,.64),min(1.,l*1.18));
          col*=1.-.75*dot(uv-.5,uv-.5);
        }
        gl_FragColor=vec4(col*(.94+.11*dust),opacity);
        #include <colorspace_fragment>
      }`}));return e.add(o),n}function D_(i,t){const e=new ze,n=new ze,s=new ze;i.scene.add(e),e.add(n,s),e.visible=!1;let r,o;function a(){r??=q0(i,t,n),o??=X0(s)}function c(l,u,h){if(e.visible=l===0||l===1,!e.visible)return;const f=i.camera;e.position.copy(f.position),e.quaternion.copy(f.quaternion);const d=8*Math.tan(f.fov*Math.PI/360),p=l===1?xt(0,1.03,h):0;if(s.visible=p<1,s.visible){const g=.133+.016*F(u*1.48)+.196*(1-xt(0,1.7,h))*(1-l);s.position.set(0,(g-.44*p)*d,-4),s.scale.setScalar(d*(.098+.052*p)*(1-p**3)),o?.(u,p*3)}const v=l===1?xt(.36,1.55,h):0;n.visible=v>0,n.visible&&(n.scale.setScalar(d*Math.min(.2,f.aspect*.246)*v),n.position.set(0,d*(.13-.49*(1-v)+.007*F(1.31*u)),-4),n.rotation.set(-.093+.016*F(.53*u),.057*F(.66*u),.052-.18*(1-v)))}return{remember:a,frame:c,dispose:()=>r?.dispose()}}function I_(i){const t=ne(25436),e=new Ie,n=new Ie,s=new Ie,r=new Ie,o=y=>Math.min(14,.012*Math.min(0,y+2)**2),a=[[-2.04,2.83,.32],[2.04+o(-10),3.05,-9.7],[-2.04+o(-20),3,-19.7]],c=[[2.75,1.42,1.1],[-3.08,1.23,-3.6],[2.92,2.6,-6.3],[o(-13)-2.6,2.4,-13.6],[o(-16)+2.65,1.44,-16],[o(-24)-2.5,2.15,-24],[-3.2,2.12,5.7]],l=[],u=[],h=[];function f(y,b,S){l.push(...y),u.push(...new ut(b).toArray()),h.push(S)}function d(y,[b,S,A]){const C=Ge(y,.43+t()*.54);for(const[w,E,T]of a){const M=(b-w)**2+(S-E)**2+(A-T)**2;C.add(Ge(16745768,1.7/(1+M*1.4)))}for(const[w,E,T]of c){const M=(b-w)**2+(S-E)**2+(A-T)**2;C.add(Ge(2268666,.66/(1+M*1.8)))}return C.lerp(new ut(2443130),xt(-3,-32,A)*.7)}let p=[];const v=36;for(let y=0;y<=52;y++){const b=15-y,S=p;p=[];for(let A=0;A<v;A++){const C=A/v*mt*2,w=1+.048*Q(C*8+b*.22)+t()*.13,E=3.46*w*Q(C)+o(b),T=Math.max(-.1+t()*.09,2.11+3*w*F(C));p.push([E,T,b+t()*.58])}if(y)for(let A=0;A<v;A++){const C=(A+1)%v,w=d(p[A][1]<0?2434871:2439266,p[A]);e.face(w,p[A],S[C],S[A]),e.face(Ge(w,.62+t()*.68),p[A],p[C],S[C])}}e.box(1651290,o(-37),-1,-36,15,11,1);for(let y=0;y<420;y++){const b=10-t()*40,S=o(b)+(y%2?1:-1)*(1.06+t()*1.98),A=.04+t()**2*.37;e.beam(d(3294577,[S,0,b]),[S,-.18,b],[S+A*.26,A*.74,b],A,A*.62,6)}for(let y=0;y<=8;y++){const b=5-5*y,S=o(b),A=d(8409398,[S,2,b]);n.box(A,S,3.85,b,6.7,.36,.44);for(const C of[-1,1]){const w=S+2.59*C;n.beam(d(8409650,[w,2,b]),[w,0,b],[w,3.97,b],.27,.24,8),n.beam(A,[w,2.52,b],[S+C*1.32,3.95,b],.16,.14,8),n.box(2502724,w,.02,b,.52,.43,.55);for(const E of[.49,2.58,3.62])n.beam(2764854,[w,E,b],[w,E+.11,b],.29,.29,8),n.beam(9598567,[w,E+.06,b+.21],[w,E+.06,b+.3],.035,.035,8);n.rope(1382443,.034,10,E=>[S+C*1.79,3.68-.59*F(E*mt),b+5*E])}}for(let y=0;y<62;y++){const b=10-y*.72,S=o(b),A=o(b-.72)-S;n.box(d(5586232,[S,0,b]),S,-.06,b,2.07,.145,.27);for(const C of[-1,1]){const w=S+C*.69;n.box(2435382,w,.07,b,.18,.04,.32),n.beam(2107194,[w,.12,b],[w+A,.12,b-.72],.072,.072,6),n.beam(d(8623529,[w,.18,b]),[w,.18,b],[w+A,.18,b-.72],.046,.046,6)}}for(const[y,b,S]of a){n.beam(2891824,[y,b+.17,S],[y,4,S],.022,.022,7),n.beam(8475195,[y,b+.17,S],[y,b+.34,S],.248,.095,10),n.beam(7624768,[y,b-.27,S],[y,b-.17,S],.14,.2,10);for(const A of[-1,1])n.box(5581090,y+.137*A,b-.18,S+.07,.023,.39,.03);r.beam(16767864,[y,b-.17,S],[y,b+.17,S],.144,.12,12),f([y,b,S+.16],16753463,2.4),f([y,b,S+.18],16770441,.83)}for(const[y,b,S]of c){const A=Math.sign(y-o(S));f([y-A*.16,b,S+.3],1473279,3.25);for(let C=0;C<42;C++){const w=(C/41-.5)*2,E=b+w*.93+.27*F(w*7)+t()*.36,T=S+w*1.4+t()*.39,M=o(T)+A*(2.98+w*.35+t()*.28),R=.022+t()**3*.108,L=.074+R*.8+t()*.29,I=[M-L*A,E+.04+t()*.38,T+.19];e.beam(d(2638183,[M,E,T]),[M,E,T],[M+A*1.04,E-.18,T],R*2.44,R*5,6),s.beam(Ge(3513599,.58+t()*.6),[M,E,T],I,R*.98,R*.81,6),s.beam(C%3?8712191:13299711,I,[I[0]-.13*A,I[1]+.075,I[2]+.04],R*.81,.001,6),f(I,5091327,R*6)}}e.finish(i,"Basalt galleries","matte"),n.finish(i,"Timbers and mine railway","matte"),r.finish(i,"Oil lamps","lamp");const g=s.finish(i,"Mineral veins","lamp"),m=new re;m.setAttribute("position",new Rt(l,3)),m.setAttribute("tint",new Rt(u,3)),m.setAttribute("size",new Rt(h,1));const x={value:1},_=new Yi(m,new Ae({transparent:!0,depthWrite:!1,blending:li,uniforms:{power:x},vertexShader:`attribute vec3 tint;attribute float size;varying vec3 vTint;uniform float power;
      void main(){
        vTint=tint*(tint.b>tint.r?power:1.);
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(700.*size/max(.1,-p.z),1.,640.);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`varying vec3 vTint;
      void main(){
        float f=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(vTint,.75*pow(max(0.,1.-f),3.));
        #include <colorspace_fragment>
      }`}));return i.add(_),(y,b)=>{x.value=.17+.83*xt(.04,1.33,b)*(.89+.11*F(y*2.54)),g.material.color.setScalar(x.value)}}function U_(i){const t=new ze;t.name="Mine • the luminous vein",t.visible=!1,t.position.y=125,i.scene.add(t);let e;return(n,s,r)=>{if(t.visible=n,!n)return;e??=I_(t),e(s,r);const o=i.camera,a=rn((1.1-o.aspect)*1.66),c=xt(0,5.5,r);o.position.set(.22*F(s*.22),126.55+.07*Q(s*.32),8.26+3.5*a-1.14*c),o.lookAt(.67+.65*c,126.66,-6.9),o.fov=51+25*a,o.updateProjectionMatrix(),o.projectionMatrix.elements[9]=-.249,o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.updateMatrixWorld()}}const Po=2*mt,Ee=(i,t,e)=>[Q(i)*t,e,F(i)*t];function N_(i){const t=ne(553),e=new Ie,n=s=>25+1.8*F(5*s)+1.4*Q(7*s)+.73*F(19*s);for(let s=0;s<92;s++){const r=Po*s/92,o=Po*(s+1)/92,a=v=>Ee(v,n(v),-.4+F(v*13)*.87),c=a(r),l=a(o);e.face(Ge(8828990,.77+t()*.4),[0,.18,0],l,c);const u=Ee(r,19,-5),h=Ee(o,19,-5);e.face(Ge(5667384,.7+t()*.5),c,l,h,u),e.face(Ge(5849907,.7+t()*.4),u,h,Ee(o,8,-10),Ee(r,8,-10));const f=6+t()**1.25*24,d=v=>Ee(r+.08*F(v*5+r*7),n(r)-6*v+1.7*F(v*8),c[1]-f*v);let p=c;for(let v=1;v<=13;v++){const g=d(v/13);e.beam(s%3?6637622:5271352,p,g,.065+(14-v)*.044,.065+(13-v)*.044),p=g}if(s%4===0){const v=n(r)-3,g=3+t()*5;e.beam(13212770,Ee(r,v,-1),Ee(r,v,g),1.14,.82,8),e.beam(15848599,Ee(r,v,g),Ee(r,v,g+.42),1.09,1.06,8),e.beam(4493181,Ee(r,v,g+.42),Ee(r,v,g+2.1),1.04,.12,8)}for(let v=0;v<5;v++){const g=r+t()*.083,m=n(g)-t()*3,x=1+t()*2;e.beam(Ge(8961849,.61+t()*.52),Ee(g,m,-.95),Ee(g,m+1,x),1.89,.2),t()<.45&&e.beam(16770967,Ee(g,m+1,x-.3),Ee(g,m+1,x+.36),.43,.12)}}for(let s=0;s<3;s++){const r=18-s*3.5;e.rope(s===1?2588027:14988629,.65,64,o=>Ee(o*Po,r,-5.4-s*1.61))}e.beam(2445411,[0,-11,0],[0,-8,0],6,12,24),e.finish(i,"The suspended orchard")}function F_(i){const t=new Ie,e=new Ie;for(let a=0;a<8;a++){const c=a*mt/4,l=c+mt/4,u=Ee(c,6.7,1.6),h=Ee(l,6.7,1.6),f=Ee(c+.26,5,-3.6),d=Ee(l+.26,5,-3.6);t.face([9109503,14876670,5956607,2407167][a%4],u,h,[0,10,0]),t.face(a%2?2607359:7793919,u,h,f),t.face(a%2?1606382:1568255,f,d,h),t.face(a%2?1270488:3057919,f,d,[0,-12,0]),e.rope(15250519,.21,23,p=>Ee(c+p*.23,3+9.6*F(mt*p),11-p*24))}e.rope(16767115,.26,54,a=>Ee(a*Po,3,-13)),e.beam(15775072,[0,-13,0],[0,-16,0],1.56,.08,10);const n=e.finish(i,"Copper calyx"),s=t.finish(i,"Eight-sided rain seed","lamp"),r=Qr(128,128,a=>{const c=a.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,"#c8ffff"),c.addColorStop(.31,"#28f4ffc0"),c.addColorStop(1,"#237aff00"),a.fillStyle=c,a.fillRect(0,0,128,128)}),o=new uc(new Du({map:r,transparent:!0,depthWrite:!1,blending:li}));return n.position.y=o.position.y=-21,i.add(o),a=>{s.position.y=-21+.58*F(a*1.4),s.rotation.y=a*.31,n.rotation.y=-a*.09,o.scale.setScalar(46+4*F(a*1.9))}}function z_(i){const t={value:0},e=new ze;e.scale.set(.51,.36,.48),i.add(e),Nx(e,t),N_(i);const n=F_(i),s=ne(453),r=new sn(new Pi(1),new Xe,210),o=Array.from({length:r.count},(c,l)=>(r.setColorAt(l,new ut(l%3===0?8912895:16771730)),{a:s()*Po,r:7+s()**2*53,f:s(),speed:.041+s()*.057})),a=new le;return r.frustumCulled=!1,i.add(r),c=>{t.value=c,n(c);for(let l=0;l<o.length;l++){const u=o[l],h=(u.f+c*u.speed)%1,f=(.14+.21*Q(c*2+l)**2)*F(mt*h);a.position.set(...Ee(u.a+c*.083+h,u.r*(1+.52*h),20-99*h)),a.rotation.set(h*3,u.a,c*.6),a.scale.set(f,f*2.3,f),a.updateMatrix(),r.setMatrixAt(l,a.matrix)}r.instanceMatrix.needsUpdate=!0}}function O_(i){const s=[[.28,.79,.94],[.69,.98,1.39],[1.31,1.03,1.54],[2.28,1.04,1.56],[3.13,1.01,1.41],[3.85,.88,1.03],[4.38,.63,.53]],r=(o,a)=>{const[c,l,u]=s[o];return[c,.04+u*F(a*mt),l*Q(a*mt)]};for(let o=0;o<s.length;o++)if((o%3===0||o===1||o===5)&&i.rope(15707984,.047,12,a=>r(o,a)),!!o){for(let a=0;a<12;a++){const c=a/12,l=(a+1)/12,u=Math.min(a,11-a),h=[1459804,2122106,3771553,8308433,9820898,6466760][u];i.face(Ge(h,o===5?.81:1),r(o-1,c),r(o,c),r(o,l),r(o-1,l))}for(const a of[0,.5,1])i.beam(15707984,r(o-1,a),r(o,a),.05)}for(const o of[0,s.length-1])for(let a=0;a<12;a++)i.face(1332842,[s[o][0],.04,0],r(o,a/12),r(o,(a+1)/12));i.beam(1332842,[-3.1,-.41,0],[.6,-.34,0],.29,1.03,16),i.beam(16772284,[.6,-.34,0],[3.4,-.34,0],1.03,1.03,16),i.beam(16772284,[3.4,-.34,0],[4.62,-.31,0],1.03,.58,16),i.beam(15707984,[4.61,-.31,0],[4.74,-.31,0],.61,.55,16),i.beam(13320746,[4.74,-.31,0],[5.43,-.31,0],.55,.09,16);for(const o of[-1,1]){i.beam(1332842,[.59,-.32,1.035*o],[3.4,-.32,1.035*o],.069),i.beam(1332842,[3.4,-.32,1.035*o],[4.63,-.31,.58*o],.069);for(const a of[.1,2.68])i.beam(6895399,[a,-.82,.48*o],[a-.52,-1.76,.79*o],.082);i.beam(6895399,[-1.58,-1.76,.79*o],[2.87,-1.76,.79*o],.09),i.beam(15707984,[2.87,-1.76,.79*o],[3.56,-1.46,.79*o],.093,.05)}}function pu(i){const t=new Ie,e=7289896,n=1533813,s=16495684,r=16773055,o=13058343;for(const a of[-1,1]){const c=(u,h)=>[2.68-2.9*u*u-(4.45-3.62*u**1.73)*h-2.55*xt(.24,.095,u)*(1-h),.38+.58*F(mt*u)+u**5*1.33+.33*F(mt*h)*(1-u)-h*.16,11*a*u];for(let u=0;u<18;u++){const h=u/18,f=(u+1)/18;for(let d=0;d<6;d++){const p=d/6,v=(d+1)/6,g=u>15?n:u===15?s:u===13||u===14?o:d===0?n:d===5?s:r;t.face(Ge(g,u%2?1:.95),c(h,p),c(f,p),c(f,v),c(h,v))}t.beam(e,c(h,0),c(f,0),.062,.05),u%2===0&&t.rope(11696192,.034,6,d=>c(h,d))}const l=[-.7,-1.02,.58*a];t.beam(e,l,c(.62,0),.056),t.beam(e,l,c(.62,.79),.056),t.beam(e,[-.21,1.99,0],c(.71,.36),.025),t.beam(e,c(.21,.39),[-7.63,.51,2.31*a],.18,.084,8),t.face(n,[-5.82,.48,2.31*a],[-7.95,.47,2.31*a],[-8.32,2.28,2.31*a],[-7.23,2.12,2.31*a]),t.face(s,[-7.23,2.12,2.31*a],[-8.32,2.28,2.31*a],[-8.45,2.54,2.31*a]),t.face(r,[-6.25,.51,0],[-6.95,.54,3.84*a],[-8.13,.53,3.53*a],[-7.89,.5,0])}return O_(t),t.beam(e,[-1.56,.32,0],[-.21,1.99,0],.07),t.beam(e,[.09,.36,0],[-.21,1.99,0],.07),t.face(o,[-.21,1.99,0],[-3.14,1.66,0],[-2.54,2.13,0],[-3.53,2.47,0]),t.finish(i,"Wind swift")}function B_(i){const t=new ze;i.add(t);const e=pu(t);return e.material.transparent=!0,e.material.forceSinglePass=!0,t.rotation.y=.183,(n,s)=>{if(e.material.opacity=xt(0,.32,n)*xt(45,31,n),t.visible=e.material.opacity>0,!t.visible)return;const r=Math.min(1,s/.94),o=xt(.1,5.3,n);e.position.set(-34*r+14.5*(1-Math.exp(-.26*n))/.26,134.15-.63*n+.5*F(1.65*n),210-4.1*n-15.4*n*o),e.rotation.set(.54-.43*o+.12*F(n*1.45),.34+1.14*o,-.052,"YZX")}}function k_(i){const t=new ze,e=new ze;t.name="Orchard of first light",t.visible=!1,t.add(e),i.scene.add(t);let n,s;return(r,o)=>{if(t.visible=r,!r)return;n??=z_(e),n(o);const a=i.camera,c=1-Math.exp(-o*.109),l=xt(7,14,o);o>7&&(s??=B_(t)),s?.(o-7,a.aspect);const u=74+117*c+1.15*F(o*.56);e.position.y=u,e.rotation.y=.17+o*.025;const h=236+18*c+151*l,f=.45-.5*c,d=Math.max(202,162/a.aspect)*(1+.115*c+.48*l);a.position.set(h*F(f),u+20-42*c,h*Q(f)),a.lookAt(0,u+11,0),a.fov=Te.radToDeg(2*Math.atan(.5*d/h)),a.updateProjectionMatrix(),a.projectionMatrix.elements[9]=-.235-.084*c-.046*l,a.projectionMatrixInverse.copy(a.projectionMatrix).invert(),a.updateMatrixWorld()}}const Ka=[{title:"从天而降的少女",beats:[[`为抢飞行石，朵拉率领空中海盗袭击了飞艇。
被穆斯卡掳走的希达趁机逃跑，失足坠落。胸前的蓝石亮了起来。`,"接住希达"],[`矿镇少年巴鲁接住了希达。第二天，他拿出父亲拍的照片。
他要找到云中的城堡拉普达，证明父亲说的是真话。`,"躲开追兵"],[`军队和海盗紧追不舍。两人跌进矿井，飞行石又救了他们。
波姆爷爷让他们看石壁上发光的矿石，那正是飞行石的原石。`,"走出矿井"]]},{title:"要塞与风暴",beats:[[`军队将两人押进要塞。穆斯卡给希达看了从天而降的机器人。
希达是拉普达王位的继承人。为救巴鲁，她答应帮穆斯卡找城。`,"与朵拉联手"],[`巴鲁随朵拉赶来救人。希达念起祖母教的咒语，意外唤醒机器人。
机器人护着希达，飞行石的光指向了拉普达。`,"营救希达"],[`机器人被击毁。巴鲁和朵拉救出希达，飞行石却落入穆斯卡手中。
凭着希达记下的方向，两人乘朵拉的飞艇飞向风暴“龙之巢”。`,"穿过龙之巢"]]},{title:"云上的庭园",beats:[[`军舰追来。希达和巴鲁乘着由瞭望台变成的滑翔机为飞艇引路。
风暴扯断缆绳，两人穿过云墙，落在拉普达的草地上。`,"走近园丁"],[`城里早已没有人烟，只有园丁机器人还在照料花草和小动物。
它移开压在花丛上的滑翔机，带着两人来到一座墓碑前。`,"接过鲜花"],[`园丁递来一朵花，让他们献在墓前。远处突然传来爆炸声。
军队已经登岛，正在洗劫城堡。朵拉一行也被俘了。`,"赶去救人"]]},{title:"最后的咒语",beats:[[`巴鲁救下朵拉一行。穆斯卡把希达带进中枢，表明自己也是王族后裔。
他背叛军队，摧毁军舰，企图借拉普达的力量统治世界。`,"夺回飞行石"],[`希达抢回飞行石，隔着墙洞交给巴鲁，随后被逼进王座大厅。
巴鲁赶来，争取到三分钟。希达悄悄教他那句毁灭咒语。`,"一同念出咒语"],[`两人一同念出咒语。强光中，拉普达的下层崩塌，穆斯卡坠落。
大树的根须护住了希达和巴鲁，也挂住了他们的滑翔机。`,"乘滑翔机离开"],[`希达和巴鲁飞出树根，与朵拉一行重逢后挥手道别。
巨大的飞行石托着大树和庭园，向更高的天空升去。`,"返回标题"]]}];function H_(i,t,e,n,s,r,o){const a=L_(i),c=D_(i,t),l=U_(i),u=k_(i),h=i.camera,f=st("story"),d=matchMedia("(prefers-reduced-motion: reduce)");let p=0,v=0,g=0;const m=Ka.map(({title:S},A)=>{const C=st("chapter"+A);return C.title=S,C.setAttribute("aria-label","第"+"一二三四"[A]+"章 "+S),C});function x(S,A=0){p=S,v=A,g=0;const{title:C,beats:w}=Ka[S];f.dataset.chapter=String(S),f.dataset.beat=String(A);for(const[M,R]of m.entries())S===M?R.setAttribute("aria-current","step"):R.removeAttribute("aria-current");st("chapterName").textContent="第"+"一二三四"[S]+"章",st("storyTitle").textContent=C,st("storyText").textContent=w[A][0],st("storyAction").textContent=w[A][1];const E=S===3&&A===2;S===0&&A===0&&c.remember(),d.matches||((A===0||E||S===2&&A===1||S===0&&A===2)&&f.animate([{backgroundColor:"#fffae6"},{backgroundColor:"transparent"}],E?1450:490),st("passage").animate([{opacity:.25,translate:"0 6px"},{opacity:1,translate:"0 0"}],390)),r.chime(S,E),s([[0,0,3],[2,2,2],[1,1,1],[2,2,0,0]][S][A],!0),A||n.reset(),S===2&&A===2&&n.offer(),S===3&&A===1&&o(),e.visible=S>=2&&!(S===3&&A>=2)}function _(){if(v+1<Ka[p].beats.length)x(p,v+1);else if(p+1<Ka.length)x(p+1);else return!1;return!0}function y(S,A){g+=A;const C=d.matches?1:xt(0,2.8,g),w=p===0&&v===2,E=v===0?0:v===1?.55*C:.55+.45*C;a(w?-1:p,S,E);const T=d.matches?7:g;if(l(w,S,T),c.frame(p===0?v:-1,S,T),u(p===3&&v>=2,v===2?7*(1-Math.exp(-T*.4)):7+T),!e.visible)return;const M=(L,I,O,V,B,Y,k,W)=>{h.position.set(L,I,O),h.lookAt(V,B,Y),h.fov=k,h.updateProjectionMatrix(),h.projectionMatrix.elements[9]=-W,h.projectionMatrixInverse.copy(h.projectionMatrix).invert()},R=h.aspect;if(p===2)if(v===0){const L=.32+.04*F(S*.24);M(858*F(L),134,858*Q(L),0,-12,0,Math.max(47,Te.radToDeg(2*Math.atan(.32/R))),.27)}else{const L=-1.27+.1*F(S*.23)+.06*C,I=(v===1?10.9-1.18*C:9.72-2.35*C)*Math.max(1,.59/R);M(9+F(L)*I,6.2+.1*F(S*.49),23+Q(L)*I,9,v===1?6.88:6.88+.65*C,23,55,.23)}else{const L=.22*F(S*.18),I=v===0?15-C*3:12-C*3;M(F(L)*I,6+.3*F(S*.46),-30+Q(L)*I,0,8.8,-30,Math.min(104,Math.max(58,39/R)),.25)}i.player.copy(h.position),i.player.y-=1.6}function b(){a(-1,0,0),l(!1,0,0),c.frame(-1,0,0),u(!1,0),e.visible=!0,n.reset()}return{frame:y,go:x,close:b,next:_,dispose:c.dispose}}const{PI:jo,sin:Tn,cos:So}=Math,Ve=jo/2,_n=13732406,Si=16763225,ys=16772256,Ms=1320245,Rr=7944232,$0=2131588,Zo=16774105,zr=15028792,Y0=3564918;function Ko(i,t,e,n){const s=new pi(n.map(r=>new U(...r)));i.shape(new ji(s,n.length*3,e,8),t,0,0,0)}function V_(i,t){for(const c of[-.225,.18])t.rod(_n,c,.932,0,.052,.4,.03),t.rod(Si,c,.803,0,.097,.116,.052);t.seal(i),i.rotation.y=-.43;const e=Qt(i,0,1.13);e.rotation.z=.105,Ko(t,Si,.046,[[-.83,.36,0],[-.46,.36,0],[.22,.36,0],[.33,.31,0],[.37,.2,0],[.34,.08,0],[.24,0,0],[-.43,0,0],[-.55,.023,0],[-.611,.12,0],[-.566,.222,0],[-.448,.252,0],[.17,.252,.075],[.44,.252,.075]]),t.rod(_n,-.789,.36,0,.075,.13,.037,0,0,-Ve),t.rod(ys,-.86,.36,0,.083,.032,.083,0,0,-Ve);const n=(c,l)=>{t.shape(new Kr(l.map(([u,h])=>new _t(u,h)),24),c,0,.252,.075,0,0,-Ve)};n(Si,[[.05,.15],[.073,.36],[.113,.527],[.18,.666],[.292,.787],[.362,.83]]),n(_n,[[.36,.83],[.277,.784],[.16,.67],[.086,.54],[.057,.39]]),t.rod(Ms,.565,.252,.075,.09,.02,.104,0,0,-Ve),t.ring(ys,.83,.252,.075,.358,.025,0,Ve),t.ring(_n,.442,.252,.075,.096,.024,0,Ve);for(const c of[-.275,-.106,.063])t.rod(_n,c,.22,.031,.065,.617),t.rod(ys,c,.366,.031,.073,.146),t.rod(Ms,c,.546,.031,.026,.07),t.rod(Si,c,.589,.031,.073,.042),t.rod(Zo,c,.61,.031,.056,.016);t.seal(e);const s=Qt(i,-.173,1.715,.035);s.rotation.y=1.1;for(const c of[-1,1])t.rod(zr,.063*c,.081,.028,.015,.135),t.oval(zr,.063*c,.015,.069,.038,.018,.075);for(let c=-2;c<=2;c++)t.oval(14806264,.043*c,.235,-.335,.056,.034,.187,.186,-c*.117);t.oval(Zo,0,.224,-.019,.178,.178,.303,-.25),t.oval(16777215,0,.304,.129,.154,.19,.149),t.seal(s);const r=Qt(s,0,.385,.128);t.oval(16777215,0,.067,.043,.128,.14,.136),t.rod(16225841,0,.048,.202,.051,.136,.007,Ve);for(const c of[-1,1])t.oval(Ms,c*.106,.083,.118,.027,.028,.024),t.oval(16777215,c*.124,.093,.129,.008,.008,.009,0,0,0,6);t.seal(r);const o=[-1,1].map(c=>{const l=Qt(s,.125*c,.265,.104);t.oval(16054783,.168*c,.005,-.123,.213,.068,.15);for(let u=0;u<6;u++){const h=.427-.026*u;t.oval(u%2?13885421:16776690,h*c,-.009,-.044-u*.052,.209-.011*u,.031,.058,0,c*u*.103,0,8)}return t.seal(l),l});let a=0;return(c,l,u,h)=>{a=Te.damp(a,h/3,8,l),s.position.y=1.715+u*(.605-.049*Tn(c*13)),r.rotation.x=.11*Tn(c*3.6)-.34*a-.23*u,r.rotation.y=.42*Tn(c*1.82)-a*.58;const f=Math.max(u,.69*a);for(const[d,p]of o.entries()){const v=d*2-1;p.rotation.set(0,v*1.015*(1-f),v*(-.09+f*(.443+.614*Tn(c*13))),"ZXY")}}}function G_(i,t){i.rotation.y=-.28;for(let l=0;l<3;l++){const u=l*2*jo/3,h=.42*Tn(u),f=.42*So(u);Ko(t,Rr,.058,[[h,.753,f],[h*.53,1.006,f*.53],[h*.1,1.257,f*.1]]),t.rod(Si,h,.787,f,.068,.108)}t.rod(_n,0,1.26,0,.2,.112),t.bar(Rr,0,1.335,.047,1.09,.096,1.04);for(const l of[-1,1])t.rod(Si,.398*l,1.416,.096,.034,.953,.034,Ve);t.bar(Rr,0,1.822,-.245,1.097,.966,.39),t.bar(Ms,0,1.822,-.45,.941,.799,.042),t.bar(_n,0,1.822,-.049,1.116,.985,.035),t.bar(Ms,0,1.822,-.017,1.031,.878,.041),Ko(t,Rr,.038,[[-.231,2.29,-.224],[-.2,2.431,-.224],[.2,2.431,-.224],[.231,2.29,-.224]]);for(const l of[-1,1])t.rod(Si,.215*l,2.313,-.224,.069,.058),t.rod(Si,.565*l,1.491,-.28,.115,.093,.115,0,0,Ve),t.rod(Ms,.613*l,1.491,-.28,.069,.021,.069,0,0,Ve);t.rod(_n,.416,2.336,-.16,.069,.082),t.rod(zr,.416,2.389,-.16,.06,.058),t.rod(_n,-.43,2.43,-.18,.036,.25),t.rod(Y0,-.43,2.545,-.14,.115,.21,.245,Ve),t.rod(Zo,-.43,2.545,-.029,.232,.026,.246,Ve),t.ring(Si,-.43,2.545,-.014,.242,.015),t.oval(ys,-.43,2.545,.014,.085,.085,.081),t.seal(i);const e=Qt(i,0,1.822),n=Qt(i,0,1.822);for(let l=0;l<6;l++){const u=.916-l*.036;t.bar(2694699,0,0,.078+.167*l,u-.035,u-.112,.177),t.bar(5781306,0,0,.077+.167*l,u,u-.078,.064)}t.seal(e),t.bar(Rr,0,0,0,.842,.811,.112),t.bar(_n,0,0,.065,.759,.732,.037);for(const l of[-.323,.323])for(const u of[-.308,.308])t.rod(ys,l,u,.087,.024,.012,.024,Ve);t.rod(Ms,0,0,.175,.319,.203,.25,Ve),t.ring(Si,0,0,.137,.29,.026),t.ring(_n,0,0,.266,.249,.036),t.ring(ys,0,0,.293,.232,.01),t.oval(1059908,0,0,.277,.214,.214,.069),t.oval($0,-.036,.038,.296,.145,.147,.052),t.oval(13236991,-.087,.104,.337,.05,.034,.012,0,0,.62),t.seal(n);const s=new ti(new Xe({vertexColors:!0})),r=Qt(i,-.43,2.545,.104);for(let l=0;l<4;l++){const u=l%2?.247:.417;s.shape(new Pi(1).scale(.057,u,.055),l%2?ys:16777215,0,0,0,0,0,l*jo/4)}s.seal(r).castShadow=!1;let o=0,a=0,c=!1;return(l,u,h,f)=>{o=Te.damp(o,f/3,7,u),e.scale.z=n.position.z=.257+.194*o+.054*h,h>.12&&!c&&(a=1,c=!0),h<.05&&(c=!1),r.visible=a>.02,r.scale.setScalar(a),r.rotation.z=.21*Tn(l*4),a*=Math.exp(-u*5.5)}}function W_(i,t){t.rod(Ms,0,.82,0,.405,.189,.462),t.ring(_n,0,.908,0,.452,.029,Ve);for(let c=0;c<4;c++){const l=(c+.5)*Ve;t.rod(Y0,.402*Tn(l),1.113,.402*So(l),.052,.423)}t.turned($0,0,1.206,0,[[0,0],[.367,0],[.488,.099],[.542,.265],[.546,.626],[.567,.688],[.494,.688],[.45,.385]]);for(const c of[1.464,1.781])t.ring(Zo,0,c,0,.547,.014,Ve);t.ring(_n,0,1.886,0,.56,.035,Ve);for(const c of[-1,1])Ko(t,_n,.037,[[c*.505,1.57,0],[c*.676,1.604,0],[c*.773,1.762,0],[c*.5,1.758,0]]),t.rod(zr,c*.682,1.767,0,.057,.221,.057,0,0,Ve);t.rod(15168292,0,1.787,0,.495,.043);for(let c=0;c<9;c++){const l=.313*Tn(2.4*c),u=.321*So(2.4*c);t.bar([16765833,zr,9223478][c%3],l,1.824,u,.125,.096,.131,.28,c,.125)}t.oval(6594604,0,1.828,0,.127,.037,.064,0,-.67),t.seal(i);const e=Qt(i,0,1.924,-.553);t.turned(zr,0,0,.553,[[0,-.018],[.59,-.018],[.574,.039],[.49,.121],[.299,.184],[.121,.203],[0,.203]]),t.ring(Zo,0,.102,.553,.508,.014,Ve),t.rod(_n,0,.238,.553,.07,.128),t.oval(Rr,0,.295,.553,.135,.075,.135),t.seal(e);const n=Qt(i,0,.899),s=new ti(new Xe({vertexColors:!0}));for(let c=0;c<10;c++){const l=.306*Tn(c*jo/5),u=.306*So(c*jo/5);s.oval(16738335,l,.115,u,.113,.129,.113,0,0,Tn(c)*.25,7),s.oval(ys,l*1.21,.088,u*1.21,.071,.105,.071,0,0,So(c)*.4,7)}s.seal(n).castShadow=!1;const r=new ti(new Xe({vertexColors:!0,transparent:!0,opacity:.48,depthWrite:!1})),o=[-1,1].map(c=>{const l=Qt(i,.215*c,2.066,.137);return Ko(r,16776166,.021,[[0,0,0],[.041,.151,0],[-.054,.312,.044],[.042,.524,.003],[-.01,.714,.062]]),r.seal(l).castShadow=!1,l});let a=0;return(c,l,u,h)=>{a=Te.damp(a,Math.max(u,h/3),6,l),e.rotation.x=-.016-.035*a*(1+Tn(19*c))-.995*u,n.scale.y=.339+.719*a+.098*Tn(c*15),n.rotation.y=c*.75;for(const[f,d]of o.entries())d.position.y=2.063-.26*u,d.rotation.y=c*(f?2:-2),d.rotation.z=.11*Tn(3*c+f),d.scale.y=.21+.864*a+.117*Tn(c*4+f*3)}}const Kn=15247182,ps=16767876,Lo=12081717,Do=16773057,Or=1520711,Dr=1669237,Br=14699570,{sin:On,cos:ms,PI:Jn}=Math,xc=2*Jn;function _o(i,t,e,n,s,r,o){const a=[2590897,2118539,5495245,1746366,7730667,4297164];for(let c=0;c<6;c++){const l=v=>[n*On(v),s*.7,n*ms(v)],u=l(c*xc/6),h=l((c+1)*xc/6),f=[u[0]*.69,0,u[2]*.69],d=[h[0]*.69,0,h[2]*.69],p=(v,g)=>{const m=new re;m.setAttribute("position",new Rt(v,3)),m.computeVertexNormals(),i.shape(m,g,t,1.025,e,o,0,r)};p([...f,...d,...h,...f,...h,...u],a[c]),p([...u,...h,0,s,0],c%2?9500159:14155765)}}function X_(i,t){t.turned(Lo,0,.733,0,[[.42,0],[.52,.065],[.73,.1],[.73,.155],[0,.155]],.86),t.ring(Kn,0,.801,0,.523,.018,Jn/2),t.shape(new Ki(1).scale(.84,.171,.649),4346470,0,.977,0);for(let f=0;f<13;f++){const d=f*xc/13;t.shape(new zu(1).scale(.155,.121,.136),[5333109,3358808,7762556][f%3],.69*On(d),.958,.507*ms(d),.17*f,d)}const e=-.323,n=-.09;t.turned(Or,e,1.019,n,[[.282,0],[.345,.08],[.34,.18],[.244,.27],[.227,.317],[0,.317]]),t.rod(Kn,e,1.218,n,.327,.051,.294),t.rod(Lo,e,1.336,n,.268,.059,.3),t.rod(ps,e,1.386,n,.139,.064,.099),t.rod(Or,e,1.433,n,.046,.06),t.turned(Dr,e,2.028,n,[[.376,0],[.366,.051],[.192,.167],[.15,.26],[0,.26]]),t.ring(ps,e,2.041,n,.374,.023,Jn/2),t.rod(Or,e,2.297,n,.152,.108,.103),t.rod(Kn,e,2.367,n,.17,.043,.152);const s=new pi([-1,-.97,-.68,0,.68,.97,1].map((f,d)=>new U(e+f*.357,[2.07,2.404,2.602,2.664,2.602,2.404,2.07][d],n)));t.shape(new ji(s,22,.026,6,!1),Kn,0,0,0);for(const f of[-1,1]){t.oval(Lo,e+f*.355,2.069,n,.061,.061,.061);for(const d of[-1,1])t.rod(Kn,e+f*.206,1.7,n+d*.173,.018,.705)}for(const f of[1.44,1.938])t.ring(Kn,e,f,n,.272,.016,Jn/2);t.seal(i);const r=new ti(new Xe({vertexColors:!0}));r.turned(16749095,0,0,0,[[0,0],[.144,.09],[.131,.213],[.054,.335],[0,.524]]),r.oval(16772235,0,.157,.052,.127,.156,.109),r.oval(16776158,0,.151,.107,.078,.129,.074);const o=r.seal(i);o.position.set(e,1.433,n),o.castShadow=!1;const a=new Ue({vertexColors:!0,side:Se}),c=new ti(a);_o(c,.338,-.14,.211,1.118,-.087,-.128),_o(c,.485,.07,.161,.782,-.535,-.128),_o(c,.212,.107,.135,.66,.18,.23),_o(c,.34,.297,.116,.435,-.243,.53),_o(c,-.128,.397,.091,.347,.281,.43),c.seal(i);const l=new sn(new Pi(1),new Xe,22);l.instanceMatrix.setUsage(Oo),l.boundingSphere=new ei(new U(0,2.1,0),1.61);for(let f=0;f<l.count;f++)l.setColorAt(f,new ut([7864319,10813409,15723775][f%3]));i.add(l);const u=new le;let h=0;return(f,d,p,v)=>{const g=v>=2?1:v===1?.56:0;h=Te.damp(h,Math.max(g,p),8,d);const m=Math.max(.003,1-h*2.1);if(o.visible=m>.008,o.scale.set(m,m*(.967+.05*On(15*f)+.03*On(22*f)),m),o.rotation.z=.064*On(7*f),a.emissive.setHex(2542847).multiplyScalar(h*(.69+.11*On(4*f)+.32*p)),l.visible=h>.015,!!l.visible){for(let x=0;x<l.count;x++){const _=(.377*x+f*(.236+.021*(x%5)))%1,y=x*2.4+f*1.43+_*2,b=.134+(.2+.51*h)*_,S=(.021+.01*(x%3))*h*On(Jn*_);u.position.set(.39*(1-_)+On(y)*b,1.58+_*(.82+.79*h),ms(y)*b),u.scale.set(S,S*(1.6+.8*p),S),u.rotation.y=y,u.updateMatrix(),l.setMatrixAt(x,u.matrix)}l.instanceMatrix.needsUpdate=!0}}}function q_(i,t){for(const e of[-.076,.148]){t.oval(Do,0,e,.083,.761,.036,.171);for(const n of[-1,1])t.oval(Br,n*.678,e,.083,.133,.035,.103),t.bar(Kn,n*.568,e,.083,.029,.06,.218)}for(const e of[-1,1]){for(const n of[.026,.15])t.rod(Or,.49*e,.036,n,.013,.226);t.rod(Lo,.11*e,.098,.09,.014,.157,.014,0,0,-e*.47)}return t.oval(Dr,0,0,-.043,.116,.105,.491),t.oval(Br,0,-.002,.365,.112,.107,.119),t.rod(ps,0,0,.313,.116,.047,.116,Jn/2),t.oval(Or,0,.092,-.069,.074,.053,.11),t.oval(Do,0,.015,-.426,.281,.023,.101),t.oval(Br,0,.079,-.438,.023,.122,.084,-.26),t.seal(i)}function $_(i,t){t.turned(Dr,0,.733,0,[[.382,0],[.347,.117],[.177,.212],[.175,.481],[0,.511]]),t.rod(Kn,0,.919,0,.247,.073,.203),t.rod(Lo,0,1.741,0,.055,1.26,.044);for(const c of[1.53,1.845,2.106])t.rod(ps,0,c,0,.089,.051);t.turned(Dr,0,2.163,0,[[.064,0],[.129,.142],[.111,.21],[0,.21]]),t.seal(i);const e=Qt(i,0,1.259,0);e.rotation.x=.471,t.rod(Kn,0,0,0,.719,.115,.796),t.rod(Or,0,.067,0,.746,.035),t.ring(ps,0,.088,0,.771,.031,Jn/2),t.ring(Dr,0,.089,0,.522,.018,Jn/2);for(let c=0;c<32;c++){const l=xc*c/32,u=c%4===0;t.bar(u?ps:Do,.637*On(l),.095,.637*ms(l),u?.047:.016,.018,u?.165:.079,0,l),u&&t.rod(c===16?Br:Kn,.456*On(l),.104,.456*ms(l),.028,.027)}t.seal(e);const n=Qt(e,0,.156,0);for(const c of[-1,1])t.shape(new dc(.078,.59,4).scale(1,1,.38),c>0?Br:Do,c*.363,0,0,0,0,-c*Jn/2);t.rod(Kn,0,0,0,.139,.115,.098),t.seal(n);const s=Qt(i,0,1.979,0);t.rod(Kn,0,0,0,.088,.167),t.rod(ps,-.053,0,0,.024,1.661,.024,0,0,Jn/2),t.shape(new dc(.139,.338,4).scale(1,1,.4),Br,.811,0,0,0,0,-Jn/2),t.ring(ps,.531,0,0,.088,.018);for(const c of[-1,1])t.bar(Dr,-.707,.076*c,0,.416,.122,.044,0,0,-.337*c),t.bar(Do,-.753,.092*c,0,.054,.121,.052,0,0,-.337*c);t.seal(s);const r=q_(i,t);let o=0,a=0;return(c,l,u,h)=>{o=Te.damp(o,.48+h*1.32+.29*On(c*1.23)+.11*ms(c*2.76),5,l),a+=l*u*3.65,u<.045&&(a=Te.damp(Math.atan2(On(a),ms(a)),0,5,l)),n.rotation.y=o+a,s.rotation.y=o+a,r.position.y=2.464+u*(.394+.051*On(c*4.37)),r.rotation.set(-.095*u,o+a+Jn/2,.24*u*ms(c*3.04),"YXZ")}}const De=15707984,ci=16772546,Ku=1519162,Ri=2327943,bi=14832177,Pr=7881782,Ju=6871218,_c=4234700,Io=2*mt;function Ja(i,t,e,n,s){const r=new re;r.setAttribute("position",new Rt([...e,...n,...s],3)),r.computeVertexNormals(),i.shape(r,t,0,0,0)}function Y_(i,t){i.rotation.y=-.38,t.rod(Ri,0,1.27,0,.068,1.19,.045),t.rod(De,0,1.78,.09,.089,.29,.089,mt/2),t.seal(i);const e=Qt(i,0,1.78,.2);for(const[n,s]of[bi,De,Ri,_c].entries()){const r=n*mt/2,o=(h,f,d)=>[Q(r)*h-F(r)*f,F(r)*h+Q(r)*f,d],a=o(0,0,0),c=o(-.35,.6,.055),l=o(.32,.59,.1),u=o(.03,.36,-.092);Ja(t,s,a,c,u),Ja(t,s,c,l,u),Ja(t,ci,l,a,u),Ja(t,ci,c,o(-.32,.545,.046),l)}return t.rod(De,0,0,.07,.124,.116,.089,mt/2),t.oval(bi,0,0,.119,.079,.079,.047),t.seal(e),(n,s,r)=>{e.rotation.z-=s*(.83+.38*F(n*1.9)+13*r)}}function j_(i,t){t.turned(Ri,0,.7,0,[[.28,0],[.48,.17],[.54,.21],[.5,.24],[.42,.1],[0,.09]]),t.ring(De,0,.94,0,.5,.027,mt/2),t.rod(_c,0,.905,0,.474,.018),t.seal(i);const e=Qt(i,0,.916);for(let r=0;r<10;r++){const o=Io*r/10;t.oval(r%2?_c:Ju,.315*F(o),.077,.315*Q(o),.031,.092,.031,.46,o),t.oval(11402239,.392*F(o),.21+.053*F(r*7),.392*Q(o),.022,.033,.022)}t.seal(e);const n=Qt(i),s=Qt(n,.39,.01);t.oval(ci,0,0,0,.48,.245,.197),t.oval(bi,-.209,.105,0,.195,.121,.159),t.oval(bi,.14,.12,0,.163,.14,.133),t.oval(bi,-.45,-.038,0,.047,.043,.077);for(const r of[-1,1])t.oval(bi,.21,.003,r*.13,.102,.088,.055),t.oval(De,-.302,.04,.146*r,.063,.063,.027),t.oval(Ku,-.312,.04,.164*r,.04,.045,.024),t.oval(ci,-.329,.057,.185*r,.012,.012,.009),t.oval(De,-.023,-.088,.212*r,.161,.04,.089,r*.39,r*-.5,.22);t.seal(n);for(const r of[-1,1])t.oval(bi,.152,r*.073,0,.212,.08,.034,0,0,r*.55),t.oval(De,.112,r*.091,.007,.152,.043,.037,0,0,r*.55);return t.seal(s),(r,o,a)=>{n.position.y=1.43+.068*F(2*r)+a*(.53+.28*F(r*4)),n.rotation.y+=o*(.39+2.76*a),n.rotation.z=.08*F(r*3)-.41*a*Q(r*4),s.rotation.y=.57*F(r*7.2)*(1+a*.55),e.scale.y=.37+.17*F(r*2)+a*(.86+.22*F(r*4)),e.rotation.y=r*.75}}function Z_(i,t){const e=Qt(i);t.rod(Pr,0,0,0,.137,.189,.181),t.rod(De,0,.095,0,.193,.036);for(let r=0;r<3;r++)t.rod(12875068,0,.04-r*.055,0,.175-.013*r,.017);for(let r=0;r<4;r++){const o=mt/4+r*mt/2;t.rod(Ku,.16*F(o),.258,.16*Q(o),.011,.343)}t.rod(Ri,0,.428,0,.194,.08,.216),t.rod(De,0,.48,0,.225,.049,.24);for(let r=0;r<12;r++){const o=new ws(1,4,14,r*Io/12,Io/12),a=o.attributes.position;for(let c=0;c<a.count;c++){const l=a.getY(c),u=.47-.12*Math.max(-l,0);a.setXYZ(c,a.getX(c)*u,l*.57,a.getZ(c)*u)}o.computeVertexNormals(),t.shape(o,r%2?ci:bi,0,.982,0)}t.ring(De,0,.982,0,.47,.022,mt/2);for(let r=0;r<12;r++){const o=(r+.5)*Io/12;t.oval(r%2?Ri:De,.434*F(o),.861,.434*Q(o),.05,.078,.023,0,o)}t.oval(Ri,0,1.532,0,.147,.061,.147),t.seal(e);const n=new ti(new Xe({vertexColors:!0}));n.oval(16762183,0,0,0,.044,.11,.044),n.oval(16773315,0,-.038,0,.052,.058,.052);const s=n.seal(e);return s.position.y=.226,(r,o,a)=>{s.scale.y=.41+.64*a+.13*F(r*16),e.position.y=1.04+.069*F(r*1.63)+1.08*a,e.rotation.z=.085*F(r*1.87)+.11*a*F(4*r),e.rotation.y=.3*r}}function K_(i,t){t.rod(De,0,.856,0,.15,.38,.063),t.oval(Ri,0,1.028,0,.129,.112,.129),t.ring(De,0,1.71,0,.685,.024),t.oval(De,0,1.71,0,.178,.178,.178);for(let n=0;n<12;n++){const s=Io*n/12;t.bar(ci,.65*F(s),1.71+.65*Q(s),0,.022,.064,.033,0,0,-s)}t.seal(i);const e=[Ju,bi,_c].map((n,s)=>{const r=Qt(i,0,1.71);r.rotation.set(.62+.25*s,.6*s,s-.87);const o=.265+.13*s;return t.ring(s===1?Ri:ci,0,0,0,o,.014),t.oval(n,0,o,0,.055,.055,.055),s===2&&t.ring(De,0,o,0,.076,.009,.95),t.seal(r)});return(n,s,r)=>{for(const[o,a]of e.entries())a.rotation.z+=s*(1.42-.41*o)*(1+6*r)}}function J_(i,t){t.rod(De,0,.778,0,.145,.108,.117),t.rod(Pr,0,.875,0,.102,1.01,.112,0,0,mt/2);for(const r of[-1,1])t.rod(De,.433*r,.875,0,.113,.039,.113,0,0,mt/2),t.oval(Ju,.455*r,.961,0,.114,.031,.054,0,0,.61*r);t.seal(i);const e=Qt(i),n=Qt(e,0,.702,0);t.oval(Pr,0,.37,0,.337,.407,.31),t.oval(ci,0,.348,.121,.279,.307,.207),t.oval(bi,0,.541,0,.343,.086,.335),t.oval(De,0,.515,.337,.056,.056,.019);for(const r of[-1,1]){for(let o=-1;o<=1;o++)t.oval(De,r*.136+o*.045,.036,.065,.033,.048,.104,.18);for(let o=0;o<2;o++)t.oval(Pr,r*(.062+o*.08),.32+o*.092,.322-o*.027,.028,.041,.013,0,0,r*.38)}t.seal(e),t.oval(Pr,0,0,0,.406,.328,.325);for(const r of[-1,1]){const o=r*.162;t.rod(Pr,r*.286,.233,0,.116,.317,.012,0,0,-r*.44),t.oval(ci,o,.014,.201,.187,.185,.119),t.oval(De,o,.02,.294,.102,.112,.057),t.oval(Ku,o,.025,.325,.071,.084,.048),t.oval(ci,o-.021,.065,.361,.023,.025,.018)}t.rod(De,0,-.077,.311,.004,.142,.064,-.36),t.seal(n);const s=[-1,1].map(r=>{const o=Qt(e,.293*r,.529,0);for(let a=-1;a<=1;a++)t.oval(Ri,r*.015,-.16,a*.104,.102,.235-a*.028,.111,.17);return t.seal(o),o});return(r,o,a)=>{e.position.y=.975+a*(.38+.18*F(6*r)),n.rotation.y=.33*F(r*.85)+a*.9*F(r*4),n.rotation.z=.157*Q(r*1.54),s.forEach((c,l)=>c.rotation.z=(l*2-1)*(.12+a*(1.34+.84*F(r*12))))}}const Q_=[{id:"pinwheel",title:"四季风车",hint:"从起点往石门走，留意右手边的花丛。",x:10,z:163,action:"拨动风车",message:"四片彩纸转过一圈，春夏秋冬都来过了。",radius:.78,height:2.53,make:Y_},{id:"carp",title:"听雨锦鲤",hint:"站在石桥中央，往湖的西岸看。",x:-69,z:82,action:"轻敲水钵",message:"锦鲤跃出水钵，在空中游了一圈。",radius:.86,height:2.68,make:j_},{id:"balloon",title:"袖珍热气球",hint:"越过西边的塔群，在高架水道内侧找红白条纹。",x:-166,z:32,action:"放飞热气球",message:"小气球升起来了，吊篮里只坐着一阵风。",radius:.83,height:3.84,make:Z_},{id:"orrery",title:"掌上星轨",hint:"沿东边的溪流，找南岸两座塔之间的高地。",x:119,z:-27,action:"转动星盘",message:"三颗小星球追着彼此，转过了好几个年头。",radius:.74,height:2.49,make:K_},{id:"owl",title:"守夜猫头鹰",hint:"绕到生命之树背后，再往正北走一段。",x:0,z:-170,action:"轻唤猫头鹰",message:"猫头鹰歪了歪头，拍着翅膀向你问好。",radius:.81,height:2.8,make:J_},...I0.map(i=>({...i,puzzle:i.id,radius:1.13,height:3.34,make:{bugle:V_,mine:X_,camera:G_,stew:W_,wind:$_}[i.id]}))];function t3(i){const t=new sn(new Pi,new Xe,18),e=new le;return t.boundingSphere=new ei(new U(0,2,0),3),i.add(t),(n,s,r)=>{t.count=s>.02?18:5,t.material.color.set(r?10813420:16770165);for(let o=0;o<t.count;o++){const a=o*2.4+n,c=.67+s*.63,l=(n*.43+o*.382)%1,u=.047*F(mt*l)*(o<5?1:s);e.position.set(c*Q(a),.91+l*(1.98+s),c*F(a)),e.scale.set(u,2.2*u,u),e.rotation.y=a,e.updateMatrix(),t.setMatrixAt(o,e.matrix)}t.instanceMatrix.needsUpdate=!0}}function e3(i,t){const e=[];let n;return{list:Q_.map(({id:r,title:o,hint:a,x:c,z:l,action:u,message:h,radius:f,height:d,make:p,puzzle:v})=>{const g="sky.secret."+r,m={id:r,title:o,hint:a,x:c,z:l,message:h,puzzle:v,found:!1};try{m.found=localStorage.getItem(g)==="1"}catch{}const x=i.height(c,l),_=Qt(i.scene,c,x,l);_.name=o;const y=new Ue({vertexColors:!0,side:Se}),b=new ti(y);b.turned(ci,0,0,0,[[.51,-.38],[.5,.25],[.39,.33],[.33,.6],[.45,.64],[.43,.735],[0,.735]]),b.rod(Ri,0,.453,0,.395,.217,.361),b.rod(De,0,.661,0,.462,.052);for(let T=0;T<8;T++){const M=mt*T/4;b.oval(De,.371*F(M),.45,.371*Q(M),.043,.078,.043)}b.seal(_);const S=p(_,b),A=t3(_);i.circle(c,l,.52,x-.38,x+.75),i.circle(c,l,f,x+.75,x+d);let C=1/0,w=0;e.push(()=>{C=1/0,w=0,m.found=!1;try{localStorage.removeItem(g)}catch{}});function E(){const T=!m.found;if(T){m.found=!0;try{localStorage.setItem(g,"1")}catch{}}C=0,t(r,T)}return i.interact(c,x+1.5,l,5,u,()=>{if(v){if(!n){C=1/0,w=0;const T=new Ix(v,o,c,x,l,()=>{n===T&&E()});n=T}return""}return E(),h}),i.tick((T,M)=>{C+=M,_.visible=i.camera.position.distanceToSquared(_.position)<15625,_.visible&&(w=Te.damp(w,xt(3.3,1.45,C),6,M),y.emissive.setHex(4666659).multiplyScalar(.22+.51*i.night+.84*w),S(T,M,w,n?.id===r?n.pose:0),A(T,w,m.found))}),m}),get active(){return n},close(){n=void 0},reset(){n=void 0;for(const r of e)r()}}}const n3=.545,bo=4.4;function j0(i,t){const e=Math.max(0,(t-.42)/.58);return i.set(-7*e*e,1.015+26*t*t,60*t*t)}function bf(i,t){j0(i.position,t);const e=Math.max(0,(t-.42)/.58),n=xt(.35,.67,t)*xt(1.08,.71,t),s=xt(.04,.34,t)*(.37-.14*xt(.44,.91,t));i.rotation.set(.27*n,-mt/2-Math.atan2(14*e/.58,120*t),s,"YZX")}function i3(i,t){const e=i.camera,n=j0(e.position,t),s=n.x+xs.x,r=n.y+i.height(xs.x,xs.z),o=n.z+xs.z,a=xt(-.14,1.04,t),c=.98+1.7*a,l=11.7+3.1*xt(.6,1,t);e.position.set(s-l*F(c),r+4.15-3.35*a,o+l*Q(c)),e.lookAt(s,r-.05,o-.55+.7*a),e.fov=Te.radToDeg(2*Math.atan(Math.max(.31,.6/e.aspect))),e.updateProjectionMatrix()}function s3(i,t){const e=ne(997),n=new sn(new Pi(1),new Xe({depthWrite:!1}),74);n.frustumCulled=!1,n.visible=!1,n.name="Wayfinding lights",i.scene.add(n);const s=new le,r=Array.from({length:n.count},(l,u)=>(n.setColorAt(u,new ut(u%3===1?16772485:u%3===2?16760137:16776153)),{phase:e()*6.28,radius:.4+e()*2.3,velocity:.6+e()*2.4}));let o=8;const a=new U,c=(l,u,h,f)=>{s.position.set(l,u,h),s.scale.set(f,f*1.7,f),s.updateMatrix(),n.setMatrixAt(n.count++,s.matrix)};return i.tick((l,u)=>{o+=u;const h=i.player,f=t.target;if(s.rotation.y=l*2,n.count=0,f&&!t.ready(i)){const d=uu(h,f),p=d.x-h.x,v=d.z-h.z,g=Math.hypot(p,v),m=i.height(d.x,d.z);for(let x=0;x<13;x++){const _=1.7+l*1.3%1.17+x*1.17;if(_>=g-1.3)break;const y=_/g,b=h.x+p*y,S=h.z+v*y,A=i.height(b,S),C=Math.max(A,h.y*(1-y)+m*y);c(b,C+.26+.075*Math.sin(2*l+x*.9),S,.065*rn((_-1.7)*1.5))}}if(o<1.9){const d=o/1.9;for(let p=13;p<r.length;p++){const{phase:v,radius:g,velocity:m}=r[p],x=v+1.6*d,_=g*Math.sqrt(d);c(a.x+_*Math.sin(x),a.y+d*m-.68*d*d,a.z+_*Math.cos(x),.053*Math.sin(Math.PI*Math.sqrt(d)))}}n.visible=n.count>0,n.instanceMatrix.needsUpdate=n.visible}),(l,u)=>{a.set(l,i.height(l,u)+1.28,u),o=0}}const ac=mt*2,Vi=16170337,mu=9788464,na=1529954,gu=16772548,to=()=>new ti(new Ue({vertexColors:!0}),.11);function ls(i,t,e){const n=O0();return n.name="Contact patch",n.position.y=.017,n.scale.set(t,1,e),n.material.opacity=.52,i.add(n),n}function r3(i,t){const e=new te(new hn(1,1),new Ae({transparent:!0,depthWrite:!1,blending:li,uniforms:{opacity:{value:1}},vertexShader:`varying vec2 p;
      void main(){p=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float opacity;
      void main(){
        float d=max(0.,1.-2.*length(p));
        gl_FragColor=vec4(.05,.61,1.,opacity*d*d*d);
      }`}));return e.position.y=t,i.add(e),e}function Z0(i,t){const e=to();for(let n=0;n<t;n++){const s=n*2.4,r=.24*Q(s),o=.19*F(s),a=.38+.09*F(n*4);e.rod(4416563,r,a/2,o,.012,a,.008);for(const c of[-1,1])e.oval(8629577,r+c*.085,a*.56,o,.136,.017,.048,0,.48,.42*c,6);for(let c=0;c<8;c++){const l=c*mt/4;e.oval(16775389,r+.069*Q(l),a+.063*F(l),o-.03*F(l),.086,.039,.021,-.48,0,l,7)}e.oval(16756780,r,a+.01,o+.019,.047,.047,.027)}return e.seal(i)}function o3(i){const t=new Ie,e=7160621;for(const r of[-1,1])t.beam(e,[r*.55,0,.16],[r*.15,1.83,-.18],.048,.036,8),t.box(Vi,r*.45,.79,.075,.055,.079,.09);t.beam(e,[0,0,-.55],[0,1.36,-.16],.041,.042,8),t.box(e,0,.76,0,1.54,.067,.25),t.box(Vi,0,.81,.12,1.55,.026,.032),t.finish(i,"Brass-edged easel");const n=Qt(i,0,1.37,.025),s=to();s.bar(na,0,0,-.036,1.64,1.2,.057);for(const r of[-1,1]){s.bar(Vi,r*.807,0,0,.033,1.18,.045),s.bar(Vi,0,r*.586,0,1.64,.033,.045);for(const o of[-1,1])s.bar(mu,r*.768,o*.55,.032,.075,.075,.013,0,0,.785)}return s.seal(n),n}function a3(i){const t=ne(736),e=to(),n=new Ie;for(let r=0;r<24;r++){const o=r*2.4,a=.24+t()*.51,c=.18+t()*.17;e.shape(new Ki(c,0).scale(1,.72,.78),[4674414,2577764,5727363,4936289][r%4],a*Q(o),.072+t()*.09,a*F(o),o,o*.4)}e.seal(i);for(let r=0;r<17;r++){const o=r*2.4,a=r===0?0:.18+t()*.38,c=.216-.14*a,l=1.55-1.96*a+.21*t(),u=(h,f,d)=>[a*Q(o)*(1+.65*f)+c*d*Q(h*mt/3),.08+l*f,a*F(o)*(1+.65*f)+c*d*F(h*mt/3)];for(let h=0;h<6;h++){const f=u(h,.76,.84),d=u(h+1,.76,.84);n.face([1200555,2211071,1601246,2070006][h%4],u(h,0,1),u(h+1,0,1),d,f),n.face(h%2?11665407:6023167,f,d,u(h,1,0))}}const s=n.finish(i,"Azure geode","lamp");return(r,o)=>{s.material.color.setScalar(.72+.21*F(r*2)+3*F(o*mt)),s.scale.y=1+.19*F(o*mt),s.position.y=.37*o*o}}function c3(i){const t=to();t.rod(na,0,.076,0,.61,.15,.54),t.ring(Vi,0,.15,0,.48,.033,mt/2);for(let o=0;o<6;o++){const a=o*mt/3;t.shape(new Pi(.12).scale(1,2.2,1),Vi,.48*Q(a),.25,.48*F(a))}t.seal(i);const e=Qt(i),n=new te(new Es(.14,.36,9,24,1,!0),new Ae({transparent:!0,depthWrite:!1,side:Se,uniforms:{opacity:{value:1},clock:{value:0}},vertexShader:`varying vec2 p;
      void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float clock;uniform float opacity;
      void main(){
        float stripe=pow(.5+.5*cos(p.x*31.416+p.y*14.-clock*3.),4.);
        vec3 tint=mix(vec3(.016,.49,1.),vec3(.67,1.,1.),stripe);
        gl_FragColor=vec4(tint,opacity*(.55+.42*stripe)*(1.-smoothstep(.28,1.,p.y)));
        #include <colorspace_fragment>
      }`}));n.position.y=4.6,e.add(n);const s=new Ie;for(let o=0;o<3;o++)s.rope(o===0?12582911:7138047,.024,36,a=>[.44*Q(a*ac),.28+o*.68+.14*F(a*ac),.44*F(a*ac)]);const r=s.finish(e,"Signal ripples","lamp");return(o,a)=>{n.material.uniforms.clock.value=o,r.rotation.y=1.8*o,r.position.y=.24+.24*F(2*o)+4*a,e.scale.set(1+.22*F(3*o)+a,1+a,1+.22*F(3*o)+a)}}function l3(i){const t=Qt(i,0,2.75,0),e=new Ie,n=new Ie,s=(o,a,c=0)=>[a*Q(o),a*F(o),c];for(let o=0;o<8;o++){const a=o*mt/4,c=s(a,1.096),l=s(a,.935),u=s(a-.041,1),h=s(a+.041,1);e.face(Vi,u,c,l),e.face(gu,c,h,l),e.rope(na,.017,14,f=>s(a+.039+f*(mt/4-.078),1))}e.finish(t,"Eight points of the wind compass","lamp"),n.rope(9501951,.009,92,o=>s(o*ac,.97,.014));for(let o=0;o<4;o++){const a=o*mt/2;n.rope(o%2?gu:1633791,.012,21,c=>s(a+c*1.25,.91+.026*c,.05*F(c*mt))),n.rope(5298938,.009,21,c=>s(a+.58+c*.91,1.05-.01*c,-.04))}const r=n.finish(t,"Swirling wind currents","lamp");return(o,a,c)=>{const l=1+.009*F(o*3)+.34*a;t.scale.set(3.56*l,2.55*l,2.55),r.rotation.z=o*(c?1.19:.44)+3*a,r.material.color.setScalar((c?1.18:.74)+1.4*F(a*mt))}}function u3(i){const t=to(),e=14009505;t.bar(6782834,0,.106,0,1.52,.21,.93),t.bar(e,0,.265,0,1.32,.136,.74),t.bar(9277559,0,.417,0,1.1,.17,.57),t.bar(e,0,.956,0,1,1.08,.36),t.rod(e,0,1.48,0,.5,.376,.5,mt/2),t.rod(na,0,1.42,.186,.38,.044,.38,mt/2),t.ring(Vi,0,1.42,.217,.354,.022);for(let s=0;s<8;s++){const r=s*mt/4;t.shape(new Pi(1).scale(.046,s%2?.088:.136,.035),gu,.162*F(r),1.42+.162*Q(r),.22,0,0,-r)}for(let s=0;s<3;s++)t.bar(8159597,0,.95-s*.1,.185,.59-s*.11,.026,.018);for(let s=0;s<14;s++)t.oval(7703866,-.5+.18*F(s*1.6),1.45-s*.091,.226,.106,.051,.03,0,.31,s*.83,7);t.seal(i);const n=Qt(i,0,.3,.4);return Z0(n,4),(s,r)=>{n.visible=r>0,n.scale.setScalar(xt(0,.26,r)),n.position.set(.33*F(r*mt),.27+1.51*(1-xt(.1,.66,r)),.39+.3*(1-r)),n.rotation.z=.52+.51*xt(.43,.8,r)}}function h3(i){const t=[-1,1].map(e=>{const n=to();n.rod(mu,e*.71,.62,0,.077,1.24),n.rod(Vi,e*.71,1.24,0,.102,.075),n.oval(na,e*.71,1.31,0,.095,.104,.095);for(let r=0;r<3;r++)n.ring(13867598,e*.71,.94+r*.088,0,.106,.046,mt/2);const s=new pi([[-.71,1.13,0],[-.42,1.05,.02],[-.17,1.22,.09],[.14,1.31,-.08],[.23,1.07,-.14],[.12,.83,-.02],[-.08,.9,.12],[-.34,.85,.05],[-.59,.68,0],[-.51,.21,.28]].map(([r,o,a])=>new U(e*r,o,a*e)));n.shape(new ji(s,64,.071,9),e>0?13862720:15910776,0,0,0);for(let r=1;r<32;r++){const o=s.getPoint(r/32),a=s.getTangent(r/32),c=new ta(.069,.006,4,9);c.applyQuaternion(new er().setFromUnitVectors(new U(0,0,1),a)),n.shape(c,mu,o.x,o.y,o.z)}return n.seal(i)});return(e,n)=>{const s=xt(0,.75,n);t.forEach((r,o)=>{r.position.x=(o?1:-1)*s*.62,r.rotation.z=(o?-1:1)*s*.46,r.position.y=-.36*s})}}function f3({x:i,y:t,z:e}){const n=Math.abs(e),s=(o,a)=>Math.max(o-i,0,i-a),r=(o,a,c,l,u)=>Math.hypot(s(o,a),Math.max(c-t,0,t-l),Math.max(0,n-u));return Math.min(r(-28,-10,-8.3,8.6,8),r(-11.6,11.6,-11.65,-5.4,2.27),r(-6,2.75,-9.3,-6,7.36),Math.hypot(s(.76,.98),Math.max(0,Math.hypot(t+7,n-6.28)-3.31)),Math.hypot(s(-17.3,19.6),Math.max(0,Math.hypot(t,n/.92)-6.65)),r(-14,14,-8.1,-1,1.94+.62*(t+8)))}const K0=[[-3.1,5.45,-1.85,2.47,1.06],[-1.8,2.68,-.05,1.77,11],[-8.45,-5.82,.44,2.54,3.85],[-7.7,.8,.35,1.1,2.48]].map(([i,t,e,n,s])=>new fi(new U(i,e,-s),new U(t,n,s)));function d3(i){let t=1/0;for(const e of K0)t=Math.min(t,e.distanceToPoint(i));return t}function p3(i,t){const e=Qt(i.scene);e.name="Journey keepsakes";const n=new Map,s=new Set;let r,o,a,c=!1;function l(g,m){const x=Qt(e,g.x,i.height(g.x,m),m);x.name="Journey • "+g.id+" "+m,x.visible=!1;let _=x,y=.95,b=1.25,S;if(g.id==="gem"){const T=Qt(x);ls(x,1.4,1.2);const M=X0(T);y=.83,S=(R,L)=>{T.position.y=1.54+.104*F(R*1.9)+.61*L,T.scale.setScalar(.57*(1+.3*F(L*mt))*(1-.97*L**3)),M(R,2.4*F(L*mt))}}else if(g.id==="photo"){x.rotation.y=Math.atan2(g.landing.x-g.x,g.landing.z-g.z),x.translateZ(1.46),x.position.y=i.height(x.position.x,x.position.z),ls(x,2.04,1.5);const T=o3(x),M=Qt(T,0,0,.01);r=q0(i,t,M),M.scale.setScalar(.48),y=1.03,S=(R,L)=>{T.position.y=1.37+.52*L,T.rotation.set(-.106-.12*F(mt*L),.019*F(R),.08*L)}}else if(g.id==="ore")ls(x,2.3,2.2),S=a3(x),y=1.1;else if(g.id==="ship"){_=Qt(x);const T=W0(_);_.scale.setScalar(1.2),b=6.3,S=(M,R)=>{T(M,R);const L=Math.max(0,(R-.28)/.72),I=xt(.28,.8,R);_.position.set(-4.65+100*L*L,16.16-x.position.y+.108*F(1.6*M)+69*R**1.58,216.8-m+155*L*L*L),_.rotation.set(.005*F(M)+.065*I,-1.22*I,.005*F(M*.84)+.138*xt(.24,.68,R))}}else if(g.id==="signal")S=c3(x),y=.71;else if(g.id==="storm")S=l3(x),b=.71;else if(g.id==="grave")x.rotation.y=.45,ls(x,2.16,1.8),S=u3(x),b=2.24;else if(g.id==="rescue")x.rotation.y=-.32,ls(x,2.45,1.18),S=h3(x);else if(g.id==="farewell"){_=Qt(x);const T=pu(_);_.scale.setScalar(n3),bf(_,0),_.updateWorldMatrix(!0,!1);for(const L of K0){const I=L.clone().applyMatrix4(_.matrixWorld),{x:O,z:V}=I.getCenter(new U),B=I.getSize(new U),Y=I.clone().expandByVector(new U(.35,0,.35));Y.min.y-=1.88,i.volume(O,V,B.x,B.z,I.min.y,I.max.y,()=>o?.root===x&&!Y.containsPoint(i.player)?[I.min.y,I.max.y]:void 0)}b=bo;const M=ls(x,6.9,3.3),R=ls(x,2.4,5.7);S=(L,I)=>{bf(_,I),T.material.color.setScalar(1+1.12*i.night),M.position.z=R.position.z=_.position.z}}else{_=Qt(x),pu(_),_.scale.setScalar(.182),ls(x,3.98,2.39),b=2.18;const T=Z0(x,4);S=(M,R)=>{const L=xt(0,.73,R);T.scale.setScalar(.12+.92*L),_.position.set(-2.6*L,.422+.035*F(M*2)+2.4*L,-1.3*L),_.rotation.set(.07*F(M*1.3)+L*.26,1.05+1.43*L,.063+.25*L)}}const A=g.id==="ore"||g.id==="signal"?r3(x,g.id==="ore"?.98:1.3):void 0,C=[];x.traverse(T=>{if(!(T instanceof te||T instanceof Yi))return;T.castShadow=!1;const M=T.material,R=M.opacity,L=M.transparent;M.forceSinglePass=!0,C.push((I,O)=>{T.name==="Contact patch"&&_!==x&&(I*=xt(g.id==="farewell"?.22:.56,0,O)),M.opacity=I*R;const V=L||I<1;M.transparent!==V&&(M.transparent=V,M.needsUpdate=!0),M instanceof Ae&&(M.uniforms.opacity&&(M.uniforms.opacity.value=I),M.uniforms.power&&(M.uniforms.power.value*=I))})});const w=new U,E=g.id==="ship"?{distanceToPoint:f3}:g.id==="farewell"?{distanceToPoint:d3}:_!==x?new fi().setFromObject(_).applyMatrix4(_.matrixWorld.clone().invert()):void 0;return{root:x,duration:b,closing:-1,update(T,M,R){S(T,M,R),A&&(A.quaternion.copy(i.camera.quaternion),A.scale.setScalar(3.69+.31*F(2.36*T)+2.91*F(M*mt)));const L=i.camera.position;x.getWorldPosition(w);const I=g.id==="signal"?9:2.1,O=E?E.distanceToPoint(_.worldToLocal(w.copy(L)))*_.scale.x:g.id==="storm"?Math.abs(L.z-w.z):Math.hypot(L.x-w.x,L.z-w.z,Math.max(0,L.y-w.y-I,w.y-L.y)),V=E||g.id==="storm"?.32:y,B=g.id==="farewell"?xt(.14,.35,O):xt(V,V+.52,O)*xt(1,.69,M)*(g.id==="storm"&&!R&&M===0?.56:1);x.visible=B>.003;for(const Y of C)Y(B,M)}}}function u(g,m){const x=g.id+":"+m;let _=n.get(x);return _||(_=l(g,m),n.set(x,_)),_}function h(g){g.root.visible=!1,g.closing=-1,s.delete(g)}let f=0;function d(g,m=!1){if(!c){for(const x of s)(x.closing<0||g?.id==="gem"||!g&&x!==a)&&h(x);if(a=void 0,o=void 0,m){const x=u(lu,lu.z);x.closing=-1,s.add(x),x.update(f,0,!0)}if(!(!g||["keeper","heart","roots"].includes(g.id))){o=u(g,g.z);for(const x of g.id==="storm"?oc.filter(_=>_<=g.z):[g.z]){const _=u(g,x);_.closing=-1,s.add(_),_.update(f,0,_===o)}}}}function p(g){c||!o||o!==n.get(g.id+":"+g.z)||(g.id==="farewell"&&(a=o),o.closing=0,o=void 0)}i.tick((g,m)=>{f=g;for(const x of s){if(x.closing>=0&&(x.closing+=m),x.closing>=x.duration){h(x);continue}x.update(g,Math.max(0,x.closing/x.duration),x===o)}});function v(){c||(c=!0,o=a=void 0,s.clear(),n.clear(),e.removeFromParent(),r?.dispose(),r=void 0,e.traverse(g=>{(g instanceof te||g instanceof Yi)&&(g.geometry.dispose(),g.material.dispose())}),e.clear())}return{show:d,finish:p,dispose:v}}const Bs=1536,hs=530,gn=mt*2;function m3(){const t=hs/480,e=document.createElement("canvas");e.width=e.height=480;const n=e.getContext("2d"),s=n.createImageData(480,480),r=s.data,o=new Float32Array(480*480),a=ne(921);for(let c=0;c<480;c++)for(let l=0;l<480;l++){const u=(l+.5-240)*t,h=(c+.5-480/2)*t;u*u+h*h<250**2&&(o[l+c*480]=Nr(u,h))}for(let c=2;c<478;c++)for(let l=2;l<478;l++){const u=l+c*480,h=o[u],f=o[u+2]-o[u-2],d=o[u+2*480]-o[u-2*480],p=rn(.5+(f+d)*.073)-.5,v=Math.abs(h/4.5-Math.round(h/4.5)),g=xt(.084,0,v)*xt(.3,1.6,Oe(f)+Oe(d)),m=F(l*.081+c*.047)+.7*Q(l*.036-c*.11)+.45*Q(c*.35+l*.16),x=p*93+m*11+(a()-.5)*15-33*g,_=xt(9,30,h),y=xt(6,1,h);r[4*u]=160+x*1.27+38*_-23*y,r[4*u+1]=183+x*.82-13*_-6*y,r[4*u+2]=111+x*.46-5*_+16*y,r[4*u+3]=255}return n.putImageData(s,0,0),e}function g3(i){const t=document.createElement("canvas");t.width=t.height=Bs;const e=t.getContext("2d"),n=ne(68212);e.translate(Bs/2,Bs/2),e.scale(Bs/hs,Bs/hs),e.lineJoin=e.lineCap="round";const s="#fff4c8",r="#e1b767",o="#395952",a="#173e3e62";function c(M,R,L,...I){const O=e.createRadialGradient(M,R,0,M,R,L);return I.forEach((V,B)=>O.addColorStop(B/(I.length-1),V)),O}function l(M,R,L,I=.45){R&&(e.fillStyle=R,e.fill(M)),L&&(e.lineWidth=I,e.strokeStyle=L,e.stroke(M))}function u(M,R,L,I,O,V=.45,B=1){const Y=new Path2D;Y.ellipse(M,R,L,L*B,0,0,gn),l(Y,I,O,V)}function h(M,R,L,I,O,V){const B=new Path2D;B.moveTo(M,R),B.lineTo(L,I),l(B,null,O,V)}function f(M,R,L,I){return[M+L*Q(I),R+L*F(I)]}function d(M,R){const L=new Path2D;for(let I=0;I<M;I++)L.lineTo(...R(gn*I/M));return L.closePath(),L}function p(M=0){return d(580,R=>f(0,0,i.radius(R)+M,R))}const v=p();e.fillStyle=c(-16,-30,386,"#84d0c4","#418f9b","#133f59"),e.fillRect(-265,-265,hs,hs);for(let M=0;M<57;M++){const R=n()*gn,[L,I]=f(0,0,236+n()*110,R),O=18+n()*35;for(let V=0;V<10;V++){const B=O*(.24+.55*n()),Y=L+O*(n()-.5)*2,k=I-n()*O*.37;e.save(),e.translate(Y,k),e.scale(1,.62),u(0,0,B,c(0,0,B,"#fffbdf55","#dcefe83e","#a1d5d300")),e.restore()}h(L-O,I+5,L+O,I+5,"#fff8ce2c",.45)}for(let M=0;M<500;M++){const[R,L]=f(0,0,215+n()*147,gn*n());h(R,L,R+1+n()*9,L,"#f1f9e540",.35+n()*.5)}for(const M of[5,10,18,32])e.setLineDash(M>=18?[2,2.5]:[]),l(p(M),null,"#fce9ae66",.46);e.setLineDash([]),e.save(),e.translate(3,12),l(v,"#16394e82","#102d4138",5),e.restore();for(let M=0;M<440;M++){const R=gn*M/440,L=gn*(M+1)/440,[I,O]=f(0,0,i.radius(R),R),[V,B]=f(0,0,i.radius(L),L),Y=6+n()*6+F(R*13)*2,k=new Path2D;k.moveTo(I,O),k.lineTo(V,B),k.lineTo(V+1,B+Y),k.lineTo(I+2,O+Y+2),k.closePath(),l(k,["#475954","#666453","#856f53","#435852","#334d50"][Math.floor(n()*5)])}l(v,"#5f8b5d","#243e40",3),e.save(),e.clip(v),e.drawImage(m3(),-265,-265,hs,hs);for(let M=0;M<6300;M++){const[R,L]=f(0,0,235*Math.sqrt(n()),n()*gn),I=.21+n()**3*1.65;h(R,L,R+.7*I,L-I,M%3?"#4166483c":"#fff2ae77",.26+.39*n())}for(let M=0;M<890;M++){const R=gn*M/890,L=i.radius(R);h(...f(0,0,L,R),...f(0,0,L-1-n()**2*6,R+.004),"#394e4777",.38)}e.restore(),l(v,null,s,1.24),l(p(-1.6),null,"#6d643ecc",.4);const g=d(240,M=>f(0,76,(35-1.6*F(5*M)-.65*F(11*M))/nn(.673*Q(M),F(M)),M)),m=qi.map(M=>{const R=new Path2D;for(let L=0;L<=120;L++){const[I,O]=M.point(L/120);R.lineTo(I,O)}return R});for(const[M,R]of[[4.4,"#355c4d"],[2.6,"#efdea4"],[1.2,"#a4e4d3"],[0,"#408f9c"]])l(g,R,R,M||.1),m.forEach((L,I)=>l(L,null,R,qi[I].width+M));for(const[M,R]of qi.entries()){l(m[M],null,"#2e7d9662",R.width*.52);for(let I=0;I<66;I++){const[O,V]=R.point(.04+.94*n());h(O,V,O+1+n()*2,V,"#dbfcf39e",.24+n()*.39)}const L=e.createLinearGradient(R.x,R.z,R.x+26*R.ux,R.z+26*R.uz);L.addColorStop(0,"#58acb6"),L.addColorStop(.45,"#bcece5c6"),L.addColorStop(1,"#ffffff00"),h(R.x,R.z,R.x+27*R.ux,R.z+27*R.uz,L,R.width);for(let I=0;I<19;I++){const O=(n()-.5)*R.width,V=R.x-O*R.uz,B=R.z+O*R.ux,Y=2+n()*21;h(V,B,V+Y*R.ux,B+Y*R.uz,"#fcffefa1",n()*.74+.19)}}l(g,c(-7,70,54,"#236b91","#3d96ac","#56a8af")),e.save(),e.clip(g);for(let M=0;M<145;M++){const R=n()*107-54,L=n()*69+42;h(R,L,R+1+5*n(),L,M%4?"#d9fff386":"#e4fff9e1",.24+n()*.53)}e.restore();function x(M,R,L,I=!1){const O=n()*gn,V=d(I?64:26,Y=>f(M,R,L*(.94+.083*Q(Y*5+O)+.073*F(9*Y+O)+.033*Q(16*Y)),Y)),B=c(M-L*.48,R-L*.58,L*1.7,n()<.4?"#d3da78":"#accd7c",I?"#49935f":"#619557","#236254");l(V,B,I?"#2e644c":"#385f42",I?.8:.48);for(let Y=0;Y<(I?61:6);Y++){const[k,W]=f(M-L*.12,R-L*.16,L*.78*Math.sqrt(n()),gn*n()),rt=gn*n();h(k,W,k+L*.11*Q(rt),W+L*.11*F(rt),Y%4?"#e5e78b97":"#24584378",L*(.024+n()*.05))}}for(const M of i.obstacles){if(M.r<=0||Oe((M.top-M.bottom-1)*.045/.7-M.r)>1e-4)continue;const R=M.r*6.8;u(M.x+R*.35,M.z+R*.62,R*1.06,a),x(M.x,M.z,R)}for(const{x:M,z:R,rx:L,rz:I}of ea){const O=new Path2D;O.rect(M-L+1.5,R-I+1.5,L*2-3,I*2-3),l(O,"#7aa95e",s,2.8),L>20&&(h(M-L,R,M+L,R,s,2.3),h(M,R-I,M,R+I,s,2.3))}for(const{x:M,z:R,r:L,rz:I,arc:O}of Ti){const V=new Path2D;if(I?V.rect(M-L,R-I,2*L,2*I):V.arc(M,R,L,0,gn),l(V,"#398091",o,3.8),l(V,c(M-L*.42,R-L*.36,L*1.42,"#7dd0be","#438a98","#195378"),s,1.85),h(M-L*.52,R-2,M+.07*L,R-2,"#fff5ca",.8),h(M+.08*L,R,M+.45*L,R,"#d5feee",.62),O!==void 0)for(let B=0;B<=7;B++)u(...f(M,R,L+2.5,O+mt/2-B*mt/7),1.35,s,o,.53)}for(let M=0;M<27;M++){const R=M*2.4,L=Math.sqrt(M/27);x(122+39*L*Q(R),1+32*L*F(R),10+n()*9,!0)}const _=d(240,M=>{const R=1+.1*F(7*M)+.053*Q(17*M);return[92*R*Q(M),-110+51*R*F(M)]});l(_,"#2a6450","#254b45",2.1);for(let M=0;M<47;M++){const R=gn*M/47;x(79*Q(R)*(1+.1*F(7*R)),-111+43*F(R),13+7*n(),!0)}for(let M=0;M<21;M++){const R=M*2.4,L=Math.sqrt(M/21);x(67*Q(R)*L,-122+33*F(R)*L,14+n()*11,!0)}const y=new Path2D("M-22 -79 Q-6 -84 -6 -93 Q-6 -102 -28 -111 Q-14 -110 -4 -101 Q-8 -114 -18 -121 Q-4 -117 1 -105 Q7 -119 22 -125 Q10 -116 6 -103 Q22 -113 36 -111 Q8 -103 7 -93 Q6 -84 23 -78 Q11 -79 7 -82 L13 -72 Q0 -81 -12 -72 L-8 -81 Q-12 -78 -22 -79 Z");l(y,c(-7,-98,25,"#efca89","#ae834d","#6e5838"),"#4c5237",1.26);for(const M of[-1,1]){const R=new Path2D;R.moveTo(M*9,-78),R.quadraticCurveTo(M*1,-84,M*3,-97),R.quadraticCurveTo(M*7,-111,M*12,-116),l(R,null,"#624830",.86),x(M*27,-113,10,!0)}x(1,-121,12,!0);function b(M,R){l(M,null,"#2b483f9e",R+3.6),l(M,null,o,R+1.6),l(M,null,s,R),l(M,null,"#b48c53",R-2.1),l(M,null,"#f6e9be",R-3.4)}for(const{points:M}of m0)for(const R of[-1,1]){const L=new Path2D;for(const[I,O]of M)L.lineTo(I*R,O);b(L,7.4);for(const[I,O]of M)u(I*R,O,3.9,"#4d8271",s,1.1)}for(const{start:M,end:R,r:L,count:I,breaches:O}of qu){const V=Math.min(Mo,hs/2-7);for(let Y=0;Y<I;Y++){if(O.includes(Y))continue;const k=new Path2D;for(const W of[Y,Y+1]){const rt=M+(R-M)*W/I,Ot=f(0,0,V,rt);h(...f(0,0,L,rt),...Ot,"#d9bf8d",2.4),k.lineTo(...Ot)}b(k,5.4)}const B=new Path2D;for(let Y=0;Y<=I;Y++)B.lineTo(...f(0,0,L,M+(R-M)*Y/I));b(B,7.4),l(B,null,"#6a9d97",3.25);for(let Y=0;Y<=I;Y++){const[k,W]=f(0,0,L,M+(R-M)*Y/I),rt=Y===I||Y%4===0;u(k,W,rt?5.5:4.5,s,o,.92),u(k,W,rt?3.72:2.87,rt?"#427974":"#b59b6b","#976e3b",.54),u(k-.42,W-.42,1.25,s)}}const S=new Path2D,A=new Path2D;S.moveTo(0,-76),S.lineTo(0,186),A.moveTo(0,35),A.lineTo(0,117),b(S,8.4),b(A,10.4);for(let M=0;M<6;M++)for(const R of[-1,1])u(R*4.85,35+16.4*M,1.82,s,o,.68);for(let M=4;M<187;M+=3.95)h(-2.8,M,2.8,M,"#a67b465f",.36);for(const[M,R,L]of[[187,198,8],[198,206,10.8],[206,213.55,2.83]]){h(0,M,0,R,o,L+1.5),h(0,M,0,R,"#cc975d",L);for(let I=M;I<R;I+=1.8)h(-L/2,I,L/2,I,"#704029",.37)}for(const M of[-1,1])for(const R of[193,205])u(M*(R===193?3.64:5),R,1.2,s,o,.5);for(const M of i.obstacles)M.r||M.bounds||Oe(M.top-4.35)>.001||M.halfX!==M.halfZ||(u(M.x+.5,M.z+1,M.halfX+.8,a),u(M.x,M.z,M.halfX+.31,"#ffeaca",o,.59),u(M.x,M.z,M.halfX*.55,"#bd8f49"));h(-6.3,145,6.3,145,o,3.3),h(-6.3,145,6.3,145,r,2.25),h(-5.8,144.6,5.8,144.6,s,.66),u(0,145,1.5,s,"#967349"),u(-15,20,4.9,s,o,.79),u(-15,20,3.5,"#469da3","#a47d42"),u(-15,20,1.2,s);function C(M,R,L,I=!1,O=!1){const V=O?16:10;u(M+L*.22,R+L*.35,1.07*L,a),u(M,R+L*.12,L,"#967349",o,.92),u(M,R,L,s,"#5c593d",.88);for(let k=0;k<V;k++){const W=k*gn/V;h(...f(M,R,.75*L,W),...f(M,R,.98*L,W),"#a08b66",.55),O&&u(...f(M,R,.92*L,W),2.11,s,"#956e3d",.74)}const B=L*.76;if(u(M,R,B+.56,r,"#856032",.43),I){u(M,R,B-.53,"#84955a","#796949");for(let k=0;k<3;k++)u(...f(M,R,L*.78,k*2.4),L*.17,s,o);return}const Y=c(M-B*.46,R-B*.5,1.6*B,"#bde2c4","#428682","#1a5055");u(M,R,B-.4,Y,o,.46);for(let k=0;k<V;k++){const W=k*gn/V;h(M-L*.12,R-L*.14,...f(M,R,B-.54,W),O?"#ffe5a0":"#ffe8a58e",O?.69:.39)}if(O){u(M,R,B*.66,"#2e726f",s,.72),u(M,R,B*.55,Y,r,.71);const k=d(16,W=>f(M,R,B*(Math.round(W*8/mt)%2?.22:.59),W));l(k,r,s,.55)}u(M-(O?0:L*.12),R-(O?0:L*.14),L*.15,s,"#9d6934",.5)}for(const M of i.obstacles)!M.bounds||M.halfX!==M.halfZ||M.halfX<7||Oe(M.bottom-i.ground(M.x,M.z)+10)>.001||C(M.x,M.z,M.halfX/1.12,M.top-M.bottom<35);C(0,-24,28,!1,!0),e.resetTransform();const w=document.createElement("canvas");w.width=w.height=256;const E=w.getContext("2d"),T=E.createImageData(256,256);for(let M=0;M<T.data.length;M+=4){const R=n()<.47?16:255;T.data[M]=T.data[M+1]=T.data[M+2]=R,T.data[M+3]=n()*19}return E.putImageData(T,0,0),e.fillStyle=e.createPattern(w,"repeat"),e.fillRect(0,0,Bs,Bs),t}const Qa=(i,t)=>{i.style.left=50+t.x/5.3+"%",i.style.top=50+t.z/5.3+"%"},v3=i=>Math.hypot(i.x,i.z),wf=i=>String(i).padStart(2,"0"),x3=["北","东北","东","东南","南","西南","西","西北"],_3=i=>x3[(8+Math.round(i/(Math.PI*.25)))%8],y3=i=>i.index?"继续冒险":"开始冒险";function M3(i,t,e,n,s){const r={signal:s},o=st("atlas"),a=st("islandChart"),c=st("tile"),l=st("miniGoal"),u=st("miniSelf"),h=st("pageNotes"),f=st("taskCard"),d=st("beacon"),p=st("searchZone"),v=st("mapFeedback"),g=new U,m=new U,x=matchMedia("(pointer:coarse)"),_=document.getElementById("smallRoute"),y=document.getElementById("fullRoute"),b=()=>e.list.filter(k=>k.found).length;let S=!1,A=0,C=0,w="",E=-1/0;const T=k=>[265+k.x,265+k.z].join(" ");function M(){if(S)return;const k=g3(i);c.src=st("chartImage").src=k.toDataURL("image/jpeg",.96),S=!0}function R(){const k=t,W=k.current,rt=String(k.index),Ot=b()+"/"+e.list.length;f.dataset.step=rt,f.dataset.wind=String(k.wind),f.dataset.tracked=String(k.tracking),st("secretCount").textContent=Ot,st("storyStart").querySelector("span").textContent=k.done?"探索天空之城":y3(k),st("taskName").textContent=k.done?"四章已完成":k.label,st("stepCount").textContent=k.done?"✓":k.part+"/"+js[k.chapter].length,st("goalTitle").textContent=W?W.title+(W.id==="storm"?" · "+k.wind+"/3":""):"风中的纪念",st("goalHint").textContent=W?k.tracking?W.guide:"打开任务手册可继续冒险":b()<e.list.length?"继续探索，寻找岛上的彩蛋":"所有彩蛋均已点亮，点击回顾旅途",st("distance").textContent=W?k.tracking?"":"查看章节任务":"查看旅途记录",E=-1/0,w="",l.hidden=d.hidden=!k.target,k.target||_.setAttribute("d","")}function L(){M();const k=i.player,W=t.target,rt=W?uu(k,W):null,Ot=st("onMap");Qa(Ot,k),Ot.hidden=Math.abs(k.x)>262||Math.abs(k.z)>262,Ot.style.transform=u.style.transform,y.setAttribute("d",W&&rt?"M"+T(k)+" L"+T(rt)+" L"+T(W):""),st("landmarks").innerHTML=Va.map((dt,j)=>`<button data-land="${j}" class="mapPin pin${j}" aria-label="传送到${dt.name}"><span>${dt.name}</span></button>`).join(""),Va.forEach((dt,j)=>{const et=st("landmarks").children[j];Qa(et,dt===Yr?{x:0,z:205}:dt),et.hidden=dt===Yr&&W?.id==="ship"});const Pt=st("pins");Pt.innerHTML=e.list.map((dt,j)=>dt.found?`<button data-egg="${j}" class="eggPin" aria-label="前往${dt.title}" title="${dt.title}">${ge("star")}</button>`:"").join("")+(W?'<button data-target class="goalPin" aria-label="传送到任务地点"></button>':"");for(const dt of Array.from(Pt.children)){const j=dt.dataset.egg;Qa(dt,j!==void 0?e.list[+j]:W)}}function I(){const k=t,W=k.current;p.hidden=!0,v.textContent="点击岛面或地标传送";for(let Pt=0;Pt<3;Pt++)st("sheet"+Pt).setAttribute("aria-pressed",String(A===Pt));h.scrollTop=0;const rt=W?`<button class="primary" id="toObjective" data-target>${ge("flag")}传送到任务附近</button>`:"",Ot=W?`<div class="current"><small>${k.label}　${k.part}/${js[k.chapter].length}</small>
      <b>${W.title}${W.id==="storm"?" · "+k.wind+"/3":""}</b><p>${W.guide}</p>${rt}</div>`:'<div class="current"><small>四章任务已完成</small><b>愿你一路顺风</b><p>旅程已记录。仍可传送、自由飞行或寻找彩蛋。</p></div>';if(A===0)h.innerHTML=Ot+'<h3>快速传送</h3><div id="quickPlaces">'+Va.map((Pt,dt)=>`<button data-land="${dt}">${ge("compass")}${Pt.name}</button>`).join("")+"</div>";else if(A===1){const dt=js[C].map((j,et)=>{const yt=fs.indexOf(j),Ft=yt<k.index;return`<li class="${Ft?"past":yt===k.index?"now":"future"}"><i>${Ft?ge("check"):wf(et+1)}</i>
          <div><b>${j.title}</b><p>${Ft?j.result:yt===k.index?j.guide:"完成前一项后开启"}</p></div></li>`}).join("");h.innerHTML=`<div id="chapList">${cu.map((j,et)=>`<button data-view="${et}" aria-pressed="${et===C}">${Zu(et)}</button>`).join("")}</div>
        <h3>${cu[C]}</h3><ol>${dt}</ol>`+(C!==k.chapter?'<button id="backToGoal" class="primary">查看当前章节</button>':W?rt+`<button class="quiet" id="toggleTrack">${k.tracking?"暂停任务指引":"开启任务指引"}</button>`:'<button class="primary" id="resetRun">重新开始游戏</button>')}else h.innerHTML=`<h3>隐秘的收藏　${b()} / ${e.list.length}</h3><p>循着星光靠近，按 E 或点击互动。第六件起，完成挑战才能点亮收藏。</p><ol>`+e.list.map((Pt,dt)=>`<li class="${Pt.found?"past":"future"}"><i>${Pt.found?ge("star"):wf(dt+1)}</i>
          <div><b>${Pt.found?Pt.title:"未发现"}</b><p>${Pt.found&&Pt.puzzle?Pt.message:Pt.hint}</p></div>
          ${Pt.found?`<button data-egg="${dt}">重访</button>`:`<button data-clue="${dt}">看范围</button>`}</li>`).join("")+"</ol>"}function O(k=0){n.pause(),A=k,C=t.chapter,L(),I(),o.open||o.showModal(),st("sheet"+A).focus({preventScroll:!0})}function V(k,W=!1){if(!n.travel(k,W)){st("mapFeedback").textContent="这里无法落脚，请选岛上其他位置";return}o.close()}function B(){O(1)}st("minimap").addEventListener("click",()=>O(),r),f.addEventListener("click",B,r),st("collection").addEventListener("click",()=>O(2),r),o.addEventListener("close",()=>{document.activeElement?.blur()},r),o.addEventListener("click",k=>{if(k.target===o){o.close();return}const W=k.target.closest("button");if(!W)return;const{view:rt,land:Ot,egg:Pt,clue:dt}=W.dataset;if(W.id==="closeAtlas"){o.close();return}if(W.id.startsWith("sheet")){A=+W.id.slice(-1),C=t.chapter,I();return}if(Ot!==void 0){V(Va[+Ot]);return}if(dt!==void 0){const j=e.list[+dt];if(!p.hidden&&p.dataset.clue===dt){V(En("彩蛋附近",j.x,j.z+8,j.x,j.z));return}const et=h.querySelector("button[aria-pressed=true]");et&&(et.removeAttribute("aria-pressed"),et.textContent="看范围"),W.setAttribute("aria-pressed","true"),W.textContent="去附近",Qa(p,{x:j.x,z:j.z+5}),p.dataset.clue=dt,p.hidden=!1,v.textContent="点金圈传送到附近，寻找星光";return}if(Pt!==void 0){const j=e.list[+Pt];j.found&&V(En(j.title,j.x,j.z+3.5));return}if(W.hasAttribute("data-target")&&t.current){V(t.current.landing,!0);return}(rt!==void 0||W.id==="backToGoal")&&(C=rt!==void 0?+rt:t.chapter,I()),W.id==="toggleTrack"&&(n.toggleTracking(),o.close()),W.id==="resetRun"&&n.restart()},r),a.addEventListener("click",k=>{if(k.target.closest("button"))return;const W=a.getBoundingClientRect(),rt=((k.clientX-W.left)/W.width-.5)*530,Ot=((k.clientY-W.top)/W.height-.5)*530;V({name:"自选落点",x:rt,z:Ot,look:t.target})},r);function Y(k){M();const W=i.player,rt=t.target,Ot=i.camera;Ot.updateMatrixWorld(),Ot.getWorldDirection(m);const Pt=Math.atan2(m.x,-m.z),dt=rt?uu(W,rt):null,j=v3(W),et=Math.max(106,(j-194)*2.4);if(k-E>=.035&&(E=k,c.style.width=53e3/et+"%",c.style.transform="translate("+(-50-W.x/5.3)+"%,"+(-50-W.z/5.3)+"%)",u.style.transform="translate(-50%,-50%) rotate("+Pt+"rad)",rt&&dt)){const z=rt.x-W.x,ie=rt.z-W.z,Vt=Math.hypot(z,ie,W.y-i.height(rt.x,rt.z)),Bt=Math.min(200/et,83/Math.max(.01,Math.hypot(z,ie))),at=100+z*Bt,ae=100+ie*Bt;l.style.left=at/2+"%",l.style.top=ae/2+"%",_.setAttribute("d","M100 100 L"+(100+(dt.x-W.x)*Bt)+" "+(100+(dt.z-W.z)*Bt)+" L"+at+" "+ae);const Mt=t.ready(i),kt=W.y-i.height(rt.x,rt.z),we=Math.atan2(dt.x-W.x,W.z-dt.z),ye=_3(we),N=Math.cos(we-Pt)<-.37,q=(Mt?"已到达 · 等待互动":Math.abs(kt)>3.8&&Math.hypot(z,ie)<10?kt>0?"向下降落":"向上飞行":dt.via?"向"+ye+dt.via:N?"转身向"+ye:"向"+ye+"前进")+(Mt?"":" · "+Math.round(Vt)+" 米"),J=Mt?x.matches?"轻触画面下方的互动按钮":"按 E 或点击下方按钮互动":Math.hypot(z,ie)>52?rt.id==="farewell"?"前往南岸栈桥，可点小地图传送":"跟随光点，或点小地图传送":rt.guide;w!==q+J&&(w=q+J,st("goalHint").textContent=J,st("distance").textContent=q,st("beaconRange").textContent=Math.round(Vt)+" m")}if(!rt||!dt)return;const yt=dt!==rt,Ft=rt.id==="keeper"?6.05:rt.id==="heart"?8.6:rt.id==="roots"?4.5:3.05;g.set(dt.x,i.height(dt.x,dt.z)+(yt?1.65:Ft),dt.z),g.project(Ot);const Lt=g.z>1||Math.abs(g.x)>.88||Math.abs(g.y)>.71;let jt=g.x,oe=g.y;if(Lt){const z=Math.atan2(dt.x-W.x,W.z-dt.z)-Pt;if(jt=Math.sin(z)*.85,oe=Math.cos(z)*.48,g.z<=1){const ie=Math.max(1,Math.abs(g.x)/.85,Math.abs(g.y)/.6);jt=g.x/ie,oe=g.y/ie}}d.hidden=t.ready(i),d.classList.toggle("offscreen",Lt),d.classList.toggle("via",yt),d.style.setProperty("--turn",Math.atan2(jt*innerWidth,oe*innerHeight)+"rad"),d.style.transform="translate(-50%,-50%) translate("+innerWidth*(.5+.5*jt)+"px,"+innerHeight*(.5-.5*oe)+"px)"}return{book:o,refresh:R,open:O,update:Y}}function S3(i,t,e,n,s){const r=document.createElement("dialog");r.id="puzzle",r.setAttribute("aria-labelledby","puzzleTitle"),r.innerHTML=`
    <section id="puzzleBoard">
      <header>${ge("star")}<b id="puzzleTitle"></b><span id="roundCount"></span>
        <button id="closePuzzle" aria-label="关闭彩蛋">${ge("close")}</button></header>
      <div id="puzzleTrack"></div>
      <p id="puzzleTip" role="status"></p>
      <div id="puzzleButtons"></div>
    </section>
    <div id="viewFinder"><i></i><i></i><i></i><i></i><b></b></div>`,st("interface").append(r);const o=st("puzzleButtons"),a=st("puzzleTrack"),c=st("puzzleBoard"),l=document.querySelector("canvas"),u={signal:s};let h=-1;function f(){r.open&&(r.close(),i.close(),l.style.removeProperty("filter"),st("interface").classList.remove("inspecting"),n())}function d(){const x=i.active;!x||x.id!=="wind"||x.solved||(a.style.setProperty("--aim",x.target*100+"%"),a.style.setProperty("--needle",x.wind*100+"%"),a.classList.toggle("ready",x.aligned))}function p(){const x=i.active;if(!x)return;const _=st("roundCount");_.textContent="";const y=st("puzzleTip");if(y.textContent=x.feedback||x.hint,y.classList.toggle("retry",!!x.feedback),a.className="",x.solved){h=0,st("puzzleTitle").textContent="已点亮 · "+x.title,c.classList.add("lit"),a.innerHTML="",y.textContent=i.list.find(b=>b.id===x.id).message,o.innerHTML='<button id="finishPuzzle">继续探索 '+ge("next")+"</button>";return}if(x.id==="mine")a.innerHTML=x.lights.map(b=>'<i class="crystal '+(b?"on":"")+'"></i>').join(""),_.textContent=x.lights.filter(Boolean).length+" / 3";else if(x.id==="wind")a.innerHTML='<div class="gauge"><i></i><b></b></div>',_.textContent=x.stage+" / 2",d();else if(x.id==="camera"){a.innerHTML='<div class="focusTicks">'+Array.from({length:7},(S,A)=>'<i class="'+(A===x.focus?"current":"")+'"></i>').join("")+"</div>",_.textContent=x.focus===4?"已合焦":"调焦中";const b=Math.abs(x.focus-4);st("viewFinder").classList.toggle("sharp",!b),l.style.filter="sepia(.26) blur("+b*1.7+"px)"}else a.innerHTML=x.steps.map((b,S)=>'<span class="'+(S===x.stage?"now":S<x.stage?"played":"")+'">'+(S<x.stage?ge("check"):"")+b+"</span>").join(""),_.textContent=x.stage+" / "+x.steps.length;for(const[b,S]of Array.from(o.children).entries())S.classList.toggle("lit",x.id==="mine"&&x.lights[b])}function v(x){const _=i.active;!_||_.solved||x<0||x>=_.choices.length||(_.press(x),(_.id==="bugle"||!_.solved)&&e(_.id==="wind"?_.stage:x),p())}function g(){const x=i.active;!x||r.open||(st("interface").classList.add("inspecting"),c.classList.remove("lit"),st("puzzleTitle").textContent=x.title,r.dataset.kind=x.id,h=-1,o.innerHTML=x.choices.map((_,y)=>'<button type="button" data-choice="'+y+'"><kbd>'+(x.id==="wind"?"E":y+1)+"</kbd>"+_+"</button>").join(""),p(),r.showModal(),r.focus({preventScroll:!0}))}r.addEventListener("cancel",x=>{x.preventDefault(),f()},u),r.addEventListener("click",x=>{const _=x.target.closest("button");_&&(_.dataset.choice===void 0?f():v(+_.dataset.choice))},u),r.addEventListener("keydown",x=>{if(!(x.repeat||x.ctrlKey||x.altKey||x.metaKey)){if(x.code==="Escape"){x.preventDefault(),x.stopPropagation(),f();return}if(/^Digit[123]$|^KeyE$/.test(x.code)){if(x.preventDefault(),x.stopPropagation(),i.active?.solved){f();return}x.code==="KeyE"?(i.active?.id==="wind"&&v(0),i.active?.id==="camera"&&v(1)):v(+x.code.slice(-1)-1)}}},u);function m(x){const _=i.active;if(!_)return;if(_.elapsed+=x,h>=0&&(h+=x)>4.6){f();return}d();const y=innerHeight<=490&&innerWidth>660,b=y?0:(c.offsetHeight+32)/innerHeight;if(_.id==="camera")B0(t,.69),t.fov=Math.min(110,t.fov+4-(_.focus-4)*1.7);else{const S=2.25/Math.max(.4,1-b);t.fov=Te.radToDeg(2*Math.atan(Math.max(S/3.68,1.42/(t.aspect*3.68)))),t.position.set(_.x+.53,_.y+2.27,_.z+3.58),t.lookAt(_.x,_.y+1.54,_.z)}t.updateProjectionMatrix(),t.projectionMatrix.elements[8]=y?.44:0,t.projectionMatrix.elements[9]=-b,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}return{open:g,frame:m}}function b3(){const i=new AbortController,t={signal:i.signal},e=($,it,wt)=>{try{const Zt=localStorage.getItem("sky."+$);if(Zt!==null&&+Zt>=0&&+Zt<=wt)return+Zt}catch{}return it},n=($,it)=>{try{localStorage.setItem("sky."+$,String(it))}catch{}},s=new Hv({antialias:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=Tf,s.shadowMap.autoUpdate=!1,s.info.autoReset=!1;const r=s.domElement;document.body.append(r);const o=new xn(60,innerWidth/innerHeight,.18,5500),a=new wp,{w:c,ticks:l,points:u}=Wv(a,o,e("quality",innerWidth<700?0:1,2)),h=Kv(c,s),f=a.children.length,d=l.length;qv(c);const p=Cx(c),v=Px(c),g=Zx(c);Gx(c),e_(c);const m=new Dx,x=p3(c,s),_=s3(c,m),y=e3(c,($,it)=>{const wt=y.list.find(Zt=>Zt.id===$);_(wt.x,wt.z),C.chime(2,it),kt.refresh(),it&&q(y.list.every(Zt=>Zt.found)?"全部彩蛋已点亮":"发现彩蛋",wt.title)}),b=new ze;b.add(...a.children.slice(f)),a.add(b);const S=new Xx(c,o),A=f_(c,s),C=new Jx,w=new Set;let E=!1;m_();let T="title",M=1,R=!1,L=!1,I=!1,O=0,V=0,B=!1,Y=0,k=0,W=1,rt=0,Ot=performance.now(),Pt=1,dt=0,j=0,et=0,yt;const Ft=st("volume"),Lt=st("sense"),jt=st("musicVolume");Ft.value=String(e("volume",55,100)),jt.value=String(e("musicVolume",20,100)),Lt.value=String(e("sense",100,200));const oe=st("panel"),z=st("restartDialog"),ie=S3(y,o,$=>C.playNote($),()=>{o.fov=60,o.updateProjectionMatrix(),w.clear(),E=!1,S.update(0,w)},i.signal);let Vt=-1;const Bt=st("shots"),at=($,it)=>st($).addEventListener("click",()=>{it(),st($).blur()},t),ae=H_(c,s,b,g,h,C,p),Mt=($,it=3)=>{st("notice").textContent=$,j=it},kt=M3(c,m,y,{pause(){Ct(),w.clear(),E=!1,N(!1),vt(!0)},travel:ot,restart:we,toggleTracking(){m.tracking=!m.tracking,J(),Mt(m.tracking?"已开启任务指引":"已暂停任务指引")}},i.signal);function we(){z.showModal(),st("cancelReset").focus()}function ye(){z.open&&(z.close(),kt.book.open&&kt.book.close(),oe.open&&oe.close(),m.restart(),y.reset(),S.reset(),et=0,ct(1,!0),Tt(!0))}function N($){if(st("howPanel").hidden=!$,st("how").setAttribute("aria-expanded",String($)),$){w.clear();const it=matchMedia("(pointer:coarse)").matches?[["左侧摇杆","移动 · 推到底加速"],["拖动画面","环视"],["右侧翅膀","飞行或着陆"],["右侧 ↑ / ↓","跳跃或升降"],["右侧眼睛","切换视角"],["靠近目标","点击互动按钮"],["左上小地图","全图传送"],["右上星星","彩蛋图鉴"]]:[["WASD · Shift","移动 · 加速"],["鼠标拖动","环视"],["空格 · E","跳跃 · 互动"],["F · 空格 / Q","飞行 · 上升 / 下降"],["C · Tab","切换视角 · 地图"],["P · K","摄影模式 · 截图"],["1 – 4 · M","切换时间 · 静音"],["H · Esc","隐藏界面 · 设置"]];st("guideLines").innerHTML=it.map(([wt,Zt])=>"<div><b>"+wt+"</b><span>"+Zt+"</span></div>").join("")}}function P(){q("第一章 · 从天而降的少女",D0.opening.text)}function q($,it){const wt=document.createElement("strong"),Zt=document.createElement("span");wt.textContent=$,Zt.textContent=it,st("memory").replaceChildren(wt,Zt),dt=Math.max(5.5,it.length*.255)}function J(){yt=void 0,st("action").textContent="",x.show(m.target,T==="world"&&Vt<0&&(!m.target||m.chapter===0)),kt.refresh()}function ot($,it=!1){const wt=m.target;if(!it&&wt?.id==="storm"&&Math.abs($.x-wt.x)<3.45&&Math.abs($.z-wt.z)<1.65&&($=wt.landing),!S.teleport($.x,$.z,$.look?.x,$.look?.z))return!1;if(w.clear(),E=!1,($===Yr||it&&m.current?.id==="ship")&&S.look(0,-78),it){const ke=m.current?.id;ke==="farewell"&&S.look(0,34),ke&&["photo","ore","glider","grave","rescue"].includes(ke)&&S.look(0,65),m.tracking||(m.tracking=!0,J())}S.update(0,w),c.player.copy(S.position),et=0,yt=void 0,st("action").textContent="",st("interface").classList.add("arrive"),s.shadowMap.needsUpdate=!0;const Zt=Math.hypot(S.position.x-$.x,S.position.z-$.z)>1.5;return Mt(Zt?"已抵达附近的安全位置":"已抵达 · "+$.name,1.65),C.chime(m.chapter),!0}function tt(){const $=m.target;if(!$||!m.ready(c))return;const it=m.chapter,wt=m.wind;$.id==="keeper"&&g.offer(),$.id==="heart"&&p(),($.id==="roots"||$.id==="grave")&&u.find(ke=>ke.x===($.id==="roots"?0:-15)&&ke.z===($.id==="roots"?-76:20))?.action(),_($.x,$.z),x.finish($),m.complete(),et=rt+1.6;const Zt=m.done||m.chapter!==it;m.done&&(Vt=0),J(),C.chime(it,Zt),Mt(""),$.id==="storm"&&wt<2?q("穿过风环 · "+(wt+1)+"/3","继续向北，跟随桥上的光。"):(q(m.done?"四章完成 · 自由探索":Zt?Zu(it)+"完成":$.title+"  ✓",$.result),m.done&&(ct(3,!1,!0),w.clear(),E=!1,st("finale").hidden=!1))}function Ct(){Vt<0||(Vt=-1,st("finale").hidden=!0,st("interface").classList.remove("launching","showingSky"),J(),o.fov=60,o.updateProjectionMatrix(),S.update(0,w),s.shadowMap.needsUpdate=!0)}function pt($){const it=Vt+=$,wt=it-bo;if(wt>=8.05){Ct();return}const Zt=wt>=0&&wt<7.41,ke=mi=>1-xt(0,.62,Math.abs(it-mi));st("skyFade").style.opacity=String(Math.max(ke(bo),ke(bo+7.41))),st("finaleText").style.opacity=String(xt(.9,2.25,wt)*xt(6.93,6.25,wt)),st("interface").classList.toggle("launching",wt<0),st("interface").classList.toggle("showingSky",Zt),wt<0?i3(c,it/bo):Zt&&B0(o,wt/7.41)}function It(){const $=[.8,1,1.45][c.quality],it=[11e5,24e5,415e4][c.quality];s.setPixelRatio(Math.min(devicePixelRatio,$,Math.sqrt(it/(innerWidth*innerHeight)))),s.setSize(innerWidth,innerHeight),A.resize(),o.aspect=innerWidth/innerHeight,o.updateProjectionMatrix(),s.shadowMap.needsUpdate=!0}function zt($){c.quality=$;for(let it=0;it<3;it++)st("level"+it).setAttribute("aria-pressed",String($===it));It()}function ct($,it=!1,wt=!1){M=$,h(M,it,m.done);for(let Zt=0;Zt<4;Zt++)st("time"+Zt).setAttribute("aria-pressed",String(Zt===$));!it&&!wt&&T!=="title"&&Mt($===3&&m.done?"极光之夜":H0[$],1.6)}function St(){const $=R||Number(Ft.value)===0;C.setVolume($?0:Number(Ft.value)/100),C.setMix(+jt.value/100);for(const it of[Ft,jt])st(it.id+"Readout").textContent=it.value+"%";st("sound").innerHTML=ge($?"mute":"sound")+($?"SOUND OFF":"SOUND ON"),st("sound").setAttribute("aria-label",$?"开启声音":"静音"),st("sound").setAttribute("aria-pressed",String(!$))}function Ht(){try{C.start(),L=!0,St()}catch{L=!1,R=!0,St()}}function Ut(){+Ft.value==0?(Ft.value="55",R=!1,n("volume",55)):R=!R,Ht()}function vt($){I=!$,st("interface").classList.toggle("hidden",I)}const qt=$=>{O=($+fu.length)%fu.length,Bt.value=String(O),V=Y=k=0,W=1,B=!1,st("freeze").innerHTML=ge("pause")};function H($){Ct(),T==="story"&&(ae.close(),h(M,!0,m.done),c.player.copy(S.position)),w.clear(),E=!1,N(!1),st("memory").replaceChildren(),T=$,$==="title"&&(m.tracking=!1,J()),document.body.dataset.page=T,document.body.classList.toggle("flying",T==="world"&&S.flying),vt(!0),Mt(""),yt=void 0,st("action").textContent="",$==="film"&&(qt(O),Mt(matchMedia("(pointer:coarse)").matches?"拖动画面环视，点下方按钮切换镜头或保存画面":"拖动环视 · 滚轮变焦 · H 隐藏界面 · K 保存画面",4)),$==="title"&&S.reset(),$!=="world"&&(o.near=.18),$==="world"&&(o.fov=60,o.updateProjectionMatrix()),s.shadowMap.needsUpdate=!0}function ht(){Ht(),H("story"),ae.go(0)}function gt(){ae.next()||H("title"),s.shadowMap.needsUpdate=!0}function Tt($=!1){Ht(),H("world"),m.tracking=$,J(),$&&!m.index&&P(),$&&m.index&&!m.done&&ot(m.current.landing,!0),$&&m.done&&(ct(3,!0),q("四章完成 · 极光之夜","按 F 飞过树冠欣赏极光，或继续寻找岛上的彩蛋。")),st("interface").classList.add("arrive")}function lt(){Ct(),vt(!0),N(!1),w.clear(),oe.open?oe.close():(st("restart").hidden=T==="title"&&!m.index&&!y.list.some($=>$.found),st("done").textContent=T==="world"?"继续探索":"完成",oe.showModal())}function nt(){T!=="title"&&H(T==="film"?"world":"film")}function Dt(){B=!B,st("freeze").innerHTML=ge(B?"play":"pause")}function $t(){m.ready(c)?tt():m.canRideWind(c)&&rt>=et?ot(xs.landing,!0):yt?(C.focusSound(),Mt(yt.action(),4),y.active&&(w.clear(),E=!1,N(!1),ie.open())):m.target&&Mt("靠近金色标记后互动",1.8)}function pe(){A.draw(),r.toBlob($=>{if(!$){Mt("无法保存，请重试");return}const it=document.createElement("a");it.href=URL.createObjectURL($),it.download="Laputa-"+Date.now()+".png",it.click(),window.setTimeout(()=>URL.revokeObjectURL(it.href),2e3),Mt("已保存画面",1.8)})}function ue($){if(y.active||z.open||oe.open||$.ctrlKey||$.altKey||$.metaKey)return;const it=$.code;if(Vt>=0&&!$.repeat&&!["KeyK","KeyH","KeyM"].includes(it)&&Ct(),kt.book.open){it==="Escape"&&($.preventDefault(),kt.book.close());return}if(T==="world"&&it==="Tab"&&!$.shiftKey){$.preventDefault(),$.repeat||kt.open();return}if(T==="world"&&it==="Slash"&&!$.repeat){N(st("howPanel").hidden);return}if(T==="world"&&it==="Escape"&&!st("howPanel").hidden){$.preventDefault(),N(!1);return}if(!(document.activeElement===Bt&&["ArrowUp","ArrowDown","Space","Enter"].includes(it))&&!((it==="Space"||it==="Enter")&&document.activeElement instanceof HTMLButtonElement)){if(T==="story"){if(["Space","Enter","KeyE","Escape"].includes(it)&&$.preventDefault(),$.repeat)return;it==="Escape"&&H("title"),it==="KeyM"&&Ut(),it==="KeyK"&&pe(),["Space","Enter","KeyE"].includes(it)&&gt();return}it==="Space"&&$.preventDefault(),w.add(it),!$.repeat&&(it==="Escape"&&($.preventDefault(),I?vt(!0):T==="film"?H("world"):lt()),it==="KeyH"&&vt(I),it==="KeyM"&&Ut(),it==="KeyK"&&pe(),it==="KeyP"&&nt(),/^Digit[1-4]$/.test(it)&&ct(+it.slice(5)-1),T==="title"&&it==="Enter"&&document.activeElement===document.body&&($.preventDefault(),Tt(!0)),T==="world"?(it==="Space"&&(E=!0),it==="KeyF"&&S.toggleFlight(),it==="KeyC"&&S.toggleCamera(),it==="KeyE"&&$t()):T==="film"&&(it==="Space"&&Dt(),it==="ArrowRight"&&qt(O+1),it==="ArrowLeft"&&qt(O-1)))}}at("enter",()=>Tt()),at("storyStart",()=>Tt(!0)),at("recap",ht),at("how",()=>N(st("howPanel").hidden)),at("closeHow",()=>N(!1)),at("quickFly",()=>S.toggleFlight()),at("quickView",()=>S.toggleCamera()),at("quickJump",()=>{S.flying||(E=!0)}),at("quickUse",$t),at("storyExit",()=>H("title")),at("storyNext",gt);for(let $=0;$<4;$++)at("chapter"+$,()=>{ae.go($),s.shadowMap.needsUpdate=!0});st("interface").addEventListener("animationend",$=>{$.animationName==="arrival"&&st("interface").classList.remove("arrive")},t),window.addEventListener("pointerdown",()=>{L||Ht()},{once:!0,...t});for(const $ of["options","options2","dismiss"])at($,lt);at("respawn",()=>{S.reset(),oe.close(),H("world")}),at("restart",we),at("cancelReset",()=>z.close()),at("confirmReset",ye),at("leaveFinale",Ct),window.addEventListener("pointerdown",$=>{Vt>=0&&!$.target.closest("#leaveFinale")&&Ct()},{capture:!0,...t}),at("home",()=>{oe.close(),H("title")}),at("sound",Ut),at("full",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Mt("当前浏览器无法切换全屏")}}),at("photo",nt),at("exit",nt),at("freeze",Dt),at("back",()=>qt(O-1)),at("forward",()=>qt(O+1)),at("hide",()=>vt(!1)),at("snap",pe),at("action",$t),at("switch",()=>S.toggleCamera()),at("wings",()=>S.toggleFlight());for(let $=0;$<4;$++)at("time"+$,()=>ct($));for(let $=0;$<3;$++)at("level"+$,()=>{zt($),n("quality",$)});Bt.addEventListener("change",()=>{qt(+Bt.value),Bt.blur()},t),Ft.addEventListener("input",()=>{R=!1,n("volume",+Ft.value),Ht()},t),jt.addEventListener("input",()=>{n(jt.id,+jt.value),Ht()},t),Lt.addEventListener("input",()=>n("sense",+Lt.value),t),window.addEventListener("resize",It,t),window.addEventListener("keydown",ue,t),window.addEventListener("keyup",$=>w.delete($.code),t),window.addEventListener("blur",()=>w.clear(),t),r.addEventListener("pointerdown",$=>{if(I){vt(!0);return}N(!1),T!=="title"&&r.setPointerCapture($.pointerId)},t),r.addEventListener("pointermove",$=>{if(!r.hasPointerCapture($.pointerId)||oe.open||y.active)return;const it=+Lt.value/100;T==="world"&&S.look($.movementX*it,$.movementY*it),T==="film"&&(Y+=$.movementX*.003*it,k=Te.clamp(k+$.movementY*.003*it,-1.47,1.47))},t),r.addEventListener("wheel",$=>{T==="film"&&(W=Te.clamp(W+$.deltaY*.001,.43,1.66))},t);const Qe=st("stick"),Ln=($,it)=>{const wt=Math.hypot($,it),Zt=Math.min(1,36/Math.max(1,wt));Qe.firstElementChild.setAttribute("style","transform:translate("+$*Zt+"px,"+it*Zt+"px)");for(const[ke,mi]of["KeyW","KeyS","KeyA","KeyD","ShiftLeft"].entries())[-it,it,-$,$,wt][ke]>(ke===4?41:9)?w.add(mi):w.delete(mi)};Qe.addEventListener("pointerdown",$=>Qe.setPointerCapture($.pointerId),t),Qe.addEventListener("pointermove",$=>{if(!Qe.hasPointerCapture($.pointerId))return;const it=Qe.getBoundingClientRect();Ln(($.clientX-it.x-it.width/2)*98/it.width,($.clientY-it.y-it.height/2)*98/it.height)},t),Qe.addEventListener("lostpointercapture",()=>Ln(0,0),t);for(const[$,it]of[["up","Space"],["down","KeyQ"],["quickJump","Space"]])st($).addEventListener("pointerdown",wt=>{$==="quickJump"&&!S.flying||(st($).setPointerCapture(wt.pointerId),w.add(it),it==="Space"&&(E=!0))},t),st($).addEventListener("lostpointercapture",()=>w.delete(it),t);const ia=new U;function Li($){const it=S.position,wt=xt(30,7,Math.hypot(it.x,it.z-Yr.z,it.y-4))*xt(.18,.84,o.getWorldDirection(ia).z),Zt=m.target===xs?.87:1.32,mi=60+(Te.clamp(Te.radToDeg(2*Math.atan(Zt/o.aspect)),60,120)-60)*wt;o.fov!==mi&&(o.fov=mi,o.updateProjectionMatrix()),S.update($,E&&!w.has("Space")?new Set([...w,"Space"]):w),E=!1,c.player.copy(S.position);const no=c.player;m.target?.id==="storm"&&m.ready(c)&&tt();const ra=m.ready(c)?m.target:void 0;let oa,aa=1/0;for(const D of u){const G=Math.hypot(D.x-no.x,D.z-no.z,D.y-no.y-1.2);G<D.range&&G<aa&&(oa=D,aa=G)}yt=rt>=et?oa:void 0;const ca=rt>=et&&m.canRideWind(c),Ts=ca?"乘风前往南岸栈桥":ra?.title||yt?.label||"";(st("action").dataset.label!==Ts||!st("action").textContent&&Ts)&&(st("action").dataset.label=Ts,st("action").classList.toggle("scenery",!ra&&!ca),st("action").innerHTML=Ts?"<kbd>E</kbd>"+Ts:""),document.body.classList.toggle("flying",S.flying)!==(st("quickFly").dataset.active==="true")&&(st("quickFly").dataset.active=String(S.flying),st("quickFly").querySelector("span").textContent=S.flying?"着陆":"飞行",st("quickJump").querySelector("span").textContent=S.flying?"按住上升":"跳跃"),I||kt.update(rt)}zt(c.quality),H("title"),ct(1,!0),St(),S.position;function eo($){const it=Math.max(0,($-Ot)*.001),wt=Math.min(.1,it);if(Ot=$,(oe.open||kt.book.open)&&!s.shadowMap.needsUpdate)return;!oe.open&&!kt.book.open&&(rt+=wt),dt>0&&(dt-=wt)<=0&&st("memory").replaceChildren(),j>0&&(j-=wt)<=0&&Mt(""),T==="title"?n_(o,rt):T==="world"&&y.active?ie.frame(wt):T==="world"?(Li(oe.open||kt.book.open?0:wt),Vt>=0&&pt(wt)):T==="story"?ae.frame(rt,wt):(B||(V+=wt),i_(o,O,V,Y,k,W));const Zt=b.visible?l.length:d;for(let ke=0;ke<Zt;ke++)l[ke](rt,wt);L&&C.update(wt,T==="world"?S.position:o.position,S.flying&&T==="world"||T==="film",c.night),Pt+=wt,Pt>[.55,.26,.14][c.quality]&&(s.shadowMap.needsUpdate=!0,Pt=0),s.info.reset(),A.draw(),s.info.render.calls,s.info.render.triangles,c.quality}s.setAnimationLoop(eo);function sa(){i.abort(),s.setAnimationLoop(null),C.dispose(),ae.dispose(),x.dispose(),A.dispose(),v();const $=new Set,it=new Set;a.traverse(wt=>{if(wt instanceof te||wt instanceof Yi||wt instanceof Pp||wt instanceof uc){wt instanceof uc||wt.geometry.dispose(),wt instanceof sn&&wt.dispose();for(const Zt of Array.isArray(wt.material)?wt.material:[wt.material])it.add(Zt)}wt instanceof t0&&wt.shadow.dispose()});for(const wt of it){for(const Zt of Object.values(wt))Zt instanceof $e&&$.add(Zt);if(wt instanceof Ae)for(const Zt of Object.values(wt.uniforms))Zt.value instanceof $e&&$.add(Zt.value);wt.dispose()}for(const wt of $)wt.dispose();s.dispose(),r.remove()}window.addEventListener("pagehide",$=>{$.persisted||sa()},t)}try{b3()}catch(i){throw document.body.innerHTML='<p style="padding:10vh 8vw;color:#123950">无法初始化 3D 场景。请使用支持 WebGL 2 的浏览器，并开启硬件加速。</p>',i}
