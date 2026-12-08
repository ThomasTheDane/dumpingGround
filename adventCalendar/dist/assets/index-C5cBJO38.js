(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _c="172",ef=0,Yc=1,nf=2,Zu=1,ju=2,ui=3,Kn=0,$e=1,xe=2,Fi=0,ds=1,qe=2,qc=3,$c=4,sf=5,rs=100,of=101,rf=102,af=103,lf=104,cf=200,hf=201,uf=202,df=203,Sl=204,Tl=205,ff=206,pf=207,mf=208,gf=209,vf=210,yf=211,xf=212,Mf=213,bf=214,El=0,Al=1,Cl=2,eo=3,Pl=4,Rl=5,Ll=6,Dl=7,Ju=0,wf=1,_f=2,zi=0,Sf=1,Tf=2,Ef=3,Ku=4,Af=5,Cf=6,Pf=7,Qu=300,no=301,io=302,Il=303,kl=304,ma=306,Re=1e3,ls=1001,Bl=1002,En=1003,Rf=1004,lr=1005,Dn=1006,Ta=1007,cs=1008,Qn=1009,td=1010,ed=1011,Vo=1012,Sc=1013,fs=1014,jn=1015,ho=1016,Tc=1017,Ec=1018,so=1020,nd=35902,id=1021,sd=1022,In=1023,od=1024,rd=1025,Zs=1026,oo=1027,Ac=1028,Cc=1029,ad=1030,Pc=1031,Rc=1033,$r=33776,Zr=33777,jr=33778,Jr=33779,Fl=35840,zl=35841,Ul=35842,Nl=35843,Ol=36196,Gl=37492,Vl=37496,Hl=37808,Wl=37809,Xl=37810,Yl=37811,ql=37812,$l=37813,Zl=37814,jl=37815,Jl=37816,Kl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,Kr=36492,ic=36494,sc=36495,ld=36283,oc=36284,rc=36285,ac=36286,Lf=3200,Df=3201,cd=0,If=1,Ii="",ue="srgb",ro="srgb-linear",ia="linear",Ce="srgb",ws=7680,Zc=519,kf=512,Bf=513,Ff=514,hd=515,zf=516,Uf=517,Nf=518,Of=519,lc=35044,jc="300 es",vi=2e3,sa=2001;class uo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Jc=1234567;const ko=Math.PI/180,ao=180/Math.PI;function Jn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[s&255]+on[s>>8&255]+on[s>>16&255]+on[s>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function pe(s,t,e){return Math.max(t,Math.min(e,s))}function Lc(s,t){return(s%t+t)%t}function Gf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Vf(s,t,e){return s!==t?(e-s)/(t-s):0}function Bo(s,t,e){return(1-e)*s+e*t}function Hf(s,t,e,n){return Bo(s,t,1-Math.exp(-e*n))}function Wf(s,t=1){return t-Math.abs(Lc(s,t*2)-t)}function Xf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Yf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function qf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function $f(s,t){return s+Math.random()*(t-s)}function Zf(s){return s*(.5-Math.random())}function jf(s){s!==void 0&&(Jc=s);let t=Jc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jf(s){return s*ko}function Kf(s){return s*ao}function Qf(s){return(s&s-1)===0&&s!==0}function tp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ep(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function np(s,t,e,n,i){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),u=o((t-n)/2),d=r((t-n)/2),f=o((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ae(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const bt={DEG2RAD:ko,RAD2DEG:ao,generateUUID:Jn,clamp:pe,euclideanModulo:Lc,mapLinear:Gf,inverseLerp:Vf,lerp:Bo,damp:Hf,pingpong:Wf,smoothstep:Xf,smootherstep:Yf,randInt:qf,randFloat:$f,randFloatSpread:Zf,seededRandom:jf,degToRad:Jf,radToDeg:Kf,isPowerOfTwo:Qf,ceilPowerOfTwo:tp,floorPowerOfTwo:ep,setQuaternionFromProperEuler:np,normalize:Ae,denormalize:Wn};class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(t,e,n,i,o,r,a,l,c){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],M=i[1],x=i[4],y=i[7],_=i[2],T=i[5],E=i[8];return o[0]=r*v+a*M+l*_,o[3]=r*g+a*x+l*T,o[6]=r*m+a*y+l*E,o[1]=c*v+h*M+u*_,o[4]=c*g+h*x+u*T,o[7]=c*m+h*y+u*E,o[2]=d*v+f*M+p*_,o[5]=d*g+f*x+p*T,o[8]=d*m+f*y+p*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*o,f=c*o-r*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=d*v,t[4]=(h*e-i*l)*v,t[5]=(i*o-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new he;function ud(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function oa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ip(){const s=oa("canvas");return s.style.display="block",s}const Kc={};function Ws(s){s in Kc||(Kc[s]=!0,console.warn(s))}function sp(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function op(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function rp(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Qc=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),th=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){const s={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ce&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ce&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?ia:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ro]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:Qc,fromXYZ:th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Qc,fromXYZ:th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),s}const we=ap();function yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let _s;class lp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=oa("canvas")),_s.width=t.width,_s.height=t.height;const n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=yi(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cp=0;class dd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Aa(i[r].image)):o.push(Aa(i[r]))}else o=Aa(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function Aa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hp=0;class cn extends uo{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=ls,i=ls,o=Dn,r=cs,a=In,l=Qn,c=cn.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Jn(),this.name="",this.source=new dd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Re:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Re:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Qu;cn.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,n=0,i=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,y=(f+1)/2,_=(m+1)/2,T=(h+d)/4,E=(u+v)/4,A=(p+g)/4;return x>y&&x>_?x<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(x),i=T/n,o=E/n):y>_?y<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(y),n=T/i,o=A/i):_<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(_),n=E/o,i=A/o),this.set(n,i,o,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class up extends uo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new cn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new dd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends up{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fd extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=o[r+0],f=o[r+1],p=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==p){let g=1-a;const m=l*d+c*f+h*p+u*v,M=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const _=Math.sqrt(x),T=Math.atan2(_,m*M);g=Math.sin(g*T)/_,a=Math.sin(a*T)/_}const y=a*M;if(l=l*g+d*y,c=c*g+f*y,h=h*g+p*y,u=u*g+v*y,g===1-a){const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],d=o[r+1],f=o[r+2],p=o[r+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),d=l(n/2),f=l(i/2),p=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new P,eh=new ti;class gs{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Un):Un.fromBufferAttribute(o,r),Un.applyMatrix4(t.matrixWorld),this.expandByPoint(Un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Un),Un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yo),hr.subVectors(this.max,yo),Ss.subVectors(t.a,yo),Ts.subVectors(t.b,yo),Es.subVectors(t.c,yo),_i.subVectors(Ts,Ss),Si.subVectors(Es,Ts),Ji.subVectors(Ss,Es);let e=[0,-_i.z,_i.y,0,-Si.z,Si.y,0,-Ji.z,Ji.y,_i.z,0,-_i.x,Si.z,0,-Si.x,Ji.z,0,-Ji.x,-_i.y,_i.x,0,-Si.y,Si.x,0,-Ji.y,Ji.x,0];return!Pa(e,Ss,Ts,Es,hr)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,Ss,Ts,Es,hr))?!1:(ur.crossVectors(_i,Si),e=[ur.x,ur.y,ur.z],Pa(e,Ss,Ts,Es,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const oi=[new P,new P,new P,new P,new P,new P,new P,new P],Un=new P,cr=new gs,Ss=new P,Ts=new P,Es=new P,_i=new P,Si=new P,Ji=new P,yo=new P,hr=new P,ur=new P,Ki=new P;function Pa(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){Ki.fromArray(s,o);const a=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const fp=new gs,xo=new P,Ra=new P;class vs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fp.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);const e=xo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(xo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(Ra)),this.expandByPoint(xo.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new P,La=new P,dr=new P,Ti=new P,Da=new P,fr=new P,Ia=new P;class ga{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){La.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(La);const o=t.distanceTo(e)*.5,r=-this.direction.dot(dr),a=Ti.dot(this.direction),l=-Ti.dot(dr),c=Ti.lengthSq(),h=Math.abs(1-r*r);let u,d,f,p;if(h>0)if(u=r*l-a,d=r*a-l,p=o*h,u>=0)if(d>=-p)if(d<=p){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-o,-l),o),f=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),f=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(La).addScaledVector(dr,d),f}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),i=ri.dot(ri)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,i,o){Da.subVectors(e,t),fr.subVectors(n,t),Ia.crossVectors(Da,fr);let r=this.direction.dot(Ia),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ti.subVectors(this.origin,t);const l=a*this.direction.dot(fr.crossVectors(Ti,fr));if(l<0)return null;const c=a*this.direction.dot(Da.cross(Ti));if(c<0||l+c>r)return null;const h=-a*Ti.dot(Ia);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Te{constructor(t,e,n,i,o,r,a,l,c,h,u,d,f,p,v,g){Te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,u,d,f,p,v,g)}set(t,e,n,i,o,r,a,l,c,h,u,d,f,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/As.setFromMatrixColumn(t,0).length(),o=1/As.setFromMatrixColumn(t,1).length(),r=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,f=r*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d+v*a,e[4]=p*a-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=f*a-p,e[6]=v+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,v=c*u;e[0]=d-v*a,e[4]=-r*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*h,e[9]=v-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,f=r*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,n){const i=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ei.crossVectors(n,_n),Ei.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ei.crossVectors(n,_n)),Ei.normalize(),pr.crossVectors(_n,Ei),i[0]=Ei.x,i[4]=pr.x,i[8]=_n.x,i[1]=Ei.y,i[5]=pr.y,i[9]=_n.y,i[2]=Ei.z,i[6]=pr.z,i[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],M=n[3],x=n[7],y=n[11],_=n[15],T=i[0],E=i[4],A=i[8],b=i[12],S=i[1],D=i[5],F=i[9],k=i[13],G=i[2],Y=i[6],j=i[10],ot=i[14],Q=i[3],yt=i[7],_t=i[11],Mt=i[15];return o[0]=r*T+a*S+l*G+c*Q,o[4]=r*E+a*D+l*Y+c*yt,o[8]=r*A+a*F+l*j+c*_t,o[12]=r*b+a*k+l*ot+c*Mt,o[1]=h*T+u*S+d*G+f*Q,o[5]=h*E+u*D+d*Y+f*yt,o[9]=h*A+u*F+d*j+f*_t,o[13]=h*b+u*k+d*ot+f*Mt,o[2]=p*T+v*S+g*G+m*Q,o[6]=p*E+v*D+g*Y+m*yt,o[10]=p*A+v*F+g*j+m*_t,o[14]=p*b+v*k+g*ot+m*Mt,o[3]=M*T+x*S+y*G+_*Q,o[7]=M*E+x*D+y*Y+_*yt,o[11]=M*A+x*F+y*j+_*_t,o[15]=M*b+x*k+y*ot+_*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15];return p*(+o*l*u-i*c*u-o*a*d+n*c*d+i*a*f-n*l*f)+v*(+e*l*f-e*c*d+o*r*d-i*r*f+i*c*h-o*l*h)+g*(+e*c*u-e*a*f-o*r*u+n*r*f+o*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],M=u*g*c-v*d*c+v*l*f-a*g*f-u*l*m+a*d*m,x=p*d*c-h*g*c-p*l*f+r*g*f+h*l*m-r*d*m,y=h*v*c-p*u*c+p*a*f-r*v*f-h*a*m+r*u*m,_=p*u*l-h*v*l-p*a*d+r*v*d+h*a*g-r*u*g,T=e*M+n*x+i*y+o*_;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/T;return t[0]=M*E,t[1]=(v*d*o-u*g*o-v*i*f+n*g*f+u*i*m-n*d*m)*E,t[2]=(a*g*o-v*l*o+v*i*c-n*g*c-a*i*m+n*l*m)*E,t[3]=(u*l*o-a*d*o-u*i*c+n*d*c+a*i*f-n*l*f)*E,t[4]=x*E,t[5]=(h*g*o-p*d*o+p*i*f-e*g*f-h*i*m+e*d*m)*E,t[6]=(p*l*o-r*g*o-p*i*c+e*g*c+r*i*m-e*l*m)*E,t[7]=(r*d*o-h*l*o+h*i*c-e*d*c-r*i*f+e*l*f)*E,t[8]=y*E,t[9]=(p*u*o-h*v*o-p*n*f+e*v*f+h*n*m-e*u*m)*E,t[10]=(r*v*o-p*a*o+p*n*c-e*v*c-r*n*m+e*a*m)*E,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*f-e*a*f)*E,t[12]=_*E,t[13]=(h*v*i-p*u*i+p*n*d-e*v*d-h*n*g+e*u*g)*E,t[14]=(p*a*i-r*v*i-p*n*l+e*v*l+r*n*g-e*a*g)*E,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,d=o*c,f=o*h,p=o*u,v=r*h,g=r*u,m=a*u,M=l*c,x=l*h,y=l*u,_=n.x,T=n.y,E=n.z;return i[0]=(1-(v+m))*_,i[1]=(f+y)*_,i[2]=(p-x)*_,i[3]=0,i[4]=(f-y)*T,i[5]=(1-(d+m))*T,i[6]=(g+M)*T,i[7]=0,i[8]=(p+x)*E,i[9]=(g-M)*E,i[10]=(1-(d+v))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=As.set(i[0],i[1],i[2]).length();const r=As.set(i[4],i[5],i[6]).length(),a=As.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],Nn.copy(this);const c=1/o,h=1/r,u=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,e.setFromRotationMatrix(Nn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=vi){const l=this.elements,c=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,p;if(a===vi)f=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===sa)f=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=vi){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(r-o),d=(e+t)*c,f=(n+i)*h;let p,v;if(a===vi)p=(r+o)*u,v=-2*u;else if(a===sa)p=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const As=new P,Nn=new Te,pp=new P(0,0,0),mp=new P(1,1,1),Ei=new P,pr=new P,_n=new P,nh=new Te,ih=new ti;class bn{constructor(t=0,e=0,n=0,i=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Dc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gp=0;const sh=new P,Cs=new ti,ai=new Te,mr=new P,Mo=new P,vp=new P,yp=new ti,oh=new P(1,0,0),rh=new P(0,1,0),ah=new P(0,0,1),lh={type:"added"},xp={type:"removed"},Ps={type:"childadded",child:null},ka={type:"childremoved",child:null};class Oe extends uo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new P,e=new bn,n=new ti,i=new P(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new he}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(rh,t)}rotateZ(t){return this.rotateOnAxis(ah,t)}translateOnAxis(t,e){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(rh,t)}translateZ(t){return this.translateOnAxis(ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mr.copy(t):mr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Mo,mr,this.up):ai.lookAt(mr,Mo,this.up),this.quaternion.setFromRotationMatrix(ai),i&&(ai.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(ai),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Oe.DEFAULT_UP=new P(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new P,li=new P,Ba=new P,ci=new P,Rs=new P,Ls=new P,ch=new P,Fa=new P,za=new P,Ua=new P,Na=new Pe,Oa=new Pe,Ga=new Pe;class Ln{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),On.subVectors(t,e),i.cross(On);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){On.subVectors(i,e),li.subVectors(n,e),Ba.subVectors(t,e);const r=On.dot(On),a=On.dot(li),l=On.dot(Ba),c=li.dot(li),h=li.dot(Ba),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(r*h-a*l)*d;return o.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ci.x),l.addScaledVector(r,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return Na.setScalar(0),Oa.setScalar(0),Ga.setScalar(0),Na.fromBufferAttribute(t,e),Oa.fromBufferAttribute(t,n),Ga.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Na,o.x),r.addScaledVector(Oa,o.y),r.addScaledVector(Ga,o.z),r}static isFrontFacing(t,e,n,i){return On.subVectors(n,e),li.subVectors(t,e),On.cross(li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),li.subVectors(this.a,this.b),On.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Rs.subVectors(i,n),Ls.subVectors(o,n),Fa.subVectors(t,n);const l=Rs.dot(Fa),c=Ls.dot(Fa);if(l<=0&&c<=0)return e.copy(n);za.subVectors(t,i);const h=Rs.dot(za),u=Ls.dot(za);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Rs,r);Ua.subVectors(t,o);const f=Rs.dot(Ua),p=Ls.dot(Ua);if(p>=0&&f<=p)return e.copy(o);const v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ls,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return ch.subVectors(o,i),a=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(ch,a);const m=1/(g+v+d);return r=v*m,a=d*m,e.copy(n).addScaledVector(Rs,r).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Va(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=we.workingColorSpace){if(t=Lc(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Va(r,o,t+1/3),this.g=Va(r,o,t),this.b=Va(r,o,t-1/3)}return we.toWorkingColorSpace(this,i),this}setStyle(t,e=ue){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){const n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return we.fromWorkingColorSpace(rn.copy(this),t),Math.round(pe(rn.r*255,0,255))*65536+Math.round(pe(rn.g*255,0,255))*256+Math.round(pe(rn.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(rn.copy(this),e);const n=rn.r,i=rn.g,o=rn.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=ue){we.fromWorkingColorSpace(rn.copy(this),t);const e=rn.r,n=rn.g,i=rn.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(gr);const n=Bo(Ai.h,gr.h,e),i=Bo(Ai.s,gr.s,e),o=Bo(Ai.l,gr.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Ft;Ft.NAMES=pd;let Mp=0;class qi extends uo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Jn(),this.name="",this.type="Material",this.blending=ds,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=Tl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sl&&(n.blendSrc=this.blendSrc),this.blendDst!==Tl&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ke extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xe=new P,vr=new ut;class Se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),o=Ae(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lc&&(t.usage=this.usage),t}}class md extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class gd extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bp=0;const Cn=new Te,Ha=new Oe,Ds=new P,Sn=new gs,bo=new gs,en=new P;class ve extends uo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ud(t)?gd:md)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new he().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ge(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];Sn.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Sn.min,bo.min),Sn.expandByPoint(en),en.addVectors(Sn.max,bo.max),Sn.expandByPoint(en)):(Sn.expandByPoint(bo.min),Sn.expandByPoint(bo.max))}Sn.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)en.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(en));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),en.add(Ds)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new P,l[A]=new P;const c=new P,h=new P,u=new P,d=new ut,f=new ut,p=new ut,v=new P,g=new P;function m(A,b,S){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),d.fromBufferAttribute(o,A),f.fromBufferAttribute(o,b),p.fromBufferAttribute(o,S),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const D=1/(f.x*p.y-p.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(D),a[A].add(v),a[b].add(v),a[S].add(v),l[A].add(g),l[b].add(g),l[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,b=M.length;A<b;++A){const S=M[A],D=S.start,F=S.count;for(let k=D,G=D+F;k<G;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new P,y=new P,_=new P,T=new P;function E(A){_.fromBufferAttribute(i,A),T.copy(_);const b=a[A];x.copy(b),x.sub(_.multiplyScalar(_.dot(b))).normalize(),y.crossVectors(T,b);const D=y.dot(l[A])<0?-1:1;r.setXYZW(A,x.x,x.y,x.z,D)}for(let A=0,b=M.length;A<b;++A){const S=M[A],D=S.start,F=S.count;for(let k=D,G=D+F;k<G;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,o=new P,r=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,p),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hh=new Te,Qi=new ga,yr=new vs,uh=new P,xr=new P,Mr=new P,br=new P,Wa=new P,wr=new P,dh=new P,_r=new P;class N extends Oe{constructor(t=new ve,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){wr.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(Wa.fromBufferAttribute(u,t),r?wr.addScaledVector(Wa,h):wr.addScaledVector(Wa.sub(e),h))}e.add(wr)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(o),Qi.copy(t.ray).recast(t.near),!(yr.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(yr,uh)===null||Qi.origin.distanceToSquared(uh)>(t.far-t.near)**2))&&(hh.copy(o).invert(),Qi.copy(t.ray).applyMatrix4(hh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=r[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,_=x;y<_;y+=3){const T=a.getX(y),E=a.getX(y+1),A=a.getX(y+2);i=Sr(this,m,t,n,c,h,u,T,E,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const M=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);i=Sr(this,r,t,n,c,h,u,M,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=r[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,_=x;y<_;y+=3){const T=y,E=y+1,A=y+2;i=Sr(this,m,t,n,c,h,u,T,E,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const M=g,x=g+1,y=g+2;i=Sr(this,r,t,n,c,h,u,M,x,y),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function wp(s,t,e,n,i,o,r,a){let l;if(t.side===$e?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===Kn,a),l===null)return null;_r.copy(a),_r.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:s}}function Sr(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,xr),s.getVertexPosition(l,Mr),s.getVertexPosition(c,br);const h=wp(s,t,e,n,xr,Mr,br,dh);if(h){const u=new P;Ln.getBarycoord(dh,xr,Mr,br,u),i&&(h.uv=Ln.getInterpolatedAttribute(i,a,l,c,u,new ut)),o&&(h.uv1=Ln.getInterpolatedAttribute(o,a,l,c,u,new ut)),r&&(h.normal=Ln.getInterpolatedAttribute(r,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new P,materialIndex:0};Ln.getNormal(xr,Mr,br,d.normal),h.face=d,h.barycoord=u}return h}class be extends ve{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,r,o,0),p("z","y","x",1,-1,n,e,-t,r,o,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,o,4),p("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function p(v,g,m,M,x,y,_,T,E,A,b){const S=y/E,D=_/A,F=y/2,k=_/2,G=T/2,Y=E+1,j=A+1;let ot=0,Q=0;const yt=new P;for(let _t=0;_t<j;_t++){const Mt=_t*D-k;for(let Rt=0;Rt<Y;Rt++){const Wt=Rt*S-F;yt[v]=Wt*M,yt[g]=Mt*x,yt[m]=G,c.push(yt.x,yt.y,yt.z),yt[v]=0,yt[g]=0,yt[m]=T>0?1:-1,h.push(yt.x,yt.y,yt.z),u.push(Rt/E),u.push(1-_t/A),ot+=1}}for(let _t=0;_t<A;_t++)for(let Mt=0;Mt<E;Mt++){const Rt=d+Mt+Y*_t,Wt=d+Mt+Y*(_t+1),K=d+(Mt+1)+Y*(_t+1),dt=d+(Mt+1)+Y*_t;l.push(Rt,Wt,dt),l.push(Wt,K,dt),Q+=6}a.addGroup(f,Q,b),f+=Q,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function lo(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function pn(s){const t={};for(let e=0;e<s.length;e++){const n=lo(s[e]);for(const i in n)t[i]=n[i]}return t}function _p(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const yd={clone:lo,merge:pn};var Sp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lo(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xd extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new P,fh=new ut,ph=new ut;class Je extends xd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,fh,ph),e.subVectors(ph,fh)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ko*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Is=-90,ks=1;class Ep extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Je(Is,ks,t,e);i.layers=this.layers,this.add(i);const o=new Je(Is,ks,t,e);o.layers=this.layers,this.add(o);const r=new Je(Is,ks,t,e);r.layers=this.layers,this.add(r);const a=new Je(Is,ks,t,e);a.layers=this.layers,this.add(a);const l=new Je(Is,ks,t,e);l.layers=this.layers,this.add(l);const c=new Je(Is,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Md extends cn{constructor(t,e,n,i,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:no,super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ap extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Md(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new be(5,5,5),o=new Ke({name:"CubemapFromEquirect",uniforms:lo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Fi});o.uniforms.tEquirect.value=e;const r=new N(i,o),a=e.minFilter;return e.minFilter===cs&&(e.minFilter=Dn),new Ep(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class ys{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new ys(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $i extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lc,this.updateRanges=[],this.version=0,this.uuid=Jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const dn=new P;class ra{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),i=Ae(i,this.array),o=Ae(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ra(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class bd extends qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bs;const wo=new P,Fs=new P,zs=new P,Us=new ut,_o=new ut,wd=new Te,Tr=new P,So=new P,Er=new P,mh=new ut,Xa=new ut,gh=new ut;class Pp extends Oe{constructor(t=new bd){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cp(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new ra(n,3,0,!1)),Bs.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-zs.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;Ar(Tr.set(-.5,-.5,0),zs,r,Fs,i,o),Ar(So.set(.5,-.5,0),zs,r,Fs,i,o),Ar(Er.set(.5,.5,0),zs,r,Fs,i,o),mh.set(0,0),Xa.set(1,0),gh.set(1,1);let a=t.ray.intersectTriangle(Tr,So,Er,!1,wo);if(a===null&&(Ar(So.set(-.5,.5,0),zs,r,Fs,i,o),Xa.set(0,1),a=t.ray.intersectTriangle(Tr,Er,So,!1,wo),a===null))return;const l=t.ray.origin.distanceTo(wo);l<t.near||l>t.far||e.push({distance:l,point:wo.clone(),uv:Ln.getInterpolation(wo,Tr,So,Er,mh,Xa,gh,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ar(s,t,e,n,i,o){Us.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(_o.x=o*Us.x-i*Us.y,_o.y=i*Us.x+o*Us.y):_o.copy(Us),s.copy(t),s.x+=_o.x,s.y+=_o.y,s.applyMatrix4(wd)}class Rp extends cn{constructor(t=null,e=1,n=1,i,o,r,a,l,c=En,h=En,u,d){super(null,r,a,l,c,h,i,o,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vh extends Se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ns=new Te,yh=new Te,Cr=[],xh=new gs,Lp=new Te,To=new N,Eo=new vs;class Ya extends N{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Lp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),xh.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(xh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Eo.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Ns),yh.multiplyMatrices(n,Ns),To.matrixWorld=yh,To.raycast(t,Cr);for(let r=0,a=Cr.length;r<a;r++){const l=Cr[r];l.instanceId=o,l.object=this,e.push(l)}Cr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rp(new Float32Array(i*this.count),i,this.count,Ac,jn));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const qa=new P,Dp=new P,Ip=new he;class fi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=qa.subVectors(n,e).cross(Dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(qa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ip.getNormalMatrix(t),i=this.coplanarPoint(qa).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new vs,Pr=new P;class Ic{constructor(t=new fi,e=new fi,n=new fi,i=new fi,o=new fi,r=new fi){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],v=i[10],g=i[11],m=i[12],M=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-o,d-c,g-f,y-m).normalize(),n[1].setComponents(l+o,d+c,g+f,y+m).normalize(),n[2].setComponents(l+r,d+h,g+p,y+M).normalize(),n[3].setComponents(l-r,d-h,g-p,y-M).normalize(),n[4].setComponents(l-a,d-u,g-v,y-x).normalize(),e===vi)n[5].setComponents(l+a,d+u,g+v,y+x).normalize();else if(e===sa)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Pr.x=i.normal.x>0?t.max.x:t.min.x,Pr.y=i.normal.y>0?t.max.y:t.min.y,Pr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ho extends qi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const aa=new P,la=new P,Mh=new Te,Ao=new ga,Rr=new vs,$a=new P,bh=new P;class _d extends Oe{constructor(t=new ve,e=new Ho){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)aa.fromBufferAttribute(e,i-1),la.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=aa.distanceTo(la);t.setAttribute("lineDistance",new ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(i),Rr.radius+=o,t.ray.intersectsSphere(Rr)===!1)return;Mh.copy(i).invert(),Ao.copy(t.ray).applyMatrix4(Mh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=c){const m=h.getX(v),M=h.getX(v+1),x=Lr(this,t,Ao,l,m,M);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(p-1),g=h.getX(f),m=Lr(this,t,Ao,l,v,g);m&&e.push(m)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let v=f,g=p-1;v<g;v+=c){const m=Lr(this,t,Ao,l,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=Lr(this,t,Ao,l,p-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Lr(s,t,e,n,i,o){const r=s.geometry.attributes.position;if(aa.fromBufferAttribute(r,i),la.fromBufferAttribute(r,o),e.distanceSqToSegment(aa,la,$a,bh)>n)return;$a.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo($a);if(!(l<t.near||l>t.far))return{distance:l,point:bh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}class cc extends _d{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Mi extends qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const wh=new Te,hc=new ga,Dr=new vs,Ir=new P;class Hi extends Oe{constructor(t=new ve,e=new Mi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(i),Dr.radius+=o,t.ray.intersectsSphere(Dr)===!1)return;wh.copy(i).invert(),hc.copy(t.ray).applyMatrix4(wh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,v=f;p<v;p++){const g=c.getX(p);Ir.fromBufferAttribute(u,g),_h(Ir,g,l,i,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,v=f;p<v;p++)Ir.fromBufferAttribute(u,p),_h(Ir,p,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function _h(s,t,e,n,i,o,r){const a=hc.distanceSqToPoint(s);if(a<e){const l=new P;hc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ee extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class me extends cn{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sd extends cn{constructor(t,e,n,i,o,r,a,l,c,h=Zs){if(h!==Zs&&h!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zs&&(n=fs),n===void 0&&h===oo&&(n=so),super(null,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:En,this.minFilter=l!==void 0?l:En,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new ut:new P);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],o=[],r=[],a=new P,l=new Te;for(let f=0;f<=t;f++){const p=f/t;i[f]=this.getTangentAt(p,new P)}o[0]=new P,r[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(pe(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,p))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(pe(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let p=1;p<=t;p++)o[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],o[p])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class kc extends ei{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class kp extends kc{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Bc(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,f*=h,i(r,a,d,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const kr=new P,Za=new Bc,ja=new Bc,Ja=new Bc;class bi extends ei{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(kr.subVectors(i[0],i[1]).add(i[0]),c=kr);const u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(kr.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=kr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Za.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,v,g),ja.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,v,g),Ja.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(Za.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ja.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ja.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Za.calc(l),ja.calc(l),Ja.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Sh(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function Bp(s,t){const e=1-s;return e*e*t}function Fp(s,t){return 2*(1-s)*s*t}function zp(s,t){return s*s*t}function Fo(s,t,e,n){return Bp(s,t)+Fp(s,e)+zp(s,n)}function Up(s,t){const e=1-s;return e*e*e*t}function Np(s,t){const e=1-s;return 3*e*e*s*t}function Op(s,t){return 3*(1-s)*s*s*t}function Gp(s,t){return s*s*s*t}function zo(s,t,e,n,i){return Up(s,t)+Np(s,e)+Op(s,n)+Gp(s,i)}class Td extends ei{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(zo(t,i.x,o.x,r.x,a.x),zo(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vp extends ei{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(zo(t,i.x,o.x,r.x,a.x),zo(t,i.y,o.y,r.y,a.y),zo(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ed extends ei{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hp extends ei{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ad extends ei{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Fo(t,i.x,o.x,r.x),Fo(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cd extends ei{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Fo(t,i.x,o.x,r.x),Fo(t,i.y,o.y,r.y),Fo(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pd extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(Sh(a,l.x,c.x,h.x,u.x),Sh(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var ca=Object.freeze({__proto__:null,ArcCurve:kp,CatmullRomCurve3:bi,CubicBezierCurve:Td,CubicBezierCurve3:Vp,EllipseCurve:kc,LineCurve:Ed,LineCurve3:Hp,QuadraticBezierCurve:Ad,QuadraticBezierCurve3:Cd,SplineCurve:Pd});class Wp extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ca[i.type]().fromJSON(i))}return this}}class Wo extends Wp{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ed(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new Ad(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new Td(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Pd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,o,r,a,l),this}absellipse(t,e,n,i,o,r,a,l){const c=new kc(t,e,n,i,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xs extends ve{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=pe(i,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new P,d=new ut,f=new P,p=new P,v=new P;let g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let M=0;M<=e;M++){const x=n+M*h*i,y=Math.sin(x),_=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*_,r.push(u.x,u.y,u.z),d.x=M/e,d.y=T/(t.length-1),a.push(d.x,d.y);const E=l[3*T+0]*y,A=l[3*T+1],b=l[3*T+0]*_;c.push(E,A,b)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const y=x+M*t.length,_=y,T=y+t.length,E=y+t.length+1,A=y+1;o.push(_,T,A),o.push(E,A,T)}this.setIndex(o),this.setAttribute("position",new ge(r,3)),this.setAttribute("uv",new ge(a,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xs(t.points,t.segments,t.phiStart,t.phiLength)}}class Wi extends xs{constructor(t=1,e=1,n=4,i=8){const o=new Wo;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Wi(t.radius,t.length,t.capSegments,t.radialSegments)}}class Fc extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new P,h=new ut;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ie extends ve{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],f=[];let p=0;const v=[],g=n/2;let m=0;M(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function M(){const y=new P,_=new P;let T=0;const E=(e-t)/n;for(let A=0;A<=o;A++){const b=[],S=A/o,D=S*(e-t)+t;for(let F=0;F<=i;F++){const k=F/i,G=k*l+a,Y=Math.sin(G),j=Math.cos(G);_.x=D*Y,_.y=-S*n+g,_.z=D*j,u.push(_.x,_.y,_.z),y.set(Y,E,j).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-S),b.push(p++)}v.push(b)}for(let A=0;A<i;A++)for(let b=0;b<o;b++){const S=v[b][A],D=v[b+1][A],F=v[b+1][A+1],k=v[b][A+1];(t>0||b!==0)&&(h.push(S,D,k),T+=3),(e>0||b!==o-1)&&(h.push(D,F,k),T+=3)}c.addGroup(m,T,0),m+=T}function x(y){const _=p,T=new ut,E=new P;let A=0;const b=y===!0?t:e,S=y===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),p++;const D=p;for(let F=0;F<=i;F++){const G=F/i*l+a,Y=Math.cos(G),j=Math.sin(G);E.x=b*j,E.y=g*S,E.z=b*Y,u.push(E.x,E.y,E.z),d.push(0,S,0),T.x=Y*.5+.5,T.y=j*.5*S+.5,f.push(T.x,T.y),p++}for(let F=0;F<i;F++){const k=_+F,G=D+F;y===!0?h.push(G,G+1,k):h.push(G+1,G,k),A+=3}c.addGroup(m,A,y===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ui extends Ie{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ui(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zc extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(o.slice(),3)),this.setAttribute("uv",new ge(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new P,y=new P,_=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],y),f(e[T+2],_),l(x,y,_,M)}function l(M,x,y,_){const T=_+1,E=[];for(let A=0;A<=T;A++){E[A]=[];const b=M.clone().lerp(y,A/T),S=x.clone().lerp(y,A/T),D=T-A;for(let F=0;F<=D;F++)F===0&&A===T?E[A][F]=b:E[A][F]=b.clone().lerp(S,F/D)}for(let A=0;A<T;A++)for(let b=0;b<2*(T-A)-1;b++){const S=Math.floor(b/2);b%2===0?(d(E[A][S+1]),d(E[A+1][S]),d(E[A][S])):(d(E[A][S+1]),d(E[A+1][S+1]),d(E[A+1][S]))}}function c(M){const x=new P;for(let y=0;y<o.length;y+=3)x.x=o[y+0],x.y=o[y+1],x.z=o[y+2],x.normalize().multiplyScalar(M),o[y+0]=x.x,o[y+1]=x.y,o[y+2]=x.z}function h(){const M=new P;for(let x=0;x<o.length;x+=3){M.x=o[x+0],M.y=o[x+1],M.z=o[x+2];const y=g(M)/2/Math.PI+.5,_=m(M)/Math.PI+.5;r.push(y,1-_)}p(),u()}function u(){for(let M=0;M<r.length;M+=6){const x=r[M+0],y=r[M+2],_=r[M+4],T=Math.max(x,y,_),E=Math.min(x,y,_);T>.9&&E<.1&&(x<.2&&(r[M+0]+=1),y<.2&&(r[M+2]+=1),_<.2&&(r[M+4]+=1))}}function d(M){o.push(M.x,M.y,M.z)}function f(M,x){const y=M*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function p(){const M=new P,x=new P,y=new P,_=new P,T=new ut,E=new ut,A=new ut;for(let b=0,S=0;b<o.length;b+=9,S+=6){M.set(o[b+0],o[b+1],o[b+2]),x.set(o[b+3],o[b+4],o[b+5]),y.set(o[b+6],o[b+7],o[b+8]),T.set(r[S+0],r[S+1]),E.set(r[S+2],r[S+3]),A.set(r[S+4],r[S+5]),_.copy(M).add(x).add(y).divideScalar(3);const D=g(_);v(T,S+0,M,D),v(E,S+2,x,D),v(A,S+4,y,D)}}function v(M,x,y,_){_<0&&M.x===1&&(r[x]=M.x-1),y.x===0&&y.z===0&&(r[x]=_/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zc(t.vertices,t.indices,t.radius,t.details)}}class Bn extends Wo{constructor(t){super(t),this.uuid=Jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Wo().fromJSON(i))}return this}}const Xp={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=Rd(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,d,f;if(n&&(o=jp(s,t,o,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let p=e;p<i;p+=e)u=s[p],d=s[p+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Xo(o,r,e,a,l,f,0),r}};function Rd(s,t,e,n,i){let o,r;if(i===a0(s,t,e,n)>0)for(o=t;o<e;o+=n)r=Th(o,s[o],s[o+1],r);else for(o=e-n;o>=t;o-=n)r=Th(o,s[o],s[o+1],r);return r&&va(r,r.next)&&(qo(r),r=r.next),r}function ps(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(va(e,e.next)||Ne(e.prev,e,e.next)===0)){if(qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xo(s,t,e,n,i,o,r){if(!s)return;!r&&o&&e0(s,n,i,o);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?qp(s,n,i,o):Yp(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),qo(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=$p(ps(s),t,e),Xo(s,t,e,n,i,o,2)):r===2&&Zp(s,t,e,n,i,o):Xo(ps(s),t,e,n,i,o,1);break}}}function Yp(s){const t=s.prev,e=s,n=s.next;if(Ne(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=i<o?i<r?i:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,d=i>o?i>r?i:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Xs(i,a,o,l,r,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function qp(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Ne(i,o,r)>=0)return!1;const a=i.x,l=o.x,c=r.x,h=i.y,u=o.y,d=r.y,f=a<l?a<c?a:c:l<c?l:c,p=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,m=uc(f,p,t,e,n),M=uc(v,g,t,e,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=m&&y&&y.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&Xs(a,h,l,u,c,d,x.x,x.y)&&Ne(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==r&&Xs(a,h,l,u,c,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==r&&Xs(a,h,l,u,c,d,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=g&&y!==i&&y!==r&&Xs(a,h,l,u,c,d,y.x,y.y)&&Ne(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function $p(s,t,e){let n=s;do{const i=n.prev,o=n.next.next;!va(i,o)&&Ld(i,n,n.next,o)&&Yo(i,o)&&Yo(o,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),qo(n),qo(n.next),n=s=o),n=n.next}while(n!==s);return ps(n)}function Zp(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&s0(r,a)){let l=Dd(r,a);r=ps(r,r.next),l=ps(l,l.next),Xo(r,t,e,n,i,o,0),Xo(l,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function jp(s,t,e,n){const i=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:s.length,c=Rd(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(i0(c));for(i.sort(Jp),o=0;o<i.length;o++)e=Kp(i[o],e);return e}function Jp(s,t){return s.x-t.x}function Kp(s,t){const e=Qp(s,t);if(!e)return t;const n=Dd(e,s);return ps(n,n.next),ps(e,e.next)}function Qp(s,t){let e=t,n=-1/0,i;const o=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===o))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do o>=e.x&&e.x>=l&&o!==e.x&&Xs(r<c?o:n,r,l,c,r<c?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Yo(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&t0(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function t0(s,t){return Ne(s.prev,s,t.prev)<0&&Ne(t.next,s,s.next)<0}function e0(s,t,e,n){let i=s;do i.z===0&&(i.z=uc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,n0(i)}function n0(s){let t,e,n,i,o,r,a,l,c=1;do{for(e=s,s=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;e=n}o.nextZ=null,c*=2}while(r>1);return s}function uc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function i0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Xs(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function s0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!o0(s,t)&&(Yo(s,t)&&Yo(t,s)&&r0(s,t)&&(Ne(s.prev,s,t.prev)||Ne(s,t.prev,t))||va(s,t)&&Ne(s.prev,s,s.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function va(s,t){return s.x===t.x&&s.y===t.y}function Ld(s,t,e,n){const i=Fr(Ne(s,t,e)),o=Fr(Ne(s,t,n)),r=Fr(Ne(e,n,s)),a=Fr(Ne(e,n,t));return!!(i!==o&&r!==a||i===0&&Br(s,e,t)||o===0&&Br(s,n,t)||r===0&&Br(e,s,n)||a===0&&Br(e,t,n))}function Br(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Fr(s){return s>0?1:s<0?-1:0}function o0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ld(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Yo(s,t){return Ne(s.prev,s,s.next)<0?Ne(s,t,s.next)>=0&&Ne(s,s.prev,t)>=0:Ne(s,t,s.prev)<0||Ne(s,s.next,t)<0}function r0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Dd(s,t){const e=new dc(s.i,s.x,s.y),n=new dc(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Th(s,t,e,n){const i=new dc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function qo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function dc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function a0(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class Ni{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Ni.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];Eh(t),Ah(n,t);let r=t.length;e.forEach(Eh);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,Ah(n,e[l]);const a=Xp.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function Eh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Ah(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class wi extends ve{constructor(t=new Bn([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new ge(i,3)),this.setAttribute("uv",new ge(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:l0;let x,y=!1,_,T,E,A;m&&(x=m.getSpacedPoints(h),y=!0,d=!1,_=m.computeFrenetFrames(h,!1),T=new P,E=new P,A=new P),d||(g=0,f=0,p=0,v=0);const b=a.extractPoints(c);let S=b.shape;const D=b.holes;if(!Ni.isClockWise(S)){S=S.reverse();for(let it=0,q=D.length;it<q;it++){const R=D[it];Ni.isClockWise(R)&&(D[it]=R.reverse())}}const k=Ni.triangulateShape(S,D),G=S;for(let it=0,q=D.length;it<q;it++){const R=D[it];S=S.concat(R)}function Y(it,q,R){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(q,R)}const j=S.length,ot=k.length;function Q(it,q,R){let ct,$,nt;const pt=it.x-q.x,Dt=it.y-q.y,mt=R.x-it.x,L=R.y-it.y,C=pt*pt+Dt*Dt,H=pt*L-Dt*mt;if(Math.abs(H)>Number.EPSILON){const et=Math.sqrt(C),ft=Math.sqrt(mt*mt+L*L),ht=q.x-Dt/et,Zt=q.y+pt/et,It=R.x-L/ft,Yt=R.y+mt/ft,Xt=((It-ht)*L-(Yt-Zt)*mt)/(pt*L-Dt*mt);ct=ht+pt*Xt-it.x,$=Zt+Dt*Xt-it.y;const St=ct*ct+$*$;if(St<=2)return new ut(ct,$);nt=Math.sqrt(St/2)}else{let et=!1;pt>Number.EPSILON?mt>Number.EPSILON&&(et=!0):pt<-Number.EPSILON?mt<-Number.EPSILON&&(et=!0):Math.sign(Dt)===Math.sign(L)&&(et=!0),et?(ct=-Dt,$=pt,nt=Math.sqrt(C)):(ct=pt,$=Dt,nt=Math.sqrt(C/2))}return new ut(ct/nt,$/nt)}const yt=[];for(let it=0,q=G.length,R=q-1,ct=it+1;it<q;it++,R++,ct++)R===q&&(R=0),ct===q&&(ct=0),yt[it]=Q(G[it],G[R],G[ct]);const _t=[];let Mt,Rt=yt.concat();for(let it=0,q=D.length;it<q;it++){const R=D[it];Mt=[];for(let ct=0,$=R.length,nt=$-1,pt=ct+1;ct<$;ct++,nt++,pt++)nt===$&&(nt=0),pt===$&&(pt=0),Mt[ct]=Q(R[ct],R[nt],R[pt]);_t.push(Mt),Rt=Rt.concat(Mt)}for(let it=0;it<g;it++){const q=it/g,R=f*Math.cos(q*Math.PI/2),ct=p*Math.sin(q*Math.PI/2)+v;for(let $=0,nt=G.length;$<nt;$++){const pt=Y(G[$],yt[$],ct);J(pt.x,pt.y,-R)}for(let $=0,nt=D.length;$<nt;$++){const pt=D[$];Mt=_t[$];for(let Dt=0,mt=pt.length;Dt<mt;Dt++){const L=Y(pt[Dt],Mt[Dt],ct);J(L.x,L.y,-R)}}}const Wt=p+v;for(let it=0;it<j;it++){const q=d?Y(S[it],Rt[it],Wt):S[it];y?(E.copy(_.normals[0]).multiplyScalar(q.x),T.copy(_.binormals[0]).multiplyScalar(q.y),A.copy(x[0]).add(E).add(T),J(A.x,A.y,A.z)):J(q.x,q.y,0)}for(let it=1;it<=h;it++)for(let q=0;q<j;q++){const R=d?Y(S[q],Rt[q],Wt):S[q];y?(E.copy(_.normals[it]).multiplyScalar(R.x),T.copy(_.binormals[it]).multiplyScalar(R.y),A.copy(x[it]).add(E).add(T),J(A.x,A.y,A.z)):J(R.x,R.y,u/h*it)}for(let it=g-1;it>=0;it--){const q=it/g,R=f*Math.cos(q*Math.PI/2),ct=p*Math.sin(q*Math.PI/2)+v;for(let $=0,nt=G.length;$<nt;$++){const pt=Y(G[$],yt[$],ct);J(pt.x,pt.y,u+R)}for(let $=0,nt=D.length;$<nt;$++){const pt=D[$];Mt=_t[$];for(let Dt=0,mt=pt.length;Dt<mt;Dt++){const L=Y(pt[Dt],Mt[Dt],ct);y?J(L.x,L.y+x[h-1].y,x[h-1].x+R):J(L.x,L.y,u+R)}}}K(),dt();function K(){const it=i.length/3;if(d){let q=0,R=j*q;for(let ct=0;ct<ot;ct++){const $=k[ct];at($[2]+R,$[1]+R,$[0]+R)}q=h+g*2,R=j*q;for(let ct=0;ct<ot;ct++){const $=k[ct];at($[0]+R,$[1]+R,$[2]+R)}}else{for(let q=0;q<ot;q++){const R=k[q];at(R[2],R[1],R[0])}for(let q=0;q<ot;q++){const R=k[q];at(R[0]+j*h,R[1]+j*h,R[2]+j*h)}}n.addGroup(it,i.length/3-it,0)}function dt(){const it=i.length/3;let q=0;V(G,q),q+=G.length;for(let R=0,ct=D.length;R<ct;R++){const $=D[R];V($,q),q+=$.length}n.addGroup(it,i.length/3-it,1)}function V(it,q){let R=it.length;for(;--R>=0;){const ct=R;let $=R-1;$<0&&($=it.length-1);for(let nt=0,pt=h+g*2;nt<pt;nt++){const Dt=j*nt,mt=j*(nt+1),L=q+ct+Dt,C=q+$+Dt,H=q+$+mt,et=q+ct+mt;xt(L,C,H,et)}}}function J(it,q,R){l.push(it),l.push(q),l.push(R)}function at(it,q,R){Ct(it),Ct(q),Ct(R);const ct=i.length/3,$=M.generateTopUV(n,i,ct-3,ct-2,ct-1);Lt($[0]),Lt($[1]),Lt($[2])}function xt(it,q,R,ct){Ct(it),Ct(q),Ct(ct),Ct(q),Ct(R),Ct(ct);const $=i.length/3,nt=M.generateSideWallUV(n,i,$-6,$-3,$-2,$-1);Lt(nt[0]),Lt(nt[1]),Lt(nt[3]),Lt(nt[1]),Lt(nt[2]),Lt(nt[3])}function Ct(it){i.push(l[it*3+0]),i.push(l[it*3+1]),i.push(l[it*3+2])}function Lt(it){o.push(it.x),o.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return c0(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ca[i.type]().fromJSON(i)),new wi(n,t.options)}}const l0={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ut(o,r),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],v=t[o*3],g=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new ut(r,1-l),new ut(c,1-u),new ut(d,1-p),new ut(v,1-m)]:[new ut(a,1-l),new ut(h,1-u),new ut(f,1-p),new ut(g,1-m)]}};function c0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ya extends zc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ya(t.radius,t.detail)}}class _e extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const M=m*d-r;for(let x=0;x<c;x++){const y=x*u-o;p.push(y,-M,0),v.push(0,0,1),g.push(x/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){const x=M+c*m,y=M+c*(m+1),_=M+1+c*(m+1),T=M+1+c*m;f.push(x,y,T),f.push(y,_,T)}this.setIndex(f),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.width,t.height,t.widthSegments,t.heightSegments)}}class Uc extends ve{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/i,f=new P,p=new ut;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const m=o+g/n*r;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<i;v++){const g=v*(n+1);for(let m=0;m<n;m++){const M=m+g,x=M,y=M+n+1,_=M+n+2,T=M+1;a.push(x,y,T),a.push(y,_,T)}}this.setIndex(a),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qo extends ve{constructor(t=new Bn([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ge(i,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(r,2));function c(h){const u=i.length/3,d=h.extractPoints(e);let f=d.shape;const p=d.holes;Ni.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const M=p[g];Ni.isClockWise(M)===!0&&(p[g]=M.reverse())}const v=Ni.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const M=p[g];f=f.concat(M)}for(let g=0,m=f.length;g<m;g++){const M=f[g];i.push(M.x,M.y,0),o.push(0,0,1),r.push(M.x,M.y)}for(let g=0,m=v.length;g<m;g++){const M=v[g],x=M[0]+u,y=M[1]+u,_=M[2]+u;n.push(x,y,_),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return h0(e,t)}static fromJSON(t,e){const n=[];for(let i=0,o=t.shapes.length;i<o;i++){const r=e[t.shapes[i]];n.push(r)}return new Qo(n,t.curveSegments)}}function h0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class Me extends ve{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const M=[],x=m/n;let y=0;m===0&&r===0?y=.5/e:m===n&&l===Math.PI&&(y=-.5/e);for(let _=0;_<=e;_++){const T=_/e;u.x=-t*Math.cos(i+T*o)*Math.sin(r+x*a),u.y=t*Math.cos(r+x*a),u.z=t*Math.sin(i+T*o)*Math.sin(r+x*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(T+y,1-x),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const x=h[m][M+1],y=h[m][M],_=h[m+1][M],T=h[m+1][M+1];(m!==0||r>0)&&f.push(x,y,T),(m!==n-1||l<Math.PI)&&f.push(y,_,T)}this.setIndex(f),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $o extends ve{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*o,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,M=(i+1)*f+p;r.push(v,g,M),r.push(g,m,M)}this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xi extends ve{constructor(t=new Cd(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new P,l=new P,c=new ut;let h=new P;const u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(f,2));function v(){for(let x=0;x<e;x++)g(x);g(o===!1?e:0),M(),m()}function g(x){h=t.getPointAt(x/e,h);const y=r.normals[x],_=r.binormals[x];for(let T=0;T<=i;T++){const E=T/i*Math.PI*2,A=Math.sin(E),b=-Math.cos(E);l.x=b*y.x+A*_.x,l.y=b*y.y+A*_.y,l.z=b*y.z+A*_.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let y=1;y<=i;y++){const _=(i+1)*(x-1)+(y-1),T=(i+1)*x+(y-1),E=(i+1)*x+y,A=(i+1)*(x-1)+y;p.push(_,T,A),p.push(T,E,A)}}function M(){for(let x=0;x<=e;x++)for(let y=0;y<=i;y++)c.x=x/e,c.y=y/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Xi(new ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Bt extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cd,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tr extends Bt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class u0 extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class d0 extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class er extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nr extends er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ka=new Te,Ch=new P,Ph=new P;class Nc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ch.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ch),Ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ph),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class f0 extends Nc{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ao*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class p0 extends er{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new f0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Rh=new Te,Co=new P,Qa=new P;class m0 extends Nc{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Co.setFromMatrixPosition(t.matrixWorld),n.position.copy(Co),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),i.makeTranslation(-Co.x,-Co.y,-Co.z),Rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh)}}class Js extends er{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new m0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Id extends xd{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class g0 extends Nc{constructor(){super(new Id(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wn extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new g0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class v0 extends er{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class y0 extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}const Lh=new Te;class xa{constructor(t,e,n=0,i=1/0){this.ray=new ga(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Dc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lh),this}intersectObject(t,e=!0,n=[]){return fc(t,this,n,e),n.sort(Dh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,o=t.length;i<o;i++)fc(t[i],this,n,e);return n.sort(Dh),n}}function Dh(s,t){return s.distance-t.distance}function fc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const o=s.children;for(let r=0,a=o.length;r<a;r++)fc(o[r],t,e,!0)}}function Ih(s,t,e,n){const i=x0(n);switch(e){case id:return s*t;case od:return s*t;case rd:return s*t*2;case Ac:return s*t/i.components*i.byteLength;case Cc:return s*t/i.components*i.byteLength;case ad:return s*t*2/i.components*i.byteLength;case Pc:return s*t*2/i.components*i.byteLength;case sd:return s*t*3/i.components*i.byteLength;case In:return s*t*4/i.components*i.byteLength;case Rc:return s*t*4/i.components*i.byteLength;case $r:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jr:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zl:case Nl:return Math.max(s,16)*Math.max(t,8)/4;case Fl:case Ul:return Math.max(s,8)*Math.max(t,8)/2;case Ol:case Gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Kr:case ic:case sc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ld:case oc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case rc:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x0(s){switch(s){case Qn:case td:return{byteLength:1,components:1};case Vo:case ed:case ho:return{byteLength:2,components:1};case Tc:case Ec:return{byteLength:2,components:4};case fs:case Sc:case jn:return{byteLength:4,components:1};case nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kd(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function M0(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,xm=`struct PhysicalMaterial {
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
}`,Mm=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,rg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Cg=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Hg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,qg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:b0,alphahash_pars_fragment:w0,alphamap_fragment:_0,alphamap_pars_fragment:S0,alphatest_fragment:T0,alphatest_pars_fragment:E0,aomap_fragment:A0,aomap_pars_fragment:C0,batching_pars_vertex:P0,batching_vertex:R0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:I0,iridescence_fragment:k0,bumpmap_pars_fragment:B0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:z0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:N0,color_fragment:O0,color_pars_fragment:G0,color_pars_vertex:V0,color_vertex:H0,common:W0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:q0,displacementmap_vertex:$0,emissivemap_fragment:Z0,emissivemap_pars_fragment:j0,colorspace_fragment:J0,colorspace_pars_fragment:K0,envmap_fragment:Q0,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:fm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:om,fog_fragment:rm,fog_pars_fragment:am,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:vm,lights_physical_fragment:ym,lights_physical_pars_fragment:xm,lights_fragment_begin:Mm,lights_fragment_maps:bm,lights_fragment_end:wm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Em,map_fragment:Am,map_pars_fragment:Cm,map_particle_fragment:Pm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Im,morphcolor_vertex:km,morphnormal_vertex:Bm,morphtarget_pars_vertex:Fm,morphtarget_vertex:zm,normal_fragment_begin:Um,normal_fragment_maps:Nm,normal_pars_fragment:Om,normal_pars_vertex:Gm,normal_vertex:Vm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:qm,opaque_fragment:$m,packing:Zm,premultiplied_alpha_fragment:jm,project_vertex:Jm,dithering_fragment:Km,dithering_pars_fragment:Qm,roughnessmap_fragment:tg,roughnessmap_pars_fragment:eg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:og,skinbase_vertex:rg,skinning_pars_vertex:ag,skinning_vertex:lg,skinnormal_vertex:cg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:dg,tonemapping_pars_fragment:fg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:vg,uv_vertex:yg,worldpos_vertex:xg,background_vert:Mg,background_frag:bg,backgroundCube_vert:wg,backgroundCube_frag:_g,cube_vert:Sg,cube_frag:Tg,depth_vert:Eg,depth_frag:Ag,distanceRGBA_vert:Cg,distanceRGBA_frag:Pg,equirect_vert:Rg,equirect_frag:Lg,linedashed_vert:Dg,linedashed_frag:Ig,meshbasic_vert:kg,meshbasic_frag:Bg,meshlambert_vert:Fg,meshlambert_frag:zg,meshmatcap_vert:Ug,meshmatcap_frag:Ng,meshnormal_vert:Og,meshnormal_frag:Gg,meshphong_vert:Vg,meshphong_frag:Hg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:Yg,meshtoon_frag:qg,points_vert:$g,points_frag:Zg,shadow_vert:jg,shadow_frag:Jg,sprite_vert:Kg,sprite_frag:Qg},Ht={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},$n={basic:{uniforms:pn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:pn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ft(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:pn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:pn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:pn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ft(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:pn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:pn([Ht.points,Ht.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:pn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:pn([Ht.common,Ht.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:pn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:pn([Ht.sprite,Ht.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:pn([Ht.common,Ht.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:pn([Ht.lights,Ht.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};$n.physical={uniforms:pn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const zr={r:0,b:0,g:0},es=new bn,t1=new Te;function e1(s,t,e,n,i,o,r){const a=new Ft(0);let l=o===!0?0:1,c,h,u=null,d=0,f=null;function p(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const _=p(x);_===null?m(a,l):_&&_.isColor&&(m(_,1),y=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,y){const _=p(y);_&&(_.isCubeTexture||_.mapping===ma)?(h===void 0&&(h=new N(new be(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:lo($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),es.copy(y.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(es)),h.material.toneMapped=we.getTransfer(_.colorSpace)!==Ce,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new N(new _e(2,2),new Ke({name:"BackgroundMaterial",uniforms:lo($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=we.getTransfer(_.colorSpace)!==Ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,y){x.getRGB(zr,vd(s)),n.buffers.color.setClear(zr.r,zr.g,zr.b,y,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:v,addToRenderList:g,dispose:M}}function n1(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(S,D,F,k,G){let Y=!1;const j=u(k,F,D);o!==j&&(o=j,c(o.object)),Y=f(S,k,F,G),Y&&p(S,k,F,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,y(S,D,F,k),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,D,F){const k=F.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let Y=G[D.id];Y===void 0&&(Y={},G[D.id]=Y);let j=Y[k];return j===void 0&&(j=d(l()),Y[k]=j),j}function d(S){const D=[],F=[],k=[];for(let G=0;G<e;G++)D[G]=0,F[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:k,object:S,attributes:{},index:null}}function f(S,D,F,k){const G=o.attributes,Y=D.attributes;let j=0;const ot=F.getAttributes();for(const Q in ot)if(ot[Q].location>=0){const _t=G[Q];let Mt=Y[Q];if(Mt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor)),_t===void 0||_t.attribute!==Mt||Mt&&_t.data!==Mt.data)return!0;j++}return o.attributesNum!==j||o.index!==k}function p(S,D,F,k){const G={},Y=D.attributes;let j=0;const ot=F.getAttributes();for(const Q in ot)if(ot[Q].location>=0){let _t=Y[Q];_t===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor));const Mt={};Mt.attribute=_t,_t&&_t.data&&(Mt.data=_t.data),G[Q]=Mt,j++}o.attributes=G,o.attributesNum=j,o.index=k}function v(){const S=o.newAttributes;for(let D=0,F=S.length;D<F;D++)S[D]=0}function g(S){m(S,0)}function m(S,D){const F=o.newAttributes,k=o.enabledAttributes,G=o.attributeDivisors;F[S]=1,k[S]===0&&(s.enableVertexAttribArray(S),k[S]=1),G[S]!==D&&(s.vertexAttribDivisor(S,D),G[S]=D)}function M(){const S=o.newAttributes,D=o.enabledAttributes;for(let F=0,k=D.length;F<k;F++)D[F]!==S[F]&&(s.disableVertexAttribArray(F),D[F]=0)}function x(S,D,F,k,G,Y,j){j===!0?s.vertexAttribIPointer(S,D,F,G,Y):s.vertexAttribPointer(S,D,F,k,G,Y)}function y(S,D,F,k){v();const G=k.attributes,Y=F.getAttributes(),j=D.defaultAttributeValues;for(const ot in Y){const Q=Y[ot];if(Q.location>=0){let yt=G[ot];if(yt===void 0&&(ot==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),ot==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor)),yt!==void 0){const _t=yt.normalized,Mt=yt.itemSize,Rt=t.get(yt);if(Rt===void 0)continue;const Wt=Rt.buffer,K=Rt.type,dt=Rt.bytesPerElement,V=K===s.INT||K===s.UNSIGNED_INT||yt.gpuType===Sc;if(yt.isInterleavedBufferAttribute){const J=yt.data,at=J.stride,xt=yt.offset;if(J.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Q.locationSize;Ct++)m(Q.location+Ct,J.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ct=0;Ct<Q.locationSize;Ct++)g(Q.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,Wt);for(let Ct=0;Ct<Q.locationSize;Ct++)x(Q.location+Ct,Mt/Q.locationSize,K,_t,at*dt,(xt+Mt/Q.locationSize*Ct)*dt,V)}else{if(yt.isInstancedBufferAttribute){for(let J=0;J<Q.locationSize;J++)m(Q.location+J,yt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let J=0;J<Q.locationSize;J++)g(Q.location+J);s.bindBuffer(s.ARRAY_BUFFER,Wt);for(let J=0;J<Q.locationSize;J++)x(Q.location+J,Mt/Q.locationSize,K,_t,Mt*dt,Mt/Q.locationSize*J*dt,V)}}else if(j!==void 0){const _t=j[ot];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(Q.location,_t);break;case 3:s.vertexAttrib3fv(Q.location,_t);break;case 4:s.vertexAttrib4fv(Q.location,_t);break;default:s.vertexAttrib1fv(Q.location,_t)}}}}M()}function _(){A();for(const S in n){const D=n[S];for(const F in D){const k=D[F];for(const G in k)h(k[G].object),delete k[G];delete D[F]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const D=n[S.id];for(const F in D){const k=D[F];for(const G in k)h(k[G].object),delete k[G];delete D[F]}delete n[S.id]}function E(S){for(const D in n){const F=n[D];if(F[S.id]===void 0)continue;const k=F[S.id];for(const G in k)h(k[G].object),delete k[G];delete F[S.id]}}function A(){b(),r=!0,o!==i&&(o=i,c(o.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function i1(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)r(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*d[v];e.update(p,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function s1(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(E){return!(E!==In&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Qn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==jn&&!A)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=p>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:_,maxSamples:T}}function o1(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new fi,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||o&&!g)o?h(null):c();else{const M=o?0:n,x=M*4;let y=m.clippingState||null;l.value=y,y=h(p,d,x,f);for(let _=0;_!==x;++_)y[_]=e[_];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=f+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=f;x!==v;++x,y+=4)r.copy(u[x]).applyMatrix4(M,a),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function r1(s){let t=new WeakMap;function e(r,a){return a===Il?r.mapping=no:a===kl&&(r.mapping=io),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Il||a===kl)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Ap(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Ys=4,kh=[.125,.215,.35,.446,.526,.582],as=20,tl=new Id,Bh=new Ft;let el=null,nl=0,il=0,sl=!1;const os=(1+Math.sqrt(5))/2,Os=1/os,Fh=[new P(-os,Os,0),new P(os,Os,0),new P(-Os,0,os),new P(Os,0,os),new P(0,os,-Os),new P(0,os,Os),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Zo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===no||t.mapping===io?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:ho,format:In,colorSpace:ro,depthBuffer:!1},i=zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a1(o)),this._blurMaterial=l1(o,t,e)}return i}_compileMaterial(t){const e=new N(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,n,i){const a=new Je(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Bh),h.toneMapping=zi,h.autoClear=!1;const f=new ke({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),p=new N(new be,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Bh),v=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const x=this._cubeSize;Ur(i,M*x,m>2?x:0,x,x),h.setRenderTarget(i),v&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===no||t.mapping===io;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new N(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,tl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Fh[(i-o-1)%Fh.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new N(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*as-1),v=o/p,g=isFinite(o)?1+Math.floor(h*v):as;g>as&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${as}`);const m=[];let M=0;for(let E=0;E<as;++E){const A=E/v,b=Math.exp(-A*A/2);m.push(b),E===0?M+=b:E<g&&(M+=2*b)}for(let E=0;E<m.length;E++)m[E]=m[E]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;const y=this._sizeLods[i],_=3*y*(i>x-Ys?i-x+Ys:0),T=4*(this._cubeSize-y);Ur(e,_,T,3*y,2*y),l.setRenderTarget(e),l.render(u,tl)}}function a1(s){const t=[],e=[],n=[];let i=s;const o=s-Ys+1+kh.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-Ys?l=kh[r-s+Ys-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,v=3,g=2,m=1,M=new Float32Array(v*p*f),x=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let T=0;T<f;T++){const E=T%3*2/3-1,A=T>2?0:-1,b=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];M.set(b,v*p*T),x.set(d,g*p*T);const S=[T,T,T,T,T,T];y.set(S,m*p*T)}const _=new ve;_.setAttribute("position",new Se(M,v)),_.setAttribute("uv",new Se(x,g)),_.setAttribute("faceIndex",new Se(y,m)),t.push(_),i>Ys&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zh(s,t,e){const n=new Vi(s,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ur(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function l1(s,t,e){const n=new Float32Array(as),i=new P(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Uh(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Nh(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function c1(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Il||l===kl,h=l===no||l===io;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Zo(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Zo(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function h1(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ws("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function u1(s,t,e,n){const i={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",r),delete i[d.id];const f=o.get(d);f&&(t.remove(f),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let v=0;if(f!==null){const M=f.array;v=f.version;for(let x=0,y=M.length;x<y;x+=3){const _=M[x+0],T=M[x+1],E=M[x+2];d.push(_,T,T,E,E,_)}}else if(p!==void 0){const M=p.array;v=p.version;for(let x=0,y=M.length/3-1;x<y;x+=3){const _=x+0,T=x+1,E=x+2;d.push(_,T,T,E,E,_)}}else return;const g=new(ud(d)?gd:md)(d,1);g.version=v;const m=o.get(u);m&&t.remove(m),o.set(u,g)}function h(u){const d=o.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function d1(s,t,e){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,f){s.drawElements(n,f,o,d*r),e.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,o,d*r,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,v){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,o,d,0,v,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*v[M];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function f1(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function p1(s,t,e){const n=new WeakMap,i=new Pe;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;p===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*T*4*u),A=new fd(E,_,T,u);A.type=jn,A.needsUpdate=!0;const b=y*4;for(let D=0;D<u;D++){const F=m[D],k=M[D],G=x[D],Y=_*T*4*D;for(let j=0;j<F.count;j++){const ot=j*b;p===!0&&(i.fromBufferAttribute(F,j),E[Y+ot+0]=i.x,E[Y+ot+1]=i.y,E[Y+ot+2]=i.z,E[Y+ot+3]=0),v===!0&&(i.fromBufferAttribute(k,j),E[Y+ot+4]=i.x,E[Y+ot+5]=i.y,E[Y+ot+6]=i.z,E[Y+ot+7]=0),g===!0&&(i.fromBufferAttribute(G,j),E[Y+ot+8]=i.x,E[Y+ot+9]=i.y,E[Y+ot+10]=i.z,E[Y+ot+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new ut(_,T)},n.set(a,d),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function m1(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const Bd=new cn,Oh=new Sd(1,1),Fd=new fd,zd=new dp,Ud=new Md,Gh=[],Vh=[],Hh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function fo(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Gh[i];if(o===void 0&&(o=new Float32Array(i),Gh[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function Qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function tn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ma(s,t){let e=Vh[t];e===void 0&&(e=new Int32Array(t),Vh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function g1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function v1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2fv(this.addr,t),tn(e,t)}}function y1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;s.uniform3fv(this.addr,t),tn(e,t)}}function x1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4fv(this.addr,t),tn(e,t)}}function M1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Xh.set(n),s.uniformMatrix2fv(this.addr,!1,Xh),tn(e,n)}}function b1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Wh.set(n),s.uniformMatrix3fv(this.addr,!1,Wh),tn(e,n)}}function w1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Hh.set(n),s.uniformMatrix4fv(this.addr,!1,Hh),tn(e,n)}}function _1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function S1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2iv(this.addr,t),tn(e,t)}}function T1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3iv(this.addr,t),tn(e,t)}}function E1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4iv(this.addr,t),tn(e,t)}}function A1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function C1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2uiv(this.addr,t),tn(e,t)}}function P1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3uiv(this.addr,t),tn(e,t)}}function R1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4uiv(this.addr,t),tn(e,t)}}function L1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Oh.compareFunction=hd,o=Oh):o=Bd,e.setTexture2D(t||o,i)}function D1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zd,i)}function I1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ud,i)}function k1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Fd,i)}function B1(s){switch(s){case 5126:return g1;case 35664:return v1;case 35665:return y1;case 35666:return x1;case 35674:return M1;case 35675:return b1;case 35676:return w1;case 5124:case 35670:return _1;case 35667:case 35671:return S1;case 35668:case 35672:return T1;case 35669:case 35673:return E1;case 5125:return A1;case 36294:return C1;case 36295:return P1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return k1}}function F1(s,t){s.uniform1fv(this.addr,t)}function z1(s,t){const e=fo(t,this.size,2);s.uniform2fv(this.addr,e)}function U1(s,t){const e=fo(t,this.size,3);s.uniform3fv(this.addr,e)}function N1(s,t){const e=fo(t,this.size,4);s.uniform4fv(this.addr,e)}function O1(s,t){const e=fo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function G1(s,t){const e=fo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function V1(s,t){const e=fo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function H1(s,t){s.uniform1iv(this.addr,t)}function W1(s,t){s.uniform2iv(this.addr,t)}function X1(s,t){s.uniform3iv(this.addr,t)}function Y1(s,t){s.uniform4iv(this.addr,t)}function q1(s,t){s.uniform1uiv(this.addr,t)}function $1(s,t){s.uniform2uiv(this.addr,t)}function Z1(s,t){s.uniform3uiv(this.addr,t)}function j1(s,t){s.uniform4uiv(this.addr,t)}function J1(s,t,e){const n=this.cache,i=t.length,o=Ma(e,i);Qe(n,o)||(s.uniform1iv(this.addr,o),tn(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||Bd,o[r])}function K1(s,t,e){const n=this.cache,i=t.length,o=Ma(e,i);Qe(n,o)||(s.uniform1iv(this.addr,o),tn(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||zd,o[r])}function Q1(s,t,e){const n=this.cache,i=t.length,o=Ma(e,i);Qe(n,o)||(s.uniform1iv(this.addr,o),tn(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Ud,o[r])}function tv(s,t,e){const n=this.cache,i=t.length,o=Ma(e,i);Qe(n,o)||(s.uniform1iv(this.addr,o),tn(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||Fd,o[r])}function ev(s){switch(s){case 5126:return F1;case 35664:return z1;case 35665:return U1;case 35666:return N1;case 35674:return O1;case 35675:return G1;case 35676:return V1;case 5124:case 35670:return H1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return Y1;case 5125:return q1;case 36294:return $1;case 36295:return Z1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return tv}}class nv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B1(e.type)}}class iv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ev(e.type)}}class sv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const ol=/(\w+)(\])?(\[|\.)?/g;function Yh(s,t){s.seq.push(t),s.map[t.id]=t}function ov(s,t,e){const n=s.name,i=n.length;for(ol.lastIndex=0;;){const o=ol.exec(n),r=ol.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Yh(e,c===void 0?new nv(a,s,t):new iv(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new sv(a),Yh(e,u)),e=u}}}class Qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);ov(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function qh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const rv=37297;let av=0;function lv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const $h=new he;function cv(s){we._getMatrix($h,we.workingColorSpace,s);const t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(s)){case ia:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Zh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+lv(s.getShaderSource(t),r)}else return i}function hv(s,t){const e=cv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function uv(s,t){let e;switch(t){case Sf:e="Linear";break;case Tf:e="Reinhard";break;case Ef:e="Cineon";break;case Ku:e="ACESFilmic";break;case Cf:e="AgX";break;case Pf:e="Neutral";break;case Af:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nr=new P;function dv(){we.getLuminanceCoefficients(Nr);const s=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function pv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Lo(s){return s!==""}function jh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(s){return s.replace(gv,yv)}const vv=new Map;function yv(s,t){let e=fe[t];if(e===void 0){const n=vv.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pc(e)}const xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(s){return s.replace(xv,Mv)}function Mv(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Qh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function bv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function wv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case no:case io:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _v(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case io:t="ENVMAP_MODE_REFRACTION";break}return t}function Sv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ju:t="ENVMAP_BLENDING_MULTIPLY";break;case wf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function Tv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ev(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=bv(e),c=wv(e),h=_v(e),u=Sv(e),d=Tv(e),f=fv(e),p=pv(o),v=i.createProgram();let g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Lo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Lo).join(`
`),m.length>0&&(m+=`
`)):(g=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),m=[Qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?fe.tonemapping_pars_fragment:"",e.toneMapping!==zi?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,hv("linearToOutputTexel",e.outputColorSpace),dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lo).join(`
`)),r=pc(r),r=jh(r,e),r=Jh(r,e),a=pc(a),a=jh(a,e),a=Jh(a,e),r=Kh(r),a=Kh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=M+g+r,y=M+m+a,_=qh(i,i.VERTEX_SHADER,x),T=qh(i,i.FRAGMENT_SHADER,y);i.attachShader(v,_),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function E(D){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(v).trim(),k=i.getShaderInfoLog(_).trim(),G=i.getShaderInfoLog(T).trim();let Y=!0,j=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,_,T);else{const ot=Zh(i,_,"vertex"),Q=Zh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+ot+`
`+Q)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||G==="")&&(j=!1);j&&(D.diagnostics={runnable:Y,programLog:F,vertexShader:{log:k,prefix:g},fragmentShader:{log:G,prefix:m}})}i.deleteShader(_),i.deleteShader(T),A=new Qr(i,v),b=mv(i,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,rv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=T,this}let Av=0;class Cv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Pv(t),e.set(t,n)),n}}class Pv{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}}function Rv(s,t,e,n,i,o,r){const a=new Dc,l=new Cv,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,D,F,k){const G=F.fog,Y=k.geometry,j=b.isMeshStandardMaterial?F.environment:null,ot=(b.isMeshStandardMaterial?e:t).get(b.envMap||j),Q=ot&&ot.mapping===ma?ot.image.height:null,yt=p[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const _t=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Mt=_t!==void 0?_t.length:0;let Rt=0;Y.morphAttributes.position!==void 0&&(Rt=1),Y.morphAttributes.normal!==void 0&&(Rt=2),Y.morphAttributes.color!==void 0&&(Rt=3);let Wt,K,dt,V;if(yt){const ce=$n[yt];Wt=ce.vertexShader,K=ce.fragmentShader}else Wt=b.vertexShader,K=b.fragmentShader,l.update(b),dt=l.getVertexShaderID(b),V=l.getFragmentShaderID(b);const J=s.getRenderTarget(),at=s.state.buffers.depth.getReversed(),xt=k.isInstancedMesh===!0,Ct=k.isBatchedMesh===!0,Lt=!!b.map,it=!!b.matcap,q=!!ot,R=!!b.aoMap,ct=!!b.lightMap,$=!!b.bumpMap,nt=!!b.normalMap,pt=!!b.displacementMap,Dt=!!b.emissiveMap,mt=!!b.metalnessMap,L=!!b.roughnessMap,C=b.anisotropy>0,H=b.clearcoat>0,et=b.dispersion>0,ft=b.iridescence>0,ht=b.sheen>0,Zt=b.transmission>0,It=C&&!!b.anisotropyMap,Yt=H&&!!b.clearcoatMap,Xt=H&&!!b.clearcoatNormalMap,St=H&&!!b.clearcoatRoughnessMap,Ut=ft&&!!b.iridescenceMap,Kt=ft&&!!b.iridescenceThicknessMap,ne=ht&&!!b.sheenColorMap,Ot=ht&&!!b.sheenRoughnessMap,wt=!!b.specularMap,kt=!!b.specularColorMap,qt=!!b.specularIntensityMap,z=Zt&&!!b.transmissionMap,gt=Zt&&!!b.thicknessMap,W=!!b.gradientMap,tt=!!b.alphaMap,Tt=b.alphaTest>0,Et=!!b.alphaHash,Vt=!!b.extensions;let ae=zi;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ae=s.toneMapping);const de={shaderID:yt,shaderType:b.type,shaderName:b.name,vertexShader:Wt,fragmentShader:K,defines:b.defines,customVertexShaderID:dt,customFragmentShaderID:V,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ct,batchingColor:Ct&&k._colorsTexture!==null,instancing:xt,instancingColor:xt&&k.instanceColor!==null,instancingMorph:xt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ro,alphaToCoverage:!!b.alphaToCoverage,map:Lt,matcap:it,envMap:q,envMapMode:q&&ot.mapping,envMapCubeUVHeight:Q,aoMap:R,lightMap:ct,bumpMap:$,normalMap:nt,displacementMap:d&&pt,emissiveMap:Dt,normalMapObjectSpace:nt&&b.normalMapType===If,normalMapTangentSpace:nt&&b.normalMapType===cd,metalnessMap:mt,roughnessMap:L,anisotropy:C,anisotropyMap:It,clearcoat:H,clearcoatMap:Yt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:St,dispersion:et,iridescence:ft,iridescenceMap:Ut,iridescenceThicknessMap:Kt,sheen:ht,sheenColorMap:ne,sheenRoughnessMap:Ot,specularMap:wt,specularColorMap:kt,specularIntensityMap:qt,transmission:Zt,transmissionMap:z,thicknessMap:gt,gradientMap:W,opaque:b.transparent===!1&&b.blending===ds&&b.alphaToCoverage===!1,alphaMap:tt,alphaTest:Tt,alphaHash:Et,combine:b.combine,mapUv:Lt&&v(b.map.channel),aoMapUv:R&&v(b.aoMap.channel),lightMapUv:ct&&v(b.lightMap.channel),bumpMapUv:$&&v(b.bumpMap.channel),normalMapUv:nt&&v(b.normalMap.channel),displacementMapUv:pt&&v(b.displacementMap.channel),emissiveMapUv:Dt&&v(b.emissiveMap.channel),metalnessMapUv:mt&&v(b.metalnessMap.channel),roughnessMapUv:L&&v(b.roughnessMap.channel),anisotropyMapUv:It&&v(b.anisotropyMap.channel),clearcoatMapUv:Yt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Kt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&v(b.sheenRoughnessMap.channel),specularMapUv:wt&&v(b.specularMap.channel),specularColorMapUv:kt&&v(b.specularColorMap.channel),specularIntensityMapUv:qt&&v(b.specularIntensityMap.channel),transmissionMapUv:z&&v(b.transmissionMap.channel),thicknessMapUv:gt&&v(b.thicknessMap.channel),alphaMapUv:tt&&v(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(nt||C),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(Lt||tt),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:at,skinning:k.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Rt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:Lt&&b.map.isVideoTexture===!0&&we.getTransfer(b.map.colorSpace)===Ce,decodeVideoTextureEmissive:Dt&&b.emissiveMap.isVideoTexture===!0&&we.getTransfer(b.emissiveMap.colorSpace)===Ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xe,flipSided:b.side===$e,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Vt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&b.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function m(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)S.push(D),S.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(M(S,b),x(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const S=p[b.type];let D;if(S){const F=$n[S];D=yd.clone(F.uniforms)}else D=b.uniforms;return D}function _(b,S){let D;for(let F=0,k=h.length;F<k;F++){const G=h[F];if(G.cacheKey===S){D=G,++D.usedTimes;break}}return D===void 0&&(D=new Ev(s,S,b,o),h.push(D)),D}function T(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:_,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:A}}function Lv(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function Dv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function tu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function eu(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,f,p,v,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:v,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=g),t++,m}function a(u,d,f,p,v,g){const m=r(u,d,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):e.push(m)}function l(u,d,f,p,v,g){const m=r(u,d,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||Dv),n.length>1&&n.sort(d||tu),i.length>1&&i.sort(d||tu)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function Iv(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new eu,s.set(n,[r])):i>=o.length?(r=new eu,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function kv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ft};break;case"SpotLight":e={position:new P,direction:new P,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Bv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Fv=0;function zv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Uv(s){const t=new kv,e=Bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,o=new Te,r=new Te;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,M=0,x=0,y=0,_=0,T=0,E=0;c.sort(zv);for(let b=0,S=c.length;b<S;b++){const D=c[b],F=D.color,k=D.intensity,G=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*k,u+=F.g*k,d+=F.b*k;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],k);E++}else if(D.isDirectionalLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ot=D.shadow,Q=e.get(D);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=j,f++}else if(D.isSpotLight){const j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(F).multiplyScalar(k),j.distance=G,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[v]=j;const ot=D.shadow;if(D.map&&(n.spotLightMap[_]=D.map,_++,ot.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[v]=ot.matrix,D.castShadow){const Q=e.get(D);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=Y,y++}v++}else if(D.isRectAreaLight){const j=t.get(D);j.color.copy(F).multiplyScalar(k),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=j,g++}else if(D.isPointLight){const j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){const ot=D.shadow,Q=e.get(D);Q.shadowIntensity=ot.intensity,Q.shadowBias=ot.bias,Q.shadowNormalBias=ot.normalBias,Q.shadowRadius=ot.radius,Q.shadowMapSize=ot.mapSize,Q.shadowCameraNear=ot.camera.near,Q.shadowCameraFar=ot.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=Y,n.pointShadowMatrix[p]=D.shadow.matrix,x++}n.point[p]=j,p++}else if(D.isHemisphereLight){const j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(k),j.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[m]=j,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==M||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==_||A.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,A.directionalLength=f,A.pointLength=p,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=M,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=_,A.numLightProbes=E,n.version=Fv++)}function l(c,h){let u=0,d=0,f=0,p=0,v=0;const g=h.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const x=c[m];if(x.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),r.identity(),o.copy(x.matrixWorld),o.premultiply(g),r.extractRotation(o),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),p++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function nu(s){const t=new Uv(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function Nv(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new nu(s),t.set(i,[a])):o>=r.length?(a=new nu(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`;function Vv(s,t,e){let n=new Ic;const i=new ut,o=new ut,r=new Pe,a=new u0({depthPacking:Df}),l=new d0,c={},h=e.maxTextureSize,u={[Kn]:$e,[$e]:Kn,[xe]:xe},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Ov,fragmentShader:Gv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new ve;p.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new N(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zu;let m=this.type;this.render=function(T,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Fi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const k=m!==ui&&this.type===ui,G=m===ui&&this.type!==ui;for(let Y=0,j=T.length;Y<j;Y++){const ot=T[Y],Q=ot.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);const yt=Q.getFrameExtents();if(i.multiply(yt),o.copy(Q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/yt.x),i.x=o.x*yt.x,Q.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/yt.y),i.y=o.y*yt.y,Q.mapSize.y=o.y)),Q.map===null||k===!0||G===!0){const Mt=this.type!==ui?{minFilter:En,magFilter:En}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Vi(i.x,i.y,Mt),Q.map.texture.name=ot.name+".shadowMap",Q.camera.updateProjectionMatrix()}s.setRenderTarget(Q.map),s.clear();const _t=Q.getViewportCount();for(let Mt=0;Mt<_t;Mt++){const Rt=Q.getViewport(Mt);r.set(o.x*Rt.x,o.y*Rt.y,o.x*Rt.z,o.y*Rt.w),F.viewport(r),Q.updateMatrices(ot,Mt),n=Q.getFrustum(),y(E,A,Q.camera,ot,this.type)}Q.isPointLightShadow!==!0&&this.type===ui&&M(Q,A),Q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(b,S,D)};function M(T,E){const A=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Vi(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,A,d,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,A,f,v,null)}function x(T,E,A,b){let S=null;const D=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)S=D;else if(S=A.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const F=S.uuid,k=E.uuid;let G=c[F];G===void 0&&(G={},c[F]=G);let Y=G[k];Y===void 0&&(Y=S.clone(),G[k]=Y,E.addEventListener("dispose",_)),S=Y}if(S.visible=E.visible,S.wireframe=E.wireframe,b===ui?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const F=s.properties.get(S);F.light=A}return S}function y(T,E,A,b,S){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ui)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const k=t.update(T),G=T.material;if(Array.isArray(G)){const Y=k.groups;for(let j=0,ot=Y.length;j<ot;j++){const Q=Y[j],yt=G[Q.materialIndex];if(yt&&yt.visible){const _t=x(T,yt,b,S);T.onBeforeShadow(s,T,E,A,k,_t,Q),s.renderBufferDirect(A,null,k,_t,T,Q),T.onAfterShadow(s,T,E,A,k,_t,Q)}}}else if(G.visible){const Y=x(T,G,b,S);T.onBeforeShadow(s,T,E,A,k,Y,null),s.renderBufferDirect(A,null,k,Y,T,null),T.onAfterShadow(s,T,E,A,k,Y,null)}}const F=T.children;for(let k=0,G=F.length;k<G;k++)y(F[k],E,A,b,S)}function _(T){T.target.removeEventListener("dispose",_);for(const A in c){const b=c[A],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Hv={[El]:Al,[Cl]:Ll,[Pl]:Dl,[eo]:Rl,[Al]:El,[Ll]:Cl,[Dl]:Pl,[Rl]:eo};function Wv(s,t){function e(){let z=!1;const gt=new Pe;let W=null;const tt=new Pe(0,0,0,0);return{setMask:function(Tt){W!==Tt&&!z&&(s.colorMask(Tt,Tt,Tt,Tt),W=Tt)},setLocked:function(Tt){z=Tt},setClear:function(Tt,Et,Vt,ae,de){de===!0&&(Tt*=ae,Et*=ae,Vt*=ae),gt.set(Tt,Et,Vt,ae),tt.equals(gt)===!1&&(s.clearColor(Tt,Et,Vt,ae),tt.copy(gt))},reset:function(){z=!1,W=null,tt.set(-1,0,0,0)}}}function n(){let z=!1,gt=!1,W=null,tt=null,Tt=null;return{setReversed:function(Et){if(gt!==Et){const Vt=t.get("EXT_clip_control");gt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const ae=Tt;Tt=null,this.setClear(ae)}gt=Et},getReversed:function(){return gt},setTest:function(Et){Et?J(s.DEPTH_TEST):at(s.DEPTH_TEST)},setMask:function(Et){W!==Et&&!z&&(s.depthMask(Et),W=Et)},setFunc:function(Et){if(gt&&(Et=Hv[Et]),tt!==Et){switch(Et){case El:s.depthFunc(s.NEVER);break;case Al:s.depthFunc(s.ALWAYS);break;case Cl:s.depthFunc(s.LESS);break;case eo:s.depthFunc(s.LEQUAL);break;case Pl:s.depthFunc(s.EQUAL);break;case Rl:s.depthFunc(s.GEQUAL);break;case Ll:s.depthFunc(s.GREATER);break;case Dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=Et}},setLocked:function(Et){z=Et},setClear:function(Et){Tt!==Et&&(gt&&(Et=1-Et),s.clearDepth(Et),Tt=Et)},reset:function(){z=!1,W=null,tt=null,Tt=null,gt=!1}}}function i(){let z=!1,gt=null,W=null,tt=null,Tt=null,Et=null,Vt=null,ae=null,de=null;return{setTest:function(ce){z||(ce?J(s.STENCIL_TEST):at(s.STENCIL_TEST))},setMask:function(ce){gt!==ce&&!z&&(s.stencilMask(ce),gt=ce)},setFunc:function(ce,De,Ve){(W!==ce||tt!==De||Tt!==Ve)&&(s.stencilFunc(ce,De,Ve),W=ce,tt=De,Tt=Ve)},setOp:function(ce,De,Ve){(Et!==ce||Vt!==De||ae!==Ve)&&(s.stencilOp(ce,De,Ve),Et=ce,Vt=De,ae=Ve)},setLocked:function(ce){z=ce},setClear:function(ce){de!==ce&&(s.clearStencil(ce),de=ce)},reset:function(){z=!1,gt=null,W=null,tt=null,Tt=null,Et=null,Vt=null,ae=null,de=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,M=null,x=null,y=null,_=null,T=null,E=new Ft(0,0,0),A=0,b=!1,S=null,D=null,F=null,k=null,G=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,ot=0;const Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Q)[1]),j=ot>=1):Q.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),j=ot>=2);let yt=null,_t={};const Mt=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),Wt=new Pe().fromArray(Mt),K=new Pe().fromArray(Rt);function dt(z,gt,W,tt){const Tt=new Uint8Array(4),Et=s.createTexture();s.bindTexture(z,Et),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<W;Vt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(gt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return Et}const V={};V[s.TEXTURE_2D]=dt(s.TEXTURE_2D,s.TEXTURE_2D,1),V[s.TEXTURE_CUBE_MAP]=dt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[s.TEXTURE_2D_ARRAY]=dt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),V[s.TEXTURE_3D]=dt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),J(s.DEPTH_TEST),r.setFunc(eo),$(!1),nt(Yc),J(s.CULL_FACE),R(Fi);function J(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function at(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function xt(z,gt){return u[z]!==gt?(s.bindFramebuffer(z,gt),u[z]=gt,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=gt),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ct(z,gt){let W=f,tt=!1;if(z){W=d.get(gt),W===void 0&&(W=[],d.set(gt,W));const Tt=z.textures;if(W.length!==Tt.length||W[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Vt=Tt.length;Et<Vt;Et++)W[Et]=s.COLOR_ATTACHMENT0+Et;W.length=Tt.length,tt=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,tt=!0);tt&&s.drawBuffers(W)}function Lt(z){return p!==z?(s.useProgram(z),p=z,!0):!1}const it={[rs]:s.FUNC_ADD,[of]:s.FUNC_SUBTRACT,[rf]:s.FUNC_REVERSE_SUBTRACT};it[af]=s.MIN,it[lf]=s.MAX;const q={[cf]:s.ZERO,[hf]:s.ONE,[uf]:s.SRC_COLOR,[Sl]:s.SRC_ALPHA,[vf]:s.SRC_ALPHA_SATURATE,[mf]:s.DST_COLOR,[ff]:s.DST_ALPHA,[df]:s.ONE_MINUS_SRC_COLOR,[Tl]:s.ONE_MINUS_SRC_ALPHA,[gf]:s.ONE_MINUS_DST_COLOR,[pf]:s.ONE_MINUS_DST_ALPHA,[yf]:s.CONSTANT_COLOR,[xf]:s.ONE_MINUS_CONSTANT_COLOR,[Mf]:s.CONSTANT_ALPHA,[bf]:s.ONE_MINUS_CONSTANT_ALPHA};function R(z,gt,W,tt,Tt,Et,Vt,ae,de,ce){if(z===Fi){v===!0&&(at(s.BLEND),v=!1);return}if(v===!1&&(J(s.BLEND),v=!0),z!==sf){if(z!==g||ce!==b){if((m!==rs||y!==rs)&&(s.blendEquation(s.FUNC_ADD),m=rs,y=rs),ce)switch(z){case ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qe:s.blendFunc(s.ONE,s.ONE);break;case qc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $c:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qe:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $c:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,x=null,_=null,T=null,E.set(0,0,0),A=0,g=z,b=ce}return}Tt=Tt||gt,Et=Et||W,Vt=Vt||tt,(gt!==m||Tt!==y)&&(s.blendEquationSeparate(it[gt],it[Tt]),m=gt,y=Tt),(W!==M||tt!==x||Et!==_||Vt!==T)&&(s.blendFuncSeparate(q[W],q[tt],q[Et],q[Vt]),M=W,x=tt,_=Et,T=Vt),(ae.equals(E)===!1||de!==A)&&(s.blendColor(ae.r,ae.g,ae.b,de),E.copy(ae),A=de),g=z,b=!1}function ct(z,gt){z.side===xe?at(s.CULL_FACE):J(s.CULL_FACE);let W=z.side===$e;gt&&(W=!W),$(W),z.blending===ds&&z.transparent===!1?R(Fi):R(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),o.setMask(z.colorWrite);const tt=z.stencilWrite;a.setTest(tt),tt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Dt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):at(s.SAMPLE_ALPHA_TO_COVERAGE)}function $(z){S!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),S=z)}function nt(z){z!==ef?(J(s.CULL_FACE),z!==D&&(z===Yc?s.cullFace(s.BACK):z===nf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):at(s.CULL_FACE),D=z}function pt(z){z!==F&&(j&&s.lineWidth(z),F=z)}function Dt(z,gt,W){z?(J(s.POLYGON_OFFSET_FILL),(k!==gt||G!==W)&&(s.polygonOffset(gt,W),k=gt,G=W)):at(s.POLYGON_OFFSET_FILL)}function mt(z){z?J(s.SCISSOR_TEST):at(s.SCISSOR_TEST)}function L(z){z===void 0&&(z=s.TEXTURE0+Y-1),yt!==z&&(s.activeTexture(z),yt=z)}function C(z,gt,W){W===void 0&&(yt===null?W=s.TEXTURE0+Y-1:W=yt);let tt=_t[W];tt===void 0&&(tt={type:void 0,texture:void 0},_t[W]=tt),(tt.type!==z||tt.texture!==gt)&&(yt!==W&&(s.activeTexture(W),yt=W),s.bindTexture(z,gt||V[z]),tt.type=z,tt.texture=gt)}function H(){const z=_t[yt];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function et(){try{s.compressedTexImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{s.compressedTexImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{s.texSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Zt(){try{s.texSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Yt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(){try{s.texStorage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{s.texStorage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{s.texImage2D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{s.texImage3D.apply(s,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(z){Wt.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Wt.copy(z))}function Ot(z){K.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function wt(z,gt){let W=c.get(gt);W===void 0&&(W=new WeakMap,c.set(gt,W));let tt=W.get(z);tt===void 0&&(tt=s.getUniformBlockIndex(gt,z.name),W.set(z,tt))}function kt(z,gt){const tt=c.get(gt).get(z);l.get(gt)!==tt&&(s.uniformBlockBinding(gt,tt,z.__bindingPointIndex),l.set(gt,tt))}function qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},yt=null,_t={},u={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,M=null,x=null,y=null,_=null,T=null,E=new Ft(0,0,0),A=0,b=!1,S=null,D=null,F=null,k=null,G=null,Wt.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:J,disable:at,bindFramebuffer:xt,drawBuffers:Ct,useProgram:Lt,setBlending:R,setMaterial:ct,setFlipSided:$,setCullFace:nt,setLineWidth:pt,setPolygonOffset:Dt,setScissorTest:mt,activeTexture:L,bindTexture:C,unbindTexture:H,compressedTexImage2D:et,compressedTexImage3D:ft,texImage2D:Ut,texImage3D:Kt,updateUBOMapping:wt,uniformBlockBinding:kt,texStorage2D:Xt,texStorage3D:St,texSubImage2D:ht,texSubImage3D:Zt,compressedTexSubImage2D:It,compressedTexSubImage3D:Yt,scissor:ne,viewport:Ot,reset:qt}}function Xv(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,C){return f?new OffscreenCanvas(L,C):oa("canvas")}function v(L,C,H){let et=1;const ft=mt(L);if((ft.width>H||ft.height>H)&&(et=H/Math.max(ft.width,ft.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ht=Math.floor(et*ft.width),Zt=Math.floor(et*ft.height);u===void 0&&(u=p(ht,Zt));const It=C?p(ht,Zt):u;return It.width=ht,It.height=Zt,It.getContext("2d").drawImage(L,0,0,ht,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ht+"x"+Zt+")."),It}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),L;return L}function g(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(L,C,H,et,ft=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ht=C;if(C===s.RED&&(H===s.FLOAT&&(ht=s.R32F),H===s.HALF_FLOAT&&(ht=s.R16F),H===s.UNSIGNED_BYTE&&(ht=s.R8)),C===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(ht=s.R8UI),H===s.UNSIGNED_SHORT&&(ht=s.R16UI),H===s.UNSIGNED_INT&&(ht=s.R32UI),H===s.BYTE&&(ht=s.R8I),H===s.SHORT&&(ht=s.R16I),H===s.INT&&(ht=s.R32I)),C===s.RG&&(H===s.FLOAT&&(ht=s.RG32F),H===s.HALF_FLOAT&&(ht=s.RG16F),H===s.UNSIGNED_BYTE&&(ht=s.RG8)),C===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(ht=s.RG8UI),H===s.UNSIGNED_SHORT&&(ht=s.RG16UI),H===s.UNSIGNED_INT&&(ht=s.RG32UI),H===s.BYTE&&(ht=s.RG8I),H===s.SHORT&&(ht=s.RG16I),H===s.INT&&(ht=s.RG32I)),C===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(ht=s.RGB8UI),H===s.UNSIGNED_SHORT&&(ht=s.RGB16UI),H===s.UNSIGNED_INT&&(ht=s.RGB32UI),H===s.BYTE&&(ht=s.RGB8I),H===s.SHORT&&(ht=s.RGB16I),H===s.INT&&(ht=s.RGB32I)),C===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(ht=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(ht=s.RGBA16UI),H===s.UNSIGNED_INT&&(ht=s.RGBA32UI),H===s.BYTE&&(ht=s.RGBA8I),H===s.SHORT&&(ht=s.RGBA16I),H===s.INT&&(ht=s.RGBA32I)),C===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(ht=s.RGB9_E5),C===s.RGBA){const Zt=ft?ia:we.getTransfer(et);H===s.FLOAT&&(ht=s.RGBA32F),H===s.HALF_FLOAT&&(ht=s.RGBA16F),H===s.UNSIGNED_BYTE&&(ht=Zt===Ce?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(ht=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(ht=s.RGB5_A1)}return(ht===s.R16F||ht===s.R32F||ht===s.RG16F||ht===s.RG32F||ht===s.RGBA16F||ht===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function y(L,C){let H;return L?C===null||C===fs||C===so?H=s.DEPTH24_STENCIL8:C===jn?H=s.DEPTH32F_STENCIL8:C===Vo&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===fs||C===so?H=s.DEPTH_COMPONENT24:C===jn?H=s.DEPTH_COMPONENT32F:C===Vo&&(H=s.DEPTH_COMPONENT16),H}function _(L,C){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==En&&L.minFilter!==Dn?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function T(L){const C=L.target;C.removeEventListener("dispose",T),A(C),C.isVideoTexture&&h.delete(C)}function E(L){const C=L.target;C.removeEventListener("dispose",E),S(C)}function A(L){const C=n.get(L);if(C.__webglInit===void 0)return;const H=L.source,et=d.get(H);if(et){const ft=et[C.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(L),Object.keys(et).length===0&&d.delete(H)}n.remove(L)}function b(L){const C=n.get(L);s.deleteTexture(C.__webglTexture);const H=L.source,et=d.get(H);delete et[C.__cacheKey],r.memory.textures--}function S(L){const C=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(C.__webglFramebuffer[et]))for(let ft=0;ft<C.__webglFramebuffer[et].length;ft++)s.deleteFramebuffer(C.__webglFramebuffer[et][ft]);else s.deleteFramebuffer(C.__webglFramebuffer[et]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[et])}else{if(Array.isArray(C.__webglFramebuffer))for(let et=0;et<C.__webglFramebuffer.length;et++)s.deleteFramebuffer(C.__webglFramebuffer[et]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let et=0;et<C.__webglColorRenderbuffer.length;et++)C.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[et]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const H=L.textures;for(let et=0,ft=H.length;et<ft;et++){const ht=n.get(H[et]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),r.memory.textures--),n.remove(H[et])}n.remove(L)}let D=0;function F(){D=0}function k(){const L=D;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),D+=1,L}function G(L){const C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function Y(L,C){const H=n.get(L);if(L.isVideoTexture&&pt(L),L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){const et=L.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,L,C);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+C)}function j(L,C){const H=n.get(L);if(L.version>0&&H.__version!==L.version){K(H,L,C);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+C)}function ot(L,C){const H=n.get(L);if(L.version>0&&H.__version!==L.version){K(H,L,C);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+C)}function Q(L,C){const H=n.get(L);if(L.version>0&&H.__version!==L.version){dt(H,L,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+C)}const yt={[Re]:s.REPEAT,[ls]:s.CLAMP_TO_EDGE,[Bl]:s.MIRRORED_REPEAT},_t={[En]:s.NEAREST,[Rf]:s.NEAREST_MIPMAP_NEAREST,[lr]:s.NEAREST_MIPMAP_LINEAR,[Dn]:s.LINEAR,[Ta]:s.LINEAR_MIPMAP_NEAREST,[cs]:s.LINEAR_MIPMAP_LINEAR},Mt={[kf]:s.NEVER,[Of]:s.ALWAYS,[Bf]:s.LESS,[hd]:s.LEQUAL,[Ff]:s.EQUAL,[Nf]:s.GEQUAL,[zf]:s.GREATER,[Uf]:s.NOTEQUAL};function Rt(L,C){if(C.type===jn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Dn||C.magFilter===Ta||C.magFilter===lr||C.magFilter===cs||C.minFilter===Dn||C.minFilter===Ta||C.minFilter===lr||C.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,yt[C.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,yt[C.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,yt[C.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,_t[C.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,_t[C.minFilter]),C.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Mt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===En||C.minFilter!==lr&&C.minFilter!==cs||C.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Wt(L,C){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",T));const et=C.source;let ft=d.get(et);ft===void 0&&(ft={},d.set(et,ft));const ht=G(C);if(ht!==L.__cacheKey){ft[ht]===void 0&&(ft[ht]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,H=!0),ft[ht].usedTimes++;const Zt=ft[L.__cacheKey];Zt!==void 0&&(ft[L.__cacheKey].usedTimes--,Zt.usedTimes===0&&b(C)),L.__cacheKey=ht,L.__webglTexture=ft[ht].texture}return H}function K(L,C,H){let et=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(et=s.TEXTURE_3D);const ft=Wt(L,C),ht=C.source;e.bindTexture(et,L.__webglTexture,s.TEXTURE0+H);const Zt=n.get(ht);if(ht.version!==Zt.__version||ft===!0){e.activeTexture(s.TEXTURE0+H);const It=we.getPrimaries(we.workingColorSpace),Yt=C.colorSpace===Ii?null:we.getPrimaries(C.colorSpace),Xt=C.colorSpace===Ii||It===Yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let St=v(C.image,!1,i.maxTextureSize);St=Dt(C,St);const Ut=o.convert(C.format,C.colorSpace),Kt=o.convert(C.type);let ne=x(C.internalFormat,Ut,Kt,C.colorSpace,C.isVideoTexture);Rt(et,C);let Ot;const wt=C.mipmaps,kt=C.isVideoTexture!==!0,qt=Zt.__version===void 0||ft===!0,z=ht.dataReady,gt=_(C,St);if(C.isDepthTexture)ne=y(C.format===oo,C.type),qt&&(kt?e.texStorage2D(s.TEXTURE_2D,1,ne,St.width,St.height):e.texImage2D(s.TEXTURE_2D,0,ne,St.width,St.height,0,Ut,Kt,null));else if(C.isDataTexture)if(wt.length>0){kt&&qt&&e.texStorage2D(s.TEXTURE_2D,gt,ne,wt[0].width,wt[0].height);for(let W=0,tt=wt.length;W<tt;W++)Ot=wt[W],kt?z&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,Ot.width,Ot.height,Ut,Kt,Ot.data):e.texImage2D(s.TEXTURE_2D,W,ne,Ot.width,Ot.height,0,Ut,Kt,Ot.data);C.generateMipmaps=!1}else kt?(qt&&e.texStorage2D(s.TEXTURE_2D,gt,ne,St.width,St.height),z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St.width,St.height,Ut,Kt,St.data)):e.texImage2D(s.TEXTURE_2D,0,ne,St.width,St.height,0,Ut,Kt,St.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){kt&&qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,ne,wt[0].width,wt[0].height,St.depth);for(let W=0,tt=wt.length;W<tt;W++)if(Ot=wt[W],C.format!==In)if(Ut!==null)if(kt){if(z)if(C.layerUpdates.size>0){const Tt=Ih(Ot.width,Ot.height,C.format,C.type);for(const Et of C.layerUpdates){const Vt=Ot.data.subarray(Et*Tt/Ot.data.BYTES_PER_ELEMENT,(Et+1)*Tt/Ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,Et,Ot.width,Ot.height,1,Ut,Vt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,Ot.width,Ot.height,St.depth,Ut,Ot.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,ne,Ot.width,Ot.height,St.depth,0,Ot.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,Ot.width,Ot.height,St.depth,Ut,Kt,Ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,ne,Ot.width,Ot.height,St.depth,0,Ut,Kt,Ot.data)}else{kt&&qt&&e.texStorage2D(s.TEXTURE_2D,gt,ne,wt[0].width,wt[0].height);for(let W=0,tt=wt.length;W<tt;W++)Ot=wt[W],C.format!==In?Ut!==null?kt?z&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,Ot.width,Ot.height,Ut,Ot.data):e.compressedTexImage2D(s.TEXTURE_2D,W,ne,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?z&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,Ot.width,Ot.height,Ut,Kt,Ot.data):e.texImage2D(s.TEXTURE_2D,W,ne,Ot.width,Ot.height,0,Ut,Kt,Ot.data)}else if(C.isDataArrayTexture)if(kt){if(qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,ne,St.width,St.height,St.depth),z)if(C.layerUpdates.size>0){const W=Ih(St.width,St.height,C.format,C.type);for(const tt of C.layerUpdates){const Tt=St.data.subarray(tt*W/St.data.BYTES_PER_ELEMENT,(tt+1)*W/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,St.width,St.height,1,Ut,Kt,Tt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ut,Kt,St.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ne,St.width,St.height,St.depth,0,Ut,Kt,St.data);else if(C.isData3DTexture)kt?(qt&&e.texStorage3D(s.TEXTURE_3D,gt,ne,St.width,St.height,St.depth),z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ut,Kt,St.data)):e.texImage3D(s.TEXTURE_3D,0,ne,St.width,St.height,St.depth,0,Ut,Kt,St.data);else if(C.isFramebufferTexture){if(qt)if(kt)e.texStorage2D(s.TEXTURE_2D,gt,ne,St.width,St.height);else{let W=St.width,tt=St.height;for(let Tt=0;Tt<gt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,ne,W,tt,0,Ut,Kt,null),W>>=1,tt>>=1}}else if(wt.length>0){if(kt&&qt){const W=mt(wt[0]);e.texStorage2D(s.TEXTURE_2D,gt,ne,W.width,W.height)}for(let W=0,tt=wt.length;W<tt;W++)Ot=wt[W],kt?z&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,Ut,Kt,Ot):e.texImage2D(s.TEXTURE_2D,W,ne,Ut,Kt,Ot);C.generateMipmaps=!1}else if(kt){if(qt){const W=mt(St);e.texStorage2D(s.TEXTURE_2D,gt,ne,W.width,W.height)}z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ut,Kt,St)}else e.texImage2D(s.TEXTURE_2D,0,ne,Ut,Kt,St);g(C)&&m(et),Zt.__version=ht.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function dt(L,C,H){if(C.image.length!==6)return;const et=Wt(L,C),ft=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+H);const ht=n.get(ft);if(ft.version!==ht.__version||et===!0){e.activeTexture(s.TEXTURE0+H);const Zt=we.getPrimaries(we.workingColorSpace),It=C.colorSpace===Ii?null:we.getPrimaries(C.colorSpace),Yt=C.colorSpace===Ii||Zt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);const Xt=C.isCompressedTexture||C.image[0].isCompressedTexture,St=C.image[0]&&C.image[0].isDataTexture,Ut=[];for(let tt=0;tt<6;tt++)!Xt&&!St?Ut[tt]=v(C.image[tt],!0,i.maxCubemapSize):Ut[tt]=St?C.image[tt].image:C.image[tt],Ut[tt]=Dt(C,Ut[tt]);const Kt=Ut[0],ne=o.convert(C.format,C.colorSpace),Ot=o.convert(C.type),wt=x(C.internalFormat,ne,Ot,C.colorSpace),kt=C.isVideoTexture!==!0,qt=ht.__version===void 0||et===!0,z=ft.dataReady;let gt=_(C,Kt);Rt(s.TEXTURE_CUBE_MAP,C);let W;if(Xt){kt&&qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,wt,Kt.width,Kt.height);for(let tt=0;tt<6;tt++){W=Ut[tt].mipmaps;for(let Tt=0;Tt<W.length;Tt++){const Et=W[Tt];C.format!==In?ne!==null?kt?z&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt,0,0,Et.width,Et.height,ne,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt,wt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt,0,0,Et.width,Et.height,ne,Ot,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt,wt,Et.width,Et.height,0,ne,Ot,Et.data)}}}else{if(W=C.mipmaps,kt&&qt){W.length>0&&gt++;const tt=mt(Ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,wt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(St){kt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ut[tt].width,Ut[tt].height,ne,Ot,Ut[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,wt,Ut[tt].width,Ut[tt].height,0,ne,Ot,Ut[tt].data);for(let Tt=0;Tt<W.length;Tt++){const Vt=W[Tt].image[tt].image;kt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt+1,0,0,Vt.width,Vt.height,ne,Ot,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt+1,wt,Vt.width,Vt.height,0,ne,Ot,Vt.data)}}else{kt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ne,Ot,Ut[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,wt,ne,Ot,Ut[tt]);for(let Tt=0;Tt<W.length;Tt++){const Et=W[Tt];kt?z&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt+1,0,0,ne,Ot,Et.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Tt+1,wt,ne,Ot,Et.image[tt])}}}g(C)&&m(s.TEXTURE_CUBE_MAP),ht.__version=ft.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function V(L,C,H,et,ft,ht){const Zt=o.convert(H.format,H.colorSpace),It=o.convert(H.type),Yt=x(H.internalFormat,Zt,It,H.colorSpace),Xt=n.get(C),St=n.get(H);if(St.__renderTarget=C,!Xt.__hasExternalTextures){const Ut=Math.max(1,C.width>>ht),Kt=Math.max(1,C.height>>ht);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,ht,Yt,Ut,Kt,C.depth,0,Zt,It,null):e.texImage2D(ft,ht,Yt,Ut,Kt,0,Zt,It,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),nt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,ft,St.__webglTexture,0,$(C)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,ft,St.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function J(L,C,H){if(s.bindRenderbuffer(s.RENDERBUFFER,L),C.depthBuffer){const et=C.depthTexture,ft=et&&et.isDepthTexture?et.type:null,ht=y(C.stencilBuffer,ft),Zt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=$(C);nt(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It,ht,C.width,C.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,It,ht,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,ht,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Zt,s.RENDERBUFFER,L)}else{const et=C.textures;for(let ft=0;ft<et.length;ft++){const ht=et[ft],Zt=o.convert(ht.format,ht.colorSpace),It=o.convert(ht.type),Yt=x(ht.internalFormat,Zt,It,ht.colorSpace),Xt=$(C);H&&nt(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,Yt,C.width,C.height):nt(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,Yt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Yt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function at(L,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(C.depthTexture);et.__renderTarget=C,(!et.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),Y(C.depthTexture,0);const ft=et.__webglTexture,ht=$(C);if(C.depthTexture.format===Zs)nt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0);else if(C.depthTexture.format===oo)nt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0,ht):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function xt(L){const C=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){const et=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),et){const ft=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,et.removeEventListener("dispose",ft)};et.addEventListener("dispose",ft),C.__depthDisposeCallback=ft}C.__boundDepthTexture=et}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");at(C.__webglFramebuffer,L)}else if(H){C.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[et]),C.__webglDepthbuffer[et]===void 0)C.__webglDepthbuffer[et]=s.createRenderbuffer(),J(C.__webglDepthbuffer[et],L,!1);else{const ft=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=C.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,ht)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),J(C.__webglDepthbuffer,L,!1);else{const et=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ct(L,C,H){const et=n.get(L);C!==void 0&&V(et.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&xt(L)}function Lt(L){const C=L.texture,H=n.get(L),et=n.get(C);L.addEventListener("dispose",E);const ft=L.textures,ht=L.isWebGLCubeRenderTarget===!0,Zt=ft.length>1;if(Zt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=C.version,r.memory.textures++),ht){H.__webglFramebuffer=[];for(let It=0;It<6;It++)if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer[It]=[];for(let Yt=0;Yt<C.mipmaps.length;Yt++)H.__webglFramebuffer[It][Yt]=s.createFramebuffer()}else H.__webglFramebuffer[It]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer=[];for(let It=0;It<C.mipmaps.length;It++)H.__webglFramebuffer[It]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Zt)for(let It=0,Yt=ft.length;It<Yt;It++){const Xt=n.get(ft[It]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),r.memory.textures++)}if(L.samples>0&&nt(L)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let It=0;It<ft.length;It++){const Yt=ft[It];H.__webglColorRenderbuffer[It]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[It]);const Xt=o.convert(Yt.format,Yt.colorSpace),St=o.convert(Yt.type),Ut=x(Yt.internalFormat,Xt,St,Yt.colorSpace,L.isXRRenderTarget===!0),Kt=$(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,Ut,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,H.__webglColorRenderbuffer[It])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),J(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Rt(s.TEXTURE_CUBE_MAP,C);for(let It=0;It<6;It++)if(C.mipmaps&&C.mipmaps.length>0)for(let Yt=0;Yt<C.mipmaps.length;Yt++)V(H.__webglFramebuffer[It][Yt],L,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+It,Yt);else V(H.__webglFramebuffer[It],L,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);g(C)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let It=0,Yt=ft.length;It<Yt;It++){const Xt=ft[It],St=n.get(Xt);e.bindTexture(s.TEXTURE_2D,St.__webglTexture),Rt(s.TEXTURE_2D,Xt),V(H.__webglFramebuffer,L,Xt,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,0),g(Xt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let It=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(It=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(It,et.__webglTexture),Rt(It,C),C.mipmaps&&C.mipmaps.length>0)for(let Yt=0;Yt<C.mipmaps.length;Yt++)V(H.__webglFramebuffer[Yt],L,C,s.COLOR_ATTACHMENT0,It,Yt);else V(H.__webglFramebuffer,L,C,s.COLOR_ATTACHMENT0,It,0);g(C)&&m(It),e.unbindTexture()}L.depthBuffer&&xt(L)}function it(L){const C=L.textures;for(let H=0,et=C.length;H<et;H++){const ft=C[H];if(g(ft)){const ht=M(L),Zt=n.get(ft).__webglTexture;e.bindTexture(ht,Zt),m(ht),e.unbindTexture()}}}const q=[],R=[];function ct(L){if(L.samples>0){if(nt(L)===!1){const C=L.textures,H=L.width,et=L.height;let ft=s.COLOR_BUFFER_BIT;const ht=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Zt=n.get(L),It=C.length>1;if(It)for(let Yt=0;Yt<C.length;Yt++)e.bindFramebuffer(s.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Yt=0;Yt<C.length;Yt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),It){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Zt.__webglColorRenderbuffer[Yt]);const Xt=n.get(C[Yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,H,et,0,0,H,et,ft,s.NEAREST),l===!0&&(q.length=0,R.length=0,q.push(s.COLOR_ATTACHMENT0+Yt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(q.push(ht),R.push(ht),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,R)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),It)for(let Yt=0;Yt<C.length;Yt++){e.bindFramebuffer(s.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Yt,s.RENDERBUFFER,Zt.__webglColorRenderbuffer[Yt]);const Xt=n.get(C[Yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Zt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Yt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const C=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function $(L){return Math.min(i.maxSamples,L.samples)}function nt(L){const C=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pt(L){const C=r.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function Dt(L,C){const H=L.colorSpace,et=L.format,ft=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==ro&&H!==Ii&&(we.getTransfer(H)===Ce?(et!==In||ft!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),C}function mt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=j,this.setTexture3D=ot,this.setTextureCube=Q,this.rebindTextures=Ct,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=V,this.useMultisampledRTT=nt}function Yv(s,t){function e(n,i=Ii){let o;const r=we.getTransfer(i);if(n===Qn)return s.UNSIGNED_BYTE;if(n===Tc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return s.BYTE;if(n===ed)return s.SHORT;if(n===Vo)return s.UNSIGNED_SHORT;if(n===Sc)return s.INT;if(n===fs)return s.UNSIGNED_INT;if(n===jn)return s.FLOAT;if(n===ho)return s.HALF_FLOAT;if(n===id)return s.ALPHA;if(n===sd)return s.RGB;if(n===In)return s.RGBA;if(n===od)return s.LUMINANCE;if(n===rd)return s.LUMINANCE_ALPHA;if(n===Zs)return s.DEPTH_COMPONENT;if(n===oo)return s.DEPTH_STENCIL;if(n===Ac)return s.RED;if(n===Cc)return s.RED_INTEGER;if(n===ad)return s.RG;if(n===Pc)return s.RG_INTEGER;if(n===Rc)return s.RGBA_INTEGER;if(n===$r||n===Zr||n===jr||n===Jr)if(r===Ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===$r)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===$r)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===zl||n===Ul||n===Nl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Fl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Gl||n===Vl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ol||n===Gl)return r===Ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Vl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hl||n===Wl||n===Xl||n===Yl||n===ql||n===$l||n===Zl||n===jl||n===Jl||n===Kl||n===Ql||n===tc||n===ec||n===nc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Hl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kr||n===ic||n===sc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Kr)return r===Ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ld||n===oc||n===rc||n===ac)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Kr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===so?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const qv={type:"move"};class rl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`;class jv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new cn,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ke({vertexShader:$v,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new N(new _e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jv extends uo{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const v=new jv,g=e.getContextAttributes();let m=null,M=null;const x=[],y=[],_=new ut;let T=null;const E=new Je;E.viewport=new Pe;const A=new Je;A.viewport=new Pe;const b=[E,A],S=new y0;let D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let dt=x[K];return dt===void 0&&(dt=new rl,x[K]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(K){let dt=x[K];return dt===void 0&&(dt=new rl,x[K]=dt),dt.getGripSpace()},this.getHand=function(K){let dt=x[K];return dt===void 0&&(dt=new rl,x[K]=dt),dt.getHandSpace()};function k(K){const dt=y.indexOf(K.inputSource);if(dt===-1)return;const V=x[dt];V!==void 0&&(V.update(K.inputSource,K.frame,c||r),V.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Y);for(let K=0;K<x.length;K++){const dt=y[K];dt!==null&&(y[K]=null,x[K].disconnect(dt))}D=null,F=null,v.reset(),t.setRenderTarget(m),f=null,d=null,u=null,i=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let V=null,J=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=g.stencil?oo:Zs,J=g.stencil?so:fs);const xt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:o};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(xt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Vi(d.textureWidth,d.textureHeight,{format:In,type:Qn,depthTexture:new Sd(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const V={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,V),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Vi(f.framebufferWidth,f.framebufferHeight,{format:In,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Wt.setContext(i),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(K){for(let dt=0;dt<K.removed.length;dt++){const V=K.removed[dt],J=y.indexOf(V);J>=0&&(y[J]=null,x[J].disconnect(V))}for(let dt=0;dt<K.added.length;dt++){const V=K.added[dt];let J=y.indexOf(V);if(J===-1){for(let xt=0;xt<x.length;xt++)if(xt>=y.length){y.push(V),J=xt;break}else if(y[xt]===null){y[xt]=V,J=xt;break}if(J===-1)break}const at=x[J];at&&at.connect(V)}}const j=new P,ot=new P;function Q(K,dt,V){j.setFromMatrixPosition(dt.matrixWorld),ot.setFromMatrixPosition(V.matrixWorld);const J=j.distanceTo(ot),at=dt.projectionMatrix.elements,xt=V.projectionMatrix.elements,Ct=at[14]/(at[10]-1),Lt=at[14]/(at[10]+1),it=(at[9]+1)/at[5],q=(at[9]-1)/at[5],R=(at[8]-1)/at[0],ct=(xt[8]+1)/xt[0],$=Ct*R,nt=Ct*ct,pt=J/(-R+ct),Dt=pt*-R;if(dt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Dt),K.translateZ(pt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),at[10]===-1)K.projectionMatrix.copy(dt.projectionMatrix),K.projectionMatrixInverse.copy(dt.projectionMatrixInverse);else{const mt=Ct+pt,L=Lt+pt,C=$-Dt,H=nt+(J-Dt),et=it*Lt/L*mt,ft=q*Lt/L*mt;K.projectionMatrix.makePerspective(C,H,et,ft,mt,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function yt(K,dt){dt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(dt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let dt=K.near,V=K.far;v.texture!==null&&(v.depthNear>0&&(dt=v.depthNear),v.depthFar>0&&(V=v.depthFar)),S.near=A.near=E.near=dt,S.far=A.far=E.far=V,(D!==S.near||F!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),D=S.near,F=S.far),E.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,S.layers.mask=E.layers.mask|A.layers.mask;const J=K.parent,at=S.cameras;yt(S,J);for(let xt=0;xt<at.length;xt++)yt(at[xt],J);at.length===2?Q(S,E,A):S.projectionMatrix.copy(E.projectionMatrix),_t(K,S,J)};function _t(K,dt,V){V===null?K.matrix.copy(dt.matrixWorld):(K.matrix.copy(V.matrixWorld),K.matrix.invert(),K.matrix.multiply(dt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(dt.projectionMatrix),K.projectionMatrixInverse.copy(dt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ao*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let Mt=null;function Rt(K,dt){if(h=dt.getViewerPose(c||r),p=dt,h!==null){const V=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let J=!1;V.length!==S.cameras.length&&(S.cameras.length=0,J=!0);for(let xt=0;xt<V.length;xt++){const Ct=V[xt];let Lt=null;if(f!==null)Lt=f.getViewport(Ct);else{const q=u.getViewSubImage(d,Ct);Lt=q.viewport,xt===0&&(t.setRenderTargetTextures(M,q.colorTexture,d.ignoreDepthValues?void 0:q.depthStencilTexture),t.setRenderTarget(M))}let it=b[xt];it===void 0&&(it=new Je,it.layers.enable(xt),it.viewport=new Pe,b[xt]=it),it.matrix.fromArray(Ct.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Ct.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),xt===0&&(S.matrix.copy(it.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),J===!0&&S.cameras.push(it)}const at=i.enabledFeatures;if(at&&at.includes("depth-sensing")){const xt=u.getDepthInformation(V[0]);xt&&xt.isValid&&xt.texture&&v.init(t,xt,i.renderState)}}for(let V=0;V<x.length;V++){const J=y[V],at=x[V];J!==null&&at!==void 0&&at.update(J,dt,c||r)}Mt&&Mt(K,dt),dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:dt}),p=null}const Wt=new kd;Wt.setAnimationLoop(Rt),this.setAnimationLoop=function(K){Mt=K},this.dispose=function(){}}}const ns=new bn,Kv=new Te;function Qv(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,vd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,M,x,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(g,m):m.isMeshToonMaterial?(o(g,m),u(g,m)):m.isMeshPhongMaterial?(o(g,m),h(g,m)):m.isMeshStandardMaterial?(o(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(o(g,m),p(g,m)):m.isMeshDepthMaterial?o(g,m):m.isMeshDistanceMaterial?(o(g,m),v(g,m)):m.isMeshNormalMaterial?o(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$e&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$e&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const M=t.get(m),x=M.envMap,y=M.envMapRotation;x&&(g.envMap.value=x,ns.copy(y),ns.x*=-1,ns.y*=-1,ns.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(ns)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ty(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const y=x.program;n.uniformBlockBinding(M,y)}function c(M,x){let y=i[M.id];y===void 0&&(p(M),y=h(M),i[M.id]=y,M.addEventListener("dispose",g));const _=x.program;n.updateUBOMapping(M,_);const T=t.render.frame;o[M.id]!==T&&(d(M),o[M.id]=T)}function h(M){const x=u();M.__bindingPointIndex=x;const y=s.createBuffer(),_=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function u(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=i[M.id],y=M.uniforms,_=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,E=y.length;T<E;T++){const A=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,S=A.length;b<S;b++){const D=A[b];if(f(D,T,b,_)===!0){const F=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let G=0;for(let Y=0;Y<k.length;Y++){const j=k[Y],ot=v(j);typeof j=="number"||typeof j=="boolean"?(D.__data[0]=j,s.bufferSubData(s.UNIFORM_BUFFER,F+G,D.__data)):j.isMatrix3?(D.__data[0]=j.elements[0],D.__data[1]=j.elements[1],D.__data[2]=j.elements[2],D.__data[3]=0,D.__data[4]=j.elements[3],D.__data[5]=j.elements[4],D.__data[6]=j.elements[5],D.__data[7]=0,D.__data[8]=j.elements[6],D.__data[9]=j.elements[7],D.__data[10]=j.elements[8],D.__data[11]=0):(j.toArray(D.__data,G),G+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,x,y,_){const T=M.value,E=x+"_"+y;if(_[E]===void 0)return typeof T=="number"||typeof T=="boolean"?_[E]=T:_[E]=T.clone(),!0;{const A=_[E];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return _[E]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function p(M){const x=M.uniforms;let y=0;const _=16;for(let E=0,A=x.length;E<A;E++){const b=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,D=b.length;S<D;S++){const F=b[S],k=Array.isArray(F.value)?F.value:[F.value];for(let G=0,Y=k.length;G<Y;G++){const j=k[G],ot=v(j),Q=y%_,yt=Q%ot.boundary,_t=Q+yt;y+=yt,_t!==0&&_-_t<ot.storage&&(y+=_-_t),F.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=ot.storage}}}const T=y%_;return T>0&&(y+=_-T),M.__size=y,M.__cache={},this}function v(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const y=r.indexOf(x.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete o[x.id]}function m(){for(const M in i)s.deleteBuffer(i[M]);r=[],i={},o={}}return{bind:l,update:c,dispose:m}}class ey{constructor(t={}){const{canvas:e=ip(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this.toneMapping=zi,this.toneMappingExposure=1;const y=this;let _=!1,T=0,E=0,A=null,b=-1,S=null;const D=new Pe,F=new Pe;let k=null;const G=new Ft(0);let Y=0,j=e.width,ot=e.height,Q=1,yt=null,_t=null;const Mt=new Pe(0,0,j,ot),Rt=new Pe(0,0,j,ot);let Wt=!1;const K=new Ic;let dt=!1,V=!1;this.transmissionResolutionScale=1;const J=new Te,at=new Te,xt=new P,Ct=new Pe,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function q(){return A===null?Q:1}let R=n;function ct(w,I){return e.getContext(w,I)}try{const w={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_c}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),R===null){const I="webgl2";if(R=ct(I,w),R===null)throw ct(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $,nt,pt,Dt,mt,L,C,H,et,ft,ht,Zt,It,Yt,Xt,St,Ut,Kt,ne,Ot,wt,kt,qt,z;function gt(){$=new h1(R),$.init(),kt=new Yv(R,$),nt=new s1(R,$,t,kt),pt=new Wv(R,$),nt.reverseDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),Dt=new f1(R),mt=new Lv,L=new Xv(R,$,pt,mt,nt,kt,Dt),C=new r1(y),H=new c1(y),et=new M0(R),qt=new n1(R,et),ft=new u1(R,et,Dt,qt),ht=new m1(R,ft,et,Dt),ne=new p1(R,nt,L),St=new o1(mt),Zt=new Rv(y,C,H,$,nt,qt,St),It=new Qv(y,mt),Yt=new Iv,Xt=new Nv($),Kt=new e1(y,C,H,pt,ht,f,l),Ut=new Vv(y,ht,nt),z=new ty(R,Dt,nt,pt),Ot=new i1(R,$,Dt),wt=new d1(R,$,Dt),Dt.programs=Zt.programs,y.capabilities=nt,y.extensions=$,y.properties=mt,y.renderLists=Yt,y.shadowMap=Ut,y.state=pt,y.info=Dt}gt();const W=new Jv(y,R);this.xr=W,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const w=$.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=$.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(j,ot,!1))},this.getSize=function(w){return w.set(j,ot)},this.setSize=function(w,I,O=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=w,ot=I,e.width=Math.floor(w*Q),e.height=Math.floor(I*Q),O===!0&&(e.style.width=w+"px",e.style.height=I+"px"),this.setViewport(0,0,w,I)},this.getDrawingBufferSize=function(w){return w.set(j*Q,ot*Q).floor()},this.setDrawingBufferSize=function(w,I,O){j=w,ot=I,Q=O,e.width=Math.floor(w*O),e.height=Math.floor(I*O),this.setViewport(0,0,w,I)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(Mt)},this.setViewport=function(w,I,O,U){w.isVector4?Mt.set(w.x,w.y,w.z,w.w):Mt.set(w,I,O,U),pt.viewport(D.copy(Mt).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(Rt)},this.setScissor=function(w,I,O,U){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,I,O,U),pt.scissor(F.copy(Rt).multiplyScalar(Q).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){pt.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){yt=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor.apply(Kt,arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha.apply(Kt,arguments)},this.clear=function(w=!0,I=!0,O=!0){let U=0;if(w){let B=!1;if(A!==null){const st=A.texture.format;B=st===Rc||st===Pc||st===Cc}if(B){const st=A.texture.type,lt=st===Qn||st===fs||st===Vo||st===so||st===Tc||st===Ec,Pt=Kt.getClearColor(),vt=Kt.getClearAlpha(),Gt=Pt.r,Jt=Pt.g,$t=Pt.b;lt?(p[0]=Gt,p[1]=Jt,p[2]=$t,p[3]=vt,R.clearBufferuiv(R.COLOR,0,p)):(v[0]=Gt,v[1]=Jt,v[2]=$t,v[3]=vt,R.clearBufferiv(R.COLOR,0,v))}else U|=R.COLOR_BUFFER_BIT}I&&(U|=R.DEPTH_BUFFER_BIT),O&&(U|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Kt.dispose(),Yt.dispose(),Xt.dispose(),mt.dispose(),C.dispose(),H.dispose(),ht.dispose(),qt.dispose(),z.dispose(),Zt.dispose(),W.dispose(),W.removeEventListener("sessionstart",ii),W.removeEventListener("sessionend",Fn),zn.stop()};function tt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const w=Dt.autoReset,I=Ut.enabled,O=Ut.autoUpdate,U=Ut.needsUpdate,B=Ut.type;gt(),Dt.autoReset=w,Ut.enabled=I,Ut.autoUpdate=O,Ut.needsUpdate=U,Ut.type=B}function Et(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Vt(w){const I=w.target;I.removeEventListener("dispose",Vt),ae(I)}function ae(w){de(w),mt.remove(w)}function de(w){const I=mt.get(w).programs;I!==void 0&&(I.forEach(function(O){Zt.releaseProgram(O)}),w.isShaderMaterial&&Zt.releaseShaderCache(w))}this.renderBufferDirect=function(w,I,O,U,B,st){I===null&&(I=Lt);const lt=B.isMesh&&B.matrixWorld.determinant()<0,Pt=bs(w,I,O,U,B);pt.setMaterial(U,lt);let vt=O.index,Gt=1;if(U.wireframe===!0){if(vt=ft.getWireframeAttribute(O),vt===void 0)return;Gt=2}const Jt=O.drawRange,$t=O.attributes.position;let ie=Jt.start*Gt,Qt=(Jt.start+Jt.count)*Gt;st!==null&&(ie=Math.max(ie,st.start*Gt),Qt=Math.min(Qt,(st.start+st.count)*Gt)),vt!==null?(ie=Math.max(ie,0),Qt=Math.min(Qt,vt.count)):$t!=null&&(ie=Math.max(ie,0),Qt=Math.min(Qt,$t.count));const re=Qt-ie;if(re<0||re===1/0)return;qt.setup(B,U,Pt,O,vt);let le,se=Ot;if(vt!==null&&(le=et.get(vt),se=wt,se.setIndex(le)),B.isMesh)U.wireframe===!0?(pt.setLineWidth(U.wireframeLinewidth*q()),se.setMode(R.LINES)):se.setMode(R.TRIANGLES);else if(B.isLine){let Nt=U.linewidth;Nt===void 0&&(Nt=1),pt.setLineWidth(Nt*q()),B.isLineSegments?se.setMode(R.LINES):B.isLineLoop?se.setMode(R.LINE_LOOP):se.setMode(R.LINE_STRIP)}else B.isPoints?se.setMode(R.POINTS):B.isSprite&&se.setMode(R.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)se.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if($.get("WEBGL_multi_draw"))se.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Nt=B._multiDrawStarts,ye=B._multiDrawCounts,te=B._multiDrawCount,Fe=vt?et.get(vt).bytesPerElement:1,An=mt.get(U).currentProgram.getUniforms();for(let Ze=0;Ze<te;Ze++)An.setValue(R,"_gl_DrawID",Ze),se.render(Nt[Ze]/Fe,ye[Ze])}else if(B.isInstancedMesh)se.renderInstances(ie,re,B.count);else if(O.isInstancedBufferGeometry){const Nt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ye=Math.min(O.instanceCount,Nt);se.renderInstances(ie,re,ye)}else se.render(ie,re)};function ce(w,I,O){w.transparent===!0&&w.side===xe&&w.forceSinglePass===!1?(w.side=$e,w.needsUpdate=!0,Zi(w,I,O),w.side=Kn,w.needsUpdate=!0,Zi(w,I,O),w.side=xe):Zi(w,I,O)}this.compile=function(w,I,O=null){O===null&&(O=w),m=Xt.get(O),m.init(I),x.push(m),O.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),w!==O&&w.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const U=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const st=B.material;if(st)if(Array.isArray(st))for(let lt=0;lt<st.length;lt++){const Pt=st[lt];ce(Pt,O,B),U.add(Pt)}else ce(st,O,B),U.add(st)}),x.pop(),m=null,U},this.compileAsync=function(w,I,O=null){const U=this.compile(w,I,O);return new Promise(B=>{function st(){if(U.forEach(function(lt){mt.get(lt).currentProgram.isReady()&&U.delete(lt)}),U.size===0){B(w);return}setTimeout(st,10)}$.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let De=null;function Ve(w){De&&De(w)}function ii(){zn.stop()}function Fn(){zn.start()}const zn=new kd;zn.setAnimationLoop(Ve),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(w){De=w,W.setAnimationLoop(w),w===null?zn.stop():zn.start()},W.addEventListener("sessionstart",ii),W.addEventListener("sessionend",Fn),this.render=function(w,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(I),I=W.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,I,A),m=Xt.get(w,x.length),m.init(I),x.push(m),at.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),K.setFromProjectionMatrix(at),V=this.localClippingEnabled,dt=St.init(this.clippingPlanes,V),g=Yt.get(w,M.length),g.init(),M.push(g),W.enabled===!0&&W.isPresenting===!0){const st=y.xr.getDepthSensingMesh();st!==null&&po(st,I,-1/0,y.sortObjects)}po(w,I,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(yt,_t),it=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,it&&Kt.addToRenderList(g,w),this.info.render.frame++,dt===!0&&St.beginShadows();const O=m.state.shadowsArray;Ut.render(O,w,I),dt===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();const U=g.opaque,B=g.transmissive;if(m.setupLights(),I.isArrayCamera){const st=I.cameras;if(B.length>0)for(let lt=0,Pt=st.length;lt<Pt;lt++){const vt=st[lt];mo(U,B,w,vt)}it&&Kt.render(w);for(let lt=0,Pt=st.length;lt<Pt;lt++){const vt=st[lt];or(g,w,vt,vt.viewport)}}else B.length>0&&mo(U,B,w,I),it&&Kt.render(w),or(g,w,I);A!==null&&E===0&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(y,w,I),qt.resetDefaultState(),b=-1,S=null,x.pop(),x.length>0?(m=x[x.length-1],dt===!0&&St.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function po(w,I,O,U){if(w.visible===!1)return;if(w.layers.test(I.layers)){if(w.isGroup)O=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(I);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){U&&Ct.setFromMatrixPosition(w.matrixWorld).applyMatrix4(at);const lt=ht.update(w),Pt=w.material;Pt.visible&&g.push(w,lt,Pt,O,Ct.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){const lt=ht.update(w),Pt=w.material;if(U&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ct.copy(w.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ct.copy(lt.boundingSphere.center)),Ct.applyMatrix4(w.matrixWorld).applyMatrix4(at)),Array.isArray(Pt)){const vt=lt.groups;for(let Gt=0,Jt=vt.length;Gt<Jt;Gt++){const $t=vt[Gt],ie=Pt[$t.materialIndex];ie&&ie.visible&&g.push(w,lt,ie,O,Ct.z,$t)}}else Pt.visible&&g.push(w,lt,Pt,O,Ct.z,null)}}const st=w.children;for(let lt=0,Pt=st.length;lt<Pt;lt++)po(st[lt],I,O,U)}function or(w,I,O,U){const B=w.opaque,st=w.transmissive,lt=w.transparent;m.setupLightsView(O),dt===!0&&St.setGlobalState(y.clippingPlanes,O),U&&pt.viewport(D.copy(U)),B.length>0&&Yn(B,I,O),st.length>0&&Yn(st,I,O),lt.length>0&&Yn(lt,I,O),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function mo(w,I,O,U){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[U.id]===void 0&&(m.state.transmissionRenderTarget[U.id]=new Vi(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?ho:Qn,minFilter:cs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const st=m.state.transmissionRenderTarget[U.id],lt=U.viewport||D;st.setSize(lt.z*y.transmissionResolutionScale,lt.w*y.transmissionResolutionScale);const Pt=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor(G),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),it&&Kt.render(O);const vt=y.toneMapping;y.toneMapping=zi;const Gt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),m.setupLightsView(U),dt===!0&&St.setGlobalState(y.clippingPlanes,U),Yn(w,O,U),L.updateMultisampleRenderTarget(st),L.updateRenderTargetMipmap(st),$.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let $t=0,ie=I.length;$t<ie;$t++){const Qt=I[$t],re=Qt.object,le=Qt.geometry,se=Qt.material,Nt=Qt.group;if(se.side===xe&&re.layers.test(U.layers)){const ye=se.side;se.side=$e,se.needsUpdate=!0,Ms(re,O,U,le,se,Nt),se.side=ye,se.needsUpdate=!0,Jt=!0}}Jt===!0&&(L.updateMultisampleRenderTarget(st),L.updateRenderTargetMipmap(st))}y.setRenderTarget(Pt),y.setClearColor(G,Y),Gt!==void 0&&(U.viewport=Gt),y.toneMapping=vt}function Yn(w,I,O){const U=I.isScene===!0?I.overrideMaterial:null;for(let B=0,st=w.length;B<st;B++){const lt=w[B],Pt=lt.object,vt=lt.geometry,Gt=U===null?lt.material:U,Jt=lt.group;Pt.layers.test(O.layers)&&Ms(Pt,I,O,vt,Gt,Jt)}}function Ms(w,I,O,U,B,st){w.onBeforeRender(y,I,O,U,B,st),w.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(y,I,O,U,w,st),B.transparent===!0&&B.side===xe&&B.forceSinglePass===!1?(B.side=$e,B.needsUpdate=!0,y.renderBufferDirect(O,I,U,B,w,st),B.side=Kn,B.needsUpdate=!0,y.renderBufferDirect(O,I,U,B,w,st),B.side=xe):y.renderBufferDirect(O,I,U,B,w,st),w.onAfterRender(y,I,O,U,B,st)}function Zi(w,I,O){I.isScene!==!0&&(I=Lt);const U=mt.get(w),B=m.state.lights,st=m.state.shadowsArray,lt=B.state.version,Pt=Zt.getParameters(w,B.state,st,I,O),vt=Zt.getProgramCacheKey(Pt);let Gt=U.programs;U.environment=w.isMeshStandardMaterial?I.environment:null,U.fog=I.fog,U.envMap=(w.isMeshStandardMaterial?H:C).get(w.envMap||U.environment),U.envMapRotation=U.environment!==null&&w.envMap===null?I.environmentRotation:w.envMapRotation,Gt===void 0&&(w.addEventListener("dispose",Vt),Gt=new Map,U.programs=Gt);let Jt=Gt.get(vt);if(Jt!==void 0){if(U.currentProgram===Jt&&U.lightsStateVersion===lt)return vo(w,Pt),Jt}else Pt.uniforms=Zt.getUniforms(w),w.onBeforeCompile(Pt,y),Jt=Zt.acquireProgram(Pt,vt),Gt.set(vt,Jt),U.uniforms=Pt.uniforms;const $t=U.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($t.clippingPlanes=St.uniform),vo(w,Pt),U.needsLights=ar(w),U.lightsStateVersion=lt,U.needsLights&&($t.ambientLightColor.value=B.state.ambient,$t.lightProbe.value=B.state.probe,$t.directionalLights.value=B.state.directional,$t.directionalLightShadows.value=B.state.directionalShadow,$t.spotLights.value=B.state.spot,$t.spotLightShadows.value=B.state.spotShadow,$t.rectAreaLights.value=B.state.rectArea,$t.ltc_1.value=B.state.rectAreaLTC1,$t.ltc_2.value=B.state.rectAreaLTC2,$t.pointLights.value=B.state.point,$t.pointLightShadows.value=B.state.pointShadow,$t.hemisphereLights.value=B.state.hemi,$t.directionalShadowMap.value=B.state.directionalShadowMap,$t.directionalShadowMatrix.value=B.state.directionalShadowMatrix,$t.spotShadowMap.value=B.state.spotShadowMap,$t.spotLightMatrix.value=B.state.spotLightMatrix,$t.spotLightMap.value=B.state.spotLightMap,$t.pointShadowMap.value=B.state.pointShadowMap,$t.pointShadowMatrix.value=B.state.pointShadowMatrix),U.currentProgram=Jt,U.uniformsList=null,Jt}function go(w){if(w.uniformsList===null){const I=w.currentProgram.getUniforms();w.uniformsList=Qr.seqWithValue(I.seq,w.uniforms)}return w.uniformsList}function vo(w,I){const O=mt.get(w);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function bs(w,I,O,U,B){I.isScene!==!0&&(I=Lt),L.resetTextureUnits();const st=I.fog,lt=U.isMeshStandardMaterial?I.environment:null,Pt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ro,vt=(U.isMeshStandardMaterial?H:C).get(U.envMap||lt),Gt=U.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Jt=!!O.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),$t=!!O.morphAttributes.position,ie=!!O.morphAttributes.normal,Qt=!!O.morphAttributes.color;let re=zi;U.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(re=y.toneMapping);const le=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,se=le!==void 0?le.length:0,Nt=mt.get(U),ye=m.state.lights;if(dt===!0&&(V===!0||w!==S)){const un=w===S&&U.id===b;St.setState(U,w,un)}let te=!1;U.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==ye.state.version||Nt.outputColorSpace!==Pt||B.isBatchedMesh&&Nt.batching===!1||!B.isBatchedMesh&&Nt.batching===!0||B.isBatchedMesh&&Nt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Nt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Nt.instancing===!1||!B.isInstancedMesh&&Nt.instancing===!0||B.isSkinnedMesh&&Nt.skinning===!1||!B.isSkinnedMesh&&Nt.skinning===!0||B.isInstancedMesh&&Nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Nt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Nt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Nt.instancingMorph===!1&&B.morphTexture!==null||Nt.envMap!==vt||U.fog===!0&&Nt.fog!==st||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==St.numPlanes||Nt.numIntersection!==St.numIntersection)||Nt.vertexAlphas!==Gt||Nt.vertexTangents!==Jt||Nt.morphTargets!==$t||Nt.morphNormals!==ie||Nt.morphColors!==Qt||Nt.toneMapping!==re||Nt.morphTargetsCount!==se)&&(te=!0):(te=!0,Nt.__version=U.version);let Fe=Nt.currentProgram;te===!0&&(Fe=Zi(U,I,B));let An=!1,Ze=!1,si=!1;const Le=Fe.getUniforms(),vn=Nt.uniforms;if(pt.useProgram(Fe.program)&&(An=!0,Ze=!0,si=!0),U.id!==b&&(b=U.id,Ze=!0),An||S!==w){pt.buffers.depth.getReversed()?(J.copy(w.projectionMatrix),op(J),rp(J),Le.setValue(R,"projectionMatrix",J)):Le.setValue(R,"projectionMatrix",w.projectionMatrix),Le.setValue(R,"viewMatrix",w.matrixWorldInverse);const xn=Le.map.cameraPosition;xn!==void 0&&xn.setValue(R,xt.setFromMatrixPosition(w.matrixWorld)),nt.logarithmicDepthBuffer&&Le.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Le.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Ze=!0,si=!0)}if(B.isSkinnedMesh){Le.setOptional(R,B,"bindMatrix"),Le.setOptional(R,B,"bindMatrixInverse");const un=B.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Le.setValue(R,"boneTexture",un.boneTexture,L))}B.isBatchedMesh&&(Le.setOptional(R,B,"batchingTexture"),Le.setValue(R,"batchingTexture",B._matricesTexture,L),Le.setOptional(R,B,"batchingIdTexture"),Le.setValue(R,"batchingIdTexture",B._indirectTexture,L),Le.setOptional(R,B,"batchingColorTexture"),B._colorsTexture!==null&&Le.setValue(R,"batchingColorTexture",B._colorsTexture,L));const yn=O.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ne.update(B,O,Fe),(Ze||Nt.receiveShadow!==B.receiveShadow)&&(Nt.receiveShadow=B.receiveShadow,Le.setValue(R,"receiveShadow",B.receiveShadow)),U.isMeshGouraudMaterial&&U.envMap!==null&&(vn.envMap.value=vt,vn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),U.isMeshStandardMaterial&&U.envMap===null&&I.environment!==null&&(vn.envMapIntensity.value=I.environmentIntensity),Ze&&(Le.setValue(R,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&rr(vn,si),st&&U.fog===!0&&It.refreshFogUniforms(vn,st),It.refreshMaterialUniforms(vn,U,Q,ot,m.state.transmissionRenderTarget[w.id]),Qr.upload(R,go(Nt),vn,L)),U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Qr.upload(R,go(Nt),vn,L),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Le.setValue(R,"center",B.center),Le.setValue(R,"modelViewMatrix",B.modelViewMatrix),Le.setValue(R,"normalMatrix",B.normalMatrix),Le.setValue(R,"modelMatrix",B.matrixWorld),U.isShaderMaterial||U.isRawShaderMaterial){const un=U.uniformsGroups;for(let xn=0,Sa=un.length;xn<Sa;xn++){const ji=un[xn];z.update(ji,Fe),z.bind(ji,Fe)}}return Fe}function rr(w,I){w.ambientLightColor.needsUpdate=I,w.lightProbe.needsUpdate=I,w.directionalLights.needsUpdate=I,w.directionalLightShadows.needsUpdate=I,w.pointLights.needsUpdate=I,w.pointLightShadows.needsUpdate=I,w.spotLights.needsUpdate=I,w.spotLightShadows.needsUpdate=I,w.rectAreaLights.needsUpdate=I,w.hemisphereLights.needsUpdate=I}function ar(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,I,O){mt.get(w.texture).__webglTexture=I,mt.get(w.depthTexture).__webglTexture=O;const U=mt.get(w);U.__hasExternalTextures=!0,U.__autoAllocateDepthBuffer=O===void 0,U.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),U.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,I){const O=mt.get(w);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0};const Z=R.createFramebuffer();this.setRenderTarget=function(w,I=0,O=0){A=w,T=I,E=O;let U=!0,B=null,st=!1,lt=!1;if(w){const vt=mt.get(w);if(vt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(R.FRAMEBUFFER,null),U=!1;else if(vt.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(vt.__hasExternalTextures)L.rebindTextures(w,mt.get(w.texture).__webglTexture,mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const $t=w.depthTexture;if(vt.__boundDepthTexture!==$t){if($t!==null&&mt.has($t)&&(w.width!==$t.image.width||w.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}const Gt=w.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(lt=!0);const Jt=mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Jt[I])?B=Jt[I][O]:B=Jt[I],st=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?B=mt.get(w).__webglMultisampledFramebuffer:Array.isArray(Jt)?B=Jt[O]:B=Jt,D.copy(w.viewport),F.copy(w.scissor),k=w.scissorTest}else D.copy(Mt).multiplyScalar(Q).floor(),F.copy(Rt).multiplyScalar(Q).floor(),k=Wt;if(O!==0&&(B=Z),pt.bindFramebuffer(R.FRAMEBUFFER,B)&&U&&pt.drawBuffers(w,B),pt.viewport(D),pt.scissor(F),pt.setScissorTest(k),st){const vt=mt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+I,vt.__webglTexture,O)}else if(lt){const vt=mt.get(w.texture),Gt=I;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,vt.__webglTexture,O,Gt)}else if(w!==null&&O!==0){const vt=mt.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,vt.__webglTexture,O)}b=-1},this.readRenderTargetPixels=function(w,I,O,U,B,st,lt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(Pt=Pt[lt]),Pt){pt.bindFramebuffer(R.FRAMEBUFFER,Pt);try{const vt=w.texture,Gt=vt.format,Jt=vt.type;if(!nt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=w.width-U&&O>=0&&O<=w.height-B&&R.readPixels(I,O,U,B,kt.convert(Gt),kt.convert(Jt),st)}finally{const vt=A!==null?mt.get(A).__webglFramebuffer:null;pt.bindFramebuffer(R.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(w,I,O,U,B,st,lt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(Pt=Pt[lt]),Pt){const vt=w.texture,Gt=vt.format,Jt=vt.type;if(!nt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=w.width-U&&O>=0&&O<=w.height-B){pt.bindFramebuffer(R.FRAMEBUFFER,Pt);const $t=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,$t),R.bufferData(R.PIXEL_PACK_BUFFER,st.byteLength,R.STREAM_READ),R.readPixels(I,O,U,B,kt.convert(Gt),kt.convert(Jt),0);const ie=A!==null?mt.get(A).__webglFramebuffer:null;pt.bindFramebuffer(R.FRAMEBUFFER,ie);const Qt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await sp(R,Qt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,$t),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,st),R.deleteBuffer($t),R.deleteSync(Qt),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,I=null,O=0){w.isTexture!==!0&&(Ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,w=arguments[1]);const U=Math.pow(2,-O),B=Math.floor(w.image.width*U),st=Math.floor(w.image.height*U),lt=I!==null?I.x:0,Pt=I!==null?I.y:0;L.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,O,0,0,lt,Pt,B,st),pt.unbindTexture()};const zt=R.createFramebuffer(),rt=R.createFramebuffer();this.copyTextureToTexture=function(w,I,O=null,U=null,B=0,st=null){w.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1],I=arguments[2],st=arguments[3]||0,O=null),st===null&&(B!==0?(Ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=B,B=0):st=0);let lt,Pt,vt,Gt,Jt,$t,ie,Qt,re;const le=w.isCompressedTexture?w.mipmaps[st]:w.image;if(O!==null)lt=O.max.x-O.min.x,Pt=O.max.y-O.min.y,vt=O.isBox3?O.max.z-O.min.z:1,Gt=O.min.x,Jt=O.min.y,$t=O.isBox3?O.min.z:0;else{const yn=Math.pow(2,-B);lt=Math.floor(le.width*yn),Pt=Math.floor(le.height*yn),w.isDataArrayTexture?vt=le.depth:w.isData3DTexture?vt=Math.floor(le.depth*yn):vt=1,Gt=0,Jt=0,$t=0}U!==null?(ie=U.x,Qt=U.y,re=U.z):(ie=0,Qt=0,re=0);const se=kt.convert(I.format),Nt=kt.convert(I.type);let ye;I.isData3DTexture?(L.setTexture3D(I,0),ye=R.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(L.setTexture2DArray(I,0),ye=R.TEXTURE_2D_ARRAY):(L.setTexture2D(I,0),ye=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,I.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,I.unpackAlignment);const te=R.getParameter(R.UNPACK_ROW_LENGTH),Fe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),An=R.getParameter(R.UNPACK_SKIP_PIXELS),Ze=R.getParameter(R.UNPACK_SKIP_ROWS),si=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,le.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,le.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Gt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Jt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,$t);const Le=w.isDataArrayTexture||w.isData3DTexture,vn=I.isDataArrayTexture||I.isData3DTexture;if(w.isDepthTexture){const yn=mt.get(w),un=mt.get(I),xn=mt.get(yn.__renderTarget),Sa=mt.get(un.__renderTarget);pt.bindFramebuffer(R.READ_FRAMEBUFFER,xn.__webglFramebuffer),pt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Sa.__webglFramebuffer);for(let ji=0;ji<vt;ji++)Le&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mt.get(w).__webglTexture,B,$t+ji),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,mt.get(I).__webglTexture,st,re+ji)),R.blitFramebuffer(Gt,Jt,lt,Pt,ie,Qt,lt,Pt,R.DEPTH_BUFFER_BIT,R.NEAREST);pt.bindFramebuffer(R.READ_FRAMEBUFFER,null),pt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(B!==0||w.isRenderTargetTexture||mt.has(w)){const yn=mt.get(w),un=mt.get(I);pt.bindFramebuffer(R.READ_FRAMEBUFFER,zt),pt.bindFramebuffer(R.DRAW_FRAMEBUFFER,rt);for(let xn=0;xn<vt;xn++)Le?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yn.__webglTexture,B,$t+xn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,yn.__webglTexture,B),vn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,un.__webglTexture,st,re+xn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,un.__webglTexture,st),B!==0?R.blitFramebuffer(Gt,Jt,lt,Pt,ie,Qt,lt,Pt,R.COLOR_BUFFER_BIT,R.NEAREST):vn?R.copyTexSubImage3D(ye,st,ie,Qt,re+xn,Gt,Jt,lt,Pt):R.copyTexSubImage2D(ye,st,ie,Qt,Gt,Jt,lt,Pt);pt.bindFramebuffer(R.READ_FRAMEBUFFER,null),pt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else vn?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(ye,st,ie,Qt,re,lt,Pt,vt,se,Nt,le.data):I.isCompressedArrayTexture?R.compressedTexSubImage3D(ye,st,ie,Qt,re,lt,Pt,vt,se,le.data):R.texSubImage3D(ye,st,ie,Qt,re,lt,Pt,vt,se,Nt,le):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,st,ie,Qt,lt,Pt,se,Nt,le.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,st,ie,Qt,le.width,le.height,se,le.data):R.texSubImage2D(R.TEXTURE_2D,st,ie,Qt,lt,Pt,se,Nt,le);R.pixelStorei(R.UNPACK_ROW_LENGTH,te),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Fe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,An),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,si),st===0&&I.generateMipmaps&&R.generateMipmap(ye),pt.unbindTexture()},this.copyTextureToTexture3D=function(w,I,O=null,U=null,B=0){return w.isTexture!==!0&&(Ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,U=arguments[1]||null,w=arguments[2],I=arguments[3],B=arguments[4]||0),Ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,I,O,U,B)},this.initRenderTarget=function(w){mt.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),pt.unbindTexture()},this.resetState=function(){T=0,E=0,A=null,pt.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}const iu=3,Ks=10.6,hs=7.4,is=.16,sn=1.98,je=1.66,ny=.42,su=.34,iy=-.34,qs=[{day:1,col:0,row:0,title:"The Ember Sanctuary",subtitle:"Survivor Flame Puzzle",hasWorld:!0,cardColor:"#7a251c",cardAccent:"#f2b857",portalPrimary:"#ff7a1c",portalSecondary:"#ffd166",portalDeep:"#240b08",motif:"flame",flapLabel:"EMBER PUZZLE",flapBackLabel:"STEP THROUGH THE FLAME",seed:101},{day:3,col:1,row:0,title:"Word Tower Stage",subtitle:"3D Block Stacking Challenge",hasWorld:!0,cardColor:"#372654",cardAccent:"#f2ce85",portalPrimary:"#f2b857",portalSecondary:"#ffeab5",portalDeep:"#120b24",motif:"blocks",flapLabel:"WORD STACK",flapBackLabel:"BUILD THE TOWERS",seed:303},{day:5,col:2,row:0,title:"Foot-Balance Beam",subtitle:"Survivor 2-Player Beam Relay",hasWorld:!0,cardColor:"#1f4e52",cardAccent:"#f4ca7d",portalPrimary:"#f29b4b",portalSecondary:"#ffe5a8",portalDeep:"#10282c",motif:"balance",flapLabel:"BEAM RELAY",flapBackLabel:"STEP ONTO THE BEAM",seed:505},{day:7,col:3,row:0,title:"Fiji Jungle",subtitle:"Sunlit Foraging Adventure",hasWorld:!0,cardColor:"#194d3e",cardAccent:"#f2d07e",portalPrimary:"#ffd166",portalSecondary:"#b9f5d8",portalDeep:"#0a261f",motif:"palm",flapLabel:"FIJI JUNGLE",flapBackLabel:"STEP INTO THE SUNLIGHT",seed:707},{day:9,col:0,row:1,title:"Day 9 Portal",subtitle:"Crystalline frost is still forming inside…",hasWorld:!1,cardColor:"#264059",cardAccent:"#d7e3ee",portalPrimary:"#7ec8e3",portalSecondary:"#e8f9ff",portalDeep:"#0a1724",motif:"snowflake",seed:909},{day:11,col:1,row:1,title:"Day 11 Portal",subtitle:"Warm paper lanterns flicker in the distance…",hasWorld:!1,cardColor:"#6b4222",cardAccent:"#f2ce85",portalPrimary:"#f5a623",portalSecondary:"#ffe8a3",portalDeep:"#211306",motif:"lantern",seed:1111},{day:13,col:2,row:1,title:"Day 13 Portal",subtitle:"Echoes of snowy peaks drift from within…",hasWorld:!1,cardColor:"#2a3d45",cardAccent:"#dcc79c",portalPrimary:"#5eaaa8",portalSecondary:"#d8f3dc",portalDeep:"#0a161a",motif:"mountain",seed:1313},{day:15,col:3,row:1,title:"Day 15 Portal",subtitle:"Golden constellations wait to be charted…",hasWorld:!1,cardColor:"#4f283a",cardAccent:"#ecc892",portalPrimary:"#e06d94",portalSecondary:"#ffd6e5",portalDeep:"#1f0b15",motif:"star",seed:1515},{day:17,col:0,row:2,title:"Day 17 Portal",subtitle:"Soft winds rustle through an unwritten realm…",hasWorld:!1,cardColor:"#2f4b3e",cardAccent:"#e6ca8d",portalPrimary:"#70c1b3",portalSecondary:"#dcfaf4",portalDeep:"#0b1c17",motif:"feather",seed:1717},{day:19,col:1,row:2,title:"Day 19 Portal",subtitle:"Shifting sands of time gleam softly here…",hasWorld:!1,cardColor:"#5c3b28",cardAccent:"#e8c487",portalPrimary:"#e88d67",portalSecondary:"#ffdfc9",portalDeep:"#1f100a",motif:"hourglass",seed:1919},{day:21,col:2,row:2,title:"Day 21 Portal",subtitle:"Ribbons of northern light shimmer beyond…",hasWorld:!1,cardColor:"#1d474a",cardAccent:"#d6e3be",portalPrimary:"#2ec4b6",portalSecondary:"#cbf3f0",portalDeep:"#061a1c",motif:"aurora",seed:2121},{day:23,col:3,row:2,title:"Day 23 Portal",subtitle:"The grand solstice surprise awaits…",hasWorld:!1,cardColor:"#661f2b",cardAccent:"#f5d284",portalPrimary:"#f7b801",portalSecondary:"#fff1b5",portalDeep:"#24090f",motif:"crown",seed:2323}],Nd=new Set(qs.map(s=>s.day));function ta(s,t){const e=iu*je+(iu-1)*su,n=-9.18/2+sn/2+s*(sn+ny),i=e/2-je/2-t*(je+su)+iy;return{x:n,y:i}}function ba(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Gc(s,t,e,n,i=.045){const o=ba(n);for(let r=0;r<t*e/140;r++){const a=o()*t,l=o()*e,c=.5+o()*1.4,h=o()>.5;s.fillStyle=h?`rgba(255, 248, 232, ${i*(.4+o()*.8)})`:`rgba(10, 12, 14, ${i*(.4+o()*.8)})`,s.fillRect(a,l,c,c)}s.lineWidth=.7;for(let r=0;r<t*e/2600;r++){const a=o()*t,l=o()*e,c=4+o()*11,h=o()*Math.PI*2;s.strokeStyle=o()>.45?`rgba(255, 245, 224, ${i*.65})`:`rgba(20, 16, 12, ${i*.55})`,s.beginPath(),s.moveTo(a,l),s.lineTo(a+Math.cos(h)*c,l+Math.sin(h)*c),s.stroke()}}function sy(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=ba(88421);e.fillStyle="#808080",e.fillRect(0,0,512,512);for(let o=0;o<16e3;o++){const r=n()*512,a=n()*512,l=Math.floor(96+n()*64);e.fillStyle=`rgb(${l},${l},${l})`,e.fillRect(r,a,1+n()*2,1+n()*2)}e.lineWidth=.9;for(let o=0;o<480;o++){const r=n()*512,a=n()*512,l=6+n()*16,c=n()*Math.PI*2,h=n()>.5?168:88;e.strokeStyle=`rgba(${h},${h},${h},0.45)`,e.beginPath(),e.moveTo(r,a),e.lineTo(r+Math.cos(c)*l,a+Math.sin(c)*l),e.stroke()}const i=new me(t);return i.wrapS=Re,i.wrapT=Re,i.needsUpdate=!0,i}function Od(s,t,e,n,i,o,r){switch(s.save(),s.translate(e,n),s.scale(i,i),s.strokeStyle=o,s.fillStyle=o,s.lineWidth=r?2.4:1.7,s.lineCap="round",s.lineJoin="round",s.globalAlpha=r?.55:.28,t){case"flame":{s.beginPath(),s.moveTo(0,-48),s.bezierCurveTo(18,-28,12,-10,20,-2),s.bezierCurveTo(22,-18,34,-22,32,-6),s.bezierCurveTo(42,4,40,26,20,38),s.bezierCurveTo(8,44,-8,44,-20,38),s.bezierCurveTo(-40,26,-42,4,-30,-8),s.bezierCurveTo(-28,-22,-18,-18,-16,-2),s.bezierCurveTo(-18,-22,-10,-34,0,-48),s.stroke(),s.globalAlpha=.22,s.fill(),s.globalAlpha=.65,s.beginPath(),s.moveTo(0,-18),s.bezierCurveTo(14,0,18,22,0,32),s.bezierCurveTo(-18,22,-14,0,0,-18),s.stroke();break}case"palm":{s.beginPath(),s.moveTo(-4,44),s.quadraticCurveTo(-10,12,2,-16),s.moveTo(4,44),s.quadraticCurveTo(-2,12,6,-16),s.stroke(),s.beginPath(),s.arc(0,44,28,Math.PI*1.15,Math.PI*1.85),s.stroke();const a=[[-18,-38,-42,-26],[-22,-20,-44,-2],[-8,-44,10,-48],[24,-40,44,-26],[28,-22,46,-2],[18,-10,32,10]];for(const[l,c,h,u]of a)s.beginPath(),s.moveTo(4,-16),s.quadraticCurveTo(l,c,h,u),s.stroke();s.globalAlpha=r?.35:.18,s.beginPath(),s.arc(1,-13,3.8,0,Math.PI*2),s.arc(8,-12,3.5,0,Math.PI*2),s.fill();break}case"balance":{s.beginPath(),s.moveTo(-40,6),s.lineTo(40,6),s.moveTo(-36,12),s.lineTo(36,12),s.stroke(),s.beginPath(),s.moveTo(-36,12),s.lineTo(-36,36),s.moveTo(36,12),s.lineTo(36,36),s.moveTo(-44,36),s.lineTo(-28,36),s.moveTo(28,36),s.lineTo(44,36),s.stroke(),s.beginPath(),s.arc(0,-10,14,0,Math.PI*2),s.stroke(),s.globalAlpha=r?.25:.14,s.fill(),s.globalAlpha=r?.6:.3,s.beginPath(),s.arc(0,-10,26,Math.PI*1.15,Math.PI*1.85),s.stroke();for(const a of[-.65,0,.65])s.beginPath(),s.moveTo(Math.sin(a)*31,-10-Math.cos(a)*31),s.lineTo(Math.sin(a)*39,-10-Math.cos(a)*39),s.stroke();break}case"blocks":{s.beginPath(),s.moveTo(-36,36),s.lineTo(36,36),s.moveTo(-28,42),s.lineTo(28,42),s.stroke();const a=[[-22,12,44,22],[-18,-12,40,22],[-21,-36,38,22]];for(const[l,c,h,u]of a)s.strokeRect(l,c,h,u),s.globalAlpha=r?.16:.08,s.fillRect(l,c,h,u),s.globalAlpha=r?.55:.28;s.beginPath(),s.moveTo(-2,-48),s.lineTo(-2,-36),s.stroke();break}case"compass":{s.beginPath(),s.arc(0,0,36,0,Math.PI*2),s.stroke(),s.beginPath(),s.arc(0,0,26,0,Math.PI*2),s.stroke();for(let a=0;a<4;a++)s.save(),s.rotate(a*Math.PI/2),s.beginPath(),s.moveTo(0,-42),s.lineTo(7,0),s.lineTo(0,42),s.lineTo(-7,0),s.closePath(),s.stroke(),s.restore();break}case"pine":{s.beginPath(),s.moveTo(0,-44),s.lineTo(24,-10),s.lineTo(10,-10),s.lineTo(30,14),s.lineTo(14,14),s.lineTo(36,36),s.lineTo(-36,36),s.lineTo(-14,14),s.lineTo(-30,14),s.lineTo(-10,-10),s.lineTo(-24,-10),s.closePath(),s.stroke(),s.beginPath(),s.moveTo(0,36),s.lineTo(0,46),s.stroke();break}case"crescent":{s.beginPath(),s.arc(0,0,34,.35*Math.PI,1.65*Math.PI,!1),s.arc(14,-4,27,1.52*Math.PI,.48*Math.PI,!0),s.closePath(),s.stroke(),us(s,20,-18,6),us(s,28,6,4);break}case"snowflake":{for(let a=0;a<6;a++)s.save(),s.rotate(a*Math.PI/3),s.beginPath(),s.moveTo(0,0),s.lineTo(0,-40),s.moveTo(0,-22),s.lineTo(-9,-30),s.moveTo(0,-22),s.lineTo(9,-30),s.moveTo(0,-12),s.lineTo(-6,-18),s.moveTo(0,-12),s.lineTo(6,-18),s.stroke(),s.restore();break}case"lantern":{s.beginPath(),s.moveTo(-14,-30),s.lineTo(14,-30),s.lineTo(24,-14),s.lineTo(20,26),s.lineTo(-20,26),s.lineTo(-24,-14),s.closePath(),s.stroke(),s.beginPath(),s.arc(0,-36,6,Math.PI,0),s.moveTo(-14,34),s.lineTo(14,34),s.moveTo(0,-22),s.lineTo(0,20),s.stroke();break}case"mountain":{s.beginPath(),s.moveTo(-42,30),s.lineTo(-10,-26),s.lineTo(12,10),s.lineTo(24,-10),s.lineTo(44,30),s.closePath(),s.stroke(),s.beginPath(),s.moveTo(-21,-6),s.lineTo(-10,4),s.lineTo(0,-8),s.stroke();break}case"star":{us(s,0,0,40),s.beginPath(),s.arc(0,0,18,0,Math.PI*2),s.stroke();break}case"feather":{s.beginPath(),s.moveTo(-28,36),s.quadraticCurveTo(-8,-14,30,-36),s.moveTo(-20,26),s.bezierCurveTo(-36,-6,-8,-32,30,-36),s.bezierCurveTo(28,2,4,28,-20,26),s.stroke();break}case"hourglass":{s.beginPath(),s.moveTo(-24,-34),s.lineTo(24,-34),s.moveTo(-24,34),s.lineTo(24,34),s.moveTo(-18,-34),s.bezierCurveTo(-18,-4,0,-2,0,0),s.bezierCurveTo(0,2,18,4,18,34),s.moveTo(18,-34),s.bezierCurveTo(18,-4,0,-2,0,0),s.bezierCurveTo(0,2,-18,4,-18,34),s.stroke();break}case"aurora":{for(let a=-1;a<=1;a++)s.beginPath(),s.moveTo(-40,18+a*10),s.bezierCurveTo(-16,-28+a*8,12,26+a*8,40,-18+a*10),s.stroke();break}case"crown":{s.beginPath(),s.moveTo(-34,24),s.lineTo(-38,-14),s.lineTo(-16,4),s.lineTo(0,-30),s.lineTo(16,4),s.lineTo(38,-14),s.lineTo(34,24),s.closePath(),s.stroke(),us(s,0,-38,6);break}}s.restore()}function us(s,t,e,n){s.beginPath();for(let i=0;i<8;i++){const o=i%2===0?n:n*.26,r=i*Math.PI/4-Math.PI/2,a=t+Math.cos(r)*o,l=e+Math.sin(r)*o;i===0?s.moveTo(a,l):s.lineTo(a,l)}s.closePath(),s.stroke()}function oy(){const t=Math.round(2048*hs/Ks),e=document.createElement("canvas");e.width=2048,e.height=t;const n=e.getContext("2d"),i=ba(202612),o=n.createRadialGradient(2048*.5,t*.32,2048*.08,2048*.5,t*.5,2048*.72);o.addColorStop(0,"#1e3e39"),o.addColorStop(.55,"#132a27"),o.addColorStop(1,"#0c1c1a"),n.fillStyle=o,n.fillRect(0,0,2048,t),n.save(),n.strokeStyle="rgba(232, 198, 126, 0.035)",n.lineWidth=1;const r=48;for(let p=-t;p<2048+t;p+=r)n.beginPath(),n.moveTo(p,0),n.lineTo(p+t,t),n.moveTo(p+t,0),n.lineTo(p,t),n.stroke();n.restore();for(let p=0;p<190;p++){const v=i()*2048,g=i()*t,m=.8+i()*2.4;n.fillStyle=`rgba(245, 217, 152, ${.14+i()*.35})`,n.beginPath(),n.arc(v,g,m,0,Math.PI*2),n.fill()}for(let p=0;p<18;p++){const v=90+i()*1868,g=70+i()*(t-140);n.save(),n.strokeStyle=`rgba(243, 209, 134, ${.22+i()*.25})`,n.lineWidth=1.4,us(n,v,g,7+i()*9),n.restore()}const a=36,l=52,c=n.createLinearGradient(0,0,2048,t);c.addColorStop(0,"#d9ad5b"),c.addColorStop(.3,"#f7dfa0"),c.addColorStop(.65,"#c99846"),c.addColorStop(1,"#f3d58c"),n.strokeStyle=c,n.lineWidth=4,n.strokeRect(a,a,2048-a*2,t-a*2),n.lineWidth=1.6,n.strokeRect(l,l,2048-l*2,t-l*2);const h=[[l,l,1,1],[2048-l,l,-1,1],[l,t-l,1,-1],[2048-l,t-l,-1,-1]];for(const[p,v,g,m]of h)n.save(),n.translate(p,v),n.scale(g,m),n.strokeStyle=c,n.lineWidth=2.2,n.beginPath(),n.moveTo(0,44),n.quadraticCurveTo(10,10,44,0),n.moveTo(0,26),n.quadraticCurveTo(14,14,26,0),n.stroke(),n.fillStyle="#f4d996",n.beginPath(),n.arc(14,14,3.6,0,Math.PI*2),n.fill(),n.restore();n.save(),n.textAlign="center",n.textBaseline="middle",n.strokeStyle=c,n.lineWidth=1.6,n.beginPath(),n.moveTo(2048*.21,118),n.lineTo(2048*.325,118),n.moveTo(2048*.675,118),n.lineTo(2048*.79,118),n.stroke(),us(n,2048*.34,118,9),us(n,2048*.66,118,9),n.font='600 22px "Avenir Next", "SF Pro Rounded", sans-serif',n.fillStyle="rgba(244, 215, 148, 0.78)",n.fillText("T W E L V E   O D D   D A Y S   O F",2048*.5,86),n.font='700 66px "Iowan Old Style", "Palatino Linotype", Georgia, serif',n.shadowColor="rgba(0, 0, 0, 0.45)",n.shadowBlur=12,n.shadowOffsetY=3,n.fillStyle=c,n.fillText("ADVENT PORTALS",2048*.5,134),n.restore();const u=2048/Ks,d=t/hs;for(const p of qs){const v=ta(p.col,p.row),g=(v.x+Ks/2)*u,m=(hs/2-v.y)*d,M=sn*u,x=je*d,y=g-M/2,_=m-x/2;if(p.hasWorld){const T=n.createRadialGradient(g,m,M*.35,g,m,M*.74);T.addColorStop(0,"rgba(255, 148, 56, 0.24)"),T.addColorStop(1,"rgba(255, 148, 56, 0)"),n.fillStyle=T,n.fillRect(y-60,_-60,M+120,x+120)}n.strokeStyle=p.hasWorld?"rgba(255, 214, 128, 0.85)":"rgba(232, 198, 126, 0.42)",n.lineWidth=p.hasWorld?3.2:2,n.strokeRect(y-11,_-11,M+22,x+22),n.save(),n.strokeStyle="rgba(248, 224, 168, 0.25)",n.setLineDash([6,8]),n.lineWidth=1.5,n.beginPath(),n.moveTo(y-5,_-4),n.lineTo(y-5,_+x+4),n.stroke(),n.restore(),p.hasWorld&&(n.save(),n.font='600 16px "Avenir Next", sans-serif',n.fillStyle="rgba(255, 219, 140, 0.88)",n.textAlign="center",n.fillText("✦  TEAR TO ENTER  ✦",g,_+x+28),n.restore())}Gc(n,2048,t,4242,.04);const f=new me(e);return f.colorSpace=ue,f.anisotropy=8,f.needsUpdate=!0,f}function ry(s){const e=Math.round(512*je/sn),n=document.createElement("canvas");n.width=512,n.height=e;const i=n.getContext("2d");i.fillStyle=s.cardColor,i.fillRect(0,0,512,e);const o=i.createRadialGradient(512*.48,e*.42,512*.12,512*.5,e*.5,512*.74);o.addColorStop(0,"rgba(255, 240, 210, 0.14)"),o.addColorStop(.65,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 0.34)"),i.fillStyle=o,i.fillRect(0,0,512,e),i.strokeStyle=s.cardAccent,i.globalAlpha=s.hasWorld?.82:.55,i.lineWidth=3.2,i.strokeRect(20,20,472,e-40),i.globalAlpha=s.hasWorld?.48:.3,i.lineWidth=1.5,i.strokeRect(30,30,452,e-60);const r=[[20,20],[492,20],[20,e-20],[492,e-20]];i.globalAlpha=.72,i.fillStyle=s.cardAccent;for(const[h,u]of r)i.beginPath(),i.moveTo(h,u-6),i.lineTo(h+6,u),i.lineTo(h,u+6),i.lineTo(h-6,u),i.closePath(),i.fill();i.globalAlpha=1,Od(i,s.motif,512*.5,e*.51,2.35,s.cardAccent,s.hasWorld),i.textAlign="center",i.textBaseline="middle",i.font='600 17px "Avenir Next", sans-serif',i.fillStyle=s.cardAccent,i.globalAlpha=.76,i.fillText(s.hasWorld?"✦  DEC  ✦":"DEC",512*.5,e*.22);const a=i.createLinearGradient(512*.32,e*.28,512*.68,e*.76);s.hasWorld?(a.addColorStop(0,"#fff2c2"),a.addColorStop(.45,"#f5c767"),a.addColorStop(1,"#d9932b")):(a.addColorStop(0,"#fff6df"),a.addColorStop(.5,s.cardAccent),a.addColorStop(1,"#b99352")),i.save(),i.globalAlpha=1,i.font='700 156px "Iowan Old Style", "Palatino Linotype", Georgia, serif',i.shadowColor="rgba(0, 0, 0, 0.48)",i.shadowBlur=12,i.shadowOffsetY=5,i.fillStyle=a,i.fillText(String(s.day),512*.5,e*.56),i.restore(),i.save(),i.strokeStyle="rgba(0, 0, 0, 0.32)",i.lineWidth=3,i.beginPath(),i.moveTo(8,0),i.lineTo(8,e),i.stroke(),i.strokeStyle="rgba(255, 240, 210, 0.16)",i.lineWidth=1.5,i.beginPath(),i.moveTo(11,0),i.lineTo(11,e),i.stroke(),i.restore(),i.save(),i.strokeStyle="rgba(12, 8, 6, 0.72)",i.lineWidth=4.2,i.lineCap="round",i.setLineDash([12,11]),i.beginPath(),i.moveTo(8,4),i.lineTo(508,4),i.lineTo(508,e-4),i.lineTo(8,e-4),i.lineTo(8,4),i.stroke(),i.strokeStyle="rgba(255, 244, 224, 0.34)",i.lineWidth=1.6,i.beginPath(),i.moveTo(11,7.5),i.lineTo(512-7.5,7.5),i.lineTo(512-7.5,e-7.5),i.lineTo(11,e-7.5),i.lineTo(11,7.5),i.stroke(),i.restore(),i.save();const l=e*.5;i.fillStyle="rgba(10, 8, 6, 0.42)",i.beginPath(),i.arc(514,l,24,Math.PI*.5,Math.PI*1.5),i.closePath(),i.fill(),i.strokeStyle=s.hasWorld?"rgba(255, 232, 168, 0.85)":"rgba(244, 225, 185, 0.48)",i.lineWidth=2.2,i.beginPath(),i.arc(514,l,24,Math.PI*.54,Math.PI*1.46),i.stroke(),s.hasWorld&&(i.fillStyle="rgba(255, 228, 160, 0.2)",i.beginPath(),i.moveTo(462,4),i.lineTo(508,4),i.lineTo(508,50),i.closePath(),i.fill()),i.strokeStyle=s.hasWorld?"#ffe8ad":"rgba(255, 242, 212, 0.65)",i.lineWidth=2.5,i.lineCap="round",i.lineJoin="round",i.beginPath(),i.moveTo(482,l-9),i.lineTo(472,l),i.lineTo(482,l+9),i.stroke(),i.restore(),Gc(i,512,e,s.seed*17,.055);const c=new me(n);return c.colorSpace=ue,c.anisotropy=8,c.needsUpdate=!0,c}function ay(s){const e=Math.round(512*je/sn),n=document.createElement("canvas");n.width=512,n.height=e;const i=n.getContext("2d"),o=ba(s.seed*97+13),r=i.createLinearGradient(0,0,512,e);r.addColorStop(0,"#e8dcc4"),r.addColorStop(.5,"#dfd0b4"),r.addColorStop(1,"#d3c1a1"),i.fillStyle=r,i.fillRect(0,0,512,e);for(let l=0;l<900;l++){const c=o()*512,h=o()*e;i.fillStyle=o()>.35?`rgba(138, 108, 72, ${.06+o()*.12})`:`rgba(255, 250, 238, ${.12+o()*.14})`,i.fillRect(c,h,1+o()*2.5,.8+o()*1.6)}i.strokeStyle="rgba(130, 98, 66, 0.25)",i.lineWidth=2,i.strokeRect(26,26,460,e-52),i.fillStyle="rgba(250, 245, 234, 0.72)",i.fillRect(0,0,512,14),i.fillRect(0,e-14,512,14),i.fillRect(498,0,14,e),i.strokeStyle="rgba(105, 82, 58, 0.28)";for(let l=0;l<6;l++)i.lineWidth=1+(l===2?1.5:0),i.beginPath(),i.moveTo(6+l*2.4,0),i.lineTo(6+l*2.4,e),i.stroke();i.save(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(108, 78, 52, 0.5)",i.font='italic 22px "Iowan Old Style", Georgia, serif',i.fillText(`Day ${s.day}`,512*.5,e*.42),i.font='500 14px "Avenir Next", sans-serif',i.fillStyle="rgba(116, 86, 58, 0.46)",i.fillText(s.flapBackLabel??(s.hasWorld?"STEP INSIDE":"SEALED FOR SOON"),512*.5,e*.54),Od(i,s.motif,512*.5,e*.5,1.35,"rgba(120, 88, 58, 0.55)",!1),i.restore(),Gc(i,512,e,s.seed*31,.06);const a=new me(n);return a.colorSpace=ue,a.anisotropy=4,a.needsUpdate=!0,a}function ly(){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),i=n.createLinearGradient(0,0,256,0);i.addColorStop(0,"rgba(6, 8, 10, 0.72)"),i.addColorStop(.25,"rgba(6, 8, 10, 0.45)"),i.addColorStop(.65,"rgba(6, 8, 10, 0.14)"),i.addColorStop(1,"rgba(6, 8, 10, 0)"),n.fillStyle=i,n.fillRect(0,0,256,256);const o=new me(e);return o.needsUpdate=!0,o}function Gd(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=64/2,i=e.createRadialGradient(n,n,0,n,n,n);i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.28,"rgba(255, 255, 255, 0.88)"),i.addColorStop(.62,"rgba(255, 240, 210, 0.25)"),i.addColorStop(1,"rgba(255, 240, 210, 0)"),e.fillStyle=i,e.fillRect(0,0,64,64);const o=new me(t);return o.needsUpdate=!0,o}const Pi=32,Po=26;function Gn(s){const t=Math.sin(s*127.1+311.7)*43758.5453123;return t-Math.floor(t)}class cy{config;root;hitMesh;frontMesh;backMesh;paperGroup;frontGeo;backGeo;frontMat;backMat;baseU;baseV;edgeJaggedX;edgeJaggedY;shadowMesh;shadowMat;tornRimMesh;tornRimMat;bridges=[];peel=0;peelVelocity=0;targetPeel=0;maxTorn=0;curlAngle=-.18;targetCurlAngle=-.18;snapTwang=0;snapTwangVel=0;detached=!1;detachTime=0;detachVel=new P;detachRotVel=new P;isHovered=!1;isDragging=!1;opened=!1;justCompletedOpen=!1;lastDragDelta=0;dirtyGeometry=!0;centerX;centerY;surfaceZ;constructor(t,e,n,i,o,r,a,l){this.config=t,this.centerX=e,this.centerY=n,this.surfaceZ=i,this.root=new ee,this.root.position.set(e,n,i),this.root.userData.day=t.day,this.paperGroup=new ee;const c=(Pi+1)*(Po+1);this.baseU=new Float32Array(c),this.baseV=new Float32Array(c),this.edgeJaggedX=new Float32Array(c),this.edgeJaggedY=new Float32Array(c);const h=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c*2),f=new Float32Array(c*2);for(let x=0;x<=Po;x++){const y=x/Po;for(let _=0;_<=Pi;_++){const T=_/Pi,E=x*(Pi+1)+_;this.baseU[E]=T,this.baseV[E]=y;const A=_===Pi,b=_===0,S=x===Po,D=x===0;let F=0,k=0;A?F=(Math.sin(x*2.5+t.seed)>0?1:-1)*(.009+Gn(t.seed+x*7)*.012):b&&(F=(Math.sin(x*2.7+t.seed*.7)>0?1:-1)*(.008+Gn(t.seed+x*13+50)*.011)),S?k=(Math.sin(_*2.5+t.seed*1.3)>0?1:-1)*(.008+Gn(t.seed+_*11)*.011):D&&(k=(Math.sin(_*2.5+t.seed*2.1)>0?1:-1)*(.008+Gn(t.seed+_*17)*.011)),this.edgeJaggedX[E]=F,this.edgeJaggedY[E]=k;const G=(T-.5)*sn,Y=(y-.5)*je;h[E*3]=G,h[E*3+1]=Y,h[E*3+2]=0,u[E*3]=G,u[E*3+1]=Y,u[E*3+2]=-.008,d[E*2]=T,d[E*2+1]=y,f[E*2]=1-T,f[E*2+1]=y}}const p=[],v=[];for(let x=0;x<Po;x++)for(let y=0;y<Pi;y++){const _=x*(Pi+1)+y,T=_+1,E=_+(Pi+1),A=E+1;p.push(_,T,A,_,A,E),v.push(_,A,T,_,E,A)}this.frontGeo=new ve,this.frontGeo.setAttribute("position",new Se(h,3)),this.frontGeo.setAttribute("uv",new Se(d,2)),this.frontGeo.setIndex(p),this.frontGeo.computeVertexNormals(),this.backGeo=new ve,this.backGeo.setAttribute("position",new Se(u,3)),this.backGeo.setAttribute("uv",new Se(f,2)),this.backGeo.setIndex(v),this.backGeo.computeVertexNormals(),this.frontMat=new Bt({map:o,bumpMap:a,bumpScale:.012,roughness:.78,metalness:t.hasWorld?.14:.08,side:Kn,transparent:!1,opacity:1}),this.backMat=new Bt({map:r,bumpMap:a,bumpScale:.018,roughness:.92,metalness:0,side:Kn,transparent:!1,opacity:1}),this.frontMesh=new N(this.frontGeo,this.frontMat),this.frontMesh.renderOrder=3,this.frontMesh.userData.day=t.day,this.frontMesh.userData.role="flap",this.backMesh=new N(this.backGeo,this.backMat),this.backMesh.renderOrder=3,this.backMesh.userData.day=t.day,this.backMesh.userData.role="flap",this.paperGroup.add(this.frontMesh,this.backMesh);const g=new _e(sn*1.06,je*1.06),m=new ke({visible:!1});this.hitMesh=new N(g,m),this.hitMesh.position.z=.015,this.hitMesh.userData.day=t.day,this.hitMesh.userData.role="flap-hit";const M=new _e(sn*.72,je*1.04);this.shadowMat=new ke({map:l,transparent:!0,opacity:0,depthWrite:!1}),this.shadowMesh=new N(M,this.shadowMat),this.shadowMesh.position.set(0,0,-.012),this.shadowMesh.renderOrder=2,this.tornRimMat=new Bt({color:new Ft("#efe4cf"),roughness:.96,metalness:0,transparent:!0,opacity:0,depthWrite:!1,side:xe}),this.tornRimMesh=this.buildTornRimMesh(t.seed,this.tornRimMat),this.tornRimMesh.position.z=-.008,this.tornRimMesh.renderOrder=2,this.root.add(this.tornRimMesh,this.shadowMesh,this.paperGroup,this.hitMesh),this.initBridges(),this.deformMesh(0)}buildTornRimMesh(t,e){const n=sn/2,i=je/2,o=new Bn,r=.025;o.moveTo(-n-r,-i-r),o.lineTo(n+r,-i-r),o.lineTo(n+r,i+r),o.lineTo(-n-r,i+r),o.closePath();const a=new Wo,l=28,c=22;a.moveTo(-n+.004,-i+.004);for(let u=1;u<=l;u++){const d=u/l,f=(Gn(t+u*19.3)-.35)*.036;a.lineTo(-n+d*sn,-i-f)}for(let u=1;u<=c;u++){const d=u/c,f=(Gn(t+u*29.7+100)-.35)*.04;a.lineTo(n+f,-i+d*je)}for(let u=1;u<=l;u++){const d=u/l,f=(Gn(t+u*23.1+200)-.35)*.036;a.lineTo(n-d*sn,i+f)}for(let u=1;u<c;u++){const d=u/c,f=(Gn(t+u*31.3+300)-.35)*.038;a.lineTo(-n-f,i-d*je)}a.closePath(),o.holes.push(a);const h=new Qo(o);return new N(h,e)}initBridges(){this.bridges.length=0;const t=this.config.seed;for(let e=0;e<8;e++){const n=(e+.5)/8,i=(Gn(t+e*3.1)-.5)*.025;this.bridges.push({t:.06+e*.02+i,u:1,v:n,torn:!1})}for(let e=0;e<9;e++){const n=(e+.5)/9,i=1-n*.94;this.bridges.push({t:.14+n*.72+(Gn(t+e*7.7)-.5)*.03,u:i,v:1,torn:!1}),this.bridges.push({t:.16+n*.72+(Gn(t+e*11.3)-.5)*.03,u:i,v:0,torn:!1})}for(let e=0;e<7;e++){const n=(e+.5)/7;this.bridges.push({t:.92+e/7*.08,u:0,v:n,torn:!1})}}isOpened(){return this.opened}getPeelAmount(){return this.peel}getRevealRatio(){return this.opened?1:Math.min(1,Math.max(0,this.peel/.9))}nudgeCorner(){this.opened||(this.peelVelocity+=2.6,this.snapTwangVel+=1.4,this.dirtyGeometry=!0)}setHovered(t,e=0){if(this.isHovered=t,t&&!this.isDragging&&!this.opened){const n=bt.clamp(e/je+.5,0,1);this.targetCurlAngle=bt.clamp((.5-n)*.65,-.34,.34)}}startDrag(t){if(this.opened)return;this.isDragging=!0;const e=bt.clamp(t/je+.5,0,1);this.targetCurlAngle=bt.clamp((.5-e)*.72,-.38,.38),this.lastDragDelta=0}updateDrag(t,e,n){if(!this.isDragging||this.opened)return{speed:0,tearingFresh:!1};const i=bt.clamp(e/je+.5,0,1);this.targetCurlAngle=bt.clamp((.5-i)*.72,-.38,.38);const o=bt.clamp(t,.03,1.12),r=o>this.maxTorn+.004&&this.maxTorn<.99;let a=o;if(r){const c=o-this.maxTorn,h=Math.sin(o*54)*.013;a=this.maxTorn+c*.88+h}const l=a-this.targetPeel;return this.lastDragDelta=l,this.targetPeel=bt.clamp(a,.03,1.12),this.targetPeel>this.maxTorn&&(this.maxTorn=Math.min(.9,this.targetPeel),this.checkBridgeSnaps(this.maxTorn,Math.min(1.2,.45+Math.abs(l)*14),n)),this.targetPeel>=.88&&this.completeOpen(n),{speed:Math.min(1,Math.abs(l)*18),tearingFresh:r}}endDrag(t){return!this.isDragging||(this.isDragging=!1,this.opened)?!1:this.peel>=.5||this.peel>=.26&&this.lastDragDelta>.04?(this.completeOpen(t),!0):!1}completeOpen(t){if(this.opened)return;this.opened=!0,this.isDragging=!1,this.justCompletedOpen=!0,this.maxTorn=1,this.targetPeel=1.05,this.peelVelocity=Math.max(this.peelVelocity,2.8),this.checkBridgeSnaps(1.05,1.1,t),this.hitMesh.userData.role="portal-hit",this.detached=!0,this.detachTime=0;const e=Math.min(2.2,Math.max(0,this.lastDragDelta*18));this.detachVel.set(-2.3-e,.85+Math.random()*.45,1.85+Math.random()*.45),this.detachRotVel.set((Math.random()-.5)*2.2,-2.4-Math.random()*1.1,1.1+Math.random()*.9),this.frontMesh.renderOrder=7,this.backMesh.renderOrder=7}consumeJustOpened(){return this.justCompletedOpen?(this.justCompletedOpen=!1,!0):!1}setOpenedImmediate(){this.opened=!0,this.detached=!0,this.detachTime=5,this.isDragging=!1,this.maxTorn=1,this.peel=1.05,this.targetPeel=1.05;for(const t of this.bridges)t.torn=!0;this.hitMesh.userData.role="portal-hit",this.paperGroup.visible=!1,this.shadowMat.opacity=0,this.tornRimMat.opacity=.92}reseal(){this.opened=!1,this.detached=!1,this.detachTime=0,this.isDragging=!1,this.justCompletedOpen=!1,this.maxTorn=0,this.peel=0,this.targetPeel=0,this.peelVelocity=0,this.snapTwang=0,this.snapTwangVel=0,this.targetCurlAngle=-.18,this.curlAngle=-.18;for(const t of this.bridges)t.torn=!1;this.hitMesh.userData.role="flap-hit",this.paperGroup.visible=!0,this.paperGroup.position.set(0,0,0),this.paperGroup.rotation.set(0,0,0),this.frontMat.transparent=!1,this.frontMat.opacity=1,this.backMat.transparent=!1,this.backMat.opacity=1,this.frontMesh.renderOrder=3,this.backMesh.renderOrder=3,this.dirtyGeometry=!0}checkBridgeSnaps(t,e,n){for(const i of this.bridges)if(!i.torn&&i.t<=t){i.torn=!0,this.snapTwangVel+=(.9+Math.random()*.5)*e;const o=new P(this.centerX+(i.u-.5)*sn,this.centerY+(i.v-.5)*je,this.surfaceZ+.03),r=new P(i.u===1?1:i.u===0?-1:(Math.random()-.5)*.5,i.v===1?1:i.v===0?-1:(Math.random()-.5)*.4,.85).normalize();n.push({worldPosition:o,edgeNormal:r,intensity:e,cardColor:this.config.cardColor,portalColor:this.config.portalPrimary})}}update(t,e){if(this.detached){if(this.tornRimMat.opacity=.94,this.shadowMat.opacity=Math.max(0,this.shadowMat.opacity-t*5),!this.paperGroup.visible)return;if(this.detachTime+=t,this.peel<1.05&&(this.peel=Math.min(1.05,this.peel+t*3.8),this.deformMesh(e)),this.detachVel.x*=Math.pow(.42,t),this.detachVel.z*=Math.pow(.46,t),this.detachVel.y-=5.4*t,this.paperGroup.position.x+=(this.detachVel.x+Math.sin(this.detachTime*6.5)*.65)*t,this.paperGroup.position.y+=this.detachVel.y*t,this.paperGroup.position.z+=this.detachVel.z*t,this.paperGroup.rotation.x+=this.detachRotVel.x*t,this.paperGroup.rotation.y+=this.detachRotVel.y*t,this.paperGroup.rotation.z+=this.detachRotVel.z*t,this.detachTime>.62){const c=1-bt.smoothstep(this.detachTime,.62,1.28);this.frontMat.transparent=!0,this.backMat.transparent=!0,this.frontMat.opacity=c,this.backMat.opacity=c,this.detachTime>=1.28&&(this.paperGroup.visible=!1)}return}if(!this.isDragging){const c=this.maxTorn>.04?Math.min(.32,this.maxTorn*.34):0,h=this.isHovered?Math.max(.135,c+.085):c,u=this.config.hasWorld&&this.maxTorn<.02&&!this.isHovered?.055+.032*(.5+.5*Math.sin(e*2.1)):0;this.targetPeel=Math.max(h,u)}const n=this.isDragging?145:52,i=this.isDragging?18:10.5,o=(this.targetPeel-this.peel)*n;this.peelVelocity+=(o-this.peelVelocity*i)*t,this.peel+=this.peelVelocity*t,this.peel<0&&(this.peel=0,this.peelVelocity=0),this.snapTwangVel+=(-this.snapTwang*260-this.snapTwangVel*14)*t,this.snapTwang+=this.snapTwangVel*t;const r=this.targetCurlAngle-this.curlAngle;this.curlAngle+=r*Math.min(1,t*11),(Math.abs(this.peelVelocity)>8e-4||Math.abs(this.targetPeel-this.peel)>5e-4||Math.abs(this.snapTwang)>5e-4||Math.abs(r)>.001||this.dirtyGeometry)&&(this.deformMesh(e),this.dirtyGeometry=!1),this.tornRimMat.opacity=bt.smoothstep(this.maxTorn,.04,.35)*.94;const l=this.isDragging?6:3;this.frontMesh.renderOrder=l,this.backMesh.renderOrder=l}deformMesh(t){const e=this.frontGeo.attributes.position,n=this.backGeo.attributes.position,i=e.array,o=n.array,r=sn,a=je,l=r*.5,c=a*.5,h=Math.min(this.peel,1.05),u=Math.cos(this.curlAngle),d=Math.sin(this.curlAngle),f=this.isDragging?.05:0,p=Math.max(.15,.32-h*.075-f),v=r*Math.abs(u)+a*Math.abs(d)*.58,g=h*v*1.06,m=this.baseU.length,M=bt.smoothstep(this.maxTorn,.04,.35);for(let A=0;A<m;A++){const b=this.baseU[A],S=this.baseV[A],D=(b-.5)*r+this.edgeJaggedX[A]*M,F=(S-.5)*a+this.edgeJaggedY[A]*M;let k=D,G=F,Y=0;const j=l-D,ot=this.curlAngle>=0?F+c:c-F,Q=j*u+ot*Math.abs(d)*.58,yt=g-Q;if(yt>0){const Mt=this.detached?1:bt.smoothstep(b,0,.065),Rt=yt*Mt,Wt=Math.PI*p;let K=0,dt=0;if(Rt<=Wt){const xt=Rt/p,Ct=Math.sin(xt)*p;K=Rt-Ct,dt=p*(1-Math.cos(xt))}else{const xt=Rt-Wt,Ct=.16;K=Rt+xt*Math.cos(Ct),dt=2*p-xt*Math.sin(Ct)}const V=Math.sin(b*10-t*14)*(this.snapTwang*.034+Math.min(.016,Math.abs(this.peelVelocity)*.008))*Mt*bt.smoothstep(0,.3,Rt),J=u,at=this.curlAngle>=0?-Math.abs(d)*.42:Math.abs(d)*.42;k=D-J*K,G=F-at*K,Y=dt+V}const _t=.006;i[A*3]=k,i[A*3+1]=G,i[A*3+2]=Y+_t}e.needsUpdate=!0,this.frontGeo.computeVertexNormals(),this.frontGeo.computeBoundingSphere();const y=this.frontGeo.attributes.normal.array,_=.009;for(let A=0;A<m;A++){const b=A*3;o[b]=i[b]-y[b]*_,o[b+1]=i[b+1]-y[b+1]*_,o[b+2]=i[b+2]-y[b+2]*_}n.needsUpdate=!0,this.backGeo.computeVertexNormals(),this.backGeo.computeBoundingSphere();const T=bt.smoothstep(this.peel,.02,.16)*(this.detached?0:1);this.shadowMat.opacity=T*.72;const E=l-Math.min(r,h*r*1.02);this.shadowMesh.position.x=E+sn*.24,this.shadowMesh.rotation.z=this.curlAngle*.35}dispose(){this.frontGeo.dispose(),this.backGeo.dispose(),this.hitMesh.geometry.dispose(),this.shadowMesh.geometry.dispose(),this.tornRimMesh.geometry.dispose(),this.frontMat.dispose(),this.backMat.dispose(),this.hitMesh.material.dispose(),this.shadowMat.dispose(),this.tornRimMat.dispose()}}function hy(s,t){return new Ke({uniforms:{tPortal:{value:s.texture},uResolution:{value:new ut(1,1)},uTime:{value:0},uReveal:{value:0},uZoomFade:{value:0},uRimColor:{value:new Ft(t)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D tPortal;
      uniform vec2 uResolution;
      uniform float uTime;
      uniform float uReveal;
      uniform float uZoomFade;
      uniform vec3 uRimColor;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 screenUv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
        // Frame the central glowing sanctuary nicely inside the top-left aperture while on the calendar,
        // then smoothly lock 1:1 to exact screenUv as the camera flies straight through the portal!
        vec2 windowCenteredUv = (vUv - 0.5) * vec2(0.76, 0.88) + vec2(0.5, 0.49);
        vec2 baseUv = mix(windowCenteredUv, screenUv, smoothstep(0.0, 0.85, uZoomFade));

        // Distance from inner window frame edge (0 at edge, ~0.5 in center)
        float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        float rimBand = smoothstep(0.14, 0.0, edgeDist) * (1.0 - uZoomFade);

        // Gentle magical heat-shimmer strictly along the perimeter so the puzzle inside stays crisp
        float n1 = noise(vUv * 12.0 + vec2(0.0, -uTime * 1.4));
        float n2 = noise(vUv * 20.0 + vec2(uTime * 0.9, -uTime * 2.1));
        vec2 distort = vec2(n1 - 0.5, n2 - 0.5) * 0.007 * rimBand;

        vec3 sceneCol = texture2D(tPortal, clamp(baseUv + distort, 0.001, 0.999)).rgb;

        // Subtle recessed inner vignette so the window reads as deep beneath thick cardboard
        float innerShadow = mix(0.62, 1.0, smoothstep(0.0, 0.13, edgeDist));
        innerShadow = mix(innerShadow, 1.0, uZoomFade);
        sceneCol *= innerShadow;

        // Warm glowing amber portal membrane shimmer around the torn aperture edge
        float shimmer = 0.55 + 0.45 * sin(uTime * 3.0 + vUv.x * 11.0 + vUv.y * 9.0 + n1 * 4.0);
        vec3 glowCol = mix(uRimColor, vec3(1.0, 0.9, 0.62), shimmer * 0.55);
        float rimIntensity = pow(rimBand, 1.45) * (0.45 + 0.55 * uReveal) * (0.75 + 0.35 * shimmer);
        sceneCol += glowCol * rimIntensity * 0.72;

        // Crisp hairline luminous portal edge
        float hairline = smoothstep(0.025, 0.0, edgeDist) * (1.0 - uZoomFade);
        sceneCol += vec3(1.0, 0.85, 0.52) * hairline * 0.55 * max(0.35, uReveal);

        gl_FragColor = vec4(sceneCol, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,depthWrite:!0,depthTest:!0,toneMapped:!0})}function uy(s,t,e,n){return new Ke({uniforms:{uTime:{value:0},uSeed:{value:n*.013},uPrimary:{value:new Ft(s)},uSecondary:{value:new Ft(t)},uDeep:{value:new Ft(e)},uHover:{value:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        // Local-space approximate view direction for parallax depth inside window
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uSeed;
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;
      uniform vec3 uDeep;
      uniform float uHover;
      varying vec2 vUv;
      varying vec3 vViewDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.06 + vec2(17.1, 31.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        vec2 par = vViewDir.xy;
        float t = uTime * 0.45 + uSeed;

        vec3 col = uDeep;

        // Multi-depth swirling nebula rings with perspective parallax
        for (int i = 1; i <= 4; i++) {
          float depth = float(i) * 0.24;
          vec2 lp = p - par * depth * 0.95;
          float r = length(lp);
          float ang = atan(lp.y, lp.x) + t * (0.45 + 0.16 * float(i)) + (1.6 / (r + 0.35));
          vec2 swirlUv = vec2(cos(ang), sin(ang)) * r * (1.8 + depth * 1.4) + vec2(uSeed, -t * 0.2);
          float cloud = fbm(swirlUv);
          float ring = smoothstep(1.15, 0.12, r) * smoothstep(0.04, 0.38, r);
          float layerWeight = (0.36 / float(i)) * (1.0 + uHover * 0.25);
          col += mix(uPrimary, uSecondary, smoothstep(0.35, 0.8, cloud)) * cloud * ring * layerWeight * 2.2;
        }

        // Deep glowing portal core
        vec2 coreP = p - par * 0.72;
        float coreR = length(coreP);
        float coreGlow = exp(-coreR * coreR * 4.8);
        col += mix(uPrimary, uSecondary, 0.65) * coreGlow * (0.78 + 0.22 * sin(uTime * 2.1 + uSeed));

        // Subtle luminous concentric tunnel rings
        float rings = sin(coreR * 18.0 - uTime * 2.4) * 0.5 + 0.5;
        col += uSecondary * pow(rings, 8.0) * smoothstep(1.05, 0.18, coreR) * 0.18;

        // Parallax starfield motes
        for (int s = 0; s < 2; s++) {
          float sd = 0.35 + float(s) * 0.45;
          vec2 sp = (vUv - par * sd * 0.42) * (14.0 + float(s) * 10.0) + vec2(uSeed * 3.0, uTime * 0.08 * (1.0 + float(s)));
          vec2 cell = floor(sp);
          vec2 f = fract(sp) - 0.5;
          float h = hash(cell + float(s) * 41.0);
          if (h > 0.86) {
            vec2 off = vec2(hash(cell * 2.1) - 0.5, hash(cell * 3.7) - 0.5) * 0.6;
            float d = length(f - off);
            float twinkle = 0.5 + 0.5 * sin(uTime * (2.5 + h * 4.0) + h * 20.0);
            col += uSecondary * smoothstep(0.11, 0.01, d) * twinkle * 0.9;
          }
        }

        // Recessed cardboard shadow around aperture perimeter
        float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        col *= mix(0.45, 1.0, smoothstep(0.0, 0.15, edge));

        // Faint portal edge aura
        col += uPrimary * smoothstep(0.08, 0.0, edge) * (0.28 + uHover * 0.22);

        gl_FragColor = vec4(col, 1.0);
      }
    `,depthWrite:!0,depthTest:!0})}class dy{scene;camera;flaps=new Map;raycaster=new xa;pointerNdc=new ut;dragPlane=new fi(new P(0,0,1),-is/2);hitTargets=[];livePortalMats=new Map;mysteryMats=new Map;portalLights=new Map;boardGroup;scrapGeo=new _e(.055,.028);sparkGeo=new Me(.016,6,6);scraps=[];snowPoints;sound;callbacks;hoveredDay=null;draggingFlap=null;dragStartX=0;dragStartPeel=0;hasTriggeredFirstTear=!1;active=!0;parallaxX=0;parallaxY=0;baseCameraZ=9.75;sharedBumpTex;sharedShadowTex;constructor(t,e,n,i){this.sound=n,this.callbacks=i,this.scene=new $i,this.scene.background=new Ft("#0c1718"),this.scene.fog=new ys("#0c1718",.032),this.camera=new Je(42,t,.04,80),this.updateResponsiveCameraZ(t),this.camera.position.set(0,.05,this.baseCameraZ),this.sharedBumpTex=sy(),this.sharedShadowTex=ly();const o=new v0("#c9d8d4",.58);this.scene.add(o);const r=new nr("#fff2db","#132122",.72);this.scene.add(r);const a=new wn("#ffecd0",1.65);a.position.set(4.5,6.2,8.8),this.scene.add(a);const l=new wn("#7db4c7",.75);l.position.set(-6.5,2.5,5.2),this.scene.add(l);const c=new wn("#d9a066",.36);c.position.set(0,-5,4),this.scene.add(c);const h=new be(15.5,.42,3.2),u=new Bt({color:"#251a14",roughness:.84,metalness:.05}),d=new N(h,u);d.position.set(0,-hs/2-.25,-.35),this.scene.add(d);const f=new _e(34,22),p=new Bt({color:"#101f20",roughness:.96,metalness:0}),v=new N(f,p);v.position.set(0,0,-2.6),this.scene.add(v),this.boardGroup=new ee,this.scene.add(this.boardGroup),this.buildExtrudedBoard();const g=is/2,m=-is/2+.015;for(const M of qs){const{x,y}=ta(M.col,M.row),_=new _e(sn+.02,je+.02),T=M.hasWorld?e.get(M.day):void 0;let E;if(T){const F=M.day===1?"#ff8e33":M.portalPrimary;E=hy(T,F),this.livePortalMats.set(M.day,E)}else E=uy(M.portalPrimary,M.portalSecondary,M.portalDeep,M.seed),this.mysteryMats.set(M.day,E);const A=new N(_,E);if(A.position.set(x,y,m),A.renderOrder=1,this.boardGroup.add(A),M.hasWorld||M.day===11||M.day===23){const F=new Js(M.portalPrimary,0,3.6,1.8);F.position.set(x,y,g+.35),this.boardGroup.add(F),this.portalLights.set(M.day,F)}const b=ry(M),S=ay(M),D=new cy(M,x,y,g,b,S,this.sharedBumpTex,this.sharedShadowTex);this.boardGroup.add(D.root),this.flaps.set(M.day,D),this.hitTargets.push(D.hitMesh)}this.snowPoints=this.buildAmbientSnow(),this.scene.add(this.snowPoints)}buildExtrudedBoard(){const t=Ks/2,e=hs/2,n=.22,i=new Bn;i.moveTo(-t+n,-e),i.lineTo(t-n,-e),i.quadraticCurveTo(t,-e,t,-e+n),i.lineTo(t,e-n),i.quadraticCurveTo(t,e,t-n,e),i.lineTo(-t+n,e),i.quadraticCurveTo(-t,e,-t,e-n),i.lineTo(-t,-e+n),i.quadraticCurveTo(-t,-e,-t+n,-e);for(const x of qs){const{x:y,y:_}=ta(x.col,x.row),T=sn/2,E=je/2,A=new Wo;A.moveTo(y-T,_-E),A.lineTo(y+T,_-E),A.lineTo(y+T,_+E),A.lineTo(y-T,_+E),A.closePath(),i.holes.push(A)}const o=new wi(i,{depth:is,bevelEnabled:!0,bevelThickness:.02,bevelSize:.018,bevelSegments:2,curveSegments:12});o.translate(0,0,-is/2);const r=o.attributes.position,a=o.attributes.uv;for(let x=0;x<r.count;x++){const y=r.getX(x),_=r.getY(x);a.setXY(x,(y+t)/Ks,(_+e)/hs)}a.needsUpdate=!0;const l=oy(),c=new Bt({map:l,bumpMap:this.sharedBumpTex,bumpScale:.01,roughness:.8,metalness:.09}),h=new Bt({color:"#c9b490",bumpMap:this.sharedBumpTex,bumpScale:.025,roughness:.94,metalness:0}),u=new N(o,[c,h]);this.boardGroup.add(u);const d=new Bn,f=t+.055,p=e+.055,v=n+.055;d.moveTo(-f+v,-p),d.lineTo(f-v,-p),d.quadraticCurveTo(f,-p,f,-p+v),d.lineTo(f,p-v),d.quadraticCurveTo(f,p,f-v,p),d.lineTo(-f+v,p),d.quadraticCurveTo(-f,p,-f,p-v),d.lineTo(-f,-p+v),d.quadraticCurveTo(-f,-p,-f+v,-p);const g=new wi(d,{depth:.06,bevelEnabled:!1,curveSegments:12}),m=new Bt({color:"#a38142",roughness:.42,metalness:.65}),M=new N(g,m);M.position.z=-is/2-.07,this.boardGroup.add(M)}buildAmbientSnow(){const e=new Float32Array(420);for(let o=0;o<140;o++)e[o*3]=(Math.random()-.5)*18,e[o*3+1]=(Math.random()-.5)*11,e[o*3+2]=-1.5+Math.random()*8.5;const n=new ve;n.setAttribute("position",new Se(e,3));const i=new Mi({color:"#ffefd0",map:Gd(),size:.11,transparent:!0,opacity:.52,depthWrite:!1,blending:qe});return new Hi(n,i)}setActive(t){this.active=t,t||(this.draggingFlap=null,this.hoveredDay=null)}getBaseCameraZ(){return this.baseCameraZ}updateResponsiveCameraZ(t){const e=bt.degToRad(this.camera.fov),n=hs*.61/Math.tan(e/2),i=Ks*.57/(Math.tan(e/2)*Math.max(.55,t));this.baseCameraZ=Math.max(8.8,Math.max(n,i))}resize(t,e,n){const i=t/Math.max(1,e);this.camera.aspect=i,this.updateResponsiveCameraZ(i),this.camera.updateProjectionMatrix();for(const o of this.livePortalMats.values())o.uniforms.uResolution.value.set(t*n,e*n)}setLivePortalZoomFade(t,e){for(const[n,i]of this.livePortalMats)i.uniforms.uZoomFade.value=e===void 0||n===e?t:0}isDayPortalVisible(t){const e=this.flaps.get(t);return e?e.getPeelAmount()>.004:!1}getDayWorldCenter(t){const e=qs.find(o=>o.day===t)??qs[0],{x:n,y:i}=ta(e.col,e.row);return new P(n,i,-is/2+.02)}getOpenedDays(){const t=[];for(const[e,n]of this.flaps)n.isOpened()&&t.push(e);return t}restoreOpenedDays(t){for(const e of t){const n=this.flaps.get(e);n&&n.setOpenedImmediate()}}resealAllFlaps(){for(const t of this.flaps.values())t.reseal();this.sound.playPaperRustle(.55)}setPointerFromEvent(t,e){const n=e.getBoundingClientRect();this.pointerNdc.x=(t.clientX-n.left)/n.width*2-1,this.pointerNdc.y=-((t.clientY-n.top)/n.height)*2+1}onPointerMove(t,e){if(this.setPointerFromEvent(t,e),this.parallaxX=this.pointerNdc.x*.34,this.parallaxY=this.pointerNdc.y*.22,!this.active)return;if(this.draggingFlap){this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=new P;if(this.raycaster.ray.intersectPlane(this.dragPlane,r)){const a=this.dragStartX-r.x,l=this.dragStartPeel+a/(sn*.92),c=r.y-this.draggingFlap.centerY,h=[],{speed:u,tearingFresh:d}=this.draggingFlap.updateDrag(l,c,h);if(h.length>0?this.handleTearSnaps(h):u>.14&&this.sound.playPaperRustle(d?u*.95:u*.45),this.draggingFlap.consumeJustOpened()){const f=this.draggingFlap.config;this.draggingFlap=null,this.sound.playFlapCompleteRip(),this.callbacks.onCursorChange("pointer"),this.callbacks.onDayOpened(f)}}return}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const n=this.raycaster.intersectObjects(this.hitTargets,!1);let i=null,o=0;if(n.length>0){const r=n[0].object.userData.day;i=r;const a=this.flaps.get(r);a&&(o=n[0].point.y-a.centerY)}if(i!==this.hoveredDay)if(this.hoveredDay!==null&&this.flaps.get(this.hoveredDay)?.setHovered(!1),this.hoveredDay=i,i!==null){const r=this.flaps.get(i);r.setHovered(!0,o),r.isOpened()?this.callbacks.onCursorChange("pointer"):(this.callbacks.onCursorChange("grab"),this.sound.playCornerHover())}else this.callbacks.onCursorChange("default");else i!==null&&this.flaps.get(i).setHovered(!0,o)}onPointerDown(t,e){if(!this.active||t.button!==0)return;this.sound.unlock(),this.setPointerFromEvent(t,e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const n=this.raycaster.intersectObjects(this.hitTargets,!1);if(n.length===0)return;const i=n[0].object.userData.day,o=this.flaps.get(i);if(!o)return;if(o.isOpened()){this.callbacks.onPortalSelected(o.config);return}const r=new P;if(this.raycaster.ray.intersectPlane(this.dragPlane,r)){this.draggingFlap=o,this.dragStartX=r.x,this.dragStartPeel=Math.max(.06,o.getPeelAmount());const a=r.y-o.centerY;o.startDrag(a),this.callbacks.onCursorChange("grabbing"),this.sound.playPerforationSnap(.45),this.hasTriggeredFirstTear||(this.hasTriggeredFirstTear=!0,this.callbacks.onFirstTearStarted()),e.setPointerCapture(t.pointerId)}}onPointerUp(t,e){if(e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),!this.draggingFlap)return;const n=this.draggingFlap;this.draggingFlap=null;const i=[],o=n.endDrag(i);i.length>0&&this.handleTearSnaps(i),o?(n.consumeJustOpened(),this.sound.playFlapCompleteRip(),this.callbacks.onCursorChange("pointer"),this.callbacks.onDayOpened(n.config)):(Math.abs(n.getPeelAmount()-this.dragStartPeel)<.06&&n.getPeelAmount()<.18&&(n.nudgeCorner(),this.callbacks.onQuickTapHint?.()),this.sound.playPaperRustle(.32),this.callbacks.onCursorChange(this.hoveredDay===n.config.day?"grab":"default"))}handleTearSnaps(t){let e=0;for(const n of t){e=Math.max(e,n.intensity);const i=3;for(let o=0;o<i&&!(this.scraps.length>140);o++){const r=Math.random()>.35,a=new ke({color:r?"#f3e9d6":n.cardColor,side:xe,transparent:!0,opacity:.96}),l=new N(this.scrapGeo,a);l.position.copy(n.worldPosition),l.position.x+=(Math.random()-.5)*.08,l.position.y+=(Math.random()-.5)*.08;const c=.5+Math.random()*1.1,h=.4+Math.random()*.9;l.scale.set(c,h,1),l.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),l.renderOrder=8,this.scene.add(l),this.scraps.push({mesh:l,vel:new P(n.edgeNormal.x*(.4+Math.random()*.85)+(Math.random()-.5)*.8,n.edgeNormal.y*(.35+Math.random()*.65)+.35+Math.random()*.4,.55+Math.random()*.95),rotVel:new P((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*12),life:0,maxLife:1+Math.random()*.8,isSpark:!1})}if(Math.random()>.25&&this.scraps.length<=145){const o=new ke({color:n.portalColor,transparent:!0,opacity:1,blending:qe,depthWrite:!1}),r=new N(this.sparkGeo,o);r.position.copy(n.worldPosition),r.renderOrder=9,this.scene.add(r),this.scraps.push({mesh:r,vel:new P((Math.random()-.5)*.9,.45+Math.random()*.95,.4+Math.random()*.7),rotVel:new P,life:0,maxLife:.65+Math.random()*.55,isSpark:!0})}}this.sound.playPerforationSnap(e)}update(t,e,n){for(const[o,r]of this.flaps){r.update(t,e);const a=this.portalLights.get(o);if(a){const l=r.getRevealRatio(),c=this.livePortalMats.has(o),h=.88+.12*Math.sin(e*7.4+o)*Math.cos(e*4.3);a.intensity=l*(c?2.4:1.1)*h}}for(const[o,r]of this.livePortalMats){const a=this.flaps.get(o);r.uniforms.uTime.value=e,r.uniforms.uReveal.value=a?a.getRevealRatio():0}for(const[o,r]of this.mysteryMats){r.uniforms.uTime.value=e;const a=this.hoveredDay===o?1:0;r.uniforms.uHover.value+=(a-r.uniforms.uHover.value)*Math.min(1,t*6)}if(n){const o=this.parallaxX,r=.05+this.parallaxY;this.camera.position.x+=(o-this.camera.position.x)*Math.min(1,t*4.2),this.camera.position.y+=(r-this.camera.position.y)*Math.min(1,t*4.2),this.camera.position.z+=(this.baseCameraZ-this.camera.position.z)*Math.min(1,t*4.5),this.camera.lookAt(0,.02,0)}for(let o=this.scraps.length-1;o>=0;o--){const r=this.scraps[o];if(r.life+=t,r.life>=r.maxLife){this.scene.remove(r.mesh),r.mesh.material.dispose(),this.scraps.splice(o,1);continue}const a=r.life/r.maxLife;if(r.isSpark){r.vel.multiplyScalar(Math.pow(.28,t)),r.vel.y+=.35*t,r.mesh.position.addScaledVector(r.vel,t);const l=1-a;r.mesh.scale.setScalar(Math.max(.01,l)),r.mesh.material.opacity=1-a*a}else r.vel.x*=Math.pow(.18,t),r.vel.z*=Math.pow(.22,t),r.vel.y-=2.4*t,r.vel.x+=Math.sin(e*9+o*2.3)*.45*t,r.mesh.position.addScaledVector(r.vel,t),r.mesh.rotation.x+=r.rotVel.x*t,r.mesh.rotation.y+=r.rotVel.y*t,r.mesh.rotation.z+=r.rotVel.z*t,r.mesh.material.opacity=1-bt.smoothstep(a,.65,1)}const i=this.snowPoints.geometry.attributes.position;for(let o=0;o<i.count;o++){let r=i.getY(o)-t*(.14+o%5*.03),a=i.getX(o)+Math.sin(e*.6+o)*t*.08;r<-5.6&&(r=5.6,a=(Math.random()-.5)*18),i.setXY(o,a,r)}i.needsUpdate=!0}}const jo=5.6,Jo=6.5,ha=.82,Vd=47.4,Hd=85.15;function mc(s,t){const e=(s-Vd)/100*jo*ha,n=(Hd-t)/100*Jo*ha;return[e,n]}function fy(s,t){const e=s/(jo*ha)*100+Vd,n=Hd-t/(Jo*ha)*100;return[e,n]}function Vc(s,t=10){const e=s.length,n=[];for(let i=0;i<e;i++){const o=s[i],r=s[(i+1)%e],a=o.sharp?o:s[(i-1+e)%e],l=r.sharp?r:s[(i+2)%e],c=o.sharp?(r.x-o.x)*.75:(r.x-a.x)*.5,h=o.sharp?(r.y-o.y)*.75:(r.y-a.y)*.5,u=r.sharp?(r.x-o.x)*.75:(l.x-o.x)*.5,d=r.sharp?(r.y-o.y)*.75:(l.y-o.y)*.5;for(let f=0;f<t;f++){const p=f/t,v=p*p,g=v*p,m=2*g-3*v+1,M=g-2*v+p,x=-2*g+3*v,y=g-v;n.push([m*o.x+M*c+x*r.x+y*u,m*o.y+M*h+x*r.y+y*d])}}return n}const Hc=[{x:50.2,y:4,sharp:!0},{x:55.6,y:7.4},{x:58.9,y:13.8},{x:58,y:20.8},{x:54.4,y:27},{x:50.6,y:31.8},{x:49.6,y:36.4},{x:51.6,y:39.8,sharp:!0},{x:53.2,y:34.4},{x:57.6,y:29.8},{x:62.6,y:26.2},{x:64.2,y:23},{x:63.7,y:21.7,sharp:!0},{x:68.5,y:24.4},{x:70.6,y:29.5},{x:67.8,y:35},{x:66.2,y:39.6},{x:68.2,y:43.8},{x:70.6,y:46.8,sharp:!0},{x:72.5,y:43.4},{x:73,y:39.6},{x:75.5,y:36.6,sharp:!0},{x:78.8,y:40.4},{x:81.2,y:46.4},{x:83.2,y:52.8},{x:82,y:58.2},{x:79.8,y:61.6,sharp:!0},{x:83.4,y:58.3},{x:87.4,y:56.8},{x:90.6,y:57.9,sharp:!0},{x:89,y:61.2},{x:89.2,y:65.4},{x:90.4,y:69.8},{x:88.8,y:74.6},{x:84.8,y:78.8},{x:78.4,y:81.9},{x:70,y:83.9},{x:60,y:84.9},{x:47.4,y:85.2},{x:35,y:84.8},{x:25,y:83.4},{x:16.4,y:80.5},{x:9.8,y:76.2},{x:5.8,y:71.2},{x:4.5,y:67.7,sharp:!0},{x:8.6,y:66.8},{x:12.2,y:65.5,sharp:!0},{x:8,y:61.6},{x:5.8,y:56.2},{x:6.4,y:50.8},{x:8.4,y:46.8},{x:8.2,y:43.7,sharp:!0},{x:12.6,y:44.8},{x:16,y:48.6},{x:19.6,y:51,sharp:!0},{x:18.6,y:45.4},{x:19.4,y:39.2},{x:22.6,y:33.4},{x:24.4,y:29.6},{x:24,y:27.6,sharp:!0},{x:27.6,y:30.2},{x:28.4,y:35.2},{x:29.2,y:39.2},{x:33.4,y:42.2},{x:38,y:44.8,sharp:!0},{x:39.4,y:40.6},{x:37.2,y:36.2},{x:33.8,y:32.2},{x:32.8,y:27.6},{x:34.8,y:23.2},{x:39.4,y:19.4},{x:45.2,y:15.6},{x:49.4,y:11.4},{x:51.2,y:7.4}],Wd=[[{x:53.5,y:9.2,sharp:!0},{x:56.6,y:14},{x:55.6,y:20.8},{x:51.6,y:27.4},{x:48,y:32.6},{x:48,y:37.6},{x:52,y:42.2},{x:55.4,y:45,sharp:!0},{x:55.4,y:36.8},{x:59.6,y:32.2},{x:65,y:28},{x:67.2,y:25.8,sharp:!0},{x:68.4,y:29.6},{x:65.2,y:35.6},{x:64,y:40.8},{x:66.8,y:46.2},{x:65.2,y:52.2},{x:60.6,y:56.6},{x:59.6,y:60.4,sharp:!0},{x:68,y:56.4},{x:74.6,y:52},{x:77.2,y:46.2},{x:77.2,y:44,sharp:!0},{x:79.8,y:48.4},{x:80.5,y:54.4},{x:78,y:60.2},{x:72.2,y:63.4},{x:65,y:64.2},{x:59.4,y:67.6},{x:55,y:71.2,sharp:!0},{x:57.6,y:63.8},{x:55.4,y:58},{x:58.2,y:53},{x:56,y:49.4,sharp:!0},{x:52.4,y:53.2},{x:49.8,y:51},{x:51.2,y:45.4},{x:48.8,y:41.2,sharp:!0},{x:45.6,y:45.6},{x:43.4,y:48.4},{x:42.6,y:44.6,sharp:!0},{x:40.6,y:48.4},{x:42.4,y:53.4},{x:39.2,y:59.2},{x:38.2,y:63.6,sharp:!0},{x:36.2,y:57.8},{x:34.4,y:54.4},{x:32.8,y:60.2},{x:31.4,y:65.8,sharp:!0},{x:30.6,y:57.8},{x:27.6,y:52},{x:22.8,y:48.2},{x:21,y:43.6},{x:24.4,y:44.6,sharp:!0},{x:22,y:39.8},{x:24.4,y:35},{x:25.4,y:33.2,sharp:!0},{x:26.8,y:38.4},{x:29.8,y:43.2},{x:34.6,y:46.2},{x:35.6,y:51.8,sharp:!0},{x:37.8,y:47.4},{x:41.2,y:43.4},{x:41.6,y:37.6},{x:37.4,y:32.4},{x:35.2,y:27.8},{x:37.6,y:23.6},{x:43,y:19.6},{x:49,y:15}],[{x:10.6,y:48.6,sharp:!0},{x:14,y:53.2},{x:20.6,y:56.2},{x:26.6,y:59},{x:30,y:63.8},{x:34,y:66.8},{x:35.2,y:71.2,sharp:!0},{x:29.8,y:69.2},{x:26.2,y:65.4},{x:23.2,y:63.4},{x:24.8,y:69.8},{x:27.4,y:74.2,sharp:!0},{x:21.4,y:73.6},{x:17.8,y:71},{x:21,y:77.2},{x:27.6,y:80.2},{x:36.2,y:82.8,sharp:!0},{x:25.4,y:81.6},{x:16,y:78.2},{x:9.4,y:73.2},{x:7.4,y:70,sharp:!0},{x:13.8,y:71},{x:16.8,y:68.8},{x:14.6,y:64},{x:10.2,y:59.2},{x:8.6,y:54}],[{x:86.4,y:61.6,sharp:!0},{x:87.6,y:66.4},{x:86.2,y:72.2},{x:81.4,y:76.8},{x:73.2,y:80.2},{x:62.6,y:82,sharp:!0},{x:69.4,y:78.4},{x:71.2,y:74.8},{x:66.2,y:76},{x:62.2,y:74.8,sharp:!0},{x:66.4,y:70},{x:68.4,y:65.2},{x:66.6,y:64},{x:71.2,y:60.4},{x:74.8,y:61.6},{x:73.2,y:66.4},{x:71.2,y:70.2},{x:76.8,y:69.2},{x:82.6,y:66}],[{x:47.6,y:55.2,sharp:!0},{x:50.6,y:58.6},{x:50.8,y:63.4},{x:54.4,y:66.4},{x:56.2,y:69.6},{x:59.6,y:72.8},{x:60.8,y:77.6},{x:55.6,y:82},{x:52.6,y:82.6,sharp:!0},{x:54.4,y:78.4},{x:50.2,y:79.6},{x:49,y:76},{x:45.6,y:77.6},{x:44.2,y:74.2},{x:41.2,y:72.2},{x:38.6,y:69.2},{x:37.8,y:66.6,sharp:!0},{x:41.6,y:68.2},{x:43.2,y:64.6},{x:43.8,y:59.8}],[{x:32.8,y:71.4,sharp:!0},{x:37.6,y:73.2},{x:42,y:76.4},{x:43.8,y:81.2},{x:39.4,y:82.6},{x:34.4,y:81.2},{x:31.4,y:77.4},{x:31.6,y:73.6}]],Xd=[[{x:20.6,y:64.2,sharp:!0},{x:23,y:67.2},{x:23.2,y:71.2},{x:19.8,y:70.2},{x:18.8,y:66.8}]];function ea(s,t,e,n,i){const o=1-i,r=o*o,a=i*i;return[r*o*s[0]+3*r*i*t[0]+3*o*a*e[0]+a*i*n[0],r*o*s[1]+3*r*i*t[1]+3*o*a*e[1]+a*i*n[1]]}function ou(s,t,e,n=0){const i=t[0]-s[0],o=t[1]-s[1],r=Math.hypot(i,o);if(r<.001)return[s,t];const a=i/r,l=o/r,c=-l,h=a,u=(g,m)=>{const M=Math.sin(g*Math.PI)*n;return[s[0]+a*(g*r)+c*(m+M),s[1]+l*(g*r)+h*(m+M)]};if(e.length===0){const g=[];for(let M=0;M<=8;M++)g.push(u(M/8,0));return g}const d=[...e].sort((g,m)=>g.t-m.t),f=[s];let p=0;for(const g of d){const m=Math.min(g.size??2.35,r*.22),M=m*1.12/r,x=m*.44/r,y=m*.96/r,_=m*1.48*g.side,T=-m*.14*g.side,E=(g.skew??0)*m/r,A=Math.max(p+.02,g.t-M),b=Math.min(.98,g.t+M);if(b-A<.06)continue;const S=3;for(let Ct=1;Ct<=S;Ct++)f.push(u(p+(A-p)*Ct/S,0));const D=(A+b)*.5+E,F=D-x,k=D+x,G=D-y,Y=D+y,j=u(A,0),ot=u(A+(F-A)*.7,T),Q=u(F-x*.12,_*.16),yt=u(F,_*.42),_t=u(G-x*.18,_*.72),Mt=u(G+y*.2,_*1.04),Rt=u(D,_),Wt=u(Y-y*.2,_*1.04),K=u(Y+x*.18,_*.72),dt=u(k,_*.42),V=u(k+x*.12,_*.16),J=u(b-(b-k)*.7,T),at=u(b,0),xt=[[j,ot,Q,yt],[yt,_t,Mt,Rt],[Rt,Wt,K,dt],[dt,V,J,at]];for(const[Ct,Lt,it,q]of xt)for(let R=1;R<=6;R++)f.push(ea(Ct,Lt,it,q,R/6));p=b}const v=3;for(let g=1;g<=v;g++)f.push(u(p+(1-p)*g/v,0));return f}const py="let's make a game together!";function al(s){const t=[15.4,73.2],e=[34.5,81.2],n=[60.8,81.2],i=[79.8,73.4],[o,r]=ea(t,e,n,i,s),a=.002,[l,c]=ea(t,e,n,i,Math.max(0,s-a)),[h,u]=ea(t,e,n,i,Math.min(1,s+a)),d=Math.atan2((u-c)*Jo,(h-l)*jo);return{gx:o,gy:r,angle:d}}const ru={T0:[0,0],T1:[32,0],T2:[61,0],T3:[70.8,0],T4:[100,0],A0:[0,18],A1:[31.5,17.8],A2:[60.8,18.2],B1:[31.2,28.4],B2:[55.2,29],C0:[0,40.8],C1:[17,40.8],C2:[35.2,40.4],C3:[52,40.2],C4:[70.6,42.5],D0:[0,52],D1:[19.8,51.6],D2:[35.4,51.4],D3:[51.8,51.6],D4:[69.6,51.2],D5:[100,49.5],E0:[0,62],E1:[21.5,62],E2:[36.2,62.6],E3:[52.6,62.4],E4:[68.8,62],E5:[79.7,61.6],E6:[88,51.5],F0:[0,67.4],F1:[24.2,70],F2:[39.2,71.8],F3:[54.6,71.8],F4:[68.4,69.8],F5:[100,67.2],G0:[0,92],G1:[26.8,92],G2:[40.4,92],G3:[54.2,92],G4:[67.8,92],G5:[100,92]};function au(s,t){return`${s}->${t}`}const lu={"A1->A2":{tabs:[{t:.72,side:1,size:2.15,skew:-.08}],bow:.9},"B1->B2":{tabs:[{t:.28,side:-1,size:1.95},{t:.68,side:1,size:2.2}],bow:.4},"C1->C2":{tabs:[{t:.5,side:1,size:2.05}],bow:.5},"C2->C3":{tabs:[{t:.54,side:-1,size:2.25}],bow:-.5},"C3->C4":{tabs:[{t:.5,side:1,size:2.2}],bow:.6},"D1->D2":{tabs:[{t:.48,side:-1,size:2.15}],bow:.3},"D2->D3":{tabs:[{t:.52,side:1,size:2.25}],bow:-.4},"D3->D4":{tabs:[{t:.5,side:-1,size:2.25}],bow:.5},"D4->D5":{tabs:[{t:.24,side:1,size:2.05}],bow:.4},"E0->E1":{tabs:[{t:.62,side:1,size:2}],bow:-.4},"E1->E2":{tabs:[{t:.48,side:1,size:2.15}],bow:.4},"E2->E3":{tabs:[{t:.52,side:-1,size:2.25}],bow:-.3},"E3->E4":{tabs:[{t:.48,side:1,size:2.2}],bow:.4},"E4->E5":{tabs:[{t:.52,side:-1,size:2.05}],bow:-.3},"F0->F1":{tabs:[{t:.62,side:-1,size:1.85}],bow:-.6},"F1->F2":{tabs:[{t:.5,side:1,size:1.95}],bow:.3},"F2->F3":{tabs:[{t:.5,side:-1,size:2}],bow:.2},"F3->F4":{tabs:[{t:.5,side:1,size:1.95}],bow:.3},"F4->F5":{tabs:[{t:.34,side:-1,size:1.9}],bow:-.6},"C2->D2":{tabs:[{t:.5,side:1,size:2}],bow:-.3},"C3->D3":{tabs:[{t:.48,side:-1,size:2.05}],bow:.3},"C4->D4":{tabs:[{t:.55,side:1,size:1.8}],bow:-.2},"D1->E1":{tabs:[{t:.5,side:-1,size:1.95}],bow:.3},"D2->E2":{tabs:[{t:.52,side:-1,size:2.05}],bow:-.3},"D3->E3":{tabs:[{t:.48,side:1,size:2.1}],bow:.3},"D4->E4":{tabs:[{t:.52,side:-1,size:2.05}],bow:-.3},"E1->F1":{tabs:[{t:.5,side:1,size:1.65}],bow:.2},"E2->F2":{tabs:[{t:.5,side:1,size:1.75}],bow:-.2},"E3->F3":{tabs:[{t:.5,side:-1,size:1.75}],bow:.2},"E4->F4":{tabs:[{t:.5,side:1,size:1.7}],bow:-.2},"F1->G1":{tabs:[{t:.38,side:-1,size:1.8}],bow:.2},"F2->G2":{tabs:[{t:.42,side:1,size:1.85}],bow:-.2},"F3->G3":{tabs:[{t:.42,side:-1,size:1.85}],bow:.2},"F4->G4":{tabs:[{t:.38,side:1,size:1.8}],bow:-.2}},my=[{id:"r0-apex",label:"Center Apex",row:0,hasMessage:!1,verts:["T1","T2","A2","A1"]},{id:"r1-upper",label:"Upper Crown",row:1,hasMessage:!1,verts:["A1","A2","B2","B1"]},{id:"r2-left",label:"Left Spire",row:2,hasMessage:!1,verts:["T0","T1","A1","B1","C2","C1","C0","A0"]},{id:"r2-center",label:"Center Waist",row:2,hasMessage:!1,verts:["B1","B2","C3","C2"]},{id:"r2-right",label:"Right Spire",row:2,hasMessage:!1,verts:["T2","T3","C4","C3","B2","A2"]},{id:"r3-left",label:"Left Shoulder",row:3,hasMessage:!1,verts:["C1","C2","D2","D1"]},{id:"r3-center",label:"Inner Blaze",row:3,hasMessage:!1,verts:["C2","C3","D3","D2"]},{id:"r3-right",label:"Right Shoulder",row:3,hasMessage:!1,verts:["C3","C4","D4","D3"]},{id:"r3-far-right",label:"East Tip",row:3,hasMessage:!1,verts:["T3","T4","D5","D4","C4"]},{id:"r4-far-left",label:"West Tongue",row:4,hasMessage:!1,verts:["C0","C1","D1","E1","E0","D0"]},{id:"r4-left",label:"Left Hearth",row:4,hasMessage:!1,verts:["D1","D2","E2","E1"]},{id:"r4-center",label:"Flame Heart",row:4,hasMessage:!1,verts:["D2","D3","E3","E2"]},{id:"r4-right",label:"Right Hearth",row:4,hasMessage:!1,verts:["D3","D4","E4","E3"]},{id:"r4-far-right",label:"East Flank",row:4,hasMessage:!1,verts:["D4","D5","E6","E5","E4"]},{id:"r5-left",label:"Lower Left",row:5,hasMessage:!1,verts:["E1","E2","F2","F1"]},{id:"r5-center",label:"Ember Core",row:5,hasMessage:!1,verts:["E2","E3","F3","F2"]},{id:"r5-right",label:"Lower Right",row:5,hasMessage:!1,verts:["E3","E4","F4","F3"]},{id:"r6-msg-0",label:"Base Left Wing",row:6,hasMessage:!0,verts:["E0","E1","F1","G1","G0","F0"]},{id:"r6-msg-1",label:"Base Inner Left",row:6,hasMessage:!0,verts:["F1","F2","G2","G1"]},{id:"r6-msg-2",label:"Base Keystone",row:6,hasMessage:!0,verts:["F2","F3","G3","G2"]},{id:"r6-msg-3",label:"Base Inner Right",row:6,hasMessage:!0,verts:["F3","F4","G4","G3"]},{id:"r6-msg-4",label:"Base Right Wing",row:6,hasMessage:!0,verts:["E4","E5","E6","F5","G5","G4","F4"]}];function gy(s){const t=[],e=s.verts;for(let n=0;n<e.length;n++){const i=e[n],o=e[(n+1)%e.length],r=ru[i],a=ru[o],l=lu[au(i,o)],c=lu[au(o,i)];let h;l?h=ou(r,a,l.tabs,l.bow??0):c?h=ou(a,r,c.tabs,c.bow??0).reverse():h=[r,a];for(let u=0;u<h.length-1;u++)t.push(h[u])}return t}const gc={classic:{id:"classic",label:"Classic Flame",outerColor:"#ad0c14",outerDark:"#7c060c",innerColor:"#fa6a0f",innerHot:"#ff8724",outlineLip:"#520307",standColor:"#c20e15",tenonColor:"#fa6e14",sideTint:"#8e1312",textFill:"#fff2cc",textStroke:"#4c0508",textGlow:"#ffcf6b"},lavender:{id:"lavender",label:"Lavender Flame",outerColor:"#8d6cc8",outerDark:"#6b4ca6",innerColor:"#dfa6d4",innerHot:"#ecc0e4",outlineLip:"#4c327a",standColor:"#8f6dca",tenonColor:"#dfa6d4",sideTint:"#7252ab",textFill:"#fff8ec",textStroke:"#382061",textGlow:"#f9d8ff"},amber:{id:"amber",label:"Solar Amber",outerColor:"#f5be0b",outerDark:"#d69c00",innerColor:"#ea520a",innerHot:"#ff6e1a",outlineLip:"#8a2b02",standColor:"#f5c009",tenonColor:"#ea520a",sideTint:"#c97e0a",textFill:"#fff9e6",textStroke:"#661a00",textGlow:"#ffe078"}},ln=1536,ze=1536;function Uo(s,t,e=12){const n=Vc(t,e);s.beginPath();for(let i=0;i<n.length;i++){const o=n[i][0]/100*ln,r=n[i][1]/100*ze;i===0?s.moveTo(o,r):s.lineTo(o,r)}s.closePath()}function Yd(s,t){s.save(),s.strokeStyle=`rgba(255, 255, 255, ${t})`,s.lineWidth=1;for(let e=-ze;e<ln+ze;e+=5)s.beginPath(),s.moveTo(e,0),s.lineTo(e-ze*.85,ze),s.stroke();s.strokeStyle=`rgba(0, 0, 0, ${t*.7})`;for(let e=-ze+2;e<ln+ze;e+=5)s.beginPath(),s.moveTo(e,0),s.lineTo(e-ze*.85,ze),s.stroke();s.restore()}function ll(s,t,e){const i='700 58px "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif';s.save(),s.font=i,s.textAlign="center",s.textBaseline="middle";const o=220,r=[],a=[0];let l=al(0);r.push(0);for(let x=1;x<=o;x++){const y=x/o,_=al(y),T=(_.gx-l.gx)/100*jo,E=(_.gy-l.gy)/100*Jo;a.push(a[x-1]+Math.hypot(T,E)),r.push(y),l=_}const c=a[o],h=x=>{const y=Math.max(0,Math.min(c,x));let _=0,T=o;for(;_<T-1;){const b=_+T>>1;a[b]<=y?_=b:T=b}const E=a[T]-a[_],A=E>0?(y-a[_])/E:0;return r[_]+(r[T]-r[_])*A},u=[...py],d=4.2,f=u.map(x=>x===" "?58*.34:s.measureText(x).width+d),p=f.reduce((x,y)=>x+y,0),v=Jo/jo,g=c*.94,m=(c-g)*.5;let M=0;for(let x=0;x<u.length;x++){const y=u[x],_=f[x],T=(M+_*.5)/p;if(M+=_,y===" ")continue;const E=h(m+T*g),{gx:A,gy:b,angle:S}=al(E),D=A/100*ln,F=b/100*ze;if(s.save(),s.translate(D,F),s.scale(v,1),s.rotate(S),t==="albedo"){s.save(),s.shadowColor="rgba(20, 2, 2, 0.78)",s.shadowBlur=7,s.shadowOffsetY=2.5,s.lineJoin="round",s.lineWidth=9.5,s.strokeStyle=e.textStroke,s.strokeText(y,0,0),s.restore();const k=s.createLinearGradient(0,-58*.45,0,58*.45);k.addColorStop(0,"#fffdf5"),k.addColorStop(.55,e.textFill),k.addColorStop(1,"#f0c672"),s.fillStyle=k,s.fillText(y,0,0),s.lineWidth=1.2,s.strokeStyle="rgba(85, 22, 6, 0.42)",s.strokeText(y,0,0)}else t==="emissive"?(s.shadowColor=e.textGlow,s.shadowBlur=16,s.fillStyle=e.textGlow,s.fillText(y,0,0),s.shadowBlur=6,s.fillStyle="#fff5d6",s.fillText(y,0,0)):(s.lineJoin="round",s.lineWidth=8,s.strokeStyle="#383838",s.strokeText(y,0,0),s.fillStyle="#f2f2f2",s.fillText(y,0,0));s.restore()}s.restore()}function cu(s,t){const e=s.createLinearGradient(0,ze*.04,0,ze*.88);e.addColorStop(0,t.outerColor),e.addColorStop(.7,t.outerColor),e.addColorStop(1,t.outerDark),s.fillStyle=e,s.fillRect(0,0,ln,ze);const n=s.createLinearGradient(0,ze*.08,0,ze*.84);n.addColorStop(0,t.innerHot),n.addColorStop(.55,t.innerColor),n.addColorStop(1,t.innerHot),s.save(),Uo(s,Hc,12),s.clip();for(const i of Wd)Uo(s,i,12),s.fillStyle=n,s.fill(),s.lineWidth=4.2,s.strokeStyle=t.outlineLip,s.globalAlpha=.5,s.stroke(),s.globalAlpha=1;for(const i of Xd)Uo(s,i,10),s.fillStyle=e,s.fill(),s.lineWidth=3.5,s.strokeStyle=t.outlineLip,s.globalAlpha=.45,s.stroke(),s.globalAlpha=1;Yd(s,.026),s.restore()}function hu(s){const t=gc[s],e=document.createElement("canvas");e.width=ln,e.height=ze;const n=e.getContext("2d");cu(n,t),ll(n,"albedo",t);const i=document.createElement("canvas");i.width=ln,i.height=ze;const o=i.getContext("2d");cu(o,t);const r=document.createElement("canvas");r.width=ln,r.height=ze;const a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,ln,ze);const l=a.createRadialGradient(ln*.48,ze*.62,ln*.05,ln*.48,ze*.62,ln*.36);l.addColorStop(0,"rgba(255, 110, 24, 0.22)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),a.fillStyle=l,a.fillRect(0,0,ln,ze),ll(a,"emissive",t);const c=document.createElement("canvas");c.width=ln,c.height=ze;const h=c.getContext("2d");h.fillStyle="#9c9c9c",h.fillRect(0,0,ln,ze);for(const v of Wd)Uo(h,v,10),h.fillStyle="#7c7c7c",h.fill(),h.lineWidth=4,h.strokeStyle="#505050",h.stroke();for(const v of Xd)Uo(h,v,10),h.fillStyle="#9c9c9c",h.fill();Yd(h,.09),ll(h,"bump",t);const u=new me(e);u.colorSpace=ue,u.anisotropy=8;const d=new me(i);d.colorSpace=ue,d.anisotropy=8;const f=new me(r);f.colorSpace=ue,f.anisotropy=4;const p=new me(c);return p.anisotropy=4,{frontMap:u,backMap:d,emissiveMap:f,bumpMap:p,dispose:()=>{u.dispose(),d.dispose(),f.dispose(),p.dispose()}}}function vy(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d");e.fillStyle="#2d1e15",e.fillRect(0,0,1024,1024);const n=1024*.5,i=1024*.5;for(let a=8;a<1024*.72;a+=6){const l=Math.sin(a*.14)*.5+.5;e.strokeStyle=l>.5?`rgba(88, 56, 36, ${.14+l*.14})`:`rgba(18, 10, 6, ${.18+(1-l)*.12})`,e.lineWidth=2.6,e.beginPath(),e.arc(n,i,a,0,Math.PI*2),e.stroke()}e.strokeStyle="rgba(12, 7, 4, 0.36)",e.lineWidth=3;for(let a=128;a<1024;a+=128)e.beginPath(),e.moveTo(0,a),e.lineTo(1024,a),e.stroke();const o=e.createRadialGradient(n,i,1024*.16,n,i,1024*.52);o.addColorStop(0,"rgba(255, 178, 92, 0.08)"),o.addColorStop(1,"rgba(6, 4, 3, 0.52)"),e.fillStyle=o,e.fillRect(0,0,1024,1024);const r=new me(t);return r.colorSpace=ue,r.anisotropy=8,r}/**
 * splaytree v3.2.4
 * Fast Splay tree for Node and browser
 *
 * @author Alexander Milevski <alex@milevski.co>
 * @license MIT
 * @preserve
 */var Yi=class{constructor(s,t){this.next=null,this.key=s,this.data=t,this.left=null,this.right=null}};function yy(s,t){return s>t?1:s<t?-1:0}function pi(s,t,e){let n=new Yi(null,null),i=n,o=n;for(;;){let r=e(s,t.key);if(r<0){if(t.left===null)break;if(e(s,t.left.key)<0){let a=t.left;if(t.left=a.right,a.right=t,t=a,t.left===null)break}o.left=t,o=t,t=t.left}else if(r>0){if(t.right===null)break;if(e(s,t.right.key)>0){let a=t.right;if(t.right=a.left,a.left=t,t=a,t.right===null)break}i.right=t,i=t,t=t.right}else break}return i.right=t.left,o.left=t.right,t.left=n.right,t.right=n.left,t}function cl(s,t,e,n){let i=new Yi(s,t);if(e===null)return i.left=i.right=null,i;e=pi(s,e,n);let o=n(s,e.key);return o<0?(i.left=e.left,i.right=e,e.left=null):o>=0&&(i.right=e.right,i.left=e,e.right=null),i}function uu(s,t,e){let n=null,i=null;if(t){t=pi(s,t,e);let o=e(t.key,s);o===0?(n=t.left,i=t.right):o<0?(i=t.right,t.right=null,n=t):(n=t.left,t.left=null,i=t)}return{left:n,right:i}}function xy(s,t,e){return t===null?s:(s===null||(t=pi(s.key,t,e),t.left=s),t)}function vc(s,t,e,n,i){if(s){n(`${t}${e?"└── ":"├── "}${i(s)}
`);let o=t+(e?"    ":"│   ");s.left&&vc(s.left,o,!1,n,i),s.right&&vc(s.right,o,!0,n,i)}}var Wc=class{constructor(s=yy){this._root=null,this._size=0,this._comparator=s}insert(s,t){return this._size++,this._root=cl(s,t,this._root,this._comparator)}add(s,t){let e=new Yi(s,t);this._root===null&&(e.left=e.right=null,this._size++,this._root=e);let n=this._comparator,i=pi(s,this._root,n),o=n(s,i.key);return o===0?this._root=i:(o<0?(e.left=i.left,e.right=i,i.left=null):o>0&&(e.right=i.right,e.left=i,i.right=null),this._size++,this._root=e),this._root}remove(s){this._root=this._remove(s,this._root,this._comparator)}_remove(s,t,e){let n;return t===null?null:(t=pi(s,t,e),e(s,t.key)===0?(t.left===null?n=t.right:(n=pi(s,t.left,e),n.right=t.right),this._size--,n):t)}pop(){let s=this._root;if(s){for(;s.left;)s=s.left;return this._root=pi(s.key,this._root,this._comparator),this._root=this._remove(s.key,this._root,this._comparator),{key:s.key,data:s.data}}return null}findStatic(s){let t=this._root,e=this._comparator;for(;t;){let n=e(s,t.key);if(n===0)return t;t=n<0?t.left:t.right}return null}find(s){return this._root&&(this._root=pi(s,this._root,this._comparator),this._comparator(s,this._root.key)!==0)?null:this._root}contains(s){let t=this._root,e=this._comparator;for(;t;){let n=e(s,t.key);if(n===0)return!0;t=n<0?t.left:t.right}return!1}forEach(s,t){let e=this._root,n=[],i=!1;for(;!i;)e===null?n.length===0?i=!0:(e=n.pop(),s.call(t,e),e=e.right):(n.push(e),e=e.left);return this}range(s,t,e,n){let i=[],o=this._comparator,r=this._root,a;for(;i.length!==0||r;)if(r)i.push(r),r=r.left;else{if(r=i.pop(),a=o(r.key,t),a>0)break;if(o(r.key,s)>=0&&e.call(n,r))return this;r=r.right}return this}keys(){let s=[];return this.forEach(({key:t})=>{s.push(t)}),s}values(){let s=[];return this.forEach(({data:t})=>{s.push(t)}),s}min(){return this._root?this.minNode(this._root).key:null}max(){return this._root?this.maxNode(this._root).key:null}minNode(s=this._root){if(s)for(;s.left;)s=s.left;return s}maxNode(s=this._root){if(s)for(;s.right;)s=s.right;return s}at(s){let t=this._root,e=!1,n=0,i=[];for(;!e;)if(t)i.push(t),t=t.left;else if(i.length>0){if(t=i.pop(),n===s)return t;n++,t=t.right}else e=!0;return null}next(s){let t=this._root,e=null;if(s.right){for(e=s.right;e.left;)e=e.left;return e}let n=this._comparator;for(;t;){let i=n(s.key,t.key);if(i===0)break;i<0?(e=t,t=t.left):t=t.right}return e}prev(s){let t=this._root,e=null;if(s.left!==null){for(e=s.left;e.right;)e=e.right;return e}let n=this._comparator;for(;t;){let i=n(s.key,t.key);if(i===0)break;i<0?t=t.left:(e=t,t=t.right)}return e}clear(){return this._root=null,this._size=0,this}toList(){return by(this._root)}load(s,t=[],e=!1){let n=s.length,i=this._comparator;if(e&&Mc(s,t,0,n-1,i),this._root===null)this._root=yc(s,t,0,n),this._size=n;else{let o=wy(this.toList(),My(s,t),i);n=this._size+n,this._root=xc({head:o},0,n),this._size=n}return this}isEmpty(){return this._root===null}get size(){return this._size}get root(){return this._root}toString(s=t=>String(t.key)){let t=[];return vc(this._root,"",!0,e=>t.push(e),s),t.join("")}update(s,t,e){let n=this._comparator;this._root===null?this._size++:(this._root=pi(s,this._root,n),n(s,this._root.key)!==0&&this._size++);let{left:i,right:o}=uu(s,this._root,n);n(s,t)<0?o=cl(t,e,o,n):i=cl(t,e,i,n),this._root=xy(i,o,n)}split(s){return uu(s,this._root,this._comparator)}*[Symbol.iterator](){let s=this._root,t=[],e=!1;for(;!e;)s===null?t.length===0?e=!0:(s=t.pop(),yield s,s=s.right):(t.push(s),s=s.left)}};function yc(s,t,e,n){let i=n-e;if(i>0){let o=e+Math.floor(i/2),r=s[o],a=t[o],l=new Yi(r,a);return l.left=yc(s,t,e,o),l.right=yc(s,t,o+1,n),l}return null}function My(s,t){let e=new Yi(null,null),n=e;for(let i=0;i<s.length;i++)n=n.next=new Yi(s[i],t[i]);return n.next=null,e.next}function by(s){let t=s,e=[],n=!1,i=new Yi(null,null),o=i;for(;!n;)t?(e.push(t),t=t.left):e.length>0?(t=o=o.next=e.pop(),t=t.right):n=!0;return o.next=null,i.next}function xc(s,t,e){let n=e-t;if(n>0){let i=t+Math.floor(n/2),o=xc(s,t,i),r=s.head;return r.left=o,s.head=s.head.next,r.right=xc(s,i+1,e),r}return null}function wy(s,t,e){let n=new Yi(null,null),i=n,o=s,r=t;for(;o!==null&&r!==null;)e(o.key,r.key)<0?(i.next=o,o=o.next):(i.next=r,r=r.next),i=i.next;return o===null?r!==null&&(i.next=r):i.next=o,n.next}function Mc(s,t,e,n,i){if(e>=n)return;let o=s[e+n>>1],r=e-1,a=n+1;for(;;){do r++;while(i(s[r],o)<0);do a--;while(i(s[a],o)>0);if(r>=a)break;let l=s[r];s[r]=s[a],s[a]=l,l=t[r],t[r]=t[a],t[a]=l}Mc(s,t,e,a,i),Mc(s,t,a+1,n,i)}const xi=11102230246251565e-32,an=134217729,_y=(3+8*xi)*xi;function hl(s,t,e,n,i){let o,r,a,l,c=t[0],h=n[0],u=0,d=0;h>c==h>-c?(o=c,c=t[++u]):(o=h,h=n[++d]);let f=0;if(u<s&&d<e)for(h>c==h>-c?(r=c+o,a=o-(r-c),c=t[++u]):(r=h+o,a=o-(r-h),h=n[++d]),o=r,a!==0&&(i[f++]=a);u<s&&d<e;)h>c==h>-c?(r=o+c,l=r-o,a=o-(r-l)+(c-l),c=t[++u]):(r=o+h,l=r-o,a=o-(r-l)+(h-l),h=n[++d]),o=r,a!==0&&(i[f++]=a);for(;u<s;)r=o+c,l=r-o,a=o-(r-l)+(c-l),c=t[++u],o=r,a!==0&&(i[f++]=a);for(;d<e;)r=o+h,l=r-o,a=o-(r-l)+(h-l),h=n[++d],o=r,a!==0&&(i[f++]=a);return(o!==0||f===0)&&(i[f++]=o),f}function Sy(s,t){let e=t[0];for(let n=1;n<s;n++)e+=t[n];return e}function At(s){return new Float64Array(s)}const Ty=(3+16*xi)*xi,Ey=(2+12*xi)*xi,Ay=(9+64*xi)*xi*xi,Gs=At(4),du=At(8),fu=At(12),pu=At(16),fn=At(4);function Cy(s,t,e,n,i,o,r){let a,l,c,h,u,d,f,p,v,g,m,M,x,y,_,T,E,A;const b=s-i,S=e-i,D=t-o,F=n-o;y=b*F,d=an*b,f=d-(d-b),p=b-f,d=an*F,v=d-(d-F),g=F-v,_=p*g-(y-f*v-p*v-f*g),T=D*S,d=an*D,f=d-(d-D),p=D-f,d=an*S,v=d-(d-S),g=S-v,E=p*g-(T-f*v-p*v-f*g),m=_-E,u=_-m,Gs[0]=_-(m+u)+(u-E),M=y+m,u=M-y,x=y-(M-u)+(m-u),m=x-T,u=x-m,Gs[1]=x-(m+u)+(u-T),A=M+m,u=A-M,Gs[2]=M-(A-u)+(m-u),Gs[3]=A;let k=Sy(4,Gs),G=Ey*r;if(k>=G||-k>=G||(u=s-b,a=s-(b+u)+(u-i),u=e-S,c=e-(S+u)+(u-i),u=t-D,l=t-(D+u)+(u-o),u=n-F,h=n-(F+u)+(u-o),a===0&&l===0&&c===0&&h===0)||(G=Ay*r+_y*Math.abs(k),k+=b*h+F*a-(D*c+S*l),k>=G||-k>=G))return k;y=a*F,d=an*a,f=d-(d-a),p=a-f,d=an*F,v=d-(d-F),g=F-v,_=p*g-(y-f*v-p*v-f*g),T=l*S,d=an*l,f=d-(d-l),p=l-f,d=an*S,v=d-(d-S),g=S-v,E=p*g-(T-f*v-p*v-f*g),m=_-E,u=_-m,fn[0]=_-(m+u)+(u-E),M=y+m,u=M-y,x=y-(M-u)+(m-u),m=x-T,u=x-m,fn[1]=x-(m+u)+(u-T),A=M+m,u=A-M,fn[2]=M-(A-u)+(m-u),fn[3]=A;const Y=hl(4,Gs,4,fn,du);y=b*h,d=an*b,f=d-(d-b),p=b-f,d=an*h,v=d-(d-h),g=h-v,_=p*g-(y-f*v-p*v-f*g),T=D*c,d=an*D,f=d-(d-D),p=D-f,d=an*c,v=d-(d-c),g=c-v,E=p*g-(T-f*v-p*v-f*g),m=_-E,u=_-m,fn[0]=_-(m+u)+(u-E),M=y+m,u=M-y,x=y-(M-u)+(m-u),m=x-T,u=x-m,fn[1]=x-(m+u)+(u-T),A=M+m,u=A-M,fn[2]=M-(A-u)+(m-u),fn[3]=A;const j=hl(Y,du,4,fn,fu);y=a*h,d=an*a,f=d-(d-a),p=a-f,d=an*h,v=d-(d-h),g=h-v,_=p*g-(y-f*v-p*v-f*g),T=l*c,d=an*l,f=d-(d-l),p=l-f,d=an*c,v=d-(d-c),g=c-v,E=p*g-(T-f*v-p*v-f*g),m=_-E,u=_-m,fn[0]=_-(m+u)+(u-E),M=y+m,u=M-y,x=y-(M-u)+(m-u),m=x-T,u=x-m,fn[1]=x-(m+u)+(u-T),A=M+m,u=A-M,fn[2]=M-(A-u)+(m-u),fn[3]=A;const ot=hl(j,fu,4,fn,pu);return pu[ot-1]}function Py(s,t,e,n,i,o){const r=(t-o)*(e-i),a=(s-i)*(n-o),l=r-a,c=Math.abs(r+a);return Math.abs(l)>=Ty*c?l:-Cy(s,t,e,n,i,o,c)}At(4);At(4);At(4);At(4);At(4);At(4);At(4);At(4);At(4);At(8);At(8);At(8);At(4);At(8);At(8);At(16);At(12);At(192);At(192);At(4);At(4);At(4);At(4);At(4);At(4);At(4);At(4);At(8);At(8);At(8);At(8);At(8);At(8);At(8);At(8);At(8);At(4);At(4);At(4);At(8);At(16);At(16);At(16);At(32);At(32);At(48);At(64);At(1152);At(1152);At(4);At(4);At(4);At(4);At(4);At(4);At(4);At(4);At(4);At(4);At(24);At(24);At(24);At(24);At(24);At(24);At(24);At(24);At(24);At(24);At(1152);At(1152);At(1152);At(1152);At(1152);At(2304);At(2304);At(3456);At(5760);At(8);At(8);At(8);At(16);At(24);At(48);At(48);At(96);At(192);At(384);At(384);At(384);At(768);At(96);At(96);At(96);At(1152);var qd={};const Ro=(s,t)=>s.ll.x<=t.x&&t.x<=s.ur.x&&s.ll.y<=t.y&&t.y<=s.ur.y,bc=(s,t)=>{if(t.ur.x<s.ll.x||s.ur.x<t.ll.x||t.ur.y<s.ll.y||s.ur.y<t.ll.y)return null;const e=s.ll.x<t.ll.x?t.ll.x:s.ll.x,n=s.ur.x<t.ur.x?s.ur.x:t.ur.x,i=s.ll.y<t.ll.y?t.ll.y:s.ll.y,o=s.ur.y<t.ur.y?s.ur.y:t.ur.y;return{ll:{x:e,y:i},ur:{x:n,y:o}}};let ki=Number.EPSILON;ki===void 0&&(ki=Math.pow(2,-52));const Ry=ki*ki,mu=(s,t)=>{if(-ki<s&&s<ki&&-ki<t&&t<ki)return 0;const e=s-t;return e*e<Ry*s*t?0:s<t?-1:1};class Ly{constructor(){this.reset()}reset(){this.xRounder=new gu,this.yRounder=new gu}round(t,e){return{x:this.xRounder.round(t),y:this.yRounder.round(e)}}}class gu{constructor(){this.tree=new Wc,this.round(0)}round(t){const e=this.tree.add(t),n=this.tree.prev(e);if(n!==null&&mu(e.key,n.key)===0)return this.tree.remove(t),n.key;const i=this.tree.next(e);return i!==null&&mu(e.key,i.key)===0?(this.tree.remove(t),i.key):t}}const Ko=new Ly,na=(s,t)=>s.x*t.y-s.y*t.x,$d=(s,t)=>s.x*t.x+s.y*t.y,vu=(s,t,e)=>{const n=Py(s.x,s.y,t.x,t.y,e.x,e.y);return n>0?-1:n<0?1:0},ua=s=>Math.sqrt($d(s,s)),Dy=(s,t,e)=>{const n={x:t.x-s.x,y:t.y-s.y},i={x:e.x-s.x,y:e.y-s.y};return na(i,n)/ua(i)/ua(n)},Iy=(s,t,e)=>{const n={x:t.x-s.x,y:t.y-s.y},i={x:e.x-s.x,y:e.y-s.y};return $d(i,n)/ua(i)/ua(n)},yu=(s,t,e)=>t.y===0?null:{x:s.x+t.x/t.y*(e-s.y),y:e},xu=(s,t,e)=>t.x===0?null:{x:e,y:s.y+t.y/t.x*(e-s.x)},ky=(s,t,e,n)=>{if(t.x===0)return xu(e,n,s.x);if(n.x===0)return xu(s,t,e.x);if(t.y===0)return yu(e,n,s.y);if(n.y===0)return yu(s,t,e.y);const i=na(t,n);if(i==0)return null;const o={x:e.x-s.x,y:e.y-s.y},r=na(o,t)/i,a=na(o,n)/i,l=s.x+a*t.x,c=e.x+r*n.x,h=s.y+a*t.y,u=e.y+r*n.y,d=(l+c)/2,f=(h+u)/2;return{x:d,y:f}};class Rn{static compare(t,e){const n=Rn.comparePoints(t.point,e.point);return n!==0?n:(t.point!==e.point&&t.link(e),t.isLeft!==e.isLeft?t.isLeft?1:-1:Oi.compare(t.segment,e.segment))}static comparePoints(t,e){return t.x<e.x?-1:t.x>e.x?1:t.y<e.y?-1:t.y>e.y?1:0}constructor(t,e){t.events===void 0?t.events=[this]:t.events.push(this),this.point=t,this.isLeft=e}link(t){if(t.point===this.point)throw new Error("Tried to link already linked events");const e=t.point.events;for(let n=0,i=e.length;n<i;n++){const o=e[n];this.point.events.push(o),o.point=this.point}this.checkForConsuming()}checkForConsuming(){const t=this.point.events.length;for(let e=0;e<t;e++){const n=this.point.events[e];if(n.segment.consumedBy===void 0)for(let i=e+1;i<t;i++){const o=this.point.events[i];o.consumedBy===void 0&&n.otherSE.point.events===o.otherSE.point.events&&n.segment.consume(o.segment)}}}getAvailableLinkedEvents(){const t=[];for(let e=0,n=this.point.events.length;e<n;e++){const i=this.point.events[e];i!==this&&!i.segment.ringOut&&i.segment.isInResult()&&t.push(i)}return t}getLeftmostComparator(t){const e=new Map,n=i=>{const o=i.otherSE;e.set(i,{sine:Dy(this.point,t.point,o.point),cosine:Iy(this.point,t.point,o.point)})};return(i,o)=>{e.has(i)||n(i),e.has(o)||n(o);const{sine:r,cosine:a}=e.get(i),{sine:l,cosine:c}=e.get(o);return r>=0&&l>=0?a<c?1:a>c?-1:0:r<0&&l<0?a<c?-1:a>c?1:0:l<r?-1:l>r?1:0}}}let By=0;class Oi{static compare(t,e){const n=t.leftSE.point.x,i=e.leftSE.point.x,o=t.rightSE.point.x,r=e.rightSE.point.x;if(r<n)return 1;if(o<i)return-1;const a=t.leftSE.point.y,l=e.leftSE.point.y,c=t.rightSE.point.y,h=e.rightSE.point.y;if(n<i){if(l<a&&l<c)return 1;if(l>a&&l>c)return-1;const u=t.comparePoint(e.leftSE.point);if(u<0)return 1;if(u>0)return-1;const d=e.comparePoint(t.rightSE.point);return d!==0?d:-1}if(n>i){if(a<l&&a<h)return-1;if(a>l&&a>h)return 1;const u=e.comparePoint(t.leftSE.point);if(u!==0)return u;const d=t.comparePoint(e.rightSE.point);return d<0?1:d>0?-1:1}if(a<l)return-1;if(a>l)return 1;if(o<r){const u=e.comparePoint(t.rightSE.point);if(u!==0)return u}if(o>r){const u=t.comparePoint(e.rightSE.point);if(u<0)return 1;if(u>0)return-1}if(o!==r){const u=c-a,d=o-n,f=h-l,p=r-i;if(u>d&&f<p)return 1;if(u<d&&f>p)return-1}return o>r?1:o<r||c<h?-1:c>h?1:t.id<e.id?-1:t.id>e.id?1:0}constructor(t,e,n,i){this.id=++By,this.leftSE=t,t.segment=this,t.otherSE=e,this.rightSE=e,e.segment=this,e.otherSE=t,this.rings=n,this.windings=i}static fromRing(t,e,n){let i,o,r;const a=Rn.comparePoints(t,e);if(a<0)i=t,o=e,r=1;else if(a>0)i=e,o=t,r=-1;else throw new Error(`Tried to create degenerate segment at [${t.x}, ${t.y}]`);const l=new Rn(i,!0),c=new Rn(o,!1);return new Oi(l,c,[n],[r])}replaceRightSE(t){this.rightSE=t,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){const t=this.leftSE.point.y,e=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:t<e?t:e},ur:{x:this.rightSE.point.x,y:t>e?t:e}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(t){return t.x===this.leftSE.point.x&&t.y===this.leftSE.point.y||t.x===this.rightSE.point.x&&t.y===this.rightSE.point.y}comparePoint(t){if(this.isAnEndpoint(t))return 0;const e=this.leftSE.point,n=this.rightSE.point,i=this.vector();if(e.x===n.x)return t.x===e.x?0:t.x<e.x?1:-1;const o=(t.y-e.y)/i.y,r=e.x+o*i.x;if(t.x===r)return 0;const a=(t.x-e.x)/i.x,l=e.y+a*i.y;return t.y===l?0:t.y<l?-1:1}getIntersection(t){const e=this.bbox(),n=t.bbox(),i=bc(e,n);if(i===null)return null;const o=this.leftSE.point,r=this.rightSE.point,a=t.leftSE.point,l=t.rightSE.point,c=Ro(e,a)&&this.comparePoint(a)===0,h=Ro(n,o)&&t.comparePoint(o)===0,u=Ro(e,l)&&this.comparePoint(l)===0,d=Ro(n,r)&&t.comparePoint(r)===0;if(h&&c)return d&&!u?r:!d&&u?l:null;if(h)return u&&o.x===l.x&&o.y===l.y?null:o;if(c)return d&&r.x===a.x&&r.y===a.y?null:a;if(d&&u)return null;if(d)return r;if(u)return l;const f=ky(o,this.vector(),a,t.vector());return f===null||!Ro(i,f)?null:Ko.round(f.x,f.y)}split(t){const e=[],n=t.events!==void 0,i=new Rn(t,!0),o=new Rn(t,!1),r=this.rightSE;this.replaceRightSE(o),e.push(o),e.push(i);const a=new Oi(i,r,this.rings.slice(),this.windings.slice());return Rn.comparePoints(a.leftSE.point,a.rightSE.point)>0&&a.swapEvents(),Rn.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),n&&(i.checkForConsuming(),o.checkForConsuming()),e}swapEvents(){const t=this.rightSE;this.rightSE=this.leftSE,this.leftSE=t,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let e=0,n=this.windings.length;e<n;e++)this.windings[e]*=-1}consume(t){let e=this,n=t;for(;e.consumedBy;)e=e.consumedBy;for(;n.consumedBy;)n=n.consumedBy;const i=Oi.compare(e,n);if(i!==0){if(i>0){const o=e;e=n,n=o}if(e.prev===n){const o=e;e=n,n=o}for(let o=0,r=n.rings.length;o<r;o++){const a=n.rings[o],l=n.windings[o],c=e.rings.indexOf(a);c===-1?(e.rings.push(a),e.windings.push(l)):e.windings[c]+=l}n.rings=null,n.windings=null,n.consumedBy=e,n.leftSE.consumedBy=e.leftSE,n.rightSE.consumedBy=e.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{const t=this.prev.consumedBy||this.prev;this._beforeState=t.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;const t=this.beforeState();this._afterState={rings:t.rings.slice(0),windings:t.windings.slice(0),multiPolys:[]};const e=this._afterState.rings,n=this._afterState.windings,i=this._afterState.multiPolys;for(let a=0,l=this.rings.length;a<l;a++){const c=this.rings[a],h=this.windings[a],u=e.indexOf(c);u===-1?(e.push(c),n.push(h)):n[u]+=h}const o=[],r=[];for(let a=0,l=e.length;a<l;a++){if(n[a]===0)continue;const c=e[a],h=c.poly;if(r.indexOf(h)===-1)if(c.isExterior)o.push(h);else{r.indexOf(h)===-1&&r.push(h);const u=o.indexOf(c.poly);u!==-1&&o.splice(u,1)}}for(let a=0,l=o.length;a<l;a++){const c=o[a].multiPoly;i.indexOf(c)===-1&&i.push(c)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;const t=this.beforeState().multiPolys,e=this.afterState().multiPolys;switch(Xn.type){case"union":{const n=t.length===0,i=e.length===0;this._isInResult=n!==i;break}case"intersection":{let n,i;t.length<e.length?(n=t.length,i=e.length):(n=e.length,i=t.length),this._isInResult=i===Xn.numMultiPolys&&n<i;break}case"xor":{const n=Math.abs(t.length-e.length);this._isInResult=n%2===1;break}case"difference":{const n=i=>i.length===1&&i[0].isSubject;this._isInResult=n(t)!==n(e);break}default:throw new Error(`Unrecognized operation type found ${Xn.type}`)}return this._isInResult}}class Mu{constructor(t,e,n){if(!Array.isArray(t)||t.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=e,this.isExterior=n,this.segments=[],typeof t[0][0]!="number"||typeof t[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");const i=Ko.round(t[0][0],t[0][1]);this.bbox={ll:{x:i.x,y:i.y},ur:{x:i.x,y:i.y}};let o=i;for(let r=1,a=t.length;r<a;r++){if(typeof t[r][0]!="number"||typeof t[r][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let l=Ko.round(t[r][0],t[r][1]);l.x===o.x&&l.y===o.y||(this.segments.push(Oi.fromRing(o,l,this)),l.x<this.bbox.ll.x&&(this.bbox.ll.x=l.x),l.y<this.bbox.ll.y&&(this.bbox.ll.y=l.y),l.x>this.bbox.ur.x&&(this.bbox.ur.x=l.x),l.y>this.bbox.ur.y&&(this.bbox.ur.y=l.y),o=l)}(i.x!==o.x||i.y!==o.y)&&this.segments.push(Oi.fromRing(o,i,this))}getSweepEvents(){const t=[];for(let e=0,n=this.segments.length;e<n;e++){const i=this.segments[e];t.push(i.leftSE),t.push(i.rightSE)}return t}}class Fy{constructor(t,e){if(!Array.isArray(t))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new Mu(t[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let n=1,i=t.length;n<i;n++){const o=new Mu(t[n],this,!1);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.interiorRings.push(o)}this.multiPoly=e}getSweepEvents(){const t=this.exteriorRing.getSweepEvents();for(let e=0,n=this.interiorRings.length;e<n;e++){const i=this.interiorRings[e].getSweepEvents();for(let o=0,r=i.length;o<r;o++)t.push(i[o])}return t}}class bu{constructor(t,e){if(!Array.isArray(t))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof t[0][0][0]=="number"&&(t=[t])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let n=0,i=t.length;n<i;n++){const o=new Fy(t[n],this);o.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=o.bbox.ll.x),o.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=o.bbox.ll.y),o.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=o.bbox.ur.x),o.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=o.bbox.ur.y),this.polys.push(o)}this.isSubject=e}getSweepEvents(){const t=[];for(let e=0,n=this.polys.length;e<n;e++){const i=this.polys[e].getSweepEvents();for(let o=0,r=i.length;o<r;o++)t.push(i[o])}return t}}class da{static factory(t){const e=[];for(let n=0,i=t.length;n<i;n++){const o=t[n];if(!o.isInResult()||o.ringOut)continue;let r=null,a=o.leftSE,l=o.rightSE;const c=[a],h=a.point,u=[];for(;r=a,a=l,c.push(a),a.point!==h;)for(;;){const d=a.getAvailableLinkedEvents();if(d.length===0){const v=c[0].point,g=c[c.length-1].point;throw new Error(`Unable to complete output ring starting at [${v.x}, ${v.y}]. Last matching segment found ends at [${g.x}, ${g.y}].`)}if(d.length===1){l=d[0].otherSE;break}let f=null;for(let v=0,g=u.length;v<g;v++)if(u[v].point===a.point){f=v;break}if(f!==null){const v=u.splice(f)[0],g=c.splice(v.index);g.unshift(g[0].otherSE),e.push(new da(g.reverse()));continue}u.push({index:c.length,point:a.point});const p=a.getLeftmostComparator(r);l=d.sort(p)[0].otherSE;break}e.push(new da(c))}return e}constructor(t){this.events=t;for(let e=0,n=t.length;e<n;e++)t[e].segment.ringOut=this;this.poly=null}getGeom(){let t=this.events[0].point;const e=[t];for(let c=1,h=this.events.length-1;c<h;c++){const u=this.events[c].point,d=this.events[c+1].point;vu(u,t,d)!==0&&(e.push(u),t=u)}if(e.length===1)return null;const n=e[0],i=e[1];vu(n,t,i)===0&&e.shift(),e.push(e[0]);const o=this.isExteriorRing()?1:-1,r=this.isExteriorRing()?0:e.length-1,a=this.isExteriorRing()?e.length:-1,l=[];for(let c=r;c!=a;c+=o)l.push([e[c].x,e[c].y]);return l}isExteriorRing(){if(this._isExteriorRing===void 0){const t=this.enclosingRing();this._isExteriorRing=t?!t.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let t=this.events[0];for(let i=1,o=this.events.length;i<o;i++){const r=this.events[i];Rn.compare(t,r)>0&&(t=r)}let e=t.segment.prevInResult(),n=e?e.prevInResult():null;for(;;){if(!e)return null;if(!n)return e.ringOut;if(n.ringOut!==e.ringOut)return n.ringOut.enclosingRing()!==e.ringOut?e.ringOut:e.ringOut.enclosingRing();e=n.prevInResult(),n=e?e.prevInResult():null}}}class wu{constructor(t){this.exteriorRing=t,t.poly=this,this.interiorRings=[]}addInterior(t){this.interiorRings.push(t),t.poly=this}getGeom(){const t=[this.exteriorRing.getGeom()];if(t[0]===null)return null;for(let e=0,n=this.interiorRings.length;e<n;e++){const i=this.interiorRings[e].getGeom();i!==null&&t.push(i)}return t}}class zy{constructor(t){this.rings=t,this.polys=this._composePolys(t)}getGeom(){const t=[];for(let e=0,n=this.polys.length;e<n;e++){const i=this.polys[e].getGeom();i!==null&&t.push(i)}return t}_composePolys(t){const e=[];for(let n=0,i=t.length;n<i;n++){const o=t[n];if(!o.poly)if(o.isExteriorRing())e.push(new wu(o));else{const r=o.enclosingRing();r.poly||e.push(new wu(r)),r.poly.addInterior(o)}}return e}}class Uy{constructor(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:Oi.compare;this.queue=t,this.tree=new Wc(e),this.segments=[]}process(t){const e=t.segment,n=[];if(t.consumedBy)return t.isLeft?this.queue.remove(t.otherSE):this.tree.remove(e),n;const i=t.isLeft?this.tree.add(e):this.tree.find(e);if(!i)throw new Error(`Unable to find segment #${e.id} [${e.leftSE.point.x}, ${e.leftSE.point.y}] -> [${e.rightSE.point.x}, ${e.rightSE.point.y}] in SweepLine tree.`);let o=i,r=i,a,l;for(;a===void 0;)o=this.tree.prev(o),o===null?a=null:o.key.consumedBy===void 0&&(a=o.key);for(;l===void 0;)r=this.tree.next(r),r===null?l=null:r.key.consumedBy===void 0&&(l=r.key);if(t.isLeft){let c=null;if(a){const u=a.getIntersection(e);if(u!==null&&(e.isAnEndpoint(u)||(c=u),!a.isAnEndpoint(u))){const d=this._splitSafely(a,u);for(let f=0,p=d.length;f<p;f++)n.push(d[f])}}let h=null;if(l){const u=l.getIntersection(e);if(u!==null&&(e.isAnEndpoint(u)||(h=u),!l.isAnEndpoint(u))){const d=this._splitSafely(l,u);for(let f=0,p=d.length;f<p;f++)n.push(d[f])}}if(c!==null||h!==null){let u=null;c===null?u=h:h===null?u=c:u=Rn.comparePoints(c,h)<=0?c:h,this.queue.remove(e.rightSE),n.push(e.rightSE);const d=e.split(u);for(let f=0,p=d.length;f<p;f++)n.push(d[f])}n.length>0?(this.tree.remove(e),n.push(t)):(this.segments.push(e),e.prev=a)}else{if(a&&l){const c=a.getIntersection(l);if(c!==null){if(!a.isAnEndpoint(c)){const h=this._splitSafely(a,c);for(let u=0,d=h.length;u<d;u++)n.push(h[u])}if(!l.isAnEndpoint(c)){const h=this._splitSafely(l,c);for(let u=0,d=h.length;u<d;u++)n.push(h[u])}}}this.tree.remove(e)}return n}_splitSafely(t,e){this.tree.remove(t);const n=t.rightSE;this.queue.remove(n);const i=t.split(e);return i.push(n),t.consumedBy===void 0&&this.tree.add(t),i}}const _u=typeof process<"u"&&qd.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,Ny=typeof process<"u"&&qd.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class Oy{run(t,e,n){Xn.type=t,Ko.reset();const i=[new bu(e,!0)];for(let u=0,d=n.length;u<d;u++)i.push(new bu(n[u],!1));if(Xn.numMultiPolys=i.length,Xn.type==="difference"){const u=i[0];let d=1;for(;d<i.length;)bc(i[d].bbox,u.bbox)!==null?d++:i.splice(d,1)}if(Xn.type==="intersection")for(let u=0,d=i.length;u<d;u++){const f=i[u];for(let p=u+1,v=i.length;p<v;p++)if(bc(f.bbox,i[p].bbox)===null)return[]}const o=new Wc(Rn.compare);for(let u=0,d=i.length;u<d;u++){const f=i[u].getSweepEvents();for(let p=0,v=f.length;p<v;p++)if(o.insert(f[p]),o.size>_u)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}const r=new Uy(o);let a=o.size,l=o.pop();for(;l;){const u=l.key;if(o.size===a){const f=u.segment;throw new Error(`Unable to pop() ${u.isLeft?"left":"right"} SweepEvent [${u.point.x}, ${u.point.y}] from segment #${f.id} [${f.leftSE.point.x}, ${f.leftSE.point.y}] -> [${f.rightSE.point.x}, ${f.rightSE.point.y}] from queue.`)}if(o.size>_u)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(r.segments.length>Ny)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");const d=r.process(u);for(let f=0,p=d.length;f<p;f++){const v=d[f];v.consumedBy===void 0&&o.insert(v)}a=o.size,l=o.pop()}Ko.reset();const c=da.factory(r.segments);return new zy(c).getGeom()}}const Xn=new Oy,Gy=function(s){for(var t=arguments.length,e=new Array(t>1?t-1:0),n=1;n<t;n++)e[n-1]=arguments[n];return Xn.run("union",s,e)},Vy=function(s){for(var t=arguments.length,e=new Array(t>1?t-1:0),n=1;n<t;n++)e[n-1]=arguments[n];return Xn.run("intersection",s,e)},Hy=function(s){for(var t=arguments.length,e=new Array(t>1?t-1:0),n=1;n<t;n++)e[n-1]=arguments[n];return Xn.run("xor",s,e)},Wy=function(s){for(var t=arguments.length,e=new Array(t>1?t-1:0),n=1;n<t;n++)e[n-1]=arguments[n];return Xn.run("difference",s,e)};var Xy={union:Gy,intersection:Vy,xor:Hy,difference:Wy};const Or=.2,Yy=.015,Su=.018;function Tu(s){let t=0;for(let e=0;e<s.length;e++){const[n,i]=s[e],[o,r]=s[(e+1)%s.length];t+=n*r-o*i}return Math.abs(t)*.5}function qy(s){let t=0,e=0,n=0;for(let o=0;o<s.length;o++){const[r,a]=s[o],[l,c]=s[(o+1)%s.length],h=r*c-l*a;t+=h,e+=(r+l)*h,n+=(a+c)*h}if(Math.abs(t)<1e-6){const o=s.reduce((a,l)=>a+l[0],0)/Math.max(1,s.length),r=s.reduce((a,l)=>a+l[1],0)/Math.max(1,s.length);return[o,r]}const i=1/(3*t);return[e*i,n*i]}function $y(s,t=.0025){const e=[];for(const n of s)if(e.length===0)e.push(n);else{const i=e[e.length-1];Math.hypot(n[0]-i[0],n[1]-i[1])>t&&e.push(n)}if(e.length>1){const n=e[0],i=e[e.length-1];Math.hypot(n[0]-i[0],n[1]-i[1])<=t&&e.pop()}return e}function Zy(s,t,e){const n=s.attributes.position,i=s.attributes.uv,o=s.attributes.normal;for(let a=0;a<n.count;a++){const l=n.getX(a)+t,c=n.getY(a)+e,[h,u]=fy(l,c);i.setXY(a,h/100,1-u/100)}i.needsUpdate=!0;const r=s.groups.map(a=>({...a}));s.clearGroups();for(const a of r){if(a.materialIndex===1){s.addGroup(a.start,a.count,1);continue}let l=a.start,c=-1;for(let h=a.start;h<a.start+a.count;h+=3){const d=(o.getZ(h)+o.getZ(h+1)+o.getZ(h+2))/3>=0?0:2;c===-1?(c=d,l=h):d!==c&&(s.addGroup(l,h-l,c),l=h,c=d)}c!==-1&&s.addGroup(l,a.start+a.count-l,c)}}function jy(s,t,e,n){const i=Vc(Hc,12),o=[[...i,i[0]]],r=[];for(const a of my){const l=gy(a),c=[[...l,l[0]]],h=Xy.intersection(o,c);if(h.length===0)continue;let u=h[0][0],d=Tu(u);for(let k=1;k<h.length;k++){const G=h[k][0],Y=Tu(G);Y>d&&(d=Y,u=G)}const f=$y(u.map(([k,G])=>mc(k,G)));if(f.length<3)continue;const[p,v]=qy(f),g=new Bn;let m=0;const M=[];for(let k=0;k<f.length;k++){const G=f[k][0]-p,Y=f[k][1]-v;m=Math.max(m,Math.hypot(G,Y));const j=G*.996,ot=Y*.996;k===0?g.moveTo(j,ot):g.lineTo(j,ot),M.push(new P(G,Y,.01))}g.closePath();const x=new wi(g,{depth:Or,bevelEnabled:!0,bevelThickness:Su,bevelSize:Yy,bevelSegments:2,curveSegments:1});x.translate(0,0,-Or/2),Zy(x,p,v),x.computeBoundingSphere();const y=new N(x,[s,t,e]);y.castShadow=!0,y.receiveShadow=!0,y.userData.pieceId=a.id;const _=new ve().setFromPoints(M),T=new Ho({color:"#2c0404",transparent:!0,opacity:.36}),E=new cc(_,T);E.position.z=Or/2+Su+.002,y.add(E);const A=new ee;A.add(y),A.userData.pieceId=a.id;let b;if(a.id==="r6-msg-2"){const k=new Bn;k.moveTo(-.46,.04),k.lineTo(.46,.04),k.lineTo(.56,-.18),k.lineTo(-.56,-.18),k.closePath();const G=new wi(k,{depth:Or*.94,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:1});G.translate(0,0,-.188/2),b=new N(G,n),b.position.set(-p,-v+.02,0),b.castShadow=!0,b.receiveShadow=!0,b.userData.pieceId=a.id,A.add(b)}const S=new ve().setFromPoints(M),D=new Ho({color:"#ffdf85",transparent:!0,opacity:0,depthWrite:!1,blending:qe}),F=new cc(S,D);F.position.set(p,v,.04),r.push({id:a.id,label:a.label,row:a.row,hasMessage:a.hasMessage,group:A,mesh:y,targetPosition:new P(p,v,0),hintLine:F,radius:m,rotationStep:0,placed:!1,restPosition:new P,restQuaternion:new ti,snapAnim:0,hoverAmount:0,tenonMesh:b})}return r}function Jy(){const s=new ee,t=Vc(Hc,12),e=new Bn,n=[];for(let f=0;f<t.length;f++){const[p,v]=mc(t[f][0],t[f][1]);f===0?e.moveTo(p,v):e.lineTo(p,v),n.push(new P(p,v,0))}e.closePath();const i=new Qo(e),o=new ke({color:"#ff9640",transparent:!0,opacity:.065,side:xe,depthWrite:!1}),r=new N(i,o);r.position.z=-.02,s.add(r);const a=new ve().setFromPoints(n),l=new Ho({color:"#ffca7a",transparent:!0,opacity:.34,depthWrite:!1}),c=new cc(a,l);c.position.z=.005,s.add(c);const h=new ve,u=[];for(let f=0;f<=24;f++){const p=16+f/24*63,v=f/24,g=73.2+Math.sin(v*Math.PI)*5.6,[m,M]=mc(p,g);u.push(new P(m,M,.01))}h.setFromPoints(u);const d=new _d(h,new Ho({color:"#ffe1a0",transparent:!0,opacity:.14,depthWrite:!1}));return s.add(d),s}function Ky(s,t){const e=new ee,n=new Bt({color:new Ft(s),roughness:.44,metalness:.06}),i=new Bt({color:new Ft(t),roughness:.48,metalness:.04}),o=new Bn;o.moveTo(-.88,-.78),o.lineTo(.88,-.78),o.lineTo(.76,-.14),o.lineTo(-.76,-.14),o.closePath();const r=.24,a=new wi(o,{depth:r,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:2}),l=new N(a,n);l.position.z=.13,l.castShadow=!0,l.receiveShadow=!0,e.add(l);const c=new N(a,n);c.position.z=-.13-r,c.castShadow=!0,c.receiveShadow=!0,e.add(c);const h=new Bn;h.moveTo(-.86,-.78),h.lineTo(.86,-.78),h.lineTo(.78,-.26),h.lineTo(-.78,-.26),h.closePath();const u=new wi(h,{depth:.28,bevelEnabled:!1});u.translate(0,0,-.14);const d=new N(u,n);d.castShadow=!0,d.receiveShadow=!0,e.add(d);const f=new ke({color:"#1b0304"}),p=new N(new _e(1.42,.24),f);p.rotation.x=-Math.PI/2,p.position.set(0,-.252,0),e.add(p);const v=new be(1.88,.04,.86),g=new Bt({color:"#241710",roughness:.72,metalness:.18}),m=new N(v,g);return m.position.set(0,-.8,0),m.receiveShadow=!0,e.add(m),{group:e,standMat:n,tenonCollarMat:i}}function ul(s,t){const e=[...s];let n=t>>>0;for(let i=e.length-1;i>0;i--){n=Math.imul(n,1664525)+1013904223>>>0;const o=n%(i+1);[e[i],e[o]]=[e[o],e[i]]}return e}const Ri=.8,Gr=.52;class Qy{day=1;title="The Ember Sanctuary";scene;camera;sound;callbacks;puzzleRoot;guideGroup;pedestal;pieces=[];pieceMap=new Map;pieceHitMeshes=[];colorway="classic";textures;frontMat;sideMat;backMat;hoveredFrontMats=new Map;leftBrazierLight;rightBrazierLight;heroGlowLight;brazierFlames=[];ambientEmbers;ambientEmberSeeds;seamSparks=[];sparkGeo=new Me(.028,6,6);raycaster=new xa;pointerNdc=new ut;dragPlane=new fi(new P(0,0,1),-.26);dragTargetPos=new P;dragOffset=new P;prevDragPos=new P;dragVelocity=new P;interactive=!1;hoveredPiece=null;draggingPiece=null;draggingCamera=!1;orbitLastX=0;orbitLastY=0;hasInteracted=!1;orbitYaw=0;targetYaw=0;orbitPitch=.14;targetPitch=.14;orbitDist=11.4;targetDist=11.4;orbitTarget=new P(0,2.25,0);placedCount=0;completed=!1;completionTime=-1;showGuide=!0;rotateChallenge=!1;hintedPieceId=null;hintTimer=0;standRecoil=0;standRecoilVel=0;nearSnapPiece=null;previewShowcaseMode=!0;constructor(t,e,n){this.sound=e,this.callbacks=n,this.scene=new $i,this.scene.background=new Ft("#14121d"),this.scene.fog=new ys("#241718",.026),this.camera=new Je(42,t,.08,120),this.applyCameraFromOrbit();const i=Gd();this.buildTwilightSky(i);const o=new nr("#b5c6e8","#422417",.92);this.scene.add(o);const r=new wn("#dce8ff",.72);r.position.set(-4.5,9,-5.5),this.scene.add(r);const a=new wn("#ffefd8",1.68);a.position.set(2.4,7.2,9.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=1,a.shadow.camera.far=26,a.shadow.camera.left=-8.2,a.shadow.camera.right=8.2,a.shadow.camera.top=7.6,a.shadow.camera.bottom=-2.5,a.shadow.bias=-6e-4,this.scene.add(a);const l=new wn("#ffd8b5",.45);l.position.set(-6,3,7),this.scene.add(l),this.leftBrazierLight=new Js("#ff8229",11.5,20,1.4),this.leftBrazierLight.position.set(-6.85,2.5,-3.5),this.scene.add(this.leftBrazierLight),this.rightBrazierLight=new Js("#ff8f33",11.5,20,1.4),this.rightBrazierLight.position.set(6.85,2.5,-3.5),this.scene.add(this.rightBrazierLight),this.heroGlowLight=new Js("#ffb75c",2.8,10,1.5),this.heroGlowLight.position.set(0,1.8,3.4),this.scene.add(this.heroGlowLight),this.buildSanctuaryEnvironment(),this.textures=hu(this.colorway);const c=gc[this.colorway];this.frontMat=new Bt({map:this.textures.frontMap,bumpMap:this.textures.bumpMap,bumpScale:.022,emissive:new Ft("#ffffff"),emissiveMap:this.textures.emissiveMap,emissiveIntensity:.24,roughness:.44,metalness:.05}),this.sideMat=new Bt({color:new Ft(c.sideTint),roughness:.52,metalness:.05}),this.backMat=new Bt({map:this.textures.backMap,bumpMap:this.textures.bumpMap,bumpScale:.015,roughness:.48,metalness:.04}),this.puzzleRoot=new ee,this.puzzleRoot.position.set(0,Ri,0),this.scene.add(this.puzzleRoot),this.pedestal=Ky(c.standColor,c.tenonColor),this.puzzleRoot.add(this.pedestal.group),this.guideGroup=Jy(),this.puzzleRoot.add(this.guideGroup);const h=jy(this.frontMat,this.sideMat,this.backMat,this.pedestal.tenonCollarMat);for(const v of h)this.pieces.push(v),this.pieceMap.set(v.id,v),this.puzzleRoot.add(v.group),this.puzzleRoot.add(v.hintLine),this.pieceHitMeshes.push(v.mesh),v.tenonMesh&&this.pieceHitMeshes.push(v.tenonMesh);this.layoutUnplacedPieces(!1);const u=150,d=new Float32Array(u*3);this.ambientEmberSeeds=new Float32Array(u*3);for(let v=0;v<u;v++){const g=Math.random()*Math.PI*2,m=1.6+Math.random()*7.8;d[v*3]=Math.cos(g)*m,d[v*3+1]=Math.random()*7.5,d[v*3+2]=Math.sin(g)*m-1.2,this.ambientEmberSeeds[v*3]=.28+Math.random()*.55,this.ambientEmberSeeds[v*3+1]=Math.random()*Math.PI*2,this.ambientEmberSeeds[v*3+2]=.15+Math.random()*.35}const f=new ve;f.setAttribute("position",new Se(d,3));const p=new Mi({color:"#ffba52",map:i,size:.16,transparent:!0,opacity:.82,depthWrite:!1,blending:qe});this.ambientEmbers=new Hi(f,p),this.scene.add(this.ambientEmbers),this.callbacks.onProgressChange?.(0,this.pieces.length)}buildTwilightSky(t){const e=new Me(56,32,24),n=new Ke({side:$e,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Ft("#090d1a")},uMid:{value:new Ft("#1f192d")},uHorizon:{value:new Ft("#6b2d16")}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, -0.25, 1.0);
          vec3 col = mix(vec3(0.11, 0.07, 0.08), uHorizon, smoothstep(-0.2, 0.02, h));
          col = mix(col, uMid, smoothstep(0.01, 0.30, h));
          col = mix(col, uTop, smoothstep(0.26, 0.78, h));
          float backGlow = pow(max(0.0, dot(normalize(vec3(vDir.x, max(vDir.y, -0.05), vDir.z)), normalize(vec3(0.0, 0.1, -1.0)))), 4.5);
          col += vec3(0.58, 0.22, 0.08) * backGlow * smoothstep(0.52, -0.04, h);
          gl_FragColor = vec4(col, 1.0);
        }
      `});this.scene.add(new N(e,n));const i=240,o=new Float32Array(i*3);for(let l=0;l<i;l++){const c=Math.random()*Math.PI*2,h=Math.acos(.18+Math.random()*.82),u=46;o[l*3]=u*Math.sin(h)*Math.cos(c),o[l*3+1]=u*Math.cos(h),o[l*3+2]=u*Math.sin(h)*Math.sin(c)}const r=new ve;r.setAttribute("position",new Se(o,3));const a=new Mi({color:"#ffefcf",map:t,size:.44,transparent:!0,opacity:.82,depthWrite:!1,fog:!1,blending:qe});this.scene.add(new Hi(r,a))}buildSanctuaryEnvironment(){const t=vy(),e=new Fc(46,48),n=new Bt({color:"#211515",roughness:.96,metalness:.04}),i=new N(e,n);i.rotation.x=-Math.PI/2,i.position.y=-1.75,i.receiveShadow=!0,this.scene.add(i);const o=new Ie(7.2,7.5,.42,64),r=new Bt({map:t,roughness:.76,metalness:.05}),a=new N(o,r);a.position.set(0,-.21,.15),a.receiveShadow=!0,this.scene.add(a);const l=new Uc(1.52,1.62,64),c=new Bt({color:"#c99748",roughness:.38,metalness:.68}),h=new N(l,c);h.rotation.x=-Math.PI/2,h.position.set(0,.004,0),this.scene.add(h);const u=new Ie(5.6,6.2,1.45,24),d=new Bt({color:"#2c2427",roughness:.92,metalness:.05}),f=new N(u,d);f.position.set(0,-1.12,.15),this.scene.add(f);const p=new Bt({color:"#3a261a",roughness:.84,metalness:.04});for(const x of[-1,1]){const y=new N(new be(3.6,.12,3.2),p);y.position.set(x*4.15,.04,.55),y.rotation.y=x*-.24,y.receiveShadow=!0,this.scene.add(y)}for(const x of[-1,1]){const y=new ee;y.position.set(x*6.85,0,-3.5);const _=new Bt({color:"#2d2527",roughness:.9,metalness:.1}),T=new N(new Ie(.28,.44,2,8),_);T.position.y=1,y.add(T);const E=new N(new Ie(.68,.34,.44,10),_);E.position.y=2.1,y.add(E);const A=new N(new Ie(.58,.58,.08,12),new ke({color:"#ff6a14"}));A.position.y=2.28,y.add(A);const b=new N(new Ui(.38,1.18,9),new ke({color:"#ff5e0e",transparent:!0,opacity:.88,blending:qe,depthWrite:!1}));b.position.y=2.82,b.userData.phase=x*1.9,b.userData.baseY=2.82,y.add(b),this.brazierFlames.push(b);const S=new N(new Ui(.2,.76,8),new ke({color:"#ffdf78",transparent:!0,opacity:.95,blending:qe,depthWrite:!1}));S.position.y=2.66,S.userData.phase=x*3.7+1.2,S.userData.baseY=2.66,y.add(S),this.brazierFlames.push(S),this.scene.add(y)}const v=new Bt({color:"#211519",roughness:.98,metalness:0}),g=14;for(let x=0;x<g;x++){const y=(x+.5)/g*Math.PI*2,_=26+x%3*3.5,T=Math.max(0,-Math.sin(y)),E=1-Math.pow(T,6)*.65,A=(2.8+x*5%4*.95)*E,b=8.5+x%3*2.2,S=new N(new Ui(b,A,7),v);S.position.set(Math.cos(y)*_,A*.42-2,Math.sin(y)*_),S.rotation.y=x*.7,this.scene.add(S)}const m=new Bt({color:"#221a1f",roughness:.95,metalness:.04}),M=[[-11.8,5,-9.8,.95],[-8.4,5.8,-14,1.1],[-4.2,3.6,-16.2,.8],[4.2,3.8,-15.8,.85],[8.6,6,-13.5,1.08],[11.8,4.8,-9.5,.9]];for(const[x,y,_,T]of M){const E=new N(new Ie(T*.62,T,y,7),m);E.position.set(x,y*.5-1.8,_),E.rotation.z=(x>0?-1:1)*.04,this.scene.add(E)}}layoutUnplacedPieces(t){const e=ul(this.pieces,20261201+(t?Math.floor(Math.random()*999):0)),n=[],i=[],o=[3.46,2.32,1.18,.08],r=[2,3,3,3];for(const m of[-1,1]){const M=m===-1?n:i;for(let x=0;x<o.length;x++){const y=r[x],_=o[x];for(let T=0;T<y;T++){const E=y===2?T===0?.22:.8:T/(y-1),A=2.66+E*2.28,b=m*A,S=.02+E*.82+(x===3?.16:0);M.push(new P(b,_,S))}}}const a=e.find(m=>m.id==="r6-msg-4"),l=e.find(m=>m.id==="r6-msg-0"),c=e.filter(m=>m.id!=="r6-msg-4"&&m.id!=="r6-msg-0"),h=c.filter(m=>m.hasMessage),u=c.filter(m=>!m.hasMessage),d=[],f=[];h.forEach((m,M)=>{M%2===0?f.push(m):d.push(m)});for(const m of u)d.length<10?d.push(m):f.push(m);const p=ul(d,419),v=ul(f,733);a&&p.splice(1,0,a),l&&v.splice(1,0,l);const g=(m,M,x)=>{m.forEach((y,_)=>{const T=M[_%M.length];y.placed=!1,y.snapAnim=0,y.hoverAmount=0,y.restPosition.copy(T);const E=x*-.22,A=-.05;y.rotationStep=this.rotateChallenge?_%3+1:0;const b=this.rotateChallenge?y.rotationStep*(Math.PI/2):(_%5-2)*.038;y.restQuaternion.setFromEuler(new bn(A,E,b,"YXZ")),t||(y.group.position.copy(y.restPosition),y.group.quaternion.copy(y.restQuaternion)),y.hintLine.material.opacity=0,y.mesh.material=[this.frontMat,this.sideMat,this.backMat]})};g(p,n,-1),g(v,i,1)}getPortalAnchorPose(){return{position:new P(0,2.25+Math.sin(.14)*11.4,Math.cos(.14)*11.4),target:this.orbitTarget.clone()}}setInteractive(t){this.interactive=t,t?this.previewShowcaseMode=!1:(this.draggingPiece=null,this.draggingCamera=!1,this.clearHover())}getProgress(){return{placed:this.placedCount,total:this.pieces.length}}setColorway(t){if(this.colorway===t)return;this.colorway=t;const e=hu(t),n=this.textures;this.textures=e;const i=gc[t];this.frontMat.map=e.frontMap,this.frontMat.bumpMap=e.bumpMap,this.frontMat.emissiveMap=e.emissiveMap,this.frontMat.needsUpdate=!0,this.backMat.map=e.backMap,this.backMat.bumpMap=e.bumpMap,this.backMat.needsUpdate=!0,this.sideMat.color.set(i.sideTint),this.pedestal.standMat.color.set(i.standColor),this.pedestal.tenonCollarMat.color.set(i.tenonColor);for(const o of this.hoveredFrontMats.values())o.map=e.frontMap,o.bumpMap=e.bumpMap,o.emissiveMap=e.emissiveMap,o.needsUpdate=!0;n.dispose()}toggleGuide(){return this.showGuide=!this.showGuide,this.guideGroup.visible=this.showGuide&&!this.completed,this.showGuide}toggleRotateChallenge(){this.rotateChallenge=!this.rotateChallenge;for(let t=0;t<this.pieces.length;t++){const e=this.pieces[t];if(e.placed)continue;e.rotationStep=this.rotateChallenge?t%3+1:0;const n=e.restPosition.x<0?-1:1,i=this.rotateChallenge?e.rotationStep*(Math.PI/2):(t%5-2)*.045;e.restQuaternion.setFromEuler(new bn(-.06,n*-.26,i,"YXZ"))}return this.rotateChallenge}resetCameraView(){this.targetYaw=0,this.targetPitch=.14,this.targetDist=11.4}resetPuzzle(){this.completed=!1,this.completionTime=-1,this.placedCount=0,this.hintedPieceId=null,this.hintTimer=0,this.draggingPiece=null,this.nearSnapPiece=null,this.clearHover(),this.frontMat.emissiveIntensity=.22,this.guideGroup.visible=this.showGuide,this.layoutUnplacedPieces(!0),this.resetCameraView(),this.sound.playPaperRustle(.5),this.callbacks.onProgressChange?.(0,this.pieces.length)}triggerHint(){if(this.completed)return;const t=this.pieces.filter(n=>!n.placed);if(t.length===0)return;t.sort((n,i)=>n.id==="r6-msg-2"?-1:i.id==="r6-msg-2"?1:i.row!==n.row?i.row-n.row:Math.abs(n.targetPosition.x)-Math.abs(i.targetPosition.x));const e=t[0];this.hintedPieceId=e.id,this.hintTimer=4,this.sound.playPieceRotate()}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}getHighlightMat(t){let e=this.hoveredFrontMats.get(t);return e||(e=this.frontMat.clone(),e.emissive=new Ft("#ff9d42"),e.emissiveMap=null,e.emissiveIntensity=.22,this.hoveredFrontMats.set(t,e)),e}clearHover(){this.hoveredPiece&&(!this.hoveredPiece.placed&&this.hoveredPiece!==this.draggingPiece&&(this.hoveredPiece.mesh.material=[this.frontMat,this.sideMat,this.backMat]),this.hoveredPiece=null)}setPointerFromEvent(t,e){const n=e.getBoundingClientRect();this.pointerNdc.x=(t.clientX-n.left)/n.width*2-1,this.pointerNdc.y=-((t.clientY-n.top)/n.height)*2+1}updateDragPlane(){this.dragPlane.setFromNormalAndCoplanarPoint(new P(0,0,1),new P(0,Ri,.26))}onPointerMove(t,e){if(!this.interactive)return;if(this.setPointerFromEvent(t,e),this.draggingCamera){const o=t.clientX-this.orbitLastX,r=t.clientY-this.orbitLastY;this.orbitLastX=t.clientX,this.orbitLastY=t.clientY,this.targetYaw-=o*.0068,this.targetPitch=bt.clamp(this.targetPitch+r*.0055,-.08,.85);return}if(this.draggingPiece){this.updateDragPlane(),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const o=new P;if(this.raycaster.ray.intersectPlane(this.dragPlane,o)){const r=bt.clamp(o.x-this.dragOffset.x,-5.8,5.8),a=bt.clamp(o.y-Ri-this.dragOffset.y,-.25,5.2);this.dragTargetPos.set(r,a,.28);const l=Math.hypot(r-this.draggingPiece.targetPosition.x,a-this.draggingPiece.targetPosition.y),c=this.draggingPiece.rotationStep%4===0;l<Gr&&c?this.nearSnapPiece=this.draggingPiece:l<Gr&&!c?this.nearSnapPiece=null:this.nearSnapPiece=null}return}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const n=this.raycaster.intersectObjects(this.pieceHitMeshes,!1);let i=null;for(const o of n){const r=o.object.userData.pieceId;if(!r)continue;const a=this.pieceMap.get(r);if(a&&!a.placed){i=a;break}}i!==this.hoveredPiece&&(this.clearHover(),this.hoveredPiece=i,i?(i.mesh.material=[this.getHighlightMat(i.id),this.sideMat,this.backMat],this.callbacks.onCursorChange("grab")):this.callbacks.onCursorChange("default"))}onPointerDown(t,e){if(!this.interactive)return;if(this.sound.unlock(),this.setPointerFromEvent(t,e),t.button===2||t.button===1){if(this.draggingPiece&&this.rotateChallenge){this.rotateHeldPiece(1);return}this.startCameraOrbit(t,e);return}if(t.button!==0)return;this.raycaster.setFromCamera(this.pointerNdc,this.camera);const n=this.raycaster.intersectObjects(this.pieceHitMeshes,!1);let i=null;for(const o of n){const r=o.object.userData.pieceId;if(!r)continue;const a=this.pieceMap.get(r);if(a&&!a.placed){i=a;break}}if(i){const o=Math.atan2(Math.sin(this.targetYaw),Math.cos(this.targetYaw));Math.abs(o)>1.15&&(this.targetYaw-=o*.65),this.draggingPiece=i,this.hoveredPiece=i,i.mesh.material=[this.getHighlightMat(i.id),this.sideMat,this.backMat],this.updateDragPlane();const r=new P;if(this.raycaster.ray.intersectPlane(this.dragPlane,r)){const a=i.group.position.x,l=i.group.position.y+Ri;this.dragOffset.set(bt.clamp(r.x-a,-.45,.45),bt.clamp(r.y-l,-.45,.45),0),this.dragTargetPos.set(r.x-this.dragOffset.x,r.y-Ri-this.dragOffset.y,.28)}else this.dragOffset.set(0,0,0),this.dragTargetPos.copy(i.group.position),this.dragTargetPos.z=.28;this.prevDragPos.copy(i.group.position),this.dragVelocity.set(0,0,0),this.sound.playPiecePickup(),this.callbacks.onCursorChange("grabbing"),this.hasInteracted||(this.hasInteracted=!0,this.callbacks.onFirstInteraction?.()),e.setPointerCapture(t.pointerId);return}this.startCameraOrbit(t,e)}startCameraOrbit(t,e){this.draggingCamera=!0,this.orbitLastX=t.clientX,this.orbitLastY=t.clientY,this.callbacks.onCursorChange("grabbing"),e.setPointerCapture(t.pointerId)}onPointerUp(t,e){if(e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),this.draggingCamera){this.draggingCamera=!1,this.callbacks.onCursorChange(this.hoveredPiece?"grab":"default");return}if(!this.draggingPiece)return;const n=this.draggingPiece;this.draggingPiece=null,this.nearSnapPiece=null;const i=Math.hypot(n.group.position.x-n.targetPosition.x,n.group.position.y-n.targetPosition.y),o=n.rotationStep%4===0;i<=Gr*1.08&&o?this.snapPieceIn(n):(i<=Gr*1.08&&!o&&this.callbacks.onToast?.("Press Q or E while holding a piece to rotate it upright"),n.mesh.material=[this.frontMat,this.sideMat,this.backMat],this.sound.playPieceReturn()),this.callbacks.onCursorChange("default"),this.hoveredPiece=null}onWheel(t){if(this.interactive){if(this.draggingPiece&&this.rotateChallenge){this.rotateHeldPiece(t.deltaY>0?1:-1);return}this.targetDist=bt.clamp(this.targetDist+t.deltaY*.0055,4.2,14.5)}}onKeyDown(t){if(!this.interactive)return;const e=t.key.toLowerCase();e==="r"?this.resetCameraView():e==="q"&&this.draggingPiece?this.rotateHeldPiece(1):e==="e"&&this.draggingPiece?this.rotateHeldPiece(-1):e==="h"&&this.triggerHint()}rotateHeldPiece(t){this.draggingPiece&&(this.draggingPiece.rotationStep=(this.draggingPiece.rotationStep+t+4)%4,this.sound.playPieceRotate())}snapPieceIn(t){t.placed=!0,t.snapAnim=1,t.rotationStep=0,t.mesh.material=[this.frontMat,this.sideMat,this.backMat],t.hintLine.material.opacity=0,this.hintedPieceId===t.id&&(this.hintedPieceId=null,this.hintTimer=0),this.placedCount+=1,this.standRecoilVel=-.58,this.spawnSeamSparks(t.targetPosition.x,t.targetPosition.y+Ri,t.radius,t.hasMessage?20:12);const e=this.placedCount/this.pieces.length;this.sound.playPieceSnap(e),this.callbacks.onProgressChange?.(this.placedCount,this.pieces.length),this.placedCount>=this.pieces.length&&!this.completed&&this.onPuzzleSolved()}onPuzzleSolved(){this.completed=!0,this.completionTime=0,this.guideGroup.visible=!1,this.sound.playPuzzleComplete(),this.targetYaw=0,this.targetPitch=.08,this.targetDist=6.9;for(let t=0;t<6;t++){const e=-1.7+t/5*3.4,n=Ri+.55+t%2*.4;this.spawnSeamSparks(e,n,.55,14)}this.spawnSeamSparks(0,Ri+2.4,1.3,28),this.callbacks.onCompleted?.()}spawnSeamSparks(t,e,n,i){for(let o=0;o<i&&!(this.seamSparks.length>180);o++){const r=Math.random()*Math.PI*2,a=n*(.45+Math.random()*.65),l=Math.random()>.4,c=new ke({color:l?"#ffe38c":"#ff7b1c",transparent:!0,opacity:1,blending:qe,depthWrite:!1}),h=new N(this.sparkGeo,c);h.position.set(t+Math.cos(r)*a,e+Math.sin(r)*a,(Math.random()-.5)*.35+.12),this.scene.add(h),this.seamSparks.push({mesh:h,vel:new P(Math.cos(r)*(.5+Math.random()*1.4),Math.sin(r)*(.4+Math.random()*1.2)+.75,.35+Math.random()*1),life:0,maxLife:.65+Math.random()*.65})}}applyCameraFromOrbit(){const t=Math.cos(this.orbitPitch),e=this.orbitTarget.x+Math.sin(this.orbitYaw)*t*this.orbitDist,n=this.orbitTarget.y+Math.sin(this.orbitPitch)*this.orbitDist,i=this.orbitTarget.z+Math.cos(this.orbitYaw)*t*this.orbitDist;this.camera.position.set(e,n,i),this.camera.lookAt(this.orbitTarget)}update(t,e){if(!this.previewShowcaseMode){const h=Math.min(1,t*8.5);this.orbitYaw+=(this.targetYaw-this.orbitYaw)*h,this.orbitPitch+=(this.targetPitch-this.orbitPitch)*h,this.orbitDist+=(this.targetDist-this.orbitDist)*h,this.applyCameraFromOrbit()}this.standRecoilVel+=(-this.standRecoil*180-this.standRecoilVel*14)*t,this.standRecoil+=this.standRecoilVel*t,this.puzzleRoot.position.z=this.standRecoil*.08;const n=.88+.12*Math.sin(e*8.3)*Math.cos(e*5.1),i=.88+.12*Math.sin(e*7.1+2.1)*Math.cos(e*6.4),o=this.completed?1.42:1;this.leftBrazierLight.intensity=9.8*n*o,this.rightBrazierLight.intensity=9.8*i*o,this.heroGlowLight.intensity=(this.completed?4.4+Math.sin(e*3.1)*.7:2.15+this.placedCount/22*1.1)*(.94+.06*Math.sin(e*5.5));for(const h of this.brazierFlames){const u=h.userData.phase,d=h.userData.baseY,f=(.9+.22*Math.sin(e*9.5+u))*(this.completed?1.25:1),p=.94+.1*Math.cos(e*7.8+u);h.scale.set(p,f,p),h.position.y=d+(f-1)*.26,h.rotation.z=Math.sin(e*6.4+u)*.08}if(this.hintTimer>0&&(this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer===0)){if(this.hintedPieceId){const h=this.pieceMap.get(this.hintedPieceId);h&&(h.hintLine.material.opacity=0)}this.hintedPieceId=null}const r=new ti,a=new ti,l=new bn;for(const h of this.pieces){if(h.placed){h.snapAnim>0&&(h.snapAnim=Math.max(0,h.snapAnim-t*4.5));const M=Math.sin(h.snapAnim*Math.PI)*.16;h.group.position.lerp(new P(h.targetPosition.x,h.targetPosition.y,M),Math.min(1,t*18)),h.group.quaternion.slerp(r,Math.min(1,t*18));continue}if(h===this.draggingPiece){let M=this.dragTargetPos.x,x=this.dragTargetPos.y,y=this.dragTargetPos.z;this.nearSnapPiece===h&&(M=bt.lerp(M,h.targetPosition.x,.32),x=bt.lerp(x,h.targetPosition.y,.32),y=.14);const _=h.group.position.x,T=h.group.position.y,E=Math.min(1,t*22);h.group.position.x+=(M-h.group.position.x)*E,h.group.position.y+=(x-h.group.position.y)*E,h.group.position.z+=(y-h.group.position.z)*E;const A=(h.group.position.x-_)/Math.max(.001,t),b=(h.group.position.y-T)/Math.max(.001,t);this.dragVelocity.x+=(A-this.dragVelocity.x)*Math.min(1,t*12),this.dragVelocity.y+=(b-this.dragVelocity.y)*Math.min(1,t*12);const S=bt.clamp(this.dragVelocity.x*.022,-.26,.26),D=bt.clamp(-this.dragVelocity.y*.022,-.22,.22),F=h.rotationStep*(Math.PI/2);l.set(D,S,F,"YXZ"),a.setFromEuler(l),h.group.quaternion.slerp(a,Math.min(1,t*15));const k=h.hintLine.material;k.opacity=this.nearSnapPiece===h?.78+.2*Math.sin(e*12):0;continue}const u=h===this.hoveredPiece,d=h.id===this.hintedPieceId,f=u?1:d?.5+.5*Math.sin(e*6.5):0;h.hoverAmount+=(f-h.hoverAmount)*Math.min(1,t*12);const p=h.restPosition.x,v=h.restPosition.y+h.hoverAmount*.14,g=h.restPosition.z+h.hoverAmount*.24;h.group.position.x+=(p-h.group.position.x)*Math.min(1,t*9),h.group.position.y+=(v-h.group.position.y)*Math.min(1,t*9),h.group.position.z+=(g-h.group.position.z)*Math.min(1,t*9),h.group.quaternion.slerp(h.restQuaternion,Math.min(1,t*9));const m=h.hintLine.material;d?(m.opacity=.35+.45*(.5+.5*Math.sin(e*6.5)),h.mesh.material=[this.getHighlightMat(h.id),this.sideMat,this.backMat],this.getHighlightMat(h.id).emissiveIntensity=.16+.28*(.5+.5*Math.sin(e*6.5))):(m.opacity=0,u?this.getHighlightMat(h.id).emissiveIntensity=.24:h.mesh.material!==this.frontMat&&Array.isArray(h.mesh.material)&&h.mesh.material[0]!==this.frontMat&&(h.mesh.material=[this.frontMat,this.sideMat,this.backMat]))}if(this.completed){this.completionTime+=t;const h=bt.smoothstep(this.completionTime,0,1.3),u=.5+.5*Math.sin(e*2.8);this.frontMat.emissiveIntensity=.22+h*(1.05+u*.42)}else{const u=.18+this.pieces.filter(d=>d.hasMessage&&d.placed).length*.085;this.frontMat.emissiveIntensity+=(u-this.frontMat.emissiveIntensity)*Math.min(1,t*4)}const c=this.ambientEmbers.geometry.attributes.position;for(let h=0;h<c.count;h++){const u=this.ambientEmberSeeds[h*3]*(this.completed?1.5:1),d=this.ambientEmberSeeds[h*3+1],f=this.ambientEmberSeeds[h*3+2];let p=c.getY(h)+u*t;const v=c.getX(h)+Math.sin(e*1.4+d)*f*t;p>7.4&&(p=.1+Math.random()*.6),c.setXY(h,v,p)}c.needsUpdate=!0;for(let h=this.seamSparks.length-1;h>=0;h--){const u=this.seamSparks[h];if(u.life+=t,u.life>=u.maxLife){this.scene.remove(u.mesh),u.mesh.material.dispose(),this.seamSparks.splice(h,1);continue}const d=u.life/u.maxLife;u.vel.multiplyScalar(Math.pow(.24,t)),u.vel.y+=.6*t,u.mesh.position.addScaledVector(u.vel,t),u.mesh.scale.setScalar(Math.max(.02,1-d*.9)),u.mesh.material.opacity=1-d*d}}}function ni(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const fa=156,Eu=184,Au=23.5,Bi=0,mi=0,gi=12.2,Zn=[{id:"carrot",name:"Garden Carrot",hidingType:"bush",spotLabel:"Hibiscus fern bush",clue:"A warm breeze rustles the flowering hibiscus ferns to the west…",accentColor:"#f2741f",x:-10.8,z:4.8,heightOffset:.14,openAngle:.55},{id:"pumpkin",name:"Golden Kabocha",hidingType:"tree-nook",spotLabel:"Banyan buttress nook",clue:"Golden sunlight slips between the giant banyan roots to the northwest…",accentColor:"#e89b25",x:-11.2,z:-9,heightOffset:.24,openAngle:.72},{id:"turnip",name:"Purple-Top Turnip",hidingType:"bush",spotLabel:"Creekside taro bush",clue:"Check beneath the glossy taro leaves across the stepping stones to the east…",accentColor:"#b34ea8",x:11.4,z:4.1,heightOffset:.14,openAngle:-2.45},{id:"tomato",name:"Heirloom Tomato",hidingType:"tree-nook",spotLabel:"High forked tree nook",clue:"Look up into the mossy fork of the leaning rain tree to the northeast…",accentColor:"#df3329",x:9.6,z:-10.6,heightOffset:1.54,openAngle:-2.35},{id:"leek",name:"Crisp Leek",hidingType:"tree-nook",spotLabel:"Hollow split-trunk nook",clue:"Peek inside the mossy twin-trunk tree hollow along the northern ridge…",accentColor:"#7ec96b",x:-1.1,z:-16,heightOffset:.92,openAngle:.12}];function Vr(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Zd(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,o=t-n,r=i*i*(3-2*i),a=o*o*(3-2*o),l=Vr(e,n),c=Vr(e+1,n),h=Vr(e,n+1),u=Vr(e+1,n+1);return l+(c-l)*r+(h-l)*a+(l-c-h+u)*r*a}function Tn(s,t,e=4){let n=0,i=.5,o=1,r=0;for(let a=0;a<e;a++)n+=i*Zd(s*o+a*19.3,t*o-a*11.7),r+=i,i*=.5,o*=2.04;return n/r}function Cu(s,t,e=4){let n=0,i=.55,o=1,r=0;for(let a=0;a<e;a++){const l=Zd(s*o+a*31.7,t*o+a*17.1),c=1-Math.abs(l*2-1);n+=i*c*c,r+=i,i*=.48,o*=2.12}return n/r}function Ue(s,t,e){const n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)}function wa(s){return 4.2+Math.sin(s*.095+.35)*2.2+Math.cos(s*.045)*.9}function Xc(s){const t=Ue(10,36,s)*4.4;return 1.88+Math.sin(s*.16)*.22+t}function ir(s,t){if(t<-38)return 0;const e=wa(t),n=Xc(t),i=Math.abs(s-e),o=Ue(-38,-22,t);return(1-Ue(n*.42,n*1.55,i))*o}function Pu(s,t,e,n,i,o){const r=i-e,a=o-n,l=s-e,c=t-n,h=r*r+a*a,u=h>1e-4?Math.max(0,Math.min(1,(l*r+c*a)/h)):0,d=s-(e+u*r),f=t-(n+u*a);return Math.hypot(d,f)}const dl=[[0,12.6],[-4.6,9.5],[-8,5.4],[-9.5,.2],[-8.2,-5.8],[-4.5,-10.4],[-.5,-12.6],[5.8,-10],[8.6,-5.2],[9.6,.2],[9.4,4.8],[4,5.4],[2.4,9.2],[0,12.6]];function $s(s,t){let e=999;for(let a=0;a<dl.length-1;a++){const[l,c]=dl[a],[h,u]=dl[a+1],d=Pu(s,t,l,c,h,u);d<e&&(e=d)}e=Math.min(e,Pu(s,t,0,12.2,-1.2,2));const n=(Tn(s*.26,t*.26,2)-.5)*.72,i=e+n,o=1-Ue(.68,1.95,i),r=ir(s,t);return o*(1-r*.78)}function Ee(s,t){const e=Math.hypot(s,t),n=(Tn(s*.048+3.1,t*.048-1.4,4)-.46)*2.4,i=(Tn(s*.14-5.2,t*.14+2.8,3)-.5)*.42;let o=1.05+n+i;o+=Ue(10,-18,t)*.85;const r=Math.hypot(s-mi,t-gi),a=1-Ue(2,7.5,r);o=bt.lerp(o,1.02,a*.62);for(const _ of Zn){const T=Math.hypot(s-_.x,t-_.z);if(T<4.5){const E=_.id==="turnip"?.82:_.id==="leek"?1.72:1.28,A=(1-Ue(1.2,4.5,T))*.55;o=bt.lerp(o,E,A)}}const l=Math.atan2(s,t),c=Math.exp(-Math.pow((l-.34)/.56,2)),h=Math.exp(-Math.pow((l-2.52)/.52,2)),u=Ue(23.5,58,e),d=Cu(s*.032+1.2,t*.032-2.3,4),f=u*(2.6+d*4.8)*(1-c*.94)*(1-h*.72);o+=f;const p=Math.exp(-((s+19)*(s+19)/290+(t+64)*(t+64)/240)),v=Math.exp(-((s-42)*(s-42)/360+(t+52)*(t+52)/280)),g=Math.exp(-((s+56)*(s+56)/380+(t+18)*(t+18)/420)),m=Math.exp(-((s+2)*(s+2)/420+(t+70)*(t+70)/180)),M=.62+.62*Cu(s*.058,t*.058,4);o+=(p*23.5+v*18+g*14.5+m*11.5)*M;const x=Ue(24,44,e)*c;if(o=bt.lerp(o,-1.65,x),ir(s,t)>.001){const _=wa(t),T=Xc(t),E=Math.abs(s-_)/T,A=1-Ue(0,1.25,E),b=-.52+(Tn(s*.6,t*.6,2)-.5)*.12,S=Ue(-38,-22,t),D=Ue(0,1,A)*S;o=bt.lerp(o,b,D*.94)}return o}function wc(s,t,e=new P){const i=Ee(s-.25,t),o=Ee(s+.25,t),r=Ee(s,t-.25),a=Ee(s,t+.25);return e.set(i-o,2*.25,r-a).normalize()}function Hr(s,t){let e=999;for(const n of Zn){const i=Math.hypot(s-n.x,t-n.z);i<e&&(e=i)}return e}function Ru(s,t){if(t<-36)return 999;const e=wa(t),n=Xc(t);return Math.abs(s-e)-n}const Lu=(()=>{const t=wa(4.6),e=[],n=7;for(let i=0;i<n;i++){const o=i/(n-1),r=bt.lerp(t-2.35,t+2.35,o),a=4.6+Math.sin(o*Math.PI)*.65+(i%2===0?-.14:.14);e.push([r,a])}return e})();function He(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");return[e,n]}function gn(s){return s<0?0:s>255?255:Math.round(s)}function jt(s,t,e){return s+(t-s)*e}function t2(){const[t,e]=He(512,512),[n,i]=He(512,512),o=e.createImageData(512,512),r=i.createImageData(512,512),a=o.data,l=r.data,c=new P;for(let f=0;f<512;f++){const v=(f/511-.5)*fa;for(let g=0;g<512;g++){const M=(g/511-.5)*fa,x=Ee(M,v),_=1-wc(M,v,c).y,T=$s(M,v),E=ir(M,v),A=Tn(M*.14+7.1,v*.14-3.3,3),b=Tn(M*.52-2.2,v*.52+8.4,2),S=Tn(M*1.45+1.1,v*1.45-6.7,2);let D=jt(42,74,A)+(b-.5)*18,F=jt(78,118,A)+(b-.5)*22,k=jt(29,44,A)+(b-.5)*10,G=jt(.84,.94,b);const Y=Ue(.54,.82,Tn(M*.08-4,v*.08+2,2));D=jt(D,98+S*16,Y*.42),F=jt(F,130+S*14,Y*.42),k=jt(k,42+S*8,Y*.42);const j=Math.hypot(M,v),ot=Ue(14,28,j)*.45;let Q=0;for(const dt of Zn){const V=Math.hypot(M-dt.x,v-dt.z);V<3.6&&(Q=Math.max(Q,1-Ue(.6,3.6,V)))}const yt=Math.min(1,ot+Q*.65);if(D=jt(D,48+b*18,yt*.52),F=jt(F,42+b*15,yt*.46),k=jt(k,26+S*9,yt*.5),T>.01){const dt=jt(138,174,b)+(S-.5)*24,V=jt(112,144,b)+(S-.5)*20,J=jt(78,102,b)+(S-.5)*16;D=jt(D,dt,T*.92),F=jt(F,V,T*.92),k=jt(k,J,T*.92),G=jt(G,.88,T)}const _t=Ue(.18,.42,_);if(_t>.01){const dt=Ue(.42,.72,Tn(M*.22,v*.22+x*.12,3)),V=jt(52,76,b)+(S-.5)*14,J=jt(54,74,b)+(S-.5)*14,at=jt(52,68,b)+(S-.5)*12,xt=jt(V,44,dt*.68),Ct=jt(J,82,dt*.68),Lt=jt(at,34,dt*.68);D=jt(D,xt,_t*.9),F=jt(F,Ct,_t*.9),k=jt(k,Lt,_t*.9),G=jt(G,.78,_t)}const Mt=Ue(7,26,x);Mt>.01&&(D=jt(D,34+A*22,Mt*.55),F=jt(F,74+A*34,Mt*.55),k=jt(k,38+A*14,Mt*.55));const Rt=Math.max(E,1-Ue(-.15,.58,x-Bi));if(Rt>.01){const dt=jt(118,162,S)+(b-.5)*20,V=jt(108,146,S)+(b-.5)*18,J=jt(82,114,S)+(b-.5)*16,at=1-Ue(-.4,.08,x-Bi),xt=jt(dt,58,at*.55),Ct=jt(V,108,at*.42),Lt=jt(J,98,at*.35);D=jt(D,xt,Math.min(1,Rt*.9)),F=jt(F,Ct,Math.min(1,Rt*.9)),k=jt(k,Lt,Math.min(1,Rt*.9)),G=jt(G,.28,Math.min(1,Rt*.85))}const Wt=(f*512+g)*4;a[Wt]=gn(D),a[Wt+1]=gn(F),a[Wt+2]=gn(k),a[Wt+3]=255;const K=gn(G*255);l[Wt]=K,l[Wt+1]=K,l[Wt+2]=K,l[Wt+3]=255}}e.putImageData(o,0,0),i.putImageData(r,0,0);const h=ni(99041);for(let f=0;f<4200;f++){const p=h()*512,v=h()*512,g=h();g<.42?(e.fillStyle=`rgba(34, 58, 22, ${.14+h()*.16})`,e.fillRect(p,v,1.5+h()*2.2,1.5+h()*2.2)):g<.78?(e.fillStyle=`rgba(98, 76, 44, ${.14+h()*.18})`,e.fillRect(p,v,1.2+h()*1.8,.9+h()*1.6)):(e.fillStyle=`rgba(176, 152, 112, ${.12+h()*.15})`,e.fillRect(p,v,1+h()*1.4,1+h()*1.4))}const u=new me(t);u.colorSpace=ue,u.anisotropy=8,u.needsUpdate=!0;const d=new me(n);return d.anisotropy=4,d.needsUpdate=!0,{albedo:u,roughness:d}}function Wr(s,t,e,n){const i=s*e,o=t*e,r=Math.floor(i),a=Math.floor(o),l=i-r,c=o-a,h=l*l*(3-2*l),u=c*c*(3-2*c),d=(m,M)=>{const x=(m%e+e)%e,y=(M%e+e)%e,_=Math.sin(x*127.1+y*311.7+n*74.7)*43758.5453123;return _-Math.floor(_)},f=d(r,a),p=d(r+1,a),v=d(r,a+1),g=d(r+1,a+1);return f+(p-f)*h+(v-f)*u+(f-p-v+g)*h*u}function e2(){const t=new Float32Array(65536),e=ni(4419);for(let c=0;c<256;c++){const h=c/256;for(let u=0;u<256;u++){const d=u/256,f=Wr(d,h,6,1.1)*.42,p=Wr(d,h,13,3.7)*.28,v=Wr(d,h,27,7.3)*.18,g=Wr(d,h,54,11.9)*.12;t[c*256+u]=f+p+v+g+(e()-.5)*.05}}for(let c=0;c<650;c++){const h=e()*256,u=e()*256,d=1.2+e()*3.8,f=(e()>.42?1:-.75)*(.06+e()*.12),p=Math.ceil(d);for(let v=-p;v<=p;v++)for(let g=-p;g<=p;g++){const m=Math.hypot(g,v)/d;if(m>=1)continue;const M=(1-m*m)*(1-m*m),x=((Math.floor(h)+g)%256+256)%256,y=((Math.floor(u)+v)%256+256)%256;t[y*256+x]+=M*f}}const[n,i]=He(256,256),o=i.createImageData(256,256),r=o.data,a=2.1;for(let c=0;c<256;c++){const h=(c-1+256)%256,u=(c+1)%256;for(let d=0;d<256;d++){const f=(d-1+256)%256,p=(d+1)%256,v=(t[c*256+p]-t[c*256+f])*a,g=(t[u*256+d]-t[h*256+d])*a,m=-v,M=-g,x=1,y=1/Math.hypot(m,M,x),_=(c*256+d)*4;r[_]=gn((m*y*.5+.5)*255),r[_+1]=gn((M*y*.5+.5)*255),r[_+2]=gn((x*y*.5+.5)*255),r[_+3]=255}}i.putImageData(o,0,0);const l=new me(n);return l.wrapS=Re,l.wrapT=Re,l.channel=1,l.anisotropy=8,l.needsUpdate=!0,l}function n2(){const[e,n]=He(256,512),[i,o]=He(256,512),r=ni(9912);n.fillStyle="#73614d",n.fillRect(0,0,256,512),o.fillStyle="#808080",o.fillRect(0,0,256,512);const a=26;for(let h=0;h<a;h++){const u=h/a*512,d=512/a,f=Math.floor((r()-.5)*22),p=n.createLinearGradient(0,u,0,u+d);p.addColorStop(0,`rgb(${78+f}, ${66+f}, ${52+f})`),p.addColorStop(.22,`rgb(${132+f}, ${114+f}, ${92+f})`),p.addColorStop(.68,`rgb(${108+f}, ${92+f}, ${74+f})`),p.addColorStop(1,`rgb(${64+f}, ${53+f}, ${41+f})`),n.fillStyle=p,n.fillRect(0,u,256,d+1);const v=o.createLinearGradient(0,u,0,u+d);v.addColorStop(0,"#343434"),v.addColorStop(.24,"#dedede"),v.addColorStop(.75,"#969696"),v.addColorStop(1,"#2a2a2a"),o.fillStyle=v,o.fillRect(0,u,256,d+1),n.strokeStyle="rgba(42, 33, 24, 0.55)",n.lineWidth=2,n.beginPath();for(let g=0;g<=256;g+=16){const m=u+Math.sin(g/256*Math.PI*2+h*1.3)*2.6;g===0?n.moveTo(g,m):n.lineTo(g,m)}n.stroke()}for(let h=0;h<1200;h++){const u=r()*256,d=r()*512,f=8+r()*34,p=r()>.45;n.strokeStyle=p?"rgba(38, 30, 22, 0.28)":"rgba(176, 158, 134, 0.22)",n.lineWidth=.8+r()*1.1,n.beginPath(),n.moveTo(u,d),n.lineTo(u+(r()-.5)*2,d+f),n.stroke(),o.strokeStyle=p?"rgba(40,40,40,0.32)":"rgba(215,215,215,0.24)",o.beginPath(),o.moveTo(u,d),o.lineTo(u,d+f),o.stroke()}for(let h=0;h<55;h++){const u=r()*256,d=r()*512,f=5+r()*16,p=3+r()*10;n.fillStyle=r()>.35?`rgba(74, 102, 54, ${.14+r()*.2})`:`rgba(148, 162, 128, ${.12+r()*.16})`,n.beginPath(),n.ellipse(u,d,f,p,r()*Math.PI,0,Math.PI*2),n.fill()}const l=new me(e);l.colorSpace=ue,l.wrapS=Re,l.wrapT=Re,l.anisotropy=8;const c=new me(i);return c.wrapS=Re,c.wrapT=Re,{map:l,bump:c}}function i2(){const[e,n]=He(256,512),[i,o]=He(256,512),r=ni(3318);n.fillStyle="#4e3e30",n.fillRect(0,0,256,512),o.fillStyle="#757575",o.fillRect(0,0,256,512);for(let c=0;c<160;c++){const h=r()*256,u=r()>.48,d=2+r()*8,f=u?`rgba(${34+Math.floor(r()*20)}, ${26+Math.floor(r()*16)}, ${20+Math.floor(r()*12)}, 0.55)`:`rgba(${96+Math.floor(r()*34)}, ${82+Math.floor(r()*26)}, ${66+Math.floor(r()*20)}, 0.42)`;n.strokeStyle=f,n.lineWidth=d,n.beginPath();let p=h;n.moveTo(p,0);for(let v=0;v<=512;v+=32)p+=(r()-.5)*9,n.lineTo(p,v);n.stroke(),o.strokeStyle=u?"rgba(22,22,22,0.58)":"rgba(224,224,224,0.45)",o.lineWidth=d,o.beginPath(),p=h,o.moveTo(p,0);for(let v=0;v<=512;v+=32)p+=(r()-.5)*6,o.lineTo(p,v);o.stroke()}for(let c=0;c<62;c++){const h=r()*256,u=r()*512,d=5+r()*14,f=6+r()*16,p=n.createRadialGradient(h,u,1,h,u,Math.max(d,f)),v=r();r()>.3?(p.addColorStop(0,`rgba(${48+Math.floor(v*20)}, ${64+Math.floor(v*24)}, ${32+Math.floor(v*10)}, ${.2+r()*.2})`),p.addColorStop(1,"rgba(48, 60, 32, 0)")):(p.addColorStop(0,`rgba(${104+Math.floor(v*24)}, ${102+Math.floor(v*20)}, ${86+Math.floor(v*16)}, ${.14+r()*.14})`),p.addColorStop(1,"rgba(100, 98, 84, 0)")),n.fillStyle=p,n.beginPath(),n.ellipse(h,u,d,f,r()*Math.PI,0,Math.PI*2),n.fill()}for(let c=0;c<950;c++){const h=r()*256,u=r()*512;n.fillStyle=r()>.5?"rgba(26, 20, 15, 0.28)":"rgba(138, 120, 98, 0.18)",n.fillRect(h,u,1.4,2+r()*5)}const a=new me(e);a.colorSpace=ue,a.wrapS=Re,a.wrapT=Re,a.anisotropy=8;const l=new me(i);return l.wrapS=Re,l.wrapT=Re,{map:a,bump:l}}function s2(){const[e,n]=He(512,1024),i=ni(7103);n.clearRect(0,0,512,1024);const o=512*.5,r=n.createLinearGradient(0,1024,0,20);r.addColorStop(0,"#5a6b28"),r.addColorStop(.25,"#728d32"),r.addColorStop(.75,"#89a83a"),r.addColorStop(1,"#9ab842"),n.strokeStyle=r,n.lineCap="round";for(let c=0;c<32;c++){const h=c/32,u=(c+1)/32;n.lineWidth=jt(18,2.2,Math.pow(h,.78)),n.beginPath(),n.moveTo(o,jt(1024,24,h)),n.lineTo(o,jt(1024,24,u)),n.stroke()}const a=46;for(let c=0;c<a;c++){const h=c/(a-1),u=jt(1024*.87,36,h),f=(48+Math.sin(Math.pow(h,.72)*Math.PI)*204)*(.92+i()*.14);for(const p of[-1,1]){if(i()<.04)continue;const v=f*(.94+i()*.12),g=jt(52,128,h)+(i()-.5)*16,m=jt(12.5,5.2,h)*(.88+i()*.24),M=o+p*Math.min(512*.485,v),x=u-g*.78,y=o+p*v*.56,_=u-g*.14,T=n.createLinearGradient(o,u,M,x),E=Math.floor((i()-.5)*18),A=i()>.72?26:8;T.addColorStop(0,`rgb(${44+E}, ${86+E}, 24)`),T.addColorStop(.45,`rgb(${66+E}, ${122+E}, 31)`),T.addColorStop(.84,`rgb(${94+E+A*.5}, ${144+E}, 35)`),T.addColorStop(1,`rgb(${118+A}, ${152+Math.floor(A*.4)}, 38)`),n.fillStyle=T,n.beginPath(),n.moveTo(o+p*2,u+m*.36),n.quadraticCurveTo(y,_+m*.65,M,x),n.quadraticCurveTo(y,_-m*.65,o+p*2,u-m*.36),n.closePath(),n.fill(),n.strokeStyle="rgba(182, 212, 92, 0.38)",n.lineWidth=1.1,n.beginPath(),n.moveTo(o+p*2,u),n.quadraticCurveTo(y,_,M,x),n.stroke()}}const l=new me(e);return l.colorSpace=ue,l.anisotropy=8,l.needsUpdate=!0,l}function jd(s,t,e,n,i,o,r,a,l){s.save(),s.translate(t,e),s.rotate(n);const c=s.createLinearGradient(0,0,i,0);c.addColorStop(0,r),c.addColorStop(1,a),s.fillStyle=c,s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(i*.28,-o*.9,i*.72,-o*.72,i,0),s.bezierCurveTo(i*.72,o*.72,i*.28,o*.9,0,0),s.closePath(),s.fill(),s.fillStyle="rgba(220, 244, 150, 0.09)",s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(i*.28,-o*.88,i*.72,-o*.7,i,0),s.closePath(),s.fill(),s.fillStyle="rgba(8, 22, 8, 0.12)",s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(i*.28,o*.88,i*.72,o*.7,i,0),s.closePath(),s.fill(),s.strokeStyle=l,s.lineWidth=1.25,s.beginPath(),s.moveTo(2,0),s.lineTo(i*.9,0),s.stroke(),s.lineWidth=.65;for(let h=1;h<=5;h++){const u=h/6*i,d=o*Math.sin(h/6*Math.PI)*.56;s.beginPath(),s.moveTo(u,0),s.quadraticCurveTo(u+i*.08,-d*.5,u+i*.14,-d),s.moveTo(u,0),s.quadraticCurveTo(u+i*.08,d*.5,u+i*.14,d),s.stroke()}s.restore()}function o2(){const[t,e]=He(512,512),n=ni(2841);e.clearRect(0,0,512,512),e.strokeStyle="#3b2f21",e.lineCap="round";for(let r=0;r<8;r++){const a=r/8*Math.PI*2+(n()-.5)*.4,l=95+n()*80;e.lineWidth=5,e.beginPath(),e.moveTo(512*.5,512*.5),e.lineTo(512*.5+Math.cos(a)*l,512*.5+Math.sin(a)*l),e.stroke()}const i=92;for(let r=0;r<i;r++){const a=r/i,l=Math.pow(n(),.6)*182,c=n()*Math.PI*2,h=512*.5+Math.cos(c)*l,u=512*.5+Math.sin(c)*l,d=c+(n()-.5)*1.15,f=54+n()*58,p=f*(.34+n()*.16),v=Math.round(jt(24,58,a)+(n()-.5)*14),g=Math.round(jt(56,114,a)+(n()-.5)*18),m=Math.round(jt(18,30,a)),M=Math.round(jt(42,108,a)+(n()-.5)*16),x=Math.round(jt(88,158,a)+(n()-.5)*20),y=Math.round(jt(22,38,a));jd(e,h,u,d,f,p,`rgb(${v},${g},${m})`,`rgb(${M},${x},${y})`,a>.6?"rgba(196, 224, 112, 0.36)":"rgba(120, 162, 68, 0.24)")}const o=new me(t);return o.colorSpace=ue,o.anisotropy=4,o.needsUpdate=!0,o}function r2(){const[e,n]=He(256,512),i=ni(5519);n.clearRect(0,0,256,512);const o=256*.5;n.strokeStyle="#3d6321",n.lineWidth=6,n.beginPath(),n.moveTo(o,512),n.lineTo(o,18),n.stroke();const r=28;for(let l=0;l<r;l++){const c=l/(r-1),h=jt(512*.9,26,c),d=16+Math.sin(Math.pow(c,.65)*Math.PI)*102,f=jt(12,4.2,c),p=jt(.72,1.15,c);for(const v of[-1,1]){const g=o+v*d*(.94+i()*.1),m=h-d*.22,M=n.createLinearGradient(o,h,g,m);M.addColorStop(0,`rgb(${gn(38*p)}, ${gn(88*p)}, 22)`),M.addColorStop(1,`rgb(${gn(84*p)}, ${gn(142*p)}, 32)`),n.fillStyle=M,n.beginPath(),n.moveTo(o,h+f*.45),n.quadraticCurveTo(o+v*d*.52,h+f*.38,g,m),n.quadraticCurveTo(o+v*d*.48,h-f*.65,o,h-f*.45),n.closePath(),n.fill()}}const a=new me(e);return a.colorSpace=ue,a.anisotropy=4,a.needsUpdate=!0,a}function a2(){const[t,e]=He(512,512);e.clearRect(0,0,512,512);const n=512*.5;e.strokeStyle="#366022",e.lineWidth=14,e.lineCap="round",e.beginPath(),e.moveTo(n,512*.99),e.lineTo(n,512*.72),e.stroke();const i=e.createRadialGradient(n,512*.48,22,n,512*.48,240);i.addColorStop(0,"#3e842c"),i.addColorStop(.55,"#2b6b23"),i.addColorStop(1,"#1e501a"),e.fillStyle=i,e.beginPath(),e.moveTo(n,512*.05),e.bezierCurveTo(512*.86,512*.14,512*.97,512*.58,512*.76,512*.82),e.bezierCurveTo(512*.64,512*.94,512*.52,512*.84,n,512*.74),e.bezierCurveTo(512*.48,512*.84,512*.36,512*.94,512*.24,512*.82),e.bezierCurveTo(512*.03,512*.58,512*.14,512*.14,n,512*.05),e.closePath(),e.fill(),e.strokeStyle="rgba(156, 206, 94, 0.62)",e.lineWidth=7,e.beginPath(),e.moveTo(n,512*.74),e.lineTo(n,512*.11),e.stroke();const o=[.68,.56,.44,.33,.23];for(let l=0;l<o.length;l++){const c=512*o[l],h=jt(195,86,l/(o.length-1));e.lineWidth=jt(4.6,2.2,l/4);for(const u of[-1,1])e.beginPath(),e.moveTo(n,c),e.quadraticCurveTo(n+u*h*.55,c-18,n+u*h,c-54),e.stroke()}e.save(),e.globalCompositeOperation="destination-out";const r=[.62,.49,.37,.27];for(let l=0;l<r.length;l++){const c=512*r[l],h=jt(64,52,l/3);for(const u of[-1,1])e.beginPath(),e.moveTo(n+u*255,c-64),e.lineTo(n+u*255,c-38),e.quadraticCurveTo(n+u*(h+60),c-14,n+u*h,c-6),e.quadraticCurveTo(n+u*(h+55),c-32,n+u*255,c-64),e.closePath(),e.fill()}e.restore();const a=new me(t);return a.colorSpace=ue,a.anisotropy=4,a.needsUpdate=!0,a}function l2(s,t,e,n,i,o){s.save(),s.translate(t,e),s.rotate(i);for(let r=0;r<5;r++){s.save(),s.rotate(r/5*Math.PI*2);const a=s.createRadialGradient(0,-n*.2,2,0,-n*.55,n*.85);o?(a.addColorStop(0,"#8d1122"),a.addColorStop(.35,"#e63946"),a.addColorStop(.85,"#ff725c"),a.addColorStop(1,"#ff9c7a")):(a.addColorStop(0,"#7c0c1f"),a.addColorStop(.32,"#cc1d38"),a.addColorStop(.82,"#f03e52"),a.addColorStop(1,"#ff7582")),s.fillStyle=a,s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(-n*.58,-n*.28,-n*.64,-n*.96,0,-n),s.bezierCurveTo(n*.64,-n*.96,n*.58,-n*.28,0,0),s.closePath(),s.fill(),s.restore()}s.fillStyle="#5a0714",s.beginPath(),s.arc(0,0,n*.16,0,Math.PI*2),s.fill(),s.strokeStyle="#ffdf78",s.lineWidth=n*.08,s.beginPath(),s.moveTo(0,0),s.lineTo(n*.22,-n*.36),s.stroke(),s.fillStyle="#ffe564";for(let r=0;r<5;r++){const a=r*1.25;s.beginPath(),s.arc(n*.22+Math.cos(a)*n*.09,-n*.36+Math.sin(a)*n*.09,n*.065,0,Math.PI*2),s.fill()}s.restore()}function Du(s){const[e,n]=He(512,512),i=ni(s?6101:6109);n.clearRect(0,0,512,512);const o=64;for(let a=0;a<o;a++){const l=a/o,c=i(),h=(i()-.5)*340*(.45+.65*Math.sin(c*Math.PI)),u=512*.5+h,d=jt(512*.9,512*.18,c),f=-Math.PI*.5+h/210*1.05+(i()-.5)*.65,p=58+i()*62,v=p*.44,g=Math.round(jt(20,56,l)),m=Math.round(jt(62,128,l)),M=Math.round(jt(22,34,l));jd(n,u,d,f,p,v,`rgb(${g},${m},${M})`,`rgb(${g+24},${m+34},${M+8})`,"rgba(166, 212, 92, 0.34)")}if(s){const a=[[175,195,34],[325,178,30],[254,285,36],[148,320,26],[356,305,28]];for(let l=0;l<a.length;l++){const[c,h,u]=a[l];l2(n,c,h,u,i()*Math.PI*2,l%2===0)}}const r=new me(e);return r.colorSpace=ue,r.anisotropy=4,r.needsUpdate=!0,r}function c2(){const[t,e]=He(256,256),[n,i]=He(256,256),o=e.createImageData(256,256),r=i.createImageData(256,256);for(let c=0;c<256;c++)for(let h=0;h<256;h++){const u=Tn(h*.032+2.1,c*.032-1.4,4),d=Tn(h*.12-4.7,c*.12+3.2,3),f=Ue(.68,.92,Tn(h*.25,c*.25,2));let p=jt(52,94,u)+(d-.5)*26-f*22,v=jt(52,92,u)+(d-.5)*24-f*22,g=jt(49,86,u)+(d-.5)*22-f*18;const m=Ue(.56,.78,Tn(h*.025+11.4,c*.025+5.2,3));p=jt(p,48+d*24,m*.72),v=jt(v,92+d*38,m*.72),g=jt(g,32+d*14,m*.72);const M=(c*256+h)*4;o.data[M]=gn(p),o.data[M+1]=gn(v),o.data[M+2]=gn(g),o.data[M+3]=255;const x=gn((u*.55+d*.45-f*.35)*255);r.data[M]=x,r.data[M+1]=x,r.data[M+2]=x,r.data[M+3]=255}e.putImageData(o,0,0),i.putImageData(r,0,0);const a=new me(t);a.colorSpace=ue,a.wrapS=Re,a.wrapT=Re;const l=new me(n);return l.wrapS=Re,l.wrapT=Re,{map:a,bump:l}}function h2(){const s=ni(8210),[t,e]=He(256,256),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#c85a12"),n.addColorStop(.14,"#eb6b12"),n.addColorStop(.65,"#f87d1a"),n.addColorStop(1,"#d9620f"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let _=0;_<65;_++){const T=s()*256,E=s()*220,A=18+s()*68;e.strokeStyle=s()>.35?"rgba(130, 46, 6, 0.42)":"rgba(255, 178, 92, 0.32)",e.lineWidth=1.2+s()*2.2,e.beginPath(),e.moveTo(E,T),e.lineTo(E+A,T+(s()-.5)*2),e.stroke()}const i=new me(t);i.colorSpace=ue,i.wrapS=Re;const[o,r]=He(256,256),a=r.createLinearGradient(0,0,0,256);a.addColorStop(0,"#b56010"),a.addColorStop(.25,"#e88b19"),a.addColorStop(.7,"#f29e24"),a.addColorStop(1,"#a9540c"),r.fillStyle=a,r.fillRect(0,0,256,256);for(let _=0;_<12;_++){const T=_/12*256,E=r.createLinearGradient(T-10,0,T+10,0);E.addColorStop(0,"rgba(110, 44, 4, 0)"),E.addColorStop(.5,"rgba(92, 36, 4, 0.45)"),E.addColorStop(1,"rgba(110, 44, 4, 0)"),r.fillStyle=E,r.fillRect(T-10,0,20,256)}for(let _=0;_<240;_++)r.fillStyle=s()>.45?"rgba(255, 212, 118, 0.22)":"rgba(155, 76, 12, 0.16)",r.beginPath(),r.ellipse(s()*256,s()*256,2+s()*6,4+s()*14,0,0,Math.PI*2),r.fill();const l=new me(o);l.colorSpace=ue,l.wrapS=Re;const[c,h]=He(256,256),u=h.createLinearGradient(0,0,0,256);u.addColorStop(0,"#5a185e"),u.addColorStop(.24,"#9a2f90"),u.addColorStop(.42,"#c868ba"),u.addColorStop(.56,"#f6efe4"),u.addColorStop(.88,"#ebe0cc"),u.addColorStop(1,"#d2c0a3"),h.fillStyle=u,h.fillRect(0,0,256,256);for(let _=0;_<42;_++){const T=s()*256;h.fillStyle="rgba(148, 42, 138, 0.24)",h.beginPath(),h.ellipse(T,108+(s()-.5)*26,8+s()*16,12+s()*18,0,0,Math.PI*2),h.fill()}const d=new me(c);d.colorSpace=ue,d.wrapS=Re;const[f,p]=He(256,256),v=p.createLinearGradient(0,0,0,256);v.addColorStop(0,"#992c14"),v.addColorStop(.16,"#cc2218"),v.addColorStop(.6,"#e62a1e"),v.addColorStop(1,"#b81a12"),p.fillStyle=v,p.fillRect(0,0,256,256);for(let _=0;_<180;_++)p.fillStyle=s()>.5?"rgba(255, 168, 120, 0.14)":"rgba(130, 14, 10, 0.16)",p.beginPath(),p.arc(s()*256,s()*256,1.5+s()*5,0,Math.PI*2),p.fill();const g=new me(f);g.colorSpace=ue,g.wrapS=Re;const[m,M]=He(256,256),x=M.createLinearGradient(0,0,0,256);x.addColorStop(0,"#2c6c31"),x.addColorStop(.28,"#5ea24d"),x.addColorStop(.55,"#c2dca2"),x.addColorStop(.8,"#f4f6ea"),x.addColorStop(1,"#e8e6d2"),M.fillStyle=x,M.fillRect(0,0,256,256);for(let _=0;_<256;_+=4)M.strokeStyle=_%8===0?"rgba(255,255,255,0.22)":"rgba(34,74,28,0.14)",M.lineWidth=1.3,M.beginPath(),M.moveTo(_,0),M.lineTo(_,256),M.stroke();const y=new me(m);return y.colorSpace=ue,y.wrapS=Re,{carrotSkin:i,pumpkinSkin:l,turnipSkin:d,tomatoSkin:g,leekSkin:y}}function u2(){const[t,e]=He(64,64),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255, 252, 232, 1)"),n.addColorStop(.3,"rgba(255, 238, 178, 0.85)"),n.addColorStop(.65,"rgba(255, 218, 130, 0.22)"),n.addColorStop(1,"rgba(255, 218, 130, 0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new me(t);return i.needsUpdate=!0,i}function d2(){const[t,e]=He(64,64);e.clearRect(0,0,64,64),e.fillStyle="#ffffff",e.beginPath(),e.moveTo(32,8),e.bezierCurveTo(52,16,54,44,32,56),e.bezierCurveTo(10,44,12,16,32,8),e.closePath(),e.fill();const n=new me(t);return n.needsUpdate=!0,n}function f2(){const s=t2(),t=e2(),e=n2(),n=i2(),i=c2(),o=h2();return{terrainAlbedo:s.albedo,terrainRoughness:s.roughness,terrainDetailNormal:t,palmBarkMap:e.map,palmBarkBump:e.bump,hardwoodBarkMap:n.map,hardwoodBarkBump:n.bump,palmFrondMap:s2(),canopyClusterMap:o2(),fernFrondMap:r2(),monsteraLeafMap:a2(),hibiscusBushMap:Du(!0),hibiscusPlainMap:Du(!1),rockMap:i.map,rockBump:i.bump,...o,softMoteMap:u2(),petalSpriteMap:d2()}}class ms extends N{constructor(){const t=ms.SkyShader,e=new Ke({name:t.name,uniforms:yd.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:$e,depthWrite:!1});super(new be(1,1,1),e),this.isSky=!0}}ms.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new P},up:{value:new P(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function sr(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new ve;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in o){const u=Iu(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<r[h].length;++v)f.push(r[h][v][d]);const p=Iu(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Iu(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Se(r,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){const v=h.getComponent(d,p);a.setComponent(d+u,p,v)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function ss(s,t,e,n,i,o,r,a=0){s.customProgramCacheKey=()=>`fiji_wind_${o}`,s.onBeforeCompile=l=>{l.uniforms.uWindTime=t,r&&a>0&&(l.uniforms.uSunDir=r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      uniform float uWindTime;
      ${a>0?"varying vec3 vFijiWorldPos;":""}`);const c=i?"clamp(uv.y, 0.0, 1.0)":"clamp(position.y * 0.9, 0.0, 1.0)";l.vertexShader=l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float fijiWeight = ${c};
      fijiWeight = fijiWeight * fijiWeight;
      #ifdef USE_INSTANCING
        vec3 fijiAnchor = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      #else
        vec3 fijiAnchor = (modelMatrix * vec4(position, 1.0)).xyz;
      #endif
      float fijiPhase = uWindTime * ${n.toFixed(2)} + fijiAnchor.x * 0.24 + fijiAnchor.z * 0.19;
      float fijiGust = sin(fijiPhase) * 0.68 + sin(fijiPhase * 2.13 + fijiAnchor.z * 0.41) * 0.32;
      transformed.x += fijiGust * ${e.toFixed(3)} * fijiWeight;
      transformed.z += cos(fijiPhase * 0.85 + fijiAnchor.x * 0.3) * ${(e*.55).toFixed(3)} * fijiWeight;`),r&&a>0&&(l.vertexShader=l.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        #ifdef USE_INSTANCING
          vFijiWorldPos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vFijiWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uSunDir;
        varying vec3 vFijiWorldPos;`),l.fragmentShader=l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 fijiView = normalize(cameraPosition - vFijiWorldPos);
        float fijiBack = pow(clamp(dot(fijiView, -normalize(uSunDir)), 0.0, 1.0), 2.8);
        float fijiWrap = 0.22 + 0.78 * fijiBack;
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1.18, 1.04, 0.42) * fijiWrap * ${a.toFixed(3)};`))}}function Pn(s,t,e,n,i,o=0,r=3){const a=new bi(s),l=a.computeFrenetFrames(t,!1),c=(t+1)*(e+1),h=new Float32Array(c*3),u=new Float32Array(c*2),d=[],f=new P,p=new P,v=new P;let g=0,m=0;for(let y=0;y<=t;y++){const _=y/t;a.getPointAt(_,f),p.copy(l.normals[y]),v.copy(l.binormals[y]);const T=bt.lerp(n,i,Math.pow(_,.78)),E=o>0?o*Math.pow(1-_,4.2):0,A=T+E;for(let b=0;b<=e;b++){const S=b/e,D=S*Math.PI*2,F=o>0?1+.16*Math.pow(1-_,2.5)*Math.sin(D*5+_*2):1,k=A*F,G=Math.cos(D),Y=Math.sin(D);h[g++]=f.x+k*(G*p.x+Y*v.x),h[g++]=f.y+k*(G*p.y+Y*v.y),h[g++]=f.z+k*(G*p.z+Y*v.z),u[m++]=S,u[m++]=_*r}}const M=e+1;for(let y=0;y<t;y++)for(let _=0;_<e;_++){const T=y*M+_,E=(y+1)*M+_,A=(y+1)*M+(_+1),b=y*M+(_+1);d.push(T,E,b),d.push(E,A,b)}const x=new ve;return x.setAttribute("position",new Se(h,3)),x.setAttribute("uv",new Se(u,2)),x.setIndex(d),x.computeVertexNormals(),x}function ku(s,t,e){const n=new _e(t,s,4,10);n.translate(0,s*.5,0);const i=n.attributes.position;for(let o=0;o<i.count;o++){const r=i.getX(o),l=i.getY(o)/s,c=Math.abs(r)/(t*.5||1),h=s*(l*.92-.08*l*l),u=Math.sin(l*Math.PI*.72)*(s*.24)-e*l*l*s*.42,d=-c*t*.16*(.35+.65*Math.sin(l*Math.PI)),f=r*l*.06;i.setXYZ(o,r,u+d+f,h)}return n.computeVertexNormals(),n}function p2(s=1.05,t=.42,e=8){const n=[];for(let o=0;o<e;o++){const r=o/e*Math.PI*2+o%2*.19,a=.78+o%3*.16,l=new _e(t*a,s*a,2,5);l.translate(0,s*a*.5,0);const c=l.attributes.position,h=.55+o%2*.24,u=.48-o%2*.12;for(let d=0;d<c.count;d++){const f=c.getX(d),p=c.getY(d),v=p/(s*a),g=p*(.72+v*.22),m=p*u-h*v*v*s*a*.48+.04,M=Math.abs(f)*.18;c.setXYZ(d,f,m+M,g)}l.rotateY(r),l.computeVertexNormals(),n.push(l)}const i=sr(n,!1);for(const o of n)o.dispose();return i}function m2(){const s=[];for(let n=0;n<6;n++){const i=n/6*Math.PI*2+n*.27,o=.78+n%3*.18,r=new _e(.92*o,.96*o,3,4);r.translate(0,.48*o,0);const a=r.attributes.position;for(let c=0;c<a.count;c++){const h=a.getX(c),d=a.getY(c)/(.96*o),f=Math.abs(h)/(.46*o),p=d*.65*o+d*d*.34*o,v=d*.92*o-d*d*.32*o-f*f*.08*o+.05;a.setXYZ(c,h,v,p)}r.rotateY(i),r.computeVertexNormals();const l=r.attributes.normal;for(let c=0;c<l.count;c++){const h=l.getX(c)*.48,u=l.getY(c)*.48+.72,d=l.getZ(c)*.48,f=1/Math.hypot(h,u,d);l.setXYZ(c,h*f,u*f,d*f)}s.push(r)}const e=sr(s,!1);for(const n of s)n.dispose();return e}function g2(){const s=[];for(let n=0;n<5;n++){const i=n/5*Math.PI+n%2*.2,o=new _e(1.38,1.18,2,3);o.translate(0,.52,0);const r=o.attributes.position;for(let a=0;a<r.count;a++){const l=r.getX(a),c=r.getY(a),h=Math.max(0,c/1.18),u=(l*l*.22+h*h*.2)*(n%2===0?1:-1);r.setXYZ(a,l,c,u)}o.rotateX((n%2===0?1:-1)*.14),o.rotateY(i),o.computeVertexNormals(),s.push(o)}const e=sr(s,!1);for(const n of s)n.dispose();return e}function v2(){const s=[],t=[[0,.35,0,2.7],[.85,.1,.55,2.3],[-.85,.15,.45,2.3],[.35,-.05,-.88,2.35],[-.55,.05,-.72,2.2],[0,.65,.2,2.25],[.65,.42,-.35,2.1],[-.62,.45,.18,2.15]];for(let n=0;n<t.length;n++){const[i,o,r,a]=t[n],l=new _e(a,a,2,2),c=l.attributes.position;for(let h=0;h<c.count;h++){const u=c.getX(h),d=c.getY(h);c.setZ(h,-(u*u+d*d)*.11)}l.rotateX(-.55+n%3*.36),l.rotateY(n/t.length*Math.PI*2+.3),l.rotateZ((n%2===0?1:-1)*.25),l.translate(i,o,r),l.computeVertexNormals(),s.push(l)}const e=sr(s,!1);for(const n of s)n.dispose();return e}function y2(){const s=[],t=new Ft("#182e0f"),e=new Ft("#396c1f"),n=new Ft("#8ec23c"),i=new Ft,o=[[0,0,.15,.48,.036,.28],[-.11,.07,1.25,.36,.032,.36],[.12,-.06,2.35,.44,.034,.24],[-.07,-.11,3.45,.32,.03,.32],[.09,.11,4.55,.41,.033,.3],[-.03,.14,5.6,.29,.028,.4]];for(const[a,l,c,h,u,d]of o){const p=new ve,v=[],g=[],m=[];for(let y=0;y<=4;y++){const _=y/4,T=u*.5*(1-_*_*.96),E=h*(_-.14*d*_*_),A=d*h*_*_;_<.45?i.copy(t).lerp(e,_/.45):i.copy(e).lerp(n,(_-.45)/.55),y<4?(v.push(-T,E,A,T,E,A),g.push(i.r,i.g,i.b,i.r,i.g,i.b)):(v.push(0,E,A),g.push(i.r,i.g,i.b))}for(let y=0;y<3;y++){const _=y*2;m.push(_,_+1,_+2),m.push(_+1,_+3,_+2)}const M=6;m.push(M,M+1,M+2),p.setAttribute("position",new ge(v,3)),p.setAttribute("color",new ge(g,3)),p.setIndex(m),p.rotateY(c),p.translate(a,-.04,l),p.computeVertexNormals();const x=p.attributes.normal;for(let y=0;y<x.count;y++){const _=x.getX(y)*.25,T=x.getY(y)*.25+.94,E=x.getZ(y)*.25,A=1/Math.hypot(_,T,E);x.setXYZ(y,_*A,T*A,E*A)}s.push(p)}const r=sr(s,!1);for(const a of s)a.dispose();return r}function fl(s){const t=new ya(1,2),e=t.attributes.position;for(let n=0;n<e.count;n++){const i=e.getX(n),o=e.getY(n),r=e.getZ(n),a=Math.sin(i*2.7+s)*Math.cos(o*2.3-s*.7)*Math.sin(r*2.9+s*1.3),l=Math.sin(i*5.8-r*4.2+s*2.1)*.08,c=.88+a*.22+l,h=o<-.35?-.35+(o+.35)*.3:o;e.setXYZ(n,i*c,h*c*.76,r*c)}return t.computeVertexNormals(),t}function x2(s,t,e){const n=ni(3032026),i=[],o={value:0},r=new ms;r.scale.setScalar(420),s.add(r);const a=r.material.uniforms;a.turbidity.value=2.5,a.rayleigh.value=2.4,a.mieCoefficient.value=.0032,a.mieDirectionalG.value=.92;const l=14.5,c=154,h=bt.degToRad(90-l),u=bt.degToRad(c),d=new P().setFromSphericalCoords(1,h,u).normalize(),f={value:d.clone()};a.sunPosition.value.copy(d),s.fog=new ys("#c2dcd8",.0068);const p=new Zo(t);p.compileEquirectangularShader();const v=new $i,g=new ms;g.scale.setScalar(100),g.material.uniforms.turbidity.value=2.5,g.material.uniforms.rayleigh.value=2.4,g.material.uniforms.mieCoefficient.value=.0032,g.material.uniforms.mieDirectionalG.value=.92,g.material.uniforms.sunPosition.value.copy(d),v.add(g);const m=new Me(50,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),M=new ke({color:"#1f3b19",side:$e});v.add(new N(m,M));const x=p.fromScene(v,.03);s.environment=x.texture,s.environmentIntensity=.52,m.dispose(),M.dispose(),g.geometry.dispose(),g.material.dispose(),p.dispose();const y=new Ke({uniforms:{uTime:o,uSunDir:{value:d.clone()}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      varying vec3 vDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = p * 2.04 + vec2(13.7, 29.1);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        if (d.y < 0.04) discard;
        vec2 uv = d.xz / (d.y + 0.22) * 1.45;
        uv += vec2(uTime * 0.0085, uTime * 0.0038);
        float c1 = fbm(uv);
        float c2 = fbm(uv * 2.1 - vec2(uTime * 0.004, 0.0));
        float density = smoothstep(0.49, 0.80, c1 * 0.78 + c2 * 0.26);
        float horizonFade = smoothstep(0.04, 0.26, d.y);
        float alpha = density * horizonFade * 0.78;
        if (alpha < 0.01) discard;

        // Warm sunlit cloud tops with cool tropical blue-teal shadowed bellies + golden sun rim
        float sunDot = max(0.0, dot(d, normalize(uSunDir)));
        vec3 shadowCol = vec3(0.42, 0.58, 0.72);
        vec3 litCol = vec3(1.38, 1.28, 1.08);
        float selfLit = smoothstep(0.32, 0.76, c2) * 0.58 + 0.42;
        vec3 col = mix(shadowCol, litCol, selfLit);
        col += vec3(1.5, 1.15, 0.62) * pow(sunDot, 6.0) * (1.0 - density * 0.52) * 0.9;
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,side:$e,fog:!1,toneMapped:!0}),_=new N(new Me(280,32,18),y);s.add(_);const T=new Ke({uniforms:{uColorCore:{value:new Ft("#fff9e4")},uColorHalo:{value:new Ft("#ffc46b")}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColorCore;
      uniform vec3 uColorHalo;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float core = exp(-d * d * 42.0);
        float halo = exp(-d * d * 4.6) * 0.48;
        float soft = smoothstep(1.0, 0.25, d);
        vec3 col = (uColorCore * core + uColorHalo * halo) * soft;
        gl_FragColor = vec4(col, (core + halo) * soft);
      }
    `,transparent:!0,depthWrite:!1,blending:qe,fog:!1}),E=new N(new _e(132,132),T);E.position.copy(d).multiplyScalar(255),E.lookAt(0,0,0),s.add(E);const A=new wn("#ffdb96",5.4);A.position.copy(d).multiplyScalar(68),A.castShadow=!0,A.shadow.mapSize.set(2048,2048),A.shadow.camera.near=12,A.shadow.camera.far=148;const b=32;A.shadow.camera.left=-b,A.shadow.camera.right=b,A.shadow.camera.top=b,A.shadow.camera.bottom=-b,A.shadow.bias=-38e-5,A.shadow.normalBias=.032,A.shadow.radius=2.4,s.add(A);const S=new nr("#78c8f0","#234219",.94);s.add(S);const D=new wn("#7ccad2",.48);D.position.set(-d.x*40,18,-d.z*40),s.add(D);const F=new _e(fa,fa,Eu,Eu);F.rotateX(-Math.PI/2);const k=F.attributes.position,G=F.attributes.uv,Y=new Float32Array(k.count*2);for(let Z=0;Z<k.count;Z++){const zt=k.getX(Z),rt=k.getZ(Z);k.setY(Z,Ee(zt,rt)),Y[Z*2]=G.getX(Z)*42,Y[Z*2+1]=G.getY(Z)*42}F.setAttribute("uv1",new Se(Y,2)),F.computeVertexNormals();const j=new Bt({map:e.terrainAlbedo,roughnessMap:e.terrainRoughness,normalMap:e.terrainDetailNormal,normalScale:new ut(.55,.55),roughness:.96,metalness:0,envMapIntensity:.45}),ot=new N(F,j);ot.receiveShadow=!0,s.add(ot);const Q=new Ke({uniforms:{uTime:o,uSunDir:{value:d.clone()},uFogColor:{value:new Ft("#c2dcd8")},uFogDensity:{value:.0068}},vertexShader:`
      uniform float uTime;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // Subtle living surface swell
        wp.y += sin(wp.x * 0.65 + uTime * 1.45) * 0.01 + cos(wp.z * 0.55 - uTime * 1.2) * 0.01;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec3 vWorldPos;

      float waveH(vec2 p, float t) {
        float w = 0.0;
        w += sin(p.x * 1.9 + p.y * 1.2 + t * 1.6) * 0.30;
        w += sin(p.x * -1.5 + p.y * 2.4 - t * 1.9) * 0.22;
        w += sin(p.x * 3.8 + p.y * -2.9 + t * 2.5) * 0.11;
        w += cos(p.x * 5.6 + p.y * 4.4 - t * 2.9) * 0.05;
        return w;
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float e = 0.12;
        // Downstream gentle current flowing south (+Z)
        vec2 flowP = p + vec2(0.0, -uTime * 0.64);
        float hC = waveH(flowP, uTime);
        float hX = waveH(flowP + vec2(e, 0.0), uTime);
        float hZ = waveH(flowP + vec2(0.0, e), uTime);
        vec3 N = normalize(vec3((hC - hX) * 0.19, 1.0, (hC - hZ) * 0.19));

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(V + L);

        float ndv = max(0.001, dot(N, V));
        float fresnel = pow(1.0 - ndv, 3.8);
        fresnel = clamp(0.08 + fresnel * 0.82, 0.0, 1.0);

        // Shallow jade-aquamarine jungle creek transitioning into deep Fiji lagoon turquoise
        float distOut = length(vWorldPos.xz);
        float oceanBlend = smoothstep(22.0, 58.0, distOut);
        vec3 creekCol = vec3(0.08, 0.44, 0.42);
        vec3 lagoonCol = vec3(0.03, 0.38, 0.56);
        vec3 waterBody = mix(creekCol, lagoonCol, oceanBlend);

        // Subtle sunlit caustic shimmer on shallow creek water
        float caustic = pow(max(0.0, hC * 0.5 + 0.5), 3.0) * (1.0 - oceanBlend);
        waterBody += vec3(0.11, 0.28, 0.23) * caustic * 0.35;

        // Sky reflection tint (cool tropical azure + warm golden glow near sun azimuth)
        vec3 R = reflect(-V, N);
        float sunAlign = max(0.0, dot(R, L));
        vec3 skyRefl = mix(vec3(0.38, 0.72, 0.84), vec3(0.98, 0.86, 0.62), pow(sunAlign, 3.5) * 0.7);

        vec3 col = mix(waterBody, skyRefl, fresnel * 0.68);

        // Natural soft golden solar water glints (clamped cleanly so distant water never aliases into vertical streaks)
        float dist = length(cameraPosition - vWorldPos);
        float glintFade = 1.0 - smoothstep(14.0, 38.0, dist) * (1.0 - oceanBlend);
        float specBroad = pow(max(0.0, dot(N, H)), 48.0) * 0.36;
        float specCrisp = pow(max(0.0, dot(N, H)), 220.0) * 0.95 * glintFade;
        col += vec3(1.0, 0.9, 0.68) * (specBroad + specCrisp);

        // Subtle exponential mist matching Three.js FogExp2
        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

        float alpha = mix(0.66, 0.94, max(fresnel * 0.65, oceanBlend));
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,toneMapped:!0}),yt=new N(new _e(360,360,48,48),Q);yt.rotation.x=-Math.PI/2,yt.position.y=Bi,yt.renderOrder=2,s.add(yt);const _t=new Bt({map:e.palmBarkMap,bumpMap:e.palmBarkBump,bumpScale:.09,roughness:.92,metalness:0,envMapIntensity:.4}),Mt=new Bt({map:e.hardwoodBarkMap,bumpMap:e.hardwoodBarkBump,bumpScale:.11,roughness:.94,metalness:0,envMapIntensity:.38}),Rt=new Bt({map:e.palmFrondMap,alphaTest:.36,side:xe,roughness:.62,metalness:0,envMapIntensity:.36});ss(Rt,o,.24,1.35,!0,"palm_frond",f,.62);const Wt=new Bt({map:e.canopyClusterMap,alphaTest:.4,side:xe,roughness:.66,metalness:0,envMapIntensity:.32});ss(Wt,o,.14,1.15,!1,"canopy",f,.45);const K=new Bt({map:e.fernFrondMap,alphaTest:.35,side:xe,roughness:.62,metalness:0,envMapIntensity:.34});ss(K,o,.075,1.7,!0,"fern",f,.48);const dt=new Bt({map:e.monsteraLeafMap,alphaTest:.42,side:xe,roughness:.5,metalness:0,envMapIntensity:.42});ss(dt,o,.06,1.45,!0,"monstera",f,.42);const V=new Bt({map:e.hibiscusBushMap,alphaTest:.38,side:xe,roughness:.6,metalness:0,envMapIntensity:.36});ss(V,o,.07,1.55,!0,"hib_flower",f,.36);const J=new Bt({map:e.hibiscusPlainMap,alphaTest:.38,side:xe,roughness:.6,metalness:0,envMapIntensity:.36});ss(J,o,.07,1.55,!0,"hib_plain",f,.36);const at=new Bt({map:e.rockMap,bumpMap:e.rockBump,bumpScale:.08,roughness:.78,metalness:.02}),xt=new Bt({color:"#345225",roughness:.85}),Ct=new Bt({color:"#6b5328",roughness:.52}),Lt=new Bt({color:"#6d8a2a",roughness:.36}),it=new Bt({color:"#d9b478",roughness:.65}),q=ku(4.2,1.62,1),R=ku(3.45,1.45,.72),ct=new Me(.15,10,8);ct.scale(.88,1.15,.88);const $=v2(),nt=p2(1.08,.44,8),pt=m2(),Dt=g2(),mt=[fl(1.1),fl(4.7),fl(9.3)],L=(Z,zt,rt,w,I,O,U)=>{const B=Ee(Z,zt)-.55,st=Math.cos(I),lt=Math.sin(I),Pt=[new P(-st*.14,-.35,-lt*.14),new P(st*w*.34,rt*.28,lt*w*.34),new P(st*w*.82,rt*.66,lt*w*.82),new P(st*w,rt,lt*w)],vt=Pn(Pt,14,9,.24,.125,.2,rt*.55),Gt=new ee;Gt.position.set(Z,B,zt);const Jt=new N(vt,_t);Jt.castShadow=O,Jt.receiveShadow=!0,Gt.add(Jt);const $t=Pt[3],ie=new ee;ie.position.copy($t),Gt.add(ie);const Qt=5+Math.floor(n()*3);for(let Nt=0;Nt<Qt;Nt++){const ye=Nt/Qt*Math.PI*2+n()*.4,te=new N(ct,Nt%2===0?Lt:Ct);te.position.set(Math.cos(ye)*.2,-.22-Nt%2*.08,Math.sin(ye)*.2),ie.add(te)}const re=8,le=Math.max(.75,Math.min(1.22,rt/10.5));for(let Nt=0;Nt<re;Nt++){const ye=Nt/re*Math.PI*2+(n()-.5)*.25,te=new N(q,Rt);te.rotation.y=ye,te.rotation.x=.08+n()*.22,te.rotation.z=(n()-.5)*.16,te.scale.setScalar(le*(.9+n()*.22)),te.castShadow=O,te.receiveShadow=!0,ie.add(te)}const se=5;for(let Nt=0;Nt<se;Nt++){const ye=Nt/se*Math.PI*2+.35+(n()-.5)*.22,te=new N(R,Rt);te.rotation.y=ye,te.rotation.x=-.34-n()*.22,te.scale.setScalar(le*(.78+n()*.18)),te.castShadow=O,ie.add(te)}s.add(Gt),U&&i.push({x:Z,z:zt,radius:.48})},C=(Z,zt,rt,w,I,O)=>{const U=Ee(Z,zt)-.68,B=new ee;B.position.set(Z,U,zt);const st=(n()-.5)*1.1,lt=(n()-.5)*1.1,Pt=[new P(0,0,0),new P(st*.35,rt*.36,lt*.35),new P(st,rt*.68,lt)],vt=new N(Pn(Pt,10,9,w,w*.54,w*.65,2.8),Mt);vt.castShadow=I,vt.receiveShadow=!0,B.add(vt);const Gt=Pt[2],Jt=4+(rt>8.5?1:0);for(let Qt=0;Qt<Jt;Qt++){const re=Qt/Jt*Math.PI*2+n()*.45,le=rt*(.36+n()*.2),se=rt*(.94+n()*.22),Nt=new P(Gt.x+Math.cos(re)*le*.55,bt.lerp(Gt.y,se,.58),Gt.z+Math.sin(re)*le*.55),ye=new P(Gt.x+Math.cos(re)*le,se,Gt.z+Math.sin(re)*le),te=new N(Pn([Gt,Nt,ye],7,6,w*.42,w*.14,0,2),Mt);te.castShadow=I,B.add(te);const Fe=new N($,Wt);Fe.position.copy(ye),Fe.position.y+=.25;const An=rt/8*(1.05+n()*.35);if(Fe.scale.set(An*1.18,An*.85,An*1.18),Fe.rotation.y=n()*Math.PI*2,Fe.castShadow=I,Fe.receiveShadow=!0,B.add(Fe),I&&n()>.45){const Ze=Nt.x+(n()-.5)*.5,si=Nt.z+(n()-.5)*.5,Le=2.2+n()*2.8,vn=[new P(Ze,Nt.y,si),new P(Ze+(n()-.5)*.24,Nt.y-Le*.5,si+(n()-.5)*.24),new P(Ze+(n()-.5)*.32,Math.max(1.2,Nt.y-Le),si+(n()-.5)*.32)],yn=new N(new Xi(new bi(vn),8,.022,4,!1),xt);B.add(yn)}}const $t=new N($,Wt);$t.position.set(Gt.x,rt*1.08,Gt.z);const ie=rt/8*1.35;$t.scale.set(ie*1.22,ie*.9,ie*1.22),$t.rotation.y=n()*Math.PI*2,$t.castShadow=I,B.add($t),s.add(B),O&&i.push({x:Z,z:zt,radius:w*1.28+.16})},H=(Z,zt,rt,w,I,O)=>{const U=new Ie(.11,.03,.028,10,1,!1,0,Math.PI*1.25),B=new N(U,it);B.position.set(zt,rt,w),B.rotation.y=I,B.scale.setScalar(O),Z.add(B)};{const Z=Zn[0],zt=Ee(Z.x,Z.z),rt=new ee;rt.position.set(Z.x,zt,Z.z);const w=Math.sin(Z.openAngle),I=Math.cos(Z.openAngle),O=Math.atan2(I,w),U=new N(mt[0],at);U.position.set(-w*1.35,.32,-I*1.35),U.scale.set(1.15,.78,.96),U.rotation.y=.8,U.castShadow=!0,U.receiveShadow=!0,rt.add(U),i.push({x:Z.x-w*1.35,z:Z.z-I*1.35,radius:.92});const B=5;for(let lt=0;lt<B;lt++){const Pt=lt/(B-1),vt=O+Math.PI*.35+Pt*Math.PI*1.3,Gt=.84+lt%2*.14,Jt=new N(Dt,lt%2===0?V:J);Jt.position.set(Math.cos(vt)*Gt,-.06,Math.sin(vt)*Gt),Jt.scale.setScalar(.86+lt%2*.18),Jt.rotation.y=vt,Jt.castShadow=!0,Jt.receiveShadow=!0,rt.add(Jt)}for(let lt=0;lt<6;lt++){const Pt=O+(lt<2?lt===0?.56:-.56:Math.PI*.45+(lt-2)/3*Math.PI*1.1),vt=lt<2?.72:.68,Gt=new N(nt,K);Gt.position.set(Math.cos(Pt)*vt,0,Math.sin(Pt)*vt),Gt.scale.setScalar(lt<2?.64:.85),Gt.rotation.y=Pt+.4,Gt.receiveShadow=!0,rt.add(Gt)}const st=new N(new Me(.45,14,8),Mt);st.scale.set(1.15,.28,1.05),st.position.set(0,.02,0),st.receiveShadow=!0,rt.add(st),s.add(rt)}{const Z=Zn[1],zt=Math.sin(Z.openAngle),rt=Math.cos(Z.openAngle),w=Z.x-zt*1.28,I=Z.z-rt*1.28,O=Ee(w,I),U=Ee(Z.x,Z.z),B=new ee;B.position.set(w,O-.15,I);const st=10.6,lt=[new P(0,0,0),new P(-.2,st*.35,.15),new P(.15,st*.68,-.1)],Pt=new N(Pn(lt,12,12,1.08,.68,.55,3.2),Mt);Pt.castShadow=!0,Pt.receiveShadow=!0,B.add(Pt);const vt=Math.atan2(rt,zt),Gt=[vt-.48,vt+.48,vt+1.48,vt+2.45,vt-2.48,vt-1.5];for(let Qt=0;Qt<Gt.length;Qt++){const re=Gt[Qt],le=Qt<2?2.55:2.95,se=Qt<2?2.55:2.3,Nt=[new P(Math.cos(re)*.55,se,Math.sin(re)*.55),new P(Math.cos(re)*le*.58,se*.42,Math.sin(re)*le*.58),new P(Math.cos(re)*le,-.1,Math.sin(re)*le)],ye=Pn(Nt,10,7,.36,.14,.08,2.2),te=new N(ye,Mt);te.castShadow=!0,te.receiveShadow=!0,B.add(te)}const Jt=new N(mt[1],Mt);Jt.position.set(Z.x-w,U-(O-.15)+.08,Z.z-I),Jt.scale.set(.56,.24,.52),Jt.receiveShadow=!0,B.add(Jt);for(const Qt of[-1,1]){const re=vt+Qt*.62,le=new N(nt,K);le.position.set(Math.cos(re)*1.92,.14,Math.sin(re)*1.92),le.scale.setScalar(.86),B.add(le),H(B,Math.cos(vt+Qt*.4)*1.05,1.15+Qt*.18,Math.sin(vt+Qt*.4)*1.05,vt,1.25)}const $t=lt[2];for(let Qt=0;Qt<6;Qt++){const re=Qt/6*Math.PI*2+.2,le=4.9+Qt%2*1.2,se=[$t,new P($t.x+Math.cos(re)*le*.55,st*.88,$t.z+Math.sin(re)*le*.55),new P($t.x+Math.cos(re)*le,st*1.05+Qt%2*.7,$t.z+Math.sin(re)*le)],Nt=new N(Pn(se,8,7,.36,.12,0,2.5),Mt);Nt.castShadow=!0,B.add(Nt);const ye=new N($,Wt);ye.position.copy(se[2]),ye.scale.set(2.15,1.35,2.15),ye.rotation.y=re,ye.castShadow=!0,B.add(ye);const te=se[1].x*1.1,Fe=se[1].z*1.1,An=[new P(te,se[1].y,Fe),new P(te+Math.cos(re+1)*.25,se[1].y*.48,Fe+Math.sin(re+1)*.25),new P(te,Math.abs(Math.atan2(Fe,te)-vt)<.8?2.4:0,Fe)],Ze=new N(new Xi(new bi(An),10,.036,5,!1),xt);B.add(Ze)}const ie=new N($,Wt);ie.position.set(0,st*1.14,0),ie.scale.set(2.55,1.5,2.55),ie.castShadow=!0,B.add(ie),s.add(B),i.push({x:w,z:I,radius:1.08})}{const Z=Zn[2],zt=Ee(Z.x,Z.z),rt=new ee;rt.position.set(Z.x,zt,Z.z);const w=Math.sin(Z.openAngle),I=Math.cos(Z.openAngle),O=Math.atan2(I,w),U=new N(mt[2],at);U.position.set(-w*1.18,.26,-I*1.18),U.scale.set(1.05,.68,.92),U.castShadow=!0,U.receiveShadow=!0,rt.add(U),i.push({x:Z.x-w*1.18,z:Z.z-I*1.18,radius:.86});for(let B=0;B<6;B++){const st=B/5,lt=O+Math.PI*.34+st*Math.PI*1.32,Pt=.72+B%2*.18,vt=new N(pt,dt);vt.position.set(Math.cos(lt)*Pt,-.04,Math.sin(lt)*Pt),vt.scale.setScalar(.95+B%2*.22),vt.rotation.y=lt,vt.castShadow=!0,vt.receiveShadow=!0,rt.add(vt)}for(const B of[-1,1]){const st=O+B*.58,lt=new N(nt,K);lt.position.set(Math.cos(st)*.78,0,Math.sin(st)*.78),lt.scale.setScalar(.68),rt.add(lt)}s.add(rt)}{const Z=Zn[3],zt=Ee(Z.x,Z.z),rt=new ee;rt.position.set(Z.x,zt,Z.z);const w=[new P(.08,-.22,-.08),new P(.04,.65,-.04),new P(0,1.48,0)],I=new N(Pn(w,10,10,.5,.44,.36,2),Mt);I.castShadow=!0,I.receiveShadow=!0,rt.add(I);const O=new N(mt[0],Mt);O.position.set(0,1.42,0),O.scale.set(.46,.18,.46),O.castShadow=!0,O.receiveShadow=!0,rt.add(O);const U=Math.atan2(Math.cos(Z.openAngle),Math.sin(Z.openAngle)),B=[U+1.12,U-1.12,U+Math.PI];for(let Pt=0;Pt<B.length;Pt++){const vt=B[Pt],Gt=2.8+Pt*.5,Jt=6.6+(Pt===2?1.1:.2),$t=[new P(Math.cos(vt)*.22,1.38,Math.sin(vt)*.22),new P(Math.cos(vt)*.95,2.8,Math.sin(vt)*.95),new P(Math.cos(vt)*Gt*.72,4.9,Math.sin(vt)*Gt*.72),new P(Math.cos(vt)*Gt,Jt,Math.sin(vt)*Gt)],ie=new N(Pn($t,12,8,.28,.1,0,2.6),Mt);ie.castShadow=!0,ie.receiveShadow=!0,rt.add(ie);const Qt=new N($,Wt);Qt.position.copy($t[3]),Qt.scale.set(1.85,1.25,1.85),Qt.rotation.y=vt,Qt.castShadow=!0,rt.add(Qt)}const st=new N(nt,K);st.position.set(Math.cos(U+Math.PI)*.42,1.48,Math.sin(U+Math.PI)*.42),st.scale.setScalar(.46),st.rotation.z=.28,rt.add(st),H(rt,Math.cos(U+.8)*.46,.72,Math.sin(U+.8)*.46,U,1),H(rt,Math.cos(U-.7)*.42,1.08,Math.sin(U-.7)*.42,U+1,.82);const lt=new N(nt,K);lt.position.set(-.62,0,.55),lt.scale.setScalar(.8),rt.add(lt),s.add(rt),i.push({x:Z.x,z:Z.z,radius:.68})}{const Z=Zn[4],zt=Ee(Z.x,Z.z),rt=new ee;rt.position.set(Z.x,zt,Z.z);const w=new N(Pn([new P(0,-.25,0),new P(0,.45,0),new P(0,.92,0)],6,10,.74,.64,.38,1.4),Mt);w.castShadow=!0,w.receiveShadow=!0,rt.add(w);for(const st of[-1,1]){const lt=[new P(st*.44,.78,-.05),new P(st*.58,1.55,-.08),new P(st*.46,2.75,-.14),new P(st*1.45,5.4,-.35+st*.5),new P(st*2.65,7.6,-.6+st*.9)],Pt=new N(Pn(lt,14,8,.27,.11,.08,3),Mt);Pt.castShadow=!0,Pt.receiveShadow=!0,rt.add(Pt);const vt=new N($,Wt);vt.position.copy(lt[4]),vt.scale.set(2.05,1.35,2.05),vt.rotation.y=st*1.2,vt.castShadow=!0,rt.add(vt)}const I=new N(Pn([new P(0,.75,-.44),new P(0,1.68,-.48),new P(0,2.6,-.28)],8,8,.34,.22,0,1.5),Mt);I.scale.set(1.55,1,.65),I.castShadow=!0,I.receiveShadow=!0,rt.add(I);const O=new N(mt[1],Mt);O.position.set(0,.85,.04),O.scale.set(.42,.12,.36),O.receiveShadow=!0,rt.add(O),H(rt,-.64,1.28,.14,.3,1.15),H(rt,.62,1.48,.1,-.4,.95);const U=new N(nt,K);U.position.set(0,2.38,-.18),U.scale.setScalar(.55),U.rotation.x=.45,rt.add(U);const B=new N($,Wt);B.position.set(0,8.2,-.4),B.scale.set(2.2,1.3,2.2),B.castShadow=!0,rt.add(B),s.add(rt),i.push({x:Z.x,z:Z.z-.18,radius:.85})}const et=[[-5.8,7.8,10.6,2.8,.25],[6.8,9.6,11.2,3,2.65],[-9.2,-1.8,12,3.2,-.35],[6.6,-4.4,11.8,2.6,2.05],[13,-2.2,10.4,2.9,2.8],[-6.6,-14.2,13,3.1,.72],[7.2,-15.6,12.4,2.8,2.25],[-15.2,1.6,12.5,3.4,-.15],[-14.8,10.6,10.9,2.7,.4],[15.2,8.6,11.8,3.2,2.45],[-3.6,16.4,10.5,2.4,-1.1],[11.4,14.8,12.1,3.3,2.1]];for(const[Z,zt,rt,w,I]of et)L(Z,zt,rt,w,I,!0,!0);const ft=et.map(([Z,zt])=>[Z,zt]);for(let Z=0;Z<30;Z++){const zt=Z/30*Math.PI*2+(n()-.5)*.2,rt=19.5+n()*21,w=Math.cos(zt)*rt,I=Math.sin(zt)*rt;if(Ee(w,I)<.35||Hr(w,I)<4||Math.hypot(w-mi,I-gi)<5||Ru(w,I)<1.2||ft.some(([B,st])=>Math.hypot(B-w,st-I)<3.5))continue;ft.push([w,I]);const U=Math.atan2(-I,-w)+(n()-.5)*.9;L(w,I,9.8+n()*5.6,2.2+n()*2.4,U,rt<25,rt<25)}const ht=[[-16.2,-5.2,9.6,.58],[-15.8,-14.2,10.8,.64],[-10.4,-19.2,10.2,.6],[15.4,-13.4,9.8,.58],[16.8,-4.6,9.2,.52],[16.6,2.4,9.5,.56],[-16.4,7.6,9.4,.55],[-10.4,15.8,9,.52]];for(const[Z,zt,rt,w]of ht)C(Z,zt,rt,w,!0,!0),ft.push([Z,zt]);for(let Z=0;Z<32;Z++){const zt=Z/32*Math.PI*2+(n()-.5)*.14,rt=Math.atan2(Math.cos(zt),Math.sin(zt));if(Math.abs(rt-.34)<.38||Math.abs(rt-2.65)<.52||Math.abs(rt+2.95)<.32)continue;const w=25.5+n()*19,I=Math.cos(zt)*w,O=Math.sin(zt)*w,U=Ee(I,O);U<.6||U>16||C(I,O,8.5+n()*4.4,.52+n()*.24,!1,!1)}const Zt=new Ie(.56,.64,.24,10),It=Zt.attributes.position;for(let Z=0;Z<It.count;Z++){const zt=It.getX(Z),rt=It.getZ(Z),w=.88+.16*Math.sin(Math.atan2(rt,zt)*3+.5);It.setX(Z,zt*w),It.setZ(Z,rt*w)}Zt.computeVertexNormals();for(let Z=0;Z<Lu.length;Z++){const[zt,rt]=Lu[Z],w=new N(Zt,at),I=Ee(zt,rt);w.position.set(zt,Math.max(Bi-.01,I+.05),rt),w.scale.set(.88+Z%2*.18,1,.78+(Z+1)%2*.18),w.rotation.y=Z*.9,w.castShadow=!0,w.receiveShadow=!0,s.add(w)}{const rt=Ee(-6.2,-2.2),w=[new P(-1.8,.18,-.6),new P(0,.28,0),new P(1.9,.12,.45)],I=new ee;I.position.set(-6.2,rt-.08,-2.2);const O=new N(Pn(w,10,9,.34,.22,.06,2.8),Mt);O.castShadow=!0,O.receiveShadow=!0,I.add(O),H(I,-.3,.44,.24,.2,1),H(I,.15,.42,.26,-.1,.78),s.add(I),i.push({x:-6.2,z:-2.2,radius:.72})}{const Z=Zn[1],zt=Z.x+1.55,rt=Z.z+2.35,w=new N(Dt,J);w.position.set(zt,Ee(zt,rt)-.14,rt),w.scale.setScalar(.82),w.rotation.y=.6,w.castShadow=!0,w.receiveShadow=!0,s.add(w)}const Yt=[],Xt=new Oe,St=new P(0,1,0),Ut=new P,Kt=new ti;for(let Z=0;Z<82;Z++){const zt=Z<38;let rt=0,w=0;if(zt){w=-22+n()*44;const U=n()>.5?1:-1,B=1.9+Ue(10,36,w)*4.4;if(rt=4.2+Math.sin(w*.095+.35)*2.2+Math.cos(w*.045)*.9+U*(B*(.72+n()*.68)),Math.abs(w-4.6)<2.2)continue}else{const U=n()*Math.PI*2,B=6.5+n()*22;if(rt=Math.cos(U)*B,w=Math.sin(U)*B,$s(rt,w)>.2)continue}if(Hr(rt,w)<2.2||Math.hypot(rt-mi,w-gi)<4.2)continue;const I=Ee(rt,w),O=zt?.28+n()*.55:.45+n()*1.15;Xt.position.set(rt,I+O*.02,w),Xt.rotation.set((n()-.5)*.4,n()*Math.PI*2,(n()-.5)*.4),Xt.scale.set(O*(.85+n()*.45),O*(.58+n()*.42),O*(.82+n()*.42)),Xt.updateMatrix(),Yt.push({geoIdx:Z%3,mat:Xt.matrix.clone()}),O>.85&&Math.hypot(rt,w)<24&&i.push({x:rt,z:w,radius:O*.72})}for(let Z=0;Z<3;Z++){const zt=Yt.filter(w=>w.geoIdx===Z);if(zt.length===0)continue;const rt=new Ya(mt[Z],at,zt.length);rt.castShadow=!0,rt.receiveShadow=!0;for(let w=0;w<zt.length;w++)rt.setMatrixAt(w,zt[w].mat);rt.instanceMatrix.needsUpdate=!0,s.add(rt)}const ne=[],Ot=[],wt=[],kt=[];for(let Z=0;Z<410;Z++){const zt=n()*Math.PI*2,rt=Math.pow(n(),.72)*28,w=Math.cos(zt)*rt,I=Math.sin(zt)*rt,O=Ee(w,I);if(O<Bi+.22||$s(w,I)>.22||Hr(w,I)<2||Math.hypot(w-mi,I-gi)<3.6)continue;const U=Ru(w,I)<2.8;if(wc(w,I,Ut),Ut.y<.88)continue;const B=-.1-(1-Ut.y)*1.1;Xt.position.set(w,O+B,I),Kt.setFromUnitVectors(St,Ut),Xt.quaternion.copy(Kt),Xt.rotateY(n()*Math.PI*2);const st=n();if(U&&st<.54){const lt=.72+n()*.56;Xt.scale.setScalar(lt),Xt.updateMatrix(),Ot.push(Xt.matrix.clone())}else if(st<.6){const lt=.65+n()*.74;Xt.scale.setScalar(lt),Xt.updateMatrix(),ne.push(Xt.matrix.clone())}else if(st<.78){const lt=.68+n()*.52;Xt.scale.setScalar(lt),Xt.updateMatrix(),Ot.push(Xt.matrix.clone())}else if(st<.9&&rt>7.5){const lt=.78+n()*.55;Xt.scale.setScalar(lt),Xt.updateMatrix(),kt.push(Xt.matrix.clone())}else if(rt>7){const lt=.76+n()*.5;Xt.scale.setScalar(lt),Xt.updateMatrix(),wt.push(Xt.matrix.clone())}}const qt=(Z,zt,rt,w)=>{if(rt.length===0)return;const I=new Ya(Z,zt,rt.length);I.castShadow=w,I.receiveShadow=!0;const O=new Ft;for(let U=0;U<rt.length;U++){I.setMatrixAt(U,rt[U]);const B=.8+n()*.3;O.setRGB(B*(.94+n()*.12),B,B*(.88+n()*.1)),I.setColorAt(U,O)}I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0),s.add(I)};qt(nt,K,ne,!1),qt(pt,dt,Ot,!0),qt(Dt,V,wt,!0),qt(Dt,J,kt,!0);const z=y2(),gt=new Bt({vertexColors:!0,roughness:.64,metalness:0,envMapIntensity:.35,side:xe});ss(gt,o,.135,2.05,!1,"grass_tuft",f,.58);const W=[],tt=[],Tt=6500;let Et=0;for(;W.length<Tt&&Et<Tt*3;){Et++;const Z=n()*Math.PI*2,zt=Math.pow(n(),.58)*28.5,rt=Math.cos(Z)*zt,w=Math.sin(Z)*zt,I=Ee(rt,w);if(I<Bi+.14||ir(rt,w)>.32||$s(rt,w)>.42||Hr(rt,w)<.82||(wc(rt,w,Ut),Ut.y<.82))continue;const O=1-Ue(.14,.42,$s(rt,w)),U=(.52+n()*.96)*(.42+.58*O),B=.85+n()*.68;Xt.position.set(rt,I-.02,w),Kt.setFromUnitVectors(St,Ut),Xt.quaternion.copy(Kt),Xt.rotateY(n()*Math.PI*2),Xt.scale.set(B,U,B),Xt.updateMatrix(),W.push(Xt.matrix.clone());const st=n(),lt=.72+n()*.42;tt.push(new Ft(lt*bt.lerp(.84,1.18,st),lt*bt.lerp(.92,1.08,st),lt*bt.lerp(.74,.88,st)))}const Vt=new Ya(z,gt,W.length);Vt.receiveShadow=!0,Vt.castShadow=!1;for(let Z=0;Z<W.length;Z++)Vt.setMatrixAt(Z,W[Z]),Vt.setColorAt(Z,tt[Z]);Vt.instanceMatrix.needsUpdate=!0,Vt.instanceColor&&(Vt.instanceColor.needsUpdate=!0),s.add(Vt);const ae=new Ke({uniforms:{uTime:o,uColor:{value:new Ft("#ffdf94")}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        // Smooth radial edge attenuation so god rays never show hard cylinder silhouettes
        float edge = pow(abs(dot(normalize(vNormalW), viewDir)), 2.5);
        // Smooth fade near canopy top & ground floor
        float vertFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.3, vUv.y);
        // Fade gently when the player walks right through a beam
        float camDist = length(cameraPosition - vWorldPos);
        float nearFade = smoothstep(2.4, 8.0, camDist);
        // Animated dappled foliage streaks shimmering lazily across the shaft
        float dapple = 0.68 + 0.32 * sin(vUv.x * 12.56 + uTime * 0.42 + vWorldPos.x * 0.16)
                            * cos(vUv.x * 6.28 - uTime * 0.28 + vWorldPos.z * 0.16);
        float alpha = edge * vertFade * nearFade * dapple * 0.085;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:qe,side:xe}),de=[[-2.4,3.8,1.7,4.6],[4.4,1.6,1.5,4.2],[-8.6,-5.8,1.4,3.9],[8.2,-9.8,1.2,3.2],[-1.1,-13.6,1.4,3.8],[-9.2,4.2,1.2,3.3],[1.6,-2.2,1.9,5.2]],ce=new P(0,1,0),De=new ti().setFromUnitVectors(ce,d);for(const[Z,zt,rt,w]of de){const O=new Ie(rt,w,26,18,1,!0),U=new N(O,ae),B=Ee(Z,zt);U.quaternion.copy(De),U.position.set(Z,B-.5,zt).addScaledVector(d,26*.48),U.renderOrder=3,s.add(U)}const Ve=280,ii=new Float32Array(Ve*3),Fn=new Float32Array(Ve*4);for(let Z=0;Z<Ve;Z++){const zt=n()*Math.PI*2,rt=Math.pow(n(),.65)*24,w=Math.cos(zt)*rt,I=Math.sin(zt)*rt,O=Ee(w,I)+.5+n()*6.5;ii[Z*3]=w,ii[Z*3+1]=O,ii[Z*3+2]=I,Fn[Z*4]=w,Fn[Z*4+1]=O,Fn[Z*4+2]=I,Fn[Z*4+3]=n()*Math.PI*2}const zn=new ve;zn.setAttribute("position",new Se(ii,3));const po=new Mi({color:"#fff2c2",map:e.softMoteMap,size:.14,transparent:!0,opacity:.64,depthWrite:!1,blending:qe}),or=new Hi(zn,po);s.add(or);const mo=[],Yn=new Bn;Yn.moveTo(0,0),Yn.bezierCurveTo(.05,.08,.11,.07,.09,.01),Yn.bezierCurveTo(.1,-.04,.05,-.07,0,-.02),Yn.closePath();const Ms=new Qo(Yn);Ms.rotateX(-Math.PI/2);const Zi=Ms.clone();Zi.scale(-1,1,1);const go=["#3ad0ff","#ffbe3d","#4ce3c4","#ff7b54","#58b4ff","#ffd966"];for(let Z=0;Z<6;Z++){const zt=new Bt({color:go[Z],emissive:go[Z],emissiveIntensity:.25,roughness:.3,side:xe}),rt=new ee,w=new N(Zi,zt),I=new N(Ms,zt);rt.add(w,I),s.add(rt);const O=(Z-2.5)*4.2,U=Math.sin(Z*1.9)*8.5;mo.push({group:rt,leftWing:w,rightWing:I,centerX:O,centerZ:U,baseY:Math.max(1.2,Ee(O,U)+1.35+Z%3*.4),radiusX:2.2+Z%3*1.2,radiusZ:1.8+(Z+1)%3*1.1,speed:.34+Z%3*.09,phase:Z*1.4,flapSpeed:12.5+Z%3*2.2})}const vo=[],bs=new _e(.95,.24);bs.rotateX(-Math.PI/2),bs.translate(.475,0,0);const rr=bs.clone();rr.scale(-1,1,1);const ar=new ke({color:"#1b2c2d",side:xe});for(let Z=0;Z<5;Z++){const zt=new ee,rt=new N(rr,ar),w=new N(bs,ar);zt.add(rt,w),s.add(zt),vo.push({group:zt,leftWing:rt,rightWing:w,centerX:-6+Z%2*16,centerZ:-38-Z%3*10,altitude:27+Z*3.2,radius:14+Z*3.5,speed:.14+Z*.025,phase:Z*1.35})}return{sunDirection:d,colliders:i,envRenderTarget:x,update(Z,zt){o.value=Z;const rt=zn.attributes.position;for(let w=0;w<Ve;w++){const I=Fn[w*4],O=Fn[w*4+1],U=Fn[w*4+2],B=Fn[w*4+3],st=I+Math.sin(Z*.32+B)*.85,lt=O+Math.sin(Z*.48+B*1.7)*.42,Pt=U+Math.cos(Z*.27+B*1.3)*.85;rt.setXYZ(w,st,lt,Pt)}rt.needsUpdate=!0;for(const w of mo){const I=Z*w.speed+w.phase,O=w.centerX+Math.sin(I)*w.radiusX,U=w.centerZ+Math.sin(I*2)*.5*w.radiusZ,B=w.baseY+Math.sin(I*3.4)*.36,st=Math.cos(I)*w.radiusX,lt=Math.cos(I*2)*w.radiusZ;w.group.position.set(O,B,U),w.group.rotation.y=Math.atan2(st,lt);const Pt=Math.sin(Z*w.flapSpeed+w.phase)*.95;w.leftWing.rotation.z=-Pt,w.rightWing.rotation.z=Pt}for(const w of vo){const I=Z*w.speed+w.phase,O=w.centerX+Math.cos(I)*w.radius,U=w.centerZ+Math.sin(I)*w.radius,B=w.altitude+Math.sin(I*2.1)*1.4;w.group.position.set(O,B,U),w.group.rotation.y=-I;const st=Math.sin(Z*2.8+w.phase*3)*.28+.12;w.leftWing.rotation.z=-st,w.rightWing.rotation.z=st}}}}function _a(s,t,e,n,i=6){const o=new _e(s,t,2,i);o.translate(0,t*.5,0);const r=o.attributes.position;for(let a=0;a<r.count;a++){const l=r.getX(a),c=r.getY(a),h=Math.max(0,Math.min(1,c/t)),u=Math.sin(Math.pow(h,.62)*Math.PI*.94)+.14*(1-h),d=l*u,f=Math.abs(l/(s*.5||1))*n*(1-h*.4),p=e*h*h+f,v=c*(1-.16*e*h*h);r.setXYZ(a,d,v,p)}return o.computeVertexNormals(),o}function M2(s){const t=new ee,e=[new ut(.001,0),new ut(.014,.04),new ut(.032,.13),new ut(.052,.24),new ut(.068,.34),new ut(.072,.4),new ut(.056,.43),new ut(.001,.44)],n=new xs(e,20),i=n.attributes.position;for(let d=0;d<i.count;d++){const f=i.getX(d),p=i.getY(d),v=i.getZ(d),g=p/.44,m=Math.sin(g*Math.PI)*.018,M=1+Math.sin(g*42)*.025;i.setXYZ(d,f*M+m,p,v*M)}n.computeVertexNormals();const o=new tr({map:s.carrotSkin,roughness:.36,metalness:0,clearcoat:.28,clearcoatRoughness:.32,emissive:new Ft("#ff8c2b"),emissiveIntensity:.05}),r=new N(n,o);r.castShadow=!0,r.receiveShadow=!0,t.add(r);const a=new N(n,o);a.scale.set(.76,.78,.76),a.position.set(.09,.02,.05),a.rotation.set(.18,.5,-.32),a.castShadow=!0,t.add(a);const l=new Bt({color:"#2f8a2c",roughness:.52,side:xe,emissive:new Ft("#47a832"),emissiveIntensity:.03}),c=_a(.085,.28,.14,.015),h=new ee;h.position.set(0,.425,0);for(let d=0;d<8;d++){const f=d/8*Math.PI*2+d%2*.22,p=new N(c,l);p.rotation.y=f,p.rotation.x=.28+d%3*.14,p.scale.setScalar(.82+d%2*.24),h.add(p)}t.add(h);const u=h.clone();return u.scale.setScalar(.66),u.position.set(.18,.33,.1),u.rotation.set(.18,.5,-.32),t.add(u),t.rotation.set(.55,.25,-.45),{group:t,emissiveTargets:[o]}}function b2(s){const t=new ee,e=new Me(.245,40,26),n=e.attributes.position;for(let p=0;p<n.count;p++){const v=n.getX(p),g=n.getY(p),m=n.getZ(p),M=Math.atan2(m,v),y=Math.hypot(v,m)/.245,_=1+.095*Math.cos(M*12)*Math.pow(y,.85);let T=g*.72;const E=Math.exp(-y*y*7.5)*.048;T>0?T-=E:T+=E*.7,n.setXYZ(p,v*_,T+.16,m*_)}e.computeVertexNormals();const i=new tr({map:s.pumpkinSkin,roughness:.34,metalness:0,clearcoat:.32,clearcoatRoughness:.36,emissive:new Ft("#f0951f"),emissiveIntensity:.06}),o=new N(e,i);o.castShadow=!0,o.receiveShadow=!0,t.add(o);const r=new bi([new P(0,.27,0),new P(.012,.34,.01),new P(.042,.39,.025),new P(.082,.41,.015)]),a=new Xi(r,12,.024,8,!1),l=a.attributes.position;for(let p=0;p<l.count;p++){const v=l.getY(p);if(v<.31){const g=1+(.31-v)*14;l.setX(p,l.getX(p)*g),l.setZ(p,l.getZ(p)*g)}}a.computeVertexNormals();const c=new Bt({color:"#4e542a",roughness:.88}),h=new N(a,c);h.castShadow=!0,t.add(h);const u=[];for(let p=0;p<=18;p++){const v=p/18,g=v*Math.PI*3.8,m=.02+v*.028;u.push(new P(-.02-v*.14+Math.cos(g)*m,.31+Math.sin(v*Math.PI)*.055,.02+Math.sin(g)*m))}const d=new Xi(new bi(u),18,.0045,5,!1),f=new Bt({color:"#458a2d",roughness:.55});return t.add(new N(d,f)),{group:t,emissiveTargets:[i]}}function w2(s){const t=new ee,e=[new ut(.001,-.14),new ut(.008,-.06),new ut(.024,0),new ut(.088,.045),new ut(.145,.115),new ut(.158,.185),new ut(.136,.25),new ut(.072,.288),new ut(.001,.296)],n=new xs(e,28),i=n.attributes.position;for(let c=0;c<i.count;c++){const h=i.getX(c),u=i.getY(c),d=i.getZ(c),f=Math.atan2(d,h),p=1+Math.sin(f*3+u*9)*.028,v=u<0?Math.pow(-u/.14,1.5)*.032:0;i.setXYZ(c,h*p+v,u+.04,d*p)}n.computeVertexNormals();const o=new tr({map:s.turnipSkin,roughness:.3,metalness:0,clearcoat:.35,clearcoatRoughness:.26,emissive:new Ft("#c868c0"),emissiveIntensity:.06}),r=new N(n,o);r.castShadow=!0,r.receiveShadow=!0,t.add(r);const a=new Bt({color:"#348a2c",roughness:.45,side:xe}),l=_a(.115,.27,.14,.02);for(let c=0;c<7;c++){const h=new N(l,a);h.position.set(0,.325,0),h.rotation.y=c/7*Math.PI*2+.18,h.rotation.x=.26+c%2*.18,h.scale.setScalar(.84+c%3*.12),h.castShadow=!0,t.add(h)}return t.rotation.set(.14,0,-.18),{group:t,emissiveTargets:[o]}}function pl(s,t,e){const n=new ee,i=new Me(s,28,20),o=i.attributes.position;for(let l=0;l<o.count;l++){const c=o.getX(l),h=o.getY(l),u=o.getZ(l),d=Math.atan2(u,c),f=Math.hypot(c,u)/s,p=1+.055*Math.cos(d*5)*f;let v=h*.84;v>0&&(v-=Math.exp(-f*f*9)*s*.2),o.setXYZ(l,c*p,v+s*.82,u*p)}i.computeVertexNormals();const r=new N(i,t);r.castShadow=!0,r.receiveShadow=!0,n.add(r);const a=_a(s*.24,s*.65,.04,.008,4);for(let l=0;l<6;l++){const c=new N(a,e);c.position.set(0,s*1.44,0),c.rotation.y=l/6*Math.PI*2,c.rotation.x=1.24+l%2*.1,n.add(c)}return n}function _2(s){const t=new ee,e=new tr({map:s.tomatoSkin,roughness:.18,metalness:0,clearcoat:.72,clearcoatRoughness:.12,emissive:new Ft("#e62e1e"),emissiveIntensity:.08}),n=new Bt({color:"#2c6b21",roughness:.56,side:xe}),i=pl(.145,e,n);i.position.set(-.04,0,.02),t.add(i);const o=pl(.105,e,n);o.position.set(.13,-.01,-.04),o.rotation.z=-.24,t.add(o);const r=pl(.082,e,n);r.position.set(.05,.01,.14),r.rotation.x=.22,t.add(r);const a=new bi([new P(-.04,.21,.02),new P(.02,.29,.04),new P(.11,.23,-.02),new P(.17,.16,-.04)]),l=new Xi(a,12,.011,6,!1);return t.add(new N(l,n)),{group:t,emissiveTargets:[e]}}function S2(s){const t=new ee,e=[new ut(.001,0),new ut(.046,.02),new ut(.058,.06),new ut(.049,.14),new ut(.046,.28),new ut(.052,.39),new ut(.036,.41)],n=new xs(e,20),i=new tr({map:s.leekSkin,roughness:.32,metalness:0,clearcoat:.3,clearcoatRoughness:.3,emissive:new Ft("#d8f2c2"),emissiveIntensity:.07}),o=l=>{const c=new ee,h=new N(n,i);h.castShadow=!0,h.receiveShadow=!0,c.add(h);const u=new Bt({color:"#e5dec4",roughness:.85}),d=new Ie(.003,.001,.055,4);for(let g=0;g<10;g++){const m=g/10*Math.PI*2,M=.012+g%3*.01,x=new N(d,u);x.position.set(Math.cos(m)*M,-.022,Math.sin(m)*M),x.rotation.z=Math.cos(m)*.35,x.rotation.x=Math.sin(m)*.35,c.add(x)}const f=new Bt({color:"#2c7834",roughness:.42,side:xe}),p=new Bt({color:"#57a84b",roughness:.42,side:xe}),v=_a(.088,.34,.15,.026);for(let g=0;g<6;g++){const m=g%2===0?1:-1,M=Math.floor(g/2),x=new N(v,M===2?p:f);x.position.set(0,.34+M*.025,0),x.rotation.y=m*(Math.PI*.5)+(M-1)*.24,x.rotation.x=.22+(2-M)*.16,x.scale.set(1-M*.1,1.05-M*.1,1),x.castShadow=!0,c.add(x)}return c.scale.setScalar(l),c},r=o(1);r.rotation.set(.28,.2,.44),r.position.set(.06,-.04,.02),t.add(r);const a=o(.84);return a.rotation.set(.18,-.35,.62),a.position.set(-.02,-.02,-.04),t.add(a),{group:t,emissiveTargets:[i]}}function T2(s){const t=[],e=new Me(.64,12,10),n=new ke({visible:!1});for(const i of Zn){const o=Ee(i.x,i.z),r=new ee,a=new P(i.x,o+i.heightOffset,i.z);r.position.copy(a);let l;switch(i.id){case"carrot":l=M2(s);break;case"pumpkin":l=b2(s);break;case"turnip":l=w2(s);break;case"tomato":l=_2(s);break;case"leek":l=S2(s);break}const c=new ee;c.rotation.y=i.openAngle,c.add(l.group),r.add(c);const h=new N(e,n);h.position.set(0,.16,0),h.userData.vegetableId=i.id,r.add(h);const u=new Js("#ffe8b3",.55,2.8,1.9);u.position.set(Math.sin(i.openAngle)*.45,.42,Math.cos(i.openAngle)*.45),r.add(u);const d=5,f=new Float32Array(d*3),p=new Float32Array(d*3);for(let M=0;M<d;M++)p[M*3]=M/d*Math.PI*2,p[M*3+1]=.22+M%3*.11,p[M*3+2]=.55+M%4*.22;const v=new ve;v.setAttribute("position",new Se(f,3));const g=new Mi({color:"#fff0b8",map:s.softMoteMap,size:.16,transparent:!0,opacity:0,depthWrite:!1,blending:qe}),m=new Hi(v,g);r.add(m),t.push({id:i.id,landmark:i,root:r,visualGroup:c,hitMesh:h,shimmerPoints:m,shimmerMat:g,shimmerSeeds:p,warmLight:u,emissiveTargets:l.emissiveTargets,basePos:a,baseRot:c.rotation.clone(),collected:!1,collectProgress:0,hoverWeight:0})}return t}const Xr=1.66,E2=1.06,A2=.42,ml=4.6,C2=7.4,P2=2.6,R2=5.4,Bu=58;class L2{day=7;title="Fiji Jungle";scene;camera;sound;callbacks;landscape;vegetables;hitTargets;raycaster=new xa;centerNdc=new ut(0,0);pointerNdc=new ut(0,0);forwardVec=new P;rightVec=new P;moveWish=new P;euler=new bn(0,0,0,"YXZ");playerPos=new P;playerVel=new P;yaw=-.2;pitch=.085;currentEyeHeight=Xr;verticalVel=0;grounded=!0;bobPhase=0;lastStepSign=1;keysHeld=new Set;interactive=!1;pointerLocked=!1;dragLooking=!1;dragMovedDist=0;lastPointerX=0;lastPointerY=0;hasMovedOnce=!1;targetedVeg=null;lastReportedTargetId=null;completed=!1;celebrationBurstTimer=0;hintCurveStart=new P;hintCurveCtrl=new P;hintCurveEnd=new P;hintPoints;hintMat;hintCount=46;hintTimeLeft=0;hintDuration=5.6;particles=[];petalGeo=new _e(.11,.16);sparkleGeo=new Me(.032,6,6);constructor(t,e,n,i){this.sound=n,this.callbacks=i,this.scene=new $i,this.scene.background=new Ft("#9ed4dc"),this.camera=new Je(Bu,t,.08,480);const o=f2();this.landscape=x2(this.scene,e,o),this.vegetables=T2(o),this.hitTargets=[];for(const l of this.vegetables)this.scene.add(l.root),this.hitTargets.push(l.hitMesh);const r=new Float32Array(this.hintCount*3),a=new ve;a.setAttribute("position",new Se(r,3)),this.hintMat=new Mi({color:"#ffea99",map:o.softMoteMap,size:.28,transparent:!0,opacity:0,depthWrite:!1,blending:qe}),this.hintPoints=new Hi(a,this.hintMat),this.hintPoints.visible=!1,this.scene.add(this.hintPoints),this.resetPlayerToSpawn(),this.emitStatus()}getDefaultFov(){return Bu}getToneMappingExposure(){return .72}getPortalAnchorPose(){const t=Ee(mi,gi)+Xr,e=new P(mi,t,gi),n=new P(mi-Math.sin(-.2)*14,t+Math.sin(.085)*14,gi-Math.cos(-.2)*14);return{position:e,target:n}}getProgress(){let t=0;for(const e of this.vegetables)e.collected&&t++;return{found:t,total:this.vegetables.length}}getVegetableStatuses(){return this.vegetables.map(t=>({id:t.id,name:t.landmark.name,accentColor:t.landmark.accentColor,spotLabel:t.landmark.spotLabel,found:t.collected}))}resetPlayerToSpawn(){const t=Ee(mi,gi);this.playerPos.set(mi,t,gi),this.playerVel.set(0,0,0),this.verticalVel=0,this.grounded=!0,this.yaw=-.2,this.pitch=.085,this.currentEyeHeight=Xr,this.syncCameraTransform(0)}resetGame(){this.completed=!1,this.celebrationBurstTimer=0,this.hintTimeLeft=0,this.hintPoints.visible=!1,this.targetedVeg=null,this.reportTarget(null);for(const t of this.vegetables){t.collected=!1,t.collectProgress=0,t.hoverWeight=0,t.root.visible=!0,t.root.position.copy(t.basePos),t.visualGroup.position.set(0,0,0),t.visualGroup.rotation.copy(t.baseRot),t.visualGroup.scale.setScalar(1),t.warmLight.intensity=.55,t.hitMesh.visible=!0;for(const e of t.emissiveTargets)e.emissiveIntensity=.06}for(const t of this.particles)this.scene.remove(t.mesh),t.mesh.material.dispose();this.particles.length=0,this.resetPlayerToSpawn(),this.emitStatus(),this.callbacks.onToast?.("All 5 vegetables re-hidden across the Fiji jungle!")}onEnterWorld(){this.sound.unlock(),this.sound.startJungleAmbience(),this.emitStatus()}onExitWorld(){if(this.keysHeld.clear(),this.dragLooking=!1,this.reportTarget(null),this.sound.stopJungleAmbience(),document.pointerLockElement)try{document.exitPointerLock()}catch{}}setInteractive(t){this.interactive=t,t||(this.keysHeld.clear(),this.dragLooking=!1,this.reportTarget(null))}onPointerLockChange(t){this.pointerLocked=t,this.dragLooking=!1,t&&this.callbacks.onCursorChange("default"),this.callbacks.onPointerLockStateChange?.(t)}onWindowBlur(){this.keysHeld.clear(),this.dragLooking=!1}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}triggerHint(){const t=this.vegetables.filter(i=>!i.collected);if(t.length===0){this.callbacks.onToast?.("You've found all 5 vegetables — time for vegetal potage!");return}let e=t[0],n=this.playerPos.distanceTo(e.basePos);for(let i=1;i<t.length;i++){const o=this.playerPos.distanceTo(t[i].basePos);o<n&&(n=o,e=t[i])}this.camera.getWorldDirection(this.forwardVec),this.hintCurveStart.copy(this.camera.position).addScaledVector(this.forwardVec,1.8),this.hintCurveStart.y-=.25,this.hintCurveEnd.copy(e.basePos),this.hintCurveEnd.y+=.35,this.hintCurveCtrl.copy(this.hintCurveStart).lerp(this.hintCurveEnd,.5),this.hintCurveCtrl.y=Math.max(this.hintCurveStart.y,this.hintCurveEnd.y)+Math.min(3.8,n*.22),this.hintTimeLeft=this.hintDuration,this.hintPoints.visible=!0,this.sound.unlock(),this.sound.playBreezeHint(),this.callbacks.onToast?.(e.landmark.clue)}onPointerMove(t,e){if(!this.interactive)return;if(this.pointerLocked){const r=Math.max(-120,Math.min(120,t.movementX)),a=Math.max(-120,Math.min(120,t.movementY));this.yaw-=r*.0021,this.pitch=Math.max(-1.28,Math.min(1.25,this.pitch-a*.0021)),this.markFirstInteraction();return}const n=e.getBoundingClientRect();if(this.pointerNdc.x=(t.clientX-n.left)/Math.max(1,n.width)*2-1,this.pointerNdc.y=-((t.clientY-n.top)/Math.max(1,n.height))*2+1,this.dragLooking){const o=t.clientX-this.lastPointerX,r=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.dragMovedDist+=Math.hypot(o,r);const a=.0042;this.yaw-=o*a,this.pitch=Math.max(-1.28,Math.min(1.25,this.pitch-r*a)),this.markFirstInteraction();return}const i=this.pickVegetableAtNdc(this.pointerNdc);this.callbacks.onCursorChange(i?"pointer":"grab")}onPointerDown(t,e){if(!this.interactive||t.button!==0)return;if(this.sound.unlock(),this.pointerLocked){if(this.targetedVeg)this.collectVegetable(this.targetedVeg);else{const i=this.findGenerousFrontVegetable(3.4);i&&this.collectVegetable(i)}return}const n=e.getBoundingClientRect();this.pointerNdc.x=(t.clientX-n.left)/Math.max(1,n.width)*2-1,this.pointerNdc.y=-((t.clientY-n.top)/Math.max(1,n.height))*2+1,this.dragLooking=!0,this.dragMovedDist=0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.callbacks.onCursorChange("grabbing")}onPointerUp(t,e){if(!this.interactive||this.pointerLocked)return;const n=this.dragLooking&&this.dragMovedDist<7;if(this.dragLooking=!1,this.callbacks.onCursorChange("grab"),n&&t.button===0){const i=this.pickVegetableAtNdc(this.pointerNdc);if(i){this.collectVegetable(i);return}if(!this.completed&&typeof e.requestPointerLock=="function")try{const o=e.requestPointerLock();o&&typeof o.catch=="function"&&o.catch(()=>{})}catch{}}}onWheel(t){}onKeyDown(t){if(!this.interactive)return;const e=t.code;if((e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space")&&t.preventDefault(),this.keysHeld.add(e),this.sound.unlock(),(e==="KeyW"||e==="KeyA"||e==="KeyS"||e==="KeyD"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&this.markFirstInteraction(),e==="Space"&&this.grounded)this.verticalVel=5.4,this.grounded=!1;else if(e==="KeyE"||e==="KeyF"){const n=this.targetedVeg??this.findGenerousFrontVegetable(3.4);n&&this.collectVegetable(n)}else e==="KeyH"?this.triggerHint():e==="KeyR"&&(this.resetPlayerToSpawn(),this.callbacks.onToast?.("Returned to the sunlit glade"))}onKeyUp(t){this.keysHeld.delete(t.code)}markFirstInteraction(){this.hasMovedOnce||(this.hasMovedOnce=!0,this.callbacks.onFirstInteraction?.())}pickVegetableAtNdc(t){const e=[];for(let o=0;o<this.vegetables.length;o++)this.vegetables[o].collected||e.push(this.hitTargets[o]);if(e.length===0)return null;this.raycaster.setFromCamera(t,this.camera),this.raycaster.far=R2;const n=this.raycaster.intersectObjects(e,!1);if(n.length===0)return null;const i=n[0].object.userData.vegetableId;return i?this.vegetables.find(o=>o.id===i&&!o.collected)??null:null}findGenerousFrontVegetable(t){this.camera.getWorldDirection(this.forwardVec);let e=null,n=.62;const i=new P;for(const o of this.vegetables){if(o.collected)continue;i.copy(o.basePos).sub(this.camera.position);const r=i.length();if(r>t||r<.01)continue;i.divideScalar(r);const a=i.dot(this.forwardVec);a>n&&(n=a,e=o)}return e}collectVegetable(t){if(t.collected)return;t.collected=!0,t.collectProgress=.001,this.hintTimeLeft=0,this.hintPoints.visible=!1;const{found:e,total:n}=this.getProgress();if(this.sound.playVegetableFound(e),this.spawnHarvestBurst(t.basePos,t.landmark.accentColor),this.emitStatus(),this.reportTarget(null),e<n){const i=n-e;this.callbacks.onToast?.(`Found ${t.landmark.name}! (${e}/${n} · ${i} more hidden)`)}else if(!this.completed){if(this.completed=!0,this.celebrationBurstTimer=.05,this.sound.playJungleComplete(),this.spawnCelebrationShower(46),document.pointerLockElement)try{document.exitPointerLock()}catch{}this.callbacks.onCompleted?.()}}spawnHarvestBurst(t,e){const n=["#ffe794",e,"#72cf5b","#fff8de"];for(let i=0;i<22&&!(this.particles.length>160);i++){const o=i%2===0,r=new ke({color:n[i%n.length],transparent:!0,opacity:.96,side:xe,depthWrite:!o,blending:o?qe:ds}),a=new N(o?this.sparkleGeo:this.petalGeo,r);a.position.copy(t),a.position.y+=.2;const l=i/22*Math.PI*2+Math.random()*.4,c=.7+Math.random()*1.9;a.scale.setScalar(o?.9+Math.random()*1.1:.65+Math.random()*.55),this.scene.add(a),this.particles.push({mesh:a,vel:new P(Math.cos(l)*c,1.5+Math.random()*2.3,Math.sin(l)*c),rotVel:new P((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),life:0,maxLife:.85+Math.random()*.65,isConfetti:!1})}}spawnCelebrationShower(t){const e=["#ffe169","#ff7b54","#7bd389","#ff9ebb","#fff5cc","#62d9ce"];for(let n=0;n<t&&!(this.particles.length>190);n++){const i=new ke({color:e[n%e.length],transparent:!0,opacity:.95,side:xe}),o=new N(this.petalGeo,i),r=Math.random()*Math.PI*2,a=1.4+Math.random()*8.5;o.position.set(this.playerPos.x+Math.cos(r)*a,this.camera.position.y+2.8+Math.random()*5.2,this.playerPos.z+Math.sin(r)*a),o.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),o.scale.setScalar(.8+Math.random()*.9),this.scene.add(o),this.particles.push({mesh:o,vel:new P((Math.random()-.5)*.8,-(.55+Math.random()*.75),(Math.random()-.5)*.8),rotVel:new P((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*4),life:0,maxLife:3.6+Math.random()*2.4,isConfetti:!0})}}emitStatus(){const{found:t,total:e}=this.getProgress();this.callbacks.onProgressChange?.(t,e),this.callbacks.onVegetablesChange?.(this.getVegetableStatuses())}reportTarget(t){this.targetedVeg=t;const e=t?t.id:null;e!==this.lastReportedTargetId&&(this.lastReportedTargetId=e,this.callbacks.onTargetChange?.(t?{name:t.landmark.name,spotLabel:t.landmark.spotLabel}:null))}syncCameraTransform(t){const e=Math.sin(this.bobPhase)*.052*t,n=Math.cos(this.bobPhase*.5)*.028*t,i=Math.cos(this.yaw),o=-Math.sin(this.yaw);this.camera.position.set(this.playerPos.x+i*n,this.playerPos.y+this.currentEyeHeight+e,this.playerPos.z+o*n),this.euler.set(this.pitch,this.yaw,0,"YXZ"),this.camera.quaternion.setFromEuler(this.euler)}stepMovement(t){this.forwardVec.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.rightVec.set(Math.cos(this.yaw),0,-Math.sin(this.yaw));let e=0,n=0;(this.keysHeld.has("KeyW")||this.keysHeld.has("ArrowUp"))&&(e+=1),(this.keysHeld.has("KeyS")||this.keysHeld.has("ArrowDown"))&&(e-=1),(this.keysHeld.has("KeyD")||this.keysHeld.has("ArrowRight"))&&(n+=1),(this.keysHeld.has("KeyA")||this.keysHeld.has("ArrowLeft"))&&(n-=1),this.moveWish.set(0,0,0),(e!==0||n!==0)&&this.moveWish.addScaledVector(this.forwardVec,e).addScaledVector(this.rightVec,n).normalize();const i=this.keysHeld.has("KeyC")||this.keysHeld.has("ControlLeft"),o=(this.keysHeld.has("ShiftLeft")||this.keysHeld.has("ShiftRight"))&&!i,r=i?P2:o?C2:ml,a=this.moveWish.x*r,l=this.moveWish.z*r,h=Math.min(1,t*(e!==0||n!==0?11:12.5));this.playerVel.x=bt.lerp(this.playerVel.x,a,h),this.playerVel.z=bt.lerp(this.playerVel.z,l,h),this.playerPos.x+=this.playerVel.x*t,this.playerPos.z+=this.playerVel.z*t;for(const m of this.landscape.colliders){const M=this.playerPos.x-m.x,x=this.playerPos.z-m.z,y=m.radius+A2,_=M*M+x*x;if(_<y*y&&_>1e-5){const T=Math.sqrt(_),E=(y-T)/T;this.playerPos.x+=M*E,this.playerPos.z+=x*E}}const u=Math.hypot(this.playerPos.x,this.playerPos.z);if(u>Au){const m=Au/u;this.playerPos.x*=m,this.playerPos.z*=m}const d=Ee(this.playerPos.x,this.playerPos.z),f=Math.max(Bi-.14,d);this.grounded?this.playerPos.y=bt.lerp(this.playerPos.y,f,Math.min(1,t*16)):(this.verticalVel-=16*t,this.playerPos.y+=this.verticalVel*t,this.playerPos.y<=f&&(this.playerPos.y=f,this.verticalVel=0,this.grounded=!0));const p=i?E2:Xr;this.currentEyeHeight=bt.lerp(this.currentEyeHeight,p,Math.min(1,t*10));const v=Math.hypot(this.playerVel.x,this.playerVel.z),g=this.grounded?Math.min(1,v/ml):0;if(g>.14){const m=o?12.2:i?6.8:9.4;this.bobPhase+=t*m*Math.min(1.35,v/ml+.2);const M=Math.sin(this.bobPhase);if(this.lastStepSign>=0&&M<0){const x=d<Bi+.04&&ir(this.playerPos.x,this.playerPos.z)>.35,y=$s(this.playerPos.x,this.playerPos.z)>.45;this.sound.playJungleFootstep(x?"water":y?"path":"grass")}this.lastStepSign=M}else this.bobPhase=bt.lerp(this.bobPhase,Math.round(this.bobPhase/Math.PI)*Math.PI,Math.min(1,t*8));this.syncCameraTransform(g)}update(t,e){if(this.landscape.update(e,this.camera.position),this.interactive){this.stepMovement(t);const n=this.pointerLocked?this.pickVegetableAtNdc(this.centerNdc)??this.findGenerousFrontVegetable(2.75):this.pickVegetableAtNdc(this.pointerNdc)??this.findGenerousFrontVegetable(2.5);this.reportTarget(n)}for(const n of this.vegetables){if(n.collected){if(n.collectProgress<1){n.collectProgress=Math.min(1,n.collectProgress+t*1.9);const l=n.collectProgress,c=1-Math.pow(1-l,3);n.visualGroup.position.y=c*.95,n.visualGroup.rotation.y=n.baseRot.y+c*Math.PI*2.5;const h=Math.max(.001,1-l*l);n.visualGroup.scale.setScalar(h),n.warmLight.intensity=1.6*(1-l),n.shimmerMat.opacity=0,l>=1&&(n.root.visible=!1)}continue}const i=this.camera.position.distanceTo(n.basePos),o=this.targetedVeg===n;n.hoverWeight+=((o?1:0)-n.hoverWeight)*Math.min(1,t*9);const r=.5+.5*Math.sin(e*3.8+n.basePos.x);n.warmLight.intensity=.52+n.hoverWeight*.95+(i<6?r*.18:0),n.visualGroup.scale.setScalar(1+n.hoverWeight*.08);for(const l of n.emissiveTargets)l.emissiveIntensity=.055+n.hoverWeight*.24+(i<5?r*.04:0);const a=Math.max(0,Math.min(1,(9.8-i)/5.5));if(n.shimmerMat.opacity=a*(.48+.25*r),a>.02){const l=n.shimmerPoints.geometry.attributes.position;for(let c=0;c<l.count;c++){const h=n.shimmerSeeds[c*3]+e*.9,u=n.shimmerSeeds[c*3+1],d=n.shimmerSeeds[c*3+2],f=(e*d*.55+c*.21)%1;l.setXYZ(c,Math.cos(h)*u,.12+f*.72,Math.sin(h)*u)}l.needsUpdate=!0}}if(this.hintTimeLeft>0){this.hintTimeLeft=Math.max(0,this.hintTimeLeft-t);const n=this.hintTimeLeft/this.hintDuration,i=Math.min(1,(this.hintDuration-this.hintTimeLeft)/.45),o=Math.min(1,n/.25);this.hintMat.opacity=i*o*.92;const r=this.hintPoints.geometry.attributes.position,a=e*.52;for(let l=0;l<this.hintCount;l++){const c=(l/this.hintCount+a)%1,h=1-c,u=h*h*this.hintCurveStart.x+2*h*c*this.hintCurveCtrl.x+c*c*this.hintCurveEnd.x,d=h*h*this.hintCurveStart.y+2*h*c*this.hintCurveCtrl.y+c*c*this.hintCurveEnd.y,f=h*h*this.hintCurveStart.z+2*h*c*this.hintCurveCtrl.z+c*c*this.hintCurveEnd.z,p=Math.sin(c*Math.PI)*.34,v=c*14+e*4.5+l;r.setXYZ(l,u+Math.cos(v)*p,d+Math.sin(v*.8)*p*.65,f+Math.sin(v)*p)}r.needsUpdate=!0,this.hintTimeLeft<=0&&(this.hintPoints.visible=!1)}this.completed&&this.interactive&&(this.celebrationBurstTimer-=t,this.celebrationBurstTimer<=0&&(this.celebrationBurstTimer=1.65,this.spawnCelebrationShower(14)));for(let n=this.particles.length-1;n>=0;n--){const i=this.particles[n];if(i.life+=t,i.life>=i.maxLife){this.scene.remove(i.mesh),i.mesh.material.dispose(),this.particles.splice(n,1);continue}const o=i.life/i.maxLife;i.isConfetti?(i.mesh.position.x+=(i.vel.x+Math.sin(e*2.2+n)*.55)*t,i.mesh.position.y+=i.vel.y*t,i.mesh.position.z+=(i.vel.z+Math.cos(e*1.9+n*.7)*.55)*t,i.mesh.rotation.x+=i.rotVel.x*t,i.mesh.rotation.y+=i.rotVel.y*t,i.mesh.rotation.z+=i.rotVel.z*t,i.mesh.material.opacity=Math.min(1,o*5)*(1-Math.max(0,(o-.72)/.28))):(i.vel.multiplyScalar(Math.pow(.28,t)),i.vel.y-=2.6*t,i.mesh.position.addScaledVector(i.vel,t),i.mesh.rotation.x+=i.rotVel.x*t,i.mesh.rotation.y+=i.rotVel.y*t,i.mesh.material.opacity=1-o*o)}}}function Jd(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ge(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function oe(s){return s<0?0:s>255?255:Math.round(s)}function Do(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function D2(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,o=t-n,r=i*i*(3-2*i),a=o*o*(3-2*o),l=Do(e,n),c=Do(e+1,n),h=Do(e,n+1),u=Do(e+1,n+1);return l+(c-l)*r+(h-l)*a+(l-c-h+u)*r*a}function hn(s,t,e=4){let n=0,i=.5,o=1,r=0;for(let a=0;a<e;a++)n+=D2(s*o,t*o)*i,r+=i,i*=.5,o*=2.03;return n/r}function We(s,t,e=1,n=1){const i=new me(s);return i.wrapS=Re,i.wrapT=Re,i.repeat.set(e,n),i.anisotropy=8,t&&(i.colorSpace=ue),i.needsUpdate=!0,i}function I2(){const[e,n]=Ge(512,512),[i,o]=Ge(512,512),[r,a]=Ge(512,512),l=n.createImageData(512,512),c=o.createImageData(512,512),h=a.createImageData(512,512);for(let d=0;d<512;d++)for(let f=0;f<512;f++){const p=f/512,v=d/512,g=hn(p*4.5,v*16,3)*.25,m=Math.sin((p*38+g*14)*Math.PI)*.5+.5,M=hn(p*48,v*7,3),x=hn(p*6+3.1,v*6-1.7,3);let y=132+m*34+(M-.5)*30-x*18,_=92+m*26+(M-.5)*24-x*12,T=56+m*16+(M-.5)*16-x*6;const E=Math.max(0,x-.62)*1.4;y=y*(1-E*.35)+178*E*.35,_=_*(1-E*.35)+162*E*.35,T=T*(1-E*.35)+136*E*.35;const A=112+m*55+(M-.5)*70,b=186+(1-m)*32+x*26,S=(d*512+f)*4;l.data[S]=oe(y),l.data[S+1]=oe(_),l.data[S+2]=oe(T),l.data[S+3]=255;const D=oe(A);c.data[S]=D,c.data[S+1]=D,c.data[S+2]=D,c.data[S+3]=255;const F=oe(b);h.data[S]=F,h.data[S+1]=F,h.data[S+2]=F,h.data[S+3]=255}n.putImageData(l,0,0),o.putImageData(c,0,0),a.putImageData(h,0,0);const u=Jd(50511);for(let d=0;d<5;d++){const f=u()*512,p=u()*512,v=8+u()*14,g=n.createRadialGradient(f,p,1,f,p,v);g.addColorStop(0,"rgba(42, 24, 12, 0.72)"),g.addColorStop(.55,"rgba(72, 46, 26, 0.35)"),g.addColorStop(1,"rgba(72, 46, 26, 0)"),n.fillStyle=g,n.beginPath(),n.ellipse(f,p,v*.7,v*1.4,(u()-.5)*.3,0,Math.PI*2),n.fill()}return{albedo:We(e,!0,1,1),bump:We(i,!1,1,1),roughness:We(r,!1,1,1)}}function k2(){const[e,n]=Ge(1024,256),[i,o]=Ge(1024,256),r=n.createImageData(1024,256),a=o.createImageData(1024,256);for(let l=0;l<256;l++)for(let c=0;c<1024;c++){const h=c/1024,u=l/256,d=Math.sin((u*26+hn(h*10,u*5,3)*4.5)*Math.PI)*.5+.5,f=hn(h*24,u*54,3);let p=136+d*30+(f-.5)*26,v=88+d*20+(f-.5)*20,g=48+d*12+(f-.5)*14,m=122+d*42+(f-.5)*52;const M=Math.abs(h-.5);if(M<.012?(p=p*.25+236*.75,v=v*.25+194*.75,g=g*.25+104*.75,m-=14):M>.078&&M<.088&&(p=p*.4+216*.6,v=v*.4+178*.6,g=g*.4+102*.6),h<.14){const T=Math.sin((h*54+Math.abs(u-.5)*10)*Math.PI)>.15?1:.42,E=.72+f*.24,A=(h<.045?.78:.52*T)*E;p=p*(1-A)+214*A,v=v*(1-A)+74*A,g=g*(1-A)+46*A}if(h>.86){const T=Math.sin(((1-h)*54+Math.abs(u-.5)*10)*Math.PI)>.15?1:.42,E=.72+f*.24,A=(h>.955?.78:.52*T)*E;p=p*(1-A)+34*A,v=v*(1-A)+158*A,g=g*(1-A)+154*A}const x=Math.exp(-Math.pow((u-.5)/.22,2));p*=1-x*.12,v*=1-x*.12,g*=1-x*.1;const y=(l*1024+c)*4;r.data[y]=oe(p),r.data[y+1]=oe(v),r.data[y+2]=oe(g),r.data[y+3]=255;const _=oe(m);a.data[y]=_,a.data[y+1]=_,a.data[y+2]=_,a.data[y+3]=255}return n.putImageData(r,0,0),o.putImageData(a,0,0),{albedo:We(e,!0,1,1),bump:We(i,!1,1,1)}}function B2(){const[t,e]=Ge(512,512),[n,i]=Ge(512,512),[o,r]=Ge(512,512),a=e.createImageData(512,512),l=i.createImageData(512,512),c=r.createImageData(512,512);for(let h=0;h<512;h++)for(let u=0;u<512;u++){const d=u/512,f=h/512,p=hn(d*5,f*5,3),v=Math.sin((d*14+f*28+p*2.8)*Math.PI)*.5+.5,g=Do(u,h),m=218+(p-.5)*26+(v-.5)*10+(g-.5)*18,M=194+(p-.5)*24+(v-.5)*9+(g-.5)*16,x=152+(p-.5)*20+(v-.5)*8+(g-.5)*14,y=110+v*54+(g-.5)*58,_=g>.96?92:216+(g-.5)*24,T=(h*512+u)*4;a.data[T]=oe(m),a.data[T+1]=oe(M),a.data[T+2]=oe(x),a.data[T+3]=255;const E=oe(y);l.data[T]=E,l.data[T+1]=E,l.data[T+2]=E,l.data[T+3]=255;const A=oe(_);c.data[T]=A,c.data[T+1]=A,c.data[T+2]=A,c.data[T+3]=255}return e.putImageData(a,0,0),i.putImageData(l,0,0),r.putImageData(c,0,0),{albedo:We(t,!0,12,12),bump:We(n,!1,12,12),roughness:We(o,!1,12,12)}}function F2(){const[t,e]=Ge(256,256),[n,i]=Ge(256,256),o=e.createImageData(256,256),r=i.createImageData(256,256);for(let a=0;a<256;a++)for(let l=0;l<256;l++){const c=l/256,h=a/256,u=Math.sin((c*16+h*12)*Math.PI*2)*.5+.5,d=hn(c*40,h*40,2),f=166+u*38+(d-.5)*28,p=138+u*34+(d-.5)*24,v=94+u*26+(d-.5)*18,g=72+u*140+(d-.5)*40,m=(a*256+l)*4;o.data[m]=oe(f),o.data[m+1]=oe(p),o.data[m+2]=oe(v),o.data[m+3]=255;const M=oe(g);r.data[m]=M,r.data[m+1]=M,r.data[m+2]=M,r.data[m+3]=255}return e.putImageData(o,0,0),i.putImageData(r,0,0),{albedo:We(t,!0,3,2),bump:We(n,!1,3,2)}}function z2(){const[e,n]=Ge(1024,512),[i,o]=Ge(1024,512),[r,a]=Ge(1024,512),l=n.createImageData(1024,512),c=o.createImageData(1024,512),h=a.createImageData(1024,512);for(let u=0;u<512;u++)for(let d=0;d<1024;d++){const f=d/1024,p=u/512,v=hn(f*42,p*21,3),g=hn(f*12,p*12,3),M=Math.floor(f*6)%2===0;let x=M?196+(g-.5)*28:138+(g-.5)*24,y=M?116+(g-.5)*22:56+(g-.5)*18,_=M?44+(g-.5)*16:30+(g-.5)*12,T=128+(v-.5)*44,E=108+(v-.5)*34;const A=f*6%1,b=Math.min(A,1-A);b<.022?(x*=.42,y*=.4,_*=.38,T=52,E=205):b<.044&&Math.sin(p*58*Math.PI)>.35&&(x=232,y=212,_=172,T=192,E=195);const S=Math.abs(p-.5);if(S<.048)if(S>.036)x=46,y=28,_=16,T=70,E=180;else{const Y=Math.sin((f*24+Math.abs(p-.5)*14)*Math.PI)>0?1:0;x=Y?236:194,y=Y?196:148,_=Y?104:66,T=Y?168:118,E=84}(p<.12||p>.88)&&(x=72+(v-.5)*16,y=42+(v-.5)*12,_=26+(v-.5)*10,E=128);const D=(u*1024+d)*4;l.data[D]=oe(x),l.data[D+1]=oe(y),l.data[D+2]=oe(_),l.data[D+3]=255;const F=oe(T);c.data[D]=F,c.data[D+1]=F,c.data[D+2]=F,c.data[D+3]=255;const k=oe(E);h.data[D]=k,h.data[D+1]=k,h.data[D+2]=k,h.data[D+3]=255}return n.putImageData(l,0,0),o.putImageData(c,0,0),a.putImageData(h,0,0),{albedo:We(e,!0,1,1),bump:We(i,!1,1,1),roughness:We(r,!1,1,1)}}function U2(){const[e,n]=Ge(256,512),[i,o]=Ge(256,512),r=n.createImageData(256,512),a=o.createImageData(256,512);for(let l=0;l<512;l++)for(let c=0;c<256;c++){const h=c/256,u=l/512,d=hn(h*10,u*26,3),f=Math.pow(Math.sin((u*24+d*.65)*Math.PI)*.5+.5,2.2),p=116+f*28+(d-.5)*26,v=98+f*24+(d-.5)*22,g=78+f*20+(d-.5)*18,m=78+f*124+(d-.5)*34,M=(l*256+c)*4;r.data[M]=oe(p),r.data[M+1]=oe(v),r.data[M+2]=oe(g),r.data[M+3]=255;const x=oe(m);a.data[M]=x,a.data[M+1]=x,a.data[M+2]=x,a.data[M+3]=255}return n.putImageData(r,0,0),o.putImageData(a,0,0),{albedo:We(e,!0,1,4),bump:We(i,!1,1,4)}}function N2(){const[e,n]=Ge(512,512);n.clearRect(0,0,512,512);const i=n.createLinearGradient(512*.5,512,512*.5,0);i.addColorStop(0,"#7a9442"),i.addColorStop(.6,"#588232"),i.addColorStop(1,"#3e6e24"),n.strokeStyle=i,n.lineWidth=10,n.lineCap="round",n.beginPath(),n.moveTo(512*.5,512),n.lineTo(512*.5,10),n.stroke();const o=Jd(5521),r=30;for(let l=0;l<r;l++){const c=l/(r-1),h=512*(.94-c*.89),u=Math.sin(Math.pow(c,.72)*Math.PI*.94),d=(55+u*185)*(.92+o()*.16),f=6+u*7;for(const p of[-1,1]){const v=256+p*d,g=h-16-(1-c)*18+(o()-.5)*10,m=512*.5+p*d*.56,M=h-14-u*14,x=n.createLinearGradient(512*.5,h,v,g),y=.86+o()*.24;x.addColorStop(0,`rgb(${oe(56*y)}, ${oe(108*y)}, ${oe(34*y)})`),x.addColorStop(.55,`rgb(${oe(72*y)}, ${oe(126*y)}, ${oe(38*y)})`),x.addColorStop(1,`rgb(${oe(96*y)}, ${oe(138*y)}, ${oe(42*y)})`),n.fillStyle=x,n.beginPath(),n.moveTo(512*.5,h+f*.35),n.quadraticCurveTo(m,M-f*.6,v,g),n.quadraticCurveTo(m,M+f*.5,512*.5,h-f*.35),n.closePath(),n.fill()}}const a=new me(e);return a.colorSpace=ue,a.anisotropy=8,a.needsUpdate=!0,a}function O2(){const[t,e]=Ge(256,256),[n,i]=Ge(256,256),o=e.createImageData(256,256),r=i.createImageData(256,256);for(let a=0;a<256;a++)for(let l=0;l<256;l++){const c=l/256,h=a/256,u=hn(c*7,h*7,4),d=hn(c*24+4.2,h*24-1.9,3),f=74+u*48+(d-.5)*28,p=70+u*44+(d-.5)*24,v=64+u*38+(d-.5)*20,g=64+u*116+(d-.5)*70,m=(a*256+l)*4;o.data[m]=oe(f),o.data[m+1]=oe(p),o.data[m+2]=oe(v),o.data[m+3]=255;const M=oe(g);r.data[m]=M,r.data[m+1]=M,r.data[m+2]=M,r.data[m+3]=255}return e.putImageData(o,0,0),i.putImageData(r,0,0),{albedo:We(t,!0,2,2),bump:We(n,!1,2,2)}}function Fu(s,t){const[n,i]=Ge(256,256),o=i.createImageData(256,256);for(let r=0;r<256;r++)for(let a=0;a<256;a++){const l=a/256,c=r/256,h=hn(l*6+t,c*6-t,3),u=hn(l*26+t,c*26,2),d=s[0]+(h-.5)*18+(u-.5)*9,f=s[1]+(h-.5)*14+(u-.5)*8,p=s[2]+(h-.5)*12+(u-.5)*6,v=(r*256+a)*4;o.data[v]=oe(d),o.data[v+1]=oe(f),o.data[v+2]=oe(p),o.data[v+3]=255}return i.putImageData(o,0,0),We(n,!0,2,2)}function G2(){const[t,e]=Ge(256,256),n=e.createImageData(256,256);for(let i=0;i<256;i++)for(let o=0;o<256;o++){const r=hn(o/256*44,i/256*44,2),a=oe(116+r*28),l=(i*256+o)*4;n.data[l]=a,n.data[l+1]=a,n.data[l+2]=a,n.data[l+3]=255}return e.putImageData(n,0,0),We(t,!1,3,3)}function gl(s,t){const[n,i]=Ge(256,256),o=i.createImageData(256,256);for(let r=0;r<256;r++)for(let a=0;a<256;a++){const l=a/256,c=r/256,h=Math.sin(a*1.45)*Math.sin(r*1.45)*.5+.5,u=hn(l*8,c*8,3);let d=s[0]+(h-.5)*14+(u-.5)*18,f=s[1]+(h-.5)*14+(u-.5)*16,p=s[2]+(h-.5)*12+(u-.5)*14;t&&Math.abs(c-.5)<.08&&(d=d*.3+t[0]*.7,f=f*.3+t[1]*.7,p=p*.3+t[2]*.7);const v=(r*256+a)*4;o.data[v]=oe(d),o.data[v+1]=oe(f),o.data[v+2]=oe(p),o.data[v+3]=255}return i.putImageData(o,0,0),We(n,!0,2,2)}function V2(){const[t,e]=Ge(128,128),n=e.createImageData(128,128);for(let i=0;i<128;i++)for(let o=0;o<128;o++){const r=Math.sin(o*1.55)*.5+Math.sin(i*1.55)*.5,a=oe(128+r*38),l=(i*128+o)*4;n.data[l]=a,n.data[l+1]=a,n.data[l+2]=a,n.data[l+3]=255}return e.putImageData(n,0,0),We(t,!1,6,6)}function H2(){const[t,e]=Ge(64,64),n=e.createRadialGradient(64/2,64/2,1,64/2,64/2,64/2);n.addColorStop(0,"rgba(255, 252, 236, 1)"),n.addColorStop(.35,"rgba(255, 232, 178, 0.65)"),n.addColorStop(1,"rgba(255, 210, 130, 0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new me(t);return i.colorSpace=ue,i.needsUpdate=!0,i}function W2(){const s=I2(),t=k2(),e=B2(),n=F2(),i=z2(),o=U2(),r=O2();return{timberAlbedo:s.albedo,timberBump:s.bump,timberRoughness:s.roughness,railAlbedo:t.albedo,railBump:t.bump,sandAlbedo:e.albedo,sandBump:e.bump,sandRoughness:e.roughness,ropeAlbedo:n.albedo,ropeBump:n.bump,ballAlbedo:i.albedo,ballBump:i.bump,ballRoughness:i.roughness,palmBarkAlbedo:o.albedo,palmBarkBump:o.bump,palmFrondAlbedo:N2(),rockAlbedo:r.albedo,rockBump:r.bump,skinP1Albedo:Fu([218,162,126],1.4),skinP2Albedo:Fu([188,134,98],7.3),skinBump:G2(),fabricP1Albedo:gl([198,68,46],[244,198,114]),fabricP2Albedo:gl([26,138,136],[240,214,140]),fabricShortsAlbedo:gl([64,58,52]),fabricBump:V2(),softMoteMap:H2()}}const No=.52,pa=1.44,Di=.86,Qs=1.12,X2=1.94,di=.9,Oo=.036,qn=.115;function Y2(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Io(s,t){const e=s/7.8,n=(t-.65)/5.4,i=Math.hypot(e,n);if(i<=.62)return Math.sin(s*1.4+t*.9)*.008*Math.max(0,(i-.35)/.27);const o=Math.min(1,(i-.62)/.85),r=o*o*(3-2*o),a=Math.sin(s*.42+.7)*Math.cos(t*.38-.5)*.08*(1-r*.7),l=t>1.8?Math.min(.42,(t-1.8)*.065)*Math.max(0,1-Math.abs(s)/14):0;return-r*1.12+a+l}function q2(s,t,e){const n=[];for(let g=0;g<=7;g++){const m=g/7,M=Math.sin(m*Math.PI*.65);n.push(new P(t*m*m+t*.15*M,m*s,e*m*m))}const i=new bi(n),o=18,r=10,a=i.computeFrenetFrames(o,!1),l=new Float32Array((o+1)*(r+1)*3),c=new Float32Array((o+1)*(r+1)*2),h=[],u=new P;let d=0,f=0;for(let g=0;g<=o;g++){const m=g/o;i.getPointAt(m,u);const M=bt.lerp(.24,.105,Math.pow(m,.7))+.09*Math.pow(1-m,4),x=a.normals[g],y=a.binormals[g];for(let _=0;_<=r;_++){const T=_/r,E=T*Math.PI*2,A=Math.cos(E),b=Math.sin(E);l[d++]=u.x+M*(A*x.x+b*y.x),l[d++]=u.y+M*(A*x.y+b*y.y),l[d++]=u.z+M*(A*x.z+b*y.z),c[f++]=T,c[f++]=m*4.2}}const p=r+1;for(let g=0;g<o;g++)for(let m=0;m<r;m++){const M=g*p+m,x=(g+1)*p+m,y=(g+1)*p+(m+1),_=g*p+(m+1);h.push(M,x,_,x,y,_)}const v=new ve;return v.setAttribute("position",new Se(l,3)),v.setAttribute("uv",new Se(c,2)),v.setIndex(h),v.computeVertexNormals(),v}function zu(s,t,e){const n=new _e(t,s,4,10);n.translate(0,s*.5,0);const i=n.attributes.position;for(let o=0;o<i.count;o++){const r=i.getX(o),l=i.getY(o)/s,c=Math.abs(r)/(t*.5||1),h=s*(l*.92-.08*l*l),u=Math.sin(l*Math.PI*.72)*(s*.24)-e*l*l*s*.44,d=-c*t*.16*(.35+.65*Math.sin(l*Math.PI));i.setXYZ(o,r,u+d,h)}return n.computeVertexNormals(),n}function $2(s){const n=Oo,i=.048,o=new Bn;o.moveTo(-.076,0),o.lineTo(.076,0),o.lineTo(.076,.058),o.lineTo(i,.058),o.quadraticCurveTo(0,n-.008,-i,.058),o.lineTo(-.076,.058),o.closePath();const r=new wi(o,{depth:s,bevelEnabled:!0,bevelThickness:.012,bevelSize:.006,bevelSegments:2,curveSegments:10});r.rotateY(Math.PI*.5),r.translate(-s*.5,0,0);const a=r.attributes.position,l=r.attributes.uv;for(let c=0;c<a.count;c++){const h=a.getX(c),u=a.getZ(c),d=bt.clamp((h+s*.5)/s,0,1),f=bt.clamp((u+.076)/(.076*2),0,1);l.setXY(c,d,f)}return l.needsUpdate=!0,r.computeVertexNormals(),r}function vl(s,t,e){const n=new ee;for(let i=0;i<t;i++){const o=new N(new $o(s,.013,8,20),e);o.rotation.x=Math.PI*.5+(i%2===0?.12:-.12),o.position.y=(i-(t-1)*.5)*.022,o.castShadow=!0,n.add(o)}return n}function Z2(s,t,e){const n=Y2(5052026),i={value:0},o={value:0},r=new ms;r.scale.setScalar(450),s.add(r);const a=r.material.uniforms;a.turbidity.value=4.2,a.rayleigh.value=2.65,a.mieCoefficient.value=.0052,a.mieDirectionalG.value=.88;const l=11.5,c=166,h=bt.degToRad(90-l),u=bt.degToRad(c),d=new P().setFromSphericalCoords(1,h,u).normalize();a.sunPosition.value.copy(d),s.fog=new ys("#e4c8a8",.0052);const f=new Zo(t);f.compileEquirectangularShader();const p=new $i,v=new ms;v.scale.setScalar(100),v.material.uniforms.turbidity.value=4.2,v.material.uniforms.rayleigh.value=2.65,v.material.uniforms.mieCoefficient.value=.0052,v.material.uniforms.mieDirectionalG.value=.88,v.material.uniforms.sunPosition.value.copy(d),p.add(v);const g=new Me(50,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),m=new ke({color:"#5c4b36",side:$e});p.add(new N(g,m));const M=f.fromScene(p,.03);s.environment=M.texture,s.environmentIntensity=.65,g.dispose(),m.dispose(),v.geometry.dispose(),v.material.dispose(),f.dispose();const x=new Ke({uniforms:{uTime:i,uSunDir:{value:d.clone()}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }
      float fbm(vec2 p) {
        float v = 0.0; float a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.04 + vec2(11.3, 27.9); a *= 0.5; }
        return v;
      }
      void main() {
        vec3 d = normalize(vDir);
        if (d.y < 0.025) discard;
        vec2 uv = d.xz / (d.y + 0.19) * 1.35 + vec2(uTime * 0.007, uTime * 0.0025);
        float c1 = fbm(uv);
        float c2 = fbm(uv * 2.15 - vec2(uTime * 0.003, 0.0));
        float density = smoothstep(0.47, 0.79, c1 * 0.76 + c2 * 0.28);
        float horizonFade = smoothstep(0.025, 0.22, d.y);
        float alpha = density * horizonFade * 0.76;
        if (alpha < 0.01) discard;
        float sunDot = max(0.0, dot(d, normalize(uSunDir)));
        vec3 shadowCol = vec3(0.56, 0.52, 0.62);
        vec3 litCol = vec3(1.45, 1.18, 0.88);
        float selfLit = smoothstep(0.3, 0.75, c2) * 0.62 + 0.38;
        vec3 col = mix(shadowCol, litCol, selfLit);
        col += vec3(1.65, 1.05, 0.52) * pow(sunDot, 5.0) * (1.0 - density * 0.45) * 0.95;
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!1,side:$e,fog:!1,toneMapped:!0});s.add(new N(new Me(290,32,18),x));const y=new nr("#ffdcb8","#68533b",.82);s.add(y);const _=new wn("#ffcf96",2.85);_.position.copy(d).multiplyScalar(28),_.castShadow=!0,_.shadow.mapSize.set(2048,2048),_.shadow.camera.near=6,_.shadow.camera.far=56,_.shadow.camera.left=-7.5,_.shadow.camera.right=7.5,_.shadow.camera.top=6.5,_.shadow.camera.bottom=-4.5,_.shadow.bias=-45e-5,_.shadow.normalBias=.022,s.add(_);const T=new wn("#b9d9f0",.92);T.position.set(-4.5,4.8,9.5),s.add(T);const E=new wn("#f2c88d",.42);E.position.set(1.5,-2.5,4),s.add(E);const A=new _e(34,28,96,80);A.rotateX(-Math.PI*.5);const b=A.attributes.position,S=new Float32Array(b.count*3),D=new Ft("#e8d4b0"),F=new Ft("#a88c66"),k=new Ft("#4d8d88"),G=new Ft;for(let wt=0;wt<b.count;wt++){const kt=b.getX(wt),qt=b.getZ(wt),z=Io(kt,qt);b.setY(wt,z);const gt=-.34,W=bt.smoothstep(z,gt+.24,gt-.04),tt=bt.smoothstep(z,gt-.02,gt-.45);G.copy(D).lerp(F,W).lerp(k,tt*.72),S[wt*3]=G.r,S[wt*3+1]=G.g,S[wt*3+2]=G.b}A.setAttribute("color",new Se(S,3)),A.computeVertexNormals();const Y=new Bt({map:e.sandAlbedo,bumpMap:e.sandBump,bumpScale:.025,roughnessMap:e.sandRoughness,roughness:.9,metalness:0,vertexColors:!0}),j=new N(A,Y);j.receiveShadow=!0,s.add(j);const ot=new Ke({uniforms:{uTime:i,uSunDir:{value:d.clone()},uCamPos:{value:new P(0,1.8,5.2)}},vertexShader:`
      uniform float uTime;
      varying vec3 vWorldPos;
      void main() {
        vec3 p = position;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        float w1 = sin(wp.x * 0.45 + wp.z * 0.35 + uTime * 1.15) * 0.032;
        float w2 = cos(wp.x * 0.28 - wp.z * 0.58 + uTime * 0.88) * 0.024;
        wp.y += w1 + w2;
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uCamPos;
      varying vec3 vWorldPos;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;

        // Multi-directional ocean swell + fine capillary ripples
        float n1 = noise(p * 0.42 + vec2(t * 0.28, t * 0.16));
        float n2 = noise(p * 1.15 - vec2(t * 0.38, -t * 0.24));
        float n3 = noise(p * 2.8 + vec2(t * 0.52, -t * 0.41));

        float dx = (noise((p + vec2(0.18, 0.0)) * 0.85 + t * 0.32) - n2) * 0.52
                 + (noise((p + vec2(0.08, 0.0)) * 2.4 - t * 0.45) - n3) * 0.24;
        float dz = (noise((p + vec2(0.0, 0.18)) * 0.85 + t * 0.32) - n2) * 0.52
                 + (noise((p + vec2(0.0, 0.08)) * 2.4 - t * 0.45) - n3) * 0.24;
        vec3 N = normalize(vec3(-dx * 0.65, 1.0, -dz * 0.65));

        vec3 V = normalize(uCamPos - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(V + L);

        float fresnel = pow(1.0 - max(0.0, dot(N, V)), 4.0);
        fresnel = clamp(0.04 + 0.96 * fresnel, 0.0, 1.0);

        // Distance from sandy arena center for turquoise coral shallows vs deep Pacific blue
        float arenaDist = length(vec2(p.x / 8.5, (p.y - 0.65) / 6.0));
        float shallow = 1.0 - smoothstep(0.85, 2.3, arenaDist);

        vec3 shallowCol = vec3(0.11, 0.52, 0.54);
        vec3 deepCol = vec3(0.04, 0.16, 0.28);
        vec3 waterBody = mix(deepCol, shallowCol, shallow);

        // Sky reflection tint warmed by golden sunset horizon
        vec3 skyRefl = mix(vec3(0.32, 0.54, 0.72), vec3(1.18, 0.78, 0.44), pow(max(0.0, dot(reflect(-V, N), L)), 2.2));
        vec3 col = mix(waterBody, skyRefl, fresnel * 0.78 + 0.14);

        // Sparkling golden sun glitter ribbon across wave facets
        float specTight = pow(max(0.0, dot(N, H)), 180.0) * 3.8;
        float specBroad = pow(max(0.0, dot(N, H)), 24.0) * 0.55;
        col += vec3(1.0, 0.84, 0.56) * (specTight + specBroad);

        // Rhythmic lapping white shoreline foam hugging the sandy spit
        float foamZone = 1.0 - smoothstep(0.82, 1.24, arenaDist);
        float waveLap = sin(arenaDist * 18.0 - t * 2.3 + n1 * 3.2) * 0.5 + 0.5;
        float foam = smoothstep(0.58, 0.86, waveLap * foamZone + foamZone * 0.42 * n2);
        col = mix(col, vec3(0.95, 0.93, 0.88), foam * 0.72);

        // Distance atmospheric horizon blend
        float dist = length(vWorldPos.xz - uCamPos.xz);
        float fogAmt = 1.0 - exp(-pow(dist * 0.0058, 2.0));
        vec3 fogCol = vec3(0.91, 0.78, 0.64);
        col = mix(col, fogCol, clamp(fogAmt, 0.0, 0.92));

        float alpha = clamp(0.76 + (1.0 - shallow) * 0.22 + foam * 0.2, 0.0, 0.98);
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,transparent:!0,depthWrite:!0}),Q=new _e(360,360,120,120);Q.rotateX(-Math.PI*.5);const yt=new N(Q,ot);yt.position.y=-.34,s.add(yt);const _t=new Bt({color:"#4c5f63",roughness:.96,metalness:0}),Mt=[[-46,-92,26,13.5,14],[16,-118,34,16,18],[68,-86,22,10.5,13],[-82,-62,18,8.2,11]];for(const[wt,kt,qt,z,gt]of Mt){const W=new Ui(1,1,18,4),tt=W.attributes.position;for(let Et=0;Et<tt.count;Et++){const Vt=tt.getX(Et),ae=tt.getY(Et),de=tt.getZ(Et),ce=1+.22*Math.sin(Vt*5.2+wt)*Math.cos(de*4.4-kt);tt.setXYZ(Et,Vt*qt*ce,(ae+.5)*z,de*gt*ce)}W.computeVertexNormals();const Tt=new N(W,_t);Tt.position.set(wt,-.7,kt),s.add(Tt)}const Rt=new Bt({map:e.timberAlbedo,bumpMap:e.timberBump,bumpScale:.022,roughnessMap:e.timberRoughness,roughness:.86,metalness:.02}),Wt=new Bt({map:e.ropeAlbedo,bumpMap:e.ropeBump,bumpScale:.024,roughness:.94,metalness:0}),K=new Bt({map:e.rockAlbedo,bumpMap:e.rockBump,bumpScale:.032,roughness:.88,metalness:.02}),dt=(wt,kt)=>{const qt=new ee;qt.position.set(wt,0,0);const z=.13,gt=new be(.19,z,1.12),W=new N(gt,Rt);W.position.set(0,No-z*.5,0),W.castShadow=!0,W.receiveShadow=!0,qt.add(W);const tt=new Bt({color:kt,roughness:.78,metalness:.02}),Tt=new N(new be(.198,.028,.86),tt);Tt.position.set(0,No-.055,0),qt.add(Tt);for(const Vt of[-.36,.36]){const ae=new N(new Ie(.072,.088,.62,12),Rt);ae.position.set(0,.16,Vt),ae.rotation.z=(n()-.5)*.04,ae.castShadow=!0,ae.receiveShadow=!0,qt.add(ae);const de=vl(.086,4,Wt);de.position.set(0,No-z-.015,Vt),qt.add(de)}const Et=new N(new Ie(.036,.04,.72,10),Rt);Et.position.set(0,.22,0),Et.rotation.x=1.05,Et.castShadow=!0,qt.add(Et),s.add(qt)};dt(-pa,"#d84f34"),dt(pa,"#1c9693");for(const wt of[-1,1]){const kt=wt*(Di+.12),qt=-.44,z=new N(new Ie(.034,.042,1.56,10),Rt);z.position.set(kt,.72,qt),z.castShadow=!0,z.receiveShadow=!0,s.add(z);const gt=new Bt({color:"#ecc36e",roughness:.65,metalness:.1}),W=new N(new Ie(.038,.038,.042,12),gt);W.position.set(kt,Qs,qt),s.add(W);const tt=vl(.044,3,Wt);tt.position.set(kt,1.38,qt),s.add(tt)}const V=[],J=-2.35,at=3.25,xt=3.55;for(const wt of[-1,1]){const kt=new N(new Ie(.075,.105,xt+.5,12),Rt);kt.position.set(wt*at,xt*.5-.15,J),kt.rotation.z=-wt*.045,kt.castShadow=!0,kt.receiveShadow=!0,s.add(kt);const qt=vl(.1,4,Wt);qt.position.set(wt*at*.96,xt-.32,J),s.add(qt);const z=new _e(.58,1.42,6,14);z.translate(0,-.71,0);const gt=z.attributes.position;for(let Tt=0;Tt<gt.count;Tt++){const Et=gt.getX(Tt),Vt=gt.getY(Tt),ae=Math.abs(Vt)/1.42;gt.setX(Tt,Et*(1-ae*.42))}z.computeVertexNormals();const W=new Bt({color:wt===-1?"#cc4930":"#1b8a87",bumpMap:e.fabricBump,bumpScale:.008,roughness:.85,side:xe}),tt=new N(z,W);tt.position.set(wt*(at-.48),xt-.36,J+.04),tt.castShadow=!0,s.add(tt),V.push({mesh:tt,basePositions:new Float32Array(gt.array),phase:wt===-1?.3:2.1})}const Ct=new N(new Ie(.068,.072,at*2+.9,12),Rt);Ct.rotation.z=Math.PI*.5,Ct.position.set(0,xt-.32,J),Ct.castShadow=!0,s.add(Ct);const Lt=[],it=new Ui(.085,.34,10,6,!0);it.translate(0,.17,0);const q=[[-2.85,0,-1.15],[2.85,0,-1.15],[-3.55,0,1.25],[3.55,0,1.25]];for(let wt=0;wt<q.length;wt++){const[kt,,qt]=q[wt],z=Io(kt,qt),gt=2.05,W=new N(new Ie(.036,.048,gt,10),Rt);W.position.set(kt,z+gt*.5-.1,qt),W.castShadow=!0,s.add(W);const tt=new N(new Ie(.085,.042,.24,10),Wt);tt.position.set(kt,z+gt-.04,qt),tt.castShadow=!0,s.add(tt);const Tt=wt*1.7+.4,Et=new Ke({uniforms:{uTime:i,uPhase:{value:Tt},uGust:o},vertexShader:`
        uniform float uTime;
        uniform float uPhase;
        uniform float uGust;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          float h = clamp(p.y / 0.34, 0.0, 1.0);
          float flick = sin(uTime * 11.5 + uPhase + h * 5.0) * 0.035 * h;
          float flickZ = cos(uTime * 9.2 + uPhase * 1.4 + h * 4.0) * 0.028 * h;
          p.x += flick + uGust * 0.09 * h * h;
          p.z += flickZ;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        void main() {
          float h = vUv.y;
          vec3 core = vec3(1.5, 1.32, 0.65);
          vec3 mid = vec3(1.35, 0.56, 0.12);
          vec3 tip = vec3(0.85, 0.18, 0.04);
          vec3 col = mix(core, mid, smoothstep(0.05, 0.55, h));
          col = mix(col, tip, smoothstep(0.52, 0.96, h));
          float alpha = (1.0 - smoothstep(0.72, 1.0, h)) * 0.92;
          gl_FragColor = vec4(col, alpha);
        }
      `,transparent:!0,depthWrite:!1,blending:qe,side:xe}),Vt=new N(it,Et);Vt.position.set(kt,z+gt+.04,qt),s.add(Vt);const ae=wt<2?2.4:1.5,de=new Js("#ff9238",ae,6.8,1.7);de.position.set(kt,z+gt+.28,qt),s.add(de),Lt.push({flameMesh:Vt,light:de,baseIntensity:ae,phase:Tt})}const R=new Bt({map:e.palmBarkAlbedo,bumpMap:e.palmBarkBump,bumpScale:.03,roughness:.92}),ct=new Bt({map:e.palmFrondAlbedo,alphaTest:.32,roughness:.58,metalness:0,side:xe});ct.customProgramCacheKey=()=>"balance_palm_wind_v1",ct.onBeforeCompile=wt=>{wt.uniforms.uWindTime=i,wt.uniforms.uGust=o,wt.vertexShader=wt.vertexShader.replace("#include <common>",`#include <common>
      uniform float uWindTime;
      uniform float uGust;`),wt.vertexShader=wt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float w = clamp(uv.y, 0.0, 1.0);
      w = w * w;
      vec3 wpAnchor = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      float ph = uWindTime * 1.65 + wpAnchor.x * 0.35 + wpAnchor.z * 0.27;
      float sway = (sin(ph) * 0.14 + sin(ph * 2.1) * 0.05 + uGust * 0.28) * w;
      transformed.x += sway;
      transformed.y -= abs(sway) * 0.25;`)};const $=[[-5.6,-2.4,6.4,1.3,.5],[-6.9,.6,5.5,1.1,-.7],[5.8,-2.2,6.8,-1.45,.45],[7.2,.8,5.4,-1.1,-.6],[-4.2,-5,5.9,.95,1],[4.6,-4.8,6.2,-1.1,.9]],nt=zu(2.85,.98,.58),pt=zu(2.55,.9,.82);for(const[wt,kt,qt,z,gt]of $){const W=Io(wt,kt)-.12,tt=new ee;tt.position.set(wt,W,kt);const Tt=new N(q2(qt,z,gt),R);Tt.castShadow=!0,Tt.receiveShadow=!0,tt.add(Tt);const Et=new ee;Et.position.set(z,qt,gt),tt.add(Et);const Vt=11;for(let de=0;de<Vt;de++){const ce=de/Vt*Math.PI*2+(n()-.5)*.24,De=de%2===0,Ve=new N(De?nt:pt,ct);Ve.rotation.y=ce,Ve.rotation.x=De?-.18+(n()-.5)*.12:.14+(n()-.5)*.12,Ve.castShadow=!0,Et.add(Ve)}const ae=new Bt({color:"#6b532e",roughness:.78});for(let de=0;de<3;de++){const ce=de/3*Math.PI*2+.5,De=new N(new Me(.11,10,8),ae);De.scale.set(.88,1.12,.88),De.position.set(Math.cos(ce)*.16,-.14,Math.sin(ce)*.16),Et.add(De)}s.add(tt)}const Dt=[[-4.8,-1.6,.62],[-5.3,-1.2,.36],[4.9,-1.9,.72],[5.6,-1.3,.42],[-3.9,-3.5,.54],[3.8,-3.7,.58]];for(const[wt,kt,qt]of Dt){const z=new ya(qt,2),gt=z.attributes.position;for(let tt=0;tt<gt.count;tt++){const Tt=gt.getX(tt),Et=gt.getY(tt),Vt=gt.getZ(tt),ae=.86+.2*Math.sin(Tt*4.1+wt)*Math.cos(Vt*3.8+kt);gt.setXYZ(tt,Tt*ae*1.18,Et*ae*.66,Vt*ae)}z.computeVertexNormals();const W=new N(z,K);W.position.set(wt,Io(wt,kt)+qt*.24,kt),W.rotation.y=n()*Math.PI*2,W.castShadow=!0,W.receiveShadow=!0,s.add(W)}const mt=new ee;mt.position.set(0,Qs,0),s.add(mt);const L=new Bt({map:e.railAlbedo,bumpMap:e.railBump,bumpScale:.016,roughness:.58,metalness:.04}),C=$2(X2),H=new N(C,L);H.castShadow=!0,H.receiveShadow=!0,mt.add(H);const et=new Bt({map:e.ropeAlbedo,bumpMap:e.ropeBump,bumpScale:.015,color:"#b89468",roughness:.85});for(const wt of[-1,1]){const kt=new N(new be(.18,.016,.135),et);kt.position.set(wt*Di,-.008,0),kt.castShadow=!0,mt.add(kt)}const ft=new Bt({color:"#d94d32",emissive:"#ff4824",emissiveIntensity:0,roughness:.45}),ht=new Bt({color:"#1b9996",emissive:"#ff5228",emissiveIntensity:0,roughness:.45}),Zt=new N(new be(.24,.01,.158),ft);Zt.position.set(-di+.12,.022,0),mt.add(Zt);const It=new N(new be(.24,.01,.158),ht);It.position.set(di-.12,.022,0),mt.add(It);const Yt=new Bt({map:e.ballAlbedo,bumpMap:e.ballBump,bumpScale:.012,roughnessMap:e.ballRoughness,roughness:.48,metalness:.08}),Xt=new N(new Me(qn,36,28),Yt);Xt.castShadow=!0,Xt.receiveShadow=!0,Xt.position.set(0,Qs+Oo+qn,0),s.add(Xt);const St=65,Ut=new Float32Array(St*3),Kt=new Float32Array(St*3);for(let wt=0;wt<St;wt++){const kt=(n()-.5)*11,qt=.4+n()*3.8,z=(n()-.5)*7-.5;Ut[wt*3]=kt,Ut[wt*3+1]=qt,Ut[wt*3+2]=z,Kt[wt*3]=kt,Kt[wt*3+1]=qt,Kt[wt*3+2]=z}const ne=new ve;ne.setAttribute("position",new Se(Ut,3));const Ot=new Mi({color:"#ffe0a8",map:e.softMoteMap,size:.09,transparent:!0,opacity:.48,depthWrite:!1,blending:qe});return s.add(new Hi(ne,Ot)),{railGroup:mt,ballMesh:Xt,railLeftWarningMat:ft,railRightWarningMat:ht,envRenderTarget:M,update(wt,kt,qt,z){i.value=wt,o.value=qt,ot.uniforms.uCamPos.value.copy(z);for(const W of Lt){const tt=.86+.16*Math.sin(wt*10.5+W.phase)+.09*Math.sin(wt*23.2+W.phase*1.7);W.light.intensity=W.baseIntensity*tt,W.flameMesh.scale.y=.92+.18*Math.sin(wt*13+W.phase)}for(const W of V){const tt=W.mesh.geometry.attributes.position,Tt=W.basePositions,Et=.09+Math.abs(qt)*.22;for(let Vt=0;Vt<tt.count;Vt++){const ae=Tt[Vt*3],de=Tt[Vt*3+1],ce=Tt[Vt*3+2],De=Math.abs(de)/1.42,Ve=Math.sin(wt*4.8+W.phase-De*5.2)*Et*De*De,ii=qt*.26*De*De;tt.setXYZ(Vt,ae+ii+Ve*.35,de,ce+Ve)}tt.needsUpdate=!0,W.mesh.geometry.computeVertexNormals()}const gt=ne.attributes.position;for(let W=0;W<St;W++){const tt=Kt[W*3],Tt=Kt[W*3+1],Et=Kt[W*3+2];gt.setXYZ(W,tt+Math.sin(wt*.45+W*1.3)*.45+qt*.4,Tt+(wt*.14+W*.19)%1.4-.5,Et+Math.cos(wt*.38+W*.9)*.35)}gt.needsUpdate=!0}}}const Yr=.45,qr=.44,j2=.072;function Vn(s,t=20){const e=s.map(([i,o])=>new ut(Math.max(5e-4,i),o)),n=new xs(e,t);return n.computeVertexNormals(),n}function J2(s,t){const e=new ee,n=new Wi(.036,.115,8,14);n.rotateZ(Math.PI*.5),n.scale(1,.72,1.08);const i=new N(n,s);i.position.set(.045*t,-.028,0),i.castShadow=!0,i.receiveShadow=!0,e.add(i);const o=new Me(.038,14,12);o.scale(1.05,.85,.94);const r=new N(o,s);r.position.set(-.028*t,-.025,0),r.castShadow=!0,e.add(r);const a=new Me(.04,14,12);a.scale(1.15,.62,1.16);const l=new N(a,s);l.position.set(.108*t,-.032,0),l.castShadow=!0,e.add(l);const c=new Me(.036,12,10);c.scale(.92,1.08,.96);const h=new N(c,s);h.position.set(-.008*t,.004,0),e.add(h);const u=[[.146,-.028,.0135],[.152,-.011,.0108],[.148,.004,.0098],[.141,.018,.009],[.132,.03,.008]];for(const[d,f,p]of u){const v=new Wi(p,p*1.15,6,10);v.rotateZ(Math.PI*.5);const g=new N(v,s);g.position.set(d*t,-.036,f*t),g.castShadow=!0,e.add(g)}return e}function K2(s){const t=new ee,e=new Me(.042,12,10);e.scale(.92,1.12,.45);const n=new N(e,s);n.position.set(0,-.042,0),n.castShadow=!0,t.add(n);const i=new Wi(.009,.032,5,8),o=new N(i,s);o.position.set(.034,-.04,.012),o.rotation.z=.62,o.rotation.x=.25,t.add(o);const r=[-.025,-.009,.008,.024],a=[.048,.056,.052,.041];for(let l=0;l<4;l++){const c=new Wi(.0072,a[l],5,8),h=new N(c,s);h.position.set(r[l],-.088-a[l]*.22,.004),h.rotation.z=r[l]*2.4,h.rotation.x=.14,t.add(h)}return t}function Uu(s,t,e,n,i){const o=s*s+t*t,r=(e+n)*.985,a=Math.abs(e-n)+.08,l=bt.clamp(Math.sqrt(o),a,r),c=bt.clamp((e*e+l*l-n*n)/(2*e*l),-1,1),h=Math.acos(c),u=bt.clamp((e*e+n*n-l*l)/(2*e*n),-1,1),d=Math.PI-Math.acos(u),p=Math.atan2(s,-t)+i*h,v=-i*d;return{hipAngleZ:p,kneeAngleZ:v}}function Nu(s,t){const e=-s.side,n=new ee;n.position.set(s.standX,s.beamTopY,0);const i=new Bt({map:s.skinMap,bumpMap:t.skinBump,bumpScale:.0025,roughness:.56,metalness:0}),o=new Bt({map:s.shirtMap,bumpMap:t.fabricBump,bumpScale:.004,roughness:.84,metalness:0}),r=new Bt({map:t.fabricShortsAlbedo,bumpMap:t.fabricBump,bumpScale:.005,roughness:.88,metalness:0}),a=new Bt({color:s.accentHex,bumpMap:t.fabricBump,bumpScale:.005,roughness:.78,metalness:.02}),l=new Bt({color:s.hairHex,roughness:.62,metalness:.06}),c=new Bt({color:"#f2ece2",roughness:.16,metalness:0}),h=new Bt({color:s.side===-1?"#3b5848":"#3a2b20",roughness:.12,metalness:.05}),u=new Bt({color:s.side===-1?"#b76c5c":"#9c5a4c",roughness:.44,metalness:0}),d=.905,f=new ee;f.position.set(0,d,0),n.add(f);const p=Vn([[.01,-.11],[.145,-.09],[.158,-.02],[.148,.07],[.132,.12],[.01,.125]]);p.scale(.84,1,1.12);const v=new N(p,r);v.castShadow=!0,v.receiveShadow=!0,f.add(v);const g=new $o(.142,.014,10,24);g.rotateX(Math.PI*.5),g.scale(.84,1,1.12);const m=new N(g,a);m.position.y=.095,f.add(m);const M=new ee;M.position.set(0,.1,0),f.add(M);const x=Vn([[.126,0],[.132,.08],[.148,.2],[.172,.34],[.162,.42],[.118,.46],[.056,.48]]);x.scale(.76,1,1.18);const y=new N(x,o);y.castShadow=!0,y.receiveShadow=!0,M.add(y);const _=Vn([[.082,.42],[.088,.455],[.056,.485]]);_.scale(.85,1,1.15);const T=new N(_,i);M.add(T);const E=new ee;E.position.set(.01*e,.475,0),M.add(E);const A=Vn([[.054,0],[.049,.05],[.052,.095]]),b=new N(A,i);b.castShadow=!0,E.add(b);const S=new ee;S.position.set(.012*e,.165,0),E.add(S);const D=Vn([[.005,-.098],[.048,-.084],[.072,-.045],[.088,.01],[.092,.06],[.076,.105],[.042,.128],[.004,.134]],24);D.scale(1.06,1,.92);const F=new N(D,i);F.castShadow=!0,F.receiveShadow=!0,S.add(F);const k=new Ui(.015,.042,10);k.rotateZ(-e*Math.PI*.44);const G=new N(k,i);G.position.set(.094*e,-.004,0),S.add(G);for(const Lt of[-1,1]){const it=new Me(.02,10,8);it.scale(.55,1.15,.45);const q=new N(it,i);q.position.set(-.006*e,-.002,Lt*.084),S.add(q)}for(const Lt of[-.032,.032]){const it=new N(new Me(.013,10,8),c);it.position.set(.08*e,.018,Lt),S.add(it);const q=new N(new Me(.0072,10,8),h);q.position.set(.09*e,.018,Lt),S.add(q);const R=new Wi(.0042,.022,4,8);R.rotateX(Math.PI*.5);const ct=new N(R,l);ct.position.set(.084*e,.036,Lt),ct.rotation.y=Lt>0?-.18*e:.18*e,S.add(ct)}const Y=new Wi(.0052,.024,4,8);Y.rotateX(Math.PI*.5);const j=new N(Y,u);j.position.set(.082*e,-.042,0),S.add(j);const ot=new $o(.091,.015,10,28);ot.rotateX(Math.PI*.5),ot.scale(1.07,1.25,.94);const Q=new N(ot,a);Q.position.set(-.004*e,.056,0),Q.rotation.z=-.16*e,Q.castShadow=!0,S.add(Q);const yt=new Me(.096,20,16,0,Math.PI*2,0,Math.PI*.62);yt.scale(1.07,1.02,.95);const _t=new N(yt,l);if(_t.position.set(-.008*e,.032,0),_t.rotation.z=-.22*e,_t.castShadow=!0,S.add(_t),s.hairStyle==="ponytail"){const Lt=new N(new Me(.068,14,12),l);Lt.scale.set(.9,1.1,1),Lt.position.set(-.072*e,.025,0),S.add(Lt);const it=Vn([[.014,-.22],[.036,-.12],[.044,-.04],[.024,.02]],14),q=new N(it,l);q.position.set(-.118*e,.02,0),q.rotation.z=.42*e,q.castShadow=!0,S.add(q)}else{const Lt=[[.03,.112,0,.045],[-.03,.105,.032,.044],[-.03,.105,-.032,.044],[-.078,.042,0,.052],[-.065,-.005,.036,.038],[-.065,-.005,-.036,.038]];for(const[it,q,R,ct]of Lt){const $=new N(new Me(ct,12,10),l);$.position.set(it*e,q,R),$.scale.set(1.18,.85,.95),$.castShadow=!0,S.add($)}}const Mt=Lt=>{const it=new ee;it.position.set(0,.405,Lt*.205),M.add(it);const q=new N(new Me(.056,14,12),i);q.scale.set(.95,1.05,.95),q.castShadow=!0,it.add(q);const R=Vn([[.038,-.28],[.044,-.15],[.05,-.03]],14),ct=new N(R,i);ct.castShadow=!0,it.add(ct);const $=new ee;$.position.set(0,-.285,0),it.add($);const nt=new N(new Me(.037,12,10),i);$.add(nt);const pt=Vn([[.027,-.255],[.035,-.12],[.04,-.02]],14),Dt=new N(pt,i);if(Dt.castShadow=!0,$.add(Dt),Lt===1){const C=new N(new Ie(.033,.031,.058,14),a);C.position.y=-.21,$.add(C)}const mt=new ee;mt.position.set(0,-.26,0),$.add(mt);const L=K2(i);return mt.add(L),{shoulder:it,elbow:$,wrist:mt}},Rt=Mt(1),Wt=Mt(-1),K=(Lt,it)=>{const q=new ee;q.position.set(0,-.02,Lt),f.add(q);{const C=Vn([[.078,-.23],[.088,-.1],[.092,.02]],16),H=new N(C,r);H.castShadow=!0,H.receiveShadow=!0,q.add(H)}const R=Vn([[.056,-Yr],[.066,-.28],[.078,-.14],[.082,0]],16),ct=new N(R,i);ct.castShadow=!0,ct.receiveShadow=!0,q.add(ct);const $=new ee;$.position.set(0,-Yr,0),q.add($);const nt=new N(new Me(.054,14,12),i);nt.castShadow=!0,$.add(nt);const pt=Vn([[.036,-qr],[.044,-.32],[.058,-.16],[.055,-.06],[.052,0]],16),Dt=new N(pt,i);Dt.castShadow=!0,Dt.receiveShadow=!0,$.add(Dt);const mt=new ee;mt.position.set(0,-qr,0),$.add(mt);const L=J2(i,e);return mt.add(L),{hip:q,knee:$,ankle:mt,foot:L}},dt=-.095*s.side,V=.02*s.side,J=K(dt),at=K(V),xt=new P,Ct=new P;return{root:n,updatePose(Lt,it,q,R,ct,$,nt,pt){xt.copy(Lt).sub(n.position),Ct.copy(it).sub(n.position);const Dt=Math.sin($*2.1+s.side*1.4),mt=Math.sin($*1.35+s.side*2.1)*.012+ct*.018,L=bt.clamp((xt.y-.6)/.25,-1,1),C=e*(.04-L*.032)+mt*.35,H=d-.026-Math.abs(L)*.015+Dt*.006;f.position.set(C,H,0),f.rotation.z=-e*(.045+L*.055)+ct*.025;const et=0-(f.position.x+J.hip.position.x),ft=j2-(f.position.y+J.hip.position.y),ht=Uu(et,ft,Yr,qr,e);J.hip.rotation.z=ht.hipAngleZ-f.rotation.z,J.knee.rotation.z=ht.kneeAngleZ,J.ankle.rotation.z=-(f.rotation.z+J.hip.rotation.z+J.knee.rotation.z);const Zt=xt.x-e*.075,It=xt.y-.022+(pt?-.11:0),Yt=Zt-(f.position.x+at.hip.position.x),Xt=It-(f.position.y+at.hip.position.y),St=Uu(Yt,Xt,Yr,qr,e);at.hip.rotation.z=St.hipAngleZ-f.rotation.z,at.knee.rotation.z=St.kneeAngleZ;const Ut=f.rotation.z+at.hip.rotation.z+at.knee.rotation.z,Kt=pt?-e*.25:q*.85;at.ankle.rotation.z=Kt-Ut;const ne=-e*(.075+L*.11+R*.04);M.rotation.z=ne+Dt*.014+ct*.032,M.rotation.x=Math.sin($*1.9+s.side)*.016,M.scale.y=1+Dt*.008;const Ot=nt*.95,wt=.72+Math.abs(R)*.24+Math.abs(ct)*.2,kt=R*.28+ct*.35+Math.sin($*2.4+s.side)*.05;Rt.shoulder.rotation.x=-(wt+Ot*.55)+kt*.35,Rt.shoulder.rotation.z=e*(.18+L*.16)+Ot*e*.35,Rt.elbow.rotation.x=.36-Ot*.15,Rt.elbow.rotation.z=e*.22,Rt.wrist.rotation.z=-e*.15,Wt.shoulder.rotation.x=wt+Ot*.55+kt*.35,Wt.shoulder.rotation.z=e*(-.12-L*.14)+Ot*e*.2,Wt.elbow.rotation.x=-.34+Ot*.15,Wt.elbow.rotation.z=e*.2,Wt.wrist.rotation.z=-e*.14;const qt=f.position.y+.68,z=Math.abs(Ct.x-f.position.x),gt=Ct.y-qt,W=bt.clamp(Math.atan2(gt,Math.max(.35,z)),-.68,.25);E.rotation.z=e*(-W*.62-.08)-M.rotation.z*.5,E.rotation.y=Math.sin($*.9+s.side)*.04}}}const Q2=30,Li=.22,Ou=.96,Gu=6.6,tx=.3,Vu=42,yl=0,xl=.14,Ml=4.85,Vs=new P(0,1.24,-.05);class ex{day=5;title="Foot-Balance Beam";scene;camera;sound;callbacks;arena;leftPlayer;rightPlayer;phase="ready";runTime=0;bestTime=0;missionAccomplished=!1;prizePendingTimer=-1;celebrationWeight=0;interactive=!1;leftFootY=0;rightFootY=0;leftFootVel=0;rightFootVel=0;driftSeedL=1.7;driftSeedR=4.3;driftWanderL=0;driftWanderR=0;driftTargetL=0;driftTargetR=0;nextDriftSwitchL=.8;nextDriftSwitchR=1.1;gustStrength=0;gustTimer=6.5;gustDuration=0;gustElapsed=0;gustDirection=1;gustPeak=0;ballPos=0;ballVel=0;ballSpin=0;ballWorldPos=new P;ballWorldVel=new P;ballBounces=0;lastRollAudioTime=0;keysHeld=new Set;hudEmitAccum=0;camAzimuth=yl;camElev=xl;camDist=Ml;draggingCam=!1;lastPointerX=0;lastPointerY=0;particles=[];sandPuffGeo=new Me(.03,6,6);confettiGeo=new _e(.09,.13);tmpLeftFootWorld=new P;tmpRightFootWorld=new P;tmpBallLocal=new P;constructor(t,e,n,i){this.sound=n,this.callbacks=i,this.scene=new $i,this.scene.background=new Ft("#dfbe9a"),this.camera=new Je(Vu,t,.08,480);const o=W2();this.arena=Z2(this.scene,e,o),this.leftPlayer=Nu({side:-1,standX:-pa,beamTopY:No,skinMap:o.skinP1Albedo,shirtMap:o.fabricP1Albedo,accentHex:"#d84f34",hairHex:"#4f3220",hairStyle:"ponytail"},o),this.scene.add(this.leftPlayer.root),this.rightPlayer=Nu({side:1,standX:pa,beamTopY:No,skinMap:o.skinP2Albedo,shirtMap:o.fabricP2Albedo,accentHex:"#1c9693",hairHex:"#231b17",hairStyle:"wavy"},o),this.scene.add(this.rightPlayer.root),this.resetRound(!1),this.resetCameraView(),this.syncVisuals(0,0)}getDefaultFov(){return Vu}getToneMappingExposure(){return .92}getPortalAnchorPose(){return{position:this.computeCameraPosition(yl,xl,Ml),target:Vs.clone()}}getSnapshot(){return{phase:this.phase,elapsed:this.runTime,bestTime:this.bestTime,missionAccomplished:this.missionAccomplished,ballNorm:bt.clamp(this.ballPos/di,-1,1),leftFootNorm:bt.clamp(this.leftFootY/Li,-1,1),rightFootNorm:bt.clamp(this.rightFootY/Li,-1,1),gustNorm:bt.clamp(this.gustStrength,-1,1),leftInputDir:this.getLeftInputDir(),rightInputDir:this.getRightInputDir()}}onEnterWorld(){this.sound.unlock(),this.sound.startBeachAmbience(),this.resetCameraView(),this.phase==="fallen"&&this.resetRound(!1),this.emitHudState()}onExitWorld(){this.keysHeld.clear(),this.draggingCam=!1,this.sound.stopBeachAmbience()}setInteractive(t){this.interactive=t,t||(this.keysHeld.clear(),this.draggingCam=!1)}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}resetCameraView(){this.camAzimuth=yl,this.camElev=xl,this.camDist=Ml,this.camera.position.copy(this.computeCameraPosition(this.camAzimuth,this.camElev,this.camDist)),this.camera.lookAt(Vs)}startChallenge(){if(this.sound.unlock(),this.phase!=="playing"){if(this.phase==="fallen"){this.resetRound(!0);return}this.beginActivePlay()}}resetRound(t=!1){this.phase="ready",this.runTime=0,this.missionAccomplished=!1,this.prizePendingTimer=-1,this.celebrationWeight=0,this.leftFootY=0,this.rightFootY=0,this.leftFootVel=0,this.rightFootVel=0,this.driftSeedL=Math.random()*100,this.driftSeedR=Math.random()*100+37,this.driftWanderL=(Math.random()-.5)*.022,this.driftWanderR=(Math.random()-.5)*.022,this.driftTargetL=(Math.random()>.5?1:-1)*(.028+Math.random()*.024),this.driftTargetR=(Math.random()>.5?1:-1)*(.028+Math.random()*.024),this.nextDriftSwitchL=1+Math.random()*1.2,this.nextDriftSwitchR=1.1+Math.random()*1.2,this.gustStrength=0,this.gustTimer=5.5+Math.random()*3,this.gustDuration=0,this.gustElapsed=0,this.gustPeak=0,this.ballPos=0,this.ballVel=0,this.ballSpin=0,this.ballBounces=0,this.ballWorldPos.set(0,Qs+Oo+qn,0),this.ballWorldVel.set(0,0,0),this.clearParticles(),t?this.beginActivePlay():this.emitHudState()}beginActivePlay(){this.phase="playing",this.runTime=0,this.missionAccomplished=!1,this.prizePendingTimer=-1,this.ballVel=(Math.random()>.5?1:-1)*(.045+Math.random()*.035),this.sound.playBalanceStartCue(),this.emitHudState()}getLeftInputDir(){const t=this.keysHeld.has("KeyW"),e=this.keysHeld.has("KeyS");return t&&!e?1:e&&!t?-1:0}getRightInputDir(){const t=this.keysHeld.has("ArrowUp"),e=this.keysHeld.has("ArrowDown");return t&&!e?1:e&&!t?-1:0}computeCameraPosition(t,e,n){const i=Math.cos(e);return new P(Vs.x+Math.sin(t)*i*n,Vs.y+Math.sin(e)*n,Vs.z+Math.cos(t)*i*n)}onPointerDown(t,e){this.interactive&&(this.sound.unlock(),t.button===0&&(this.draggingCam=!0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,e.setPointerCapture(t.pointerId),this.callbacks.onCursorChange("grabbing")))}onPointerMove(t,e){if(!this.interactive||!this.draggingCam)return;const n=t.clientX-this.lastPointerX,i=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.camAzimuth=bt.clamp(this.camAzimuth-n*.0045,-.78,.78),this.camElev=bt.clamp(this.camElev+i*.0038,-.02,.52)}onPointerUp(t,e){this.draggingCam&&(this.draggingCam=!1,e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),this.callbacks.onCursorChange("default"))}onWheel(t){this.interactive&&(this.camDist=bt.clamp(this.camDist+t.deltaY*.0025,3.2,6.8))}onKeyDown(t){if(!this.interactive)return;this.sound.unlock();const e=t.code,n=t.key.toLowerCase();if((e==="ArrowUp"||e==="ArrowDown"||e==="Space")&&t.preventDefault(),e==="KeyR"&&!t.repeat){this.resetCameraView(),this.callbacks.onToast?.("Camera view reset");return}const i=e==="KeyW"||e==="KeyS"||e==="ArrowUp"||e==="ArrowDown"||n==="w"||n==="s";(e==="KeyW"||n==="w")&&this.keysHeld.add("KeyW"),(e==="KeyS"||n==="s")&&this.keysHeld.add("KeyS"),e==="ArrowUp"&&this.keysHeld.add("ArrowUp"),e==="ArrowDown"&&this.keysHeld.add("ArrowDown"),this.phase==="ready"&&(i||e==="Space")&&!t.repeat?this.beginActivePlay():this.phase==="fallen"&&e==="Space"&&!t.repeat&&this.prizePendingTimer<0&&this.resetRound(!0)}onKeyUp(t){const e=t.code,n=t.key.toLowerCase();(e==="KeyW"||n==="w")&&this.keysHeld.delete("KeyW"),(e==="KeyS"||n==="s")&&this.keysHeld.delete("KeyS"),e==="ArrowUp"&&this.keysHeld.delete("ArrowUp"),e==="ArrowDown"&&this.keysHeld.delete("ArrowDown")}onWindowBlur(){this.keysHeld.clear(),this.draggingCam=!1}update(t,e){const n=Math.min(t,.04),i=this.computeCameraPosition(this.camAzimuth,this.camElev,this.camDist);this.camera.position.lerp(i,Math.min(1,n*10)),this.camera.lookAt(Vs),this.phase==="playing"?this.stepPlayingPhysics(n,e):this.phase==="fallen"?this.stepFallenPhysics(n):(this.leftFootY=Math.sin(e*1.1)*.01,this.rightFootY=Math.sin(e*1.1+.5)*.01,this.ballPos=Math.sin(e*.85)*.05,this.ballSpin=-this.ballPos/qn,this.gustStrength=Math.sin(e*.5)*.08);const o=this.missionAccomplished&&this.phase==="fallen"?1:this.missionAccomplished?.16:0;this.celebrationWeight+=(o-this.celebrationWeight)*Math.min(1,n*4.2),this.syncVisuals(n,e),this.updateParticles(n),this.arena.update(e,n,this.gustStrength,this.camera.position),this.hudEmitAccum+=n,this.hudEmitAccum>=.032&&(this.hudEmitAccum=0,this.emitHudState())}stepPlayingPhysics(t,e){this.runTime+=t,this.runTime>this.bestTime&&(this.bestTime=this.runTime),!this.missionAccomplished&&this.runTime>=Q2&&(this.missionAccomplished=!0,this.sound.playBalanceMilestone(),this.spawnCelebrationConfetti(42,!1),this.callbacks.onMissionAccomplished?.(),this.callbacks.onCompleted?.(),this.emitHudState());const n=bt.smoothstep(this.runTime,0,.75),i=1+Math.min(.75,this.runTime/30*.38+Math.max(0,this.runTime-30)*.016);if(this.nextDriftSwitchL-=t,this.nextDriftSwitchL<=0){this.nextDriftSwitchL=1+Math.random()*1.6;const A=this.driftTargetL>=0?-1:1,b=Math.random()<.72?A:-A;this.driftTargetL=b*(.03+Math.random()*.034)*i}if(this.nextDriftSwitchR-=t,this.nextDriftSwitchR<=0){this.nextDriftSwitchR=1+Math.random()*1.6;const A=this.driftTargetR>=0?-1:1,b=Math.random()<.72?A:-A;this.driftTargetR=b*(.03+Math.random()*.034)*i}this.driftWanderL+=(this.driftTargetL-this.driftWanderL)*Math.min(1,t*1.7),this.driftWanderR+=(this.driftTargetR-this.driftWanderR)*Math.min(1,t*1.7);const o=(Math.sin(e*1.32+this.driftSeedL)*.019+Math.sin(e*2.65+this.driftSeedL*1.7)*.011+Math.cos(e*4.2+this.driftSeedL*.6)*.006)*i,r=(Math.sin(e*1.44+this.driftSeedR)*.019+Math.sin(e*2.88+this.driftSeedR*1.3)*.011+Math.cos(e*3.95+this.driftSeedR*.9)*.006)*i,a=bt.clamp(this.ballPos/di,-1,1),l=(1-a)*.5,c=(1+a)*.5,h=-(l-.5)*.056*i,u=-(c-.5)*.056*i,d=-Math.max(0,this.leftFootY)*.11*i,f=-Math.max(0,this.rightFootY)*.11*i,p=(this.driftWanderL+o+h+d)*n,v=(this.driftWanderR+r+u+f)*n,g=this.getLeftInputDir(),m=this.getRightInputDir();if(this.leftFootVel+=(g*Ou-this.leftFootVel*Gu)*t,this.rightFootVel+=(m*Ou-this.rightFootVel*Gu)*t,this.leftFootY=bt.clamp(this.leftFootY+(this.leftFootVel+p)*t,-Li,Li),this.rightFootY=bt.clamp(this.rightFootY+(this.rightFootVel+v)*t,-Li,Li),Math.abs(this.leftFootY)>=Li-5e-4&&Math.sign(this.leftFootVel)===Math.sign(this.leftFootY)&&(this.leftFootVel=0),Math.abs(this.rightFootY)>=Li-5e-4&&Math.sign(this.rightFootVel)===Math.sign(this.rightFootY)&&(this.rightFootVel=0),this.gustDuration>0){this.gustElapsed+=t;const A=this.gustElapsed/this.gustDuration;A>=1?(this.gustDuration=0,this.gustStrength=0,this.gustTimer=Math.max(2.6,5.2-this.runTime*.05)+Math.random()*2.8):this.gustStrength=Math.sin(A*Math.PI)*this.gustDirection*this.gustPeak}else this.gustStrength*=Math.max(0,1-t*4),this.gustTimer-=t,this.gustTimer<=0&&this.runTime>4.5&&(this.gustDuration=2+Math.random()*1.2,this.gustElapsed=0,this.gustDirection=Math.random()>.5?1:-1,this.gustPeak=Math.min(.88,(.34+Math.random()*.24)*i),this.sound.playOceanGust(this.gustPeak));const M=Math.atan2(this.rightFootY-this.leftFootY,Di*2),x=-4.15*Math.sin(M),y=this.gustStrength*.26,_=Math.sin(this.ballPos*9.5+this.driftSeedL)*.03*n,T=x+y+_-this.ballVel*tx;this.ballVel+=T*t,this.ballPos+=this.ballVel*t,this.ballSpin-=this.ballVel*t/qn;const E=Math.abs(this.ballVel);E>.24&&e-this.lastRollAudioTime>.24&&(this.lastRollAudioTime=e,this.sound.playWoodBallRoll(Math.min(1,E/1.35))),Math.abs(this.ballPos)>di&&this.triggerBallDrop(M)}triggerBallDrop(t){this.phase="fallen",this.ballBounces=0;const e=Math.cos(t),n=Math.sin(t),i=Qs+(this.leftFootY+this.rightFootY)*.5,o=Oo+qn;this.ballWorldPos.set(this.ballPos*e-o*n,i+this.ballPos*n+o*e,0);const r=Math.sign(this.ballPos)||1,a=Math.max(.65,Math.abs(this.ballVel)*1.15);this.ballWorldVel.set(r*a*e,r*a*n-.35,(Math.random()-.5)*.25),this.sound.playBallDropOff(),this.emitHudState(),this.missionAccomplished?(this.prizePendingTimer=.55,this.spawnCelebrationConfetti(72,!0)):window.setTimeout(()=>{this.phase==="fallen"&&!this.missionAccomplished&&this.callbacks.onRoundFailed?.(this.runTime,this.bestTime)},480)}stepFallenPhysics(t){this.ballWorldVel.y-=9.81*t,this.ballWorldPos.addScaledVector(this.ballWorldVel,t),this.ballSpin-=this.ballWorldVel.x*t/qn;const e=Io(this.ballWorldPos.x,this.ballWorldPos.z)+qn;if(this.ballWorldPos.y<=e){this.ballWorldPos.y=e;const n=Math.abs(this.ballWorldVel.y);n>.45&&this.ballBounces<3?(this.ballBounces++,this.ballWorldVel.y=n*.34,this.ballWorldVel.x*=.62,this.ballWorldVel.z*=.62,this.sound.playBallSandThud(Math.min(1,n/4.2)),this.spawnSandPuff(this.ballWorldPos.x,e-qn+.02,this.ballWorldPos.z,n)):(this.ballWorldVel.y=0,this.ballWorldVel.x*=Math.max(0,1-t*5.2),this.ballWorldVel.z*=Math.max(0,1-t*5.2))}this.leftFootY*=Math.max(0,1-t*2.2),this.rightFootY*=Math.max(0,1-t*2.2),this.gustStrength*=Math.max(0,1-t*2.5),this.prizePendingTimer>=0&&(this.prizePendingTimer-=t,this.prizePendingTimer<0&&(this.sound.playBalancePrize(),this.callbacks.onPrizeUnlocked?.(this.runTime,this.bestTime)))}syncVisuals(t,e){const n=Math.atan2(this.rightFootY-this.leftFootY,Di*2),i=Qs+(this.leftFootY+this.rightFootY)*.5;this.arena.railGroup.position.set(0,i,0),this.arena.railGroup.rotation.z=n;const o=Math.cos(n),r=Math.sin(n);this.tmpLeftFootWorld.set(-Di*o,i-Di*r,0),this.tmpRightFootWorld.set(Di*o,i+Di*r,0),this.phase!=="fallen"&&(this.tmpBallLocal.set(this.ballPos,Oo+qn,0),this.ballWorldPos.set(this.tmpBallLocal.x*o-this.tmpBallLocal.y*r,i+this.tmpBallLocal.x*r+this.tmpBallLocal.y*o,0)),this.arena.ballMesh.position.copy(this.ballWorldPos),this.arena.ballMesh.rotation.set(.18,.35,this.ballSpin);const a=.55+.45*Math.sin(e*14),l=this.phase==="playing"?bt.smoothstep(-this.ballPos,di*.62,di*.96):0,c=this.phase==="playing"?bt.smoothstep(this.ballPos,di*.62,di*.96):0;this.arena.railLeftWarningMat.emissiveIntensity=l*1.8*a,this.arena.railRightWarningMat.emissiveIntensity=c*1.8*a;const h=this.phase==="playing"?Math.min(1.4,.35+this.runTime/32):.08,u=Math.sin(e*13.4+this.driftSeedL)*.5*h,d=Math.sin(e*14.1+this.driftSeedR)*.5*h,f=this.phase==="fallen"&&!this.missionAccomplished;this.leftPlayer.updatePose(this.tmpLeftFootWorld,this.ballWorldPos,n,this.getLeftInputDir()*.8+this.leftFootVel*1.5,u,e,this.celebrationWeight,f),this.rightPlayer.updatePose(this.tmpRightFootWorld,this.ballWorldPos,n,this.getRightInputDir()*.8+this.rightFootVel*1.5,d,e,this.celebrationWeight,f)}spawnSandPuff(t,e,n,i){const o=Math.min(20,Math.max(8,Math.round(i*4.5)));for(let r=0;r<o;r++){const a=new Bt({color:r%2===0?"#e6cfa7":"#d5b98c",roughness:.95,transparent:!0,opacity:.85}),l=new N(this.sandPuffGeo,a),c=.55+Math.random()*.95;l.scale.setScalar(c),l.position.set(t+(Math.random()-.5)*.14,e+.02,n+(Math.random()-.5)*.14),this.scene.add(l);const h=Math.random()*Math.PI*2,u=(.45+Math.random()*1.1)*Math.min(1.3,i*.35);this.particles.push({mesh:l,vel:new P(Math.cos(h)*u,.75+Math.random()*1.35,Math.sin(h)*u),rotVel:new P(Math.random()*4,Math.random()*4,Math.random()*4),life:0,maxLife:.55+Math.random()*.45,gravity:4.8})}}spawnCelebrationConfetti(t,e){const n=e?["#f7b538","#e65c7b","#ff8fa3","#ffe599","#d94f34","#fff0d6"]:["#ffd166","#ff9f1c","#2ec4b6","#ff6b6b","#fff3b0"];for(let i=0;i<t;i++){const o=new ke({color:n[i%n.length],side:xe,transparent:!0,opacity:.95}),r=new N(this.confettiGeo,o);r.position.set((Math.random()-.5)*2.8,1.55+Math.random()*1.2,(Math.random()-.5)*1.1),this.scene.add(r),this.particles.push({mesh:r,vel:new P((Math.random()-.5)*2.4,1.4+Math.random()*2.4,(Math.random()-.5)*1.6),rotVel:new P((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),life:0,maxLife:2.2+Math.random()*1.5,gravity:1.55})}}updateParticles(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life+=t,n.life>=n.maxLife){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}n.vel.y-=n.gravity*t,n.vel.x*=Math.max(0,1-t*.9),n.vel.z*=Math.max(0,1-t*.9),n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=n.rotVel.x*t,n.mesh.rotation.y+=n.rotVel.y*t,n.mesh.rotation.z+=n.rotVel.z*t;const i=n.mesh.material,o=n.life/n.maxLife;i.opacity=o>.65?Math.max(0,1-(o-.65)/.35):.95}}clearParticles(){for(const t of this.particles)this.scene.remove(t.mesh),t.mesh.material.dispose();this.particles.length=0}emitHudState(){this.callbacks.onStateChange?.(this.getSnapshot())}}const Kd={silo:{id:"silo",woodTint:[112,86,62],panelColor:"#4a433d",panelDeep:"#2b2623",trimGold:"#d8a65a",letterColor:"#f7e6c4",glowHex:"#f0b156"},traitors:{id:"traitors",woodTint:[94,62,42],panelColor:"#164538",panelDeep:"#0a241d",trimGold:"#e5be6b",letterColor:"#ffe9b0",glowHex:"#3ec799"},tedlasso:{id:"tedlasso",woodTint:[132,92,54],panelColor:"#1e4280",panelDeep:"#10244a",trimGold:"#f2bf49",letterColor:"#fff6de",glowHex:"#5ca0ff"}};function Hn(s,t){const e=Math.sin(s*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function nx(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,o=t-n,r=i*i*(3-2*i),a=o*o*(3-2*o),l=Hn(e,n),c=Hn(e+1,n),h=Hn(e,n+1),u=Hn(e+1,n+1);return l+(c-l)*r+(h-l)*a+(l-c-h+u)*r*a}function co(s,t,e=3){let n=0,i=.5,o=1,r=0;for(let a=0;a<e;a++)n+=nx(s*o,t*o)*i,r+=i,i*=.5,o*=2.02;return n/r}function Ye(s){return s<0?0:s>255?255:Math.round(s)}function kn(s,t){const e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function Gi(s,t,e=1,n=1){const i=new me(s);return i.wrapS=Re,i.wrapT=Re,i.repeat.set(e,n),i.anisotropy=8,t&&(i.colorSpace=ue),i.needsUpdate=!0,i}function ix(){const[e,n]=kn(512,512),[i,o]=kn(512,512),[r,a]=kn(512,512),l=n.createImageData(512,512),c=o.createImageData(512,512),h=a.createImageData(512,512),u=8;for(let d=0;d<512;d++){const f=d/512,p=Math.floor(f*u),v=f*u%1,g=v<.035||v>.965,m=p*.37%1;for(let M=0;M<512;M++){const x=M/512,y=(x*2+m)%1,_=y<.012||y>.988,T=p*13.7+Math.floor(x*2+m)*7.3,E=Math.sin((v*18+co(x*12+T,f*4,3)*3.8)*Math.PI)*.5+.5,A=co(x*38+T,f*14,2),b=(Hn(p,Math.floor(x*2+m))-.5)*24;let S=64+E*24+(A-.5)*18+b,D=42+E*16+(A-.5)*14+b*.7,F=28+E*10+(A-.5)*10+b*.5,k=128+E*36+(A-.5)*38,G=104+(1-E)*44+(A-.5)*28;(g||_)&&(S*=.32,D*=.32,F*=.32,k=32,G=228);const Y=(d*512+M)*4;l.data[Y]=Ye(S),l.data[Y+1]=Ye(D),l.data[Y+2]=Ye(F),l.data[Y+3]=255;const j=Ye(k);c.data[Y]=j,c.data[Y+1]=j,c.data[Y+2]=j,c.data[Y+3]=255;const ot=Ye(G);h.data[Y]=ot,h.data[Y+1]=ot,h.data[Y+2]=ot,h.data[Y+3]=255}}return n.putImageData(l,0,0),o.putImageData(c,0,0),a.putImageData(h,0,0),{albedo:Gi(e,!0,7,5),bump:Gi(i,!1,7,5),roughness:Gi(r,!1,7,5)}}function Hu(s=2,t=2){const[n,i]=kn(512,512),[o,r]=kn(512,512),a=i.createImageData(512,512),l=r.createImageData(512,512);for(let c=0;c<512;c++)for(let h=0;h<512;h++){const u=h/512,d=c/512,f=co(u*5.2,d*14,3)*.28,p=Math.sin((u*30+f*12)*Math.PI)*.5+.5,v=co(u*42,d*8,2),g=132+p*36+(v-.5)*22,m=92+p*26+(v-.5)*18,M=54+p*16+(v-.5)*12,x=116+p*48+(v-.5)*44,y=(c*512+h)*4;a.data[y]=Ye(g),a.data[y+1]=Ye(m),a.data[y+2]=Ye(M),a.data[y+3]=255;const _=Ye(x);l.data[y]=_,l.data[y+1]=_,l.data[y+2]=_,l.data[y+3]=255}return i.putImageData(a,0,0),r.putImageData(l,0,0),{albedo:Gi(n,!0,s,t),bump:Gi(o,!1,s,t)}}function sx(){const[t,e]=kn(256,256),[n,i]=kn(256,256),o=e.createImageData(256,256),r=i.createImageData(256,256);for(let a=0;a<256;a++)for(let l=0;l<256;l++){const c=l/256,h=a/256,u=Math.sin(c*Math.PI*10)*.5+.5,d=co(c*46,h*46,2),f=46+u*46+(d-.5)*14,p=14+u*14+(d-.5)*8,v=26+u*22+(d-.5)*10,g=72+u*116+(d-.5)*42,m=(a*256+l)*4;o.data[m]=Ye(f),o.data[m+1]=Ye(p),o.data[m+2]=Ye(v),o.data[m+3]=255;const M=Ye(g);r.data[m]=M,r.data[m+1]=M,r.data[m+2]=M,r.data[m+3]=255}return e.putImageData(o,0,0),i.putImageData(r,0,0),{albedo:Gi(t,!0,4,1),bump:Gi(n,!1,4,1)}}function ox(){const[t,e]=kn(256,256),n=e.createImageData(256,256);for(let i=0;i<256;i++)for(let o=0;o<256;o++){const r=co(o/256*4,i/256*64,2),a=Ye(66+r*54),l=(i*256+o)*4;n.data[l]=a,n.data[l+1]=a,n.data[l+2]=a,n.data[l+3]=255}return e.putImageData(n,0,0),Gi(t,!1,2,2)}function rx(){const[t,e]=kn(64,64),n=e.createRadialGradient(64/2,64/2,1,64/2,64/2,64/2);n.addColorStop(0,"rgba(255, 250, 232, 1)"),n.addColorStop(.35,"rgba(255, 224, 152, 0.65)"),n.addColorStop(1,"rgba(255, 200, 110, 0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new me(t);return i.colorSpace=ue,i.needsUpdate=!0,i}const Wu='"Survivant", "Iowan Old Style", "Palatino Linotype", Georgia, serif';function Qd(s,t,e,n,i){const o=s.width,r=s.getContext("2d"),a=t.getContext("2d");r.clearRect(0,0,o,o),a.clearRect(0,0,o,o);const l=r.createLinearGradient(0,0,o,o),[c,h,u]=n.woodTint;l.addColorStop(0,`rgb(${Ye(c+24)}, ${Ye(h+18)}, ${Ye(u+12)})`),l.addColorStop(.5,`rgb(${c}, ${h}, ${u})`),l.addColorStop(1,`rgb(${Ye(c-22)}, ${Ye(h-18)}, ${Ye(u-14)})`),r.fillStyle=l,r.fillRect(0,0,o,o);for(let x=0;x<65;x++){const y=x/65*o,_=.04+Hn(x,i)*.06;r.strokeStyle=x%2===0?`rgba(28, 16, 8, ${_})`:`rgba(255, 234, 196, ${_*.6})`,r.lineWidth=2+Hn(i,x)*3,r.beginPath(),r.moveTo(0,y),r.bezierCurveTo(o*.33,y+(Hn(x*2,i)-.5)*14,o*.66,y+(Hn(i,x*3)-.5)*14,o,y),r.stroke()}const d=34,f=o-d*2,p=r.createRadialGradient(o*.45,o*.35,24,o*.5,o*.5,f*.72);p.addColorStop(0,n.panelColor),p.addColorStop(1,n.panelDeep),r.save(),r.beginPath(),r.roundRect(d,d,f,f,22),r.fillStyle=p,r.fill();for(let x=0;x<900;x++){const y=d+Hn(x+i*7,x*3)*f,_=d+Hn(x*5,x+i*11)*f;r.fillStyle=x%2===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.045)",r.fillRect(y,_,3,2)}r.strokeStyle=n.trimGold,r.lineWidth=6,r.stroke(),r.beginPath(),r.roundRect(d+14,d+14,f-28,f-28,14),r.strokeStyle="rgba(255, 232, 178, 0.35)",r.lineWidth=2,r.stroke();const v=d+26,g=[[v,v],[o-v,v],[v,o-v],[o-v,o-v]];r.fillStyle=n.trimGold;for(const[x,y]of g)r.beginPath(),r.arc(x,y,5.5,0,Math.PI*2),r.fill();const m=e,M=m===m.toUpperCase()?270:254;r.font=`${M}px ${Wu}`,r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(0, 0, 0, 0.6)",r.fillText(m,o*.5+5,o*.52+8),r.strokeStyle=n.trimGold,r.lineWidth=7,r.lineJoin="round",r.strokeText(m,o*.5,o*.52),r.fillStyle=n.letterColor,r.fillText(m,o*.5,o*.52),r.restore(),a.fillStyle="#c8c8c8",a.fillRect(0,0,o,o),a.beginPath(),a.roundRect(d,d,f,f,22),a.fillStyle="#5c5c5c",a.fill(),a.strokeStyle="#ececec",a.lineWidth=8,a.stroke(),a.font=`${M}px ${Wu}`,a.textAlign="center",a.textBaseline="middle",a.fillStyle="#f2f2f2",a.fillText(m,o*.5,o*.52)}function ax(s,t,e){const[i]=kn(512,512),[o]=kn(512,512);Qd(i,o,s,t,e);const r=new me(i);r.colorSpace=ue,r.anisotropy=8,r.needsUpdate=!0;const a=new me(o);return a.anisotropy=4,a.needsUpdate=!0,{albedo:r,bump:a,albedoCanvas:i,bumpCanvas:o}}function lx(s){const[n,i]=kn(256,96),o=i.createLinearGradient(0,0,256,96);o.addColorStop(0,"#c89b4b"),o.addColorStop(.5,"#efd082"),o.addColorStop(1,"#9e7330"),i.fillStyle=o,i.fillRect(0,0,256,96),i.strokeStyle="#4a3210",i.lineWidth=6,i.strokeRect(8,8,240,80),i.font='700 44px "Iowan Old Style", Georgia, serif',i.textAlign="center",i.textBaseline="middle",i.fillStyle="#2d1c08",i.fillText(s,256*.5,96*.53);const r=new me(n);return r.colorSpace=ue,r.needsUpdate=!0,r}function cx(){const s=ix(),t=Hu(2,2),e=Hu(1,1),n=sx();return{floorAlbedo:s.albedo,floorBump:s.bump,floorRoughness:s.roughness,oakAlbedo:t.albedo,oakBump:t.bump,curtainAlbedo:n.albedo,curtainBump:n.bump,brassRoughness:ox(),blockSideAlbedo:e.albedo,blockSideBump:e.bump,softGlowMap:rx()}}const Mn=[-4.2,0,4.2],to=.56,Go=1.48,bl=.72,mn=.58,Hs=7.45;function hx(s){const t=new Zo(s);t.compileEquirectangularShader();const e=new $i;e.background=new Ft("#1a121b");const n=new ke({color:"#ffdfaa"}),i=new ke({color:"#6b86b8"}),o=new ke({color:"#6e283b"}),r=new N(new _e(18,6),n);r.position.set(0,9,2),r.rotation.x=Math.PI*.5,e.add(r);const a=new N(new _e(8,8),i);a.position.set(-10,3,4),a.lookAt(0,2,0),e.add(a);const l=new N(new _e(20,10),o);l.position.set(0,3,-9),e.add(l);const c=t.fromScene(e,.04);return t.dispose(),n.dispose(),i.dispose(),o.dispose(),r.geometry.dispose(),a.geometry.dispose(),l.geometry.dispose(),c}function ux(s,t,e){s.background=new Ft("#130e17"),s.fog=new ys("#140f19",.022);const n=hx(t);s.environment=n.texture,s.environmentIntensity=.68;const i=new nr("#ffe9c6","#241822",.62);s.add(i);const o=new wn("#ffebd0",1.65);o.position.set(3.5,11.5,7.2),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.camera.near=2,o.shadow.camera.far=32,o.shadow.camera.left=-10,o.shadow.camera.right=10,o.shadow.camera.top=9,o.shadow.camera.bottom=-4,o.shadow.bias=-4e-4,o.shadow.normalBias=.018,s.add(o);const r=new wn("#8bb2e8",.68);r.position.set(-7,6,-5.5),s.add(r);const a=new wn("#f2c288",.48);a.position.set(-2,2.5,9),s.add(a);const l=new Bt({map:e.floorAlbedo,bumpMap:e.floorBump,bumpScale:.015,roughnessMap:e.floorRoughness,roughness:.54,metalness:.06}),c=new Bt({map:e.oakAlbedo,bumpMap:e.oakBump,bumpScale:.018,roughness:.62,metalness:.04}),h=new Bt({map:e.oakAlbedo,bumpMap:e.oakBump,bumpScale:.02,color:"#6e523a",roughness:.68,metalness:.05}),u=new Bt({color:"#dfb25b",roughnessMap:e.brassRoughness,roughness:.3,metalness:.88}),d=new Bt({color:"#2d282c",roughness:.42,metalness:.78}),f=new N(new _e(36,20),l);f.rotation.x=-Math.PI*.5,f.position.set(0,0,1.5),f.receiveShadow=!0,s.add(f);const p=new N(new be(22,.14,.26),h);p.position.set(0,.07,3.85),p.receiveShadow=!0,s.add(p);const v=new _e(30,12.5,72,12),g=v.attributes.position;for(let q=0;q<g.count;q++){const R=g.getX(q),ct=g.getY(q),$=Math.sin(R*2.15)*.24+Math.sin(R*4.3+.8)*.07,nt=(ct+6.25)/12.5;g.setZ(q,$*(.45+.55*Math.sin(nt*Math.PI)))}v.computeVertexNormals();const m=new Bt({map:e.curtainAlbedo,bumpMap:e.curtainBump,bumpScale:.035,roughness:.92,metalness:.02}),M=new N(v,m);M.position.set(0,6,-4.75),M.receiveShadow=!0,s.add(M);const x=new N(new be(28,1.1,.45),h);x.position.set(0,.55,-4.35),x.receiveShadow=!0,s.add(x);const y=new N(new be(28,.06,.52),u);y.position.set(0,1.12,-4.32),s.add(y);const _=new Me(.055,10,8),T=new ke({color:"#ffebb8"}),E=new ke({color:"#1b1518"}),A=[[-10.5,-3.5,6.8,-3.7],[-3.5,3.5,7.1,-3.7],[3.5,10.5,6.8,-3.7]];for(const[q,R,ct,$]of A){const nt=[];for(let L=0;L<=14;L++){const C=L/14,H=bt.lerp(q,R,C),et=Math.sin(C*Math.PI)*.92;nt.push(new P(H,ct-et,$))}const Dt=new bi(nt),mt=new N(new Xi(Dt,24,.012,6,!1),E);s.add(mt);for(let L=1;L<14;L+=2){const C=nt[L],H=new N(_,T);H.position.set(C.x,C.y-.07,C.z),s.add(H);const et=new Pp(new bd({map:e.softGlowMap,color:"#ffd27d",transparent:!0,opacity:.42,blending:qe,depthWrite:!1}));et.position.copy(H.position),et.scale.setScalar(.58),s.add(et)}}const b=["I","II","III"],S=[],D=[];for(let q=0;q<Mn.length;q++){const R=Mn[q],ct=new ee;ct.position.set(R,0,0);const $=new N(new be(1.92,.16,1.38),h);$.position.y=.08,$.castShadow=!0,$.receiveShadow=!0,ct.add($);const nt=new N(new be(1.62,.28,1.14),c);nt.position.y=.3,nt.castShadow=!0,nt.receiveShadow=!0,ct.add(nt);const pt=new N(new be(Go,.12,1.02),c);pt.position.y=to-.06,pt.castShadow=!0,pt.receiveShadow=!0,ct.add(pt);const Dt=new Bt({color:"#e5bc64",emissive:"#f5b841",emissiveIntensity:q===0?.55:.08,roughness:.32,metalness:.78});D.push(Dt);const mt=new N(new be(Go+.04,.024,1.06),Dt);mt.position.y=to-.115,ct.add(mt);const L=new N(new be(.045,.004,.96),u);L.position.y=to+.002,ct.add(L);const C=new Bt({map:lx(b[q]),roughness:.34,metalness:.72}),H=new N(new be(.46,.17,.025),C);H.position.set(0,.3,.58),ct.add(H),s.add(ct);const et=new p0("#ffdfa6",q===0?16:5,16,Math.PI*.24,.55,1.35);et.position.set(R,8.6,2.2),et.target.position.set(R,1.8,0),s.add(et),s.add(et.target),S.push(et)}const F=new N(new be(17.5,.22,.24),h);F.position.set(0,Hs+.16,0),s.add(F);const k=new N(new be(17.5,.05,.28),u);k.position.set(0,Hs+.03,0),s.add(k);for(const q of[-8.4,8.4]){const R=new N(new Ie(.11,.14,Hs+.5,12),h);R.position.set(q,(Hs+.5)*.5,0),R.castShadow=!0,s.add(R)}const G=new ee;G.position.set(Mn[0],Hs,0),s.add(G);const Y=new N(new be(.48,.16,.34),d);G.add(Y);const j=new N(new Ie(.09,.09,.12,16),u);j.rotation.x=Math.PI*.5,j.position.y=-.1,G.add(j);const ot=new Ie(.014,.014,1,8);ot.translate(0,-.5,0);const Q=new Bt({color:"#c9ad78",roughness:.85,metalness:.08}),yt=new N(ot,Q);yt.position.y=-.1,G.add(yt);const _t=new ee;s.add(_t);const Mt=new N(new Ie(.075,.09,.1,14),u);Mt.position.y=.09,_t.add(Mt);const Rt=new be(.045,.18,.14);Rt.translate(0,-.09,0);const Wt=new N(Rt,u);Wt.position.set(-.08,.06,0);const K=new N(Rt,u);K.position.set(.08,.06,0),_t.add(Wt,K);const dt=new ee;dt.position.set(Mn[0],0,2.05),s.add(dt);const V=new N(new be(5.6,.08,.92),h);V.position.set(0,.14,0),V.rotation.x=.12,V.receiveShadow=!0,V.castShadow=!0,dt.add(V);const J=new N(new be(5.64,.025,.04),u);J.position.set(0,.12,.46),dt.add(J);const at=60,xt=new Float32Array(at*3),Ct=new Float32Array(at*3);for(let q=0;q<at;q++){const R=q*1.73%14-7,ct=.6+q*.91%6.2,$=q*1.19%5.5-2.4;xt[q*3]=R,xt[q*3+1]=ct,xt[q*3+2]=$,Ct[q*3]=R,Ct[q*3+1]=ct,Ct[q*3+2]=$}const Lt=new ve;Lt.setAttribute("position",new Se(xt,3));const it=new Hi(Lt,new Mi({color:"#ffe2a6",map:e.softGlowMap,size:.095,transparent:!0,opacity:.42,depthWrite:!1,blending:qe}));return s.add(it),{craneTrolley:G,craneCable:yt,craneClasp:_t,stagingRack:dt,pedestalSpots:S,pedestalGlowRings:D,envRenderTarget:n,updateCrane(q,R,ct,$,nt){if(G.visible=q,_t.visible=q,!q)return;G.position.x=R;const pt=Hs-.1,Dt=ct+.02,mt=Math.max(.15,pt-Dt-.08);yt.scale.set(1,mt,1),_t.position.set(R,Dt,0),_t.rotation.z=$,Wt.rotation.z=-.18-nt*.48,K.rotation.z=.18+nt*.48},update(q,R,ct){for(let nt=0;nt<S.length;nt++){const pt=nt<ct,Dt=nt===R&&ct<3,mt=ct>=3,L=mt?18:Dt?17:pt?13:4.5;S[nt].intensity+=(L-S[nt].intensity)*.08;const C=.45+.2*Math.sin(q*2.6+nt),H=mt?.65:Dt?C:pt?.45:.05;D[nt].emissiveIntensity+=(H-D[nt].emissiveIntensity)*.1}const $=Lt.attributes.position;for(let nt=0;nt<at;nt++)$.setXYZ(nt,Ct[nt*3]+Math.sin(q*.35+nt*1.1)*.35,Ct[nt*3+1]+Math.cos(q*.28+nt*.7)*.28,Ct[nt*3+2]+Math.sin(q*.22+nt*1.5)*.2);$.needsUpdate=!0}}}const nn=[{word:"Silo",letters:["S","i","l","o"],themeId:"silo",pedestalIndex:0,trayOrder:[2,0,3,1]},{word:"Traitors",letters:["T","r","a","i","t","o","r","s"],themeId:"traitors",pedestalIndex:1,trayOrder:[5,1,7,0,3,6,2,4]},{word:"TedLasso",letters:["T","e","d","L","a","s","s","o"],themeId:"tedlasso",pedestalIndex:2,trayOrder:[4,7,1,3,6,0,5,2]}],dx=-17.5,fx=-15.5,Xu=.048,Yu=44;function px(s){switch(s){case"i":case"l":return .86;case"t":case"r":return .96;case"s":case"e":case"a":case"o":return 1.02;case"d":case"L":return 1.06;case"S":case"T":default:return 1.1}}function mx(s){return s<=.88?"narrow":s<=1.02?"medium":"wide"}function gx(s,t,e,n,i){const o=Kd[e],{albedo:r,bump:a,albedoCanvas:l,bumpCanvas:c}=ax(s,o,i),h=new Bt({map:n.blockSideAlbedo,bumpMap:n.blockSideBump,bumpScale:.015,color:new Ft(o.woodTint[0]/255,o.woodTint[1]/255,o.woodTint[2]/255),roughness:.62,metalness:.04}),u=new Bt({map:r,bumpMap:a,bumpScale:.018,roughness:.48,metalness:.1,emissive:new Ft(o.glowHex),emissiveIntensity:0}),d=new be(t,mn,bl),f=new N(d,[h,h,h,h,u,u]);f.castShadow=!0,f.receiveShadow=!0;const p=new Bt({color:o.trimGold,roughness:.34,metalness:.82}),v=new N(new be(t+.008,.018,bl+.008),p);v.position.y=mn*.5-.014;const g=new N(new be(t+.008,.018,bl+.008),p);return g.position.y=-mn*.5+.014,f.add(v,g),{mesh:f,faceMat:u,albedoTex:r,bumpTex:a,albedoCanvas:l,bumpCanvas:c}}class vx{day=3;title="Word Tower Stage";scene;camera;sound;callbacks;textures;stage;activeWordIndex=0;phase="descrambling";completedWords=[];completedTowerGroups=[];allFaceEntries=[];selectedOrder=[];confirmedOrder=null;dropQueue=[];fullReverseOrder=[];scrambleFeedbackTimer=0;trayBlocks=[];stackedBlocks=[];fallingBlocks=[];activeBlock=null;hoveredBlock=null;liftProgress=0;liftStartPos=new P;swingPhase=0;swingCenterX=Mn[0];swingTargetY=2.6;claspOpen=0;settleTimer=0;toppleTimer=0;celebrateTimer=0;victoryRevealTimer=-1;stabilityRatio=0;leanDir=0;worstJointIndex=0;swayPhase=0;swayAmplitude=0;preToppleLean=0;preTopplePending=!1;preToppleJoint=0;preToppleDir=1;preToppleReason="";camPosGoal=new P;camTargetCur=new P(Mn[0],1.7,0);camTargetGoal=new P(Mn[0],1.7,0);userOrbitYaw=0;userOrbitPitch=0;userZoomOffset=0;draggingCam=!1;pointerDownX=0;pointerDownY=0;pointerMovedDist=0;interactive=!1;raycaster=new xa;pointerNdc=new ut;particles=[];dustGeo=new Me(.032,6,6);confettiGeo=new _e(.1,.15);constructor(t,e,n,i){this.sound=n,this.callbacks=i,this.scene=new $i,this.camera=new Je(Yu,t,.08,120),this.textures=cx(),this.stage=ux(this.scene,e,this.textures),this.setupWord(0,!1),this.computeCameraGoals(),this.camera.position.copy(this.camPosGoal),this.camTargetCur.copy(this.camTargetGoal),this.camera.lookAt(this.camTargetCur),typeof document<"u"&&"fonts"in document&&document.fonts.load('260px "Survivant"').then(()=>{this.refreshAllBlockFaceTextures()})}refreshAllBlockFaceTextures(){for(const t of this.allFaceEntries)Qd(t.albedoCanvas,t.bumpCanvas,t.letter,Kd[t.themeId],t.seed),t.albedoTex.needsUpdate=!0,t.bumpTex.needsUpdate=!0}getDefaultFov(){return Yu}getToneMappingExposure(){return 1.06}getPortalAnchorPose(){return this.computeCameraGoals(),{position:this.camPosGoal.clone(),target:this.camTargetGoal.clone()}}getSnapshot(){const t=nn[Math.min(this.activeWordIndex,nn.length-1)],e=this.confirmedOrder!==null||this.phase==="victory",n=this.selectedOrder.map(o=>{const r=this.trayBlocks.find(a=>a.id===o);return r?{blockId:r.id,letter:r.letter}:null}).filter(o=>o!==null),i=this.fullReverseOrder.map(o=>{const r=this.trayBlocks.find(h=>h.id===o),a=r?r.letter:"",l=this.stackedBlocks.some(h=>h.id===o),c=this.activeBlock?.id===o;return{id:o,letter:a,status:l?"placed":c?"active":"queued"}});return{phase:this.phase,wordIndex:this.activeWordIndex,totalWords:nn.length,wordLength:t.letters.length,revealedWord:e?t.word:null,completedWords:[...this.completedWords],selectedSlots:n,trayItems:this.trayBlocks.map(o=>{const r=this.selectedOrder.indexOf(o.id);return{id:o.id,letter:o.letter,orderNum:r>=0?r+1:null,placed:o.used,widthLabel:mx(o.width)}}),dropQueueItems:i,activeLetter:this.activeBlock?this.activeBlock.letter:null,stabilityRatio:this.stabilityRatio,leanDir:this.leanDir}}onEnterWorld(){this.sound.unlock(),this.resetCameraView(),typeof document<"u"&&"fonts"in document&&document.fonts.load('260px "Survivant"').then(()=>{this.refreshAllBlockFaceTextures()}),this.emitHudState()}onExitWorld(){this.draggingCam=!1,this.hoveredBlock=null}setInteractive(t){this.interactive=t,t||(this.draggingCam=!1,this.hoveredBlock=null)}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}resetCameraView(){this.userOrbitYaw=0,this.userOrbitPitch=0,this.userZoomOffset=0,this.computeCameraGoals()}restartCurrentWord(){if(this.phase==="victory"){this.restartAllWords();return}this.setupWord(this.activeWordIndex,!1),this.emitHudState()}restartStackingAfterTopple(){const t=this.confirmedOrder?[...this.confirmedOrder]:null;this.setupWord(this.activeWordIndex,t!==null,t??void 0),this.emitHudState()}restartAllWords(){for(const t of this.completedTowerGroups)this.disposeGroup(t),this.scene.remove(t);this.completedTowerGroups.length=0,this.allFaceEntries.length=0,this.completedWords=[],this.activeWordIndex=0,this.victoryRevealTimer=-1,this.clearParticles(),this.setupWord(0,!1),this.resetCameraView(),this.emitHudState()}pickBlockById(t){if(!this.interactive||this.phase!=="descrambling"||(this.sound.unlock(),!this.trayBlocks.find(o=>o.id===t)))return;const n=this.selectedOrder.indexOf(t);if(n>=0){this.selectedOrder.splice(n,1),this.sound.playBlockPick(),this.emitHudState();return}this.selectedOrder.push(t),this.sound.playBlockPick();const i=nn[this.activeWordIndex];this.selectedOrder.length>=i.letters.length?this.evaluateDescramble():this.emitHudState()}undoLastDescramble(){!this.interactive||this.phase!=="descrambling"||this.selectedOrder.length!==0&&(this.sound.unlock(),this.selectedOrder.pop(),this.sound.playBlockPick(),this.emitHudState())}clearDescramble(){!this.interactive||this.phase!=="descrambling"||this.selectedOrder.length!==0&&(this.sound.unlock(),this.selectedOrder=[],this.sound.playBlockRejected(),this.emitHudState())}evaluateDescramble(){const t=nn[this.activeWordIndex],e=this.selectedOrder.map(n=>this.trayBlocks.find(i=>i.id===n)?.letter??"").join("");if(e.toLowerCase()===t.word.toLowerCase())this.confirmedOrder=[...this.selectedOrder],this.fullReverseOrder=[...this.selectedOrder].reverse(),this.dropQueue=[...this.fullReverseOrder],this.phase="scramble-right",this.scrambleFeedbackTimer=.95,this.sound.playWordComplete(!1),this.callbacks.onToast?.(`"${t.word}" unscrambled! Stacking in reverse so it reads top-to-bottom!`),this.emitHudState();else{this.phase="scramble-wrong",this.scrambleFeedbackTimer=.72;for(const n of this.trayBlocks)n.settleSquash=1;this.sound.playBlockRejected(),this.callbacks.onToast?.(`"${e}" isn't it — try clicking the blocks in order again!`),this.emitHudState()}}launchNextQueuedBlock(){const t=this.dropQueue.shift();if(t===void 0)return;const e=this.trayBlocks.find(i=>i.id===t);if(!e)return;const n=nn[this.activeWordIndex];e.used=!0,this.activeBlock=e,this.hoveredBlock=null,this.callbacks.onCursorChange("pointer"),this.liftStartPos.copy(e.mesh.position),this.liftProgress=0,this.swingCenterX=Mn[n.pedestalIndex],this.swingTargetY=this.getStackTopY()+1.48,this.swingPhase=(Math.random()>.5?.55:-.55)+Math.PI*.5*(Math.random()>.5?1:-1),this.claspOpen=0,this.phase="lifting",this.sound.playBlockPick(),this.emitHudState()}dropActiveBlock(){!this.interactive||this.phase!=="swinging"||!this.activeBlock||(this.sound.unlock(),this.phase="dropping",this.activeBlock.vx=0,this.activeBlock.vy=-.35,this.activeBlock.vz=0,this.claspOpen=.35,this.sound.playCraneRelease(),this.emitHudState())}setupWord(t,e,n){this.clearActiveWordMeshes(),this.activeWordIndex=t,this.activeBlock=null,this.hoveredBlock=null,this.stabilityRatio=0,this.leanDir=0,this.worstJointIndex=0,this.swayAmplitude=0,this.preTopplePending=!1,this.preToppleLean=0,this.claspOpen=0,e&&n?(this.selectedOrder=[...n],this.confirmedOrder=[...n],this.fullReverseOrder=[...n].reverse(),this.dropQueue=[...this.fullReverseOrder]):(this.selectedOrder=[],this.confirmedOrder=null,this.fullReverseOrder=[],this.dropQueue=[]);const i=nn[t],o=Mn[i.pedestalIndex];this.stage.stagingRack.position.set(o,0,2.05),this.stage.stagingRack.visible=!0;const r=i.letters.length,a=r<=4?1.24:.68,l=r<=4?.72:.52;for(let c=0;c<r;c++){const h=i.trayOrder[c],u=i.letters[h],d=px(u),f=t*100+c*17+7,{mesh:p,faceMat:v,albedoTex:g,bumpTex:m,albedoCanvas:M,bumpCanvas:x}=gx(u,d,i.themeId,this.textures,f),y=o+(c-(r-1)*.5)*a,_=.2+mn*l*.5,T=2.05;p.position.set(y,_,T),p.scale.setScalar(l),p.rotation.set(-.24,0,0),p.userData.blockId=c,this.scene.add(p);const E={id:c,letter:u,charIndex:h,themeId:i.themeId,seed:f,width:d,mass:d*1.15,mesh:p,faceMat:v,albedoTex:g,bumpTex:m,albedoCanvas:M,bumpCanvas:x,trayPos:new P(y,_,T),used:!1,x:y,y:_,z:T,vx:0,vy:0,vz:0,rotX:0,rotY:0,rotZ:0,angVelX:0,angVelY:0,angVelZ:0,bounces:0,settleSquash:0};this.trayBlocks.push(E),this.allFaceEntries.push(E)}this.stage.updateCrane(!1,o,3,0,0),e&&this.dropQueue.length>0?this.launchNextQueuedBlock():this.phase="descrambling"}clearActiveWordMeshes(){for(const t of this.trayBlocks){this.scene.remove(t.mesh),this.disposeMesh(t.mesh);const e=this.allFaceEntries.indexOf(t);e>=0&&this.allFaceEntries.splice(e,1)}this.trayBlocks=[],this.stackedBlocks=[],this.fallingBlocks=[],this.activeBlock=null}getStackTopY(){return this.stackedBlocks.length===0?to:this.stackedBlocks[this.stackedBlocks.length-1].y+mn*.5}computeCameraGoals(){if(this.phase==="victory"){this.camTargetGoal.set(0,2.45,0);const c=13.4+this.userZoomOffset,h=this.userOrbitYaw,u=bt.clamp(.14+this.userOrbitPitch,-.05,.52);this.camPosGoal.set(this.camTargetGoal.x+Math.sin(h)*Math.cos(u)*c,this.camTargetGoal.y+Math.sin(u)*c,this.camTargetGoal.z+Math.cos(h)*Math.cos(u)*c);return}const t=nn[Math.min(this.activeWordIndex,nn.length-1)],e=Mn[t.pedestalIndex],n=this.stackedBlocks.length*mn,i=this.activeWordIndex>0?-.45:0,o=1.35+n*.56,r=6.2+n*.72+this.userZoomOffset;this.camTargetGoal.set(e+i,o,.25);const a=this.userOrbitYaw,l=bt.clamp(.17+this.userOrbitPitch,-.04,.48);this.camPosGoal.set(this.camTargetGoal.x+Math.sin(a)*Math.cos(l)*r,this.camTargetGoal.y+Math.sin(l)*r,this.camTargetGoal.z+Math.cos(a)*Math.cos(l)*r)}updatePointerNdc(t,e){const n=e.getBoundingClientRect();this.pointerNdc.x=(t.clientX-n.left)/n.width*2-1,this.pointerNdc.y=-((t.clientY-n.top)/n.height)*2+1}raycastTrayBlock(){if(this.phase!=="descrambling")return null;const t=this.trayBlocks.filter(i=>!i.used).map(i=>i.mesh);if(t.length===0)return null;this.raycaster.setFromCamera(this.pointerNdc,this.camera);const e=this.raycaster.intersectObjects(t,!1);if(e.length===0)return null;const n=e[0].object.userData.blockId;return n===void 0?null:this.trayBlocks.find(i=>i.id===n&&!i.used)??null}onPointerDown(t,e){!this.interactive||t.button!==0||(this.sound.unlock(),this.pointerDownX=t.clientX,this.pointerDownY=t.clientY,this.pointerMovedDist=0,this.draggingCam=!0,e.setPointerCapture(t.pointerId))}onPointerMove(t,e){if(this.interactive){if(this.updatePointerNdc(t,e),this.draggingCam){const n=t.clientX-this.pointerDownX,i=t.clientY-this.pointerDownY;this.pointerMovedDist+=Math.hypot(n,i),this.pointerDownX=t.clientX,this.pointerDownY=t.clientY,this.pointerMovedDist>6&&(this.userOrbitYaw=bt.clamp(this.userOrbitYaw-n*.0042,-.58,.58),this.userOrbitPitch=bt.clamp(this.userOrbitPitch+i*.0036,-.14,.34),this.callbacks.onCursorChange("grabbing"));return}if(this.phase==="descrambling"){const n=this.raycastTrayBlock();this.hoveredBlock=n,this.callbacks.onCursorChange(n?"pointer":"default")}else this.phase==="swinging"?this.callbacks.onCursorChange("pointer"):this.callbacks.onCursorChange("default")}}onPointerUp(t,e){if(this.draggingCam){if(this.draggingCam=!1,e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),this.pointerMovedDist<7&&this.interactive){if(this.updatePointerNdc(t,e),this.phase==="swinging")this.dropActiveBlock();else if(this.phase==="descrambling"){const n=this.raycastTrayBlock();n&&this.pickBlockById(n.id)}}this.callbacks.onCursorChange(this.phase==="swinging"?"pointer":"default")}}onWheel(t){this.interactive&&(this.userZoomOffset=bt.clamp(this.userZoomOffset+t.deltaY*.003,-2.2,4.2))}onKeyDown(t){if(this.interactive){if(this.sound.unlock(),t.code==="Space"){if(t.preventDefault(),t.repeat)return;this.phase==="swinging"?this.dropActiveBlock():this.phase==="toppling"&&this.toppleTimer>.65&&this.restartStackingAfterTopple();return}if(t.code==="Backspace"&&this.phase==="descrambling"&&!t.repeat){t.preventDefault(),this.undoLastDescramble();return}if(t.code==="KeyR"&&!t.repeat&&this.phase!=="descrambling"){this.resetCameraView(),this.callbacks.onToast?.("Camera view reset");return}if(this.phase==="descrambling"&&!t.repeat&&t.key.length===1&&/[a-zA-Z]/.test(t.key)){const e=t.key.toLowerCase(),n=this.trayBlocks.filter(o=>!this.selectedOrder.includes(o.id)),i=n.find(o=>o.letter===t.key)??n.find(o=>o.letter.toLowerCase()===e);i&&this.pickBlockById(i.id)}}}onWindowBlur(){this.draggingCam=!1}update(t,e){const n=Math.min(t,.04);this.computeCameraGoals();const i=Math.min(1,n*4.5);this.camera.position.lerp(this.camPosGoal,i),this.camTargetCur.lerp(this.camTargetGoal,i),this.camera.lookAt(this.camTargetCur);const r=this.trayBlocks.length<=4?.72:.52;for(const a of this.trayBlocks){if(a.used)continue;const l=(this.phase==="descrambling"||this.phase==="scramble-right"||this.phase==="scramble-wrong")&&this.selectedOrder.includes(a.id),c=this.hoveredBlock===a&&this.phase==="descrambling",h=a.trayPos.y+(this.phase==="scramble-right"?.2:l?.14:c?.09:0);a.mesh.position.y+=(h-a.mesh.position.y)*Math.min(1,n*14);const u=r*(l||c?1.1:1);a.mesh.scale.setScalar(a.mesh.scale.x+(u-a.mesh.scale.x)*Math.min(1,n*14));const d=this.phase==="scramble-right"?.65:this.phase==="scramble-wrong"?.08:l?.42:c?.25:0;a.faceMat.emissiveIntensity+=(d-a.faceMat.emissiveIntensity)*Math.min(1,n*12),a.settleSquash>0?(a.settleSquash=Math.max(0,a.settleSquash-n*3.8),a.mesh.position.x=a.trayPos.x+Math.sin(a.settleSquash*Math.PI*5)*.07*a.settleSquash):a.mesh.position.x=a.trayPos.x}this.phase==="scramble-wrong"?(this.scrambleFeedbackTimer-=n,this.scrambleFeedbackTimer<=0&&(this.selectedOrder=[],this.phase="descrambling",this.emitHudState())):this.phase==="scramble-right"?(this.scrambleFeedbackTimer-=n,this.scrambleFeedbackTimer<=0&&this.launchNextQueuedBlock()):this.phase==="lifting"&&this.activeBlock?this.stepLifting(n):this.phase==="swinging"&&this.activeBlock?this.stepSwinging(n):this.phase==="dropping"&&this.activeBlock?this.stepDropping(n):this.phase==="settling"?this.stepSettling(n):this.phase==="toppling"?this.stepToppling(n):this.phase==="word-celebrate"?this.stepWordCelebrate(n,e):this.phase==="victory"&&this.stepVictory(n,e),this.applyTowerSwayVisuals(n),this.stepFallingRigidBodies(n),this.updateParticles(n),this.stage.update(e,this.activeWordIndex,this.completedWords.length)}getSwingAmplitude(){return 1.46}getSwingFrequency(){return(this.activeWordIndex===0?1.55:this.activeWordIndex===1?1.78:1.94)+this.stackedBlocks.length*.075}stepLifting(t){const e=this.activeBlock;this.liftProgress=Math.min(1,this.liftProgress+t/.34);const n=1-Math.pow(1-this.liftProgress,3),i=this.swingCenterX+Math.sin(this.swingPhase)*this.getSwingAmplitude();e.x=bt.lerp(this.liftStartPos.x,i,n),e.y=bt.lerp(this.liftStartPos.y,this.swingTargetY,n),e.z=bt.lerp(this.liftStartPos.z,0,n),e.mesh.position.set(e.x,e.y,e.z),e.mesh.scale.setScalar(bt.lerp(e.mesh.scale.x,1,Math.min(1,t*14+n*.4))),e.mesh.rotation.set(bt.lerp(-.24,0,n),0,0),e.faceMat.emissiveIntensity=.14,this.stage.updateCrane(!0,e.x,e.y+mn*.5,0,this.claspOpen),this.liftProgress>=1&&(e.mesh.scale.setScalar(1),e.mesh.rotation.set(0,0,0),this.phase="swinging",this.emitHudState())}stepSwinging(t){const e=this.activeBlock,n=this.getSwingFrequency(),i=this.getSwingAmplitude();this.swingPhase+=t*n,e.x=this.swingCenterX+Math.sin(this.swingPhase)*i,e.y=this.swingTargetY+Math.cos(this.swingPhase*2)*.035,e.z=0;const o=Math.cos(this.swingPhase)*i*n;e.rotZ=-o*.042,e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.set(0,0,e.rotZ),this.stage.updateCrane(!0,e.x,e.y+mn*.5,e.rotZ,this.claspOpen)}stepDropping(t){const e=this.activeBlock;e.vy+=dx*t,e.y+=e.vy*t,e.rotZ*=Math.max(0,1-t*12),e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.set(0,0,e.rotZ),this.claspOpen=Math.min(1,this.claspOpen+t*10),this.stage.updateCrane(!0,e.x,this.swingTargetY+mn*.5+.14,0,this.claspOpen);const n=nn[this.activeWordIndex],i=Mn[n.pedestalIndex],o=this.getStackTopY();if(e.y-mn*.5<=o){const r=this.stackedBlocks.length===0?i:this.stackedBlocks[this.stackedBlocks.length-1].x,a=this.stackedBlocks.length===0?Go:this.stackedBlocks[this.stackedBlocks.length-1].width,l=e.x-r,c=Math.abs(l),h=(e.width+a)*.5-.025;if(c>=h){e.angVelZ=-(Math.sign(l)||1)*1.35,e.angVelX=(Math.random()-.5)*.9,this.launchMissedBlock(e,`"${e.letter}" missed the stack!`);return}const u=a*.5-Xu;if(c>u){const f=Math.sign(l)||1,p=(c-u)/Math.max(.15,e.width*.5);e.y=o+mn*.5,e.vx=f*(1.25+p*1.9),e.vy=.85+p*.5,e.vz=(Math.random()-.5)*.45,e.angVelZ=-f*(3.6+p*4.8),e.angVelX=(Math.random()-.5)*1.5,e.angVelY=(Math.random()-.5)*1.2,this.sound.playBlockTipOff(),this.spawnWoodDust(e.x-f*e.width*.35,o+.02,0,10),this.launchMissedBlock(e,`"${e.letter}" was too far off-center and tipped off!`);return}e.y=o+mn*.5,e.vy=0,e.rotZ=0,e.settleSquash=1,e.faceMat.emissiveIntensity=0,e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.set(0,0,0),this.stackedBlocks.push(e),this.activeBlock=null,this.stage.updateCrane(!1,e.x,this.swingTargetY,0,0),this.sound.playBlockLand(this.stackedBlocks.length,n.letters.length),this.spawnWoodDust(e.x,o+.01,0,12);const d=this.evaluateTowerStability(i);this.stabilityRatio=d.maxRatio,this.leanDir=d.worstSign,this.worstJointIndex=d.worstJoint,this.swayAmplitude=Math.min(.14,.016+d.maxRatio*.075),this.swayPhase=0,d.topples?(this.preTopplePending=!0,this.preToppleLean=0,this.preToppleJoint=d.worstJoint,this.preToppleDir=d.worstSign===0?1:d.worstSign,this.preToppleReason="The tower became too unstable and toppled!",this.phase="settling",this.settleTimer=.34,this.sound.playWoodCreak()):(this.preTopplePending=!1,this.phase="settling",this.settleTimer=.38),this.emitHudState()}}evaluateTowerStability(t){let e=0,n=0,i=0;const o=this.stackedBlocks.length;for(let r=0;r<o;r++){let a=0,l=0;for(let g=r;g<o;g++){const m=this.stackedBlocks[g];a+=m.mass,l+=m.mass*m.x}const c=l/a,h=r===0?t:this.stackedBlocks[r-1].x,u=r===0?Go:this.stackedBlocks[r-1].width,d=o-r,f=1+Math.max(0,d-2)*.055,p=Math.max(.24,u*.5-Xu),v=Math.abs(c-h)/p*f;v>e&&(e=v,n=r,i=c>=h?1:-1)}return{maxRatio:Math.min(1.25,e),worstJoint:n,worstSign:i,topples:e>=.96}}launchMissedBlock(t,e){this.activeBlock=null,this.fallingBlocks.push(t),this.stage.updateCrane(!1,t.x,this.swingTargetY,0,0),this.phase="toppling",this.toppleTimer=0,this.callbacks.onTowerToppled?.(nn[this.activeWordIndex].word,e),this.emitHudState()}triggerFullTowerCollapse(){const t=nn[this.activeWordIndex],e=Mn[t.pedestalIndex],n=this.preToppleJoint,i=this.preToppleDir,o=n===0?e:this.stackedBlocks[n-1].x,r=n===0?Go:this.stackedBlocks[n-1].width,a=o+i*(r*.5),l=n===0?to:this.stackedBlocks[n-1].y+mn*.5,c=this.stackedBlocks.splice(n);for(let h=0;h<c.length;h++){const u=c[h],d=Math.max(.25,u.y-l),f=u.x-a,p=-i*(1.85+Math.min(2.2,h*.32));u.vx=-p*d+i*(.45+h*.16),u.vy=p*f+.35+h*.08,u.vz=(Math.random()-.5)*(.65+h*.14),u.angVelZ=p*(1.15+Math.random()*.45),u.angVelX=(Math.random()-.5)*2.4,u.angVelY=(Math.random()-.5)*1.9,this.fallingBlocks.push(u)}this.sound.playTowerTopple(c.length),this.phase="toppling",this.toppleTimer=0,this.preTopplePending=!1,this.callbacks.onTowerToppled?.(t.word,this.preToppleReason),this.emitHudState()}stepSettling(t){if(this.settleTimer-=t,this.preTopplePending){this.preToppleLean+=t*.85,this.settleTimer<=0&&this.triggerFullTowerCollapse();return}if(this.settleTimer<=0){const e=nn[this.activeWordIndex];if(this.dropQueue.length===0){this.phase="word-celebrate",this.celebrateTimer=0;const n=this.activeWordIndex>=nn.length-1;this.sound.playWordComplete(n),this.spawnWordCelebrationConfetti(Mn[e.pedestalIndex],this.getStackTopY(),n?85:44),this.callbacks.onWordCompleted?.(e.word,this.activeWordIndex,n),this.emitHudState()}else this.launchNextQueuedBlock()}}stepToppling(t){this.toppleTimer+=t,this.toppleTimer>=1.85&&this.restartStackingAfterTopple()}stepWordCelebrate(t,e){this.celebrateTimer+=t;const n=this.stackedBlocks.length;for(let i=0;i<n;i++){const o=this.stackedBlocks[i],r=n-1-i,a=this.celebrateTimer*4.5-r*.45,l=a>0?.35+Math.max(0,Math.sin(Math.min(Math.PI,a))*.85):.08;o.faceMat.emissiveIntensity=l+Math.sin(e*5+i)*.08}if(this.celebrateTimer>=2.25){this.freezeCompletedWordTower();const i=nn[this.activeWordIndex];this.completedWords.push(i.word),this.activeWordIndex>=nn.length-1?(this.phase="victory",this.stage.stagingRack.visible=!1,this.victoryRevealTimer=1.05,this.sound.playAllWordsWin(),this.spawnWordCelebrationConfetti(0,4.4,95),this.emitHudState()):(this.setupWord(this.activeWordIndex+1,!1),this.emitHudState())}}stepVictory(t,e){for(let n=0;n<this.completedTowerGroups.length;n++)this.completedTowerGroups[n].children.forEach((o,r)=>{const l=o.material;Array.isArray(l)&&l[4]&&(l[4].emissiveIntensity=.24+.14*Math.sin(e*2.8+n*1.4+r*.45))});this.victoryRevealTimer>=0&&(this.victoryRevealTimer-=t,this.victoryRevealTimer<0&&(this.callbacks.onCompleted?.(),this.callbacks.onAllWordsCompleted?.()))}freezeCompletedWordTower(){const t=new ee;for(const e of this.stackedBlocks)e.mesh.position.set(e.x,e.y,0),e.mesh.rotation.set(0,0,0),e.mesh.scale.setScalar(1),e.faceMat.emissiveIntensity=.26,this.scene.remove(e.mesh),t.add(e.mesh);this.scene.add(t),this.completedTowerGroups.push(t),this.trayBlocks=[],this.stackedBlocks=[],this.fallingBlocks=[],this.activeBlock=null}applyTowerSwayVisuals(t){if(this.stackedBlocks.length===0)return;const e=nn[Math.min(this.activeWordIndex,nn.length-1)],n=Mn[e.pedestalIndex];this.swayPhase+=t*(4.6+this.stabilityRatio*2.8),this.swayAmplitude*=Math.max(0,1-t*1.75);const i=this.stabilityRatio>.38?-this.leanDir*Math.pow((this.stabilityRatio-.38)/.62,1.5)*.065:0,o=this.preTopplePending?-this.preToppleDir*this.preToppleLean*.42:0,r=i+Math.sin(this.swayPhase)*this.swayAmplitude+o,a=this.preTopplePending?this.preToppleJoint:this.worstJointIndex,l=a===0?n:this.stackedBlocks[a-1].x,c=a===0?to:this.stackedBlocks[a-1].y+mn*.5;for(let h=0;h<this.stackedBlocks.length;h++){const u=this.stackedBlocks[h];if(u.settleSquash>0){u.settleSquash=Math.max(0,u.settleSquash-t*6.5);const d=Math.sin(u.settleSquash*Math.PI)*.06;u.mesh.scale.set(1+d*.5,1-d,1+d*.5)}else u.mesh.scale.setScalar(1);if(h>=a&&Math.abs(r)>4e-4){const d=u.x-l,f=u.y-c,p=Math.cos(r),v=Math.sin(r);u.mesh.position.set(l+d*p-f*v,c+d*v+f*p,u.z),u.mesh.rotation.set(0,0,r)}else u.mesh.position.set(u.x,u.y,u.z),u.mesh.rotation.set(0,0,0)}}stepFallingRigidBodies(t){for(const e of this.fallingBlocks){e.vy+=fx*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.rotX+=e.angVelX*t,e.rotY+=e.angVelY*t,e.rotZ+=e.angVelZ*t;const i=Math.abs(Math.cos(e.rotZ))*(mn*.5)+Math.abs(Math.sin(e.rotZ))*(e.width*.5);if(e.y<=i){e.y=i;const o=Math.abs(e.vy);o>.7&&e.bounces<3?(e.bounces++,e.vy=o*.32,e.vx*=.68,e.vz*=.68,e.angVelZ*=.62,e.angVelX*=.55,e.angVelY*=.55,this.sound.playFloorWoodClatter(Math.min(1,o/6.5)),this.spawnWoodDust(e.x,.03,e.z,Math.min(10,Math.round(o*1.4)))):(e.vy=0,e.vx*=Math.max(0,1-t*5.5),e.vz*=Math.max(0,1-t*5.5),e.angVelX*=Math.max(0,1-t*7),e.angVelY*=Math.max(0,1-t*7),e.angVelZ*=Math.max(0,1-t*7))}e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.set(e.rotX,e.rotY,e.rotZ)}}spawnWoodDust(t,e,n,i){for(let o=0;o<i;o++){const r=new ke({color:o%2===0?"#e8cfa0":"#c9a972",transparent:!0,opacity:.72}),a=new N(this.dustGeo,r);a.scale.setScalar(.45+Math.random()*.75),a.position.set(t+(Math.random()-.5)*.42,e,n+(Math.random()-.5)*.35),this.scene.add(a);const l=Math.random()*Math.PI*2,c=.35+Math.random()*.95;this.particles.push({mesh:a,vel:new P(Math.cos(l)*c,.45+Math.random()*.9,Math.sin(l)*c),rotVel:new P(Math.random()*4,Math.random()*4,Math.random()*4),life:0,maxLife:.45+Math.random()*.35,gravity:3.4})}}spawnWordCelebrationConfetti(t,e,n){const i=["#ffd166","#ff9f1c","#3ec799","#5ca0ff","#ff758f","#fff3c4"];for(let o=0;o<n;o++){const r=new ke({color:i[o%i.length],side:xe,transparent:!0,opacity:.95}),a=new N(this.confettiGeo,r);a.position.set(t+(Math.random()-.5)*3.8,e+.4+Math.random()*1.8,(Math.random()-.5)*1.8),this.scene.add(a),this.particles.push({mesh:a,vel:new P((Math.random()-.5)*3.2,1.8+Math.random()*2.8,(Math.random()-.5)*2),rotVel:new P((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),life:0,maxLife:2.2+Math.random()*1.6,gravity:1.8})}}updateParticles(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life+=t,n.life>=n.maxLife){this.scene.remove(n.mesh),n.mesh.material.dispose(),this.particles.splice(e,1);continue}n.vel.y-=n.gravity*t,n.vel.x*=Math.max(0,1-t*.85),n.vel.z*=Math.max(0,1-t*.85),n.mesh.position.addScaledVector(n.vel,t),n.mesh.rotation.x+=n.rotVel.x*t,n.mesh.rotation.y+=n.rotVel.y*t,n.mesh.rotation.z+=n.rotVel.z*t;const i=n.mesh.material,o=n.life/n.maxLife;i.opacity=o>.65?Math.max(0,1-(o-.65)/.35):.92}}clearParticles(){for(const t of this.particles)this.scene.remove(t.mesh),t.mesh.material.dispose();this.particles.length=0}disposeMesh(t){t.geometry.dispose();const e=Array.isArray(t.material)?t.material:[t.material],n=new Set;for(const i of e)n.has(i)||(n.add(i),i.dispose());for(const i of t.children)i instanceof N&&(i.geometry.dispose(),i.material.dispose())}disposeGroup(t){for(const e of t.children)e instanceof N&&this.disposeMesh(e)}emitHudState(){this.callbacks.onStateChange?.(this.getSnapshot())}}class yx{ctx=null;noiseBuffer=null;muted=!1;lastTickTime=0;lastRustleTime=0;lastFootstepTime=0;footstepParity=!1;jungleActive=!1;jungleMasterGain=null;jungleNodes=[];birdTimerId=null;beachActive=!1;beachMasterGain=null;beachNodes=[];unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.createNoiseBuffer()}this.ctx.state==="suspended"?this.ctx.resume().then(()=>{this.jungleActive&&!this.jungleMasterGain&&this.startJungleAmbience(),this.beachActive&&!this.beachMasterGain&&this.startBeachAmbience()}).catch(()=>{}):(this.jungleActive&&!this.jungleMasterGain&&this.startJungleAmbience(),this.beachActive&&!this.beachMasterGain&&this.startBeachAmbience())}isMuted(){return this.muted}toggleMute(){if(this.muted=!this.muted,this.jungleMasterGain&&this.ctx){const t=this.ctx.currentTime;this.jungleMasterGain.gain.cancelScheduledValues(t),this.jungleMasterGain.gain.setTargetAtTime(this.muted?1e-4:.9,t,.14)}if(this.beachMasterGain&&this.ctx){const t=this.ctx.currentTime;this.beachMasterGain.gain.cancelScheduledValues(t),this.beachMasterGain.gain.setTargetAtTime(this.muted?1e-4:.85,t,.14)}return this.muted}createNoiseBuffer(){if(!this.ctx)return;const t=this.ctx.sampleRate*2,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);let i=0;for(let o=0;o<t;o++){const r=Math.random()*2-1;i=(i+.08*r)/1.08,n[o]=r*.65+i*1.4}this.noiseBuffer=e}ready(){return this.muted||!this.ctx||!this.noiseBuffer||this.ctx.state!=="running"?null:this.ctx}playPerforationSnap(t=.7){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime;if(n-this.lastTickTime<.022)return;this.lastTickTime=n;const i=Math.max(.2,Math.min(1.2,t)),o=e.createBufferSource();o.buffer=this.noiseBuffer;const r=Math.random()*1.4,a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1600+Math.random()*1900,n),a.frequency.exponentialRampToValueAtTime(900+Math.random()*500,n+.045),a.Q.setValueAtTime(1.8+Math.random()*1.4,n);const l=e.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(650,n);const c=e.createGain(),h=.24*i;c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(h,n+.003),c.gain.exponentialRampToValueAtTime(1e-4,n+.032+Math.random()*.024),o.connect(l),l.connect(a),a.connect(c),c.connect(e.destination),o.start(n,r,.07);const u=e.createOscillator();u.type="triangle",u.frequency.setValueAtTime(240+Math.random()*110,n),u.frequency.exponentialRampToValueAtTime(95,n+.022);const d=e.createGain();d.gain.setValueAtTime(.055*i,n),d.gain.exponentialRampToValueAtTime(1e-4,n+.025),u.connect(d),d.connect(e.destination),u.start(n),u.stop(n+.028)}playPaperRustle(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime;if(n-this.lastRustleTime<.055)return;this.lastRustleTime=n;const i=Math.min(1,Math.max(.08,t)),o=e.createBufferSource();o.buffer=this.noiseBuffer;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(950+i*1700+Math.random()*450,n),r.Q.setValueAtTime(1.1,n);const a=e.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.08*i,n+.015),a.gain.exponentialRampToValueAtTime(1e-4,n+.09),o.connect(r),r.connect(a),a.connect(e.destination),o.start(n,Math.random()*1.5,.11)}playFlapCompleteRip(){const t=this.ready();if(!t||!this.noiseBuffer)return;const e=t.currentTime;for(let i=0;i<4;i++){const o=e+i*.028,r=t.createBufferSource();r.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1400+i*420,o),a.Q.setValueAtTime(1.5,o);const l=t.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(.18*(1-i*.12),o+.005),l.gain.exponentialRampToValueAtTime(1e-4,o+.06),r.connect(a),a.connect(l),l.connect(t.destination),r.start(o,Math.random()*1.2,.08)}[523.25,659.25,783.99].forEach((i,o)=>{const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(i,e+.08+o*.045);const a=t.createGain();a.gain.setValueAtTime(1e-4,e+.08+o*.045),a.gain.linearRampToValueAtTime(.045,e+.13+o*.045),a.gain.exponentialRampToValueAtTime(1e-4,e+.95+o*.08),r.connect(a),a.connect(t.destination),r.start(e+.08+o*.045),r.stop(e+1.15)})}playCornerHover(){const t=this.ready();if(!t||!this.noiseBuffer)return;const e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuffer;const i=t.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1250,e),i.Q.setValueAtTime(2,e);const o=t.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.032,e+.012),o.gain.exponentialRampToValueAtTime(1e-4,e+.055),n.connect(i),i.connect(o),o.connect(t.destination),n.start(e,Math.random()*1.2,.07)}playPortalWhoosh(t=!0){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const o=e.createBiquadFilter();o.type="bandpass",o.Q.setValueAtTime(.85,n),t?(o.frequency.setValueAtTime(220,n),o.frequency.exponentialRampToValueAtTime(1450,n+.55),o.frequency.exponentialRampToValueAtTime(340,n+1.15)):(o.frequency.setValueAtTime(1100,n),o.frequency.exponentialRampToValueAtTime(260,n+.85));const r=e.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.14,n+.32),r.gain.exponentialRampToValueAtTime(1e-4,n+1.15),i.connect(o),o.connect(r),r.connect(e.destination),i.start(n,.1,1.25);const a=e.createOscillator();a.type="sine",a.frequency.setValueAtTime(t?146.83:293.66,n),a.frequency.exponentialRampToValueAtTime(t?293.66:164.81,n+.85);const l=e.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.065,n+.25),l.gain.exponentialRampToValueAtTime(1e-4,n+1.05),a.connect(l),l.connect(e.destination),a.start(n),a.stop(n+1.1)}playPiecePickup(){const t=this.ready();if(!t)return;const e=t.currentTime,n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(340,e),n.frequency.exponentialRampToValueAtTime(520,e+.045);const i=t.createGain();i.gain.setValueAtTime(.06,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.055),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.06)}playPieceRotate(){const t=this.ready();if(!t)return;const e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(620,e),n.frequency.exponentialRampToValueAtTime(440,e+.028);const i=t.createGain();i.gain.setValueAtTime(.035,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.035),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.04)}playPieceSnap(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(2200,n),o.Q.setValueAtTime(2.2,n);const r=e.createGain();r.gain.setValueAtTime(.18,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.032),i.connect(o),o.connect(r),r.connect(e.destination),i.start(n,Math.random()*1.2,.05);const a=e.createOscillator();a.type="triangle",a.frequency.setValueAtTime(195,n),a.frequency.exponentialRampToValueAtTime(92,n+.065);const l=e.createGain();l.gain.setValueAtTime(.14,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.075),a.connect(l),l.connect(e.destination),a.start(n),a.stop(n+.08);const c=[392,440,493.88,587.33,659.25,783.99,880],h=c[Math.min(c.length-1,Math.floor(t*c.length))],u=e.createOscillator();u.type="sine",u.frequency.setValueAtTime(h,n+.015);const d=e.createGain();d.gain.setValueAtTime(1e-4,n+.015),d.gain.linearRampToValueAtTime(.06,n+.025),d.gain.exponentialRampToValueAtTime(1e-4,n+.34),u.connect(d),d.connect(e.destination),u.start(n+.015),u.stop(n+.38)}playPieceReturn(){const t=this.ready();if(!t)return;const e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(220,e),n.frequency.exponentialRampToValueAtTime(118,e+.06);const i=t.createGain();i.gain.setValueAtTime(.05,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.07),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.08)}playPuzzleComplete(){const t=this.ready();if(!t)return;const e=t.currentTime;[293.66,369.99,440,554.37,587.33,659.25,880].forEach((i,o)=>{const r=e+o*.095,a=t.createOscillator();a.type=o<2?"triangle":"sine",a.frequency.setValueAtTime(i,r);const l=t.createOscillator();l.type="sine",l.frequency.setValueAtTime(i*2,r);const c=t.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(.075,r+.045),c.gain.exponentialRampToValueAtTime(1e-4,r+2.4);const h=t.createGain();h.gain.setValueAtTime(1e-4,r),h.gain.linearRampToValueAtTime(.018,r+.04),h.gain.exponentialRampToValueAtTime(1e-4,r+1.2),a.connect(c),c.connect(t.destination),l.connect(h),h.connect(t.destination),a.start(r),a.stop(r+2.5),l.start(r),l.stop(r+1.3)})}startJungleAmbience(){if(this.jungleActive=!0,!this.ctx||!this.noiseBuffer||this.ctx.state!=="running"||this.jungleMasterGain)return;const t=this.ctx,e=t.currentTime,n=t.createGain();n.gain.setValueAtTime(1e-4,e),n.gain.setTargetAtTime(this.muted?1e-4:.9,e,.45),n.connect(t.destination),this.jungleMasterGain=n;const i=t.createBufferSource();i.buffer=this.noiseBuffer,i.loop=!0;const o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(420,e),o.Q.setValueAtTime(.7,e);const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(.14,e);const a=t.createGain();a.gain.setValueAtTime(175,e),r.connect(a),a.connect(o.frequency);const l=t.createGain();l.gain.setValueAtTime(.028,e),i.connect(o),o.connect(l),l.connect(n);const c=t.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0;const h=t.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(290,e);const u=t.createGain();u.gain.setValueAtTime(.022,e),c.connect(h),h.connect(u),u.connect(n),i.start(e,0),r.start(e),c.start(e,.7),this.jungleNodes=[i,r,c,o,a,l,h,u],this.scheduleDistantBird()}scheduleDistantBird(){if(this.birdTimerId!==null&&(window.clearTimeout(this.birdTimerId),this.birdTimerId=null),!this.jungleActive)return;const t=3400+Math.random()*5400;this.birdTimerId=window.setTimeout(()=>{this.birdTimerId=null,this.jungleActive&&(this.playDistantTropicalBird(),this.scheduleDistantBird())},t)}playDistantTropicalBird(){const t=this.ready();if(!t||!this.jungleMasterGain)return;const e=t.currentTime,n=1350+Math.random()*900,i=Math.random()>.45?2:3;for(let o=0;o<i;o++){const r=e+o*(.14+Math.random()*.05),a=t.createOscillator();a.type="sine",a.frequency.setValueAtTime(n*(1+o*.14),r),a.frequency.exponentialRampToValueAtTime(n*(1.28+Math.random()*.18),r+.075),a.frequency.exponentialRampToValueAtTime(n*.96,r+.14);const l=t.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.011,r+.022),l.gain.exponentialRampToValueAtTime(1e-4,r+.16),a.connect(l),l.connect(this.jungleMasterGain),a.start(r),a.stop(r+.18)}}stopJungleAmbience(){this.jungleActive=!1,this.birdTimerId!==null&&(window.clearTimeout(this.birdTimerId),this.birdTimerId=null);const t=this.jungleMasterGain,e=this.jungleNodes;if(this.jungleMasterGain=null,this.jungleNodes=[],!t||!this.ctx)return;const n=this.ctx.currentTime;t.gain.cancelScheduledValues(n),t.gain.setTargetAtTime(1e-4,n,.16),window.setTimeout(()=>{for(const i of e)try{"stop"in i&&typeof i.stop=="function"&&i.stop(),i.disconnect()}catch{}try{t.disconnect()}catch{}},650)}playJungleFootstep(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime;if(n-this.lastFootstepTime<.24)return;this.lastFootstepTime=n,this.footstepParity=!this.footstepParity;const i=this.footstepParity?1.07:.94,o=e.createBufferSource();o.buffer=this.noiseBuffer;const r=e.createBiquadFilter();r.type="bandpass";const a=e.createGain();t==="water"?(r.frequency.setValueAtTime(1150*i,n),r.frequency.exponentialRampToValueAtTime(480,n+.11),r.Q.setValueAtTime(1.1,n),a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.048,n+.015),a.gain.exponentialRampToValueAtTime(1e-4,n+.13)):t==="path"?(r.frequency.setValueAtTime(620*i,n),r.Q.setValueAtTime(1.4,n),a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.036,n+.01),a.gain.exponentialRampToValueAtTime(1e-4,n+.085)):(r.frequency.setValueAtTime(980*i,n),r.Q.setValueAtTime(.95,n),a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.03,n+.018),a.gain.exponentialRampToValueAtTime(1e-4,n+.11)),o.connect(r),r.connect(a),a.connect(e.destination),o.start(n,Math.random()*1.4,.15)}playVegetableFound(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1750,n),o.Q.setValueAtTime(1.2,n);const r=e.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.11,n+.015),r.gain.exponentialRampToValueAtTime(1e-4,n+.14),i.connect(o),o.connect(r),r.connect(e.destination),i.start(n,Math.random()*1.2,.16);const a=[392,440,493.88,587.33,659.25],l=a[Math.max(0,Math.min(a.length-1,t-1))];[l,l*1.25,l*1.5].forEach((h,u)=>{const d=n+.02+u*.065,f=e.createOscillator();f.type=u===0?"triangle":"sine",f.frequency.setValueAtTime(h,d);const p=e.createGain();p.gain.setValueAtTime(1e-4,d),p.gain.linearRampToValueAtTime(.072-u*.012,d+.015),p.gain.exponentialRampToValueAtTime(1e-4,d+.65),f.connect(p),p.connect(e.destination),f.start(d),f.stop(d+.7)})}playBreezeHint(){const t=this.ready();if(!t||!this.noiseBuffer)return;const e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuffer;const i=t.createBiquadFilter();i.type="bandpass",i.Q.setValueAtTime(2.6,e),i.frequency.setValueAtTime(620,e),i.frequency.exponentialRampToValueAtTime(1680,e+.45),i.frequency.exponentialRampToValueAtTime(760,e+1.05);const o=t.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.065,e+.24),o.gain.exponentialRampToValueAtTime(1e-4,e+1.15),n.connect(i),i.connect(o),o.connect(t.destination),n.start(e,.2,1.2),[587.33,739.99,880].forEach((a,l)=>{const c=e+l*.08,h=t.createOscillator();h.type="sine",h.frequency.setValueAtTime(a,c);const u=t.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(.032,c+.04),u.gain.exponentialRampToValueAtTime(1e-4,c+.75),h.connect(u),u.connect(t.destination),h.start(c),h.stop(c+.8)})}playJungleComplete(){const t=this.ready();if(!t)return;const e=t.currentTime;[392,493.88,587.33,739.99,783.99,880,987.77,1174.66].forEach((i,o)=>{const r=e+o*.085,a=t.createOscillator();a.type=o<3?"triangle":"sine",a.frequency.setValueAtTime(i,r);const l=t.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.068,r+.03),l.gain.exponentialRampToValueAtTime(1e-4,r+2.2),a.connect(l),l.connect(t.destination),a.start(r),a.stop(r+2.3)})}startBeachAmbience(){if(this.beachActive=!0,!this.ctx||!this.noiseBuffer||this.ctx.state!=="running"||this.beachMasterGain)return;const t=this.ctx,e=t.currentTime,n=t.createGain();n.gain.setValueAtTime(1e-4,e),n.gain.setTargetAtTime(this.muted?1e-4:.85,e,.45),n.connect(t.destination),this.beachMasterGain=n;const i=t.createBufferSource();i.buffer=this.noiseBuffer,i.loop=!0;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(340,e),o.Q.setValueAtTime(.6,e);const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(.16,e);const a=t.createGain();a.gain.setValueAtTime(190,e),r.connect(a),a.connect(o.frequency);const l=t.createGain();l.gain.setValueAtTime(.036,e),i.connect(o),o.connect(l),l.connect(n);const c=t.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(720,e),h.Q.setValueAtTime(.85,e);const u=t.createGain();u.gain.setValueAtTime(.015,e),c.connect(h),h.connect(u),u.connect(n),i.start(e,0),r.start(e),c.start(e,.8),this.beachNodes=[i,r,c,o,a,l,h,u]}stopBeachAmbience(){this.beachActive=!1;const t=this.beachMasterGain,e=this.beachNodes;if(this.beachMasterGain=null,this.beachNodes=[],!t||!this.ctx)return;const n=this.ctx.currentTime;t.gain.cancelScheduledValues(n),t.gain.setTargetAtTime(1e-4,n,.16),window.setTimeout(()=>{for(const i of e)try{"stop"in i&&typeof i.stop=="function"&&i.stop(),i.disconnect()}catch{}try{t.disconnect()}catch{}},650)}playBalanceStartCue(){const t=this.ready();if(!t)return;const e=t.currentTime;[520,680].forEach((i,o)=>{const r=e+o*.085,a=t.createOscillator();a.type="triangle",a.frequency.setValueAtTime(i,r),a.frequency.exponentialRampToValueAtTime(i*.82,r+.075);const l=t.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.085,r+.008),l.gain.exponentialRampToValueAtTime(1e-4,r+.11),a.connect(l),l.connect(t.destination),a.start(r),a.stop(r+.12)})}playWoodBallRoll(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(240+t*280,n),o.Q.setValueAtTime(2.6,n);const r=e.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.032*Math.max(.15,t),n+.04),r.gain.exponentialRampToValueAtTime(1e-4,n+.22),i.connect(o),o.connect(r),r.connect(e.destination),i.start(n,Math.random()*1.3,.24)}playOceanGust(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const o=e.createBiquadFilter();o.type="bandpass",o.Q.setValueAtTime(1.4,n),o.frequency.setValueAtTime(380,n),o.frequency.exponentialRampToValueAtTime(920,n+.65),o.frequency.exponentialRampToValueAtTime(420,n+1.5);const r=e.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.042*Math.min(1,t),n+.55),r.gain.exponentialRampToValueAtTime(1e-4,n+1.6),i.connect(o),o.connect(r),r.connect(e.destination),i.start(n,Math.random()*.4,1.65)}playBallDropOff(){const t=this.ready();if(!t)return;const e=t.currentTime,n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(320,e),n.frequency.exponentialRampToValueAtTime(118,e+.14);const i=t.createGain();i.gain.setValueAtTime(.12,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.16),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.18)}playBallSandThud(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime,i=Math.max(.2,Math.min(1,t)),o=e.createOscillator();o.type="sine",o.frequency.setValueAtTime(115,n),o.frequency.exponentialRampToValueAtTime(48,n+.09);const r=e.createGain();r.gain.setValueAtTime(.14*i,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.11),o.connect(r),r.connect(e.destination),o.start(n),o.stop(n+.12);const a=e.createBufferSource();a.buffer=this.noiseBuffer;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(860,n);const c=e.createGain();c.gain.setValueAtTime(.09*i,n),c.gain.exponentialRampToValueAtTime(1e-4,n+.12),a.connect(l),l.connect(c),c.connect(e.destination),a.start(n,Math.random()*1.2,.14)}playBalanceMilestone(){const t=this.ready();if(!t)return;const e=t.currentTime;[392,493.88,587.33,783.99,987.77].forEach((i,o)=>{const r=e+o*.07,a=t.createOscillator();a.type=o<2?"triangle":"sine",a.frequency.setValueAtTime(i,r);const l=t.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.08,r+.02),l.gain.exponentialRampToValueAtTime(1e-4,r+1.35),a.connect(l),l.connect(t.destination),a.start(r),a.stop(r+1.4)})}playBalancePrize(){const t=this.ready();if(!t)return;const e=t.currentTime;[349.23,440,523.25,659.25,698.46,783.99,1046.5].forEach((i,o)=>{const r=e+o*.095,a=t.createOscillator();a.type=o<2?"triangle":"sine",a.frequency.setValueAtTime(i,r);const l=t.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.068,r+.04),l.gain.exponentialRampToValueAtTime(1e-4,r+2.4),a.connect(l),l.connect(t.destination),a.start(r),a.stop(r+2.5)})}playBlockPick(){const t=this.ready();if(!t)return;const e=t.currentTime,n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(360,e),n.frequency.exponentialRampToValueAtTime(580,e+.055);const i=t.createGain();i.gain.setValueAtTime(.075,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.07),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.075)}playBlockRejected(){const t=this.ready();if(!t)return;const e=t.currentTime;for(let n=0;n<2;n++){const i=e+n*.07,o=t.createOscillator();o.type="sine",o.frequency.setValueAtTime(190-n*32,i),o.frequency.exponentialRampToValueAtTime(110,i+.055);const r=t.createGain();r.gain.setValueAtTime(.07,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.06),o.connect(r),r.connect(t.destination),o.start(i),o.stop(i+.065)}}playCraneRelease(){const t=this.ready();if(!t||!this.noiseBuffer)return;const e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(1480,e),n.frequency.exponentialRampToValueAtTime(720,e+.032);const i=t.createGain();i.gain.setValueAtTime(.055,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.038),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.04);const o=t.createBufferSource();o.buffer=this.noiseBuffer;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(980,e),r.frequency.exponentialRampToValueAtTime(420,e+.14);const a=t.createGain();a.gain.setValueAtTime(.045,e),a.gain.exponentialRampToValueAtTime(1e-4,e+.15),o.connect(r),r.connect(a),a.connect(t.destination),o.start(e,Math.random()*1.1,.16)}playBlockLand(t,e){const n=this.ready();if(!n||!this.noiseBuffer)return;const i=n.currentTime,o=n.createOscillator();o.type="triangle",o.frequency.setValueAtTime(185,i),o.frequency.exponentialRampToValueAtTime(78,i+.085);const r=n.createGain();r.gain.setValueAtTime(.16,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.1),o.connect(r),r.connect(n.destination),o.start(i),o.stop(i+.11);const a=n.createBufferSource();a.buffer=this.noiseBuffer;const l=n.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(1650,i),l.Q.setValueAtTime(2,i);const c=n.createGain();c.gain.setValueAtTime(.15,i),c.gain.exponentialRampToValueAtTime(1e-4,i+.045),a.connect(l),l.connect(c),c.connect(n.destination),a.start(i,Math.random()*1.2,.06);const h=[329.63,392,440,493.88,587.33,659.25,783.99,880],u=(t-1)/Math.max(1,e-1),d=h[Math.min(h.length-1,Math.round(u*(h.length-1)))],f=n.createOscillator();f.type="sine",f.frequency.setValueAtTime(d,i+.015);const p=n.createGain();p.gain.setValueAtTime(1e-4,i+.015),p.gain.linearRampToValueAtTime(.062,i+.025),p.gain.exponentialRampToValueAtTime(1e-4,i+.36),f.connect(p),p.connect(n.destination),f.start(i+.015),f.stop(i+.4)}playBlockTipOff(){const t=this.ready();if(!t)return;const e=t.currentTime,n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(290,e),n.frequency.exponentialRampToValueAtTime(125,e+.12);const i=t.createGain();i.gain.setValueAtTime(.13,e),i.gain.exponentialRampToValueAtTime(1e-4,e+.14),n.connect(i),i.connect(t.destination),n.start(e),n.stop(e+.15)}playWoodCreak(){const t=this.ready();if(!t)return;const e=t.currentTime,n=t.createOscillator();n.type="sawtooth",n.frequency.setValueAtTime(145,e),n.frequency.exponentialRampToValueAtTime(92,e+.28);const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(420,e);const o=t.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.055,e+.05),o.gain.exponentialRampToValueAtTime(1e-4,e+.3),n.connect(i),i.connect(o),o.connect(t.destination),n.start(e),n.stop(e+.32)}playTowerTopple(t){const e=this.ready();if(!e)return;const n=e.currentTime,i=Math.min(5,Math.max(2,t));for(let o=0;o<i;o++){const r=n+o*.065,a=e.createOscillator();a.type="triangle",a.frequency.setValueAtTime(220-o*18+Math.random()*45,r),a.frequency.exponentialRampToValueAtTime(72,r+.09);const l=e.createGain();l.gain.setValueAtTime(.095,r),l.gain.exponentialRampToValueAtTime(1e-4,r+.11),a.connect(l),l.connect(e.destination),a.start(r),a.stop(r+.12)}}playFloorWoodClatter(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime,i=Math.max(.2,Math.min(1,t)),o=e.createOscillator();o.type="triangle",o.frequency.setValueAtTime(160+Math.random()*55,n),o.frequency.exponentialRampToValueAtTime(64,n+.075);const r=e.createGain();r.gain.setValueAtTime(.12*i,n),r.gain.exponentialRampToValueAtTime(1e-4,n+.09),o.connect(r),r.connect(e.destination),o.start(n),o.stop(n+.095);const a=e.createBufferSource();a.buffer=this.noiseBuffer;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(1280+Math.random()*420,n);const c=e.createGain();c.gain.setValueAtTime(.09*i,n),c.gain.exponentialRampToValueAtTime(1e-4,n+.05),a.connect(l),l.connect(c),c.connect(e.destination),a.start(n,Math.random()*1.2,.06)}playWordComplete(t){const e=this.ready();if(!e)return;const n=e.currentTime;(t?[392,493.88,587.33,783.99,987.77,1174.66]:[392,493.88,587.33,783.99]).forEach((o,r)=>{const a=n+r*.075,l=e.createOscillator();l.type=r<2?"triangle":"sine",l.frequency.setValueAtTime(o,a);const c=e.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(.075,a+.02),c.gain.exponentialRampToValueAtTime(1e-4,a+1.3),l.connect(c),c.connect(e.destination),l.start(a),l.stop(a+1.35)})}playAllWordsWin(){const t=this.ready();if(!t)return;const e=t.currentTime;[261.63,329.63,392,493.88,523.25,659.25,783.99,1046.5].forEach((i,o)=>{const r=e+o*.085,a=t.createOscillator();a.type=o<3?"triangle":"sine",a.frequency.setValueAtTime(i,r);const l=t.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.072,r+.035),l.gain.exponentialRampToValueAtTime(1e-4,r+2.5),a.connect(l),l.connect(t.destination),a.start(r),a.stop(r+2.6)})}}const qu="http://www.w3.org/2000/svg";function Be(s,t="0 0 24 24"){const e=document.createElementNS(qu,"svg");e.setAttribute("viewBox",t),e.setAttribute("fill","none"),e.setAttribute("stroke","currentColor"),e.setAttribute("stroke-width","2"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("aria-hidden","true");for(const n of s){const i=document.createElementNS(qu,"path");i.setAttribute("d",n),e.appendChild(i)}return e}function X(s,t,e){const n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}class xx{portalFlash;calendarLeftGroup;calendarRightGroup;puzzleLeftGroup;puzzleRightGroup;jungleLeftGroup;jungleRightGroup;balanceLeftGroup;balanceRightGroup;stackLeftGroup;stackRightGroup;progressCountEl;jungleCountEl;jungleDotsRow;balanceTimerPill;balanceTimerEl;balanceBestEl;balanceMilestoneBanner;balanceControlStrip;balanceBallMarker;balanceWindBadge;keyBadgeW;keyBadgeS;keyBadgeUp;keyBadgeDown;balanceReadyCard;balanceFailCard;balanceFailStats;balancePrizeCard;balancePrizeSub;stackWordLabelEl;stackStabilityPill;stackStabilityEl;stackWordBanner;stackWordBannerText;stackPickerDock;stackPickerPrompt;stackSlotsWrap;stackSlotsRow;stackUndoBtn;stackClearBtn;stackPickerRow;stackQueueRow;stackDropBtn;stackVictoryCard;stackPickCb;guideBtn;rotateBtn;muteButtons=[];swatchBtns=new Map;reticleWrap;reticleDot;reticlePrompt;reticlePromptName;reticlePromptKey;hintBar;toastEl;revealCard;jungleRevealCard;previewCard;previewTitle;previewDesc;toastTimeout=null;milestoneTimeout=null;stackBannerTimeout=null;mode="calendar";calendarHintDismissed=!1;puzzleHintDismissed=!1;junglePointerLocked=!1;jungleHasTarget=!1;constructor(t,e){this.stackPickCb=e.onStackPickBlock,this.portalFlash=X("div"),this.portalFlash.id="portal-flash",document.body.appendChild(this.portalFlash);const n=X("div","hud-row");this.calendarLeftGroup=X("div","hud-group");const i=X("div","hud-brand");i.appendChild(X("span","hud-brand-dot")),i.appendChild(X("span","hud-brand-title","Advent Portals")),this.calendarLeftGroup.appendChild(i),this.calendarRightGroup=X("div","hud-group");const o=X("button","hud-pill hud-btn");o.type="button",o.title="Re-seal all torn paper flaps",o.appendChild(Be(["M3 12a9 9 0 1 0 3-6.7L3 8","M3 3v5h5"])),o.appendChild(X("span","hud-btn-label-sm","Re-seal Flaps")),o.addEventListener("click",()=>e.onResealFlaps());const r=this.createMuteButton(e);this.calendarRightGroup.append(o,r),this.puzzleLeftGroup=X("div","hud-group hidden hud-overlay-left");const a=X("button","hud-pill hud-btn");a.type="button",a.appendChild(Be(["M19 12H5","M12 19l-7-7 7-7"])),a.appendChild(X("span",void 0,"Calendar")),a.addEventListener("click",()=>e.onBackToCalendar());const l=X("div","hud-pill");l.appendChild(Be(["M12 2c.5 4.2-3 6.2-3 10a5 5 0 0 0 10 0c0-2.7-1.4-4.7-3-6.5-.3 1.8-1.4 2.7-2.2 2.7 1-2.5.4-4.7-1.8-6.2z"])),this.progressCountEl=X("span","hud-progress-count","0 / 22"),l.appendChild(this.progressCountEl),this.puzzleLeftGroup.append(a,l),this.puzzleRightGroup=X("div","hud-group hidden hud-overlay-right");const c=X("div","swatch-group");c.title="Switch flame colorway";const h=[{id:"classic",cls:"swatch-classic",label:"Classic Red & Orange flame"},{id:"lavender",cls:"swatch-lavender",label:"Lavender & Purple flame"},{id:"amber",cls:"swatch-amber",label:"Amber & Yellow flame"}];for(const et of h){const ft=X("button",`swatch-btn ${et.cls}${et.id==="classic"?" active":""}`);ft.type="button",ft.title=et.label,ft.setAttribute("aria-label",et.label),ft.addEventListener("click",()=>{this.setActiveSwatch(et.id),e.onColorwayChange(et.id)}),this.swatchBtns.set(et.id,ft),c.appendChild(ft)}this.guideBtn=X("button","hud-pill hud-btn active"),this.guideBtn.type="button",this.guideBtn.title="Toggle silhouette outline guide",this.guideBtn.appendChild(Be(["M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z","M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"])),this.guideBtn.appendChild(X("span","hud-btn-label-sm","Guide")),this.guideBtn.addEventListener("click",()=>{const et=e.onToggleGuide();this.guideBtn.classList.toggle("active",et)}),this.rotateBtn=X("button","hud-pill hud-btn"),this.rotateBtn.type="button",this.rotateBtn.title="Challenge mode: scramble piece rotation (Q/E or scroll while holding)",this.rotateBtn.appendChild(Be(["M21 12a9 9 0 1 1-2.64-6.36","M21 3v6h-6"])),this.rotateBtn.appendChild(X("span","hud-btn-label-sm","Twist")),this.rotateBtn.addEventListener("click",()=>{const et=e.onToggleRotateMode();this.rotateBtn.classList.toggle("active",et),et&&this.showToast("Twist Challenge on — hold a piece & press Q/E or scroll to rotate")});const u=X("button","hud-pill hud-btn");u.type="button",u.title="Highlight next piece (H)",u.appendChild(Be(["M12 2l2.1 6.4L20.5 10l-6.4 1.6L12 18l-2.1-6.4L3.5 10l6.4-1.6L12 2z"])),u.appendChild(X("span","hud-btn-label-sm","Hint")),u.addEventListener("click",()=>e.onHint());const d=X("button","hud-pill hud-btn hud-btn-icon");d.type="button",d.title="Reset camera view (R)",d.setAttribute("aria-label","Reset camera view"),d.appendChild(Be(["M15 3h6v6","M9 21H3v-6","M21 3l-7 7","M3 21l7-7"])),d.addEventListener("click",()=>e.onResetView());const f=X("button","hud-pill hud-btn hud-btn-icon");f.type="button",f.title="Shuffle & restart puzzle",f.setAttribute("aria-label","Reset puzzle"),f.appendChild(Be(["M3 12a9 9 0 1 0 3-6.7L3 8","M3 3v5h5"])),f.addEventListener("click",()=>{this.hideRevealCard(),e.onResetPuzzle()});const p=this.createMuteButton(e);this.puzzleRightGroup.append(c,this.guideBtn,this.rotateBtn,u,d,f,p),this.jungleLeftGroup=X("div","hud-group hidden hud-overlay-left");const v=X("button","hud-pill hud-btn hud-pill-jungle");v.type="button",v.appendChild(Be(["M19 12H5","M12 19l-7-7 7-7"])),v.appendChild(X("span",void 0,"Calendar")),v.addEventListener("click",()=>e.onBackToCalendar());const g=X("div","hud-pill hud-pill-jungle");g.title="Hidden vegetables found across the Fiji jungle",g.appendChild(Be(["M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z","M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"])),this.jungleCountEl=X("span","hud-progress-count","0 / 5"),this.jungleDotsRow=X("div","veg-dots-row"),g.append(this.jungleCountEl,this.jungleDotsRow),this.jungleLeftGroup.append(v,g),this.jungleRightGroup=X("div","hud-group hidden hud-overlay-right");const m=X("button","hud-pill hud-btn hud-pill-jungle");m.type="button",m.title="Send a golden breeze toward the nearest hidden vegetable (H)",m.appendChild(Be(["M9.59 4.59A2 2 0 1 1 11 8H2","M12.59 19.41A2 2 0 1 0 14 16H2","M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2"])),m.appendChild(X("span","hud-btn-label-sm","Breeze Hint")),m.addEventListener("click",()=>e.onJungleHint());const M=X("button","hud-pill hud-btn hud-btn-icon hud-pill-jungle");M.type="button",M.title="Return to sunlit glade (R)",M.setAttribute("aria-label","Return to sunlit glade"),M.appendChild(Be(["M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z","M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"])),M.addEventListener("click",()=>e.onJungleResetView());const x=X("button","hud-pill hud-btn hud-btn-icon hud-pill-jungle");x.type="button",x.title="Re-hide all 5 vegetables",x.setAttribute("aria-label","Re-hide vegetables"),x.appendChild(Be(["M3 12a9 9 0 1 0 3-6.7L3 8","M3 3v5h5"])),x.addEventListener("click",()=>{this.hideJungleRevealCard(),e.onJungleResetGame()});const y=this.createMuteButton(e);y.classList.add("hud-pill-jungle"),this.jungleRightGroup.append(m,M,x,y),this.balanceLeftGroup=X("div","hud-group hidden hud-overlay-left");const _=X("button","hud-pill hud-btn hud-pill-balance");_.type="button",_.appendChild(Be(["M19 12H5","M12 19l-7-7 7-7"])),_.appendChild(X("span",void 0,"Calendar")),_.addEventListener("click",()=>e.onBackToCalendar()),this.balanceTimerPill=X("div","hud-pill hud-pill-balance balance-timer-pill"),this.balanceTimerPill.appendChild(Be(["M12 6v6l4 2","M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"])),this.balanceTimerEl=X("span","hud-progress-count","0.0s / 30.0s"),this.balanceTimerPill.appendChild(this.balanceTimerEl);const T=X("div","hud-pill hud-pill-balance");T.title="Best balance streak this session",T.appendChild(Be(["M6 9H4.5a2.5 2.5 0 0 1 0-5H6","M18 9h1.5a2.5 2.5 0 0 0 0-5H18","M4 22h16","M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22","M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22","M18 2H6v7a6 6 0 0 0 12 0V2z"])),this.balanceBestEl=X("span","hud-progress-count","Best 0.0s"),T.appendChild(this.balanceBestEl),this.balanceLeftGroup.append(_,this.balanceTimerPill,T),this.balanceRightGroup=X("div","hud-group hidden hud-overlay-right");const E=X("button","hud-pill hud-btn hud-btn-icon hud-pill-balance");E.type="button",E.title="Reset camera view (R)",E.setAttribute("aria-label","Reset camera view"),E.appendChild(Be(["M15 3h6v6","M9 21H3v-6","M21 3l-7 7","M3 21l7-7"])),E.addEventListener("click",()=>{E.blur(),e.onBalanceResetView()});const A=X("button","hud-pill hud-btn hud-pill-balance");A.type="button",A.title="Restart balance round",A.appendChild(Be(["M3 12a9 9 0 1 0 3-6.7L3 8","M3 3v5h5"])),A.appendChild(X("span","hud-btn-label-sm","Restart")),A.addEventListener("click",()=>{A.blur(),this.hideBalanceOverlays(),e.onBalanceReset()});const b=this.createMuteButton(e);b.classList.add("hud-pill-balance"),this.balanceRightGroup.append(E,A,b),this.stackLeftGroup=X("div","hud-group hidden hud-overlay-left");const S=X("button","hud-pill hud-btn hud-pill-stack");S.type="button",S.appendChild(Be(["M19 12H5","M12 19l-7-7 7-7"])),S.appendChild(X("span",void 0,"Calendar")),S.addEventListener("click",()=>e.onBackToCalendar());const D=X("div","hud-pill hud-pill-stack");D.appendChild(Be(["M4 18h16","M6 14h12","M8 10h8","M10 6h4"])),this.stackWordLabelEl=X("span","hud-progress-count","Word 1 / 3 · Silo"),D.appendChild(this.stackWordLabelEl),this.stackStabilityPill=X("div","hud-pill hud-pill-stack stack-stability-pill"),this.stackStabilityPill.appendChild(Be(["M12 3v18","M5 12h14","M5 12l2 4H3l2-4z","M19 12l2 4h-4l2-4z"])),this.stackStabilityEl=X("span",void 0,"Steady"),this.stackStabilityPill.appendChild(this.stackStabilityEl),this.stackLeftGroup.append(S,D,this.stackStabilityPill),this.stackRightGroup=X("div","hud-group hidden hud-overlay-right");const F=X("button","hud-pill hud-btn hud-btn-icon hud-pill-stack");F.type="button",F.title="Reset camera view (R)",F.setAttribute("aria-label","Reset camera view"),F.appendChild(Be(["M15 3h6v6","M9 21H3v-6","M21 3l-7 7","M3 21l7-7"])),F.addEventListener("click",()=>{F.blur(),e.onStackResetView()});const k=X("button","hud-pill hud-btn hud-pill-stack");k.type="button",k.title="Restart current word tower",k.appendChild(Be(["M3 12a9 9 0 1 0 3-6.7L3 8","M3 3v5h5"])),k.appendChild(X("span","hud-btn-label-sm","Restart Word")),k.addEventListener("click",()=>{k.blur(),this.hideStackOverlays(),e.onStackRestartWord()});const G=this.createMuteButton(e);G.classList.add("hud-pill-stack"),this.stackRightGroup.append(F,k,G);const Y=X("div","hud-slot");Y.append(this.calendarLeftGroup,this.puzzleLeftGroup,this.jungleLeftGroup,this.balanceLeftGroup,this.stackLeftGroup);const j=X("div","hud-slot");j.append(this.calendarRightGroup,this.puzzleRightGroup,this.jungleRightGroup,this.balanceRightGroup,this.stackRightGroup),n.append(Y,j),this.stackWordBanner=X("div","balance-milestone-banner stack-word-banner hidden"),this.stackWordBanner.appendChild(X("span","balance-milestone-star","✦")),this.stackWordBannerText=X("span","balance-milestone-text","Word Complete!"),this.stackWordBanner.appendChild(this.stackWordBannerText),this.stackWordBanner.appendChild(X("span","balance-milestone-star","✦")),this.balanceMilestoneBanner=X("div","balance-milestone-banner hidden"),this.balanceMilestoneBanner.appendChild(X("span","balance-milestone-star","✦")),this.balanceMilestoneBanner.appendChild(X("span","balance-milestone-text","Mission Accomplished, now see how long you can go")),this.balanceMilestoneBanner.appendChild(X("span","balance-milestone-star","✦")),this.reticleWrap=X("div","jungle-reticle-wrap hidden"),this.reticleDot=X("div","jungle-reticle-dot"),this.reticlePrompt=X("div","jungle-reticle-prompt hidden"),this.reticlePromptKey=X("span","jungle-prompt-key","Click / E"),this.reticlePromptName=X("span","jungle-prompt-name","Pick up"),this.reticlePrompt.append(this.reticlePromptKey,this.reticlePromptName),this.reticleWrap.append(this.reticleDot,this.reticlePrompt),this.toastEl=X("div","hud-toast hidden");const ot=X("div","hud-bottom");this.previewCard=X("div","portal-preview-card hidden"),this.previewTitle=X("h2","portal-preview-title","Day 5 Portal"),this.previewDesc=X("p","portal-preview-desc","This portal world is being crafted soon.");const Q=X("button","hud-pill hud-btn","Keep Exploring");Q.type="button",Q.addEventListener("click",()=>{this.hideMysteryPreview(),e.onDismissPreview()}),this.previewCard.append(this.previewTitle,this.previewDesc,Q),this.revealCard=X("div","reveal-card hidden"),this.revealCard.appendChild(X("div","reveal-kicker","✦  Day 1 Secret Message Revealed  ✦")),this.revealCard.appendChild(X("h1","reveal-message","let's make a game together!"));const yt=X("div","reveal-actions"),_t=X("button","hud-pill hud-btn hud-btn-primary","Inspect in 3D");_t.type="button",_t.addEventListener("click",()=>this.hideRevealCard());const Mt=X("button","hud-pill hud-btn","Play Again");Mt.type="button",Mt.addEventListener("click",()=>{this.hideRevealCard(),e.onResetPuzzle()});const Rt=X("button","hud-pill hud-btn","← Back to Calendar");Rt.type="button",Rt.addEventListener("click",()=>{this.hideRevealCard(),e.onBackToCalendar()}),yt.append(_t,Mt,Rt),this.revealCard.appendChild(yt),this.jungleRevealCard=X("div","reveal-card reveal-card-jungle hidden"),this.jungleRevealCard.appendChild(X("div","reveal-kicker reveal-kicker-jungle","✦  All 5 Jungle Vegetables Found  ✦")),this.jungleRevealCard.appendChild(X("h1","reveal-message reveal-message-jungle","Let's make vegetal potage!")),this.jungleRevealCard.appendChild(X("p","reveal-submessage-jungle","(Like from the tokyo boat)"));const Wt=X("div","reveal-veg-tags"),K=[["carrot","Carrot"],["pumpkin","Kabocha"],["turnip","Turnip"],["tomato","Tomato"],["leek","Leek"]];for(const[et,ft]of K){const ht=X("span","reveal-veg-chip");ht.appendChild(X("span",`veg-dot veg-dot-${et} found`)),ht.appendChild(document.createTextNode(ft)),Wt.appendChild(ht)}this.jungleRevealCard.appendChild(Wt);const dt=X("div","reveal-actions"),V=X("button","hud-pill hud-btn hud-btn-jungle-primary","Keep Exploring");V.type="button",V.addEventListener("click",()=>this.hideJungleRevealCard());const J=X("button","hud-pill hud-btn hud-pill-jungle","Play Again");J.type="button",J.addEventListener("click",()=>{this.hideJungleRevealCard(),e.onJungleResetGame()});const at=X("button","hud-pill hud-btn hud-pill-jungle","← Back to Calendar");at.type="button",at.addEventListener("click",()=>{this.hideJungleRevealCard(),e.onBackToCalendar()}),dt.append(V,J,at),this.jungleRevealCard.appendChild(dt),this.balanceReadyCard=X("div","balance-card balance-ready-card hidden"),this.balanceReadyCard.appendChild(X("div","reveal-kicker balance-kicker","✦  Day 5 · Two-Player Survivor Challenge  ✦")),this.balanceReadyCard.appendChild(X("h2","balance-card-title","Foot-Balance Beam Relay")),this.balanceReadyCard.appendChild(X("p","balance-card-desc","Balance the ball together using only your feet. Both feet drift naturally — gently counter-adjust for 30 seconds to earn your prize."));const xt=X("button","hud-pill hud-btn hud-btn-balance-primary","Start Challenge (Space)");xt.type="button",xt.addEventListener("click",()=>{xt.blur(),this.balanceReadyCard.classList.add("hidden"),e.onBalanceStart()}),this.balanceReadyCard.appendChild(xt),this.balanceFailCard=X("div","balance-card balance-fail-card hidden"),this.balanceFailCard.appendChild(X("div","reveal-kicker balance-kicker-fail","The Ball Slipped Off!")),this.balanceFailStats=X("p","balance-card-desc","Balanced for 0.0s / 30.0s");const Ct=X("div","reveal-actions"),Lt=X("button","hud-pill hud-btn hud-btn-balance-primary","Try Again (Space)");Lt.type="button",Lt.addEventListener("click",()=>{Lt.blur(),this.hideBalanceOverlays(),e.onBalanceStart()});const it=X("button","hud-pill hud-btn hud-pill-balance","← Calendar");it.type="button",it.addEventListener("click",()=>{this.hideBalanceOverlays(),e.onBackToCalendar()}),Ct.append(Lt,it),this.balanceFailCard.append(this.balanceFailStats,Ct),this.balancePrizeCard=X("div","reveal-card reveal-card-balance-prize hidden"),this.balancePrizeCard.appendChild(X("div","reveal-kicker reveal-kicker-prize","✦  Congratulations  ✦")),this.balancePrizeCard.appendChild(X("h1","reveal-message reveal-message-prize","You've completed the Challenge")),this.balancePrizeCard.appendChild(X("p","reveal-prize-body","Let's read a steamy romance novel together in bed ;)")),this.balancePrizeSub=X("p","reveal-submessage-prize","Balanced together for 30.0 seconds!"),this.balancePrizeCard.appendChild(this.balancePrizeSub);const q=X("div","reveal-actions"),R=X("button","hud-pill hud-btn hud-btn-prize-primary","Play Again");R.type="button",R.addEventListener("click",()=>{R.blur(),this.hideBalanceOverlays(),e.onBalanceReset()});const ct=X("button","hud-pill hud-btn hud-pill-balance","← Back to Calendar");ct.type="button",ct.addEventListener("click",()=>{this.hideBalanceOverlays(),e.onBackToCalendar()}),q.append(R,ct),this.balancePrizeCard.appendChild(q),this.balanceControlStrip=X("div","balance-control-strip hidden");const $=X("div","balance-player-pill balance-p1");$.appendChild(X("span","balance-player-dot balance-dot-p1")),$.appendChild(X("span","balance-player-name","P1 Left")),this.keyBadgeW=X("span","balance-keycap","W ↑"),this.keyBadgeS=X("span","balance-keycap","S ↓"),$.append(this.keyBadgeW,this.keyBadgeS);const nt=X("div","balance-gauge-wrap"),pt=X("div","balance-gauge-track");pt.appendChild(X("div","balance-gauge-danger balance-danger-l")),pt.appendChild(X("div","balance-gauge-center")),pt.appendChild(X("div","balance-gauge-danger balance-danger-r")),this.balanceBallMarker=X("div","balance-ball-marker"),pt.appendChild(this.balanceBallMarker),this.balanceWindBadge=X("span","balance-wind-badge hidden","Sea Breeze"),nt.append(pt,this.balanceWindBadge);const Dt=X("div","balance-player-pill balance-p2");this.keyBadgeUp=X("span","balance-keycap","↑"),this.keyBadgeDown=X("span","balance-keycap","↓"),Dt.append(this.keyBadgeUp,this.keyBadgeDown),Dt.appendChild(X("span","balance-player-name","P2 Right")),Dt.appendChild(X("span","balance-player-dot balance-dot-p2")),this.balanceControlStrip.append($,nt,Dt),this.stackPickerDock=X("div","stack-picker-dock hidden"),this.stackPickerPrompt=X("div","stack-picker-prompt","Click all blocks in order to unscramble the word"),this.stackSlotsWrap=X("div","stack-slots-wrap"),this.stackSlotsRow=X("div","stack-slots-row"),this.stackUndoBtn=X("button","stack-slot-clear hidden","Undo"),this.stackUndoBtn.type="button",this.stackUndoBtn.addEventListener("click",()=>{this.stackUndoBtn.blur(),e.onStackUndoDescramble()}),this.stackClearBtn=X("button","stack-slot-clear hidden","Clear"),this.stackClearBtn.type="button",this.stackClearBtn.addEventListener("click",()=>{this.stackClearBtn.blur(),e.onStackClearDescramble()}),this.stackSlotsWrap.append(this.stackSlotsRow,this.stackUndoBtn,this.stackClearBtn),this.stackPickerRow=X("div","stack-picker-row"),this.stackQueueRow=X("div","stack-queue-row hidden"),this.stackDropBtn=X("button","hud-pill hud-btn hud-btn-stack-drop hidden","Drop Block (Space / Click)"),this.stackDropBtn.type="button",this.stackDropBtn.addEventListener("click",()=>{this.stackDropBtn.blur(),e.onStackDrop()}),this.stackPickerDock.append(this.stackPickerPrompt,this.stackSlotsWrap,this.stackPickerRow,this.stackQueueRow,this.stackDropBtn),this.stackVictoryCard=X("div","reveal-card reveal-card-stack-win hidden"),this.stackVictoryCard.appendChild(X("div","reveal-kicker reveal-kicker-stack","✦  Silo · Traitors · TedLasso  ✦")),this.stackVictoryCard.appendChild(X("h1","reveal-message reveal-message-stack-win","You win!")),this.stackVictoryCard.appendChild(X("p","reveal-stack-body","I have torrented all our shows and uploaded them to Drive so we can also watch them in bed"));const mt=X("div","reveal-actions"),L=X("button","hud-pill hud-btn hud-btn-stack-primary","Admire Towers in 3D");L.type="button",L.addEventListener("click",()=>{L.blur(),this.stackVictoryCard.classList.add("hidden")});const C=X("button","hud-pill hud-btn hud-pill-stack","Play Again");C.type="button",C.addEventListener("click",()=>{C.blur(),this.hideStackOverlays(),e.onStackRestartAll()});const H=X("button","hud-pill hud-btn hud-pill-stack","← Back to Calendar");H.type="button",H.addEventListener("click",()=>{this.hideStackOverlays(),e.onBackToCalendar()}),mt.append(L,C,H),this.stackVictoryCard.appendChild(mt),this.hintBar=X("div","hud-hint"),this.setCalendarHintText(),ot.append(this.previewCard,this.revealCard,this.jungleRevealCard,this.balanceReadyCard,this.balanceFailCard,this.balanceControlStrip,this.stackPickerDock,this.hintBar),t.replaceChildren(n,this.balanceMilestoneBanner,this.stackWordBanner,this.balancePrizeCard,this.stackVictoryCard,this.reticleWrap,this.toastEl,ot)}createMuteButton(t){const e=X("button","hud-pill hud-btn hud-btn-icon");return e.type="button",e.title="Toggle sound effects",e.setAttribute("aria-label","Toggle sound effects"),this.renderSpeakerIcon(e,!1),this.muteButtons.push(e),e.addEventListener("click",()=>{const n=t.onToggleMute();for(const i of this.muteButtons)this.renderSpeakerIcon(i,n)}),e}renderSpeakerIcon(t,e){t.replaceChildren(Be(e?["M11 5L6 9H2v6h4l5 4V5z","M23 9l-6 6","M17 9l6 6"]:["M11 5L6 9H2v6h4l5 4V5z","M15.54 8.46a5 5 0 0 1 0 7.07","M19.07 4.93a10 10 0 0 1 0 14.14"]))}setActiveSwatch(t){for(const[e,n]of this.swatchBtns)n.classList.toggle("active",e===t)}setCalendarHintText(){this.hintBar.replaceChildren(),this.hintBar.appendChild(document.createTextNode("Grab & drag a flap to ")),this.hintBar.appendChild(X("strong",void 0,"tear it open")),this.hintBar.appendChild(document.createTextNode(" · Explore ")),this.hintBar.appendChild(X("strong",void 0,"Day 1")),this.hintBar.appendChild(document.createTextNode(", ")),this.hintBar.appendChild(X("strong",void 0,"Day 3")),this.hintBar.appendChild(document.createTextNode(", ")),this.hintBar.appendChild(X("strong",void 0,"Day 5")),this.hintBar.appendChild(document.createTextNode(", or ")),this.hintBar.appendChild(X("strong",void 0,"Day 7"))}setPuzzleHintText(){this.hintBar.replaceChildren(),this.hintBar.appendChild(X("strong",void 0,"Drag pieces")),this.hintBar.appendChild(document.createTextNode(" onto the stand · ")),this.hintBar.appendChild(X("strong",void 0,"Drag sky")),this.hintBar.appendChild(document.createTextNode(" to orbit in 3D · ")),this.hintBar.appendChild(X("strong",void 0,"Scroll")),this.hintBar.appendChild(document.createTextNode(" to zoom"))}setJungleHintText(){this.hintBar.replaceChildren(),this.junglePointerLocked?(this.hintBar.appendChild(X("strong",void 0,"WASD / Arrows")),this.hintBar.appendChild(document.createTextNode(" walk · ")),this.hintBar.appendChild(X("strong",void 0,"Shift")),this.hintBar.appendChild(document.createTextNode(" sprint · ")),this.hintBar.appendChild(X("strong",void 0,"C")),this.hintBar.appendChild(document.createTextNode(" crouch · ")),this.hintBar.appendChild(X("strong",void 0,"H")),this.hintBar.appendChild(document.createTextNode(" breeze hint · ")),this.hintBar.appendChild(X("strong",void 0,"Esc")),this.hintBar.appendChild(document.createTextNode(" cursor"))):(this.hintBar.appendChild(X("strong",void 0,"Click jungle")),this.hintBar.appendChild(document.createTextNode(" to look freely (or drag) · ")),this.hintBar.appendChild(X("strong",void 0,"WASD / Arrows")),this.hintBar.appendChild(document.createTextNode(" to walk · Find ")),this.hintBar.appendChild(X("strong",void 0,"5 hidden vegetables")))}updateReticleVisibility(){const t=this.mode==="jungle"&&(this.junglePointerLocked||this.jungleHasTarget);this.reticleWrap.classList.toggle("hidden",!t),this.reticleDot.classList.toggle("hidden",!this.junglePointerLocked),this.reticleDot.classList.toggle("active",this.jungleHasTarget)}setMode(t){this.mode=t;const e=t==="calendar",n=t==="puzzle",i=t==="jungle",o=t==="balance",r=t==="stack";this.calendarLeftGroup.classList.toggle("hidden",!e),this.calendarRightGroup.classList.toggle("hidden",!e),this.puzzleLeftGroup.classList.toggle("hidden",!n),this.puzzleRightGroup.classList.toggle("hidden",!n),this.jungleLeftGroup.classList.toggle("hidden",!i),this.jungleRightGroup.classList.toggle("hidden",!i),this.balanceLeftGroup.classList.toggle("hidden",!o),this.balanceRightGroup.classList.toggle("hidden",!o),this.balanceControlStrip.classList.toggle("hidden",!o),this.stackLeftGroup.classList.toggle("hidden",!r),this.stackRightGroup.classList.toggle("hidden",!r),this.stackPickerDock.classList.toggle("hidden",!r),o||this.hideBalanceOverlays(),r||this.hideStackOverlays(),t==="transition"?(this.hintBar.classList.add("hidden"),this.hideMysteryPreview(),this.hideRevealCard(),this.hideJungleRevealCard()):e?(this.setCalendarHintText(),this.hintBar.classList.toggle("hidden",this.calendarHintDismissed),this.hideRevealCard(),this.hideJungleRevealCard()):n?(this.setPuzzleHintText(),this.hintBar.classList.toggle("hidden",this.puzzleHintDismissed),this.hideMysteryPreview(),this.hideJungleRevealCard()):i?(this.setJungleHintText(),this.hintBar.classList.remove("hidden"),this.hideMysteryPreview(),this.hideRevealCard()):(o||r)&&(this.hintBar.classList.add("hidden"),this.hideMysteryPreview(),this.hideRevealCard(),this.hideJungleRevealCard()),this.updateReticleVisibility()}dismissCalendarHint(){this.calendarHintDismissed=!0,this.mode==="calendar"&&this.hintBar.classList.add("hidden")}dismissPuzzleHint(){this.puzzleHintDismissed=!0,this.mode==="puzzle"&&this.hintBar.classList.add("hidden")}updateProgress(t,e){this.progressCountEl.textContent=`${t} / ${e}`}updateJungleVegetables(t){const e=t.filter(n=>n.found).length;this.jungleCountEl.textContent=`${e} / ${t.length}`,this.jungleDotsRow.replaceChildren();for(const n of t){const i=X("span",`veg-dot veg-dot-${n.id}${n.found?" found":""}`);i.title=n.found?`${n.name} (found!)`:"Hidden vegetable",i.setAttribute("aria-label",n.found?`${n.name} found`:"Hidden vegetable"),this.jungleDotsRow.appendChild(i)}}setJungleTarget(t){this.jungleHasTarget=t!==null,t?(this.reticlePromptName.textContent=`Pick up ${t.name}`,this.reticlePrompt.classList.remove("hidden")):this.reticlePrompt.classList.add("hidden"),this.updateReticleVisibility()}setJunglePointerLocked(t){this.junglePointerLocked=t,this.mode==="jungle"&&this.setJungleHintText(),this.updateReticleVisibility()}showRevealCard(){this.hintBar.classList.add("hidden"),this.revealCard.classList.remove("hidden")}hideRevealCard(){this.revealCard.classList.add("hidden")}showJungleRevealCard(){this.hintBar.classList.add("hidden"),this.jungleRevealCard.classList.remove("hidden")}hideJungleRevealCard(){this.jungleRevealCard.classList.add("hidden")}showMysteryPreview(t){this.previewTitle.textContent=`Day ${t.day} — Coming Soon`,this.previewDesc.textContent=t.subtitle,this.previewCard.classList.remove("hidden"),this.hintBar.classList.add("hidden")}hideMysteryPreview(){this.previewCard.classList.add("hidden")}updateBalanceState(t){t.missionAccomplished?(this.balanceTimerEl.textContent=`★ ${t.elapsed.toFixed(1)}s · Endurance`,this.balanceTimerPill.classList.add("accomplished")):(this.balanceTimerEl.textContent=`${t.elapsed.toFixed(1)}s / 30.0s`,this.balanceTimerPill.classList.remove("accomplished")),this.balanceBestEl.textContent=`Best ${t.bestTime.toFixed(1)}s`;const e=50+t.ballNorm*45;if(this.balanceBallMarker.style.left=`${e.toFixed(1)}%`,this.balanceBallMarker.classList.toggle("danger",Math.abs(t.ballNorm)>.65&&t.phase==="playing"),this.keyBadgeW.classList.toggle("pressed",t.leftInputDir===1),this.keyBadgeS.classList.toggle("pressed",t.leftInputDir===-1),this.keyBadgeUp.classList.toggle("pressed",t.rightInputDir===1),this.keyBadgeDown.classList.toggle("pressed",t.rightInputDir===-1),t.phase==="playing"&&Math.abs(t.gustNorm)>.16?(this.balanceWindBadge.textContent=t.gustNorm>0?"Breeze →":"← Breeze",this.balanceWindBadge.classList.remove("hidden")):this.balanceWindBadge.classList.add("hidden"),this.mode==="balance"){const n=t.phase==="ready";this.balanceReadyCard.classList.toggle("hidden",!n),t.phase==="playing"&&(this.balanceFailCard.classList.add("hidden"),this.balancePrizeCard.classList.add("hidden"))}}showBalanceMilestone(){this.balanceMilestoneBanner.classList.remove("hidden"),this.milestoneTimeout!==null&&window.clearTimeout(this.milestoneTimeout),this.milestoneTimeout=window.setTimeout(()=>{this.balanceMilestoneBanner.classList.add("hidden"),this.milestoneTimeout=null},6800)}showBalanceFailCard(t,e){this.balanceReadyCard.classList.add("hidden"),this.balancePrizeCard.classList.add("hidden"),this.balanceFailStats.textContent=`Balanced for ${t.toFixed(1)}s / 30.0s · Best: ${e.toFixed(1)}s`,this.balanceFailCard.classList.remove("hidden")}showBalancePrizeCard(t,e){this.balanceReadyCard.classList.add("hidden"),this.balanceFailCard.classList.add("hidden"),this.balanceMilestoneBanner.classList.add("hidden"),this.balancePrizeSub.textContent=`Balanced together for ${t.toFixed(1)}s (Best: ${e.toFixed(1)}s)`,this.balancePrizeCard.classList.remove("hidden")}hideBalanceOverlays(){this.balanceReadyCard.classList.add("hidden"),this.balanceFailCard.classList.add("hidden"),this.balancePrizeCard.classList.add("hidden"),this.balanceMilestoneBanner.classList.add("hidden"),this.milestoneTimeout!==null&&(window.clearTimeout(this.milestoneTimeout),this.milestoneTimeout=null)}updateStackState(t){if(t.phase==="victory"){this.stackWordLabelEl.textContent="3 / 3 Towers Built!",this.stackStabilityPill.classList.remove("warn","danger"),this.stackStabilityEl.textContent="Standing Proud",this.stackPickerDock.classList.add("hidden");return}if(this.mode==="stack"&&this.stackPickerDock.classList.remove("hidden"),this.stackWordLabelEl.textContent=t.revealedWord?`Word ${t.wordIndex+1} / ${t.totalWords} · ${t.revealedWord}`:`Word ${t.wordIndex+1} / ${t.totalWords} · Unscramble (${t.wordLength} letters)`,this.stackStabilityPill.classList.remove("warn","danger"),t.phase==="toppling"?(this.stackStabilityPill.classList.add("danger"),this.stackStabilityEl.textContent="Toppled!"):t.stabilityRatio>=.72?(this.stackStabilityPill.classList.add("danger"),this.stackStabilityEl.textContent=t.leanDir<0?"Unstable ←":"Unstable →"):t.stabilityRatio>=.38?(this.stackStabilityPill.classList.add("warn"),this.stackStabilityEl.textContent=t.leanDir<0?"Leaning ←":"Leaning →"):this.stackStabilityEl.textContent="Steady",t.phase==="descrambling"||t.phase==="scramble-wrong"||t.phase==="scramble-right"){this.stackSlotsWrap.classList.remove("hidden"),this.stackPickerRow.classList.remove("hidden"),this.stackQueueRow.classList.add("hidden"),this.stackDropBtn.classList.add("hidden"),t.phase==="scramble-right"?this.stackPickerPrompt.textContent=`✦ "${t.revealedWord??""}" unscrambled! Stacking bottom → top… ✦`:t.phase==="scramble-wrong"?this.stackPickerPrompt.textContent="Not quite right — try clicking the letters in order again!":this.stackPickerPrompt.textContent=`Click all ${t.wordLength} blocks in spelling order to unscramble (click a filled slot or Backspace to undo)`,this.stackSlotsRow.className=`stack-slots-row${t.phase==="scramble-wrong"?" wrong":t.phase==="scramble-right"?" right":""}`,this.stackSlotsRow.replaceChildren();for(let i=0;i<t.wordLength;i++){const o=t.selectedSlots[i];if(o){const r=X("button","stack-slot filled",o.letter);r.type="button",r.disabled=t.phase!=="descrambling",r.title=`Remove "${o.letter}"`,r.addEventListener("click",()=>{r.blur(),this.stackPickCb(o.blockId)}),this.stackSlotsRow.appendChild(r)}else this.stackSlotsRow.appendChild(X("span","stack-slot",""))}const n=t.phase!=="descrambling"||t.selectedSlots.length===0;this.stackUndoBtn.classList.toggle("hidden",n),this.stackClearBtn.classList.toggle("hidden",n),this.stackPickerRow.replaceChildren();for(const i of t.trayItems){const o=i.orderNum!==null,r=X("button",`stack-block-btn stack-w-${i.widthLabel}${o?" selected":""}`);r.type="button",r.disabled=t.phase!=="descrambling",r.title=o?`Selected #${i.orderNum} — click to remove`:`Select "${i.letter}" (${i.widthLabel})`,r.appendChild(X("span","stack-block-letter",i.letter)),i.orderNum!==null&&r.appendChild(X("span","stack-block-order",String(i.orderNum))),r.addEventListener("click",()=>{r.blur(),this.stackPickCb(i.id)}),this.stackPickerRow.appendChild(r)}return}this.stackSlotsWrap.classList.add("hidden"),this.stackPickerRow.classList.add("hidden"),this.stackQueueRow.classList.remove("hidden"),this.stackQueueRow.replaceChildren(),this.stackQueueRow.appendChild(X("span","stack-queue-label","Bottom → Top"));for(const n of t.dropQueueItems)this.stackQueueRow.appendChild(X("span",`stack-queue-chip ${n.status}`,n.letter));t.phase==="lifting"||t.phase==="swinging"?(this.stackDropBtn.classList.remove("hidden"),this.stackDropBtn.disabled=t.phase!=="swinging",this.stackPickerPrompt.textContent=t.phase==="swinging"?`Dropping "${t.activeLetter??""}" — click or press Space to drop!`:`Lifting "${t.activeLetter??""}" onto the crane…`):t.phase==="dropping"||t.phase==="settling"?(this.stackDropBtn.classList.add("hidden"),this.stackPickerPrompt.textContent="Checking tower balance…"):t.phase==="toppling"?(this.stackDropBtn.classList.add("hidden"),this.stackPickerPrompt.textContent=`Tower fell! Re-stacking "${t.revealedWord??""}"…`):t.phase==="word-celebrate"&&(this.stackDropBtn.classList.add("hidden"),this.stackPickerPrompt.textContent=`✦ "${t.revealedWord??""}" Complete! ✦`)}showStackWordComplete(t,e){this.stackWordBannerText.textContent=e?`"${t}" Complete! All 3 towers built!`:`"${t}" Complete! Moving right to the next tower…`,this.stackWordBanner.classList.remove("hidden"),this.stackBannerTimeout!==null&&window.clearTimeout(this.stackBannerTimeout),this.stackBannerTimeout=window.setTimeout(()=>{this.stackWordBanner.classList.add("hidden"),this.stackBannerTimeout=null},2400)}showStackVictoryCard(){this.stackWordBanner.classList.add("hidden"),this.stackPickerDock.classList.add("hidden"),this.stackVictoryCard.classList.remove("hidden")}hideStackOverlays(){this.stackVictoryCard.classList.add("hidden"),this.stackWordBanner.classList.add("hidden"),this.stackBannerTimeout!==null&&(window.clearTimeout(this.stackBannerTimeout),this.stackBannerTimeout=null)}setPortalFlash(t,e="ember"){this.portalFlash.classList.toggle("flash-jungle",e==="jungle"),this.portalFlash.classList.toggle("flash-sunset",e==="sunset"),this.portalFlash.classList.toggle("flash-cinema",e==="cinema"),this.portalFlash.style.opacity=String(Math.max(0,Math.min(1,t)))}showToast(t,e=3e3){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimeout!==null&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastEl.classList.add("hidden"),this.toastTimeout=null},e)}}const tf="advent_portals_opened_v1",hi=1.08;function Mx(){try{const s=window.localStorage.getItem(tf);if(!s)return[];const t=JSON.parse(s);return Array.isArray(t)?t.filter(e=>typeof e=="number"&&Number.isInteger(e)&&Nd.has(e)):[]}catch{return[]}}function $u(s){try{const t=s.filter(e=>Number.isInteger(e)&&Nd.has(e));window.localStorage.setItem(tf,JSON.stringify(t))}catch{}}function wl(s){return s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2}function _l(s){return 1-Math.pow(1-s,4)}function bx(){const s=document.getElementById("scene-canvas"),t=document.getElementById("hud-root");if(!s||!t)return;const e=new yx,n=new ey({canvas:s,antialias:!0,powerPreference:"high-performance"}),i=Math.min(window.devicePixelRatio||1,2);n.setPixelRatio(i),n.setSize(window.innerWidth,window.innerHeight),n.shadowMap.enabled=!0,n.shadowMap.type=ju,n.toneMapping=Ku,n.toneMappingExposure=hi,n.outputColorSpace=ue;const o=V=>new Vi(Math.max(1,Math.floor(window.innerWidth*i)),Math.max(1,Math.floor(window.innerHeight*i)),{minFilter:Dn,magFilter:Dn,format:In,type:V?ho:Qn}),r=n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float"),a=new Map([[1,o(!1)],[3,o(!1)],[5,o(r)],[7,o(r)]]),l=new Je(42,window.innerWidth/Math.max(1,window.innerHeight),.08,480);let c="calendar",h=0,u=1,d=0,f=null,p=0;const v=V=>{s.classList.remove("cursor-grab","cursor-grabbing","cursor-pointer","cursor-move"),V!=="default"&&s.classList.add(`cursor-${V}`)};let g;const m=window.innerWidth/Math.max(1,window.innerHeight),M=new Qy(m,e,{onCursorChange:v,onProgressChange:(V,J)=>g?.updateProgress(V,J),onCompleted:()=>{window.setTimeout(()=>{c==="world"&&u===1&&g.showRevealCard()},900)},onFirstInteraction:()=>g?.dismissPuzzleHint(),onToast:V=>g?.showToast(V)}),x=new L2(m,n,e,{onCursorChange:v,onVegetablesChange:V=>g?.updateJungleVegetables(V),onTargetChange:V=>g?.setJungleTarget(V),onPointerLockStateChange:V=>g?.setJunglePointerLocked(V),onCompleted:()=>{window.setTimeout(()=>{c==="world"&&u===7&&g.showJungleRevealCard()},650)},onToast:V=>g?.showToast(V)}),y=new ex(m,n,e,{onCursorChange:v,onStateChange:V=>g?.updateBalanceState(V),onMissionAccomplished:()=>{c==="world"&&u===5&&g.showBalanceMilestone()},onRoundFailed:(V,J)=>{c==="world"&&u===5&&g.showBalanceFailCard(V,J)},onPrizeUnlocked:(V,J)=>{c==="world"&&u===5&&g.showBalancePrizeCard(V,J)},onToast:V=>g?.showToast(V)}),_=new vx(m,n,e,{onCursorChange:v,onStateChange:V=>g?.updateStackState(V),onWordCompleted:(V,J,at)=>{c==="world"&&u===3&&g.showStackWordComplete(V,at)},onTowerToppled:(V,J)=>{c==="world"&&u===3&&g.showToast(J,2200)},onAllWordsCompleted:()=>{c==="world"&&u===3&&g.showStackVictoryCard()},onToast:V=>g?.showToast(V)}),T=new Map([[1,M],[3,_],[5,y],[7,x]]),E=(V,J)=>{T.has(V)&&(u=V,f=null,b.setActive(!1),v("default"),g.setMode("transition"),h=0,J>0?(c="pre-zoom",F=J):(c="zooming-in",_t(),e.playPortalWhoosh(!0)))},A=()=>{if(c!=="world")return;const V=T.get(u);V?.setInteractive(!1),V?.onExitWorld?.(),v("default"),g.setMode("transition"),h=0,c="zooming-out",e.playPortalWhoosh(!1)},b=new dy(m,a,e,{onCursorChange:v,onFirstTearStarted:()=>g.dismissCalendarHint(),onDayOpened:V=>{$u(b.getOpenedDays()),V.hasWorld&&T.has(V.day)?E(V.day,.42):(f=V.day,g.showMysteryPreview(V))},onPortalSelected:V=>{V.hasWorld&&T.has(V.day)?E(V.day,0):(f=V.day,g.showMysteryPreview(V))},onQuickTapHint:()=>{g.showToast("Hold & drag left to tear open the flap",2200)}});g=new xx(t,{onBackToCalendar:A,onResealFlaps:()=>{f=null,g.hideMysteryPreview(),b.resealAllFlaps(),$u([]),g.showToast("All 12 flaps re-sealed — drag any flap to tear it open again!")},onToggleMute:()=>e.toggleMute(),onColorwayChange:V=>M.setColorway(V),onToggleGuide:()=>M.toggleGuide(),onToggleRotateMode:()=>M.toggleRotateChallenge(),onHint:()=>M.triggerHint(),onResetPuzzle:()=>M.resetPuzzle(),onResetView:()=>M.resetCameraView(),onJungleHint:()=>x.triggerHint(),onJungleResetView:()=>{x.resetPlayerToSpawn(),g.showToast("Returned to the sunlit glade")},onJungleResetGame:()=>x.resetGame(),onBalanceStart:()=>y.startChallenge(),onBalanceReset:()=>y.resetRound(!1),onBalanceResetView:()=>{y.resetCameraView(),g.showToast("Camera view reset")},onStackPickBlock:V=>_.pickBlockById(V),onStackUndoDescramble:()=>_.undoLastDescramble(),onStackClearDescramble:()=>_.clearDescramble(),onStackDrop:()=>_.dropActiveBlock(),onStackRestartWord:()=>_.restartCurrentWord(),onStackRestartAll:()=>_.restartAllWords(),onStackResetView:()=>{_.resetCameraView(),g.showToast("Camera view reset")},onDismissPreview:()=>{f=null}});const S=Mx();S.length>0&&(b.restoreOpenedDays(S),g.dismissCalendarHint());const D=M.getProgress();g.updateProgress(D.placed,D.total),g.updateJungleVegetables(x.getVegetableStatuses()),g.updateBalanceState(y.getSnapshot()),g.updateStackState(_.getSnapshot()),g.setMode("calendar"),b.resize(window.innerWidth,window.innerHeight,i);let F=.42;const k=new P,G=new P,Y=new P,j=new P,ot=new P,Q=new P,yt=new P(0,1,0);function _t(){k.copy(b.camera.position),G.set(0,.02,0)}s.addEventListener("contextmenu",V=>V.preventDefault()),s.addEventListener("pointermove",V=>{c==="calendar"?b.onPointerMove(V,s):c==="world"&&T.get(u)?.onPointerMove(V,s)}),s.addEventListener("pointerdown",V=>{c==="calendar"?b.onPointerDown(V,s):c==="world"&&T.get(u)?.onPointerDown(V,s)}),s.addEventListener("pointerup",V=>{c==="calendar"?b.onPointerUp(V,s):c==="world"&&T.get(u)?.onPointerUp(V,s)}),s.addEventListener("pointercancel",V=>{c==="calendar"?b.onPointerUp(V,s):c==="world"&&T.get(u)?.onPointerUp(V,s)}),s.addEventListener("wheel",V=>{c==="world"&&(V.preventDefault(),T.get(u)?.onWheel(V))},{passive:!1}),document.addEventListener("pointerlockchange",()=>{const V=document.pointerLockElement===s;V||(d=performance.now()),T.get(u)?.onPointerLockChange?.(V)}),window.addEventListener("blur",()=>{for(const V of T.values())V.onWindowBlur?.()}),window.addEventListener("keydown",V=>{if(V.key==="Escape"){if(c==="world"){if(document.pointerLockElement===s||performance.now()-d<350)return;A()}else f!==null&&(f=null,g.hideMysteryPreview());return}c==="world"&&T.get(u)?.onKeyDown(V)}),window.addEventListener("keyup",V=>{c==="world"&&T.get(u)?.onKeyUp?.(V)}),window.addEventListener("resize",()=>{const V=window.innerWidth,J=window.innerHeight,at=Math.min(window.devicePixelRatio||1,2);n.setPixelRatio(at),n.setSize(V,J);const xt=Math.max(1,Math.floor(V*at)),Ct=Math.max(1,Math.floor(J*at));for(const Lt of a.values())Lt.setSize(xt,Ct);b.resize(V,J,at),l.aspect=V/Math.max(1,J),l.updateProjectionMatrix();for(const Lt of T.values())Lt.resize(V,J)});function Mt(V,J,at,xt,Ct){const Lt=a.get(V);if(!Lt)return;const it=J.getPortalAnchorPose(),q=at.position.x-xt.x,R=at.position.y-xt.y;ot.copy(it.position).sub(it.target).normalize(),Q.crossVectors(yt,ot).normalize(),l.fov=at.fov,l.aspect=at.aspect,l.updateProjectionMatrix();const ct=V===7?.22:V===5?.26:V===3?.28:.34,$=V===7?.16:V===5?.18:V===3?.2:.28;l.position.copy(it.position).addScaledVector(Q,q*ct).addScaledVector(ot,Ct),l.position.y+=R*$,l.lookAt(it.target);const nt=n.getRenderTarget();n.setRenderTarget(Lt),n.clear(),n.render(J.scene,l),n.setRenderTarget(nt)}function Rt(V,J,at){for(const[xt,Ct]of T)if(xt!==at&&b.isDayPortalVisible(xt)){Ct.update(V,J);const Lt=b.getDayWorldCenter(xt);Mt(xt,Ct,b.camera,Lt,.9)}}let Wt=performance.now(),K=0;function dt(V){requestAnimationFrame(dt);const J=Math.max(0,Math.min(.05,(V-Wt)/1e3));Wt=V,K+=J;const at=T.get(u)??M,xt=b.getDayWorldCenter(u),Ct=at.getPortalAnchorPose(),Lt=at.getDefaultFov?.()??42,it=at.getToneMappingExposure?.()??hi,q=u===7?"jungle":u===5?"sunset":u===3?"cinema":"ember";if(c==="calendar"){if(n.toneMappingExposure=hi,p+=((f!==null?1:0)-p)*Math.min(1,J*4.5),b.setLivePortalZoomFade(0),b.update(J,K,p<.02),p>=.02&&f!==null){const ct=b.getDayWorldCenter(f);Y.set(ct.x*.72,ct.y*.72,b.getBaseCameraZ()-4.1),b.camera.position.lerp(Y,Math.min(1,J*5)),j.set(ct.x*.72,ct.y*.72,0),b.camera.lookAt(j)}Rt(J,K),n.render(b.scene,b.camera);return}if(c==="pre-zoom"){n.toneMappingExposure=hi,h+=J,b.setLivePortalZoomFade(0),b.update(J,K,!0),Rt(J,K),n.render(b.scene,b.camera),h>=F&&(h=0,_t(),c="zooming-in",e.playPortalWhoosh(!0));return}if(c==="zooming-in"){h+=J;const ct=Math.min(1,h/1.32),$=.68;if(at.update(J,K),b.update(J,K,!1),ot.copy(Ct.position).sub(Ct.target).normalize(),ct<$){n.toneMappingExposure=hi;const nt=wl(ct/$);b.camera.position.set(bt.lerp(k.x,xt.x,nt),bt.lerp(k.y,xt.y,nt),bt.lerp(k.z,xt.z+.14,nt));const pt=bt.lerp(G.x,xt.x,_l(ct/$)),Dt=bt.lerp(G.y,xt.y,_l(ct/$));b.camera.lookAt(pt,Dt,xt.z-2),b.camera.fov=bt.lerp(42,55,Math.sin(nt*Math.PI*.5)),b.camera.updateProjectionMatrix();const mt=bt.smoothstep(ct/$,.62,.95);b.setLivePortalZoomFade(mt,u);const L=bt.lerp(.9,1.45,nt);Mt(u,at,b.camera,xt,L),Rt(J,K,u),n.render(b.scene,b.camera);const C=Math.pow(bt.smoothstep(ct,.48,$),2)*.6;g.setPortalFlash(C,q)}else{const nt=_l((ct-$)/(1-$));n.toneMappingExposure=bt.lerp(hi,it,nt);const pt=bt.lerp(1.45,0,nt);at.camera.position.copy(Ct.position).addScaledVector(ot,pt),at.camera.lookAt(Ct.target),at.camera.fov=bt.lerp(55,Lt,nt),at.camera.updateProjectionMatrix(),g.setPortalFlash((1-nt)*.6,q),n.render(at.scene,at.camera)}ct>=1&&(g.setPortalFlash(0,q),n.toneMappingExposure=it,at.camera.fov=Lt,at.camera.updateProjectionMatrix(),u===1?M.resetCameraView():u===3?_.resetCameraView():u===5?y.resetCameraView():u===7&&x.resetPlayerToSpawn(),at.onEnterWorld?.(),at.setInteractive(!0),c="world",g.setMode(u===7?"jungle":u===5?"balance":u===3?"stack":"puzzle"));return}if(c==="zooming-out"){h+=J;const ct=Math.min(1,h/1.05),$=.24;if(at.update(J,K),b.update(J,K,!1),ot.copy(Ct.position).sub(Ct.target).normalize(),ct<$){const nt=wl(ct/$);n.toneMappingExposure=bt.lerp(it,hi,nt),Y.copy(Ct.position).addScaledVector(ot,1.4),at.camera.position.lerp(Y,Math.min(1,J*8+nt*.25)),at.camera.lookAt(Ct.target),at.camera.fov=bt.lerp(Lt,52,nt),at.camera.updateProjectionMatrix(),g.setPortalFlash(nt*.38,q),n.render(at.scene,at.camera)}else{n.toneMappingExposure=hi;const nt=wl((ct-$)/(1-$));b.camera.position.set(bt.lerp(xt.x,0,nt),bt.lerp(xt.y,.05,nt),bt.lerp(xt.z+.16,b.getBaseCameraZ(),nt)),b.camera.lookAt(bt.lerp(xt.x,0,nt),bt.lerp(xt.y,.02,nt),bt.lerp(xt.z-2,0,nt)),b.camera.fov=bt.lerp(52,42,nt),b.camera.updateProjectionMatrix(),b.setLivePortalZoomFade(1-bt.smoothstep(nt,.04,.35),u);const pt=bt.lerp(1.4,.9,nt);Mt(u,at,b.camera,xt,pt),Rt(J,K,u),n.render(b.scene,b.camera),g.setPortalFlash((1-bt.smoothstep(nt,0,.35))*.38,q)}ct>=1&&(g.setPortalFlash(0,q),n.toneMappingExposure=hi,b.camera.fov=42,b.camera.updateProjectionMatrix(),b.setLivePortalZoomFade(0),b.setActive(!0),c="calendar",g.setMode("calendar"));return}n.toneMappingExposure=it,at.update(J,K),n.render(at.scene,at.camera)}requestAnimationFrame(dt)}bx();
