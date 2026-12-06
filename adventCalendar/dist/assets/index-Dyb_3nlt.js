(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wl="172",Gu=0,jl=1,Vu=2,Bh=1,kh=2,qn=3,Nn=0,ke=1,ye=2,fi=0,Bi=1,je=2,Zl=3,$l=4,Hu=5,Ii=100,Wu=101,Xu=102,Yu=103,qu=104,ju=200,Zu=201,$u=202,Ju=203,ba=204,Ta=205,Ku=206,Qu=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,od=214,Ea=0,Aa=1,Ca=2,Ss=3,Pa=4,Ra=5,La=6,Da=7,Gh=0,ad=1,ld=2,pi=0,cd=1,hd=2,ud=3,Vh=4,dd=5,fd=6,pd=7,Hh=300,ws=301,bs=302,Ia=303,Ua=304,So=306,Ce=1e3,Ni=1001,Na=1002,mn=1003,md=1004,_r=1005,_n=1006,Do=1007,Fi=1008,Fn=1009,Wh=1010,Xh=1011,er=1012,bl=1013,ki=1014,Un=1015,Rs=1016,Tl=1017,El=1018,Ts=1020,Yh=35902,qh=1021,jh=1022,Mn=1023,Zh=1024,$h=1025,ys=1026,Es=1027,Al=1028,Cl=1029,Jh=1030,Pl=1031,Rl=1033,eo=33776,no=33777,io=33778,so=33779,Fa=35840,za=35841,Oa=35842,Ba=35843,ka=36196,Ga=37492,Va=37496,Ha=37808,Wa=37809,Xa=37810,Ya=37811,qa=37812,ja=37813,Za=37814,$a=37815,Ja=37816,Ka=37817,Qa=37818,tl=37819,el=37820,nl=37821,ro=36492,il=36494,sl=36495,Kh=36283,rl=36284,ol=36285,al=36286,gd=3200,vd=3201,Qh=0,xd=1,hi="",he="srgb",As="srgb-linear",ho="linear",_e="srgb",Ji=7680,Jl=519,yd=512,_d=513,Md=514,tu=515,Sd=516,wd=517,bd=518,Td=519,Kl=35044,Ql="300 es",Kn=2e3,uo=2001;class Ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tc=1234567;const js=Math.PI/180,nr=180/Math.PI;function Xi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Ll(i,t){return(i%t+t)%t}function Ed(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ad(i,t,e){return i!==t?(e-i)/(t-i):0}function Zs(i,t,e){return(1-e)*i+e*t}function Cd(i,t,e,n){return Zs(i,t,1-Math.exp(-e*n))}function Pd(i,t=1){return t-Math.abs(Ll(i,t*2)-t)}function Rd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ld(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Id(i,t){return i+Math.random()*(t-i)}function Ud(i){return i*(.5-Math.random())}function Nd(i){i!==void 0&&(tc=i);let t=tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fd(i){return i*js}function zd(i){return i*nr}function Od(i){return(i&i-1)===0&&i!==0}function Bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Bt={DEG2RAD:js,RAD2DEG:nr,generateUUID:Xi,clamp:oe,euclideanModulo:Ll,mapLinear:Ed,inverseLerp:Ad,lerp:Zs,damp:Cd,pingpong:Pd,smoothstep:Rd,smootherstep:Ld,randInt:Dd,randFloat:Id,randFloatSpread:Ud,seededRandom:Nd,degToRad:Fd,radToDeg:zd,isPowerOfTwo:Od,ceilPowerOfTwo:Bd,floorPowerOfTwo:kd,setQuaternionFromProperEuler:Gd,normalize:tn,denormalize:fs};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class se{constructor(t,e,n,s,r,o,a,l,c){se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],y=s[4],x=s[7],T=s[2],E=s[5],b=s[8];return r[0]=o*v+a*_+l*T,r[3]=o*g+a*y+l*E,r[6]=o*p+a*x+l*b,r[1]=c*v+h*_+u*T,r[4]=c*g+h*y+u*E,r[7]=c*p+h*x+u*b,r[2]=d*v+f*_+m*T,r[5]=d*g+f*y+m*E,r[8]=d*p+f*x+m*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Io.makeScale(t,e)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Io=new se;function eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vd(){const i=fo("canvas");return i.style.display="block",i}const ec={};function ps(i){i in ec||(ec[i]=!0,console.warn(i))}function Hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Wd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const nc=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){const i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?ho:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:ho,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:he},outputColorSpaceConfig:{drawingBufferColorSpace:he}},[he]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:he}}}),i}const fe=Yd();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class qd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=fo("canvas")),Ki.width=t.width,Ki.height=t.height;const n=Ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jd=0;class nu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uo(s[o].image)):r.push(Uo(s[o]))}else r=Uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zd=0;class $e extends Ls{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Ni,s=Ni,r=_n,o=Fi,a=Mn,l=Fn,c=$e.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Xi(),this.name="",this.source=new nu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ce:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ce:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Hh;$e.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,T=(p+1)/2,E=(h+d)/4,b=(u+v)/4,C=(m+g)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=b/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=b/r,s=C/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $d extends Ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new $e(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new nu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends $d{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class iu extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==m){let g=1-a;const p=l*d+c*f+h*m+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),E=Math.atan2(T,p*_);g=Math.sin(g*E)/T,a=Math.sin(a*E)/T}const x=a*_;if(l=l*g+d*x,c=c*g+f*x,h=h*g+m*x,u=u*g+v*x,g===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-a*f,t[e+2]=c*m+h*f+a*d-l*u,t[e+3]=h*m-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return No.copy(this).projectOnVector(t),this.sub(No)}reflect(t){return this.sub(No.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const No=new P,sc=new zn;class Yi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),Sr.subVectors(this.max,zs),Qi.subVectors(t.a,zs),ts.subVectors(t.b,zs),es.subVectors(t.c,zs),ni.subVectors(ts,Qi),ii.subVectors(es,ts),bi.subVectors(Qi,es);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-bi.z,bi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,bi.z,0,-bi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-bi.y,bi.x,0];return!Fo(e,Qi,ts,es,Sr)||(e=[1,0,0,0,1,0,0,0,1],!Fo(e,Qi,ts,es,Sr))?!1:(wr.crossVectors(ni,ii),e=[wr.x,wr.y,wr.z],Fo(e,Qi,ts,es,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Gn=[new P,new P,new P,new P,new P,new P,new P,new P],bn=new P,Mr=new Yi,Qi=new P,ts=new P,es=new P,ni=new P,ii=new P,bi=new P,zs=new P,Sr=new P,wr=new P,Ti=new P;function Fo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);const a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Kd=new Yi,Os=new P,zo=new P;class qi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);const e=Os.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(zo)),this.expandByPoint(Os.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new P,Oo=new P,br=new P,si=new P,Bo=new P,Tr=new P,ko=new P;class wo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oo.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),si.copy(this.origin).sub(Oo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(br),a=si.dot(this.direction),l=-si.dot(br),c=si.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*l-a,d=o*a-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oo).addScaledVector(br,d),f}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){Bo.subVectors(e,t),Tr.subVectors(n,t),ko.crossVectors(Bo,Tr);let o=this.direction.dot(ko),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);const l=a*this.direction.dot(Tr.crossVectors(si,Tr));if(l<0)return null;const c=a*this.direction.dot(Bo.cross(si));if(c<0||l+c>o)return null;const h=-a*si.dot(ko);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,m,v,g){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,v,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d+v*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,m=c*h,v=c*u;e[0]=d-v*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qd,t,tf)}lookAt(t,e,n){const s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ri.crossVectors(n,hn),ri.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ri.crossVectors(n,hn)),ri.normalize(),Er.crossVectors(hn,ri),s[0]=ri.x,s[4]=Er.x,s[8]=hn.x,s[1]=ri.y,s[5]=Er.y,s[9]=hn.y,s[2]=ri.z,s[6]=Er.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],y=n[7],x=n[11],T=n[15],E=s[0],b=s[4],C=s[8],S=s[12],w=s[1],L=s[5],B=s[9],N=s[13],G=s[2],W=s[6],X=s[10],K=s[14],q=s[3],lt=s[7],mt=s[11],pt=s[15];return r[0]=o*E+a*w+l*G+c*q,r[4]=o*b+a*L+l*W+c*lt,r[8]=o*C+a*B+l*X+c*mt,r[12]=o*S+a*N+l*K+c*pt,r[1]=h*E+u*w+d*G+f*q,r[5]=h*b+u*L+d*W+f*lt,r[9]=h*C+u*B+d*X+f*mt,r[13]=h*S+u*N+d*K+f*pt,r[2]=m*E+v*w+g*G+p*q,r[6]=m*b+v*L+g*W+p*lt,r[10]=m*C+v*B+g*X+p*mt,r[14]=m*S+v*N+g*K+p*pt,r[3]=_*E+y*w+x*G+T*q,r[7]=_*b+y*L+x*W+T*lt,r[11]=_*C+y*B+x*X+T*mt,r[15]=_*S+y*N+x*K+T*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+v*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],_=u*g*c-v*d*c+v*l*f-a*g*f-u*l*p+a*d*p,y=m*d*c-h*g*c-m*l*f+o*g*f+h*l*p-o*d*p,x=h*v*c-m*u*c+m*a*f-o*v*f-h*a*p+o*u*p,T=m*u*l-h*v*l-m*a*d+o*v*d+h*a*g-o*u*g,E=e*_+n*y+s*x+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/E;return t[0]=_*b,t[1]=(v*d*r-u*g*r-v*s*f+n*g*f+u*s*p-n*d*p)*b,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*b,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*b,t[4]=y*b,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*b,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*b,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*b,t[8]=x*b,t[9]=(m*u*r-h*v*r-m*n*f+e*v*f+h*n*p-e*u*p)*b,t[10]=(o*v*r-m*a*r+m*n*c-e*v*c-o*n*p+e*a*p)*b,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*b,t[12]=T*b,t[13]=(h*v*s-m*u*s+m*n*d-e*v*d-h*n*g+e*u*g)*b,t[14]=(m*a*s-o*v*s-m*n*l+e*v*l+o*n*g-e*a*g)*b,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,m=r*u,v=o*h,g=o*u,p=a*u,_=l*c,y=l*h,x=l*u,T=n.x,E=n.y,b=n.z;return s[0]=(1-(v+p))*T,s[1]=(f+x)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(d+p))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(m+y)*b,s[9]=(g-_)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ns.set(s[0],s[1],s[2]).length();const o=ns.set(s[4],s[5],s[6]).length(),a=ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);const c=1/r,h=1/o,u=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Kn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,m;if(a===Kn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===uo)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Kn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h;let m,v;if(a===Kn)m=(o+r)*u,v=-2*u;else if(a===uo)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ns=new P,Tn=new ve,Qd=new P(0,0,0),tf=new P(1,1,1),ri=new P,Er=new P,hn=new P,rc=new ve,oc=new zn;class ln{constructor(t=0,e=0,n=0,s=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oc.setFromEuler(this),this.setFromQuaternion(oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class Dl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ef=0;const ac=new P,is=new zn,Hn=new ve,Ar=new P,Bs=new P,nf=new P,sf=new zn,lc=new P(1,0,0),cc=new P(0,1,0),hc=new P(0,0,1),uc={type:"added"},rf={type:"removed"},ss={type:"childadded",child:null},Go={type:"childremoved",child:null};class Ie extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new P,e=new ln,n=new zn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new se}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(lc,t)}rotateY(t){return this.rotateOnAxis(cc,t)}rotateZ(t){return this.rotateOnAxis(hc,t)}translateOnAxis(t,e){return ac.copy(t).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lc,t)}translateY(t){return this.translateOnAxis(cc,t)}translateZ(t){return this.translateOnAxis(hc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ar.copy(t):Ar.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Bs,Ar,this.up):Hn.lookAt(Ar,Bs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(Hn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uc),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rf),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uc),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,nf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ie.DEFAULT_UP=new P(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new P,Wn=new P,Vo=new P,Xn=new P,rs=new P,os=new P,dc=new P,Ho=new P,Wo=new P,Xo=new P,Yo=new Me,qo=new Me,jo=new Me;class Cn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),Wn.subVectors(n,e),Vo.subVectors(t,e);const o=En.dot(En),a=En.dot(Wn),l=En.dot(Vo),c=Wn.dot(Wn),h=Wn.dot(Vo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yo.setScalar(0),qo.setScalar(0),jo.setScalar(0),Yo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,n),jo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yo,r.x),o.addScaledVector(qo,r.y),o.addScaledVector(jo,r.z),o}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),Wn.subVectors(t,e),En.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),En.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;rs.subVectors(s,n),os.subVectors(r,n),Ho.subVectors(t,n);const l=rs.dot(Ho),c=os.dot(Ho);if(l<=0&&c<=0)return e.copy(n);Wo.subVectors(t,s);const h=rs.dot(Wo),u=os.dot(Wo);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(rs,o);Xo.subVectors(t,r);const f=rs.dot(Xo),m=os.dot(Xo);if(m>=0&&f<=m)return e.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(os,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return dc.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(dc,a);const p=1/(g+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=he){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Ll(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zo(o,r,t+1/3),this.g=Zo(o,r,t),this.b=Zo(o,r,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=he){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=he){const n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=he){return fe.fromWorkingColorSpace(We.copy(this),t),Math.round(oe(We.r*255,0,255))*65536+Math.round(oe(We.g*255,0,255))*256+Math.round(oe(We.b*255,0,255))}getHexString(t=he){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(We.copy(this),e);const n=We.r,s=We.g,r=We.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=he){fe.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,s=We.b;return t!==he?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Cr);const n=Zs(oi.h,Cr.h,e),s=Zs(oi.s,Cr.s,e),r=Zs(oi.l,Cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new Nt;Nt.NAMES=su;let of=0;class ji extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Bi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ba,this.blendDst=Ta,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ba&&(n.blendSrc=this.blendSrc),this.blendDst!==Ta&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ve extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new P,Pr=new it;class we{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pr.fromBufferAttribute(this,e),Pr.applyMatrix3(t),this.setXY(e,Pr.x,Pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kl&&(t.usage=this.usage),t}}class ru extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ou extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}}let af=0;const vn=new ve,$o=new Ie,as=new P,un=new Yi,ks=new Yi,Be=new P;class de extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?ou:ru)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return $o.lookAt(t),$o.updateMatrix(),this.applyMatrix4($o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(un.min,ks.min),un.expandByPoint(Be),Be.addVectors(un.max,ks.max),un.expandByPoint(Be)):(un.expandByPoint(ks.min),un.expandByPoint(ks.max))}un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(as.fromBufferAttribute(t,c),Be.add(as)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;const c=new P,h=new P,u=new P,d=new it,f=new it,m=new it,v=new P,g=new P;function p(C,S,w){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(d),m.sub(d);const L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(L),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[C].add(v),a[S].add(v),a[w].add(v),l[C].add(g),l[S].add(g),l[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,S=_.length;C<S;++C){const w=_[C],L=w.start,B=w.count;for(let N=L,G=L+B;N<G;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new P,x=new P,T=new P,E=new P;function b(C){T.fromBufferAttribute(s,C),E.copy(T);const S=a[C];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(E,S);const L=x.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,S=_.length;C<S;++C){const w=_[C],L=w.start,B=w.count;for(let N=L,G=L+B;N<G;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new we(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fc=new ve,Ei=new wo,Rr=new qi,pc=new P,Lr=new P,Dr=new P,Ir=new P,Jo=new P,Ur=new P,mc=new P,Nr=new P;class st extends Ie{constructor(t=new de,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Jo.fromBufferAttribute(u,t),o?Ur.addScaledVector(Jo,h):Ur.addScaledVector(Jo.sub(e),h))}e.add(Ur)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Rr.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Rr,pc)===null||Ei.origin.distanceToSquared(pc)>(t.far-t.near)**2))&&(fc.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(fc),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=_,T=y;x<T;x+=3){const E=a.getX(x),b=a.getX(x+1),C=a.getX(x+2);s=Fr(this,p,t,n,c,h,u,E,b,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const _=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);s=Fr(this,o,t,n,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=_,T=y;x<T;x+=3){const E=x,b=x+1,C=x+2;s=Fr(this,p,t,n,c,h,u,E,b,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const _=g,y=g+1,x=g+2;s=Fr(this,o,t,n,c,h,u,_,y,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function lf(i,t,e,n,s,r,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Nn,a),l===null)return null;Nr.copy(a),Nr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Nr);return c<e.near||c>e.far?null:{distance:c,point:Nr.clone(),object:i}}function Fr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Lr),i.getVertexPosition(l,Dr),i.getVertexPosition(c,Ir);const h=lf(i,t,e,n,Lr,Dr,Ir,mc);if(h){const u=new P;Cn.getBarycoord(mc,Lr,Dr,Ir,u),s&&(h.uv=Cn.getInterpolatedAttribute(s,a,l,c,u,new it)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,a,l,c,u,new it)),o&&(h.normal=Cn.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new P,materialIndex:0};Cn.getNormal(Lr,Dr,Ir,d.normal),h.face=d,h.barycoord=u}return h}class ei extends de{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function m(v,g,p,_,y,x,T,E,b,C,S){const w=x/b,L=T/C,B=x/2,N=T/2,G=E/2,W=b+1,X=C+1;let K=0,q=0;const lt=new P;for(let mt=0;mt<X;mt++){const pt=mt*L-N;for(let Et=0;Et<W;Et++){const Yt=Et*w-B;lt[v]=Yt*_,lt[g]=pt*y,lt[p]=G,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[g]=0,lt[p]=E>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Et/b),u.push(1-mt/C),K+=1}}for(let mt=0;mt<C;mt++)for(let pt=0;pt<b;pt++){const Et=d+pt+W*mt,Yt=d+pt+W*(mt+1),z=d+(pt+1)+W*(mt+1),j=d+(pt+1)+W*mt;l.push(Et,Yt,j),l.push(Yt,z,j),q+=6}a.addGroup(f,q,S),f+=q,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Cs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=Cs(i[e]);for(const s in n)t[s]=n[s]}return t}function cf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function au(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const lu={clone:Cs,merge:en};var hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ze extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class cu extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new P,gc=new it,vc=new it;class qe extends cu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,gc,vc),e.subVectors(vc,gc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ls=-90,cs=1;class df extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(ls,cs,t,e);s.layers=this.layers,this.add(s);const r=new qe(ls,cs,t,e);r.layers=this.layers,this.add(r);const o=new qe(ls,cs,t,e);o.layers=this.layers,this.add(o);const a=new qe(ls,cs,t,e);a.layers=this.layers,this.add(a);const l=new qe(ls,cs,t,e);l.layers=this.layers,this.add(l);const c=new qe(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class hu extends $e{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ws,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ff extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:fi});r.uniforms.tEquirect.value=e;const o=new st(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=_n),new df(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ur{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new ur(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bo extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class pf extends $e{constructor(t=null,e=1,n=1,s,r,o,a,l,c=mn,h=mn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xc extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hs=new ve,yc=new ve,zr=[],_c=new Yi,mf=new ve,Gs=new st,Vs=new qi;class Ko extends st{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),_c.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(_c)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Vs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),yc.multiplyMatrices(n,hs),Gs.matrixWorld=yc,Gs.raycast(t,zr);for(let o=0,a=zr.length;o<a;o++){const l=zr[o];l.instanceId=r,l.object=this,e.push(l)}zr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pf(new Float32Array(s*this.count),s,this.count,Al,Un));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Qo=new P,gf=new P,vf=new se;class jn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Qo.subVectors(n,e).cross(gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Qo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vf.getNormalMatrix(t),s=this.coplanarPoint(Qo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ai=new qi,Or=new P;class Il{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],v=s[10],g=s[11],p=s[12],_=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,g-f,x-p).normalize(),n[1].setComponents(l+r,d+c,g+f,x+p).normalize(),n[2].setComponents(l+o,d+h,g+m,x+_).normalize(),n[3].setComponents(l-o,d-h,g-m,x-_).normalize(),n[4].setComponents(l-a,d-u,g-v,x-y).normalize(),e===Kn)n[5].setComponents(l+a,d+u,g+v,x+y).normalize();else if(e===uo)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Or.x=s.normal.x>0?t.max.x:t.min.x,Or.y=s.normal.y>0?t.max.y:t.min.y,Or.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ir extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const po=new P,mo=new P,Mc=new ve,Hs=new wo,Br=new qi,ta=new P,Sc=new P;class uu extends Ie{constructor(t=new de,e=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)po.fromBufferAttribute(e,s-1),mo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=po.distanceTo(mo);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;Mc.copy(s).invert(),Hs.copy(t.ray).applyMatrix4(Mc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){const p=h.getX(v),_=h.getX(v+1),y=kr(this,t,Hs,l,p,_);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(f),p=kr(this,t,Hs,l,v,g);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=c){const p=kr(this,t,Hs,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=kr(this,t,Hs,l,m-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function kr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(po.fromBufferAttribute(o,s),mo.fromBufferAttribute(o,r),e.distanceSqToSegment(po,mo,ta,Sc)>n)return;ta.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ta);if(!(l<t.near||l>t.far))return{distance:l,point:Sc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class ll extends uu{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Gi extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const wc=new ve,cl=new wo,Gr=new qi,Vr=new P;class Ps extends Ie{constructor(t=new de,e=new Gi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;wc.copy(s).invert(),cl.copy(t.ray).applyMatrix4(wc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){const g=c.getX(m);Vr.fromBufferAttribute(u,g),bc(Vr,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,v=f;m<v;m++)Vr.fromBufferAttribute(u,m),bc(Vr,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function bc(i,t,e,n,s,r,o){const a=cl.distanceSqToPoint(i);if(a<e){const l=new P;cl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ue extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}class pe extends $e{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class du extends $e{constructor(t,e,n,s,r,o,a,l,c,h=ys){if(h!==ys&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ys&&(n=ki),n===void 0&&h===Es&&(n=Ts),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,s=[],r=[],o=[],a=new P,l=new ve;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ul extends On{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xf extends Ul{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Nl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Hr=new P,ea=new Nl,na=new Nl,ia=new Nl;class Vi extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Hr.subVectors(s[0],s[1]).add(s[0]),c=Hr);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),ea.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,g),na.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,g),ia.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(ea.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),na.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ia.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ea.calc(l),na.calc(l),ia.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tc(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function yf(i,t){const e=1-i;return e*e*t}function _f(i,t){return 2*(1-i)*i*t}function Mf(i,t){return i*i*t}function $s(i,t,e,n){return yf(i,t)+_f(i,e)+Mf(i,n)}function Sf(i,t){const e=1-i;return e*e*e*t}function wf(i,t){const e=1-i;return 3*e*e*i*t}function bf(i,t){return 3*(1-i)*i*i*t}function Tf(i,t){return i*i*i*t}function Js(i,t,e,n,s){return Sf(i,t)+wf(i,e)+bf(i,n)+Tf(i,s)}class fu extends On{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Js(t,s.x,r.x,o.x,a.x),Js(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ef extends On{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Js(t,s.x,r.x,o.x,a.x),Js(t,s.y,r.y,o.y,a.y),Js(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pu extends On{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Af extends On{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends On{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends On{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($s(t,s.x,r.x,o.x),$s(t,s.y,r.y,o.y),$s(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vu extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Tc(a,l.x,c.x,h.x,u.x),Tc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new it().fromArray(s))}return this}}var go=Object.freeze({__proto__:null,ArcCurve:xf,CatmullRomCurve3:Vi,CubicBezierCurve:fu,CubicBezierCurve3:Ef,EllipseCurve:Ul,LineCurve:pu,LineCurve3:Af,QuadraticBezierCurve:mu,QuadraticBezierCurve3:gu,SplineCurve:vu});class Cf extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new go[s.type]().fromJSON(s))}return this}}class vo extends Cf{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new pu(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new mu(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new fu(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new vu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ul(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class dr extends de{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,d=new it,f=new P,m=new P,v=new P;let g=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=e;_++){const y=n+_*h*s,x=Math.sin(y),T=Math.cos(y);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*x,u.y=t[E].y,u.z=t[E].x*T,o.push(u.x,u.y,u.z),d.x=_/e,d.y=E/(t.length-1),a.push(d.x,d.y);const b=l[3*E+0]*x,C=l[3*E+1],S=l[3*E+0]*T;c.push(b,C,S)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const x=y+_*t.length,T=x,E=x+t.length,b=x+t.length+1,C=x+1;r.push(T,E,C),r.push(b,C,E)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.points,t.segments,t.phiStart,t.phiLength)}}class Fl extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new P,h=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class dn extends de{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const v=[],g=n/2;let p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function _(){const x=new P,T=new P;let E=0;const b=(e-t)/n;for(let C=0;C<=r;C++){const S=[],w=C/r,L=w*(e-t)+t;for(let B=0;B<=s;B++){const N=B/s,G=N*l+a,W=Math.sin(G),X=Math.cos(G);T.x=L*W,T.y=-w*n+g,T.z=L*X,u.push(T.x,T.y,T.z),x.set(W,b,X).normalize(),d.push(x.x,x.y,x.z),f.push(N,1-w),S.push(m++)}v.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){const w=v[S][C],L=v[S+1][C],B=v[S+1][C+1],N=v[S][C+1];(t>0||S!==0)&&(h.push(w,L,N),E+=3),(e>0||S!==r-1)&&(h.push(L,B,N),E+=3)}c.addGroup(p,E,0),p+=E}function y(x){const T=m,E=new it,b=new P;let C=0;const S=x===!0?t:e,w=x===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;const L=m;for(let B=0;B<=s;B++){const G=B/s*l+a,W=Math.cos(G),X=Math.sin(G);b.x=S*X,b.y=g*w,b.z=S*W,u.push(b.x,b.y,b.z),d.push(0,w,0),E.x=W*.5+.5,E.y=X*.5*w+.5,f.push(E.x,E.y),m++}for(let B=0;B<s;B++){const N=T+B,G=L+B;x===!0?h.push(G,G+1,N):h.push(G+1,G,N),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ks extends dn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ks(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zl extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const y=new P,x=new P,T=new P;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],x),f(e[E+2],T),l(y,x,T,_)}function l(_,y,x,T){const E=T+1,b=[];for(let C=0;C<=E;C++){b[C]=[];const S=_.clone().lerp(x,C/E),w=y.clone().lerp(x,C/E),L=E-C;for(let B=0;B<=L;B++)B===0&&C===E?b[C][B]=S:b[C][B]=S.clone().lerp(w,B/L)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){const w=Math.floor(S/2);S%2===0?(d(b[C][w+1]),d(b[C+1][w]),d(b[C][w])):(d(b[C][w+1]),d(b[C+1][w+1]),d(b[C+1][w]))}}function c(_){const y=new P;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(_),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){const _=new P;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const x=g(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;o.push(x,1-T)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){const y=o[_+0],x=o[_+2],T=o[_+4],E=Math.max(y,x,T),b=Math.min(y,x,T);E>.9&&b<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function m(){const _=new P,y=new P,x=new P,T=new P,E=new it,b=new it,C=new it;for(let S=0,w=0;S<r.length;S+=9,w+=6){_.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),E.set(o[w+0],o[w+1]),b.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),T.copy(_).add(y).add(x).divideScalar(3);const L=g(T);v(E,w+0,_,L),v(b,w+2,y,L),v(C,w+4,x,L)}}function v(_,y,x,T){T<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zl(t.vertices,t.indices,t.radius,t.details)}}class Rn extends vo{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new vo().fromJSON(s))}return this}}const Pf={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=xu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=Uf(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],d=i[m+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return sr(r,o,e,a,l,f,0),o}};function xu(i,t,e,n,s){let r,o;if(s===Xf(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ec(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ec(r,i[r],i[r+1],o);return o&&To(o,o.next)&&(or(o),o=o.next),o}function Hi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(To(e,e.next)||Pe(e.prev,e,e.next)===0)){if(or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Bf(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Lf(i,n,s,r):Rf(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),or(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Df(Hi(i),t,e),sr(i,t,e,n,s,r,2)):o===2&&If(i,t,e,n,s,r):sr(Hi(i),t,e,n,s,r,1);break}}}function Rf(i){const t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ms(s,a,r,l,o,c,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Lf(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Pe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,v=a>l?a>c?a:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=hl(f,m,t,e,n),_=hl(v,g,t,e,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&ms(a,h,l,u,c,d,y.x,y.y)&&Pe(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&ms(a,h,l,u,c,d,x.x,x.y)&&Pe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&ms(a,h,l,u,c,d,y.x,y.y)&&Pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&ms(a,h,l,u,c,d,x.x,x.y)&&Pe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Df(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!To(s,r)&&yu(s,n,n.next,r)&&rr(s,r)&&rr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),or(n),or(n.next),n=i=r),n=n.next}while(n!==i);return Hi(n)}function If(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Vf(o,a)){let l=_u(o,a);o=Hi(o,o.next),l=Hi(l,l.next),sr(o,t,e,n,s,r,0),sr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Uf(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=xu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Gf(c));for(s.sort(Nf),r=0;r<s.length;r++)e=Ff(s[r],e);return e}function Nf(i,t){return i.x-t.x}function Ff(i,t){const e=zf(i,t);if(!e)return t;const n=_u(e,i);return Hi(n,n.next),Hi(e,e.next)}function zf(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ms(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),rr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Of(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Of(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function Bf(i,t,e,n){let s=i;do s.z===0&&(s.z=hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kf(s)}function kf(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ms(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Vf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hf(i,t)&&(rr(i,t)&&rr(t,i)&&Wf(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||To(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function To(i,t){return i.x===t.x&&i.y===t.y}function yu(i,t,e,n){const s=Xr(Pe(i,t,e)),r=Xr(Pe(i,t,n)),o=Xr(Pe(e,n,i)),a=Xr(Pe(e,n,t));return!!(s!==r&&o!==a||s===0&&Wr(i,e,t)||r===0&&Wr(i,n,t)||o===0&&Wr(e,i,n)||a===0&&Wr(e,t,n))}function Wr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xr(i){return i>0?1:i<0?-1:0}function Hf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function rr(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function Wf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _u(i,t){const e=new ul(i.i,i.x,i.y),n=new ul(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ec(i,t,e,n){const s=new ul(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ul(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class mi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return mi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ac(t),Cc(n,t);let o=t.length;e.forEach(Ac);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Cc(n,e[l]);const a=Pf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Ac(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Cc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class yi extends de{constructor(t=new Rn([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Yf;let y,x=!1,T,E,b,C;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,T=p.computeFrenetFrames(h,!1),E=new P,b=new P,C=new P),d||(g=0,f=0,m=0,v=0);const S=a.extractPoints(c);let w=S.shape;const L=S.holes;if(!mi.isClockWise(w)){w=w.reverse();for(let rt=0,ot=L.length;rt<ot;rt++){const R=L[rt];mi.isClockWise(R)&&(L[rt]=R.reverse())}}const N=mi.triangulateShape(w,L),G=w;for(let rt=0,ot=L.length;rt<ot;rt++){const R=L[rt];w=w.concat(R)}function W(rt,ot,R){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(ot,R)}const X=w.length,K=N.length;function q(rt,ot,R){let vt,ht,At;const xt=rt.x-ot.x,qt=rt.y-ot.y,Mt=R.x-rt.x,D=R.y-rt.y,A=xt*xt+qt*qt,H=xt*D-qt*Mt;if(Math.abs(H)>Number.EPSILON){const tt=Math.sqrt(A),ut=Math.sqrt(Mt*Mt+D*D),nt=ot.x-qt/tt,Ht=ot.y+xt/tt,St=R.x-D/ut,Ft=R.y+Mt/ut,Gt=((St-nt)*D-(Ft-Ht)*Mt)/(xt*D-qt*Mt);vt=nt+xt*Gt-rt.x,ht=Ht+qt*Gt-rt.y;const gt=vt*vt+ht*ht;if(gt<=2)return new it(vt,ht);At=Math.sqrt(gt/2)}else{let tt=!1;xt>Number.EPSILON?Mt>Number.EPSILON&&(tt=!0):xt<-Number.EPSILON?Mt<-Number.EPSILON&&(tt=!0):Math.sign(qt)===Math.sign(D)&&(tt=!0),tt?(vt=-qt,ht=xt,At=Math.sqrt(A)):(vt=xt,ht=qt,At=Math.sqrt(A/2))}return new it(vt/At,ht/At)}const lt=[];for(let rt=0,ot=G.length,R=ot-1,vt=rt+1;rt<ot;rt++,R++,vt++)R===ot&&(R=0),vt===ot&&(vt=0),lt[rt]=q(G[rt],G[R],G[vt]);const mt=[];let pt,Et=lt.concat();for(let rt=0,ot=L.length;rt<ot;rt++){const R=L[rt];pt=[];for(let vt=0,ht=R.length,At=ht-1,xt=vt+1;vt<ht;vt++,At++,xt++)At===ht&&(At=0),xt===ht&&(xt=0),pt[vt]=q(R[vt],R[At],R[xt]);mt.push(pt),Et=Et.concat(pt)}for(let rt=0;rt<g;rt++){const ot=rt/g,R=f*Math.cos(ot*Math.PI/2),vt=m*Math.sin(ot*Math.PI/2)+v;for(let ht=0,At=G.length;ht<At;ht++){const xt=W(G[ht],lt[ht],vt);Q(xt.x,xt.y,-R)}for(let ht=0,At=L.length;ht<At;ht++){const xt=L[ht];pt=mt[ht];for(let qt=0,Mt=xt.length;qt<Mt;qt++){const D=W(xt[qt],pt[qt],vt);Q(D.x,D.y,-R)}}}const Yt=m+v;for(let rt=0;rt<X;rt++){const ot=d?W(w[rt],Et[rt],Yt):w[rt];x?(b.copy(T.normals[0]).multiplyScalar(ot.x),E.copy(T.binormals[0]).multiplyScalar(ot.y),C.copy(y[0]).add(b).add(E),Q(C.x,C.y,C.z)):Q(ot.x,ot.y,0)}for(let rt=1;rt<=h;rt++)for(let ot=0;ot<X;ot++){const R=d?W(w[ot],Et[ot],Yt):w[ot];x?(b.copy(T.normals[rt]).multiplyScalar(R.x),E.copy(T.binormals[rt]).multiplyScalar(R.y),C.copy(y[rt]).add(b).add(E),Q(C.x,C.y,C.z)):Q(R.x,R.y,u/h*rt)}for(let rt=g-1;rt>=0;rt--){const ot=rt/g,R=f*Math.cos(ot*Math.PI/2),vt=m*Math.sin(ot*Math.PI/2)+v;for(let ht=0,At=G.length;ht<At;ht++){const xt=W(G[ht],lt[ht],vt);Q(xt.x,xt.y,u+R)}for(let ht=0,At=L.length;ht<At;ht++){const xt=L[ht];pt=mt[ht];for(let qt=0,Mt=xt.length;qt<Mt;qt++){const D=W(xt[qt],pt[qt],vt);x?Q(D.x,D.y+y[h-1].y,y[h-1].x+R):Q(D.x,D.y,u+R)}}}z(),j();function z(){const rt=s.length/3;if(d){let ot=0,R=X*ot;for(let vt=0;vt<K;vt++){const ht=N[vt];yt(ht[2]+R,ht[1]+R,ht[0]+R)}ot=h+g*2,R=X*ot;for(let vt=0;vt<K;vt++){const ht=N[vt];yt(ht[0]+R,ht[1]+R,ht[2]+R)}}else{for(let ot=0;ot<K;ot++){const R=N[ot];yt(R[2],R[1],R[0])}for(let ot=0;ot<K;ot++){const R=N[ot];yt(R[0]+X*h,R[1]+X*h,R[2]+X*h)}}n.addGroup(rt,s.length/3-rt,0)}function j(){const rt=s.length/3;let ot=0;et(G,ot),ot+=G.length;for(let R=0,vt=L.length;R<vt;R++){const ht=L[R];et(ht,ot),ot+=ht.length}n.addGroup(rt,s.length/3-rt,1)}function et(rt,ot){let R=rt.length;for(;--R>=0;){const vt=R;let ht=R-1;ht<0&&(ht=rt.length-1);for(let At=0,xt=h+g*2;At<xt;At++){const qt=X*At,Mt=X*(At+1),D=ot+vt+qt,A=ot+ht+qt,H=ot+ht+Mt,tt=ot+vt+Mt;Rt(D,A,H,tt)}}}function Q(rt,ot,R){l.push(rt),l.push(ot),l.push(R)}function yt(rt,ot,R){Lt(rt),Lt(ot),Lt(R);const vt=s.length/3,ht=_.generateTopUV(n,s,vt-3,vt-2,vt-1);$t(ht[0]),$t(ht[1]),$t(ht[2])}function Rt(rt,ot,R,vt){Lt(rt),Lt(ot),Lt(vt),Lt(ot),Lt(R),Lt(vt);const ht=s.length/3,At=_.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);$t(At[0]),$t(At[1]),$t(At[3]),$t(At[1]),$t(At[2]),$t(At[3])}function Lt(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function $t(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new go[s.type]().fromJSON(s)),new yi(n,t.options)}}const Yf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(a,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new it(o,1-l),new it(c,1-u),new it(d,1-m),new it(v,1-p)]:[new it(a,1-l),new it(h,1-u),new it(f,1-m),new it(g,1-p)]}};function qf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ol extends zl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ol(t.radius,t.detail)}}class Le extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const _=p*d-o;for(let y=0;y<c;y++){const x=y*u-r;m.push(x,-_,0),v.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){const y=_+c*p,x=_+c*(p+1),T=_+1+c*(p+1),E=_+1+c*p;f.push(y,x,E),f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bl extends de{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new P,m=new it;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const _=p+g,y=_,x=_+n+1,T=_+n+2,E=_+1;a.push(y,x,E),a.push(x,T,E)}}this.setIndex(a),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class fr extends de{constructor(t=new Rn([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new le(s,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(o,2));function c(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const m=d.holes;mi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){const _=m[g];mi.isClockWise(_)===!0&&(m[g]=_.reverse())}const v=mi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){const _=m[g];f=f.concat(_)}for(let g=0,p=f.length;g<p;g++){const _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=v.length;g<p;g++){const _=v[g],y=_[0]+u,x=_[1]+u,T=_[2]+u;n.push(y,x,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return jf(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new fr(n,t.curveSegments)}}function jf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class pn extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new P,d=new P,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const _=[],y=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(E+x,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const y=h[p][_+1],x=h[p][_],T=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&f.push(y,x,E),(p!==n-1||l<Math.PI)&&f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new le(m,3)),this.setAttribute("normal",new le(v,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wi extends de{constructor(t=new gu(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,l=new P,c=new it;let h=new P;const u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function v(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),p()}function g(y){h=t.getPointAt(y/e,h);const x=o.normals[y],T=o.binormals[y];for(let E=0;E<=s;E++){const b=E/s*Math.PI*2,C=Math.sin(b),S=-Math.cos(b);l.x=S*x.x+C*T.x,l.y=S*x.y+C*T.y,l.z=S*x.z+C*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){const T=(s+1)*(y-1)+(x-1),E=(s+1)*y+(x-1),b=(s+1)*y+x,C=(s+1)*(y-1)+x;m.push(T,E,C),m.push(E,b,C)}}function _(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)c.x=y/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wi(new go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class te extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pr extends te{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Zf extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $f extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Eo extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class kl extends Eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const sa=new ve,Pc=new P,Rc=new P;class Mu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Il,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rc),e.updateMatrixWorld(),sa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Lc=new ve,Ws=new P,ra=new P;class Jf extends Mu{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ws),ra.copy(n.position),ra.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ra),n.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Lc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lc)}}class Qs extends Eo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Su extends cu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kf extends Mu{constructor(){super(new Su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gi extends Eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Kf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Qf extends Eo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class tp extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}const Dc=new ve;class Gl{constructor(t,e,n=0,s=1/0){this.ray=new wo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dc),this}intersectObject(t,e=!0,n=[]){return dl(t,this,n,e),n.sort(Ic),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)dl(t[s],this,n,e);return n.sort(Ic),n}}function Ic(i,t){return i.distance-t.distance}function dl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)dl(r[o],t,e,!0)}}function Uc(i,t,e,n){const s=ep(n);switch(e){case qh:return i*t;case Zh:return i*t;case $h:return i*t*2;case Al:return i*t/s.components*s.byteLength;case Cl:return i*t/s.components*s.byteLength;case Jh:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case jh:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case Rl:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:case Ba:return Math.max(i,16)*Math.max(t,8)/4;case Fa:case Oa:return Math.max(i,8)*Math.max(t,8)/2;case ka:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ro:case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Kh:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ol:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ep(i){switch(i){case Fn:case Wh:return{byteLength:1,components:1};case er:case Xh:case Rs:return{byteLength:2,components:1};case Tl:case El:return{byteLength:2,components:4};case ki:case bl:case Un:return{byteLength:4,components:1};case Yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function np(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ep=`#define PI 3.141592653589793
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
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Np=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`struct PhysicalMaterial {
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
}`,n0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,Y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,hm=`#define DISTANCE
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
}`,um=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,xm=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,wm=`#define NORMAL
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
}`,bm=`#define PHONG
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
}`,Tm=`#define PHONG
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
}`,Em=`#define STANDARD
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
}`,Am=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Pm=`#define TOON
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
}`,Rm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Im=`uniform vec3 color;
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
}`,Um=`uniform float rotation;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:op,alphatest_fragment:ap,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:dp,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:vp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:Mp,color_fragment:Sp,color_pars_fragment:wp,color_pars_vertex:bp,color_vertex:Tp,common:Ep,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Rp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Ip,colorspace_pars_fragment:Up,envmap_fragment:Np,envmap_common_pars_fragment:Fp,envmap_pars_fragment:zp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:Zp,envmap_vertex:Bp,fog_vertex:kp,fog_pars_vertex:Gp,fog_fragment:Vp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:Xp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:qp,lights_pars_begin:jp,lights_toon_fragment:$p,lights_toon_pars_fragment:Jp,lights_phong_fragment:Kp,lights_phong_pars_fragment:Qp,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:d0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:v0,morphtarget_pars_vertex:x0,morphtarget_vertex:y0,normal_fragment_begin:_0,normal_fragment_maps:M0,normal_pars_fragment:S0,normal_pars_vertex:w0,normal_vertex:b0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:P0,opaque_fragment:R0,packing:L0,premultiplied_alpha_fragment:D0,project_vertex:I0,dithering_fragment:U0,dithering_pars_fragment:N0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:B0,shadowmap_vertex:k0,shadowmask_pars_fragment:G0,skinbase_vertex:V0,skinning_pars_vertex:H0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:Y0,specularmap_pars_fragment:q0,tonemapping_fragment:j0,tonemapping_pars_fragment:Z0,transmission_fragment:$0,transmission_pars_fragment:J0,uv_pars_fragment:K0,uv_pars_vertex:Q0,uv_vertex:tm,worldpos_vertex:em,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:om,cube_frag:am,depth_vert:lm,depth_frag:cm,distanceRGBA_vert:hm,distanceRGBA_frag:um,equirect_vert:dm,equirect_frag:fm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:gm,meshbasic_frag:vm,meshlambert_vert:xm,meshlambert_frag:ym,meshmatcap_vert:_m,meshmatcap_frag:Mm,meshnormal_vert:Sm,meshnormal_frag:wm,meshphong_vert:bm,meshphong_frag:Tm,meshphysical_vert:Em,meshphysical_frag:Am,meshtoon_vert:Cm,meshtoon_frag:Pm,points_vert:Rm,points_frag:Lm,shadow_vert:Dm,shadow_frag:Im,sprite_vert:Um,sprite_frag:Nm},Pt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Dn={basic:{uniforms:en([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:en([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:en([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:en([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:en([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:en([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:en([Pt.points,Pt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:en([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:en([Pt.common,Pt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:en([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:en([Pt.sprite,Pt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:en([Pt.common,Pt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:en([Pt.lights,Pt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Dn.physical={uniforms:en([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Yr={r:0,b:0,g:0},Ci=new ln,Fm=new ve;function zm(i,t,e,n,s,r,o){const a=new Nt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const T=m(y);T===null?p(a,l):T&&T.isColor&&(p(T,1),x=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,x){const T=m(x);T&&(T.isCubeTexture||T.mapping===So)?(h===void 0&&(h=new st(new ei(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Cs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(x.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(Ci)),h.material.toneMapped=fe.getTransfer(T.colorSpace)!==_e,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new st(new Le(2,2),new Ze({name:"BackgroundMaterial",uniforms:Cs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=fe.getTransfer(T.colorSpace)!==_e,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Yr,au(i)),n.buffers.color.setClear(Yr.r,Yr.g,Yr.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:v,addToRenderList:g,dispose:_}}function Om(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(w,L,B,N,G){let W=!1;const X=u(N,B,L);r!==X&&(r=X,c(r.object)),W=f(w,N,B,G),W&&m(w,N,B,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(w,L,B,N),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,L,B){const N=B.wireframe===!0;let G=n[w.id];G===void 0&&(G={},n[w.id]=G);let W=G[L.id];W===void 0&&(W={},G[L.id]=W);let X=W[N];return X===void 0&&(X=d(l()),W[N]=X),X}function d(w){const L=[],B=[],N=[];for(let G=0;G<e;G++)L[G]=0,B[G]=0,N[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:N,object:w,attributes:{},index:null}}function f(w,L,B,N){const G=r.attributes,W=L.attributes;let X=0;const K=B.getAttributes();for(const q in K)if(K[q].location>=0){const mt=G[q];let pt=W[q];if(pt===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(pt=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(pt=w.instanceColor)),mt===void 0||mt.attribute!==pt||pt&&mt.data!==pt.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function m(w,L,B,N){const G={},W=L.attributes;let X=0;const K=B.getAttributes();for(const q in K)if(K[q].location>=0){let mt=W[q];mt===void 0&&(q==="instanceMatrix"&&w.instanceMatrix&&(mt=w.instanceMatrix),q==="instanceColor"&&w.instanceColor&&(mt=w.instanceColor));const pt={};pt.attribute=mt,mt&&mt.data&&(pt.data=mt.data),G[q]=pt,X++}r.attributes=G,r.attributesNum=X,r.index=N}function v(){const w=r.newAttributes;for(let L=0,B=w.length;L<B;L++)w[L]=0}function g(w){p(w,0)}function p(w,L){const B=r.newAttributes,N=r.enabledAttributes,G=r.attributeDivisors;B[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),G[w]!==L&&(i.vertexAttribDivisor(w,L),G[w]=L)}function _(){const w=r.newAttributes,L=r.enabledAttributes;for(let B=0,N=L.length;B<N;B++)L[B]!==w[B]&&(i.disableVertexAttribArray(B),L[B]=0)}function y(w,L,B,N,G,W,X){X===!0?i.vertexAttribIPointer(w,L,B,G,W):i.vertexAttribPointer(w,L,B,N,G,W)}function x(w,L,B,N){v();const G=N.attributes,W=B.getAttributes(),X=L.defaultAttributeValues;for(const K in W){const q=W[K];if(q.location>=0){let lt=G[K];if(lt===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(lt=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(lt=w.instanceColor)),lt!==void 0){const mt=lt.normalized,pt=lt.itemSize,Et=t.get(lt);if(Et===void 0)continue;const Yt=Et.buffer,z=Et.type,j=Et.bytesPerElement,et=z===i.INT||z===i.UNSIGNED_INT||lt.gpuType===bl;if(lt.isInterleavedBufferAttribute){const Q=lt.data,yt=Q.stride,Rt=lt.offset;if(Q.isInstancedInterleavedBuffer){for(let Lt=0;Lt<q.locationSize;Lt++)p(q.location+Lt,Q.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Lt=0;Lt<q.locationSize;Lt++)g(q.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Lt=0;Lt<q.locationSize;Lt++)y(q.location+Lt,pt/q.locationSize,z,mt,yt*j,(Rt+pt/q.locationSize*Lt)*j,et)}else{if(lt.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)p(q.location+Q,lt.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Q=0;Q<q.locationSize;Q++)g(q.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Q=0;Q<q.locationSize;Q++)y(q.location+Q,pt/q.locationSize,z,mt,pt*j,pt/q.locationSize*Q*j,et)}}else if(X!==void 0){const mt=X[K];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(q.location,mt);break;case 3:i.vertexAttrib3fv(q.location,mt);break;case 4:i.vertexAttrib4fv(q.location,mt);break;default:i.vertexAttrib1fv(q.location,mt)}}}}_()}function T(){C();for(const w in n){const L=n[w];for(const B in L){const N=L[B];for(const G in N)h(N[G].object),delete N[G];delete L[B]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;const L=n[w.id];for(const B in L){const N=L[B];for(const G in N)h(N[G].object),delete N[G];delete L[B]}delete n[w.id]}function b(w){for(const L in n){const B=n[L];if(B[w.id]===void 0)continue;const N=B[w.id];for(const G in N)h(N[G].object),delete N[G];delete B[w.id]}}function C(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Bm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*d[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function km(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Mn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const C=b===Rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Fn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Un&&!C)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:E}}function Gm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new jn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const _=r?0:n,y=_*4;let x=p.clippingState||null;l.value=x,x=h(m,d,y,f);for(let T=0;T!==y;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Vm(i){let t=new WeakMap;function e(o,a){return a===Ia?o.mapping=ws:a===Ua&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ia||a===Ua)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ff(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const gs=4,Nc=[.125,.215,.35,.446,.526,.582],Ui=20,oa=new Su,Fc=new Nt;let aa=null,la=0,ca=0,ha=!1;const Di=(1+Math.sqrt(5))/2,us=1/Di,zc=[new P(-Di,us,0),new P(Di,us,0),new P(-us,0,Di),new P(us,0,Di),new P(0,Di,-us),new P(0,Di,us),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){aa=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(aa,la,ca),this._renderer.xr.enabled=ha,t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),aa=this._renderer.getRenderTarget(),la=this._renderer.getActiveCubeFace(),ca=this._renderer.getActiveMipmapLevel(),ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Rs,format:Mn,colorSpace:As,depthBuffer:!1},s=Oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(r)),this._blurMaterial=Wm(r,t,e)}return s}_compileMaterial(t){const e=new st(this._lodPlanes[0],t);this._renderer.compile(e,oa)}_sceneToCubeUV(t,e,n,s){const a=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Fc),h.toneMapping=pi,h.autoClear=!1;const f=new Ve({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),m=new st(new ei,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(Fc),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;qr(s,_*y,p>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ws||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;qr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,oa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zc[(s-r-1)%zc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new st(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ui-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):Ui;g>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ui}`);const p=[];let _=0;for(let b=0;b<Ui;++b){const C=b/v,S=Math.exp(-C*C/2);p.push(S),b===0?_+=S:b<g&&(_+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/_;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const x=this._sizeLods[s],T=3*x*(s>y-gs?s-y+gs:0),E=4*(this._cubeSize-x);qr(e,T,E,3*x,2*x),l.setRenderTarget(e),l.render(u,oa)}}function Hm(i){const t=[],e=[],n=[];let s=i;const r=i-gs+1+Nc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-gs?l=Nc[o-i+gs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let E=0;E<f;E++){const b=E%3*2/3-1,C=E>2?0:-1,S=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];_.set(S,v*m*E),y.set(d,g*m*E);const w=[E,E,E,E,E,E];x.set(w,p*m*E)}const T=new de;T.setAttribute("position",new we(_,v)),T.setAttribute("uv",new we(y,g)),T.setAttribute("faceIndex",new we(x,p)),t.push(T),s>gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oc(i,t,e){const n=new xi(i,t,e);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wm(i,t,e){const n=new Float32Array(Ui),s=new P(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Bc(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function kc(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Vl(){return`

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
	`}function Xm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ia||l===Ua,h=l===ws||l===bs;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new fl(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new fl(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ym(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ps("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qm(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,m=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let y=0,x=_.length;y<x;y+=3){const T=_[y+0],E=_[y+1],b=_[y+2];d.push(T,E,E,b,b,T)}}else if(m!==void 0){const _=m.array;v=m.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const T=y+0,E=y+1,b=y+2;d.push(T,E,E,b,b,T)}}else return;const g=new(eu(d)?ou:ru)(d,1);g.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function jm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $m(i,t,e){const n=new WeakMap,s=new Me;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let T=a.attributes.position.count*x,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const b=new Float32Array(T*E*4*u),C=new iu(b,T,E,u);C.type=Un,C.needsUpdate=!0;const S=x*4;for(let L=0;L<u;L++){const B=p[L],N=_[L],G=y[L],W=T*E*4*L;for(let X=0;X<B.count;X++){const K=X*S;m===!0&&(s.fromBufferAttribute(B,X),b[W+K+0]=s.x,b[W+K+1]=s.y,b[W+K+2]=s.z,b[W+K+3]=0),v===!0&&(s.fromBufferAttribute(N,X),b[W+K+4]=s.x,b[W+K+5]=s.y,b[W+K+6]=s.z,b[W+K+7]=0),g===!0&&(s.fromBufferAttribute(G,X),b[W+K+8]=s.x,b[W+K+9]=s.y,b[W+K+10]=s.z,b[W+K+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new it(T,E)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Jm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const bu=new $e,Gc=new du(1,1),Tu=new iu,Eu=new Jd,Au=new hu,Vc=[],Hc=[],Wc=new Float32Array(16),Xc=new Float32Array(9),Yc=new Float32Array(4);function Ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ao(i,t){let e=Hc[t];e===void 0&&(e=new Int32Array(t),Hc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Km(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,n))return;Yc.set(n),i.uniformMatrix2fv(this.addr,!1,Yc),ze(e,n)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,n))return;Xc.set(n),i.uniformMatrix3fv(this.addr,!1,Xc),ze(e,n)}}function sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),ze(e,n)}}function rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function fg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gc.compareFunction=tu,r=Gc):r=bu,e.setTexture2D(t||r,s)}function pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Eu,s)}function mg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Au,s)}function gg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Tu,s)}function vg(i){switch(i){case 5126:return Km;case 35664:return Qm;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return og;case 35668:case 35672:return ag;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}function xg(i,t){i.uniform1fv(this.addr,t)}function yg(i,t){const e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function _g(i,t){const e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function Mg(i,t){const e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function Sg(i,t){const e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wg(i,t){const e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bg(i,t){const e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Tg(i,t){i.uniform1iv(this.addr,t)}function Eg(i,t){i.uniform2iv(this.addr,t)}function Ag(i,t){i.uniform3iv(this.addr,t)}function Cg(i,t){i.uniform4iv(this.addr,t)}function Pg(i,t){i.uniform1uiv(this.addr,t)}function Rg(i,t){i.uniform2uiv(this.addr,t)}function Lg(i,t){i.uniform3uiv(this.addr,t)}function Dg(i,t){i.uniform4uiv(this.addr,t)}function Ig(i,t,e){const n=this.cache,s=t.length,r=Ao(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bu,r[o])}function Ug(i,t,e){const n=this.cache,s=t.length,r=Ao(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Eu,r[o])}function Ng(i,t,e){const n=this.cache,s=t.length,r=Ao(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Au,r[o])}function Fg(i,t,e){const n=this.cache,s=t.length,r=Ao(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Tu,r[o])}function zg(i){switch(i){case 5126:return xg;case 35664:return yg;case 35665:return _g;case 35666:return Mg;case 35674:return Sg;case 35675:return wg;case 35676:return bg;case 5124:case 35670:return Tg;case 35667:case 35671:return Eg;case 35668:case 35672:return Ag;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Rg;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Ng;case 36289:case 36303:case 36311:case 36292:return Fg}}class Og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}}class Bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}}class kg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ua=/(\w+)(\])?(\[|\.)?/g;function qc(i,t){i.seq.push(t),i.map[t.id]=t}function Gg(i,t,e){const n=i.name,s=n.length;for(ua.lastIndex=0;;){const r=ua.exec(n),o=ua.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qc(e,c===void 0?new Og(a,i,t):new Bg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new kg(a),qc(e,u)),e=u}}}class oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Gg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function jc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vg=37297;let Hg=0;function Wg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Zc=new se;function Xg(i){fe._getMatrix(Zc,fe.workingColorSpace,i);const t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case ho:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $c(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wg(i.getShaderSource(t),o)}else return s}function Yg(i,t){const e=Xg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qg(i,t){let e;switch(t){case cd:e="Linear";break;case hd:e="Reinhard";break;case ud:e="Cineon";break;case Vh:e="ACESFilmic";break;case fd:e="AgX";break;case pd:e="Neutral";break;case dd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const jr=new P;function jg(){fe.getLuminanceCoefficients(jr);const i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function $g(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qs(i){return i!==""}function Jc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(i){return i.replace(Kg,tv)}const Qg=new Map;function tv(i,t){let e=re[t];if(e===void 0){const n=Qg.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}const ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(i){return i.replace(ev,nv)}function nv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function th(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function iv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function sv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ws:case bs:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function ov(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gh:t="ENVMAP_BLENDING_MULTIPLY";break;case ad:t="ENVMAP_BLENDING_MIX";break;case ld:t="ENVMAP_BLENDING_ADD";break}return t}function av(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=iv(e),c=sv(e),h=rv(e),u=ov(e),d=av(e),f=Zg(e),m=$g(r),v=s.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(g=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?re.tonemapping_pars_fragment:"",e.toneMapping!==pi?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),o=pl(o),o=Jc(o,e),o=Kc(o,e),a=pl(a),a=Jc(a,e),a=Kc(a,e),o=Qc(o),a=Qc(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+g+o,x=_+p+a,T=jc(s,s.VERTEX_SHADER,y),E=jc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(L){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(T).trim(),G=s.getShaderInfoLog(E).trim();let W=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,E);else{const K=$c(s,T,"vertex"),q=$c(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+K+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||G==="")&&(X=!1);X&&(L.diagnostics={runnable:W,programLog:B,vertexShader:{log:N,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(T),s.deleteShader(E),C=new oo(s,v),S=Jg(s,v)}let C;this.getUniforms=function(){return C===void 0&&b(this),C};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,Vg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}let cv=0;class hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new uv(t),e.set(t,n)),n}}class uv{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}}function dv(i,t,e,n,s,r,o){const a=new Dl,l=new hv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,L,B,N){const G=B.fog,W=N.geometry,X=S.isMeshStandardMaterial?B.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),q=K&&K.mapping===So?K.image.height:null,lt=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=mt!==void 0?mt.length:0;let Et=0;W.morphAttributes.position!==void 0&&(Et=1),W.morphAttributes.normal!==void 0&&(Et=2),W.morphAttributes.color!==void 0&&(Et=3);let Yt,z,j,et;if(lt){const ge=Dn[lt];Yt=ge.vertexShader,z=ge.fragmentShader}else Yt=S.vertexShader,z=S.fragmentShader,l.update(S),j=l.getVertexShaderID(S),et=l.getFragmentShaderID(S);const Q=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Rt=N.isInstancedMesh===!0,Lt=N.isBatchedMesh===!0,$t=!!S.map,rt=!!S.matcap,ot=!!K,R=!!S.aoMap,vt=!!S.lightMap,ht=!!S.bumpMap,At=!!S.normalMap,xt=!!S.displacementMap,qt=!!S.emissiveMap,Mt=!!S.metalnessMap,D=!!S.roughnessMap,A=S.anisotropy>0,H=S.clearcoat>0,tt=S.dispersion>0,ut=S.iridescence>0,nt=S.sheen>0,Ht=S.transmission>0,St=A&&!!S.anisotropyMap,Ft=H&&!!S.clearcoatMap,Gt=H&&!!S.clearcoatNormalMap,gt=H&&!!S.clearcoatRoughnessMap,Ut=ut&&!!S.iridescenceMap,jt=ut&&!!S.iridescenceThicknessMap,Kt=nt&&!!S.sheenColorMap,kt=nt&&!!S.sheenRoughnessMap,ae=!!S.specularMap,ie=!!S.specularColorMap,me=!!S.specularIntensityMap,k=Ht&&!!S.transmissionMap,Ct=Ht&&!!S.thicknessMap,Z=!!S.gradientMap,ct=!!S.alphaMap,It=S.alphaTest>0,Dt=!!S.alphaHash,Jt=!!S.extensions;let be=pi;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(be=i.toneMapping);const Oe={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:z,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:et,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&N._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&N.instanceColor!==null,instancingMorph:Rt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:As,alphaToCoverage:!!S.alphaToCoverage,map:$t,matcap:rt,envMap:ot,envMapMode:ot&&K.mapping,envMapCubeUVHeight:q,aoMap:R,lightMap:vt,bumpMap:ht,normalMap:At,displacementMap:d&&xt,emissiveMap:qt,normalMapObjectSpace:At&&S.normalMapType===xd,normalMapTangentSpace:At&&S.normalMapType===Qh,metalnessMap:Mt,roughnessMap:D,anisotropy:A,anisotropyMap:St,clearcoat:H,clearcoatMap:Ft,clearcoatNormalMap:Gt,clearcoatRoughnessMap:gt,dispersion:tt,iridescence:ut,iridescenceMap:Ut,iridescenceThicknessMap:jt,sheen:nt,sheenColorMap:Kt,sheenRoughnessMap:kt,specularMap:ae,specularColorMap:ie,specularIntensityMap:me,transmission:Ht,transmissionMap:k,thicknessMap:Ct,gradientMap:Z,opaque:S.transparent===!1&&S.blending===Bi&&S.alphaToCoverage===!1,alphaMap:ct,alphaTest:It,alphaHash:Dt,combine:S.combine,mapUv:$t&&v(S.map.channel),aoMapUv:R&&v(S.aoMap.channel),lightMapUv:vt&&v(S.lightMap.channel),bumpMapUv:ht&&v(S.bumpMap.channel),normalMapUv:At&&v(S.normalMap.channel),displacementMapUv:xt&&v(S.displacementMap.channel),emissiveMapUv:qt&&v(S.emissiveMap.channel),metalnessMapUv:Mt&&v(S.metalnessMap.channel),roughnessMapUv:D&&v(S.roughnessMap.channel),anisotropyMapUv:St&&v(S.anisotropyMap.channel),clearcoatMapUv:Ft&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(S.sheenRoughnessMap.channel),specularMapUv:ae&&v(S.specularMap.channel),specularColorMapUv:ie&&v(S.specularColorMap.channel),specularIntensityMapUv:me&&v(S.specularIntensityMap.channel),transmissionMapUv:k&&v(S.transmissionMap.channel),thicknessMapUv:Ct&&v(S.thicknessMap.channel),alphaMapUv:ct&&v(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(At||A),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&($t||ct),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:yt,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Et,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:$t&&S.map.isVideoTexture===!0&&fe.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:qt&&S.emissiveMap.isVideoTexture===!0&&fe.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ye,flipSided:S.side===ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Jt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&S.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)w.push(L),w.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(w,S),y(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function _(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const w=m[S.type];let L;if(w){const B=Dn[w];L=lu.clone(B.uniforms)}else L=S.uniforms;return L}function T(S,w){let L;for(let B=0,N=h.length;B<N;B++){const G=h[B];if(G.cacheKey===w){L=G,++L.usedTimes;break}}return L===void 0&&(L=new lv(i,w,S,r),h.push(L)),L}function E(S){if(--S.usedTimes===0){const w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function b(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:E,releaseShaderCache:b,programs:h,dispose:C}}function fv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function eh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,v,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),t++,p}function a(u,d,f,m,v,g){const p=o(u,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,v,g){const p=o(u,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||pv),n.length>1&&n.sort(d||eh),s.length>1&&s.sort(d||eh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function mv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new nh,i.set(n,[o])):s>=r.length?(o=new nh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Nt};break;case"SpotLight":e={position:new P,direction:new P,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function vv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let xv=0;function yv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _v(i){const t=new gv,e=vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new ve,o=new ve;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,_=0,y=0,x=0,T=0,E=0,b=0;c.sort(yv);for(let S=0,w=c.length;S<w;S++){const L=c[S],B=L.color,N=L.intensity,G=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=B.r*N,u+=B.g*N,d+=B.b*N;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],N);b++}else if(L.isDirectionalLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,q=e.get(L);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=X,f++}else if(L.isSpotLight){const X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(B).multiplyScalar(N),X.distance=G,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[v]=X;const K=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,K.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[v]=K.matrix,L.castShadow){const q=e.get(L);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=W,x++}v++}else if(L.isRectAreaLight){const X=t.get(L);X.color.copy(B).multiplyScalar(N),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=X,g++}else if(L.isPointLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const K=L.shadow,q=e.get(L);q.shadowIntensity=K.intensity,q.shadowBias=K.bias,q.shadowNormalBias=K.normalBias,q.shadowRadius=K.radius,q.shadowMapSize=K.mapSize,q.shadowCameraNear=K.camera.near,q.shadowCameraFar=K.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=X,m++}else if(L.isHemisphereLight){const X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(N),X.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[p]=X,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=b,C.directionalLength=f,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=b,n.version=xv++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function ih(i){const t=new _v(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Mv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ih(i),t.set(s,[a])):r>=o.length?(a=new ih(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`;function bv(i,t,e){let n=new Il;const s=new it,r=new it,o=new Me,a=new Zf({depthPacking:vd}),l=new $f,c={},h=e.maxTextureSize,u={[Nn]:ke,[ke]:Nn,[ye]:ye},d=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Sv,fragmentShader:wv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new de;m.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new st(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let p=this.type;this.render=function(E,b,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const S=i.getRenderTarget(),w=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(fi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const N=p!==qn&&this.type===qn,G=p===qn&&this.type!==qn;for(let W=0,X=E.length;W<X;W++){const K=E[W],q=K.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const lt=q.getFrameExtents();if(s.multiply(lt),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,q.mapSize.y=r.y)),q.map===null||N===!0||G===!0){const pt=this.type!==qn?{minFilter:mn,magFilter:mn}:{};q.map!==null&&q.map.dispose(),q.map=new xi(s.x,s.y,pt),q.map.texture.name=K.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const mt=q.getViewportCount();for(let pt=0;pt<mt;pt++){const Et=q.getViewport(pt);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),B.viewport(o),q.updateMatrices(K,pt),n=q.getFrustum(),x(b,C,q.camera,K,this.type)}q.isPointLightShadow!==!0&&this.type===qn&&_(q,C),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,w,L)};function _(E,b){const C=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new xi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,C,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,C,f,v,null)}function y(E,b,C,S){let w=null;const L=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)w=L;else if(w=C.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const B=w.uuid,N=b.uuid;let G=c[B];G===void 0&&(G={},c[B]=G);let W=G[N];W===void 0&&(W=w.clone(),G[N]=W,b.addEventListener("dispose",T)),w=W}if(w.visible=b.visible,w.wireframe=b.wireframe,S===qn?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:u[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const B=i.properties.get(w);B.light=C}return w}function x(E,b,C,S,w){if(E.visible===!1)return;if(E.layers.test(b.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const N=t.update(E),G=E.material;if(Array.isArray(G)){const W=N.groups;for(let X=0,K=W.length;X<K;X++){const q=W[X],lt=G[q.materialIndex];if(lt&&lt.visible){const mt=y(E,lt,S,w);E.onBeforeShadow(i,E,b,C,N,mt,q),i.renderBufferDirect(C,null,N,mt,E,q),E.onAfterShadow(i,E,b,C,N,mt,q)}}}else if(G.visible){const W=y(E,G,S,w);E.onBeforeShadow(i,E,b,C,N,W,null),i.renderBufferDirect(C,null,N,W,E,null),E.onAfterShadow(i,E,b,C,N,W,null)}}const B=E.children;for(let N=0,G=B.length;N<G;N++)x(B[N],b,C,S,w)}function T(E){E.target.removeEventListener("dispose",T);for(const C in c){const S=c[C],w=E.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const Tv={[Ea]:Aa,[Ca]:La,[Pa]:Da,[Ss]:Ra,[Aa]:Ea,[La]:Ca,[Da]:Pa,[Ra]:Ss};function Ev(i,t){function e(){let k=!1;const Ct=new Me;let Z=null;const ct=new Me(0,0,0,0);return{setMask:function(It){Z!==It&&!k&&(i.colorMask(It,It,It,It),Z=It)},setLocked:function(It){k=It},setClear:function(It,Dt,Jt,be,Oe){Oe===!0&&(It*=be,Dt*=be,Jt*=be),Ct.set(It,Dt,Jt,be),ct.equals(Ct)===!1&&(i.clearColor(It,Dt,Jt,be),ct.copy(Ct))},reset:function(){k=!1,Z=null,ct.set(-1,0,0,0)}}}function n(){let k=!1,Ct=!1,Z=null,ct=null,It=null;return{setReversed:function(Dt){if(Ct!==Dt){const Jt=t.get("EXT_clip_control");Ct?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);const be=It;It=null,this.setClear(be)}Ct=Dt},getReversed:function(){return Ct},setTest:function(Dt){Dt?Q(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(Dt){Z!==Dt&&!k&&(i.depthMask(Dt),Z=Dt)},setFunc:function(Dt){if(Ct&&(Dt=Tv[Dt]),ct!==Dt){switch(Dt){case Ea:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case Ra:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Dt}},setLocked:function(Dt){k=Dt},setClear:function(Dt){It!==Dt&&(Ct&&(Dt=1-Dt),i.clearDepth(Dt),It=Dt)},reset:function(){k=!1,Z=null,ct=null,It=null,Ct=!1}}}function s(){let k=!1,Ct=null,Z=null,ct=null,It=null,Dt=null,Jt=null,be=null,Oe=null;return{setTest:function(ge){k||(ge?Q(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(ge){Ct!==ge&&!k&&(i.stencilMask(ge),Ct=ge)},setFunc:function(ge,cn,sn){(Z!==ge||ct!==cn||It!==sn)&&(i.stencilFunc(ge,cn,sn),Z=ge,ct=cn,It=sn)},setOp:function(ge,cn,sn){(Dt!==ge||Jt!==cn||be!==sn)&&(i.stencilOp(ge,cn,sn),Dt=ge,Jt=cn,be=sn)},setLocked:function(ge){k=ge},setClear:function(ge){Oe!==ge&&(i.clearStencil(ge),Oe=ge)},reset:function(){k=!1,Ct=null,Z=null,ct=null,It=null,Dt=null,Jt=null,be=null,Oe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,T=null,E=null,b=new Nt(0,0,0),C=0,S=!1,w=null,L=null,B=null,N=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=K>=2);let lt=null,mt={};const pt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Yt=new Me().fromArray(pt),z=new Me().fromArray(Et);function j(k,Ct,Z,ct){const It=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(k,Dt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<Z;Jt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(Ct+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Dt}const et={};et[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(Ss),ht(!1),At(jl),Q(i.CULL_FACE),R(fi);function Q(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function yt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Rt(k,Ct){return u[k]!==Ct?(i.bindFramebuffer(k,Ct),u[k]=Ct,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ct),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Lt(k,Ct){let Z=f,ct=!1;if(k){Z=d.get(Ct),Z===void 0&&(Z=[],d.set(Ct,Z));const It=k.textures;if(Z.length!==It.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,Jt=It.length;Dt<Jt;Dt++)Z[Dt]=i.COLOR_ATTACHMENT0+Dt;Z.length=It.length,ct=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ct=!0);ct&&i.drawBuffers(Z)}function $t(k){return m!==k?(i.useProgram(k),m=k,!0):!1}const rt={[Ii]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};rt[Yu]=i.MIN,rt[qu]=i.MAX;const ot={[ju]:i.ZERO,[Zu]:i.ONE,[$u]:i.SRC_COLOR,[ba]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Ta]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[sd]:i.ONE_MINUS_CONSTANT_COLOR,[rd]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function R(k,Ct,Z,ct,It,Dt,Jt,be,Oe,ge){if(k===fi){v===!0&&(yt(i.BLEND),v=!1);return}if(v===!1&&(Q(i.BLEND),v=!0),k!==Hu){if(k!==g||ge!==S){if((p!==Ii||x!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,x=Ii),ge)switch(k){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case je:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case je:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,y=null,T=null,E=null,b.set(0,0,0),C=0,g=k,S=ge}return}It=It||Ct,Dt=Dt||Z,Jt=Jt||ct,(Ct!==p||It!==x)&&(i.blendEquationSeparate(rt[Ct],rt[It]),p=Ct,x=It),(Z!==_||ct!==y||Dt!==T||Jt!==E)&&(i.blendFuncSeparate(ot[Z],ot[ct],ot[Dt],ot[Jt]),_=Z,y=ct,T=Dt,E=Jt),(be.equals(b)===!1||Oe!==C)&&(i.blendColor(be.r,be.g,be.b,Oe),b.copy(be),C=Oe),g=k,S=!1}function vt(k,Ct){k.side===ye?yt(i.CULL_FACE):Q(i.CULL_FACE);let Z=k.side===ke;Ct&&(Z=!Z),ht(Z),k.blending===Bi&&k.transparent===!1?R(fi):R(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const ct=k.stencilWrite;a.setTest(ct),ct&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),qt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function At(k){k!==Gu?(Q(i.CULL_FACE),k!==L&&(k===jl?i.cullFace(i.BACK):k===Vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),L=k}function xt(k){k!==B&&(X&&i.lineWidth(k),B=k)}function qt(k,Ct,Z){k?(Q(i.POLYGON_OFFSET_FILL),(N!==Ct||G!==Z)&&(i.polygonOffset(Ct,Z),N=Ct,G=Z)):yt(i.POLYGON_OFFSET_FILL)}function Mt(k){k?Q(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function D(k){k===void 0&&(k=i.TEXTURE0+W-1),lt!==k&&(i.activeTexture(k),lt=k)}function A(k,Ct,Z){Z===void 0&&(lt===null?Z=i.TEXTURE0+W-1:Z=lt);let ct=mt[Z];ct===void 0&&(ct={type:void 0,texture:void 0},mt[Z]=ct),(ct.type!==k||ct.texture!==Ct)&&(lt!==Z&&(i.activeTexture(Z),lt=Z),i.bindTexture(k,Ct||et[k]),ct.type=k,ct.texture=Ct)}function H(){const k=mt[lt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Gt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(k){Yt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Yt.copy(k))}function kt(k){z.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),z.copy(k))}function ae(k,Ct){let Z=c.get(Ct);Z===void 0&&(Z=new WeakMap,c.set(Ct,Z));let ct=Z.get(k);ct===void 0&&(ct=i.getUniformBlockIndex(Ct,k.name),Z.set(k,ct))}function ie(k,Ct){const ct=c.get(Ct).get(k);l.get(Ct)!==ct&&(i.uniformBlockBinding(Ct,ct,k.__bindingPointIndex),l.set(Ct,ct))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,mt={},u={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,T=null,E=null,b=new Nt(0,0,0),C=0,S=!1,w=null,L=null,B=null,N=null,G=null,Yt.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:yt,bindFramebuffer:Rt,drawBuffers:Lt,useProgram:$t,setBlending:R,setMaterial:vt,setFlipSided:ht,setCullFace:At,setLineWidth:xt,setPolygonOffset:qt,setScissorTest:Mt,activeTexture:D,bindTexture:A,unbindTexture:H,compressedTexImage2D:tt,compressedTexImage3D:ut,texImage2D:Ut,texImage3D:jt,updateUBOMapping:ae,uniformBlockBinding:ie,texStorage2D:Gt,texStorage3D:gt,texSubImage2D:nt,texSubImage3D:Ht,compressedTexSubImage2D:St,compressedTexSubImage3D:Ft,scissor:Kt,viewport:kt,reset:me}}function Av(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,A){return f?new OffscreenCanvas(D,A):fo("canvas")}function v(D,A,H){let tt=1;const ut=Mt(D);if((ut.width>H||ut.height>H)&&(tt=H/Math.max(ut.width,ut.height)),tt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const nt=Math.floor(tt*ut.width),Ht=Math.floor(tt*ut.height);u===void 0&&(u=m(nt,Ht));const St=A?m(nt,Ht):u;return St.width=nt,St.height=Ht,St.getContext("2d").drawImage(D,0,0,nt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+nt+"x"+Ht+")."),St}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,A,H,tt,ut=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let nt=A;if(A===i.RED&&(H===i.FLOAT&&(nt=i.R32F),H===i.HALF_FLOAT&&(nt=i.R16F),H===i.UNSIGNED_BYTE&&(nt=i.R8)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(nt=i.R8UI),H===i.UNSIGNED_SHORT&&(nt=i.R16UI),H===i.UNSIGNED_INT&&(nt=i.R32UI),H===i.BYTE&&(nt=i.R8I),H===i.SHORT&&(nt=i.R16I),H===i.INT&&(nt=i.R32I)),A===i.RG&&(H===i.FLOAT&&(nt=i.RG32F),H===i.HALF_FLOAT&&(nt=i.RG16F),H===i.UNSIGNED_BYTE&&(nt=i.RG8)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(nt=i.RG8UI),H===i.UNSIGNED_SHORT&&(nt=i.RG16UI),H===i.UNSIGNED_INT&&(nt=i.RG32UI),H===i.BYTE&&(nt=i.RG8I),H===i.SHORT&&(nt=i.RG16I),H===i.INT&&(nt=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),H===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),H===i.UNSIGNED_INT&&(nt=i.RGB32UI),H===i.BYTE&&(nt=i.RGB8I),H===i.SHORT&&(nt=i.RGB16I),H===i.INT&&(nt=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),H===i.UNSIGNED_INT&&(nt=i.RGBA32UI),H===i.BYTE&&(nt=i.RGBA8I),H===i.SHORT&&(nt=i.RGBA16I),H===i.INT&&(nt=i.RGBA32I)),A===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),A===i.RGBA){const Ht=ut?ho:fe.getTransfer(tt);H===i.FLOAT&&(nt=i.RGBA32F),H===i.HALF_FLOAT&&(nt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(nt=Ht===_e?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(D,A){let H;return D?A===null||A===ki||A===Ts?H=i.DEPTH24_STENCIL8:A===Un?H=i.DEPTH32F_STENCIL8:A===er&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ki||A===Ts?H=i.DEPTH_COMPONENT24:A===Un?H=i.DEPTH_COMPONENT32F:A===er&&(H=i.DEPTH_COMPONENT16),H}function T(D,A){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==mn&&D.minFilter!==_n?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function E(D){const A=D.target;A.removeEventListener("dispose",E),C(A),A.isVideoTexture&&h.delete(A)}function b(D){const A=D.target;A.removeEventListener("dispose",b),w(A)}function C(D){const A=n.get(D);if(A.__webglInit===void 0)return;const H=D.source,tt=d.get(H);if(tt){const ut=tt[A.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&S(D),Object.keys(tt).length===0&&d.delete(H)}n.remove(D)}function S(D){const A=n.get(D);i.deleteTexture(A.__webglTexture);const H=D.source,tt=d.get(H);delete tt[A.__cacheKey],o.memory.textures--}function w(D){const A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(A.__webglFramebuffer[tt]))for(let ut=0;ut<A.__webglFramebuffer[tt].length;ut++)i.deleteFramebuffer(A.__webglFramebuffer[tt][ut]);else i.deleteFramebuffer(A.__webglFramebuffer[tt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[tt])}else{if(Array.isArray(A.__webglFramebuffer))for(let tt=0;tt<A.__webglFramebuffer.length;tt++)i.deleteFramebuffer(A.__webglFramebuffer[tt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let tt=0;tt<A.__webglColorRenderbuffer.length;tt++)A.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[tt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const H=D.textures;for(let tt=0,ut=H.length;tt<ut;tt++){const nt=n.get(H[tt]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(H[tt])}n.remove(D)}let L=0;function B(){L=0}function N(){const D=L;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function G(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function W(D,A){const H=n.get(D);if(D.isVideoTexture&&xt(D),D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){const tt=D.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(H,D,A);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function X(D,A){const H=n.get(D);if(D.version>0&&H.__version!==D.version){z(H,D,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function K(D,A){const H=n.get(D);if(D.version>0&&H.__version!==D.version){z(H,D,A);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function q(D,A){const H=n.get(D);if(D.version>0&&H.__version!==D.version){j(H,D,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}const lt={[Ce]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},mt={[mn]:i.NEAREST,[md]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},pt={[yd]:i.NEVER,[Td]:i.ALWAYS,[_d]:i.LESS,[tu]:i.LEQUAL,[Md]:i.EQUAL,[bd]:i.GEQUAL,[Sd]:i.GREATER,[wd]:i.NOTEQUAL};function Et(D,A){if(A.type===Un&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===_n||A.magFilter===Do||A.magFilter===_r||A.magFilter===Fi||A.minFilter===_n||A.minFilter===Do||A.minFilter===_r||A.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,lt[A.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,lt[A.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,lt[A.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,mt[A.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,mt[A.minFilter]),A.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,pt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==_r&&A.minFilter!==Fi||A.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Yt(D,A){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",E));const tt=A.source;let ut=d.get(tt);ut===void 0&&(ut={},d.set(tt,ut));const nt=G(A);if(nt!==D.__cacheKey){ut[nt]===void 0&&(ut[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ut[nt].usedTimes++;const Ht=ut[D.__cacheKey];Ht!==void 0&&(ut[D.__cacheKey].usedTimes--,Ht.usedTimes===0&&S(A)),D.__cacheKey=nt,D.__webglTexture=ut[nt].texture}return H}function z(D,A,H){let tt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(tt=i.TEXTURE_3D);const ut=Yt(D,A),nt=A.source;e.bindTexture(tt,D.__webglTexture,i.TEXTURE0+H);const Ht=n.get(nt);if(nt.version!==Ht.__version||ut===!0){e.activeTexture(i.TEXTURE0+H);const St=fe.getPrimaries(fe.workingColorSpace),Ft=A.colorSpace===hi?null:fe.getPrimaries(A.colorSpace),Gt=A.colorSpace===hi||St===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let gt=v(A.image,!1,s.maxTextureSize);gt=qt(A,gt);const Ut=r.convert(A.format,A.colorSpace),jt=r.convert(A.type);let Kt=y(A.internalFormat,Ut,jt,A.colorSpace,A.isVideoTexture);Et(tt,A);let kt;const ae=A.mipmaps,ie=A.isVideoTexture!==!0,me=Ht.__version===void 0||ut===!0,k=nt.dataReady,Ct=T(A,gt);if(A.isDepthTexture)Kt=x(A.format===Es,A.type),me&&(ie?e.texStorage2D(i.TEXTURE_2D,1,Kt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,gt.width,gt.height,0,Ut,jt,null));else if(A.isDataTexture)if(ae.length>0){ie&&me&&e.texStorage2D(i.TEXTURE_2D,Ct,Kt,ae[0].width,ae[0].height);for(let Z=0,ct=ae.length;Z<ct;Z++)kt=ae[Z],ie?k&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,kt.width,kt.height,Ut,jt,kt.data):e.texImage2D(i.TEXTURE_2D,Z,Kt,kt.width,kt.height,0,Ut,jt,kt.data);A.generateMipmaps=!1}else ie?(me&&e.texStorage2D(i.TEXTURE_2D,Ct,Kt,gt.width,gt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Ut,jt,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,gt.width,gt.height,0,Ut,jt,gt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ie&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Kt,ae[0].width,ae[0].height,gt.depth);for(let Z=0,ct=ae.length;Z<ct;Z++)if(kt=ae[Z],A.format!==Mn)if(Ut!==null)if(ie){if(k)if(A.layerUpdates.size>0){const It=Uc(kt.width,kt.height,A.format,A.type);for(const Dt of A.layerUpdates){const Jt=kt.data.subarray(Dt*It/kt.data.BYTES_PER_ELEMENT,(Dt+1)*It/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Dt,kt.width,kt.height,1,Ut,Jt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,kt.width,kt.height,gt.depth,Ut,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Kt,kt.width,kt.height,gt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,kt.width,kt.height,gt.depth,Ut,jt,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Kt,kt.width,kt.height,gt.depth,0,Ut,jt,kt.data)}else{ie&&me&&e.texStorage2D(i.TEXTURE_2D,Ct,Kt,ae[0].width,ae[0].height);for(let Z=0,ct=ae.length;Z<ct;Z++)kt=ae[Z],A.format!==Mn?Ut!==null?ie?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,kt.width,kt.height,Ut,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Kt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?k&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,kt.width,kt.height,Ut,jt,kt.data):e.texImage2D(i.TEXTURE_2D,Z,Kt,kt.width,kt.height,0,Ut,jt,kt.data)}else if(A.isDataArrayTexture)if(ie){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,Kt,gt.width,gt.height,gt.depth),k)if(A.layerUpdates.size>0){const Z=Uc(gt.width,gt.height,A.format,A.type);for(const ct of A.layerUpdates){const It=gt.data.subarray(ct*Z/gt.data.BYTES_PER_ELEMENT,(ct+1)*Z/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,gt.width,gt.height,1,Ut,jt,It)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ut,jt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,gt.width,gt.height,gt.depth,0,Ut,jt,gt.data);else if(A.isData3DTexture)ie?(me&&e.texStorage3D(i.TEXTURE_3D,Ct,Kt,gt.width,gt.height,gt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ut,jt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,gt.width,gt.height,gt.depth,0,Ut,jt,gt.data);else if(A.isFramebufferTexture){if(me)if(ie)e.texStorage2D(i.TEXTURE_2D,Ct,Kt,gt.width,gt.height);else{let Z=gt.width,ct=gt.height;for(let It=0;It<Ct;It++)e.texImage2D(i.TEXTURE_2D,It,Kt,Z,ct,0,Ut,jt,null),Z>>=1,ct>>=1}}else if(ae.length>0){if(ie&&me){const Z=Mt(ae[0]);e.texStorage2D(i.TEXTURE_2D,Ct,Kt,Z.width,Z.height)}for(let Z=0,ct=ae.length;Z<ct;Z++)kt=ae[Z],ie?k&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ut,jt,kt):e.texImage2D(i.TEXTURE_2D,Z,Kt,Ut,jt,kt);A.generateMipmaps=!1}else if(ie){if(me){const Z=Mt(gt);e.texStorage2D(i.TEXTURE_2D,Ct,Kt,Z.width,Z.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,jt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Ut,jt,gt);g(A)&&p(tt),Ht.__version=nt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function j(D,A,H){if(A.image.length!==6)return;const tt=Yt(D,A),ut=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+H);const nt=n.get(ut);if(ut.version!==nt.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);const Ht=fe.getPrimaries(fe.workingColorSpace),St=A.colorSpace===hi?null:fe.getPrimaries(A.colorSpace),Ft=A.colorSpace===hi||Ht===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const Gt=A.isCompressedTexture||A.image[0].isCompressedTexture,gt=A.image[0]&&A.image[0].isDataTexture,Ut=[];for(let ct=0;ct<6;ct++)!Gt&&!gt?Ut[ct]=v(A.image[ct],!0,s.maxCubemapSize):Ut[ct]=gt?A.image[ct].image:A.image[ct],Ut[ct]=qt(A,Ut[ct]);const jt=Ut[0],Kt=r.convert(A.format,A.colorSpace),kt=r.convert(A.type),ae=y(A.internalFormat,Kt,kt,A.colorSpace),ie=A.isVideoTexture!==!0,me=nt.__version===void 0||tt===!0,k=ut.dataReady;let Ct=T(A,jt);Et(i.TEXTURE_CUBE_MAP,A);let Z;if(Gt){ie&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ae,jt.width,jt.height);for(let ct=0;ct<6;ct++){Z=Ut[ct].mipmaps;for(let It=0;It<Z.length;It++){const Dt=Z[It];A.format!==Mn?Kt!==null?ie?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It,0,0,Dt.width,Dt.height,Kt,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It,ae,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It,0,0,Dt.width,Dt.height,Kt,kt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It,ae,Dt.width,Dt.height,0,Kt,kt,Dt.data)}}}else{if(Z=A.mipmaps,ie&&me){Z.length>0&&Ct++;const ct=Mt(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ae,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(gt){ie?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ut[ct].width,Ut[ct].height,Kt,kt,Ut[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ae,Ut[ct].width,Ut[ct].height,0,Kt,kt,Ut[ct].data);for(let It=0;It<Z.length;It++){const Jt=Z[It].image[ct].image;ie?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It+1,0,0,Jt.width,Jt.height,Kt,kt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It+1,ae,Jt.width,Jt.height,0,Kt,kt,Jt.data)}}else{ie?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Kt,kt,Ut[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ae,Kt,kt,Ut[ct]);for(let It=0;It<Z.length;It++){const Dt=Z[It];ie?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It+1,0,0,Kt,kt,Dt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,It+1,ae,Kt,kt,Dt.image[ct])}}}g(A)&&p(i.TEXTURE_CUBE_MAP),nt.__version=ut.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function et(D,A,H,tt,ut,nt){const Ht=r.convert(H.format,H.colorSpace),St=r.convert(H.type),Ft=y(H.internalFormat,Ht,St,H.colorSpace),Gt=n.get(A),gt=n.get(H);if(gt.__renderTarget=A,!Gt.__hasExternalTextures){const Ut=Math.max(1,A.width>>nt),jt=Math.max(1,A.height>>nt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,nt,Ft,Ut,jt,A.depth,0,Ht,St,null):e.texImage2D(ut,nt,Ft,Ut,jt,0,Ht,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,ut,gt.__webglTexture,0,ht(A)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,ut,gt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(D,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,D),A.depthBuffer){const tt=A.depthTexture,ut=tt&&tt.isDepthTexture?tt.type:null,nt=x(A.stencilBuffer,ut),Ht=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=ht(A);At(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,nt,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,nt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,D)}else{const tt=A.textures;for(let ut=0;ut<tt.length;ut++){const nt=tt[ut],Ht=r.convert(nt.format,nt.colorSpace),St=r.convert(nt.type),Ft=y(nt.internalFormat,Ht,St,nt.colorSpace),Gt=ht(A);H&&At(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Ft,A.width,A.height):At(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt,Ft,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ft,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(A.depthTexture);tt.__renderTarget=A,(!tt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);const ut=tt.__webglTexture,nt=ht(A);if(A.depthTexture.format===ys)At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(A.depthTexture.format===Es)At(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Rt(D){const A=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const tt=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),tt){const ut=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,tt.removeEventListener("dispose",ut)};tt.addEventListener("dispose",ut),A.__depthDisposeCallback=ut}A.__boundDepthTexture=tt}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");yt(A.__webglFramebuffer,D)}else if(H){A.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[tt]),A.__webglDepthbuffer[tt]===void 0)A.__webglDepthbuffer[tt]=i.createRenderbuffer(),Q(A.__webglDepthbuffer[tt],D,!1);else{const ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Q(A.__webglDepthbuffer,D,!1);else{const tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(D,A,H){const tt=n.get(D);A!==void 0&&et(tt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Rt(D)}function $t(D){const A=D.texture,H=n.get(D),tt=n.get(A);D.addEventListener("dispose",b);const ut=D.textures,nt=D.isWebGLCubeRenderTarget===!0,Ht=ut.length>1;if(Ht||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=A.version,o.memory.textures++),nt){H.__webglFramebuffer=[];for(let St=0;St<6;St++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[St]=[];for(let Ft=0;Ft<A.mipmaps.length;Ft++)H.__webglFramebuffer[St][Ft]=i.createFramebuffer()}else H.__webglFramebuffer[St]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let St=0;St<A.mipmaps.length;St++)H.__webglFramebuffer[St]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let St=0,Ft=ut.length;St<Ft;St++){const Gt=n.get(ut[St]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&At(D)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let St=0;St<ut.length;St++){const Ft=ut[St];H.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[St]);const Gt=r.convert(Ft.format,Ft.colorSpace),gt=r.convert(Ft.type),Ut=y(Ft.internalFormat,Gt,gt,Ft.colorSpace,D.isXRRenderTarget===!0),jt=ht(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Ut,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,H.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(H.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Et(i.TEXTURE_CUBE_MAP,A);for(let St=0;St<6;St++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ft=0;Ft<A.mipmaps.length;Ft++)et(H.__webglFramebuffer[St][Ft],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ft);else et(H.__webglFramebuffer[St],D,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);g(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let St=0,Ft=ut.length;St<Ft;St++){const Gt=ut[St],gt=n.get(Gt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),Et(i.TEXTURE_2D,Gt),et(H.__webglFramebuffer,D,Gt,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),g(Gt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(St=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,tt.__webglTexture),Et(St,A),A.mipmaps&&A.mipmaps.length>0)for(let Ft=0;Ft<A.mipmaps.length;Ft++)et(H.__webglFramebuffer[Ft],D,A,i.COLOR_ATTACHMENT0,St,Ft);else et(H.__webglFramebuffer,D,A,i.COLOR_ATTACHMENT0,St,0);g(A)&&p(St),e.unbindTexture()}D.depthBuffer&&Rt(D)}function rt(D){const A=D.textures;for(let H=0,tt=A.length;H<tt;H++){const ut=A[H];if(g(ut)){const nt=_(D),Ht=n.get(ut).__webglTexture;e.bindTexture(nt,Ht),p(nt),e.unbindTexture()}}}const ot=[],R=[];function vt(D){if(D.samples>0){if(At(D)===!1){const A=D.textures,H=D.width,tt=D.height;let ut=i.COLOR_BUFFER_BIT;const nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(D),St=A.length>1;if(St)for(let Ft=0;Ft<A.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Ft=0;Ft<A.length;Ft++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Ft]);const Gt=n.get(A[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,H,tt,0,0,H,tt,ut,i.NEAREST),l===!0&&(ot.length=0,R.length=0,ot.push(i.COLOR_ATTACHMENT0+Ft),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ot.push(nt),R.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Ft=0;Ft<A.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[Ft]);const Gt=n.get(A[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const A=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ht(D){return Math.min(s.maxSamples,D.samples)}function At(D){const A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function xt(D){const A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function qt(D,A){const H=D.colorSpace,tt=D.format,ut=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==As&&H!==hi&&(fe.getTransfer(H)===_e?(tt!==Mn||ut!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function Mt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=q,this.rebindTextures=Lt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=At}function Cv(i,t){function e(n,s=hi){let r;const o=fe.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.BYTE;if(n===Xh)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Rs)return i.HALF_FLOAT;if(n===qh)return i.ALPHA;if(n===jh)return i.RGB;if(n===Mn)return i.RGBA;if(n===Zh)return i.LUMINANCE;if(n===$h)return i.LUMINANCE_ALPHA;if(n===ys)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===Jh)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===za||n===Oa||n===Ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ga||n===Va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Ga)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===Wa||n===Xa||n===Ya||n===qa||n===ja||n===Za||n===$a||n===Ja||n===Ka||n===Qa||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ha)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Za)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===il||n===sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===rl||n===ol||n===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Pv={type:"move"};class da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`;class Dv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ze({vertexShader:Rv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iv extends Ls{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const v=new Dv,g=e.getContextAttributes();let p=null,_=null;const y=[],x=[],T=new it;let E=null;const b=new qe;b.viewport=new Me;const C=new qe;C.viewport=new Me;const S=[b,C],w=new tp;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let j=y[z];return j===void 0&&(j=new da,y[z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(z){let j=y[z];return j===void 0&&(j=new da,y[z]=j),j.getGripSpace()},this.getHand=function(z){let j=y[z];return j===void 0&&(j=new da,y[z]=j),j.getHandSpace()};function N(z){const j=x.indexOf(z.inputSource);if(j===-1)return;const et=y[j];et!==void 0&&(et.update(z.inputSource,z.frame,c||o),et.dispatchEvent({type:z.type,data:z.inputSource}))}function G(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",W);for(let z=0;z<y.length;z++){const j=x[z];j!==null&&(x[z]=null,y[z].disconnect(j))}L=null,B=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",G),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let et=null,Q=null,yt=null;g.depth&&(yt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Es:ys,Q=g.stencil?Ts:ki);const Rt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new xi(d.textureWidth,d.textureHeight,{format:Mn,type:Fn,depthTexture:new du(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new xi(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(z){for(let j=0;j<z.removed.length;j++){const et=z.removed[j],Q=x.indexOf(et);Q>=0&&(x[Q]=null,y[Q].disconnect(et))}for(let j=0;j<z.added.length;j++){const et=z.added[j];let Q=x.indexOf(et);if(Q===-1){for(let Rt=0;Rt<y.length;Rt++)if(Rt>=x.length){x.push(et),Q=Rt;break}else if(x[Rt]===null){x[Rt]=et,Q=Rt;break}if(Q===-1)break}const yt=y[Q];yt&&yt.connect(et)}}const X=new P,K=new P;function q(z,j,et){X.setFromMatrixPosition(j.matrixWorld),K.setFromMatrixPosition(et.matrixWorld);const Q=X.distanceTo(K),yt=j.projectionMatrix.elements,Rt=et.projectionMatrix.elements,Lt=yt[14]/(yt[10]-1),$t=yt[14]/(yt[10]+1),rt=(yt[9]+1)/yt[5],ot=(yt[9]-1)/yt[5],R=(yt[8]-1)/yt[0],vt=(Rt[8]+1)/Rt[0],ht=Lt*R,At=Lt*vt,xt=Q/(-R+vt),qt=xt*-R;if(j.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(qt),z.translateZ(xt),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),yt[10]===-1)z.projectionMatrix.copy(j.projectionMatrix),z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Mt=Lt+xt,D=$t+xt,A=ht-qt,H=At+(Q-qt),tt=rt*$t/D*Mt,ut=ot*$t/D*Mt;z.projectionMatrix.makePerspective(A,H,tt,ut,Mt,D),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function lt(z,j){j===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(j.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let j=z.near,et=z.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(et=v.depthFar)),w.near=C.near=b.near=j,w.far=C.far=b.far=et,(L!==w.near||B!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),L=w.near,B=w.far),b.layers.mask=z.layers.mask|2,C.layers.mask=z.layers.mask|4,w.layers.mask=b.layers.mask|C.layers.mask;const Q=z.parent,yt=w.cameras;lt(w,Q);for(let Rt=0;Rt<yt.length;Rt++)lt(yt[Rt],Q);yt.length===2?q(w,b,C):w.projectionMatrix.copy(b.projectionMatrix),mt(z,w,Q)};function mt(z,j,et){et===null?z.matrix.copy(j.matrixWorld):(z.matrix.copy(et.matrixWorld),z.matrix.invert(),z.matrix.multiply(j.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(j.projectionMatrix),z.projectionMatrixInverse.copy(j.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=nr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let pt=null;function Et(z,j){if(h=j.getViewerPose(c||o),m=j,h!==null){const et=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Q=!1;et.length!==w.cameras.length&&(w.cameras.length=0,Q=!0);for(let Rt=0;Rt<et.length;Rt++){const Lt=et[Rt];let $t=null;if(f!==null)$t=f.getViewport(Lt);else{const ot=u.getViewSubImage(d,Lt);$t=ot.viewport,Rt===0&&(t.setRenderTargetTextures(_,ot.colorTexture,d.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(_))}let rt=S[Rt];rt===void 0&&(rt=new qe,rt.layers.enable(Rt),rt.viewport=new Me,S[Rt]=rt),rt.matrix.fromArray(Lt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Lt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set($t.x,$t.y,$t.width,$t.height),Rt===0&&(w.matrix.copy(rt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Q===!0&&w.cameras.push(rt)}const yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){const Rt=u.getDepthInformation(et[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,s.renderState)}}for(let et=0;et<y.length;et++){const Q=x[et],yt=y[et];Q!==null&&yt!==void 0&&yt.update(Q,j,c||o)}pt&&pt(z,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}const Yt=new wu;Yt.setAnimationLoop(Et),this.setAnimationLoop=function(z){pt=z},this.dispose=function(){}}}const Pi=new ln,Uv=new ve;function Nv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,au(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ke&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ke&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,Pi.copy(x),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(Pi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;n.uniformBlockBinding(_,x)}function c(_,y){let x=s[_.id];x===void 0&&(m(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",g));const T=y.program;n.updateUBOMapping(_,T);const E=t.render.frame;r[_.id]!==E&&(d(_),r[_.id]=E)}function h(_){const y=u();_.__bindingPointIndex=y;const x=i.createBuffer(),T=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const y=s[_.id],x=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,b=x.length;E<b;E++){const C=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,w=C.length;S<w;S++){const L=C[S];if(f(L,E,S,T)===!0){const B=L.__offset,N=Array.isArray(L.value)?L.value:[L.value];let G=0;for(let W=0;W<N.length;W++){const X=N[W],K=v(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,B+G,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,y,x,T){const E=_.value,b=y+"_"+x;if(T[b]===void 0)return typeof E=="number"||typeof E=="boolean"?T[b]=E:T[b]=E.clone(),!0;{const C=T[b];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return T[b]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(_){const y=_.uniforms;let x=0;const T=16;for(let b=0,C=y.length;b<C;b++){const S=Array.isArray(y[b])?y[b]:[y[b]];for(let w=0,L=S.length;w<L;w++){const B=S[w],N=Array.isArray(B.value)?B.value:[B.value];for(let G=0,W=N.length;G<W;G++){const X=N[G],K=v(X),q=x%T,lt=q%K.boundary,mt=q+lt;x+=lt,mt!==0&&T-mt<K.storage&&(x+=T-mt),B.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=K.storage}}}const E=x%T;return E>0&&(x+=T-E),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){const y=_.target;y.removeEventListener("dispose",g);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class zv{constructor(t={}){const{canvas:e=Vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=he,this.toneMapping=pi,this.toneMappingExposure=1;const x=this;let T=!1,E=0,b=0,C=null,S=-1,w=null;const L=new Me,B=new Me;let N=null;const G=new Nt(0);let W=0,X=e.width,K=e.height,q=1,lt=null,mt=null;const pt=new Me(0,0,X,K),Et=new Me(0,0,X,K);let Yt=!1;const z=new Il;let j=!1,et=!1;this.transmissionResolutionScale=1;const Q=new ve,yt=new ve,Rt=new P,Lt=new Me,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function ot(){return C===null?q:1}let R=n;function vt(M,I){return e.getContext(M,I)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wl}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),R===null){const I="webgl2";if(R=vt(I,M),R===null)throw vt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ht,At,xt,qt,Mt,D,A,H,tt,ut,nt,Ht,St,Ft,Gt,gt,Ut,jt,Kt,kt,ae,ie,me,k;function Ct(){ht=new Ym(R),ht.init(),ie=new Cv(R,ht),At=new km(R,ht,t,ie),xt=new Ev(R,ht),At.reverseDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),qt=new Zm(R),Mt=new fv,D=new Av(R,ht,xt,Mt,At,ie,qt),A=new Vm(x),H=new Xm(x),tt=new np(R),me=new Om(R,tt),ut=new qm(R,tt,qt,me),nt=new Jm(R,ut,tt,qt),Kt=new $m(R,At,D),gt=new Gm(Mt),Ht=new dv(x,A,H,ht,At,me,gt),St=new Nv(x,Mt),Ft=new mv,Gt=new Mv(ht),jt=new zm(x,A,H,xt,nt,f,l),Ut=new bv(x,nt,At),k=new Fv(R,qt,At,xt),kt=new Bm(R,ht,qt),ae=new jm(R,ht,qt),qt.programs=Ht.programs,x.capabilities=At,x.extensions=ht,x.properties=Mt,x.renderLists=Ft,x.shadowMap=Ut,x.state=xt,x.info=qt}Ct();const Z=new Iv(x,R);this.xr=Z,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const M=ht.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ht.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(M){M!==void 0&&(q=M,this.setSize(X,K,!1))},this.getSize=function(M){return M.set(X,K)},this.setSize=function(M,I,O=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=M,K=I,e.width=Math.floor(M*q),e.height=Math.floor(I*q),O===!0&&(e.style.width=M+"px",e.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(X*q,K*q).floor()},this.setDrawingBufferSize=function(M,I,O){X=M,K=I,q=O,e.width=Math.floor(M*O),e.height=Math.floor(I*O),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(L)},this.getViewport=function(M){return M.copy(pt)},this.setViewport=function(M,I,O,F){M.isVector4?pt.set(M.x,M.y,M.z,M.w):pt.set(M,I,O,F),xt.viewport(L.copy(pt).multiplyScalar(q).round())},this.getScissor=function(M){return M.copy(Et)},this.setScissor=function(M,I,O,F){M.isVector4?Et.set(M.x,M.y,M.z,M.w):Et.set(M,I,O,F),xt.scissor(B.copy(Et).multiplyScalar(q).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(M){xt.setScissorTest(Yt=M)},this.setOpaqueSort=function(M){lt=M},this.setTransparentSort=function(M){mt=M},this.getClearColor=function(M){return M.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(M=!0,I=!0,O=!0){let F=0;if(M){let U=!1;if(C!==null){const Y=C.texture.format;U=Y===Rl||Y===Pl||Y===Cl}if(U){const Y=C.texture.type,J=Y===Fn||Y===ki||Y===er||Y===Ts||Y===Tl||Y===El,ft=jt.getClearColor(),at=jt.getClearAlpha(),Tt=ft.r,Vt=ft.g,zt=ft.b;J?(m[0]=Tt,m[1]=Vt,m[2]=zt,m[3]=at,R.clearBufferuiv(R.COLOR,0,m)):(v[0]=Tt,v[1]=Vt,v[2]=zt,v[3]=at,R.clearBufferiv(R.COLOR,0,v))}else F|=R.COLOR_BUFFER_BIT}I&&(F|=R.DEPTH_BUFFER_BIT),O&&(F|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),jt.dispose(),Ft.dispose(),Gt.dispose(),Mt.dispose(),A.dispose(),H.dispose(),nt.dispose(),me.dispose(),k.dispose(),Ht.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Mi),Z.removeEventListener("sessionend",Sn),wn.stop()};function ct(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const M=qt.autoReset,I=Ut.enabled,O=Ut.autoUpdate,F=Ut.needsUpdate,U=Ut.type;Ct(),qt.autoReset=M,Ut.enabled=I,Ut.autoUpdate=O,Ut.needsUpdate=F,Ut.type=U}function Dt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Jt(M){const I=M.target;I.removeEventListener("dispose",Jt),be(I)}function be(M){Oe(M),Mt.remove(M)}function Oe(M){const I=Mt.get(M).programs;I!==void 0&&(I.forEach(function(O){Ht.releaseProgram(O)}),M.isShaderMaterial&&Ht.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,O,F,U,Y){I===null&&(I=$t);const J=U.isMesh&&U.matrixWorld.determinant()<0,ft=$i(M,I,O,F,U);xt.setMaterial(F,J);let at=O.index,Tt=1;if(F.wireframe===!0){if(at=ut.getWireframeAttribute(O),at===void 0)return;Tt=2}const Vt=O.drawRange,zt=O.attributes.position;let Zt=Vt.start*Tt,Wt=(Vt.start+Vt.count)*Tt;Y!==null&&(Zt=Math.max(Zt,Y.start*Tt),Wt=Math.min(Wt,(Y.start+Y.count)*Tt)),at!==null?(Zt=Math.max(Zt,0),Wt=Math.min(Wt,at.count)):zt!=null&&(Zt=Math.max(Zt,0),Wt=Math.min(Wt,zt.count));const ee=Wt-Zt;if(ee<0||ee===1/0)return;me.setup(U,F,ft,O,at);let ne,Qt=kt;if(at!==null&&(ne=tt.get(at),Qt=ae,Qt.setIndex(ne)),U.isMesh)F.wireframe===!0?(xt.setLineWidth(F.wireframeLinewidth*ot()),Qt.setMode(R.LINES)):Qt.setMode(R.TRIANGLES);else if(U.isLine){let bt=F.linewidth;bt===void 0&&(bt=1),xt.setLineWidth(bt*ot()),U.isLineSegments?Qt.setMode(R.LINES):U.isLineLoop?Qt.setMode(R.LINE_LOOP):Qt.setMode(R.LINE_STRIP)}else U.isPoints?Qt.setMode(R.POINTS):U.isSprite&&Qt.setMode(R.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Qt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))Qt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const bt=U._multiDrawStarts,ce=U._multiDrawCounts,Xt=U._multiDrawCount,Te=at?tt.get(at).bytesPerElement:1,gn=Mt.get(F).currentProgram.getUniforms();for(let Ue=0;Ue<Xt;Ue++)gn.setValue(R,"_gl_DrawID",Ue),Qt.render(bt[Ue]/Te,ce[Ue])}else if(U.isInstancedMesh)Qt.renderInstances(Zt,ee,U.count);else if(O.isInstancedBufferGeometry){const bt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ce=Math.min(O.instanceCount,bt);Qt.renderInstances(Zt,ee,ce)}else Qt.render(Zt,ee)};function ge(M,I,O){M.transparent===!0&&M.side===ye&&M.forceSinglePass===!1?(M.side=ke,M.needsUpdate=!0,Si(M,I,O),M.side=Nn,M.needsUpdate=!0,Si(M,I,O),M.side=ye):Si(M,I,O)}this.compile=function(M,I,O=null){O===null&&(O=M),p=Gt.get(O),p.init(I),y.push(p),O.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),M!==O&&M.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const F=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const Y=U.material;if(Y)if(Array.isArray(Y))for(let J=0;J<Y.length;J++){const ft=Y[J];ge(ft,O,U),F.add(ft)}else ge(Y,O,U),F.add(Y)}),y.pop(),p=null,F},this.compileAsync=function(M,I,O=null){const F=this.compile(M,I,O);return new Promise(U=>{function Y(){if(F.forEach(function(J){Mt.get(J).currentProgram.isReady()&&F.delete(J)}),F.size===0){U(M);return}setTimeout(Y,10)}ht.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let cn=null;function sn(M){cn&&cn(M)}function Mi(){wn.stop()}function Sn(){wn.start()}const wn=new wu;wn.setAnimationLoop(sn),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(M){cn=M,Z.setAnimationLoop(M),M===null?wn.stop():wn.start()},Z.addEventListener("sessionstart",Mi),Z.addEventListener("sessionend",Sn),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(I),I=Z.getCamera()),M.isScene===!0&&M.onBeforeRender(x,M,I,C),p=Gt.get(M,y.length),p.init(I),y.push(p),yt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),z.setFromProjectionMatrix(yt),et=this.localClippingEnabled,j=gt.init(this.clippingPlanes,et),g=Ft.get(M,_.length),g.init(),_.push(g),Z.enabled===!0&&Z.isPresenting===!0){const Y=x.xr.getDepthSensingMesh();Y!==null&&Is(Y,I,-1/0,x.sortObjects)}Is(M,I,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(lt,mt),rt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,rt&&jt.addToRenderList(g,M),this.info.render.frame++,j===!0&&gt.beginShadows();const O=p.state.shadowsArray;Ut.render(O,M,I),j===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();const F=g.opaque,U=g.transmissive;if(p.setupLights(),I.isArrayCamera){const Y=I.cameras;if(U.length>0)for(let J=0,ft=Y.length;J<ft;J++){const at=Y[J];Us(F,U,M,at)}rt&&jt.render(M);for(let J=0,ft=Y.length;J<ft;J++){const at=Y[J];vr(g,M,at,at.viewport)}}else U.length>0&&Us(F,U,M,I),rt&&jt.render(M),vr(g,M,I);C!==null&&b===0&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),M.isScene===!0&&M.onAfterRender(x,M,I),me.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],j===!0&&gt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Is(M,I,O,F){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)O=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||z.intersectsSprite(M)){F&&Lt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(yt);const J=nt.update(M),ft=M.material;ft.visible&&g.push(M,J,ft,O,Lt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||z.intersectsObject(M))){const J=nt.update(M),ft=M.material;if(F&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Lt.copy(M.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),Lt.copy(J.boundingSphere.center)),Lt.applyMatrix4(M.matrixWorld).applyMatrix4(yt)),Array.isArray(ft)){const at=J.groups;for(let Tt=0,Vt=at.length;Tt<Vt;Tt++){const zt=at[Tt],Zt=ft[zt.materialIndex];Zt&&Zt.visible&&g.push(M,J,Zt,O,Lt.z,zt)}}else ft.visible&&g.push(M,J,ft,O,Lt.z,null)}}const Y=M.children;for(let J=0,ft=Y.length;J<ft;J++)Is(Y[J],I,O,F)}function vr(M,I,O,F){const U=M.opaque,Y=M.transmissive,J=M.transparent;p.setupLightsView(O),j===!0&&gt.setGlobalState(x.clippingPlanes,O),F&&xt.viewport(L.copy(F)),U.length>0&&Ln(U,I,O),Y.length>0&&Ln(Y,I,O),J.length>0&&Ln(J,I,O),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Us(M,I,O,F){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[F.id]===void 0&&(p.state.transmissionRenderTarget[F.id]=new xi(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Rs:Fn,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const Y=p.state.transmissionRenderTarget[F.id],J=F.viewport||L;Y.setSize(J.z*x.transmissionResolutionScale,J.w*x.transmissionResolutionScale);const ft=x.getRenderTarget();x.setRenderTarget(Y),x.getClearColor(G),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),rt&&jt.render(O);const at=x.toneMapping;x.toneMapping=pi;const Tt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),p.setupLightsView(F),j===!0&&gt.setGlobalState(x.clippingPlanes,F),Ln(M,O,F),D.updateMultisampleRenderTarget(Y),D.updateRenderTargetMipmap(Y),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let zt=0,Zt=I.length;zt<Zt;zt++){const Wt=I[zt],ee=Wt.object,ne=Wt.geometry,Qt=Wt.material,bt=Wt.group;if(Qt.side===ye&&ee.layers.test(F.layers)){const ce=Qt.side;Qt.side=ke,Qt.needsUpdate=!0,Zi(ee,O,F,ne,Qt,bt),Qt.side=ce,Qt.needsUpdate=!0,Vt=!0}}Vt===!0&&(D.updateMultisampleRenderTarget(Y),D.updateRenderTargetMipmap(Y))}x.setRenderTarget(ft),x.setClearColor(G,W),Tt!==void 0&&(F.viewport=Tt),x.toneMapping=at}function Ln(M,I,O){const F=I.isScene===!0?I.overrideMaterial:null;for(let U=0,Y=M.length;U<Y;U++){const J=M[U],ft=J.object,at=J.geometry,Tt=F===null?J.material:F,Vt=J.group;ft.layers.test(O.layers)&&Zi(ft,I,O,at,Tt,Vt)}}function Zi(M,I,O,F,U,Y){M.onBeforeRender(x,I,O,F,U,Y),M.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(x,I,O,F,M,Y),U.transparent===!0&&U.side===ye&&U.forceSinglePass===!1?(U.side=ke,U.needsUpdate=!0,x.renderBufferDirect(O,I,F,U,M,Y),U.side=Nn,U.needsUpdate=!0,x.renderBufferDirect(O,I,F,U,M,Y),U.side=ye):x.renderBufferDirect(O,I,F,U,M,Y),M.onAfterRender(x,I,O,F,U,Y)}function Si(M,I,O){I.isScene!==!0&&(I=$t);const F=Mt.get(M),U=p.state.lights,Y=p.state.shadowsArray,J=U.state.version,ft=Ht.getParameters(M,U.state,Y,I,O),at=Ht.getProgramCacheKey(ft);let Tt=F.programs;F.environment=M.isMeshStandardMaterial?I.environment:null,F.fog=I.fog,F.envMap=(M.isMeshStandardMaterial?H:A).get(M.envMap||F.environment),F.envMapRotation=F.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Tt===void 0&&(M.addEventListener("dispose",Jt),Tt=new Map,F.programs=Tt);let Vt=Tt.get(at);if(Vt!==void 0){if(F.currentProgram===Vt&&F.lightsStateVersion===J)return Fs(M,ft),Vt}else ft.uniforms=Ht.getUniforms(M),M.onBeforeCompile(ft,x),Vt=Ht.acquireProgram(ft,at),Tt.set(at,Vt),F.uniforms=ft.uniforms;const zt=F.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(zt.clippingPlanes=gt.uniform),Fs(M,ft),F.needsLights=yr(M),F.lightsStateVersion=J,F.needsLights&&(zt.ambientLightColor.value=U.state.ambient,zt.lightProbe.value=U.state.probe,zt.directionalLights.value=U.state.directional,zt.directionalLightShadows.value=U.state.directionalShadow,zt.spotLights.value=U.state.spot,zt.spotLightShadows.value=U.state.spotShadow,zt.rectAreaLights.value=U.state.rectArea,zt.ltc_1.value=U.state.rectAreaLTC1,zt.ltc_2.value=U.state.rectAreaLTC2,zt.pointLights.value=U.state.point,zt.pointLightShadows.value=U.state.pointShadow,zt.hemisphereLights.value=U.state.hemi,zt.directionalShadowMap.value=U.state.directionalShadowMap,zt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,zt.spotShadowMap.value=U.state.spotShadowMap,zt.spotLightMatrix.value=U.state.spotLightMatrix,zt.spotLightMap.value=U.state.spotLightMap,zt.pointShadowMap.value=U.state.pointShadowMap,zt.pointShadowMatrix.value=U.state.pointShadowMatrix),F.currentProgram=Vt,F.uniformsList=null,Vt}function Ns(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=oo.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function Fs(M,I){const O=Mt.get(M);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function $i(M,I,O,F,U){I.isScene!==!0&&(I=$t),D.resetTextureUnits();const Y=I.fog,J=F.isMeshStandardMaterial?I.environment:null,ft=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:As,at=(F.isMeshStandardMaterial?H:A).get(F.envMap||J),Tt=F.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Vt=!!O.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),zt=!!O.morphAttributes.position,Zt=!!O.morphAttributes.normal,Wt=!!O.morphAttributes.color;let ee=pi;F.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ee=x.toneMapping);const ne=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Qt=ne!==void 0?ne.length:0,bt=Mt.get(F),ce=p.state.lights;if(j===!0&&(et===!0||M!==w)){const Je=M===w&&F.id===S;gt.setState(F,M,Je)}let Xt=!1;F.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==ce.state.version||bt.outputColorSpace!==ft||U.isBatchedMesh&&bt.batching===!1||!U.isBatchedMesh&&bt.batching===!0||U.isBatchedMesh&&bt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&bt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&bt.instancing===!1||!U.isInstancedMesh&&bt.instancing===!0||U.isSkinnedMesh&&bt.skinning===!1||!U.isSkinnedMesh&&bt.skinning===!0||U.isInstancedMesh&&bt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&bt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&bt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&bt.instancingMorph===!1&&U.morphTexture!==null||bt.envMap!==at||F.fog===!0&&bt.fog!==Y||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==gt.numPlanes||bt.numIntersection!==gt.numIntersection)||bt.vertexAlphas!==Tt||bt.vertexTangents!==Vt||bt.morphTargets!==zt||bt.morphNormals!==Zt||bt.morphColors!==Wt||bt.toneMapping!==ee||bt.morphTargetsCount!==Qt)&&(Xt=!0):(Xt=!0,bt.__version=F.version);let Te=bt.currentProgram;Xt===!0&&(Te=Si(F,I,U));let gn=!1,Ue=!1,kn=!1;const Se=Te.getUniforms(),rn=bt.uniforms;if(xt.useProgram(Te.program)&&(gn=!0,Ue=!0,kn=!0),F.id!==S&&(S=F.id,Ue=!0),gn||w!==M){xt.buffers.depth.getReversed()?(Q.copy(M.projectionMatrix),Wd(Q),Xd(Q),Se.setValue(R,"projectionMatrix",Q)):Se.setValue(R,"projectionMatrix",M.projectionMatrix),Se.setValue(R,"viewMatrix",M.matrixWorldInverse);const an=Se.map.cameraPosition;an!==void 0&&an.setValue(R,Rt.setFromMatrixPosition(M.matrixWorld)),At.logarithmicDepthBuffer&&Se.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Se.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),w!==M&&(w=M,Ue=!0,kn=!0)}if(U.isSkinnedMesh){Se.setOptional(R,U,"bindMatrix"),Se.setOptional(R,U,"bindMatrixInverse");const Je=U.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Se.setValue(R,"boneTexture",Je.boneTexture,D))}U.isBatchedMesh&&(Se.setOptional(R,U,"batchingTexture"),Se.setValue(R,"batchingTexture",U._matricesTexture,D),Se.setOptional(R,U,"batchingIdTexture"),Se.setValue(R,"batchingIdTexture",U._indirectTexture,D),Se.setOptional(R,U,"batchingColorTexture"),U._colorsTexture!==null&&Se.setValue(R,"batchingColorTexture",U._colorsTexture,D));const on=O.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Kt.update(U,O,Te),(Ue||bt.receiveShadow!==U.receiveShadow)&&(bt.receiveShadow=U.receiveShadow,Se.setValue(R,"receiveShadow",U.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(rn.envMap.value=at,rn.flipEnvMap.value=at.isCubeTexture&&at.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&I.environment!==null&&(rn.envMapIntensity.value=I.environmentIntensity),Ue&&(Se.setValue(R,"toneMappingExposure",x.toneMappingExposure),bt.needsLights&&xr(rn,kn),Y&&F.fog===!0&&St.refreshFogUniforms(rn,Y),St.refreshMaterialUniforms(rn,F,q,K,p.state.transmissionRenderTarget[M.id]),oo.upload(R,Ns(bt),rn,D)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(oo.upload(R,Ns(bt),rn,D),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Se.setValue(R,"center",U.center),Se.setValue(R,"modelViewMatrix",U.modelViewMatrix),Se.setValue(R,"normalMatrix",U.normalMatrix),Se.setValue(R,"modelMatrix",U.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){const Je=F.uniformsGroups;for(let an=0,Lo=Je.length;an<Lo;an++){const wi=Je[an];k.update(wi,Te),k.bind(wi,Te)}}return Te}function xr(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function yr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(M,I,O){Mt.get(M.texture).__webglTexture=I,Mt.get(M.depthTexture).__webglTexture=O;const F=Mt.get(M);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=O===void 0,F.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,I){const O=Mt.get(M);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0};const V=R.createFramebuffer();this.setRenderTarget=function(M,I=0,O=0){C=M,E=I,b=O;let F=!0,U=null,Y=!1,J=!1;if(M){const at=Mt.get(M);if(at.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(R.FRAMEBUFFER,null),F=!1;else if(at.__webglFramebuffer===void 0)D.setupRenderTarget(M);else if(at.__hasExternalTextures)D.rebindTextures(M,Mt.get(M.texture).__webglTexture,Mt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const zt=M.depthTexture;if(at.__boundDepthTexture!==zt){if(zt!==null&&Mt.has(zt)&&(M.width!==zt.image.width||M.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(M)}}const Tt=M.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(J=!0);const Vt=Mt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Vt[I])?U=Vt[I][O]:U=Vt[I],Y=!0):M.samples>0&&D.useMultisampledRTT(M)===!1?U=Mt.get(M).__webglMultisampledFramebuffer:Array.isArray(Vt)?U=Vt[O]:U=Vt,L.copy(M.viewport),B.copy(M.scissor),N=M.scissorTest}else L.copy(pt).multiplyScalar(q).floor(),B.copy(Et).multiplyScalar(q).floor(),N=Yt;if(O!==0&&(U=V),xt.bindFramebuffer(R.FRAMEBUFFER,U)&&F&&xt.drawBuffers(M,U),xt.viewport(L),xt.scissor(B),xt.setScissorTest(N),Y){const at=Mt.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+I,at.__webglTexture,O)}else if(J){const at=Mt.get(M.texture),Tt=I;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,at.__webglTexture,O,Tt)}else if(M!==null&&O!==0){const at=Mt.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,at.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(M,I,O,F,U,Y,J){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Mt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&J!==void 0&&(ft=ft[J]),ft){xt.bindFramebuffer(R.FRAMEBUFFER,ft);try{const at=M.texture,Tt=at.format,Vt=at.type;if(!At.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-F&&O>=0&&O<=M.height-U&&R.readPixels(I,O,F,U,ie.convert(Tt),ie.convert(Vt),Y)}finally{const at=C!==null?Mt.get(C).__webglFramebuffer:null;xt.bindFramebuffer(R.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(M,I,O,F,U,Y,J){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Mt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&J!==void 0&&(ft=ft[J]),ft){const at=M.texture,Tt=at.format,Vt=at.type;if(!At.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=M.width-F&&O>=0&&O<=M.height-U){xt.bindFramebuffer(R.FRAMEBUFFER,ft);const zt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,zt),R.bufferData(R.PIXEL_PACK_BUFFER,Y.byteLength,R.STREAM_READ),R.readPixels(I,O,F,U,ie.convert(Tt),ie.convert(Vt),0);const Zt=C!==null?Mt.get(C).__webglFramebuffer:null;xt.bindFramebuffer(R.FRAMEBUFFER,Zt);const Wt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Hd(R,Wt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,zt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Y),R.deleteBuffer(zt),R.deleteSync(Wt),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,I=null,O=0){M.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,M=arguments[1]);const F=Math.pow(2,-O),U=Math.floor(M.image.width*F),Y=Math.floor(M.image.height*F),J=I!==null?I.x:0,ft=I!==null?I.y:0;D.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,O,0,0,J,ft,U,Y),xt.unbindTexture()};const wt=R.createFramebuffer(),$=R.createFramebuffer();this.copyTextureToTexture=function(M,I,O=null,F=null,U=0,Y=null){M.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,M=arguments[1],I=arguments[2],Y=arguments[3]||0,O=null),Y===null&&(U!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Y=U,U=0):Y=0);let J,ft,at,Tt,Vt,zt,Zt,Wt,ee;const ne=M.isCompressedTexture?M.mipmaps[Y]:M.image;if(O!==null)J=O.max.x-O.min.x,ft=O.max.y-O.min.y,at=O.isBox3?O.max.z-O.min.z:1,Tt=O.min.x,Vt=O.min.y,zt=O.isBox3?O.min.z:0;else{const on=Math.pow(2,-U);J=Math.floor(ne.width*on),ft=Math.floor(ne.height*on),M.isDataArrayTexture?at=ne.depth:M.isData3DTexture?at=Math.floor(ne.depth*on):at=1,Tt=0,Vt=0,zt=0}F!==null?(Zt=F.x,Wt=F.y,ee=F.z):(Zt=0,Wt=0,ee=0);const Qt=ie.convert(I.format),bt=ie.convert(I.type);let ce;I.isData3DTexture?(D.setTexture3D(I,0),ce=R.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(D.setTexture2DArray(I,0),ce=R.TEXTURE_2D_ARRAY):(D.setTexture2D(I,0),ce=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,I.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,I.unpackAlignment);const Xt=R.getParameter(R.UNPACK_ROW_LENGTH),Te=R.getParameter(R.UNPACK_IMAGE_HEIGHT),gn=R.getParameter(R.UNPACK_SKIP_PIXELS),Ue=R.getParameter(R.UNPACK_SKIP_ROWS),kn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ne.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ne.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Tt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,zt);const Se=M.isDataArrayTexture||M.isData3DTexture,rn=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){const on=Mt.get(M),Je=Mt.get(I),an=Mt.get(on.__renderTarget),Lo=Mt.get(Je.__renderTarget);xt.bindFramebuffer(R.READ_FRAMEBUFFER,an.__webglFramebuffer),xt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Lo.__webglFramebuffer);for(let wi=0;wi<at;wi++)Se&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mt.get(M).__webglTexture,U,zt+wi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mt.get(I).__webglTexture,Y,ee+wi)),R.blitFramebuffer(Tt,Vt,J,ft,Zt,Wt,J,ft,R.DEPTH_BUFFER_BIT,R.NEAREST);xt.bindFramebuffer(R.READ_FRAMEBUFFER,null),xt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(U!==0||M.isRenderTargetTexture||Mt.has(M)){const on=Mt.get(M),Je=Mt.get(I);xt.bindFramebuffer(R.READ_FRAMEBUFFER,wt),xt.bindFramebuffer(R.DRAW_FRAMEBUFFER,$);for(let an=0;an<at;an++)Se?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,on.__webglTexture,U,zt+an):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,on.__webglTexture,U),rn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Je.__webglTexture,Y,ee+an):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Je.__webglTexture,Y),U!==0?R.blitFramebuffer(Tt,Vt,J,ft,Zt,Wt,J,ft,R.COLOR_BUFFER_BIT,R.NEAREST):rn?R.copyTexSubImage3D(ce,Y,Zt,Wt,ee+an,Tt,Vt,J,ft):R.copyTexSubImage2D(ce,Y,Zt,Wt,Tt,Vt,J,ft);xt.bindFramebuffer(R.READ_FRAMEBUFFER,null),xt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else rn?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(ce,Y,Zt,Wt,ee,J,ft,at,Qt,bt,ne.data):I.isCompressedArrayTexture?R.compressedTexSubImage3D(ce,Y,Zt,Wt,ee,J,ft,at,Qt,ne.data):R.texSubImage3D(ce,Y,Zt,Wt,ee,J,ft,at,Qt,bt,ne):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Y,Zt,Wt,J,ft,Qt,bt,ne.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Y,Zt,Wt,ne.width,ne.height,Qt,ne.data):R.texSubImage2D(R.TEXTURE_2D,Y,Zt,Wt,J,ft,Qt,bt,ne);R.pixelStorei(R.UNPACK_ROW_LENGTH,Xt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Te),R.pixelStorei(R.UNPACK_SKIP_PIXELS,gn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ue),R.pixelStorei(R.UNPACK_SKIP_IMAGES,kn),Y===0&&I.generateMipmaps&&R.generateMipmap(ce),xt.unbindTexture()},this.copyTextureToTexture3D=function(M,I,O=null,F=null,U=0){return M.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,F=arguments[1]||null,M=arguments[2],I=arguments[3],U=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,I,O,F,U)},this.initRenderTarget=function(M){Mt.get(M).__webglFramebuffer===void 0&&D.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?D.setTextureCube(M,0):M.isData3DTexture?D.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?D.setTexture2DArray(M,0):D.setTexture2D(M,0),xt.unbindTexture()},this.resetState=function(){E=0,b=0,C=null,xt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const sh=3,Ms=10.6,zi=7.4,Ri=.16,Ge=1.98,Ne=1.66,Ov=.42,rh=.34,Bv=-.34,vs=[{day:1,col:0,row:0,title:"The Ember Sanctuary",subtitle:"Survivor Flame Puzzle",hasWorld:!0,cardColor:"#7a251c",cardAccent:"#f2b857",portalPrimary:"#ff7a1c",portalSecondary:"#ffd166",portalDeep:"#240b08",motif:"flame",flapLabel:"EMBER PUZZLE",flapBackLabel:"STEP THROUGH THE FLAME",seed:101},{day:3,col:1,row:0,title:"Fiji Jungle",subtitle:"Sunlit Foraging Adventure",hasWorld:!0,cardColor:"#194d3e",cardAccent:"#f2d07e",portalPrimary:"#ffd166",portalSecondary:"#b9f5d8",portalDeep:"#0a261f",motif:"palm",flapLabel:"FIJI JUNGLE",flapBackLabel:"STEP INTO THE SUNLIGHT",seed:303},{day:5,col:2,row:0,title:"Day 5 Portal",subtitle:"Pine-scented mist swirls beyond this door…",hasWorld:!1,cardColor:"#214536",cardAccent:"#e2c482",portalPrimary:"#38b889",portalSecondary:"#a7f3d0",portalDeep:"#071c16",motif:"pine",seed:505},{day:7,col:3,row:0,title:"Day 7 Portal",subtitle:"Silver moonlight hums behind the paper…",hasWorld:!1,cardColor:"#372b54",cardAccent:"#e4c99e",portalPrimary:"#9d75f0",portalSecondary:"#e5d4ff",portalDeep:"#120b24",motif:"crescent",seed:707},{day:9,col:0,row:1,title:"Day 9 Portal",subtitle:"Crystalline frost is still forming inside…",hasWorld:!1,cardColor:"#264059",cardAccent:"#d7e3ee",portalPrimary:"#7ec8e3",portalSecondary:"#e8f9ff",portalDeep:"#0a1724",motif:"snowflake",seed:909},{day:11,col:1,row:1,title:"Day 11 Portal",subtitle:"Warm paper lanterns flicker in the distance…",hasWorld:!1,cardColor:"#6b4222",cardAccent:"#f2ce85",portalPrimary:"#f5a623",portalSecondary:"#ffe8a3",portalDeep:"#211306",motif:"lantern",seed:1111},{day:13,col:2,row:1,title:"Day 13 Portal",subtitle:"Echoes of snowy peaks drift from within…",hasWorld:!1,cardColor:"#2a3d45",cardAccent:"#dcc79c",portalPrimary:"#5eaaa8",portalSecondary:"#d8f3dc",portalDeep:"#0a161a",motif:"mountain",seed:1313},{day:15,col:3,row:1,title:"Day 15 Portal",subtitle:"Golden constellations wait to be charted…",hasWorld:!1,cardColor:"#4f283a",cardAccent:"#ecc892",portalPrimary:"#e06d94",portalSecondary:"#ffd6e5",portalDeep:"#1f0b15",motif:"star",seed:1515},{day:17,col:0,row:2,title:"Day 17 Portal",subtitle:"Soft winds rustle through an unwritten realm…",hasWorld:!1,cardColor:"#2f4b3e",cardAccent:"#e6ca8d",portalPrimary:"#70c1b3",portalSecondary:"#dcfaf4",portalDeep:"#0b1c17",motif:"feather",seed:1717},{day:19,col:1,row:2,title:"Day 19 Portal",subtitle:"Shifting sands of time gleam softly here…",hasWorld:!1,cardColor:"#5c3b28",cardAccent:"#e8c487",portalPrimary:"#e88d67",portalSecondary:"#ffdfc9",portalDeep:"#1f100a",motif:"hourglass",seed:1919},{day:21,col:2,row:2,title:"Day 21 Portal",subtitle:"Ribbons of northern light shimmer beyond…",hasWorld:!1,cardColor:"#1d474a",cardAccent:"#d6e3be",portalPrimary:"#2ec4b6",portalSecondary:"#cbf3f0",portalDeep:"#061a1c",motif:"aurora",seed:2121},{day:23,col:3,row:2,title:"Day 23 Portal",subtitle:"The grand solstice surprise awaits…",hasWorld:!1,cardColor:"#661f2b",cardAccent:"#f5d284",portalPrimary:"#f7b801",portalSecondary:"#fff1b5",portalDeep:"#24090f",motif:"crown",seed:2323}],Cu=new Set(vs.map(i=>i.day));function ao(i,t){const e=sh*Ne+(sh-1)*rh,n=-9.18/2+Ge/2+i*(Ge+Ov),s=e/2-Ne/2-t*(Ne+rh)+Bv;return{x:n,y:s}}function Co(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Hl(i,t,e,n,s=.045){const r=Co(n);for(let o=0;o<t*e/140;o++){const a=r()*t,l=r()*e,c=.5+r()*1.4,h=r()>.5;i.fillStyle=h?`rgba(255, 248, 232, ${s*(.4+r()*.8)})`:`rgba(10, 12, 14, ${s*(.4+r()*.8)})`,i.fillRect(a,l,c,c)}i.lineWidth=.7;for(let o=0;o<t*e/2600;o++){const a=r()*t,l=r()*e,c=4+r()*11,h=r()*Math.PI*2;i.strokeStyle=r()>.45?`rgba(255, 245, 224, ${s*.65})`:`rgba(20, 16, 12, ${s*.55})`,i.beginPath(),i.moveTo(a,l),i.lineTo(a+Math.cos(h)*c,l+Math.sin(h)*c),i.stroke()}}function kv(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),n=Co(88421);e.fillStyle="#808080",e.fillRect(0,0,512,512);for(let r=0;r<16e3;r++){const o=n()*512,a=n()*512,l=Math.floor(96+n()*64);e.fillStyle=`rgb(${l},${l},${l})`,e.fillRect(o,a,1+n()*2,1+n()*2)}e.lineWidth=.9;for(let r=0;r<480;r++){const o=n()*512,a=n()*512,l=6+n()*16,c=n()*Math.PI*2,h=n()>.5?168:88;e.strokeStyle=`rgba(${h},${h},${h},0.45)`,e.beginPath(),e.moveTo(o,a),e.lineTo(o+Math.cos(c)*l,a+Math.sin(c)*l),e.stroke()}const s=new pe(t);return s.wrapS=Ce,s.wrapT=Ce,s.needsUpdate=!0,s}function Pu(i,t,e,n,s,r,o){switch(i.save(),i.translate(e,n),i.scale(s,s),i.strokeStyle=r,i.fillStyle=r,i.lineWidth=o?2.4:1.7,i.lineCap="round",i.lineJoin="round",i.globalAlpha=o?.55:.28,t){case"flame":{i.beginPath(),i.moveTo(0,-48),i.bezierCurveTo(18,-28,12,-10,20,-2),i.bezierCurveTo(22,-18,34,-22,32,-6),i.bezierCurveTo(42,4,40,26,20,38),i.bezierCurveTo(8,44,-8,44,-20,38),i.bezierCurveTo(-40,26,-42,4,-30,-8),i.bezierCurveTo(-28,-22,-18,-18,-16,-2),i.bezierCurveTo(-18,-22,-10,-34,0,-48),i.stroke(),i.globalAlpha=.22,i.fill(),i.globalAlpha=.65,i.beginPath(),i.moveTo(0,-18),i.bezierCurveTo(14,0,18,22,0,32),i.bezierCurveTo(-18,22,-14,0,0,-18),i.stroke();break}case"palm":{i.beginPath(),i.moveTo(-4,44),i.quadraticCurveTo(-10,12,2,-16),i.moveTo(4,44),i.quadraticCurveTo(-2,12,6,-16),i.stroke(),i.beginPath(),i.arc(0,44,28,Math.PI*1.15,Math.PI*1.85),i.stroke();const a=[[-18,-38,-42,-26],[-22,-20,-44,-2],[-8,-44,10,-48],[24,-40,44,-26],[28,-22,46,-2],[18,-10,32,10]];for(const[l,c,h,u]of a)i.beginPath(),i.moveTo(4,-16),i.quadraticCurveTo(l,c,h,u),i.stroke();i.globalAlpha=o?.35:.18,i.beginPath(),i.arc(1,-13,3.8,0,Math.PI*2),i.arc(8,-12,3.5,0,Math.PI*2),i.fill();break}case"compass":{i.beginPath(),i.arc(0,0,36,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(0,0,26,0,Math.PI*2),i.stroke();for(let a=0;a<4;a++)i.save(),i.rotate(a*Math.PI/2),i.beginPath(),i.moveTo(0,-42),i.lineTo(7,0),i.lineTo(0,42),i.lineTo(-7,0),i.closePath(),i.stroke(),i.restore();break}case"pine":{i.beginPath(),i.moveTo(0,-44),i.lineTo(24,-10),i.lineTo(10,-10),i.lineTo(30,14),i.lineTo(14,14),i.lineTo(36,36),i.lineTo(-36,36),i.lineTo(-14,14),i.lineTo(-30,14),i.lineTo(-10,-10),i.lineTo(-24,-10),i.closePath(),i.stroke(),i.beginPath(),i.moveTo(0,36),i.lineTo(0,46),i.stroke();break}case"crescent":{i.beginPath(),i.arc(0,0,34,.35*Math.PI,1.65*Math.PI,!1),i.arc(14,-4,27,1.52*Math.PI,.48*Math.PI,!0),i.closePath(),i.stroke(),Oi(i,20,-18,6),Oi(i,28,6,4);break}case"snowflake":{for(let a=0;a<6;a++)i.save(),i.rotate(a*Math.PI/3),i.beginPath(),i.moveTo(0,0),i.lineTo(0,-40),i.moveTo(0,-22),i.lineTo(-9,-30),i.moveTo(0,-22),i.lineTo(9,-30),i.moveTo(0,-12),i.lineTo(-6,-18),i.moveTo(0,-12),i.lineTo(6,-18),i.stroke(),i.restore();break}case"lantern":{i.beginPath(),i.moveTo(-14,-30),i.lineTo(14,-30),i.lineTo(24,-14),i.lineTo(20,26),i.lineTo(-20,26),i.lineTo(-24,-14),i.closePath(),i.stroke(),i.beginPath(),i.arc(0,-36,6,Math.PI,0),i.moveTo(-14,34),i.lineTo(14,34),i.moveTo(0,-22),i.lineTo(0,20),i.stroke();break}case"mountain":{i.beginPath(),i.moveTo(-42,30),i.lineTo(-10,-26),i.lineTo(12,10),i.lineTo(24,-10),i.lineTo(44,30),i.closePath(),i.stroke(),i.beginPath(),i.moveTo(-21,-6),i.lineTo(-10,4),i.lineTo(0,-8),i.stroke();break}case"star":{Oi(i,0,0,40),i.beginPath(),i.arc(0,0,18,0,Math.PI*2),i.stroke();break}case"feather":{i.beginPath(),i.moveTo(-28,36),i.quadraticCurveTo(-8,-14,30,-36),i.moveTo(-20,26),i.bezierCurveTo(-36,-6,-8,-32,30,-36),i.bezierCurveTo(28,2,4,28,-20,26),i.stroke();break}case"hourglass":{i.beginPath(),i.moveTo(-24,-34),i.lineTo(24,-34),i.moveTo(-24,34),i.lineTo(24,34),i.moveTo(-18,-34),i.bezierCurveTo(-18,-4,0,-2,0,0),i.bezierCurveTo(0,2,18,4,18,34),i.moveTo(18,-34),i.bezierCurveTo(18,-4,0,-2,0,0),i.bezierCurveTo(0,2,-18,4,-18,34),i.stroke();break}case"aurora":{for(let a=-1;a<=1;a++)i.beginPath(),i.moveTo(-40,18+a*10),i.bezierCurveTo(-16,-28+a*8,12,26+a*8,40,-18+a*10),i.stroke();break}case"crown":{i.beginPath(),i.moveTo(-34,24),i.lineTo(-38,-14),i.lineTo(-16,4),i.lineTo(0,-30),i.lineTo(16,4),i.lineTo(38,-14),i.lineTo(34,24),i.closePath(),i.stroke(),Oi(i,0,-38,6);break}}i.restore()}function Oi(i,t,e,n){i.beginPath();for(let s=0;s<8;s++){const r=s%2===0?n:n*.26,o=s*Math.PI/4-Math.PI/2,a=t+Math.cos(o)*r,l=e+Math.sin(o)*r;s===0?i.moveTo(a,l):i.lineTo(a,l)}i.closePath(),i.stroke()}function Gv(){const t=Math.round(2048*zi/Ms),e=document.createElement("canvas");e.width=2048,e.height=t;const n=e.getContext("2d"),s=Co(202612),r=n.createRadialGradient(2048*.5,t*.32,2048*.08,2048*.5,t*.5,2048*.72);r.addColorStop(0,"#1e3e39"),r.addColorStop(.55,"#132a27"),r.addColorStop(1,"#0c1c1a"),n.fillStyle=r,n.fillRect(0,0,2048,t),n.save(),n.strokeStyle="rgba(232, 198, 126, 0.035)",n.lineWidth=1;const o=48;for(let m=-t;m<2048+t;m+=o)n.beginPath(),n.moveTo(m,0),n.lineTo(m+t,t),n.moveTo(m+t,0),n.lineTo(m,t),n.stroke();n.restore();for(let m=0;m<190;m++){const v=s()*2048,g=s()*t,p=.8+s()*2.4;n.fillStyle=`rgba(245, 217, 152, ${.14+s()*.35})`,n.beginPath(),n.arc(v,g,p,0,Math.PI*2),n.fill()}for(let m=0;m<18;m++){const v=90+s()*1868,g=70+s()*(t-140);n.save(),n.strokeStyle=`rgba(243, 209, 134, ${.22+s()*.25})`,n.lineWidth=1.4,Oi(n,v,g,7+s()*9),n.restore()}const a=36,l=52,c=n.createLinearGradient(0,0,2048,t);c.addColorStop(0,"#d9ad5b"),c.addColorStop(.3,"#f7dfa0"),c.addColorStop(.65,"#c99846"),c.addColorStop(1,"#f3d58c"),n.strokeStyle=c,n.lineWidth=4,n.strokeRect(a,a,2048-a*2,t-a*2),n.lineWidth=1.6,n.strokeRect(l,l,2048-l*2,t-l*2);const h=[[l,l,1,1],[2048-l,l,-1,1],[l,t-l,1,-1],[2048-l,t-l,-1,-1]];for(const[m,v,g,p]of h)n.save(),n.translate(m,v),n.scale(g,p),n.strokeStyle=c,n.lineWidth=2.2,n.beginPath(),n.moveTo(0,44),n.quadraticCurveTo(10,10,44,0),n.moveTo(0,26),n.quadraticCurveTo(14,14,26,0),n.stroke(),n.fillStyle="#f4d996",n.beginPath(),n.arc(14,14,3.6,0,Math.PI*2),n.fill(),n.restore();n.save(),n.textAlign="center",n.textBaseline="middle",n.strokeStyle=c,n.lineWidth=1.6,n.beginPath(),n.moveTo(2048*.21,118),n.lineTo(2048*.325,118),n.moveTo(2048*.675,118),n.lineTo(2048*.79,118),n.stroke(),Oi(n,2048*.34,118,9),Oi(n,2048*.66,118,9),n.font='600 22px "Avenir Next", "SF Pro Rounded", sans-serif',n.fillStyle="rgba(244, 215, 148, 0.78)",n.fillText("T W E L V E   O D D   D A Y S   O F",2048*.5,86),n.font='700 66px "Iowan Old Style", "Palatino Linotype", Georgia, serif',n.shadowColor="rgba(0, 0, 0, 0.45)",n.shadowBlur=12,n.shadowOffsetY=3,n.fillStyle=c,n.fillText("ADVENT PORTALS",2048*.5,134),n.restore();const u=2048/Ms,d=t/zi;for(const m of vs){const v=ao(m.col,m.row),g=(v.x+Ms/2)*u,p=(zi/2-v.y)*d,_=Ge*u,y=Ne*d,x=g-_/2,T=p-y/2;if(m.hasWorld){const E=n.createRadialGradient(g,p,_*.35,g,p,_*.74);E.addColorStop(0,"rgba(255, 148, 56, 0.24)"),E.addColorStop(1,"rgba(255, 148, 56, 0)"),n.fillStyle=E,n.fillRect(x-60,T-60,_+120,y+120)}n.strokeStyle=m.hasWorld?"rgba(255, 214, 128, 0.85)":"rgba(232, 198, 126, 0.42)",n.lineWidth=m.hasWorld?3.2:2,n.strokeRect(x-11,T-11,_+22,y+22),n.save(),n.strokeStyle="rgba(248, 224, 168, 0.25)",n.setLineDash([6,8]),n.lineWidth=1.5,n.beginPath(),n.moveTo(x-5,T-4),n.lineTo(x-5,T+y+4),n.stroke(),n.restore(),m.hasWorld&&(n.save(),n.font='600 16px "Avenir Next", sans-serif',n.fillStyle="rgba(255, 219, 140, 0.88)",n.textAlign="center",n.fillText("✦  TEAR TO ENTER  ✦",g,T+y+28),n.restore())}Hl(n,2048,t,4242,.04);const f=new pe(e);return f.colorSpace=he,f.anisotropy=8,f.needsUpdate=!0,f}function Vv(i){const e=Math.round(512*Ne/Ge),n=document.createElement("canvas");n.width=512,n.height=e;const s=n.getContext("2d");s.fillStyle=i.cardColor,s.fillRect(0,0,512,e);const r=s.createRadialGradient(512*.48,e*.42,512*.12,512*.5,e*.5,512*.74);r.addColorStop(0,"rgba(255, 240, 210, 0.14)"),r.addColorStop(.65,"rgba(0, 0, 0, 0)"),r.addColorStop(1,"rgba(0, 0, 0, 0.34)"),s.fillStyle=r,s.fillRect(0,0,512,e),s.strokeStyle=i.cardAccent,s.globalAlpha=i.hasWorld?.82:.55,s.lineWidth=3.2,s.strokeRect(20,20,472,e-40),s.globalAlpha=i.hasWorld?.48:.3,s.lineWidth=1.5,s.strokeRect(30,30,452,e-60);const o=[[20,20],[492,20],[20,e-20],[492,e-20]];s.globalAlpha=.72,s.fillStyle=i.cardAccent;for(const[h,u]of o)s.beginPath(),s.moveTo(h,u-6),s.lineTo(h+6,u),s.lineTo(h,u+6),s.lineTo(h-6,u),s.closePath(),s.fill();s.globalAlpha=1,Pu(s,i.motif,512*.5,e*.51,2.35,i.cardAccent,i.hasWorld),s.textAlign="center",s.textBaseline="middle",s.font='600 17px "Avenir Next", sans-serif',s.fillStyle=i.cardAccent,s.globalAlpha=.76,s.fillText(i.hasWorld?"✦  DEC  ✦":"DEC",512*.5,e*.22);const a=s.createLinearGradient(512*.32,e*.28,512*.68,e*.76);i.hasWorld?(a.addColorStop(0,"#fff2c2"),a.addColorStop(.45,"#f5c767"),a.addColorStop(1,"#d9932b")):(a.addColorStop(0,"#fff6df"),a.addColorStop(.5,i.cardAccent),a.addColorStop(1,"#b99352")),s.save(),s.globalAlpha=1,s.font='700 156px "Iowan Old Style", "Palatino Linotype", Georgia, serif',s.shadowColor="rgba(0, 0, 0, 0.48)",s.shadowBlur=12,s.shadowOffsetY=5,s.fillStyle=a,s.fillText(String(i.day),512*.5,e*.53),s.restore(),s.save(),s.globalAlpha=i.hasWorld?.92:.56,s.font=i.hasWorld?'600 18px "Avenir Next", sans-serif':'500 14px "Avenir Next", sans-serif',s.fillStyle=i.hasWorld?"#ffe4a3":i.cardAccent,s.fillText(i.flapLabel??(i.hasWorld?"ENTER PORTAL":"PEEL TO PEEK"),512*.5,e*.81),s.restore(),s.save(),s.strokeStyle="rgba(0, 0, 0, 0.32)",s.lineWidth=3,s.beginPath(),s.moveTo(8,0),s.lineTo(8,e),s.stroke(),s.strokeStyle="rgba(255, 240, 210, 0.16)",s.lineWidth=1.5,s.beginPath(),s.moveTo(11,0),s.lineTo(11,e),s.stroke(),s.restore(),s.save(),s.strokeStyle="rgba(12, 8, 6, 0.72)",s.lineWidth=4.2,s.lineCap="round",s.setLineDash([12,11]),s.beginPath(),s.moveTo(8,4),s.lineTo(508,4),s.lineTo(508,e-4),s.lineTo(8,e-4),s.lineTo(8,4),s.stroke(),s.strokeStyle="rgba(255, 244, 224, 0.34)",s.lineWidth=1.6,s.beginPath(),s.moveTo(11,7.5),s.lineTo(512-7.5,7.5),s.lineTo(512-7.5,e-7.5),s.lineTo(11,e-7.5),s.lineTo(11,7.5),s.stroke(),s.restore(),s.save();const l=e*.5;s.fillStyle="rgba(10, 8, 6, 0.42)",s.beginPath(),s.arc(514,l,24,Math.PI*.5,Math.PI*1.5),s.closePath(),s.fill(),s.strokeStyle=i.hasWorld?"rgba(255, 232, 168, 0.85)":"rgba(244, 225, 185, 0.48)",s.lineWidth=2.2,s.beginPath(),s.arc(514,l,24,Math.PI*.54,Math.PI*1.46),s.stroke(),i.hasWorld&&(s.fillStyle="rgba(255, 228, 160, 0.2)",s.beginPath(),s.moveTo(462,4),s.lineTo(508,4),s.lineTo(508,50),s.closePath(),s.fill()),s.strokeStyle=i.hasWorld?"#ffe8ad":"rgba(255, 242, 212, 0.65)",s.lineWidth=2.5,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(482,l-9),s.lineTo(472,l),s.lineTo(482,l+9),s.stroke(),s.restore(),Hl(s,512,e,i.seed*17,.055);const c=new pe(n);return c.colorSpace=he,c.anisotropy=8,c.needsUpdate=!0,c}function Hv(i){const e=Math.round(512*Ne/Ge),n=document.createElement("canvas");n.width=512,n.height=e;const s=n.getContext("2d"),r=Co(i.seed*97+13),o=s.createLinearGradient(0,0,512,e);o.addColorStop(0,"#e8dcc4"),o.addColorStop(.5,"#dfd0b4"),o.addColorStop(1,"#d3c1a1"),s.fillStyle=o,s.fillRect(0,0,512,e);for(let l=0;l<900;l++){const c=r()*512,h=r()*e;s.fillStyle=r()>.35?`rgba(138, 108, 72, ${.06+r()*.12})`:`rgba(255, 250, 238, ${.12+r()*.14})`,s.fillRect(c,h,1+r()*2.5,.8+r()*1.6)}s.strokeStyle="rgba(130, 98, 66, 0.25)",s.lineWidth=2,s.strokeRect(26,26,460,e-52),s.fillStyle="rgba(250, 245, 234, 0.72)",s.fillRect(0,0,512,14),s.fillRect(0,e-14,512,14),s.fillRect(498,0,14,e),s.strokeStyle="rgba(105, 82, 58, 0.28)";for(let l=0;l<6;l++)s.lineWidth=1+(l===2?1.5:0),s.beginPath(),s.moveTo(6+l*2.4,0),s.lineTo(6+l*2.4,e),s.stroke();s.save(),s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(108, 78, 52, 0.5)",s.font='italic 22px "Iowan Old Style", Georgia, serif',s.fillText(`Day ${i.day}`,512*.5,e*.42),s.font='500 14px "Avenir Next", sans-serif',s.fillStyle="rgba(116, 86, 58, 0.46)",s.fillText(i.flapBackLabel??(i.hasWorld?"STEP INSIDE":"SEALED FOR SOON"),512*.5,e*.54),Pu(s,i.motif,512*.5,e*.5,1.35,"rgba(120, 88, 58, 0.55)",!1),s.restore(),Hl(s,512,e,i.seed*31,.06);const a=new pe(n);return a.colorSpace=he,a.anisotropy=4,a.needsUpdate=!0,a}function Wv(){const e=document.createElement("canvas");e.width=256,e.height=256;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,256,0);s.addColorStop(0,"rgba(6, 8, 10, 0.72)"),s.addColorStop(.25,"rgba(6, 8, 10, 0.45)"),s.addColorStop(.65,"rgba(6, 8, 10, 0.14)"),s.addColorStop(1,"rgba(6, 8, 10, 0)"),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new pe(e);return r.needsUpdate=!0,r}function Ru(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=64/2,s=e.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255, 255, 255, 1)"),s.addColorStop(.28,"rgba(255, 255, 255, 0.88)"),s.addColorStop(.62,"rgba(255, 240, 210, 0.25)"),s.addColorStop(1,"rgba(255, 240, 210, 0)"),e.fillStyle=s,e.fillRect(0,0,64,64);const r=new pe(t);return r.needsUpdate=!0,r}const li=32,Xs=26;function An(i){const t=Math.sin(i*127.1+311.7)*43758.5453123;return t-Math.floor(t)}class Xv{config;root;hitMesh;frontMesh;backMesh;paperGroup;frontGeo;backGeo;frontMat;backMat;baseU;baseV;edgeJaggedX;edgeJaggedY;shadowMesh;shadowMat;tornRimMesh;tornRimMat;bridges=[];peel=0;peelVelocity=0;targetPeel=0;maxTorn=0;curlAngle=-.18;targetCurlAngle=-.18;snapTwang=0;snapTwangVel=0;detached=!1;detachTime=0;detachVel=new P;detachRotVel=new P;isHovered=!1;isDragging=!1;opened=!1;justCompletedOpen=!1;lastDragDelta=0;dirtyGeometry=!0;centerX;centerY;surfaceZ;constructor(t,e,n,s,r,o,a,l){this.config=t,this.centerX=e,this.centerY=n,this.surfaceZ=s,this.root=new ue,this.root.position.set(e,n,s),this.root.userData.day=t.day,this.paperGroup=new ue;const c=(li+1)*(Xs+1);this.baseU=new Float32Array(c),this.baseV=new Float32Array(c),this.edgeJaggedX=new Float32Array(c),this.edgeJaggedY=new Float32Array(c);const h=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c*2),f=new Float32Array(c*2);for(let y=0;y<=Xs;y++){const x=y/Xs;for(let T=0;T<=li;T++){const E=T/li,b=y*(li+1)+T;this.baseU[b]=E,this.baseV[b]=x;const C=T===li,S=T===0,w=y===Xs,L=y===0;let B=0,N=0;C?B=(Math.sin(y*2.5+t.seed)>0?1:-1)*(.009+An(t.seed+y*7)*.012):S&&(B=(Math.sin(y*2.7+t.seed*.7)>0?1:-1)*(.008+An(t.seed+y*13+50)*.011)),w?N=(Math.sin(T*2.5+t.seed*1.3)>0?1:-1)*(.008+An(t.seed+T*11)*.011):L&&(N=(Math.sin(T*2.5+t.seed*2.1)>0?1:-1)*(.008+An(t.seed+T*17)*.011)),this.edgeJaggedX[b]=B,this.edgeJaggedY[b]=N;const G=(E-.5)*Ge,W=(x-.5)*Ne;h[b*3]=G,h[b*3+1]=W,h[b*3+2]=0,u[b*3]=G,u[b*3+1]=W,u[b*3+2]=-.008,d[b*2]=E,d[b*2+1]=x,f[b*2]=1-E,f[b*2+1]=x}}const m=[],v=[];for(let y=0;y<Xs;y++)for(let x=0;x<li;x++){const T=y*(li+1)+x,E=T+1,b=T+(li+1),C=b+1;m.push(T,E,C,T,C,b),v.push(T,C,E,T,b,C)}this.frontGeo=new de,this.frontGeo.setAttribute("position",new we(h,3)),this.frontGeo.setAttribute("uv",new we(d,2)),this.frontGeo.setIndex(m),this.frontGeo.computeVertexNormals(),this.backGeo=new de,this.backGeo.setAttribute("position",new we(u,3)),this.backGeo.setAttribute("uv",new we(f,2)),this.backGeo.setIndex(v),this.backGeo.computeVertexNormals(),this.frontMat=new te({map:r,bumpMap:a,bumpScale:.012,roughness:.78,metalness:t.hasWorld?.14:.08,side:Nn,transparent:!1,opacity:1}),this.backMat=new te({map:o,bumpMap:a,bumpScale:.018,roughness:.92,metalness:0,side:Nn,transparent:!1,opacity:1}),this.frontMesh=new st(this.frontGeo,this.frontMat),this.frontMesh.renderOrder=3,this.frontMesh.userData.day=t.day,this.frontMesh.userData.role="flap",this.backMesh=new st(this.backGeo,this.backMat),this.backMesh.renderOrder=3,this.backMesh.userData.day=t.day,this.backMesh.userData.role="flap",this.paperGroup.add(this.frontMesh,this.backMesh);const g=new Le(Ge*1.06,Ne*1.06),p=new Ve({visible:!1});this.hitMesh=new st(g,p),this.hitMesh.position.z=.015,this.hitMesh.userData.day=t.day,this.hitMesh.userData.role="flap-hit";const _=new Le(Ge*.72,Ne*1.04);this.shadowMat=new Ve({map:l,transparent:!0,opacity:0,depthWrite:!1}),this.shadowMesh=new st(_,this.shadowMat),this.shadowMesh.position.set(0,0,-.012),this.shadowMesh.renderOrder=2,this.tornRimMat=new te({color:new Nt("#efe4cf"),roughness:.96,metalness:0,transparent:!0,opacity:0,depthWrite:!1,side:ye}),this.tornRimMesh=this.buildTornRimMesh(t.seed,this.tornRimMat),this.tornRimMesh.position.z=-.008,this.tornRimMesh.renderOrder=2,this.root.add(this.tornRimMesh,this.shadowMesh,this.paperGroup,this.hitMesh),this.initBridges(),this.deformMesh(0)}buildTornRimMesh(t,e){const n=Ge/2,s=Ne/2,r=new Rn,o=.025;r.moveTo(-n-o,-s-o),r.lineTo(n+o,-s-o),r.lineTo(n+o,s+o),r.lineTo(-n-o,s+o),r.closePath();const a=new vo,l=28,c=22;a.moveTo(-n+.004,-s+.004);for(let u=1;u<=l;u++){const d=u/l,f=(An(t+u*19.3)-.35)*.036;a.lineTo(-n+d*Ge,-s-f)}for(let u=1;u<=c;u++){const d=u/c,f=(An(t+u*29.7+100)-.35)*.04;a.lineTo(n+f,-s+d*Ne)}for(let u=1;u<=l;u++){const d=u/l,f=(An(t+u*23.1+200)-.35)*.036;a.lineTo(n-d*Ge,s+f)}for(let u=1;u<c;u++){const d=u/c,f=(An(t+u*31.3+300)-.35)*.038;a.lineTo(-n-f,s-d*Ne)}a.closePath(),r.holes.push(a);const h=new fr(r);return new st(h,e)}initBridges(){this.bridges.length=0;const t=this.config.seed;for(let e=0;e<8;e++){const n=(e+.5)/8,s=(An(t+e*3.1)-.5)*.025;this.bridges.push({t:.06+e*.02+s,u:1,v:n,torn:!1})}for(let e=0;e<9;e++){const n=(e+.5)/9,s=1-n*.94;this.bridges.push({t:.14+n*.72+(An(t+e*7.7)-.5)*.03,u:s,v:1,torn:!1}),this.bridges.push({t:.16+n*.72+(An(t+e*11.3)-.5)*.03,u:s,v:0,torn:!1})}for(let e=0;e<7;e++){const n=(e+.5)/7;this.bridges.push({t:.92+e/7*.08,u:0,v:n,torn:!1})}}isOpened(){return this.opened}getPeelAmount(){return this.peel}getRevealRatio(){return this.opened?1:Math.min(1,Math.max(0,this.peel/.9))}nudgeCorner(){this.opened||(this.peelVelocity+=2.6,this.snapTwangVel+=1.4,this.dirtyGeometry=!0)}setHovered(t,e=0){if(this.isHovered=t,t&&!this.isDragging&&!this.opened){const n=Bt.clamp(e/Ne+.5,0,1);this.targetCurlAngle=Bt.clamp((.5-n)*.65,-.34,.34)}}startDrag(t){if(this.opened)return;this.isDragging=!0;const e=Bt.clamp(t/Ne+.5,0,1);this.targetCurlAngle=Bt.clamp((.5-e)*.72,-.38,.38),this.lastDragDelta=0}updateDrag(t,e,n){if(!this.isDragging||this.opened)return{speed:0,tearingFresh:!1};const s=Bt.clamp(e/Ne+.5,0,1);this.targetCurlAngle=Bt.clamp((.5-s)*.72,-.38,.38);const r=Bt.clamp(t,.03,1.12),o=r>this.maxTorn+.004&&this.maxTorn<.99;let a=r;if(o){const c=r-this.maxTorn,h=Math.sin(r*54)*.013;a=this.maxTorn+c*.88+h}const l=a-this.targetPeel;return this.lastDragDelta=l,this.targetPeel=Bt.clamp(a,.03,1.12),this.targetPeel>this.maxTorn&&(this.maxTorn=Math.min(.9,this.targetPeel),this.checkBridgeSnaps(this.maxTorn,Math.min(1.2,.45+Math.abs(l)*14),n)),this.targetPeel>=.88&&this.completeOpen(n),{speed:Math.min(1,Math.abs(l)*18),tearingFresh:o}}endDrag(t){return!this.isDragging||(this.isDragging=!1,this.opened)?!1:this.peel>=.5||this.peel>=.26&&this.lastDragDelta>.04?(this.completeOpen(t),!0):!1}completeOpen(t){if(this.opened)return;this.opened=!0,this.isDragging=!1,this.justCompletedOpen=!0,this.maxTorn=1,this.targetPeel=1.05,this.peelVelocity=Math.max(this.peelVelocity,2.8),this.checkBridgeSnaps(1.05,1.1,t),this.hitMesh.userData.role="portal-hit",this.detached=!0,this.detachTime=0;const e=Math.min(2.2,Math.max(0,this.lastDragDelta*18));this.detachVel.set(-2.3-e,.85+Math.random()*.45,1.85+Math.random()*.45),this.detachRotVel.set((Math.random()-.5)*2.2,-2.4-Math.random()*1.1,1.1+Math.random()*.9),this.frontMesh.renderOrder=7,this.backMesh.renderOrder=7}consumeJustOpened(){return this.justCompletedOpen?(this.justCompletedOpen=!1,!0):!1}setOpenedImmediate(){this.opened=!0,this.detached=!0,this.detachTime=5,this.isDragging=!1,this.maxTorn=1,this.peel=1.05,this.targetPeel=1.05;for(const t of this.bridges)t.torn=!0;this.hitMesh.userData.role="portal-hit",this.paperGroup.visible=!1,this.shadowMat.opacity=0,this.tornRimMat.opacity=.92}reseal(){this.opened=!1,this.detached=!1,this.detachTime=0,this.isDragging=!1,this.justCompletedOpen=!1,this.maxTorn=0,this.peel=0,this.targetPeel=0,this.peelVelocity=0,this.snapTwang=0,this.snapTwangVel=0,this.targetCurlAngle=-.18,this.curlAngle=-.18;for(const t of this.bridges)t.torn=!1;this.hitMesh.userData.role="flap-hit",this.paperGroup.visible=!0,this.paperGroup.position.set(0,0,0),this.paperGroup.rotation.set(0,0,0),this.frontMat.transparent=!1,this.frontMat.opacity=1,this.backMat.transparent=!1,this.backMat.opacity=1,this.frontMesh.renderOrder=3,this.backMesh.renderOrder=3,this.dirtyGeometry=!0}checkBridgeSnaps(t,e,n){for(const s of this.bridges)if(!s.torn&&s.t<=t){s.torn=!0,this.snapTwangVel+=(.9+Math.random()*.5)*e;const r=new P(this.centerX+(s.u-.5)*Ge,this.centerY+(s.v-.5)*Ne,this.surfaceZ+.03),o=new P(s.u===1?1:s.u===0?-1:(Math.random()-.5)*.5,s.v===1?1:s.v===0?-1:(Math.random()-.5)*.4,.85).normalize();n.push({worldPosition:r,edgeNormal:o,intensity:e,cardColor:this.config.cardColor,portalColor:this.config.portalPrimary})}}update(t,e){if(this.detached){if(this.tornRimMat.opacity=.94,this.shadowMat.opacity=Math.max(0,this.shadowMat.opacity-t*5),!this.paperGroup.visible)return;if(this.detachTime+=t,this.peel<1.05&&(this.peel=Math.min(1.05,this.peel+t*3.8),this.deformMesh(e)),this.detachVel.x*=Math.pow(.42,t),this.detachVel.z*=Math.pow(.46,t),this.detachVel.y-=5.4*t,this.paperGroup.position.x+=(this.detachVel.x+Math.sin(this.detachTime*6.5)*.65)*t,this.paperGroup.position.y+=this.detachVel.y*t,this.paperGroup.position.z+=this.detachVel.z*t,this.paperGroup.rotation.x+=this.detachRotVel.x*t,this.paperGroup.rotation.y+=this.detachRotVel.y*t,this.paperGroup.rotation.z+=this.detachRotVel.z*t,this.detachTime>.62){const c=1-Bt.smoothstep(this.detachTime,.62,1.28);this.frontMat.transparent=!0,this.backMat.transparent=!0,this.frontMat.opacity=c,this.backMat.opacity=c,this.detachTime>=1.28&&(this.paperGroup.visible=!1)}return}if(!this.isDragging){const c=this.maxTorn>.04?Math.min(.32,this.maxTorn*.34):0,h=this.isHovered?Math.max(.135,c+.085):c,u=this.config.hasWorld&&this.maxTorn<.02&&!this.isHovered?.055+.032*(.5+.5*Math.sin(e*2.1)):0;this.targetPeel=Math.max(h,u)}const n=this.isDragging?145:52,s=this.isDragging?18:10.5,r=(this.targetPeel-this.peel)*n;this.peelVelocity+=(r-this.peelVelocity*s)*t,this.peel+=this.peelVelocity*t,this.peel<0&&(this.peel=0,this.peelVelocity=0),this.snapTwangVel+=(-this.snapTwang*260-this.snapTwangVel*14)*t,this.snapTwang+=this.snapTwangVel*t;const o=this.targetCurlAngle-this.curlAngle;this.curlAngle+=o*Math.min(1,t*11),(Math.abs(this.peelVelocity)>8e-4||Math.abs(this.targetPeel-this.peel)>5e-4||Math.abs(this.snapTwang)>5e-4||Math.abs(o)>.001||this.dirtyGeometry)&&(this.deformMesh(e),this.dirtyGeometry=!1),this.tornRimMat.opacity=Bt.smoothstep(this.maxTorn,.04,.35)*.94;const l=this.isDragging?6:3;this.frontMesh.renderOrder=l,this.backMesh.renderOrder=l}deformMesh(t){const e=this.frontGeo.attributes.position,n=this.backGeo.attributes.position,s=e.array,r=n.array,o=Ge,a=Ne,l=o*.5,c=a*.5,h=Math.min(this.peel,1.05),u=Math.cos(this.curlAngle),d=Math.sin(this.curlAngle),f=this.isDragging?.05:0,m=Math.max(.15,.32-h*.075-f),v=o*Math.abs(u)+a*Math.abs(d)*.58,g=h*v*1.06,p=this.baseU.length,_=Bt.smoothstep(this.maxTorn,.04,.35);for(let C=0;C<p;C++){const S=this.baseU[C],w=this.baseV[C],L=(S-.5)*o+this.edgeJaggedX[C]*_,B=(w-.5)*a+this.edgeJaggedY[C]*_;let N=L,G=B,W=0;const X=l-L,K=this.curlAngle>=0?B+c:c-B,q=X*u+K*Math.abs(d)*.58,lt=g-q;if(lt>0){const pt=this.detached?1:Bt.smoothstep(S,0,.065),Et=lt*pt,Yt=Math.PI*m;let z=0,j=0;if(Et<=Yt){const Rt=Et/m,Lt=Math.sin(Rt)*m;z=Et-Lt,j=m*(1-Math.cos(Rt))}else{const Rt=Et-Yt,Lt=.16;z=Et+Rt*Math.cos(Lt),j=2*m-Rt*Math.sin(Lt)}const et=Math.sin(S*10-t*14)*(this.snapTwang*.034+Math.min(.016,Math.abs(this.peelVelocity)*.008))*pt*Bt.smoothstep(0,.3,Et),Q=u,yt=this.curlAngle>=0?-Math.abs(d)*.42:Math.abs(d)*.42;N=L-Q*z,G=B-yt*z,W=j+et}const mt=.006;s[C*3]=N,s[C*3+1]=G,s[C*3+2]=W+mt}e.needsUpdate=!0,this.frontGeo.computeVertexNormals(),this.frontGeo.computeBoundingSphere();const x=this.frontGeo.attributes.normal.array,T=.009;for(let C=0;C<p;C++){const S=C*3;r[S]=s[S]-x[S]*T,r[S+1]=s[S+1]-x[S+1]*T,r[S+2]=s[S+2]-x[S+2]*T}n.needsUpdate=!0,this.backGeo.computeVertexNormals(),this.backGeo.computeBoundingSphere();const E=Bt.smoothstep(this.peel,.02,.16)*(this.detached?0:1);this.shadowMat.opacity=E*.72;const b=l-Math.min(o,h*o*1.02);this.shadowMesh.position.x=b+Ge*.24,this.shadowMesh.rotation.z=this.curlAngle*.35}dispose(){this.frontGeo.dispose(),this.backGeo.dispose(),this.hitMesh.geometry.dispose(),this.shadowMesh.geometry.dispose(),this.tornRimMesh.geometry.dispose(),this.frontMat.dispose(),this.backMat.dispose(),this.hitMesh.material.dispose(),this.shadowMat.dispose(),this.tornRimMat.dispose()}}function Yv(i,t){return new Ze({uniforms:{tPortal:{value:i.texture},uResolution:{value:new it(1,1)},uTime:{value:0},uReveal:{value:0},uZoomFade:{value:0},uRimColor:{value:new Nt(t)}},vertexShader:`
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
    `,depthWrite:!0,depthTest:!0,toneMapped:!0})}function qv(i,t,e,n){return new Ze({uniforms:{uTime:{value:0},uSeed:{value:n*.013},uPrimary:{value:new Nt(i)},uSecondary:{value:new Nt(t)},uDeep:{value:new Nt(e)},uHover:{value:0}},vertexShader:`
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
    `,depthWrite:!0,depthTest:!0})}class jv{scene;camera;flaps=new Map;raycaster=new Gl;pointerNdc=new it;dragPlane=new jn(new P(0,0,1),-Ri/2);hitTargets=[];livePortalMats=new Map;mysteryMats=new Map;portalLights=new Map;boardGroup;scrapGeo=new Le(.055,.028);sparkGeo=new pn(.016,6,6);scraps=[];snowPoints;sound;callbacks;hoveredDay=null;draggingFlap=null;dragStartX=0;dragStartPeel=0;hasTriggeredFirstTear=!1;active=!0;parallaxX=0;parallaxY=0;baseCameraZ=9.75;sharedBumpTex;sharedShadowTex;constructor(t,e,n,s){this.sound=n,this.callbacks=s,this.scene=new bo,this.scene.background=new Nt("#0c1718"),this.scene.fog=new ur("#0c1718",.032),this.camera=new qe(42,t,.04,80),this.updateResponsiveCameraZ(t),this.camera.position.set(0,.05,this.baseCameraZ),this.sharedBumpTex=kv(),this.sharedShadowTex=Wv();const r=new Qf("#c9d8d4",.58);this.scene.add(r);const o=new kl("#fff2db","#132122",.72);this.scene.add(o);const a=new gi("#ffecd0",1.65);a.position.set(4.5,6.2,8.8),this.scene.add(a);const l=new gi("#7db4c7",.75);l.position.set(-6.5,2.5,5.2),this.scene.add(l);const c=new gi("#d9a066",.36);c.position.set(0,-5,4),this.scene.add(c);const h=new ei(15.5,.42,3.2),u=new te({color:"#251a14",roughness:.84,metalness:.05}),d=new st(h,u);d.position.set(0,-zi/2-.25,-.35),this.scene.add(d);const f=new Le(34,22),m=new te({color:"#101f20",roughness:.96,metalness:0}),v=new st(f,m);v.position.set(0,0,-2.6),this.scene.add(v),this.boardGroup=new ue,this.scene.add(this.boardGroup),this.buildExtrudedBoard();const g=Ri/2,p=-Ri/2+.015;for(const _ of vs){const{x:y,y:x}=ao(_.col,_.row),T=new Le(Ge+.02,Ne+.02),E=_.hasWorld?e.get(_.day):void 0;let b;if(E){const B=_.day===1?"#ff8e33":_.portalPrimary;b=Yv(E,B),this.livePortalMats.set(_.day,b)}else b=qv(_.portalPrimary,_.portalSecondary,_.portalDeep,_.seed),this.mysteryMats.set(_.day,b);const C=new st(T,b);if(C.position.set(y,x,p),C.renderOrder=1,this.boardGroup.add(C),_.hasWorld||_.day===11||_.day===23){const B=new Qs(_.portalPrimary,0,3.6,1.8);B.position.set(y,x,g+.35),this.boardGroup.add(B),this.portalLights.set(_.day,B)}const S=Vv(_),w=Hv(_),L=new Xv(_,y,x,g,S,w,this.sharedBumpTex,this.sharedShadowTex);this.boardGroup.add(L.root),this.flaps.set(_.day,L),this.hitTargets.push(L.hitMesh)}this.snowPoints=this.buildAmbientSnow(),this.scene.add(this.snowPoints)}buildExtrudedBoard(){const t=Ms/2,e=zi/2,n=.22,s=new Rn;s.moveTo(-t+n,-e),s.lineTo(t-n,-e),s.quadraticCurveTo(t,-e,t,-e+n),s.lineTo(t,e-n),s.quadraticCurveTo(t,e,t-n,e),s.lineTo(-t+n,e),s.quadraticCurveTo(-t,e,-t,e-n),s.lineTo(-t,-e+n),s.quadraticCurveTo(-t,-e,-t+n,-e);for(const y of vs){const{x,y:T}=ao(y.col,y.row),E=Ge/2,b=Ne/2,C=new vo;C.moveTo(x-E,T-b),C.lineTo(x+E,T-b),C.lineTo(x+E,T+b),C.lineTo(x-E,T+b),C.closePath(),s.holes.push(C)}const r=new yi(s,{depth:Ri,bevelEnabled:!0,bevelThickness:.02,bevelSize:.018,bevelSegments:2,curveSegments:12});r.translate(0,0,-Ri/2);const o=r.attributes.position,a=r.attributes.uv;for(let y=0;y<o.count;y++){const x=o.getX(y),T=o.getY(y);a.setXY(y,(x+t)/Ms,(T+e)/zi)}a.needsUpdate=!0;const l=Gv(),c=new te({map:l,bumpMap:this.sharedBumpTex,bumpScale:.01,roughness:.8,metalness:.09}),h=new te({color:"#c9b490",bumpMap:this.sharedBumpTex,bumpScale:.025,roughness:.94,metalness:0}),u=new st(r,[c,h]);this.boardGroup.add(u);const d=new Rn,f=t+.055,m=e+.055,v=n+.055;d.moveTo(-f+v,-m),d.lineTo(f-v,-m),d.quadraticCurveTo(f,-m,f,-m+v),d.lineTo(f,m-v),d.quadraticCurveTo(f,m,f-v,m),d.lineTo(-f+v,m),d.quadraticCurveTo(-f,m,-f,m-v),d.lineTo(-f,-m+v),d.quadraticCurveTo(-f,-m,-f+v,-m);const g=new yi(d,{depth:.06,bevelEnabled:!1,curveSegments:12}),p=new te({color:"#a38142",roughness:.42,metalness:.65}),_=new st(g,p);_.position.z=-Ri/2-.07,this.boardGroup.add(_)}buildAmbientSnow(){const e=new Float32Array(420);for(let r=0;r<140;r++)e[r*3]=(Math.random()-.5)*18,e[r*3+1]=(Math.random()-.5)*11,e[r*3+2]=-1.5+Math.random()*8.5;const n=new de;n.setAttribute("position",new we(e,3));const s=new Gi({color:"#ffefd0",map:Ru(),size:.11,transparent:!0,opacity:.52,depthWrite:!1,blending:je});return new Ps(n,s)}setActive(t){this.active=t,t||(this.draggingFlap=null,this.hoveredDay=null)}getBaseCameraZ(){return this.baseCameraZ}updateResponsiveCameraZ(t){const e=Bt.degToRad(this.camera.fov),n=zi*.61/Math.tan(e/2),s=Ms*.57/(Math.tan(e/2)*Math.max(.55,t));this.baseCameraZ=Math.max(8.8,Math.max(n,s))}resize(t,e,n){const s=t/Math.max(1,e);this.camera.aspect=s,this.updateResponsiveCameraZ(s),this.camera.updateProjectionMatrix();for(const r of this.livePortalMats.values())r.uniforms.uResolution.value.set(t*n,e*n)}setLivePortalZoomFade(t,e){for(const[n,s]of this.livePortalMats)s.uniforms.uZoomFade.value=e===void 0||n===e?t:0}isDayPortalVisible(t){const e=this.flaps.get(t);return e?e.getPeelAmount()>.004:!1}getDayWorldCenter(t){const e=vs.find(r=>r.day===t)??vs[0],{x:n,y:s}=ao(e.col,e.row);return new P(n,s,-Ri/2+.02)}getOpenedDays(){const t=[];for(const[e,n]of this.flaps)n.isOpened()&&t.push(e);return t}restoreOpenedDays(t){for(const e of t){const n=this.flaps.get(e);n&&n.setOpenedImmediate()}}resealAllFlaps(){for(const t of this.flaps.values())t.reseal();this.sound.playPaperRustle(.55)}setPointerFromEvent(t,e){const n=e.getBoundingClientRect();this.pointerNdc.x=(t.clientX-n.left)/n.width*2-1,this.pointerNdc.y=-((t.clientY-n.top)/n.height)*2+1}onPointerMove(t,e){if(this.setPointerFromEvent(t,e),this.parallaxX=this.pointerNdc.x*.34,this.parallaxY=this.pointerNdc.y*.22,!this.active)return;if(this.draggingFlap){this.raycaster.setFromCamera(this.pointerNdc,this.camera);const o=new P;if(this.raycaster.ray.intersectPlane(this.dragPlane,o)){const a=this.dragStartX-o.x,l=this.dragStartPeel+a/(Ge*.92),c=o.y-this.draggingFlap.centerY,h=[],{speed:u,tearingFresh:d}=this.draggingFlap.updateDrag(l,c,h);if(h.length>0?this.handleTearSnaps(h):u>.14&&this.sound.playPaperRustle(d?u*.95:u*.45),this.draggingFlap.consumeJustOpened()){const f=this.draggingFlap.config;this.draggingFlap=null,this.sound.playFlapCompleteRip(),this.callbacks.onCursorChange("pointer"),this.callbacks.onDayOpened(f)}}return}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const n=this.raycaster.intersectObjects(this.hitTargets,!1);let s=null,r=0;if(n.length>0){const o=n[0].object.userData.day;s=o;const a=this.flaps.get(o);a&&(r=n[0].point.y-a.centerY)}if(s!==this.hoveredDay)if(this.hoveredDay!==null&&this.flaps.get(this.hoveredDay)?.setHovered(!1),this.hoveredDay=s,s!==null){const o=this.flaps.get(s);o.setHovered(!0,r),o.isOpened()?this.callbacks.onCursorChange("pointer"):(this.callbacks.onCursorChange("grab"),this.sound.playCornerHover())}else this.callbacks.onCursorChange("default");else s!==null&&this.flaps.get(s).setHovered(!0,r)}onPointerDown(t,e){if(!this.active||t.button!==0)return;this.sound.unlock(),this.setPointerFromEvent(t,e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const n=this.raycaster.intersectObjects(this.hitTargets,!1);if(n.length===0)return;const s=n[0].object.userData.day,r=this.flaps.get(s);if(!r)return;if(r.isOpened()){this.callbacks.onPortalSelected(r.config);return}const o=new P;if(this.raycaster.ray.intersectPlane(this.dragPlane,o)){this.draggingFlap=r,this.dragStartX=o.x,this.dragStartPeel=Math.max(.06,r.getPeelAmount());const a=o.y-r.centerY;r.startDrag(a),this.callbacks.onCursorChange("grabbing"),this.sound.playPerforationSnap(.45),this.hasTriggeredFirstTear||(this.hasTriggeredFirstTear=!0,this.callbacks.onFirstTearStarted()),e.setPointerCapture(t.pointerId)}}onPointerUp(t,e){if(e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),!this.draggingFlap)return;const n=this.draggingFlap;this.draggingFlap=null;const s=[],r=n.endDrag(s);s.length>0&&this.handleTearSnaps(s),r?(n.consumeJustOpened(),this.sound.playFlapCompleteRip(),this.callbacks.onCursorChange("pointer"),this.callbacks.onDayOpened(n.config)):(Math.abs(n.getPeelAmount()-this.dragStartPeel)<.06&&n.getPeelAmount()<.18&&(n.nudgeCorner(),this.callbacks.onQuickTapHint?.()),this.sound.playPaperRustle(.32),this.callbacks.onCursorChange(this.hoveredDay===n.config.day?"grab":"default"))}handleTearSnaps(t){let e=0;for(const n of t){e=Math.max(e,n.intensity);const s=3;for(let r=0;r<s&&!(this.scraps.length>140);r++){const o=Math.random()>.35,a=new Ve({color:o?"#f3e9d6":n.cardColor,side:ye,transparent:!0,opacity:.96}),l=new st(this.scrapGeo,a);l.position.copy(n.worldPosition),l.position.x+=(Math.random()-.5)*.08,l.position.y+=(Math.random()-.5)*.08;const c=.5+Math.random()*1.1,h=.4+Math.random()*.9;l.scale.set(c,h,1),l.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),l.renderOrder=8,this.scene.add(l),this.scraps.push({mesh:l,vel:new P(n.edgeNormal.x*(.4+Math.random()*.85)+(Math.random()-.5)*.8,n.edgeNormal.y*(.35+Math.random()*.65)+.35+Math.random()*.4,.55+Math.random()*.95),rotVel:new P((Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*12),life:0,maxLife:1+Math.random()*.8,isSpark:!1})}if(Math.random()>.25&&this.scraps.length<=145){const r=new Ve({color:n.portalColor,transparent:!0,opacity:1,blending:je,depthWrite:!1}),o=new st(this.sparkGeo,r);o.position.copy(n.worldPosition),o.renderOrder=9,this.scene.add(o),this.scraps.push({mesh:o,vel:new P((Math.random()-.5)*.9,.45+Math.random()*.95,.4+Math.random()*.7),rotVel:new P,life:0,maxLife:.65+Math.random()*.55,isSpark:!0})}}this.sound.playPerforationSnap(e)}update(t,e,n){for(const[r,o]of this.flaps){o.update(t,e);const a=this.portalLights.get(r);if(a){const l=o.getRevealRatio(),c=this.livePortalMats.has(r),h=.88+.12*Math.sin(e*7.4+r)*Math.cos(e*4.3);a.intensity=l*(c?2.4:1.1)*h}}for(const[r,o]of this.livePortalMats){const a=this.flaps.get(r);o.uniforms.uTime.value=e,o.uniforms.uReveal.value=a?a.getRevealRatio():0}for(const[r,o]of this.mysteryMats){o.uniforms.uTime.value=e;const a=this.hoveredDay===r?1:0;o.uniforms.uHover.value+=(a-o.uniforms.uHover.value)*Math.min(1,t*6)}if(n){const r=this.parallaxX,o=.05+this.parallaxY;this.camera.position.x+=(r-this.camera.position.x)*Math.min(1,t*4.2),this.camera.position.y+=(o-this.camera.position.y)*Math.min(1,t*4.2),this.camera.position.z+=(this.baseCameraZ-this.camera.position.z)*Math.min(1,t*4.5),this.camera.lookAt(0,.02,0)}for(let r=this.scraps.length-1;r>=0;r--){const o=this.scraps[r];if(o.life+=t,o.life>=o.maxLife){this.scene.remove(o.mesh),o.mesh.material.dispose(),this.scraps.splice(r,1);continue}const a=o.life/o.maxLife;if(o.isSpark){o.vel.multiplyScalar(Math.pow(.28,t)),o.vel.y+=.35*t,o.mesh.position.addScaledVector(o.vel,t);const l=1-a;o.mesh.scale.setScalar(Math.max(.01,l)),o.mesh.material.opacity=1-a*a}else o.vel.x*=Math.pow(.18,t),o.vel.z*=Math.pow(.22,t),o.vel.y-=2.4*t,o.vel.x+=Math.sin(e*9+r*2.3)*.45*t,o.mesh.position.addScaledVector(o.vel,t),o.mesh.rotation.x+=o.rotVel.x*t,o.mesh.rotation.y+=o.rotVel.y*t,o.mesh.rotation.z+=o.rotVel.z*t,o.mesh.material.opacity=1-Bt.smoothstep(a,.65,1)}const s=this.snowPoints.geometry.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)-t*(.14+r%5*.03),a=s.getX(r)+Math.sin(e*.6+r)*t*.08;o<-5.6&&(o=5.6,a=(Math.random()-.5)*18),s.setXY(r,a,o)}s.needsUpdate=!0}}const ar=5.6,lr=6.5,xo=.82,Lu=47.4,Du=85.15;function ml(i,t){const e=(i-Lu)/100*ar*xo,n=(Du-t)/100*lr*xo;return[e,n]}function Zv(i,t){const e=i/(ar*xo)*100+Lu,n=Du-t/(lr*xo)*100;return[e,n]}function Wl(i,t=10){const e=i.length,n=[];for(let s=0;s<e;s++){const r=i[s],o=i[(s+1)%e],a=r.sharp?r:i[(s-1+e)%e],l=o.sharp?o:i[(s+2)%e],c=r.sharp?(o.x-r.x)*.75:(o.x-a.x)*.5,h=r.sharp?(o.y-r.y)*.75:(o.y-a.y)*.5,u=o.sharp?(o.x-r.x)*.75:(l.x-r.x)*.5,d=o.sharp?(o.y-r.y)*.75:(l.y-r.y)*.5;for(let f=0;f<t;f++){const m=f/t,v=m*m,g=v*m,p=2*g-3*v+1,_=g-2*v+m,y=-2*g+3*v,x=g-v;n.push([p*r.x+_*c+y*o.x+x*u,p*r.y+_*h+y*o.y+x*d])}}return n}const Xl=[{x:50.2,y:4,sharp:!0},{x:55.6,y:7.4},{x:58.9,y:13.8},{x:58,y:20.8},{x:54.4,y:27},{x:50.6,y:31.8},{x:49.6,y:36.4},{x:51.6,y:39.8,sharp:!0},{x:53.2,y:34.4},{x:57.6,y:29.8},{x:62.6,y:26.2},{x:64.2,y:23},{x:63.7,y:21.7,sharp:!0},{x:68.5,y:24.4},{x:70.6,y:29.5},{x:67.8,y:35},{x:66.2,y:39.6},{x:68.2,y:43.8},{x:70.6,y:46.8,sharp:!0},{x:72.5,y:43.4},{x:73,y:39.6},{x:75.5,y:36.6,sharp:!0},{x:78.8,y:40.4},{x:81.2,y:46.4},{x:83.2,y:52.8},{x:82,y:58.2},{x:79.8,y:61.6,sharp:!0},{x:83.4,y:58.3},{x:87.4,y:56.8},{x:90.6,y:57.9,sharp:!0},{x:89,y:61.2},{x:89.2,y:65.4},{x:90.4,y:69.8},{x:88.8,y:74.6},{x:84.8,y:78.8},{x:78.4,y:81.9},{x:70,y:83.9},{x:60,y:84.9},{x:47.4,y:85.2},{x:35,y:84.8},{x:25,y:83.4},{x:16.4,y:80.5},{x:9.8,y:76.2},{x:5.8,y:71.2},{x:4.5,y:67.7,sharp:!0},{x:8.6,y:66.8},{x:12.2,y:65.5,sharp:!0},{x:8,y:61.6},{x:5.8,y:56.2},{x:6.4,y:50.8},{x:8.4,y:46.8},{x:8.2,y:43.7,sharp:!0},{x:12.6,y:44.8},{x:16,y:48.6},{x:19.6,y:51,sharp:!0},{x:18.6,y:45.4},{x:19.4,y:39.2},{x:22.6,y:33.4},{x:24.4,y:29.6},{x:24,y:27.6,sharp:!0},{x:27.6,y:30.2},{x:28.4,y:35.2},{x:29.2,y:39.2},{x:33.4,y:42.2},{x:38,y:44.8,sharp:!0},{x:39.4,y:40.6},{x:37.2,y:36.2},{x:33.8,y:32.2},{x:32.8,y:27.6},{x:34.8,y:23.2},{x:39.4,y:19.4},{x:45.2,y:15.6},{x:49.4,y:11.4},{x:51.2,y:7.4}],Iu=[[{x:53.5,y:9.2,sharp:!0},{x:56.6,y:14},{x:55.6,y:20.8},{x:51.6,y:27.4},{x:48,y:32.6},{x:48,y:37.6},{x:52,y:42.2},{x:55.4,y:45,sharp:!0},{x:55.4,y:36.8},{x:59.6,y:32.2},{x:65,y:28},{x:67.2,y:25.8,sharp:!0},{x:68.4,y:29.6},{x:65.2,y:35.6},{x:64,y:40.8},{x:66.8,y:46.2},{x:65.2,y:52.2},{x:60.6,y:56.6},{x:59.6,y:60.4,sharp:!0},{x:68,y:56.4},{x:74.6,y:52},{x:77.2,y:46.2},{x:77.2,y:44,sharp:!0},{x:79.8,y:48.4},{x:80.5,y:54.4},{x:78,y:60.2},{x:72.2,y:63.4},{x:65,y:64.2},{x:59.4,y:67.6},{x:55,y:71.2,sharp:!0},{x:57.6,y:63.8},{x:55.4,y:58},{x:58.2,y:53},{x:56,y:49.4,sharp:!0},{x:52.4,y:53.2},{x:49.8,y:51},{x:51.2,y:45.4},{x:48.8,y:41.2,sharp:!0},{x:45.6,y:45.6},{x:43.4,y:48.4},{x:42.6,y:44.6,sharp:!0},{x:40.6,y:48.4},{x:42.4,y:53.4},{x:39.2,y:59.2},{x:38.2,y:63.6,sharp:!0},{x:36.2,y:57.8},{x:34.4,y:54.4},{x:32.8,y:60.2},{x:31.4,y:65.8,sharp:!0},{x:30.6,y:57.8},{x:27.6,y:52},{x:22.8,y:48.2},{x:21,y:43.6},{x:24.4,y:44.6,sharp:!0},{x:22,y:39.8},{x:24.4,y:35},{x:25.4,y:33.2,sharp:!0},{x:26.8,y:38.4},{x:29.8,y:43.2},{x:34.6,y:46.2},{x:35.6,y:51.8,sharp:!0},{x:37.8,y:47.4},{x:41.2,y:43.4},{x:41.6,y:37.6},{x:37.4,y:32.4},{x:35.2,y:27.8},{x:37.6,y:23.6},{x:43,y:19.6},{x:49,y:15}],[{x:10.6,y:48.6,sharp:!0},{x:14,y:53.2},{x:20.6,y:56.2},{x:26.6,y:59},{x:30,y:63.8},{x:34,y:66.8},{x:35.2,y:71.2,sharp:!0},{x:29.8,y:69.2},{x:26.2,y:65.4},{x:23.2,y:63.4},{x:24.8,y:69.8},{x:27.4,y:74.2,sharp:!0},{x:21.4,y:73.6},{x:17.8,y:71},{x:21,y:77.2},{x:27.6,y:80.2},{x:36.2,y:82.8,sharp:!0},{x:25.4,y:81.6},{x:16,y:78.2},{x:9.4,y:73.2},{x:7.4,y:70,sharp:!0},{x:13.8,y:71},{x:16.8,y:68.8},{x:14.6,y:64},{x:10.2,y:59.2},{x:8.6,y:54}],[{x:86.4,y:61.6,sharp:!0},{x:87.6,y:66.4},{x:86.2,y:72.2},{x:81.4,y:76.8},{x:73.2,y:80.2},{x:62.6,y:82,sharp:!0},{x:69.4,y:78.4},{x:71.2,y:74.8},{x:66.2,y:76},{x:62.2,y:74.8,sharp:!0},{x:66.4,y:70},{x:68.4,y:65.2},{x:66.6,y:64},{x:71.2,y:60.4},{x:74.8,y:61.6},{x:73.2,y:66.4},{x:71.2,y:70.2},{x:76.8,y:69.2},{x:82.6,y:66}],[{x:47.6,y:55.2,sharp:!0},{x:50.6,y:58.6},{x:50.8,y:63.4},{x:54.4,y:66.4},{x:56.2,y:69.6},{x:59.6,y:72.8},{x:60.8,y:77.6},{x:55.6,y:82},{x:52.6,y:82.6,sharp:!0},{x:54.4,y:78.4},{x:50.2,y:79.6},{x:49,y:76},{x:45.6,y:77.6},{x:44.2,y:74.2},{x:41.2,y:72.2},{x:38.6,y:69.2},{x:37.8,y:66.6,sharp:!0},{x:41.6,y:68.2},{x:43.2,y:64.6},{x:43.8,y:59.8}],[{x:32.8,y:71.4,sharp:!0},{x:37.6,y:73.2},{x:42,y:76.4},{x:43.8,y:81.2},{x:39.4,y:82.6},{x:34.4,y:81.2},{x:31.4,y:77.4},{x:31.6,y:73.6}]],Uu=[[{x:20.6,y:64.2,sharp:!0},{x:23,y:67.2},{x:23.2,y:71.2},{x:19.8,y:70.2},{x:18.8,y:66.8}]];function lo(i,t,e,n,s){const r=1-s,o=r*r,a=s*s;return[o*r*i[0]+3*o*s*t[0]+3*r*a*e[0]+a*s*n[0],o*r*i[1]+3*o*s*t[1]+3*r*a*e[1]+a*s*n[1]]}function oh(i,t,e,n=0){const s=t[0]-i[0],r=t[1]-i[1],o=Math.hypot(s,r);if(o<.001)return[i,t];const a=s/o,l=r/o,c=-l,h=a,u=(g,p)=>{const _=Math.sin(g*Math.PI)*n;return[i[0]+a*(g*o)+c*(p+_),i[1]+l*(g*o)+h*(p+_)]};if(e.length===0){const g=[];for(let _=0;_<=8;_++)g.push(u(_/8,0));return g}const d=[...e].sort((g,p)=>g.t-p.t),f=[i];let m=0;for(const g of d){const p=Math.min(g.size??2.35,o*.22),_=p*1.12/o,y=p*.44/o,x=p*.96/o,T=p*1.48*g.side,E=-p*.14*g.side,b=(g.skew??0)*p/o,C=Math.max(m+.02,g.t-_),S=Math.min(.98,g.t+_);if(S-C<.06)continue;const w=3;for(let Lt=1;Lt<=w;Lt++)f.push(u(m+(C-m)*Lt/w,0));const L=(C+S)*.5+b,B=L-y,N=L+y,G=L-x,W=L+x,X=u(C,0),K=u(C+(B-C)*.7,E),q=u(B-y*.12,T*.16),lt=u(B,T*.42),mt=u(G-y*.18,T*.72),pt=u(G+x*.2,T*1.04),Et=u(L,T),Yt=u(W-x*.2,T*1.04),z=u(W+y*.18,T*.72),j=u(N,T*.42),et=u(N+y*.12,T*.16),Q=u(S-(S-N)*.7,E),yt=u(S,0),Rt=[[X,K,q,lt],[lt,mt,pt,Et],[Et,Yt,z,j],[j,et,Q,yt]];for(const[Lt,$t,rt,ot]of Rt)for(let R=1;R<=6;R++)f.push(lo(Lt,$t,rt,ot,R/6));m=S}const v=3;for(let g=1;g<=v;g++)f.push(u(m+(1-m)*g/v,0));return f}const $v="let's make a game together!";function fa(i){const t=[15.4,73.2],e=[34.5,81.2],n=[60.8,81.2],s=[79.8,73.4],[r,o]=lo(t,e,n,s,i),a=.002,[l,c]=lo(t,e,n,s,Math.max(0,i-a)),[h,u]=lo(t,e,n,s,Math.min(1,i+a)),d=Math.atan2((u-c)*lr,(h-l)*ar);return{gx:r,gy:o,angle:d}}const ah={T0:[0,0],T1:[32,0],T2:[61,0],T3:[70.8,0],T4:[100,0],A0:[0,18],A1:[31.5,17.8],A2:[60.8,18.2],B1:[31.2,28.4],B2:[55.2,29],C0:[0,40.8],C1:[17,40.8],C2:[35.2,40.4],C3:[52,40.2],C4:[70.6,42.5],D0:[0,52],D1:[19.8,51.6],D2:[35.4,51.4],D3:[51.8,51.6],D4:[69.6,51.2],D5:[100,49.5],E0:[0,62],E1:[21.5,62],E2:[36.2,62.6],E3:[52.6,62.4],E4:[68.8,62],E5:[79.7,61.6],E6:[88,51.5],F0:[0,67.4],F1:[24.2,70],F2:[39.2,71.8],F3:[54.6,71.8],F4:[68.4,69.8],F5:[100,67.2],G0:[0,92],G1:[26.8,92],G2:[40.4,92],G3:[54.2,92],G4:[67.8,92],G5:[100,92]};function lh(i,t){return`${i}->${t}`}const ch={"A1->A2":{tabs:[{t:.72,side:1,size:2.15,skew:-.08}],bow:.9},"B1->B2":{tabs:[{t:.28,side:-1,size:1.95},{t:.68,side:1,size:2.2}],bow:.4},"C1->C2":{tabs:[{t:.5,side:1,size:2.05}],bow:.5},"C2->C3":{tabs:[{t:.54,side:-1,size:2.25}],bow:-.5},"C3->C4":{tabs:[{t:.5,side:1,size:2.2}],bow:.6},"D1->D2":{tabs:[{t:.48,side:-1,size:2.15}],bow:.3},"D2->D3":{tabs:[{t:.52,side:1,size:2.25}],bow:-.4},"D3->D4":{tabs:[{t:.5,side:-1,size:2.25}],bow:.5},"D4->D5":{tabs:[{t:.24,side:1,size:2.05}],bow:.4},"E0->E1":{tabs:[{t:.62,side:1,size:2}],bow:-.4},"E1->E2":{tabs:[{t:.48,side:1,size:2.15}],bow:.4},"E2->E3":{tabs:[{t:.52,side:-1,size:2.25}],bow:-.3},"E3->E4":{tabs:[{t:.48,side:1,size:2.2}],bow:.4},"E4->E5":{tabs:[{t:.52,side:-1,size:2.05}],bow:-.3},"F0->F1":{tabs:[{t:.62,side:-1,size:1.85}],bow:-.6},"F1->F2":{tabs:[{t:.5,side:1,size:1.95}],bow:.3},"F2->F3":{tabs:[{t:.5,side:-1,size:2}],bow:.2},"F3->F4":{tabs:[{t:.5,side:1,size:1.95}],bow:.3},"F4->F5":{tabs:[{t:.34,side:-1,size:1.9}],bow:-.6},"C2->D2":{tabs:[{t:.5,side:1,size:2}],bow:-.3},"C3->D3":{tabs:[{t:.48,side:-1,size:2.05}],bow:.3},"C4->D4":{tabs:[{t:.55,side:1,size:1.8}],bow:-.2},"D1->E1":{tabs:[{t:.5,side:-1,size:1.95}],bow:.3},"D2->E2":{tabs:[{t:.52,side:-1,size:2.05}],bow:-.3},"D3->E3":{tabs:[{t:.48,side:1,size:2.1}],bow:.3},"D4->E4":{tabs:[{t:.52,side:-1,size:2.05}],bow:-.3},"E1->F1":{tabs:[{t:.5,side:1,size:1.65}],bow:.2},"E2->F2":{tabs:[{t:.5,side:1,size:1.75}],bow:-.2},"E3->F3":{tabs:[{t:.5,side:-1,size:1.75}],bow:.2},"E4->F4":{tabs:[{t:.5,side:1,size:1.7}],bow:-.2},"F1->G1":{tabs:[{t:.38,side:-1,size:1.8}],bow:.2},"F2->G2":{tabs:[{t:.42,side:1,size:1.85}],bow:-.2},"F3->G3":{tabs:[{t:.42,side:-1,size:1.85}],bow:.2},"F4->G4":{tabs:[{t:.38,side:1,size:1.8}],bow:-.2}},Jv=[{id:"r0-apex",label:"Center Apex",row:0,hasMessage:!1,verts:["T1","T2","A2","A1"]},{id:"r1-upper",label:"Upper Crown",row:1,hasMessage:!1,verts:["A1","A2","B2","B1"]},{id:"r2-left",label:"Left Spire",row:2,hasMessage:!1,verts:["T0","T1","A1","B1","C2","C1","C0","A0"]},{id:"r2-center",label:"Center Waist",row:2,hasMessage:!1,verts:["B1","B2","C3","C2"]},{id:"r2-right",label:"Right Spire",row:2,hasMessage:!1,verts:["T2","T3","C4","C3","B2","A2"]},{id:"r3-left",label:"Left Shoulder",row:3,hasMessage:!1,verts:["C1","C2","D2","D1"]},{id:"r3-center",label:"Inner Blaze",row:3,hasMessage:!1,verts:["C2","C3","D3","D2"]},{id:"r3-right",label:"Right Shoulder",row:3,hasMessage:!1,verts:["C3","C4","D4","D3"]},{id:"r3-far-right",label:"East Tip",row:3,hasMessage:!1,verts:["T3","T4","D5","D4","C4"]},{id:"r4-far-left",label:"West Tongue",row:4,hasMessage:!1,verts:["C0","C1","D1","E1","E0","D0"]},{id:"r4-left",label:"Left Hearth",row:4,hasMessage:!1,verts:["D1","D2","E2","E1"]},{id:"r4-center",label:"Flame Heart",row:4,hasMessage:!1,verts:["D2","D3","E3","E2"]},{id:"r4-right",label:"Right Hearth",row:4,hasMessage:!1,verts:["D3","D4","E4","E3"]},{id:"r4-far-right",label:"East Flank",row:4,hasMessage:!1,verts:["D4","D5","E6","E5","E4"]},{id:"r5-left",label:"Lower Left",row:5,hasMessage:!1,verts:["E1","E2","F2","F1"]},{id:"r5-center",label:"Ember Core",row:5,hasMessage:!1,verts:["E2","E3","F3","F2"]},{id:"r5-right",label:"Lower Right",row:5,hasMessage:!1,verts:["E3","E4","F4","F3"]},{id:"r6-msg-0",label:"Base Left Wing",row:6,hasMessage:!0,verts:["E0","E1","F1","G1","G0","F0"]},{id:"r6-msg-1",label:"Base Inner Left",row:6,hasMessage:!0,verts:["F1","F2","G2","G1"]},{id:"r6-msg-2",label:"Base Keystone",row:6,hasMessage:!0,verts:["F2","F3","G3","G2"]},{id:"r6-msg-3",label:"Base Inner Right",row:6,hasMessage:!0,verts:["F3","F4","G4","G3"]},{id:"r6-msg-4",label:"Base Right Wing",row:6,hasMessage:!0,verts:["E4","E5","E6","F5","G5","G4","F4"]}];function Kv(i){const t=[],e=i.verts;for(let n=0;n<e.length;n++){const s=e[n],r=e[(n+1)%e.length],o=ah[s],a=ah[r],l=ch[lh(s,r)],c=ch[lh(r,s)];let h;l?h=oh(o,a,l.tabs,l.bow??0):c?h=oh(a,o,c.tabs,c.bow??0).reverse():h=[o,a];for(let u=0;u<h.length-1;u++)t.push(h[u])}return t}const gl={classic:{id:"classic",label:"Classic Flame",outerColor:"#ad0c14",outerDark:"#7c060c",innerColor:"#fa6a0f",innerHot:"#ff8724",outlineLip:"#520307",standColor:"#c20e15",tenonColor:"#fa6e14",sideTint:"#8e1312",textFill:"#fff2cc",textStroke:"#4c0508",textGlow:"#ffcf6b"},lavender:{id:"lavender",label:"Lavender Flame",outerColor:"#8d6cc8",outerDark:"#6b4ca6",innerColor:"#dfa6d4",innerHot:"#ecc0e4",outlineLip:"#4c327a",standColor:"#8f6dca",tenonColor:"#dfa6d4",sideTint:"#7252ab",textFill:"#fff8ec",textStroke:"#382061",textGlow:"#f9d8ff"},amber:{id:"amber",label:"Solar Amber",outerColor:"#f5be0b",outerDark:"#d69c00",innerColor:"#ea520a",innerHot:"#ff6e1a",outlineLip:"#8a2b02",standColor:"#f5c009",tenonColor:"#ea520a",sideTint:"#c97e0a",textFill:"#fff9e6",textStroke:"#661a00",textGlow:"#ffe078"}},Ye=1536,Ee=1536;function tr(i,t,e=12){const n=Wl(t,e);i.beginPath();for(let s=0;s<n.length;s++){const r=n[s][0]/100*Ye,o=n[s][1]/100*Ee;s===0?i.moveTo(r,o):i.lineTo(r,o)}i.closePath()}function Nu(i,t){i.save(),i.strokeStyle=`rgba(255, 255, 255, ${t})`,i.lineWidth=1;for(let e=-Ee;e<Ye+Ee;e+=5)i.beginPath(),i.moveTo(e,0),i.lineTo(e-Ee*.85,Ee),i.stroke();i.strokeStyle=`rgba(0, 0, 0, ${t*.7})`;for(let e=-Ee+2;e<Ye+Ee;e+=5)i.beginPath(),i.moveTo(e,0),i.lineTo(e-Ee*.85,Ee),i.stroke();i.restore()}function pa(i,t,e){const s='700 58px "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif';i.save(),i.font=s,i.textAlign="center",i.textBaseline="middle";const r=220,o=[],a=[0];let l=fa(0);o.push(0);for(let y=1;y<=r;y++){const x=y/r,T=fa(x),E=(T.gx-l.gx)/100*ar,b=(T.gy-l.gy)/100*lr;a.push(a[y-1]+Math.hypot(E,b)),o.push(x),l=T}const c=a[r],h=y=>{const x=Math.max(0,Math.min(c,y));let T=0,E=r;for(;T<E-1;){const S=T+E>>1;a[S]<=x?T=S:E=S}const b=a[E]-a[T],C=b>0?(x-a[T])/b:0;return o[T]+(o[E]-o[T])*C},u=[...$v],d=4.2,f=u.map(y=>y===" "?58*.34:i.measureText(y).width+d),m=f.reduce((y,x)=>y+x,0),v=lr/ar,g=c*.94,p=(c-g)*.5;let _=0;for(let y=0;y<u.length;y++){const x=u[y],T=f[y],E=(_+T*.5)/m;if(_+=T,x===" ")continue;const b=h(p+E*g),{gx:C,gy:S,angle:w}=fa(b),L=C/100*Ye,B=S/100*Ee;if(i.save(),i.translate(L,B),i.scale(v,1),i.rotate(w),t==="albedo"){i.save(),i.shadowColor="rgba(20, 2, 2, 0.78)",i.shadowBlur=7,i.shadowOffsetY=2.5,i.lineJoin="round",i.lineWidth=9.5,i.strokeStyle=e.textStroke,i.strokeText(x,0,0),i.restore();const N=i.createLinearGradient(0,-58*.45,0,58*.45);N.addColorStop(0,"#fffdf5"),N.addColorStop(.55,e.textFill),N.addColorStop(1,"#f0c672"),i.fillStyle=N,i.fillText(x,0,0),i.lineWidth=1.2,i.strokeStyle="rgba(85, 22, 6, 0.42)",i.strokeText(x,0,0)}else t==="emissive"?(i.shadowColor=e.textGlow,i.shadowBlur=16,i.fillStyle=e.textGlow,i.fillText(x,0,0),i.shadowBlur=6,i.fillStyle="#fff5d6",i.fillText(x,0,0)):(i.lineJoin="round",i.lineWidth=8,i.strokeStyle="#383838",i.strokeText(x,0,0),i.fillStyle="#f2f2f2",i.fillText(x,0,0));i.restore()}i.restore()}function hh(i,t){const e=i.createLinearGradient(0,Ee*.04,0,Ee*.88);e.addColorStop(0,t.outerColor),e.addColorStop(.7,t.outerColor),e.addColorStop(1,t.outerDark),i.fillStyle=e,i.fillRect(0,0,Ye,Ee);const n=i.createLinearGradient(0,Ee*.08,0,Ee*.84);n.addColorStop(0,t.innerHot),n.addColorStop(.55,t.innerColor),n.addColorStop(1,t.innerHot),i.save(),tr(i,Xl,12),i.clip();for(const s of Iu)tr(i,s,12),i.fillStyle=n,i.fill(),i.lineWidth=4.2,i.strokeStyle=t.outlineLip,i.globalAlpha=.5,i.stroke(),i.globalAlpha=1;for(const s of Uu)tr(i,s,10),i.fillStyle=e,i.fill(),i.lineWidth=3.5,i.strokeStyle=t.outlineLip,i.globalAlpha=.45,i.stroke(),i.globalAlpha=1;Nu(i,.026),i.restore()}function uh(i){const t=gl[i],e=document.createElement("canvas");e.width=Ye,e.height=Ee;const n=e.getContext("2d");hh(n,t),pa(n,"albedo",t);const s=document.createElement("canvas");s.width=Ye,s.height=Ee;const r=s.getContext("2d");hh(r,t);const o=document.createElement("canvas");o.width=Ye,o.height=Ee;const a=o.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,Ye,Ee);const l=a.createRadialGradient(Ye*.48,Ee*.62,Ye*.05,Ye*.48,Ee*.62,Ye*.36);l.addColorStop(0,"rgba(255, 110, 24, 0.22)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),a.fillStyle=l,a.fillRect(0,0,Ye,Ee),pa(a,"emissive",t);const c=document.createElement("canvas");c.width=Ye,c.height=Ee;const h=c.getContext("2d");h.fillStyle="#9c9c9c",h.fillRect(0,0,Ye,Ee);for(const v of Iu)tr(h,v,10),h.fillStyle="#7c7c7c",h.fill(),h.lineWidth=4,h.strokeStyle="#505050",h.stroke();for(const v of Uu)tr(h,v,10),h.fillStyle="#9c9c9c",h.fill();Nu(h,.09),pa(h,"bump",t);const u=new pe(e);u.colorSpace=he,u.anisotropy=8;const d=new pe(s);d.colorSpace=he,d.anisotropy=8;const f=new pe(o);f.colorSpace=he,f.anisotropy=4;const m=new pe(c);return m.anisotropy=4,{frontMap:u,backMap:d,emissiveMap:f,bumpMap:m,dispose:()=>{u.dispose(),d.dispose(),f.dispose(),m.dispose()}}}function Qv(){const t=document.createElement("canvas");t.width=1024,t.height=1024;const e=t.getContext("2d");e.fillStyle="#2d1e15",e.fillRect(0,0,1024,1024);const n=1024*.5,s=1024*.5;for(let a=8;a<1024*.72;a+=6){const l=Math.sin(a*.14)*.5+.5;e.strokeStyle=l>.5?`rgba(88, 56, 36, ${.14+l*.14})`:`rgba(18, 10, 6, ${.18+(1-l)*.12})`,e.lineWidth=2.6,e.beginPath(),e.arc(n,s,a,0,Math.PI*2),e.stroke()}e.strokeStyle="rgba(12, 7, 4, 0.36)",e.lineWidth=3;for(let a=128;a<1024;a+=128)e.beginPath(),e.moveTo(0,a),e.lineTo(1024,a),e.stroke();const r=e.createRadialGradient(n,s,1024*.16,n,s,1024*.52);r.addColorStop(0,"rgba(255, 178, 92, 0.08)"),r.addColorStop(1,"rgba(6, 4, 3, 0.52)"),e.fillStyle=r,e.fillRect(0,0,1024,1024);const o=new pe(t);return o.colorSpace=he,o.anisotropy=8,o}/**
 * splaytree v3.2.4
 * Fast Splay tree for Node and browser
 *
 * @author Alexander Milevski <alex@milevski.co>
 * @license MIT
 * @preserve
 */var _i=class{constructor(i,t){this.next=null,this.key=i,this.data=t,this.left=null,this.right=null}};function tx(i,t){return i>t?1:i<t?-1:0}function Zn(i,t,e){let n=new _i(null,null),s=n,r=n;for(;;){let o=e(i,t.key);if(o<0){if(t.left===null)break;if(e(i,t.left.key)<0){let a=t.left;if(t.left=a.right,a.right=t,t=a,t.left===null)break}r.left=t,r=t,t=t.left}else if(o>0){if(t.right===null)break;if(e(i,t.right.key)>0){let a=t.right;if(t.right=a.left,a.left=t,t=a,t.right===null)break}s.right=t,s=t,t=t.right}else break}return s.right=t.left,r.left=t.right,t.left=n.right,t.right=n.left,t}function ma(i,t,e,n){let s=new _i(i,t);if(e===null)return s.left=s.right=null,s;e=Zn(i,e,n);let r=n(i,e.key);return r<0?(s.left=e.left,s.right=e,e.left=null):r>=0&&(s.right=e.right,s.left=e,e.right=null),s}function dh(i,t,e){let n=null,s=null;if(t){t=Zn(i,t,e);let r=e(t.key,i);r===0?(n=t.left,s=t.right):r<0?(s=t.right,t.right=null,n=t):(n=t.left,t.left=null,s=t)}return{left:n,right:s}}function ex(i,t,e){return t===null?i:(i===null||(t=Zn(i.key,t,e),t.left=i),t)}function vl(i,t,e,n,s){if(i){n(`${t}${e?"└── ":"├── "}${s(i)}
`);let r=t+(e?"    ":"│   ");i.left&&vl(i.left,r,!1,n,s),i.right&&vl(i.right,r,!0,n,s)}}var Yl=class{constructor(i=tx){this._root=null,this._size=0,this._comparator=i}insert(i,t){return this._size++,this._root=ma(i,t,this._root,this._comparator)}add(i,t){let e=new _i(i,t);this._root===null&&(e.left=e.right=null,this._size++,this._root=e);let n=this._comparator,s=Zn(i,this._root,n),r=n(i,s.key);return r===0?this._root=s:(r<0?(e.left=s.left,e.right=s,s.left=null):r>0&&(e.right=s.right,e.left=s,s.right=null),this._size++,this._root=e),this._root}remove(i){this._root=this._remove(i,this._root,this._comparator)}_remove(i,t,e){let n;return t===null?null:(t=Zn(i,t,e),e(i,t.key)===0?(t.left===null?n=t.right:(n=Zn(i,t.left,e),n.right=t.right),this._size--,n):t)}pop(){let i=this._root;if(i){for(;i.left;)i=i.left;return this._root=Zn(i.key,this._root,this._comparator),this._root=this._remove(i.key,this._root,this._comparator),{key:i.key,data:i.data}}return null}findStatic(i){let t=this._root,e=this._comparator;for(;t;){let n=e(i,t.key);if(n===0)return t;t=n<0?t.left:t.right}return null}find(i){return this._root&&(this._root=Zn(i,this._root,this._comparator),this._comparator(i,this._root.key)!==0)?null:this._root}contains(i){let t=this._root,e=this._comparator;for(;t;){let n=e(i,t.key);if(n===0)return!0;t=n<0?t.left:t.right}return!1}forEach(i,t){let e=this._root,n=[],s=!1;for(;!s;)e===null?n.length===0?s=!0:(e=n.pop(),i.call(t,e),e=e.right):(n.push(e),e=e.left);return this}range(i,t,e,n){let s=[],r=this._comparator,o=this._root,a;for(;s.length!==0||o;)if(o)s.push(o),o=o.left;else{if(o=s.pop(),a=r(o.key,t),a>0)break;if(r(o.key,i)>=0&&e.call(n,o))return this;o=o.right}return this}keys(){let i=[];return this.forEach(({key:t})=>{i.push(t)}),i}values(){let i=[];return this.forEach(({data:t})=>{i.push(t)}),i}min(){return this._root?this.minNode(this._root).key:null}max(){return this._root?this.maxNode(this._root).key:null}minNode(i=this._root){if(i)for(;i.left;)i=i.left;return i}maxNode(i=this._root){if(i)for(;i.right;)i=i.right;return i}at(i){let t=this._root,e=!1,n=0,s=[];for(;!e;)if(t)s.push(t),t=t.left;else if(s.length>0){if(t=s.pop(),n===i)return t;n++,t=t.right}else e=!0;return null}next(i){let t=this._root,e=null;if(i.right){for(e=i.right;e.left;)e=e.left;return e}let n=this._comparator;for(;t;){let s=n(i.key,t.key);if(s===0)break;s<0?(e=t,t=t.left):t=t.right}return e}prev(i){let t=this._root,e=null;if(i.left!==null){for(e=i.left;e.right;)e=e.right;return e}let n=this._comparator;for(;t;){let s=n(i.key,t.key);if(s===0)break;s<0?t=t.left:(e=t,t=t.right)}return e}clear(){return this._root=null,this._size=0,this}toList(){return ix(this._root)}load(i,t=[],e=!1){let n=i.length,s=this._comparator;if(e&&_l(i,t,0,n-1,s),this._root===null)this._root=xl(i,t,0,n),this._size=n;else{let r=sx(this.toList(),nx(i,t),s);n=this._size+n,this._root=yl({head:r},0,n),this._size=n}return this}isEmpty(){return this._root===null}get size(){return this._size}get root(){return this._root}toString(i=t=>String(t.key)){let t=[];return vl(this._root,"",!0,e=>t.push(e),i),t.join("")}update(i,t,e){let n=this._comparator;this._root===null?this._size++:(this._root=Zn(i,this._root,n),n(i,this._root.key)!==0&&this._size++);let{left:s,right:r}=dh(i,this._root,n);n(i,t)<0?r=ma(t,e,r,n):s=ma(t,e,s,n),this._root=ex(s,r,n)}split(i){return dh(i,this._root,this._comparator)}*[Symbol.iterator](){let i=this._root,t=[],e=!1;for(;!e;)i===null?t.length===0?e=!0:(i=t.pop(),yield i,i=i.right):(t.push(i),i=i.left)}};function xl(i,t,e,n){let s=n-e;if(s>0){let r=e+Math.floor(s/2),o=i[r],a=t[r],l=new _i(o,a);return l.left=xl(i,t,e,r),l.right=xl(i,t,r+1,n),l}return null}function nx(i,t){let e=new _i(null,null),n=e;for(let s=0;s<i.length;s++)n=n.next=new _i(i[s],t[s]);return n.next=null,e.next}function ix(i){let t=i,e=[],n=!1,s=new _i(null,null),r=s;for(;!n;)t?(e.push(t),t=t.left):e.length>0?(t=r=r.next=e.pop(),t=t.right):n=!0;return r.next=null,s.next}function yl(i,t,e){let n=e-t;if(n>0){let s=t+Math.floor(n/2),r=yl(i,t,s),o=i.head;return o.left=r,i.head=i.head.next,o.right=yl(i,s+1,e),o}return null}function sx(i,t,e){let n=new _i(null,null),s=n,r=i,o=t;for(;r!==null&&o!==null;)e(r.key,o.key)<0?(s.next=r,r=r.next):(s.next=o,o=o.next),s=s.next;return r===null?o!==null&&(s.next=o):s.next=r,n.next}function _l(i,t,e,n,s){if(e>=n)return;let r=i[e+n>>1],o=e-1,a=n+1;for(;;){do o++;while(s(i[o],r)<0);do a--;while(s(i[a],r)>0);if(o>=a)break;let l=i[o];i[o]=i[a],i[a]=l,l=t[o],t[o]=t[a],t[a]=l}_l(i,t,e,a,s),_l(i,t,a+1,n,s)}const ti=11102230246251565e-32,Xe=134217729,rx=(3+8*ti)*ti;function ga(i,t,e,n,s){let r,o,a,l,c=t[0],h=n[0],u=0,d=0;h>c==h>-c?(r=c,c=t[++u]):(r=h,h=n[++d]);let f=0;if(u<i&&d<e)for(h>c==h>-c?(o=c+r,a=r-(o-c),c=t[++u]):(o=h+r,a=r-(o-h),h=n[++d]),r=o,a!==0&&(s[f++]=a);u<i&&d<e;)h>c==h>-c?(o=r+c,l=o-r,a=r-(o-l)+(c-l),c=t[++u]):(o=r+h,l=o-r,a=r-(o-l)+(h-l),h=n[++d]),r=o,a!==0&&(s[f++]=a);for(;u<i;)o=r+c,l=o-r,a=r-(o-l)+(c-l),c=t[++u],r=o,a!==0&&(s[f++]=a);for(;d<e;)o=r+h,l=o-r,a=r-(o-l)+(h-l),h=n[++d],r=o,a!==0&&(s[f++]=a);return(r!==0||f===0)&&(s[f++]=r),f}function ox(i,t){let e=t[0];for(let n=1;n<i;n++)e+=t[n];return e}function dt(i){return new Float64Array(i)}const ax=(3+16*ti)*ti,lx=(2+12*ti)*ti,cx=(9+64*ti)*ti*ti,ds=dt(4),fh=dt(8),ph=dt(12),mh=dt(16),Ke=dt(4);function hx(i,t,e,n,s,r,o){let a,l,c,h,u,d,f,m,v,g,p,_,y,x,T,E,b,C;const S=i-s,w=e-s,L=t-r,B=n-r;x=S*B,d=Xe*S,f=d-(d-S),m=S-f,d=Xe*B,v=d-(d-B),g=B-v,T=m*g-(x-f*v-m*v-f*g),E=L*w,d=Xe*L,f=d-(d-L),m=L-f,d=Xe*w,v=d-(d-w),g=w-v,b=m*g-(E-f*v-m*v-f*g),p=T-b,u=T-p,ds[0]=T-(p+u)+(u-b),_=x+p,u=_-x,y=x-(_-u)+(p-u),p=y-E,u=y-p,ds[1]=y-(p+u)+(u-E),C=_+p,u=C-_,ds[2]=_-(C-u)+(p-u),ds[3]=C;let N=ox(4,ds),G=lx*o;if(N>=G||-N>=G||(u=i-S,a=i-(S+u)+(u-s),u=e-w,c=e-(w+u)+(u-s),u=t-L,l=t-(L+u)+(u-r),u=n-B,h=n-(B+u)+(u-r),a===0&&l===0&&c===0&&h===0)||(G=cx*o+rx*Math.abs(N),N+=S*h+B*a-(L*c+w*l),N>=G||-N>=G))return N;x=a*B,d=Xe*a,f=d-(d-a),m=a-f,d=Xe*B,v=d-(d-B),g=B-v,T=m*g-(x-f*v-m*v-f*g),E=l*w,d=Xe*l,f=d-(d-l),m=l-f,d=Xe*w,v=d-(d-w),g=w-v,b=m*g-(E-f*v-m*v-f*g),p=T-b,u=T-p,Ke[0]=T-(p+u)+(u-b),_=x+p,u=_-x,y=x-(_-u)+(p-u),p=y-E,u=y-p,Ke[1]=y-(p+u)+(u-E),C=_+p,u=C-_,Ke[2]=_-(C-u)+(p-u),Ke[3]=C;const W=ga(4,ds,4,Ke,fh);x=S*h,d=Xe*S,f=d-(d-S),m=S-f,d=Xe*h,v=d-(d-h),g=h-v,T=m*g-(x-f*v-m*v-f*g),E=L*c,d=Xe*L,f=d-(d-L),m=L-f,d=Xe*c,v=d-(d-c),g=c-v,b=m*g-(E-f*v-m*v-f*g),p=T-b,u=T-p,Ke[0]=T-(p+u)+(u-b),_=x+p,u=_-x,y=x-(_-u)+(p-u),p=y-E,u=y-p,Ke[1]=y-(p+u)+(u-E),C=_+p,u=C-_,Ke[2]=_-(C-u)+(p-u),Ke[3]=C;const X=ga(W,fh,4,Ke,ph);x=a*h,d=Xe*a,f=d-(d-a),m=a-f,d=Xe*h,v=d-(d-h),g=h-v,T=m*g-(x-f*v-m*v-f*g),E=l*c,d=Xe*l,f=d-(d-l),m=l-f,d=Xe*c,v=d-(d-c),g=c-v,b=m*g-(E-f*v-m*v-f*g),p=T-b,u=T-p,Ke[0]=T-(p+u)+(u-b),_=x+p,u=_-x,y=x-(_-u)+(p-u),p=y-E,u=y-p,Ke[1]=y-(p+u)+(u-E),C=_+p,u=C-_,Ke[2]=_-(C-u)+(p-u),Ke[3]=C;const K=ga(X,ph,4,Ke,mh);return mh[K-1]}function ux(i,t,e,n,s,r){const o=(t-r)*(e-s),a=(i-s)*(n-r),l=o-a,c=Math.abs(o+a);return Math.abs(l)>=ax*c?l:-hx(i,t,e,n,s,r,c)}dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(8);dt(8);dt(8);dt(4);dt(8);dt(8);dt(16);dt(12);dt(192);dt(192);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(8);dt(8);dt(8);dt(8);dt(8);dt(8);dt(8);dt(8);dt(8);dt(4);dt(4);dt(4);dt(8);dt(16);dt(16);dt(16);dt(32);dt(32);dt(48);dt(64);dt(1152);dt(1152);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(4);dt(24);dt(24);dt(24);dt(24);dt(24);dt(24);dt(24);dt(24);dt(24);dt(24);dt(1152);dt(1152);dt(1152);dt(1152);dt(1152);dt(2304);dt(2304);dt(3456);dt(5760);dt(8);dt(8);dt(8);dt(16);dt(24);dt(48);dt(48);dt(96);dt(192);dt(384);dt(384);dt(384);dt(768);dt(96);dt(96);dt(96);dt(1152);var Fu={};const Ys=(i,t)=>i.ll.x<=t.x&&t.x<=i.ur.x&&i.ll.y<=t.y&&t.y<=i.ur.y,Ml=(i,t)=>{if(t.ur.x<i.ll.x||i.ur.x<t.ll.x||t.ur.y<i.ll.y||i.ur.y<t.ll.y)return null;const e=i.ll.x<t.ll.x?t.ll.x:i.ll.x,n=i.ur.x<t.ur.x?i.ur.x:t.ur.x,s=i.ll.y<t.ll.y?t.ll.y:i.ll.y,r=i.ur.y<t.ur.y?i.ur.y:t.ur.y;return{ll:{x:e,y:s},ur:{x:n,y:r}}};let ui=Number.EPSILON;ui===void 0&&(ui=Math.pow(2,-52));const dx=ui*ui,gh=(i,t)=>{if(-ui<i&&i<ui&&-ui<t&&t<ui)return 0;const e=i-t;return e*e<dx*i*t?0:i<t?-1:1};class fx{constructor(){this.reset()}reset(){this.xRounder=new vh,this.yRounder=new vh}round(t,e){return{x:this.xRounder.round(t),y:this.yRounder.round(e)}}}class vh{constructor(){this.tree=new Yl,this.round(0)}round(t){const e=this.tree.add(t),n=this.tree.prev(e);if(n!==null&&gh(e.key,n.key)===0)return this.tree.remove(t),n.key;const s=this.tree.next(e);return s!==null&&gh(e.key,s.key)===0?(this.tree.remove(t),s.key):t}}const cr=new fx,co=(i,t)=>i.x*t.y-i.y*t.x,zu=(i,t)=>i.x*t.x+i.y*t.y,xh=(i,t,e)=>{const n=ux(i.x,i.y,t.x,t.y,e.x,e.y);return n>0?-1:n<0?1:0},yo=i=>Math.sqrt(zu(i,i)),px=(i,t,e)=>{const n={x:t.x-i.x,y:t.y-i.y},s={x:e.x-i.x,y:e.y-i.y};return co(s,n)/yo(s)/yo(n)},mx=(i,t,e)=>{const n={x:t.x-i.x,y:t.y-i.y},s={x:e.x-i.x,y:e.y-i.y};return zu(s,n)/yo(s)/yo(n)},yh=(i,t,e)=>t.y===0?null:{x:i.x+t.x/t.y*(e-i.y),y:e},_h=(i,t,e)=>t.x===0?null:{x:e,y:i.y+t.y/t.x*(e-i.x)},gx=(i,t,e,n)=>{if(t.x===0)return _h(e,n,i.x);if(n.x===0)return _h(i,t,e.x);if(t.y===0)return yh(e,n,i.y);if(n.y===0)return yh(i,t,e.y);const s=co(t,n);if(s==0)return null;const r={x:e.x-i.x,y:e.y-i.y},o=co(r,t)/s,a=co(r,n)/s,l=i.x+a*t.x,c=e.x+o*n.x,h=i.y+a*t.y,u=e.y+o*n.y,d=(l+c)/2,f=(h+u)/2;return{x:d,y:f}};class yn{static compare(t,e){const n=yn.comparePoints(t.point,e.point);return n!==0?n:(t.point!==e.point&&t.link(e),t.isLeft!==e.isLeft?t.isLeft?1:-1:vi.compare(t.segment,e.segment))}static comparePoints(t,e){return t.x<e.x?-1:t.x>e.x?1:t.y<e.y?-1:t.y>e.y?1:0}constructor(t,e){t.events===void 0?t.events=[this]:t.events.push(this),this.point=t,this.isLeft=e}link(t){if(t.point===this.point)throw new Error("Tried to link already linked events");const e=t.point.events;for(let n=0,s=e.length;n<s;n++){const r=e[n];this.point.events.push(r),r.point=this.point}this.checkForConsuming()}checkForConsuming(){const t=this.point.events.length;for(let e=0;e<t;e++){const n=this.point.events[e];if(n.segment.consumedBy===void 0)for(let s=e+1;s<t;s++){const r=this.point.events[s];r.consumedBy===void 0&&n.otherSE.point.events===r.otherSE.point.events&&n.segment.consume(r.segment)}}}getAvailableLinkedEvents(){const t=[];for(let e=0,n=this.point.events.length;e<n;e++){const s=this.point.events[e];s!==this&&!s.segment.ringOut&&s.segment.isInResult()&&t.push(s)}return t}getLeftmostComparator(t){const e=new Map,n=s=>{const r=s.otherSE;e.set(s,{sine:px(this.point,t.point,r.point),cosine:mx(this.point,t.point,r.point)})};return(s,r)=>{e.has(s)||n(s),e.has(r)||n(r);const{sine:o,cosine:a}=e.get(s),{sine:l,cosine:c}=e.get(r);return o>=0&&l>=0?a<c?1:a>c?-1:0:o<0&&l<0?a<c?-1:a>c?1:0:l<o?-1:l>o?1:0}}}let vx=0;class vi{static compare(t,e){const n=t.leftSE.point.x,s=e.leftSE.point.x,r=t.rightSE.point.x,o=e.rightSE.point.x;if(o<n)return 1;if(r<s)return-1;const a=t.leftSE.point.y,l=e.leftSE.point.y,c=t.rightSE.point.y,h=e.rightSE.point.y;if(n<s){if(l<a&&l<c)return 1;if(l>a&&l>c)return-1;const u=t.comparePoint(e.leftSE.point);if(u<0)return 1;if(u>0)return-1;const d=e.comparePoint(t.rightSE.point);return d!==0?d:-1}if(n>s){if(a<l&&a<h)return-1;if(a>l&&a>h)return 1;const u=e.comparePoint(t.leftSE.point);if(u!==0)return u;const d=t.comparePoint(e.rightSE.point);return d<0?1:d>0?-1:1}if(a<l)return-1;if(a>l)return 1;if(r<o){const u=e.comparePoint(t.rightSE.point);if(u!==0)return u}if(r>o){const u=t.comparePoint(e.rightSE.point);if(u<0)return 1;if(u>0)return-1}if(r!==o){const u=c-a,d=r-n,f=h-l,m=o-s;if(u>d&&f<m)return 1;if(u<d&&f>m)return-1}return r>o?1:r<o||c<h?-1:c>h?1:t.id<e.id?-1:t.id>e.id?1:0}constructor(t,e,n,s){this.id=++vx,this.leftSE=t,t.segment=this,t.otherSE=e,this.rightSE=e,e.segment=this,e.otherSE=t,this.rings=n,this.windings=s}static fromRing(t,e,n){let s,r,o;const a=yn.comparePoints(t,e);if(a<0)s=t,r=e,o=1;else if(a>0)s=e,r=t,o=-1;else throw new Error(`Tried to create degenerate segment at [${t.x}, ${t.y}]`);const l=new yn(s,!0),c=new yn(r,!1);return new vi(l,c,[n],[o])}replaceRightSE(t){this.rightSE=t,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){const t=this.leftSE.point.y,e=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:t<e?t:e},ur:{x:this.rightSE.point.x,y:t>e?t:e}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(t){return t.x===this.leftSE.point.x&&t.y===this.leftSE.point.y||t.x===this.rightSE.point.x&&t.y===this.rightSE.point.y}comparePoint(t){if(this.isAnEndpoint(t))return 0;const e=this.leftSE.point,n=this.rightSE.point,s=this.vector();if(e.x===n.x)return t.x===e.x?0:t.x<e.x?1:-1;const r=(t.y-e.y)/s.y,o=e.x+r*s.x;if(t.x===o)return 0;const a=(t.x-e.x)/s.x,l=e.y+a*s.y;return t.y===l?0:t.y<l?-1:1}getIntersection(t){const e=this.bbox(),n=t.bbox(),s=Ml(e,n);if(s===null)return null;const r=this.leftSE.point,o=this.rightSE.point,a=t.leftSE.point,l=t.rightSE.point,c=Ys(e,a)&&this.comparePoint(a)===0,h=Ys(n,r)&&t.comparePoint(r)===0,u=Ys(e,l)&&this.comparePoint(l)===0,d=Ys(n,o)&&t.comparePoint(o)===0;if(h&&c)return d&&!u?o:!d&&u?l:null;if(h)return u&&r.x===l.x&&r.y===l.y?null:r;if(c)return d&&o.x===a.x&&o.y===a.y?null:a;if(d&&u)return null;if(d)return o;if(u)return l;const f=gx(r,this.vector(),a,t.vector());return f===null||!Ys(s,f)?null:cr.round(f.x,f.y)}split(t){const e=[],n=t.events!==void 0,s=new yn(t,!0),r=new yn(t,!1),o=this.rightSE;this.replaceRightSE(r),e.push(r),e.push(s);const a=new vi(s,o,this.rings.slice(),this.windings.slice());return yn.comparePoints(a.leftSE.point,a.rightSE.point)>0&&a.swapEvents(),yn.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),n&&(s.checkForConsuming(),r.checkForConsuming()),e}swapEvents(){const t=this.rightSE;this.rightSE=this.leftSE,this.leftSE=t,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let e=0,n=this.windings.length;e<n;e++)this.windings[e]*=-1}consume(t){let e=this,n=t;for(;e.consumedBy;)e=e.consumedBy;for(;n.consumedBy;)n=n.consumedBy;const s=vi.compare(e,n);if(s!==0){if(s>0){const r=e;e=n,n=r}if(e.prev===n){const r=e;e=n,n=r}for(let r=0,o=n.rings.length;r<o;r++){const a=n.rings[r],l=n.windings[r],c=e.rings.indexOf(a);c===-1?(e.rings.push(a),e.windings.push(l)):e.windings[c]+=l}n.rings=null,n.windings=null,n.consumedBy=e,n.leftSE.consumedBy=e.leftSE,n.rightSE.consumedBy=e.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{const t=this.prev.consumedBy||this.prev;this._beforeState=t.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;const t=this.beforeState();this._afterState={rings:t.rings.slice(0),windings:t.windings.slice(0),multiPolys:[]};const e=this._afterState.rings,n=this._afterState.windings,s=this._afterState.multiPolys;for(let a=0,l=this.rings.length;a<l;a++){const c=this.rings[a],h=this.windings[a],u=e.indexOf(c);u===-1?(e.push(c),n.push(h)):n[u]+=h}const r=[],o=[];for(let a=0,l=e.length;a<l;a++){if(n[a]===0)continue;const c=e[a],h=c.poly;if(o.indexOf(h)===-1)if(c.isExterior)r.push(h);else{o.indexOf(h)===-1&&o.push(h);const u=r.indexOf(c.poly);u!==-1&&r.splice(u,1)}}for(let a=0,l=r.length;a<l;a++){const c=r[a].multiPoly;s.indexOf(c)===-1&&s.push(c)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;const t=this.beforeState().multiPolys,e=this.afterState().multiPolys;switch(Pn.type){case"union":{const n=t.length===0,s=e.length===0;this._isInResult=n!==s;break}case"intersection":{let n,s;t.length<e.length?(n=t.length,s=e.length):(n=e.length,s=t.length),this._isInResult=s===Pn.numMultiPolys&&n<s;break}case"xor":{const n=Math.abs(t.length-e.length);this._isInResult=n%2===1;break}case"difference":{const n=s=>s.length===1&&s[0].isSubject;this._isInResult=n(t)!==n(e);break}default:throw new Error(`Unrecognized operation type found ${Pn.type}`)}return this._isInResult}}class Mh{constructor(t,e,n){if(!Array.isArray(t)||t.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=e,this.isExterior=n,this.segments=[],typeof t[0][0]!="number"||typeof t[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");const s=cr.round(t[0][0],t[0][1]);this.bbox={ll:{x:s.x,y:s.y},ur:{x:s.x,y:s.y}};let r=s;for(let o=1,a=t.length;o<a;o++){if(typeof t[o][0]!="number"||typeof t[o][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let l=cr.round(t[o][0],t[o][1]);l.x===r.x&&l.y===r.y||(this.segments.push(vi.fromRing(r,l,this)),l.x<this.bbox.ll.x&&(this.bbox.ll.x=l.x),l.y<this.bbox.ll.y&&(this.bbox.ll.y=l.y),l.x>this.bbox.ur.x&&(this.bbox.ur.x=l.x),l.y>this.bbox.ur.y&&(this.bbox.ur.y=l.y),r=l)}(s.x!==r.x||s.y!==r.y)&&this.segments.push(vi.fromRing(r,s,this))}getSweepEvents(){const t=[];for(let e=0,n=this.segments.length;e<n;e++){const s=this.segments[e];t.push(s.leftSE),t.push(s.rightSE)}return t}}class xx{constructor(t,e){if(!Array.isArray(t))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new Mh(t[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let n=1,s=t.length;n<s;n++){const r=new Mh(t[n],this,!1);r.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=r.bbox.ll.x),r.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=r.bbox.ll.y),r.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=r.bbox.ur.x),r.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=r.bbox.ur.y),this.interiorRings.push(r)}this.multiPoly=e}getSweepEvents(){const t=this.exteriorRing.getSweepEvents();for(let e=0,n=this.interiorRings.length;e<n;e++){const s=this.interiorRings[e].getSweepEvents();for(let r=0,o=s.length;r<o;r++)t.push(s[r])}return t}}class Sh{constructor(t,e){if(!Array.isArray(t))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof t[0][0][0]=="number"&&(t=[t])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let n=0,s=t.length;n<s;n++){const r=new xx(t[n],this);r.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=r.bbox.ll.x),r.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=r.bbox.ll.y),r.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=r.bbox.ur.x),r.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=r.bbox.ur.y),this.polys.push(r)}this.isSubject=e}getSweepEvents(){const t=[];for(let e=0,n=this.polys.length;e<n;e++){const s=this.polys[e].getSweepEvents();for(let r=0,o=s.length;r<o;r++)t.push(s[r])}return t}}class _o{static factory(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];if(!r.isInResult()||r.ringOut)continue;let o=null,a=r.leftSE,l=r.rightSE;const c=[a],h=a.point,u=[];for(;o=a,a=l,c.push(a),a.point!==h;)for(;;){const d=a.getAvailableLinkedEvents();if(d.length===0){const v=c[0].point,g=c[c.length-1].point;throw new Error(`Unable to complete output ring starting at [${v.x}, ${v.y}]. Last matching segment found ends at [${g.x}, ${g.y}].`)}if(d.length===1){l=d[0].otherSE;break}let f=null;for(let v=0,g=u.length;v<g;v++)if(u[v].point===a.point){f=v;break}if(f!==null){const v=u.splice(f)[0],g=c.splice(v.index);g.unshift(g[0].otherSE),e.push(new _o(g.reverse()));continue}u.push({index:c.length,point:a.point});const m=a.getLeftmostComparator(o);l=d.sort(m)[0].otherSE;break}e.push(new _o(c))}return e}constructor(t){this.events=t;for(let e=0,n=t.length;e<n;e++)t[e].segment.ringOut=this;this.poly=null}getGeom(){let t=this.events[0].point;const e=[t];for(let c=1,h=this.events.length-1;c<h;c++){const u=this.events[c].point,d=this.events[c+1].point;xh(u,t,d)!==0&&(e.push(u),t=u)}if(e.length===1)return null;const n=e[0],s=e[1];xh(n,t,s)===0&&e.shift(),e.push(e[0]);const r=this.isExteriorRing()?1:-1,o=this.isExteriorRing()?0:e.length-1,a=this.isExteriorRing()?e.length:-1,l=[];for(let c=o;c!=a;c+=r)l.push([e[c].x,e[c].y]);return l}isExteriorRing(){if(this._isExteriorRing===void 0){const t=this.enclosingRing();this._isExteriorRing=t?!t.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let t=this.events[0];for(let s=1,r=this.events.length;s<r;s++){const o=this.events[s];yn.compare(t,o)>0&&(t=o)}let e=t.segment.prevInResult(),n=e?e.prevInResult():null;for(;;){if(!e)return null;if(!n)return e.ringOut;if(n.ringOut!==e.ringOut)return n.ringOut.enclosingRing()!==e.ringOut?e.ringOut:e.ringOut.enclosingRing();e=n.prevInResult(),n=e?e.prevInResult():null}}}class wh{constructor(t){this.exteriorRing=t,t.poly=this,this.interiorRings=[]}addInterior(t){this.interiorRings.push(t),t.poly=this}getGeom(){const t=[this.exteriorRing.getGeom()];if(t[0]===null)return null;for(let e=0,n=this.interiorRings.length;e<n;e++){const s=this.interiorRings[e].getGeom();s!==null&&t.push(s)}return t}}class yx{constructor(t){this.rings=t,this.polys=this._composePolys(t)}getGeom(){const t=[];for(let e=0,n=this.polys.length;e<n;e++){const s=this.polys[e].getGeom();s!==null&&t.push(s)}return t}_composePolys(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];if(!r.poly)if(r.isExteriorRing())e.push(new wh(r));else{const o=r.enclosingRing();o.poly||e.push(new wh(o)),o.poly.addInterior(r)}}return e}}class _x{constructor(t){let e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:vi.compare;this.queue=t,this.tree=new Yl(e),this.segments=[]}process(t){const e=t.segment,n=[];if(t.consumedBy)return t.isLeft?this.queue.remove(t.otherSE):this.tree.remove(e),n;const s=t.isLeft?this.tree.add(e):this.tree.find(e);if(!s)throw new Error(`Unable to find segment #${e.id} [${e.leftSE.point.x}, ${e.leftSE.point.y}] -> [${e.rightSE.point.x}, ${e.rightSE.point.y}] in SweepLine tree.`);let r=s,o=s,a,l;for(;a===void 0;)r=this.tree.prev(r),r===null?a=null:r.key.consumedBy===void 0&&(a=r.key);for(;l===void 0;)o=this.tree.next(o),o===null?l=null:o.key.consumedBy===void 0&&(l=o.key);if(t.isLeft){let c=null;if(a){const u=a.getIntersection(e);if(u!==null&&(e.isAnEndpoint(u)||(c=u),!a.isAnEndpoint(u))){const d=this._splitSafely(a,u);for(let f=0,m=d.length;f<m;f++)n.push(d[f])}}let h=null;if(l){const u=l.getIntersection(e);if(u!==null&&(e.isAnEndpoint(u)||(h=u),!l.isAnEndpoint(u))){const d=this._splitSafely(l,u);for(let f=0,m=d.length;f<m;f++)n.push(d[f])}}if(c!==null||h!==null){let u=null;c===null?u=h:h===null?u=c:u=yn.comparePoints(c,h)<=0?c:h,this.queue.remove(e.rightSE),n.push(e.rightSE);const d=e.split(u);for(let f=0,m=d.length;f<m;f++)n.push(d[f])}n.length>0?(this.tree.remove(e),n.push(t)):(this.segments.push(e),e.prev=a)}else{if(a&&l){const c=a.getIntersection(l);if(c!==null){if(!a.isAnEndpoint(c)){const h=this._splitSafely(a,c);for(let u=0,d=h.length;u<d;u++)n.push(h[u])}if(!l.isAnEndpoint(c)){const h=this._splitSafely(l,c);for(let u=0,d=h.length;u<d;u++)n.push(h[u])}}}this.tree.remove(e)}return n}_splitSafely(t,e){this.tree.remove(t);const n=t.rightSE;this.queue.remove(n);const s=t.split(e);return s.push(n),t.consumedBy===void 0&&this.tree.add(t),s}}const bh=typeof process<"u"&&Fu.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,Mx=typeof process<"u"&&Fu.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class Sx{run(t,e,n){Pn.type=t,cr.reset();const s=[new Sh(e,!0)];for(let u=0,d=n.length;u<d;u++)s.push(new Sh(n[u],!1));if(Pn.numMultiPolys=s.length,Pn.type==="difference"){const u=s[0];let d=1;for(;d<s.length;)Ml(s[d].bbox,u.bbox)!==null?d++:s.splice(d,1)}if(Pn.type==="intersection")for(let u=0,d=s.length;u<d;u++){const f=s[u];for(let m=u+1,v=s.length;m<v;m++)if(Ml(f.bbox,s[m].bbox)===null)return[]}const r=new Yl(yn.compare);for(let u=0,d=s.length;u<d;u++){const f=s[u].getSweepEvents();for(let m=0,v=f.length;m<v;m++)if(r.insert(f[m]),r.size>bh)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}const o=new _x(r);let a=r.size,l=r.pop();for(;l;){const u=l.key;if(r.size===a){const f=u.segment;throw new Error(`Unable to pop() ${u.isLeft?"left":"right"} SweepEvent [${u.point.x}, ${u.point.y}] from segment #${f.id} [${f.leftSE.point.x}, ${f.leftSE.point.y}] -> [${f.rightSE.point.x}, ${f.rightSE.point.y}] from queue.`)}if(r.size>bh)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(o.segments.length>Mx)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");const d=o.process(u);for(let f=0,m=d.length;f<m;f++){const v=d[f];v.consumedBy===void 0&&r.insert(v)}a=r.size,l=r.pop()}cr.reset();const c=_o.factory(o.segments);return new yx(c).getGeom()}}const Pn=new Sx,wx=function(i){for(var t=arguments.length,e=new Array(t>1?t-1:0),n=1;n<t;n++)e[n-1]=arguments[n];return Pn.run("union",i,e)},bx=function(i){for(var t=arguments.length,e=new Array(t>1?t-1:0),n=1;n<t;n++)e[n-1]=arguments[n];return Pn.run("intersection",i,e)},Tx=function(i){for(var t=arguments.length,e=new Array(t>1?t-1:0),n=1;n<t;n++)e[n-1]=arguments[n];return Pn.run("xor",i,e)},Ex=function(i){for(var t=arguments.length,e=new Array(t>1?t-1:0),n=1;n<t;n++)e[n-1]=arguments[n];return Pn.run("difference",i,e)};var Ax={union:wx,intersection:bx,xor:Tx,difference:Ex};const Zr=.2,Cx=.015,Th=.018;function Eh(i){let t=0;for(let e=0;e<i.length;e++){const[n,s]=i[e],[r,o]=i[(e+1)%i.length];t+=n*o-r*s}return Math.abs(t)*.5}function Px(i){let t=0,e=0,n=0;for(let r=0;r<i.length;r++){const[o,a]=i[r],[l,c]=i[(r+1)%i.length],h=o*c-l*a;t+=h,e+=(o+l)*h,n+=(a+c)*h}if(Math.abs(t)<1e-6){const r=i.reduce((a,l)=>a+l[0],0)/Math.max(1,i.length),o=i.reduce((a,l)=>a+l[1],0)/Math.max(1,i.length);return[r,o]}const s=1/(3*t);return[e*s,n*s]}function Rx(i,t=.0025){const e=[];for(const n of i)if(e.length===0)e.push(n);else{const s=e[e.length-1];Math.hypot(n[0]-s[0],n[1]-s[1])>t&&e.push(n)}if(e.length>1){const n=e[0],s=e[e.length-1];Math.hypot(n[0]-s[0],n[1]-s[1])<=t&&e.pop()}return e}function Lx(i,t,e){const n=i.attributes.position,s=i.attributes.uv,r=i.attributes.normal;for(let a=0;a<n.count;a++){const l=n.getX(a)+t,c=n.getY(a)+e,[h,u]=Zv(l,c);s.setXY(a,h/100,1-u/100)}s.needsUpdate=!0;const o=i.groups.map(a=>({...a}));i.clearGroups();for(const a of o){if(a.materialIndex===1){i.addGroup(a.start,a.count,1);continue}let l=a.start,c=-1;for(let h=a.start;h<a.start+a.count;h+=3){const d=(r.getZ(h)+r.getZ(h+1)+r.getZ(h+2))/3>=0?0:2;c===-1?(c=d,l=h):d!==c&&(i.addGroup(l,h-l,c),l=h,c=d)}c!==-1&&i.addGroup(l,a.start+a.count-l,c)}}function Dx(i,t,e,n){const s=Wl(Xl,12),r=[[...s,s[0]]],o=[];for(const a of Jv){const l=Kv(a),c=[[...l,l[0]]],h=Ax.intersection(r,c);if(h.length===0)continue;let u=h[0][0],d=Eh(u);for(let N=1;N<h.length;N++){const G=h[N][0],W=Eh(G);W>d&&(d=W,u=G)}const f=Rx(u.map(([N,G])=>ml(N,G)));if(f.length<3)continue;const[m,v]=Px(f),g=new Rn;let p=0;const _=[];for(let N=0;N<f.length;N++){const G=f[N][0]-m,W=f[N][1]-v;p=Math.max(p,Math.hypot(G,W));const X=G*.996,K=W*.996;N===0?g.moveTo(X,K):g.lineTo(X,K),_.push(new P(G,W,.01))}g.closePath();const y=new yi(g,{depth:Zr,bevelEnabled:!0,bevelThickness:Th,bevelSize:Cx,bevelSegments:2,curveSegments:1});y.translate(0,0,-Zr/2),Lx(y,m,v),y.computeBoundingSphere();const x=new st(y,[i,t,e]);x.castShadow=!0,x.receiveShadow=!0,x.userData.pieceId=a.id;const T=new de().setFromPoints(_),E=new ir({color:"#2c0404",transparent:!0,opacity:.36}),b=new ll(T,E);b.position.z=Zr/2+Th+.002,x.add(b);const C=new ue;C.add(x),C.userData.pieceId=a.id;let S;if(a.id==="r6-msg-2"){const N=new Rn;N.moveTo(-.46,.04),N.lineTo(.46,.04),N.lineTo(.56,-.18),N.lineTo(-.56,-.18),N.closePath();const G=new yi(N,{depth:Zr*.94,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:1});G.translate(0,0,-.188/2),S=new st(G,n),S.position.set(-m,-v+.02,0),S.castShadow=!0,S.receiveShadow=!0,S.userData.pieceId=a.id,C.add(S)}const w=new de().setFromPoints(_),L=new ir({color:"#ffdf85",transparent:!0,opacity:0,depthWrite:!1,blending:je}),B=new ll(w,L);B.position.set(m,v,.04),o.push({id:a.id,label:a.label,row:a.row,hasMessage:a.hasMessage,group:C,mesh:x,targetPosition:new P(m,v,0),hintLine:B,radius:p,rotationStep:0,placed:!1,restPosition:new P,restQuaternion:new zn,snapAnim:0,hoverAmount:0,tenonMesh:S})}return o}function Ix(){const i=new ue,t=Wl(Xl,12),e=new Rn,n=[];for(let f=0;f<t.length;f++){const[m,v]=ml(t[f][0],t[f][1]);f===0?e.moveTo(m,v):e.lineTo(m,v),n.push(new P(m,v,0))}e.closePath();const s=new fr(e),r=new Ve({color:"#ff9640",transparent:!0,opacity:.065,side:ye,depthWrite:!1}),o=new st(s,r);o.position.z=-.02,i.add(o);const a=new de().setFromPoints(n),l=new ir({color:"#ffca7a",transparent:!0,opacity:.34,depthWrite:!1}),c=new ll(a,l);c.position.z=.005,i.add(c);const h=new de,u=[];for(let f=0;f<=24;f++){const m=16+f/24*63,v=f/24,g=73.2+Math.sin(v*Math.PI)*5.6,[p,_]=ml(m,g);u.push(new P(p,_,.01))}h.setFromPoints(u);const d=new uu(h,new ir({color:"#ffe1a0",transparent:!0,opacity:.14,depthWrite:!1}));return i.add(d),i}function Ux(i,t){const e=new ue,n=new te({color:new Nt(i),roughness:.44,metalness:.06}),s=new te({color:new Nt(t),roughness:.48,metalness:.04}),r=new Rn;r.moveTo(-.88,-.78),r.lineTo(.88,-.78),r.lineTo(.76,-.14),r.lineTo(-.76,-.14),r.closePath();const o=.24,a=new yi(r,{depth:o,bevelEnabled:!0,bevelThickness:.015,bevelSize:.012,bevelSegments:2}),l=new st(a,n);l.position.z=.13,l.castShadow=!0,l.receiveShadow=!0,e.add(l);const c=new st(a,n);c.position.z=-.13-o,c.castShadow=!0,c.receiveShadow=!0,e.add(c);const h=new Rn;h.moveTo(-.86,-.78),h.lineTo(.86,-.78),h.lineTo(.78,-.26),h.lineTo(-.78,-.26),h.closePath();const u=new yi(h,{depth:.28,bevelEnabled:!1});u.translate(0,0,-.14);const d=new st(u,n);d.castShadow=!0,d.receiveShadow=!0,e.add(d);const f=new Ve({color:"#1b0304"}),m=new st(new Le(1.42,.24),f);m.rotation.x=-Math.PI/2,m.position.set(0,-.252,0),e.add(m);const v=new ei(1.88,.04,.86),g=new te({color:"#241710",roughness:.72,metalness:.18}),p=new st(v,g);return p.position.set(0,-.8,0),p.receiveShadow=!0,e.add(p),{group:e,standMat:n,tenonCollarMat:s}}function va(i,t){const e=[...i];let n=t>>>0;for(let s=e.length-1;s>0;s--){n=Math.imul(n,1664525)+1013904223>>>0;const r=n%(s+1);[e[s],e[r]]=[e[r],e[s]]}return e}const ci=.8,$r=.52;class Nx{day=1;title="The Ember Sanctuary";scene;camera;sound;callbacks;puzzleRoot;guideGroup;pedestal;pieces=[];pieceMap=new Map;pieceHitMeshes=[];colorway="classic";textures;frontMat;sideMat;backMat;hoveredFrontMats=new Map;leftBrazierLight;rightBrazierLight;heroGlowLight;brazierFlames=[];ambientEmbers;ambientEmberSeeds;seamSparks=[];sparkGeo=new pn(.028,6,6);raycaster=new Gl;pointerNdc=new it;dragPlane=new jn(new P(0,0,1),-.26);dragTargetPos=new P;dragOffset=new P;prevDragPos=new P;dragVelocity=new P;interactive=!1;hoveredPiece=null;draggingPiece=null;draggingCamera=!1;orbitLastX=0;orbitLastY=0;hasInteracted=!1;orbitYaw=0;targetYaw=0;orbitPitch=.14;targetPitch=.14;orbitDist=11.4;targetDist=11.4;orbitTarget=new P(0,2.25,0);placedCount=0;completed=!1;completionTime=-1;showGuide=!0;rotateChallenge=!1;hintedPieceId=null;hintTimer=0;standRecoil=0;standRecoilVel=0;nearSnapPiece=null;previewShowcaseMode=!0;constructor(t,e,n){this.sound=e,this.callbacks=n,this.scene=new bo,this.scene.background=new Nt("#14121d"),this.scene.fog=new ur("#241718",.026),this.camera=new qe(42,t,.08,120),this.applyCameraFromOrbit();const s=Ru();this.buildTwilightSky(s);const r=new kl("#b5c6e8","#422417",.92);this.scene.add(r);const o=new gi("#dce8ff",.72);o.position.set(-4.5,9,-5.5),this.scene.add(o);const a=new gi("#ffefd8",1.68);a.position.set(2.4,7.2,9.4),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=1,a.shadow.camera.far=26,a.shadow.camera.left=-8.2,a.shadow.camera.right=8.2,a.shadow.camera.top=7.6,a.shadow.camera.bottom=-2.5,a.shadow.bias=-6e-4,this.scene.add(a);const l=new gi("#ffd8b5",.45);l.position.set(-6,3,7),this.scene.add(l),this.leftBrazierLight=new Qs("#ff8229",11.5,20,1.4),this.leftBrazierLight.position.set(-6.85,2.5,-3.5),this.scene.add(this.leftBrazierLight),this.rightBrazierLight=new Qs("#ff8f33",11.5,20,1.4),this.rightBrazierLight.position.set(6.85,2.5,-3.5),this.scene.add(this.rightBrazierLight),this.heroGlowLight=new Qs("#ffb75c",2.8,10,1.5),this.heroGlowLight.position.set(0,1.8,3.4),this.scene.add(this.heroGlowLight),this.buildSanctuaryEnvironment(),this.textures=uh(this.colorway);const c=gl[this.colorway];this.frontMat=new te({map:this.textures.frontMap,bumpMap:this.textures.bumpMap,bumpScale:.022,emissive:new Nt("#ffffff"),emissiveMap:this.textures.emissiveMap,emissiveIntensity:.24,roughness:.44,metalness:.05}),this.sideMat=new te({color:new Nt(c.sideTint),roughness:.52,metalness:.05}),this.backMat=new te({map:this.textures.backMap,bumpMap:this.textures.bumpMap,bumpScale:.015,roughness:.48,metalness:.04}),this.puzzleRoot=new ue,this.puzzleRoot.position.set(0,ci,0),this.scene.add(this.puzzleRoot),this.pedestal=Ux(c.standColor,c.tenonColor),this.puzzleRoot.add(this.pedestal.group),this.guideGroup=Ix(),this.puzzleRoot.add(this.guideGroup);const h=Dx(this.frontMat,this.sideMat,this.backMat,this.pedestal.tenonCollarMat);for(const v of h)this.pieces.push(v),this.pieceMap.set(v.id,v),this.puzzleRoot.add(v.group),this.puzzleRoot.add(v.hintLine),this.pieceHitMeshes.push(v.mesh),v.tenonMesh&&this.pieceHitMeshes.push(v.tenonMesh);this.layoutUnplacedPieces(!1);const u=150,d=new Float32Array(u*3);this.ambientEmberSeeds=new Float32Array(u*3);for(let v=0;v<u;v++){const g=Math.random()*Math.PI*2,p=1.6+Math.random()*7.8;d[v*3]=Math.cos(g)*p,d[v*3+1]=Math.random()*7.5,d[v*3+2]=Math.sin(g)*p-1.2,this.ambientEmberSeeds[v*3]=.28+Math.random()*.55,this.ambientEmberSeeds[v*3+1]=Math.random()*Math.PI*2,this.ambientEmberSeeds[v*3+2]=.15+Math.random()*.35}const f=new de;f.setAttribute("position",new we(d,3));const m=new Gi({color:"#ffba52",map:s,size:.16,transparent:!0,opacity:.82,depthWrite:!1,blending:je});this.ambientEmbers=new Ps(f,m),this.scene.add(this.ambientEmbers),this.callbacks.onProgressChange?.(0,this.pieces.length)}buildTwilightSky(t){const e=new pn(56,32,24),n=new Ze({side:ke,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new Nt("#090d1a")},uMid:{value:new Nt("#1f192d")},uHorizon:{value:new Nt("#6b2d16")}},vertexShader:`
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
      `});this.scene.add(new st(e,n));const s=240,r=new Float32Array(s*3);for(let l=0;l<s;l++){const c=Math.random()*Math.PI*2,h=Math.acos(.18+Math.random()*.82),u=46;r[l*3]=u*Math.sin(h)*Math.cos(c),r[l*3+1]=u*Math.cos(h),r[l*3+2]=u*Math.sin(h)*Math.sin(c)}const o=new de;o.setAttribute("position",new we(r,3));const a=new Gi({color:"#ffefcf",map:t,size:.44,transparent:!0,opacity:.82,depthWrite:!1,fog:!1,blending:je});this.scene.add(new Ps(o,a))}buildSanctuaryEnvironment(){const t=Qv(),e=new Fl(46,48),n=new te({color:"#211515",roughness:.96,metalness:.04}),s=new st(e,n);s.rotation.x=-Math.PI/2,s.position.y=-1.75,s.receiveShadow=!0,this.scene.add(s);const r=new dn(7.2,7.5,.42,64),o=new te({map:t,roughness:.76,metalness:.05}),a=new st(r,o);a.position.set(0,-.21,.15),a.receiveShadow=!0,this.scene.add(a);const l=new Bl(1.52,1.62,64),c=new te({color:"#c99748",roughness:.38,metalness:.68}),h=new st(l,c);h.rotation.x=-Math.PI/2,h.position.set(0,.004,0),this.scene.add(h);const u=new dn(5.6,6.2,1.45,24),d=new te({color:"#2c2427",roughness:.92,metalness:.05}),f=new st(u,d);f.position.set(0,-1.12,.15),this.scene.add(f);const m=new te({color:"#3a261a",roughness:.84,metalness:.04});for(const y of[-1,1]){const x=new st(new ei(3.6,.12,3.2),m);x.position.set(y*4.15,.04,.55),x.rotation.y=y*-.24,x.receiveShadow=!0,this.scene.add(x)}for(const y of[-1,1]){const x=new ue;x.position.set(y*6.85,0,-3.5);const T=new te({color:"#2d2527",roughness:.9,metalness:.1}),E=new st(new dn(.28,.44,2,8),T);E.position.y=1,x.add(E);const b=new st(new dn(.68,.34,.44,10),T);b.position.y=2.1,x.add(b);const C=new st(new dn(.58,.58,.08,12),new Ve({color:"#ff6a14"}));C.position.y=2.28,x.add(C);const S=new st(new Ks(.38,1.18,9),new Ve({color:"#ff5e0e",transparent:!0,opacity:.88,blending:je,depthWrite:!1}));S.position.y=2.82,S.userData.phase=y*1.9,S.userData.baseY=2.82,x.add(S),this.brazierFlames.push(S);const w=new st(new Ks(.2,.76,8),new Ve({color:"#ffdf78",transparent:!0,opacity:.95,blending:je,depthWrite:!1}));w.position.y=2.66,w.userData.phase=y*3.7+1.2,w.userData.baseY=2.66,x.add(w),this.brazierFlames.push(w),this.scene.add(x)}const v=new te({color:"#211519",roughness:.98,metalness:0}),g=14;for(let y=0;y<g;y++){const x=(y+.5)/g*Math.PI*2,T=26+y%3*3.5,E=Math.max(0,-Math.sin(x)),b=1-Math.pow(E,6)*.65,C=(2.8+y*5%4*.95)*b,S=8.5+y%3*2.2,w=new st(new Ks(S,C,7),v);w.position.set(Math.cos(x)*T,C*.42-2,Math.sin(x)*T),w.rotation.y=y*.7,this.scene.add(w)}const p=new te({color:"#221a1f",roughness:.95,metalness:.04}),_=[[-11.8,5,-9.8,.95],[-8.4,5.8,-14,1.1],[-4.2,3.6,-16.2,.8],[4.2,3.8,-15.8,.85],[8.6,6,-13.5,1.08],[11.8,4.8,-9.5,.9]];for(const[y,x,T,E]of _){const b=new st(new dn(E*.62,E,x,7),p);b.position.set(y,x*.5-1.8,T),b.rotation.z=(y>0?-1:1)*.04,this.scene.add(b)}}layoutUnplacedPieces(t){const e=va(this.pieces,20261201+(t?Math.floor(Math.random()*999):0)),n=[],s=[],r=[3.46,2.32,1.18,.08],o=[2,3,3,3];for(const p of[-1,1]){const _=p===-1?n:s;for(let y=0;y<r.length;y++){const x=o[y],T=r[y];for(let E=0;E<x;E++){const b=x===2?E===0?.22:.8:E/(x-1),C=2.66+b*2.28,S=p*C,w=.02+b*.82+(y===3?.16:0);_.push(new P(S,T,w))}}}const a=e.find(p=>p.id==="r6-msg-4"),l=e.find(p=>p.id==="r6-msg-0"),c=e.filter(p=>p.id!=="r6-msg-4"&&p.id!=="r6-msg-0"),h=c.filter(p=>p.hasMessage),u=c.filter(p=>!p.hasMessage),d=[],f=[];h.forEach((p,_)=>{_%2===0?f.push(p):d.push(p)});for(const p of u)d.length<10?d.push(p):f.push(p);const m=va(d,419),v=va(f,733);a&&m.splice(1,0,a),l&&v.splice(1,0,l);const g=(p,_,y)=>{p.forEach((x,T)=>{const E=_[T%_.length];x.placed=!1,x.snapAnim=0,x.hoverAmount=0,x.restPosition.copy(E);const b=y*-.22,C=-.05;x.rotationStep=this.rotateChallenge?T%3+1:0;const S=this.rotateChallenge?x.rotationStep*(Math.PI/2):(T%5-2)*.038;x.restQuaternion.setFromEuler(new ln(C,b,S,"YXZ")),t||(x.group.position.copy(x.restPosition),x.group.quaternion.copy(x.restQuaternion)),x.hintLine.material.opacity=0,x.mesh.material=[this.frontMat,this.sideMat,this.backMat]})};g(m,n,-1),g(v,s,1)}getPortalAnchorPose(){return{position:new P(0,2.25+Math.sin(.14)*11.4,Math.cos(.14)*11.4),target:this.orbitTarget.clone()}}setInteractive(t){this.interactive=t,t?this.previewShowcaseMode=!1:(this.draggingPiece=null,this.draggingCamera=!1,this.clearHover())}getProgress(){return{placed:this.placedCount,total:this.pieces.length}}setColorway(t){if(this.colorway===t)return;this.colorway=t;const e=uh(t),n=this.textures;this.textures=e;const s=gl[t];this.frontMat.map=e.frontMap,this.frontMat.bumpMap=e.bumpMap,this.frontMat.emissiveMap=e.emissiveMap,this.frontMat.needsUpdate=!0,this.backMat.map=e.backMap,this.backMat.bumpMap=e.bumpMap,this.backMat.needsUpdate=!0,this.sideMat.color.set(s.sideTint),this.pedestal.standMat.color.set(s.standColor),this.pedestal.tenonCollarMat.color.set(s.tenonColor);for(const r of this.hoveredFrontMats.values())r.map=e.frontMap,r.bumpMap=e.bumpMap,r.emissiveMap=e.emissiveMap,r.needsUpdate=!0;n.dispose()}toggleGuide(){return this.showGuide=!this.showGuide,this.guideGroup.visible=this.showGuide&&!this.completed,this.showGuide}toggleRotateChallenge(){this.rotateChallenge=!this.rotateChallenge;for(let t=0;t<this.pieces.length;t++){const e=this.pieces[t];if(e.placed)continue;e.rotationStep=this.rotateChallenge?t%3+1:0;const n=e.restPosition.x<0?-1:1,s=this.rotateChallenge?e.rotationStep*(Math.PI/2):(t%5-2)*.045;e.restQuaternion.setFromEuler(new ln(-.06,n*-.26,s,"YXZ"))}return this.rotateChallenge}resetCameraView(){this.targetYaw=0,this.targetPitch=.14,this.targetDist=11.4}resetPuzzle(){this.completed=!1,this.completionTime=-1,this.placedCount=0,this.hintedPieceId=null,this.hintTimer=0,this.draggingPiece=null,this.nearSnapPiece=null,this.clearHover(),this.frontMat.emissiveIntensity=.22,this.guideGroup.visible=this.showGuide,this.layoutUnplacedPieces(!0),this.resetCameraView(),this.sound.playPaperRustle(.5),this.callbacks.onProgressChange?.(0,this.pieces.length)}triggerHint(){if(this.completed)return;const t=this.pieces.filter(n=>!n.placed);if(t.length===0)return;t.sort((n,s)=>n.id==="r6-msg-2"?-1:s.id==="r6-msg-2"?1:s.row!==n.row?s.row-n.row:Math.abs(n.targetPosition.x)-Math.abs(s.targetPosition.x));const e=t[0];this.hintedPieceId=e.id,this.hintTimer=4,this.sound.playPieceRotate()}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}getHighlightMat(t){let e=this.hoveredFrontMats.get(t);return e||(e=this.frontMat.clone(),e.emissive=new Nt("#ff9d42"),e.emissiveMap=null,e.emissiveIntensity=.22,this.hoveredFrontMats.set(t,e)),e}clearHover(){this.hoveredPiece&&(!this.hoveredPiece.placed&&this.hoveredPiece!==this.draggingPiece&&(this.hoveredPiece.mesh.material=[this.frontMat,this.sideMat,this.backMat]),this.hoveredPiece=null)}setPointerFromEvent(t,e){const n=e.getBoundingClientRect();this.pointerNdc.x=(t.clientX-n.left)/n.width*2-1,this.pointerNdc.y=-((t.clientY-n.top)/n.height)*2+1}updateDragPlane(){this.dragPlane.setFromNormalAndCoplanarPoint(new P(0,0,1),new P(0,ci,.26))}onPointerMove(t,e){if(!this.interactive)return;if(this.setPointerFromEvent(t,e),this.draggingCamera){const r=t.clientX-this.orbitLastX,o=t.clientY-this.orbitLastY;this.orbitLastX=t.clientX,this.orbitLastY=t.clientY,this.targetYaw-=r*.0068,this.targetPitch=Bt.clamp(this.targetPitch+o*.0055,-.08,.85);return}if(this.draggingPiece){this.updateDragPlane(),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const r=new P;if(this.raycaster.ray.intersectPlane(this.dragPlane,r)){const o=Bt.clamp(r.x-this.dragOffset.x,-5.8,5.8),a=Bt.clamp(r.y-ci-this.dragOffset.y,-.25,5.2);this.dragTargetPos.set(o,a,.28);const l=Math.hypot(o-this.draggingPiece.targetPosition.x,a-this.draggingPiece.targetPosition.y),c=this.draggingPiece.rotationStep%4===0;l<$r&&c?this.nearSnapPiece=this.draggingPiece:l<$r&&!c?this.nearSnapPiece=null:this.nearSnapPiece=null}return}this.raycaster.setFromCamera(this.pointerNdc,this.camera);const n=this.raycaster.intersectObjects(this.pieceHitMeshes,!1);let s=null;for(const r of n){const o=r.object.userData.pieceId;if(!o)continue;const a=this.pieceMap.get(o);if(a&&!a.placed){s=a;break}}s!==this.hoveredPiece&&(this.clearHover(),this.hoveredPiece=s,s?(s.mesh.material=[this.getHighlightMat(s.id),this.sideMat,this.backMat],this.callbacks.onCursorChange("grab")):this.callbacks.onCursorChange("default"))}onPointerDown(t,e){if(!this.interactive)return;if(this.sound.unlock(),this.setPointerFromEvent(t,e),t.button===2||t.button===1){if(this.draggingPiece&&this.rotateChallenge){this.rotateHeldPiece(1);return}this.startCameraOrbit(t,e);return}if(t.button!==0)return;this.raycaster.setFromCamera(this.pointerNdc,this.camera);const n=this.raycaster.intersectObjects(this.pieceHitMeshes,!1);let s=null;for(const r of n){const o=r.object.userData.pieceId;if(!o)continue;const a=this.pieceMap.get(o);if(a&&!a.placed){s=a;break}}if(s){const r=Math.atan2(Math.sin(this.targetYaw),Math.cos(this.targetYaw));Math.abs(r)>1.15&&(this.targetYaw-=r*.65),this.draggingPiece=s,this.hoveredPiece=s,s.mesh.material=[this.getHighlightMat(s.id),this.sideMat,this.backMat],this.updateDragPlane();const o=new P;if(this.raycaster.ray.intersectPlane(this.dragPlane,o)){const a=s.group.position.x,l=s.group.position.y+ci;this.dragOffset.set(Bt.clamp(o.x-a,-.45,.45),Bt.clamp(o.y-l,-.45,.45),0),this.dragTargetPos.set(o.x-this.dragOffset.x,o.y-ci-this.dragOffset.y,.28)}else this.dragOffset.set(0,0,0),this.dragTargetPos.copy(s.group.position),this.dragTargetPos.z=.28;this.prevDragPos.copy(s.group.position),this.dragVelocity.set(0,0,0),this.sound.playPiecePickup(),this.callbacks.onCursorChange("grabbing"),this.hasInteracted||(this.hasInteracted=!0,this.callbacks.onFirstInteraction?.()),e.setPointerCapture(t.pointerId);return}this.startCameraOrbit(t,e)}startCameraOrbit(t,e){this.draggingCamera=!0,this.orbitLastX=t.clientX,this.orbitLastY=t.clientY,this.callbacks.onCursorChange("grabbing"),e.setPointerCapture(t.pointerId)}onPointerUp(t,e){if(e.hasPointerCapture(t.pointerId)&&e.releasePointerCapture(t.pointerId),this.draggingCamera){this.draggingCamera=!1,this.callbacks.onCursorChange(this.hoveredPiece?"grab":"default");return}if(!this.draggingPiece)return;const n=this.draggingPiece;this.draggingPiece=null,this.nearSnapPiece=null;const s=Math.hypot(n.group.position.x-n.targetPosition.x,n.group.position.y-n.targetPosition.y),r=n.rotationStep%4===0;s<=$r*1.08&&r?this.snapPieceIn(n):(s<=$r*1.08&&!r&&this.callbacks.onToast?.("Press Q or E while holding a piece to rotate it upright"),n.mesh.material=[this.frontMat,this.sideMat,this.backMat],this.sound.playPieceReturn()),this.callbacks.onCursorChange("default"),this.hoveredPiece=null}onWheel(t){if(this.interactive){if(this.draggingPiece&&this.rotateChallenge){this.rotateHeldPiece(t.deltaY>0?1:-1);return}this.targetDist=Bt.clamp(this.targetDist+t.deltaY*.0055,4.2,14.5)}}onKeyDown(t){if(!this.interactive)return;const e=t.key.toLowerCase();e==="r"?this.resetCameraView():e==="q"&&this.draggingPiece?this.rotateHeldPiece(1):e==="e"&&this.draggingPiece?this.rotateHeldPiece(-1):e==="h"&&this.triggerHint()}rotateHeldPiece(t){this.draggingPiece&&(this.draggingPiece.rotationStep=(this.draggingPiece.rotationStep+t+4)%4,this.sound.playPieceRotate())}snapPieceIn(t){t.placed=!0,t.snapAnim=1,t.rotationStep=0,t.mesh.material=[this.frontMat,this.sideMat,this.backMat],t.hintLine.material.opacity=0,this.hintedPieceId===t.id&&(this.hintedPieceId=null,this.hintTimer=0),this.placedCount+=1,this.standRecoilVel=-.58,this.spawnSeamSparks(t.targetPosition.x,t.targetPosition.y+ci,t.radius,t.hasMessage?20:12);const e=this.placedCount/this.pieces.length;this.sound.playPieceSnap(e),this.callbacks.onProgressChange?.(this.placedCount,this.pieces.length),this.placedCount>=this.pieces.length&&!this.completed&&this.onPuzzleSolved()}onPuzzleSolved(){this.completed=!0,this.completionTime=0,this.guideGroup.visible=!1,this.sound.playPuzzleComplete(),this.targetYaw=0,this.targetPitch=.08,this.targetDist=6.9;for(let t=0;t<6;t++){const e=-1.7+t/5*3.4,n=ci+.55+t%2*.4;this.spawnSeamSparks(e,n,.55,14)}this.spawnSeamSparks(0,ci+2.4,1.3,28),this.callbacks.onCompleted?.()}spawnSeamSparks(t,e,n,s){for(let r=0;r<s&&!(this.seamSparks.length>180);r++){const o=Math.random()*Math.PI*2,a=n*(.45+Math.random()*.65),l=Math.random()>.4,c=new Ve({color:l?"#ffe38c":"#ff7b1c",transparent:!0,opacity:1,blending:je,depthWrite:!1}),h=new st(this.sparkGeo,c);h.position.set(t+Math.cos(o)*a,e+Math.sin(o)*a,(Math.random()-.5)*.35+.12),this.scene.add(h),this.seamSparks.push({mesh:h,vel:new P(Math.cos(o)*(.5+Math.random()*1.4),Math.sin(o)*(.4+Math.random()*1.2)+.75,.35+Math.random()*1),life:0,maxLife:.65+Math.random()*.65})}}applyCameraFromOrbit(){const t=Math.cos(this.orbitPitch),e=this.orbitTarget.x+Math.sin(this.orbitYaw)*t*this.orbitDist,n=this.orbitTarget.y+Math.sin(this.orbitPitch)*this.orbitDist,s=this.orbitTarget.z+Math.cos(this.orbitYaw)*t*this.orbitDist;this.camera.position.set(e,n,s),this.camera.lookAt(this.orbitTarget)}update(t,e){if(!this.previewShowcaseMode){const h=Math.min(1,t*8.5);this.orbitYaw+=(this.targetYaw-this.orbitYaw)*h,this.orbitPitch+=(this.targetPitch-this.orbitPitch)*h,this.orbitDist+=(this.targetDist-this.orbitDist)*h,this.applyCameraFromOrbit()}this.standRecoilVel+=(-this.standRecoil*180-this.standRecoilVel*14)*t,this.standRecoil+=this.standRecoilVel*t,this.puzzleRoot.position.z=this.standRecoil*.08;const n=.88+.12*Math.sin(e*8.3)*Math.cos(e*5.1),s=.88+.12*Math.sin(e*7.1+2.1)*Math.cos(e*6.4),r=this.completed?1.42:1;this.leftBrazierLight.intensity=9.8*n*r,this.rightBrazierLight.intensity=9.8*s*r,this.heroGlowLight.intensity=(this.completed?4.4+Math.sin(e*3.1)*.7:2.15+this.placedCount/22*1.1)*(.94+.06*Math.sin(e*5.5));for(const h of this.brazierFlames){const u=h.userData.phase,d=h.userData.baseY,f=(.9+.22*Math.sin(e*9.5+u))*(this.completed?1.25:1),m=.94+.1*Math.cos(e*7.8+u);h.scale.set(m,f,m),h.position.y=d+(f-1)*.26,h.rotation.z=Math.sin(e*6.4+u)*.08}if(this.hintTimer>0&&(this.hintTimer=Math.max(0,this.hintTimer-t),this.hintTimer===0)){if(this.hintedPieceId){const h=this.pieceMap.get(this.hintedPieceId);h&&(h.hintLine.material.opacity=0)}this.hintedPieceId=null}const o=new zn,a=new zn,l=new ln;for(const h of this.pieces){if(h.placed){h.snapAnim>0&&(h.snapAnim=Math.max(0,h.snapAnim-t*4.5));const _=Math.sin(h.snapAnim*Math.PI)*.16;h.group.position.lerp(new P(h.targetPosition.x,h.targetPosition.y,_),Math.min(1,t*18)),h.group.quaternion.slerp(o,Math.min(1,t*18));continue}if(h===this.draggingPiece){let _=this.dragTargetPos.x,y=this.dragTargetPos.y,x=this.dragTargetPos.z;this.nearSnapPiece===h&&(_=Bt.lerp(_,h.targetPosition.x,.32),y=Bt.lerp(y,h.targetPosition.y,.32),x=.14);const T=h.group.position.x,E=h.group.position.y,b=Math.min(1,t*22);h.group.position.x+=(_-h.group.position.x)*b,h.group.position.y+=(y-h.group.position.y)*b,h.group.position.z+=(x-h.group.position.z)*b;const C=(h.group.position.x-T)/Math.max(.001,t),S=(h.group.position.y-E)/Math.max(.001,t);this.dragVelocity.x+=(C-this.dragVelocity.x)*Math.min(1,t*12),this.dragVelocity.y+=(S-this.dragVelocity.y)*Math.min(1,t*12);const w=Bt.clamp(this.dragVelocity.x*.022,-.26,.26),L=Bt.clamp(-this.dragVelocity.y*.022,-.22,.22),B=h.rotationStep*(Math.PI/2);l.set(L,w,B,"YXZ"),a.setFromEuler(l),h.group.quaternion.slerp(a,Math.min(1,t*15));const N=h.hintLine.material;N.opacity=this.nearSnapPiece===h?.78+.2*Math.sin(e*12):0;continue}const u=h===this.hoveredPiece,d=h.id===this.hintedPieceId,f=u?1:d?.5+.5*Math.sin(e*6.5):0;h.hoverAmount+=(f-h.hoverAmount)*Math.min(1,t*12);const m=h.restPosition.x,v=h.restPosition.y+h.hoverAmount*.14,g=h.restPosition.z+h.hoverAmount*.24;h.group.position.x+=(m-h.group.position.x)*Math.min(1,t*9),h.group.position.y+=(v-h.group.position.y)*Math.min(1,t*9),h.group.position.z+=(g-h.group.position.z)*Math.min(1,t*9),h.group.quaternion.slerp(h.restQuaternion,Math.min(1,t*9));const p=h.hintLine.material;d?(p.opacity=.35+.45*(.5+.5*Math.sin(e*6.5)),h.mesh.material=[this.getHighlightMat(h.id),this.sideMat,this.backMat],this.getHighlightMat(h.id).emissiveIntensity=.16+.28*(.5+.5*Math.sin(e*6.5))):(p.opacity=0,u?this.getHighlightMat(h.id).emissiveIntensity=.24:h.mesh.material!==this.frontMat&&Array.isArray(h.mesh.material)&&h.mesh.material[0]!==this.frontMat&&(h.mesh.material=[this.frontMat,this.sideMat,this.backMat]))}if(this.completed){this.completionTime+=t;const h=Bt.smoothstep(this.completionTime,0,1.3),u=.5+.5*Math.sin(e*2.8);this.frontMat.emissiveIntensity=.22+h*(1.05+u*.42)}else{const u=.18+this.pieces.filter(d=>d.hasMessage&&d.placed).length*.085;this.frontMat.emissiveIntensity+=(u-this.frontMat.emissiveIntensity)*Math.min(1,t*4)}const c=this.ambientEmbers.geometry.attributes.position;for(let h=0;h<c.count;h++){const u=this.ambientEmberSeeds[h*3]*(this.completed?1.5:1),d=this.ambientEmberSeeds[h*3+1],f=this.ambientEmberSeeds[h*3+2];let m=c.getY(h)+u*t;const v=c.getX(h)+Math.sin(e*1.4+d)*f*t;m>7.4&&(m=.1+Math.random()*.6),c.setXY(h,v,m)}c.needsUpdate=!0;for(let h=this.seamSparks.length-1;h>=0;h--){const u=this.seamSparks[h];if(u.life+=t,u.life>=u.maxLife){this.scene.remove(u.mesh),u.mesh.material.dispose(),this.seamSparks.splice(h,1);continue}const d=u.life/u.maxLife;u.vel.multiplyScalar(Math.pow(.24,t)),u.vel.y+=.6*t,u.mesh.position.addScaledVector(u.vel,t),u.mesh.scale.setScalar(Math.max(.02,1-d*.9)),u.mesh.material.opacity=1-d*d}}}function Bn(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Mo=156,Ah=184,Ch=23.5,di=0,$n=0,Jn=12.2,In=[{id:"carrot",name:"Garden Carrot",hidingType:"bush",spotLabel:"Hibiscus fern bush",clue:"A warm breeze rustles the flowering hibiscus ferns to the west…",accentColor:"#f2741f",x:-10.8,z:4.8,heightOffset:.14,openAngle:.55},{id:"pumpkin",name:"Golden Kabocha",hidingType:"tree-nook",spotLabel:"Banyan buttress nook",clue:"Golden sunlight slips between the giant banyan roots to the northwest…",accentColor:"#e89b25",x:-11.2,z:-9,heightOffset:.24,openAngle:.72},{id:"turnip",name:"Purple-Top Turnip",hidingType:"bush",spotLabel:"Creekside taro bush",clue:"Check beneath the glossy taro leaves across the stepping stones to the east…",accentColor:"#b34ea8",x:11.4,z:4.1,heightOffset:.14,openAngle:-2.45},{id:"tomato",name:"Heirloom Tomato",hidingType:"tree-nook",spotLabel:"High forked tree nook",clue:"Look up into the mossy fork of the leaning rain tree to the northeast…",accentColor:"#df3329",x:9.6,z:-10.6,heightOffset:1.54,openAngle:-2.35},{id:"leek",name:"Crisp Leek",hidingType:"tree-nook",spotLabel:"Hollow split-trunk nook",clue:"Peek inside the mossy twin-trunk tree hollow along the northern ridge…",accentColor:"#7ec96b",x:-1.1,z:-16,heightOffset:.92,openAngle:.12}];function Jr(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Ou(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Jr(e,n),c=Jr(e+1,n),h=Jr(e,n+1),u=Jr(e+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+u)*o*a}function fn(i,t,e=4){let n=0,s=.5,r=1,o=0;for(let a=0;a<e;a++)n+=s*Ou(i*r+a*19.3,t*r-a*11.7),o+=s,s*=.5,r*=2.04;return n/o}function Ph(i,t,e=4){let n=0,s=.55,r=1,o=0;for(let a=0;a<e;a++){const l=Ou(i*r+a*31.7,t*r+a*17.1),c=1-Math.abs(l*2-1);n+=s*c*c,o+=s,s*=.48,r*=2.12}return n/o}function Ae(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Po(i){return 4.2+Math.sin(i*.095+.35)*2.2+Math.cos(i*.045)*.9}function ql(i){const t=Ae(10,36,i)*4.4;return 1.88+Math.sin(i*.16)*.22+t}function mr(i,t){if(t<-38)return 0;const e=Po(t),n=ql(t),s=Math.abs(i-e),r=Ae(-38,-22,t);return(1-Ae(n*.42,n*1.55,s))*r}function Rh(i,t,e,n,s,r){const o=s-e,a=r-n,l=i-e,c=t-n,h=o*o+a*a,u=h>1e-4?Math.max(0,Math.min(1,(l*o+c*a)/h)):0,d=i-(e+u*o),f=t-(n+u*a);return Math.hypot(d,f)}const xa=[[0,12.6],[-4.6,9.5],[-8,5.4],[-9.5,.2],[-8.2,-5.8],[-4.5,-10.4],[-.5,-12.6],[5.8,-10],[8.6,-5.2],[9.6,.2],[9.4,4.8],[4,5.4],[2.4,9.2],[0,12.6]];function xs(i,t){let e=999;for(let a=0;a<xa.length-1;a++){const[l,c]=xa[a],[h,u]=xa[a+1],d=Rh(i,t,l,c,h,u);d<e&&(e=d)}e=Math.min(e,Rh(i,t,0,12.2,-1.2,2));const n=(fn(i*.26,t*.26,2)-.5)*.72,s=e+n,r=1-Ae(.68,1.95,s),o=mr(i,t);return r*(1-o*.78)}function xe(i,t){const e=Math.hypot(i,t),n=(fn(i*.048+3.1,t*.048-1.4,4)-.46)*2.4,s=(fn(i*.14-5.2,t*.14+2.8,3)-.5)*.42;let r=1.05+n+s;r+=Ae(10,-18,t)*.85;const o=Math.hypot(i-$n,t-Jn),a=1-Ae(2,7.5,o);r=Bt.lerp(r,1.02,a*.62);for(const T of In){const E=Math.hypot(i-T.x,t-T.z);if(E<4.5){const b=T.id==="turnip"?.82:T.id==="leek"?1.72:1.28,C=(1-Ae(1.2,4.5,E))*.55;r=Bt.lerp(r,b,C)}}const l=Math.atan2(i,t),c=Math.exp(-Math.pow((l-.34)/.56,2)),h=Math.exp(-Math.pow((l-2.52)/.52,2)),u=Ae(23.5,58,e),d=Ph(i*.032+1.2,t*.032-2.3,4),f=u*(2.6+d*4.8)*(1-c*.94)*(1-h*.72);r+=f;const m=Math.exp(-((i+19)*(i+19)/290+(t+64)*(t+64)/240)),v=Math.exp(-((i-42)*(i-42)/360+(t+52)*(t+52)/280)),g=Math.exp(-((i+56)*(i+56)/380+(t+18)*(t+18)/420)),p=Math.exp(-((i+2)*(i+2)/420+(t+70)*(t+70)/180)),_=.62+.62*Ph(i*.058,t*.058,4);r+=(m*23.5+v*18+g*14.5+p*11.5)*_;const y=Ae(24,44,e)*c;if(r=Bt.lerp(r,-1.65,y),mr(i,t)>.001){const T=Po(t),E=ql(t),b=Math.abs(i-T)/E,C=1-Ae(0,1.25,b),S=-.52+(fn(i*.6,t*.6,2)-.5)*.12,w=Ae(-38,-22,t),L=Ae(0,1,C)*w;r=Bt.lerp(r,S,L*.94)}return r}function Sl(i,t,e=new P){const s=xe(i-.25,t),r=xe(i+.25,t),o=xe(i,t-.25),a=xe(i,t+.25);return e.set(s-r,2*.25,o-a).normalize()}function Kr(i,t){let e=999;for(const n of In){const s=Math.hypot(i-n.x,t-n.z);s<e&&(e=s)}return e}function Lh(i,t){if(t<-36)return 999;const e=Po(t),n=ql(t);return Math.abs(i-e)-n}const Dh=(()=>{const t=Po(4.6),e=[],n=7;for(let s=0;s<n;s++){const r=s/(n-1),o=Bt.lerp(t-2.35,t+2.35,r),a=4.6+Math.sin(r*Math.PI)*.65+(s%2===0?-.14:.14);e.push([o,a])}return e})();function Re(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function nn(i){return i<0?0:i>255?255:Math.round(i)}function Ot(i,t,e){return i+(t-i)*e}function Fx(){const[t,e]=Re(512,512),[n,s]=Re(512,512),r=e.createImageData(512,512),o=s.createImageData(512,512),a=r.data,l=o.data,c=new P;for(let f=0;f<512;f++){const v=(f/511-.5)*Mo;for(let g=0;g<512;g++){const _=(g/511-.5)*Mo,y=xe(_,v),T=1-Sl(_,v,c).y,E=xs(_,v),b=mr(_,v),C=fn(_*.14+7.1,v*.14-3.3,3),S=fn(_*.52-2.2,v*.52+8.4,2),w=fn(_*1.45+1.1,v*1.45-6.7,2);let L=Ot(42,74,C)+(S-.5)*18,B=Ot(78,118,C)+(S-.5)*22,N=Ot(29,44,C)+(S-.5)*10,G=Ot(.84,.94,S);const W=Ae(.54,.82,fn(_*.08-4,v*.08+2,2));L=Ot(L,98+w*16,W*.42),B=Ot(B,130+w*14,W*.42),N=Ot(N,42+w*8,W*.42);const X=Math.hypot(_,v),K=Ae(14,28,X)*.45;let q=0;for(const j of In){const et=Math.hypot(_-j.x,v-j.z);et<3.6&&(q=Math.max(q,1-Ae(.6,3.6,et)))}const lt=Math.min(1,K+q*.65);if(L=Ot(L,48+S*18,lt*.52),B=Ot(B,42+S*15,lt*.46),N=Ot(N,26+w*9,lt*.5),E>.01){const j=Ot(138,174,S)+(w-.5)*24,et=Ot(112,144,S)+(w-.5)*20,Q=Ot(78,102,S)+(w-.5)*16;L=Ot(L,j,E*.92),B=Ot(B,et,E*.92),N=Ot(N,Q,E*.92),G=Ot(G,.88,E)}const mt=Ae(.18,.42,T);if(mt>.01){const j=Ae(.42,.72,fn(_*.22,v*.22+y*.12,3)),et=Ot(52,76,S)+(w-.5)*14,Q=Ot(54,74,S)+(w-.5)*14,yt=Ot(52,68,S)+(w-.5)*12,Rt=Ot(et,44,j*.68),Lt=Ot(Q,82,j*.68),$t=Ot(yt,34,j*.68);L=Ot(L,Rt,mt*.9),B=Ot(B,Lt,mt*.9),N=Ot(N,$t,mt*.9),G=Ot(G,.78,mt)}const pt=Ae(7,26,y);pt>.01&&(L=Ot(L,34+C*22,pt*.55),B=Ot(B,74+C*34,pt*.55),N=Ot(N,38+C*14,pt*.55));const Et=Math.max(b,1-Ae(-.15,.58,y-di));if(Et>.01){const j=Ot(118,162,w)+(S-.5)*20,et=Ot(108,146,w)+(S-.5)*18,Q=Ot(82,114,w)+(S-.5)*16,yt=1-Ae(-.4,.08,y-di),Rt=Ot(j,58,yt*.55),Lt=Ot(et,108,yt*.42),$t=Ot(Q,98,yt*.35);L=Ot(L,Rt,Math.min(1,Et*.9)),B=Ot(B,Lt,Math.min(1,Et*.9)),N=Ot(N,$t,Math.min(1,Et*.9)),G=Ot(G,.28,Math.min(1,Et*.85))}const Yt=(f*512+g)*4;a[Yt]=nn(L),a[Yt+1]=nn(B),a[Yt+2]=nn(N),a[Yt+3]=255;const z=nn(G*255);l[Yt]=z,l[Yt+1]=z,l[Yt+2]=z,l[Yt+3]=255}}e.putImageData(r,0,0),s.putImageData(o,0,0);const h=Bn(99041);for(let f=0;f<4200;f++){const m=h()*512,v=h()*512,g=h();g<.42?(e.fillStyle=`rgba(34, 58, 22, ${.14+h()*.16})`,e.fillRect(m,v,1.5+h()*2.2,1.5+h()*2.2)):g<.78?(e.fillStyle=`rgba(98, 76, 44, ${.14+h()*.18})`,e.fillRect(m,v,1.2+h()*1.8,.9+h()*1.6)):(e.fillStyle=`rgba(176, 152, 112, ${.12+h()*.15})`,e.fillRect(m,v,1+h()*1.4,1+h()*1.4))}const u=new pe(t);u.colorSpace=he,u.anisotropy=8,u.needsUpdate=!0;const d=new pe(n);return d.anisotropy=4,d.needsUpdate=!0,{albedo:u,roughness:d}}function Qr(i,t,e,n){const s=i*e,r=t*e,o=Math.floor(s),a=Math.floor(r),l=s-o,c=r-a,h=l*l*(3-2*l),u=c*c*(3-2*c),d=(p,_)=>{const y=(p%e+e)%e,x=(_%e+e)%e,T=Math.sin(y*127.1+x*311.7+n*74.7)*43758.5453123;return T-Math.floor(T)},f=d(o,a),m=d(o+1,a),v=d(o,a+1),g=d(o+1,a+1);return f+(m-f)*h+(v-f)*u+(f-m-v+g)*h*u}function zx(){const t=new Float32Array(65536),e=Bn(4419);for(let c=0;c<256;c++){const h=c/256;for(let u=0;u<256;u++){const d=u/256,f=Qr(d,h,6,1.1)*.42,m=Qr(d,h,13,3.7)*.28,v=Qr(d,h,27,7.3)*.18,g=Qr(d,h,54,11.9)*.12;t[c*256+u]=f+m+v+g+(e()-.5)*.05}}for(let c=0;c<650;c++){const h=e()*256,u=e()*256,d=1.2+e()*3.8,f=(e()>.42?1:-.75)*(.06+e()*.12),m=Math.ceil(d);for(let v=-m;v<=m;v++)for(let g=-m;g<=m;g++){const p=Math.hypot(g,v)/d;if(p>=1)continue;const _=(1-p*p)*(1-p*p),y=((Math.floor(h)+g)%256+256)%256,x=((Math.floor(u)+v)%256+256)%256;t[x*256+y]+=_*f}}const[n,s]=Re(256,256),r=s.createImageData(256,256),o=r.data,a=2.1;for(let c=0;c<256;c++){const h=(c-1+256)%256,u=(c+1)%256;for(let d=0;d<256;d++){const f=(d-1+256)%256,m=(d+1)%256,v=(t[c*256+m]-t[c*256+f])*a,g=(t[u*256+d]-t[h*256+d])*a,p=-v,_=-g,y=1,x=1/Math.hypot(p,_,y),T=(c*256+d)*4;o[T]=nn((p*x*.5+.5)*255),o[T+1]=nn((_*x*.5+.5)*255),o[T+2]=nn((y*x*.5+.5)*255),o[T+3]=255}}s.putImageData(r,0,0);const l=new pe(n);return l.wrapS=Ce,l.wrapT=Ce,l.channel=1,l.anisotropy=8,l.needsUpdate=!0,l}function Ox(){const[e,n]=Re(256,512),[s,r]=Re(256,512),o=Bn(9912);n.fillStyle="#73614d",n.fillRect(0,0,256,512),r.fillStyle="#808080",r.fillRect(0,0,256,512);const a=26;for(let h=0;h<a;h++){const u=h/a*512,d=512/a,f=Math.floor((o()-.5)*22),m=n.createLinearGradient(0,u,0,u+d);m.addColorStop(0,`rgb(${78+f}, ${66+f}, ${52+f})`),m.addColorStop(.22,`rgb(${132+f}, ${114+f}, ${92+f})`),m.addColorStop(.68,`rgb(${108+f}, ${92+f}, ${74+f})`),m.addColorStop(1,`rgb(${64+f}, ${53+f}, ${41+f})`),n.fillStyle=m,n.fillRect(0,u,256,d+1);const v=r.createLinearGradient(0,u,0,u+d);v.addColorStop(0,"#343434"),v.addColorStop(.24,"#dedede"),v.addColorStop(.75,"#969696"),v.addColorStop(1,"#2a2a2a"),r.fillStyle=v,r.fillRect(0,u,256,d+1),n.strokeStyle="rgba(42, 33, 24, 0.55)",n.lineWidth=2,n.beginPath();for(let g=0;g<=256;g+=16){const p=u+Math.sin(g/256*Math.PI*2+h*1.3)*2.6;g===0?n.moveTo(g,p):n.lineTo(g,p)}n.stroke()}for(let h=0;h<1200;h++){const u=o()*256,d=o()*512,f=8+o()*34,m=o()>.45;n.strokeStyle=m?"rgba(38, 30, 22, 0.28)":"rgba(176, 158, 134, 0.22)",n.lineWidth=.8+o()*1.1,n.beginPath(),n.moveTo(u,d),n.lineTo(u+(o()-.5)*2,d+f),n.stroke(),r.strokeStyle=m?"rgba(40,40,40,0.32)":"rgba(215,215,215,0.24)",r.beginPath(),r.moveTo(u,d),r.lineTo(u,d+f),r.stroke()}for(let h=0;h<55;h++){const u=o()*256,d=o()*512,f=5+o()*16,m=3+o()*10;n.fillStyle=o()>.35?`rgba(74, 102, 54, ${.14+o()*.2})`:`rgba(148, 162, 128, ${.12+o()*.16})`,n.beginPath(),n.ellipse(u,d,f,m,o()*Math.PI,0,Math.PI*2),n.fill()}const l=new pe(e);l.colorSpace=he,l.wrapS=Ce,l.wrapT=Ce,l.anisotropy=8;const c=new pe(s);return c.wrapS=Ce,c.wrapT=Ce,{map:l,bump:c}}function Bx(){const[e,n]=Re(256,512),[s,r]=Re(256,512),o=Bn(3318);n.fillStyle="#4e3e30",n.fillRect(0,0,256,512),r.fillStyle="#757575",r.fillRect(0,0,256,512);for(let c=0;c<160;c++){const h=o()*256,u=o()>.48,d=2+o()*8,f=u?`rgba(${34+Math.floor(o()*20)}, ${26+Math.floor(o()*16)}, ${20+Math.floor(o()*12)}, 0.55)`:`rgba(${96+Math.floor(o()*34)}, ${82+Math.floor(o()*26)}, ${66+Math.floor(o()*20)}, 0.42)`;n.strokeStyle=f,n.lineWidth=d,n.beginPath();let m=h;n.moveTo(m,0);for(let v=0;v<=512;v+=32)m+=(o()-.5)*9,n.lineTo(m,v);n.stroke(),r.strokeStyle=u?"rgba(22,22,22,0.58)":"rgba(224,224,224,0.45)",r.lineWidth=d,r.beginPath(),m=h,r.moveTo(m,0);for(let v=0;v<=512;v+=32)m+=(o()-.5)*6,r.lineTo(m,v);r.stroke()}for(let c=0;c<62;c++){const h=o()*256,u=o()*512,d=5+o()*14,f=6+o()*16,m=n.createRadialGradient(h,u,1,h,u,Math.max(d,f)),v=o();o()>.3?(m.addColorStop(0,`rgba(${48+Math.floor(v*20)}, ${64+Math.floor(v*24)}, ${32+Math.floor(v*10)}, ${.2+o()*.2})`),m.addColorStop(1,"rgba(48, 60, 32, 0)")):(m.addColorStop(0,`rgba(${104+Math.floor(v*24)}, ${102+Math.floor(v*20)}, ${86+Math.floor(v*16)}, ${.14+o()*.14})`),m.addColorStop(1,"rgba(100, 98, 84, 0)")),n.fillStyle=m,n.beginPath(),n.ellipse(h,u,d,f,o()*Math.PI,0,Math.PI*2),n.fill()}for(let c=0;c<950;c++){const h=o()*256,u=o()*512;n.fillStyle=o()>.5?"rgba(26, 20, 15, 0.28)":"rgba(138, 120, 98, 0.18)",n.fillRect(h,u,1.4,2+o()*5)}const a=new pe(e);a.colorSpace=he,a.wrapS=Ce,a.wrapT=Ce,a.anisotropy=8;const l=new pe(s);return l.wrapS=Ce,l.wrapT=Ce,{map:a,bump:l}}function kx(){const[e,n]=Re(512,1024),s=Bn(7103);n.clearRect(0,0,512,1024);const r=512*.5,o=n.createLinearGradient(0,1024,0,20);o.addColorStop(0,"#5a6b28"),o.addColorStop(.25,"#728d32"),o.addColorStop(.75,"#89a83a"),o.addColorStop(1,"#9ab842"),n.strokeStyle=o,n.lineCap="round";for(let c=0;c<32;c++){const h=c/32,u=(c+1)/32;n.lineWidth=Ot(18,2.2,Math.pow(h,.78)),n.beginPath(),n.moveTo(r,Ot(1024,24,h)),n.lineTo(r,Ot(1024,24,u)),n.stroke()}const a=46;for(let c=0;c<a;c++){const h=c/(a-1),u=Ot(1024*.87,36,h),f=(48+Math.sin(Math.pow(h,.72)*Math.PI)*204)*(.92+s()*.14);for(const m of[-1,1]){if(s()<.04)continue;const v=f*(.94+s()*.12),g=Ot(52,128,h)+(s()-.5)*16,p=Ot(12.5,5.2,h)*(.88+s()*.24),_=r+m*Math.min(512*.485,v),y=u-g*.78,x=r+m*v*.56,T=u-g*.14,E=n.createLinearGradient(r,u,_,y),b=Math.floor((s()-.5)*18),C=s()>.72?26:8;E.addColorStop(0,`rgb(${44+b}, ${86+b}, 24)`),E.addColorStop(.45,`rgb(${66+b}, ${122+b}, 31)`),E.addColorStop(.84,`rgb(${94+b+C*.5}, ${144+b}, 35)`),E.addColorStop(1,`rgb(${118+C}, ${152+Math.floor(C*.4)}, 38)`),n.fillStyle=E,n.beginPath(),n.moveTo(r+m*2,u+p*.36),n.quadraticCurveTo(x,T+p*.65,_,y),n.quadraticCurveTo(x,T-p*.65,r+m*2,u-p*.36),n.closePath(),n.fill(),n.strokeStyle="rgba(182, 212, 92, 0.38)",n.lineWidth=1.1,n.beginPath(),n.moveTo(r+m*2,u),n.quadraticCurveTo(x,T,_,y),n.stroke()}}const l=new pe(e);return l.colorSpace=he,l.anisotropy=8,l.needsUpdate=!0,l}function Bu(i,t,e,n,s,r,o,a,l){i.save(),i.translate(t,e),i.rotate(n);const c=i.createLinearGradient(0,0,s,0);c.addColorStop(0,o),c.addColorStop(1,a),i.fillStyle=c,i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.28,-r*.9,s*.72,-r*.72,s,0),i.bezierCurveTo(s*.72,r*.72,s*.28,r*.9,0,0),i.closePath(),i.fill(),i.fillStyle="rgba(220, 244, 150, 0.09)",i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.28,-r*.88,s*.72,-r*.7,s,0),i.closePath(),i.fill(),i.fillStyle="rgba(8, 22, 8, 0.12)",i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(s*.28,r*.88,s*.72,r*.7,s,0),i.closePath(),i.fill(),i.strokeStyle=l,i.lineWidth=1.25,i.beginPath(),i.moveTo(2,0),i.lineTo(s*.9,0),i.stroke(),i.lineWidth=.65;for(let h=1;h<=5;h++){const u=h/6*s,d=r*Math.sin(h/6*Math.PI)*.56;i.beginPath(),i.moveTo(u,0),i.quadraticCurveTo(u+s*.08,-d*.5,u+s*.14,-d),i.moveTo(u,0),i.quadraticCurveTo(u+s*.08,d*.5,u+s*.14,d),i.stroke()}i.restore()}function Gx(){const[t,e]=Re(512,512),n=Bn(2841);e.clearRect(0,0,512,512),e.strokeStyle="#3b2f21",e.lineCap="round";for(let o=0;o<8;o++){const a=o/8*Math.PI*2+(n()-.5)*.4,l=95+n()*80;e.lineWidth=5,e.beginPath(),e.moveTo(512*.5,512*.5),e.lineTo(512*.5+Math.cos(a)*l,512*.5+Math.sin(a)*l),e.stroke()}const s=92;for(let o=0;o<s;o++){const a=o/s,l=Math.pow(n(),.6)*182,c=n()*Math.PI*2,h=512*.5+Math.cos(c)*l,u=512*.5+Math.sin(c)*l,d=c+(n()-.5)*1.15,f=54+n()*58,m=f*(.34+n()*.16),v=Math.round(Ot(24,58,a)+(n()-.5)*14),g=Math.round(Ot(56,114,a)+(n()-.5)*18),p=Math.round(Ot(18,30,a)),_=Math.round(Ot(42,108,a)+(n()-.5)*16),y=Math.round(Ot(88,158,a)+(n()-.5)*20),x=Math.round(Ot(22,38,a));Bu(e,h,u,d,f,m,`rgb(${v},${g},${p})`,`rgb(${_},${y},${x})`,a>.6?"rgba(196, 224, 112, 0.36)":"rgba(120, 162, 68, 0.24)")}const r=new pe(t);return r.colorSpace=he,r.anisotropy=4,r.needsUpdate=!0,r}function Vx(){const[e,n]=Re(256,512),s=Bn(5519);n.clearRect(0,0,256,512);const r=256*.5;n.strokeStyle="#3d6321",n.lineWidth=6,n.beginPath(),n.moveTo(r,512),n.lineTo(r,18),n.stroke();const o=28;for(let l=0;l<o;l++){const c=l/(o-1),h=Ot(512*.9,26,c),d=16+Math.sin(Math.pow(c,.65)*Math.PI)*102,f=Ot(12,4.2,c),m=Ot(.72,1.15,c);for(const v of[-1,1]){const g=r+v*d*(.94+s()*.1),p=h-d*.22,_=n.createLinearGradient(r,h,g,p);_.addColorStop(0,`rgb(${nn(38*m)}, ${nn(88*m)}, 22)`),_.addColorStop(1,`rgb(${nn(84*m)}, ${nn(142*m)}, 32)`),n.fillStyle=_,n.beginPath(),n.moveTo(r,h+f*.45),n.quadraticCurveTo(r+v*d*.52,h+f*.38,g,p),n.quadraticCurveTo(r+v*d*.48,h-f*.65,r,h-f*.45),n.closePath(),n.fill()}}const a=new pe(e);return a.colorSpace=he,a.anisotropy=4,a.needsUpdate=!0,a}function Hx(){const[t,e]=Re(512,512);e.clearRect(0,0,512,512);const n=512*.5;e.strokeStyle="#366022",e.lineWidth=14,e.lineCap="round",e.beginPath(),e.moveTo(n,512*.99),e.lineTo(n,512*.72),e.stroke();const s=e.createRadialGradient(n,512*.48,22,n,512*.48,240);s.addColorStop(0,"#3e842c"),s.addColorStop(.55,"#2b6b23"),s.addColorStop(1,"#1e501a"),e.fillStyle=s,e.beginPath(),e.moveTo(n,512*.05),e.bezierCurveTo(512*.86,512*.14,512*.97,512*.58,512*.76,512*.82),e.bezierCurveTo(512*.64,512*.94,512*.52,512*.84,n,512*.74),e.bezierCurveTo(512*.48,512*.84,512*.36,512*.94,512*.24,512*.82),e.bezierCurveTo(512*.03,512*.58,512*.14,512*.14,n,512*.05),e.closePath(),e.fill(),e.strokeStyle="rgba(156, 206, 94, 0.62)",e.lineWidth=7,e.beginPath(),e.moveTo(n,512*.74),e.lineTo(n,512*.11),e.stroke();const r=[.68,.56,.44,.33,.23];for(let l=0;l<r.length;l++){const c=512*r[l],h=Ot(195,86,l/(r.length-1));e.lineWidth=Ot(4.6,2.2,l/4);for(const u of[-1,1])e.beginPath(),e.moveTo(n,c),e.quadraticCurveTo(n+u*h*.55,c-18,n+u*h,c-54),e.stroke()}e.save(),e.globalCompositeOperation="destination-out";const o=[.62,.49,.37,.27];for(let l=0;l<o.length;l++){const c=512*o[l],h=Ot(64,52,l/3);for(const u of[-1,1])e.beginPath(),e.moveTo(n+u*255,c-64),e.lineTo(n+u*255,c-38),e.quadraticCurveTo(n+u*(h+60),c-14,n+u*h,c-6),e.quadraticCurveTo(n+u*(h+55),c-32,n+u*255,c-64),e.closePath(),e.fill()}e.restore();const a=new pe(t);return a.colorSpace=he,a.anisotropy=4,a.needsUpdate=!0,a}function Wx(i,t,e,n,s,r){i.save(),i.translate(t,e),i.rotate(s);for(let o=0;o<5;o++){i.save(),i.rotate(o/5*Math.PI*2);const a=i.createRadialGradient(0,-n*.2,2,0,-n*.55,n*.85);r?(a.addColorStop(0,"#8d1122"),a.addColorStop(.35,"#e63946"),a.addColorStop(.85,"#ff725c"),a.addColorStop(1,"#ff9c7a")):(a.addColorStop(0,"#7c0c1f"),a.addColorStop(.32,"#cc1d38"),a.addColorStop(.82,"#f03e52"),a.addColorStop(1,"#ff7582")),i.fillStyle=a,i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(-n*.58,-n*.28,-n*.64,-n*.96,0,-n),i.bezierCurveTo(n*.64,-n*.96,n*.58,-n*.28,0,0),i.closePath(),i.fill(),i.restore()}i.fillStyle="#5a0714",i.beginPath(),i.arc(0,0,n*.16,0,Math.PI*2),i.fill(),i.strokeStyle="#ffdf78",i.lineWidth=n*.08,i.beginPath(),i.moveTo(0,0),i.lineTo(n*.22,-n*.36),i.stroke(),i.fillStyle="#ffe564";for(let o=0;o<5;o++){const a=o*1.25;i.beginPath(),i.arc(n*.22+Math.cos(a)*n*.09,-n*.36+Math.sin(a)*n*.09,n*.065,0,Math.PI*2),i.fill()}i.restore()}function Ih(i){const[e,n]=Re(512,512),s=Bn(i?6101:6109);n.clearRect(0,0,512,512);const r=64;for(let a=0;a<r;a++){const l=a/r,c=s(),h=(s()-.5)*340*(.45+.65*Math.sin(c*Math.PI)),u=512*.5+h,d=Ot(512*.9,512*.18,c),f=-Math.PI*.5+h/210*1.05+(s()-.5)*.65,m=58+s()*62,v=m*.44,g=Math.round(Ot(20,56,l)),p=Math.round(Ot(62,128,l)),_=Math.round(Ot(22,34,l));Bu(n,u,d,f,m,v,`rgb(${g},${p},${_})`,`rgb(${g+24},${p+34},${_+8})`,"rgba(166, 212, 92, 0.34)")}if(i){const a=[[175,195,34],[325,178,30],[254,285,36],[148,320,26],[356,305,28]];for(let l=0;l<a.length;l++){const[c,h,u]=a[l];Wx(n,c,h,u,s()*Math.PI*2,l%2===0)}}const o=new pe(e);return o.colorSpace=he,o.anisotropy=4,o.needsUpdate=!0,o}function Xx(){const[t,e]=Re(256,256),[n,s]=Re(256,256),r=e.createImageData(256,256),o=s.createImageData(256,256);for(let c=0;c<256;c++)for(let h=0;h<256;h++){const u=fn(h*.032+2.1,c*.032-1.4,4),d=fn(h*.12-4.7,c*.12+3.2,3),f=Ae(.68,.92,fn(h*.25,c*.25,2));let m=Ot(52,94,u)+(d-.5)*26-f*22,v=Ot(52,92,u)+(d-.5)*24-f*22,g=Ot(49,86,u)+(d-.5)*22-f*18;const p=Ae(.56,.78,fn(h*.025+11.4,c*.025+5.2,3));m=Ot(m,48+d*24,p*.72),v=Ot(v,92+d*38,p*.72),g=Ot(g,32+d*14,p*.72);const _=(c*256+h)*4;r.data[_]=nn(m),r.data[_+1]=nn(v),r.data[_+2]=nn(g),r.data[_+3]=255;const y=nn((u*.55+d*.45-f*.35)*255);o.data[_]=y,o.data[_+1]=y,o.data[_+2]=y,o.data[_+3]=255}e.putImageData(r,0,0),s.putImageData(o,0,0);const a=new pe(t);a.colorSpace=he,a.wrapS=Ce,a.wrapT=Ce;const l=new pe(n);return l.wrapS=Ce,l.wrapT=Ce,{map:a,bump:l}}function Yx(){const i=Bn(8210),[t,e]=Re(256,256),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,"#c85a12"),n.addColorStop(.14,"#eb6b12"),n.addColorStop(.65,"#f87d1a"),n.addColorStop(1,"#d9620f"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let T=0;T<65;T++){const E=i()*256,b=i()*220,C=18+i()*68;e.strokeStyle=i()>.35?"rgba(130, 46, 6, 0.42)":"rgba(255, 178, 92, 0.32)",e.lineWidth=1.2+i()*2.2,e.beginPath(),e.moveTo(b,E),e.lineTo(b+C,E+(i()-.5)*2),e.stroke()}const s=new pe(t);s.colorSpace=he,s.wrapS=Ce;const[r,o]=Re(256,256),a=o.createLinearGradient(0,0,0,256);a.addColorStop(0,"#b56010"),a.addColorStop(.25,"#e88b19"),a.addColorStop(.7,"#f29e24"),a.addColorStop(1,"#a9540c"),o.fillStyle=a,o.fillRect(0,0,256,256);for(let T=0;T<12;T++){const E=T/12*256,b=o.createLinearGradient(E-10,0,E+10,0);b.addColorStop(0,"rgba(110, 44, 4, 0)"),b.addColorStop(.5,"rgba(92, 36, 4, 0.45)"),b.addColorStop(1,"rgba(110, 44, 4, 0)"),o.fillStyle=b,o.fillRect(E-10,0,20,256)}for(let T=0;T<240;T++)o.fillStyle=i()>.45?"rgba(255, 212, 118, 0.22)":"rgba(155, 76, 12, 0.16)",o.beginPath(),o.ellipse(i()*256,i()*256,2+i()*6,4+i()*14,0,0,Math.PI*2),o.fill();const l=new pe(r);l.colorSpace=he,l.wrapS=Ce;const[c,h]=Re(256,256),u=h.createLinearGradient(0,0,0,256);u.addColorStop(0,"#5a185e"),u.addColorStop(.24,"#9a2f90"),u.addColorStop(.42,"#c868ba"),u.addColorStop(.56,"#f6efe4"),u.addColorStop(.88,"#ebe0cc"),u.addColorStop(1,"#d2c0a3"),h.fillStyle=u,h.fillRect(0,0,256,256);for(let T=0;T<42;T++){const E=i()*256;h.fillStyle="rgba(148, 42, 138, 0.24)",h.beginPath(),h.ellipse(E,108+(i()-.5)*26,8+i()*16,12+i()*18,0,0,Math.PI*2),h.fill()}const d=new pe(c);d.colorSpace=he,d.wrapS=Ce;const[f,m]=Re(256,256),v=m.createLinearGradient(0,0,0,256);v.addColorStop(0,"#992c14"),v.addColorStop(.16,"#cc2218"),v.addColorStop(.6,"#e62a1e"),v.addColorStop(1,"#b81a12"),m.fillStyle=v,m.fillRect(0,0,256,256);for(let T=0;T<180;T++)m.fillStyle=i()>.5?"rgba(255, 168, 120, 0.14)":"rgba(130, 14, 10, 0.16)",m.beginPath(),m.arc(i()*256,i()*256,1.5+i()*5,0,Math.PI*2),m.fill();const g=new pe(f);g.colorSpace=he,g.wrapS=Ce;const[p,_]=Re(256,256),y=_.createLinearGradient(0,0,0,256);y.addColorStop(0,"#2c6c31"),y.addColorStop(.28,"#5ea24d"),y.addColorStop(.55,"#c2dca2"),y.addColorStop(.8,"#f4f6ea"),y.addColorStop(1,"#e8e6d2"),_.fillStyle=y,_.fillRect(0,0,256,256);for(let T=0;T<256;T+=4)_.strokeStyle=T%8===0?"rgba(255,255,255,0.22)":"rgba(34,74,28,0.14)",_.lineWidth=1.3,_.beginPath(),_.moveTo(T,0),_.lineTo(T,256),_.stroke();const x=new pe(p);return x.colorSpace=he,x.wrapS=Ce,{carrotSkin:s,pumpkinSkin:l,turnipSkin:d,tomatoSkin:g,leekSkin:x}}function qx(){const[t,e]=Re(64,64),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255, 252, 232, 1)"),n.addColorStop(.3,"rgba(255, 238, 178, 0.85)"),n.addColorStop(.65,"rgba(255, 218, 130, 0.22)"),n.addColorStop(1,"rgba(255, 218, 130, 0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const s=new pe(t);return s.needsUpdate=!0,s}function jx(){const[t,e]=Re(64,64);e.clearRect(0,0,64,64),e.fillStyle="#ffffff",e.beginPath(),e.moveTo(32,8),e.bezierCurveTo(52,16,54,44,32,56),e.bezierCurveTo(10,44,12,16,32,8),e.closePath(),e.fill();const n=new pe(t);return n.needsUpdate=!0,n}function Zx(){const i=Fx(),t=zx(),e=Ox(),n=Bx(),s=Xx(),r=Yx();return{terrainAlbedo:i.albedo,terrainRoughness:i.roughness,terrainDetailNormal:t,palmBarkMap:e.map,palmBarkBump:e.bump,hardwoodBarkMap:n.map,hardwoodBarkBump:n.bump,palmFrondMap:kx(),canopyClusterMap:Gx(),fernFrondMap:Vx(),monsteraLeafMap:Hx(),hibiscusBushMap:Ih(!0),hibiscusPlainMap:Ih(!1),rockMap:s.map,rockBump:s.bump,...r,softMoteMap:qx(),petalSpriteMap:jx()}}class hr extends st{constructor(){const t=hr.SkyShader,e=new Ze({name:t.name,uniforms:lu.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:ke,depthWrite:!1});super(new ei(1,1,1),e),this.isSky=!0}}hr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new P},up:{value:new P(0,1,0)}},vertexShader:`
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

		}`};function gr(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new de;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Uh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);const m=Uh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Uh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new we(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){const v=h.getComponent(d,m);a.setComponent(d+u,m,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Li(i,t,e,n,s,r,o,a=0){i.customProgramCacheKey=()=>`fiji_wind_${r}`,i.onBeforeCompile=l=>{l.uniforms.uWindTime=t,o&&a>0&&(l.uniforms.uSunDir=o),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
      uniform float uWindTime;
      ${a>0?"varying vec3 vFijiWorldPos;":""}`);const c=s?"clamp(uv.y, 0.0, 1.0)":"clamp(position.y * 0.9, 0.0, 1.0)";l.vertexShader=l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
      transformed.z += cos(fijiPhase * 0.85 + fijiAnchor.x * 0.3) * ${(e*.55).toFixed(3)} * fijiWeight;`),o&&a>0&&(l.vertexShader=l.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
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
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1.18, 1.04, 0.42) * fijiWrap * ${a.toFixed(3)};`))}}function xn(i,t,e,n,s,r=0,o=3){const a=new Vi(i),l=a.computeFrenetFrames(t,!1),c=(t+1)*(e+1),h=new Float32Array(c*3),u=new Float32Array(c*2),d=[],f=new P,m=new P,v=new P;let g=0,p=0;for(let x=0;x<=t;x++){const T=x/t;a.getPointAt(T,f),m.copy(l.normals[x]),v.copy(l.binormals[x]);const E=Bt.lerp(n,s,Math.pow(T,.78)),b=r>0?r*Math.pow(1-T,4.2):0,C=E+b;for(let S=0;S<=e;S++){const w=S/e,L=w*Math.PI*2,B=r>0?1+.16*Math.pow(1-T,2.5)*Math.sin(L*5+T*2):1,N=C*B,G=Math.cos(L),W=Math.sin(L);h[g++]=f.x+N*(G*m.x+W*v.x),h[g++]=f.y+N*(G*m.y+W*v.y),h[g++]=f.z+N*(G*m.z+W*v.z),u[p++]=w,u[p++]=T*o}}const _=e+1;for(let x=0;x<t;x++)for(let T=0;T<e;T++){const E=x*_+T,b=(x+1)*_+T,C=(x+1)*_+(T+1),S=x*_+(T+1);d.push(E,b,S),d.push(b,C,S)}const y=new de;return y.setAttribute("position",new we(h,3)),y.setAttribute("uv",new we(u,2)),y.setIndex(d),y.computeVertexNormals(),y}function Nh(i,t,e){const n=new Le(t,i,4,10);n.translate(0,i*.5,0);const s=n.attributes.position;for(let r=0;r<s.count;r++){const o=s.getX(r),l=s.getY(r)/i,c=Math.abs(o)/(t*.5||1),h=i*(l*.92-.08*l*l),u=Math.sin(l*Math.PI*.72)*(i*.24)-e*l*l*i*.42,d=-c*t*.16*(.35+.65*Math.sin(l*Math.PI)),f=o*l*.06;s.setXYZ(r,o,u+d+f,h)}return n.computeVertexNormals(),n}function $x(i=1.05,t=.42,e=8){const n=[];for(let r=0;r<e;r++){const o=r/e*Math.PI*2+r%2*.19,a=.78+r%3*.16,l=new Le(t*a,i*a,2,5);l.translate(0,i*a*.5,0);const c=l.attributes.position,h=.55+r%2*.24,u=.48-r%2*.12;for(let d=0;d<c.count;d++){const f=c.getX(d),m=c.getY(d),v=m/(i*a),g=m*(.72+v*.22),p=m*u-h*v*v*i*a*.48+.04,_=Math.abs(f)*.18;c.setXYZ(d,f,p+_,g)}l.rotateY(o),l.computeVertexNormals(),n.push(l)}const s=gr(n,!1);for(const r of n)r.dispose();return s}function Jx(){const i=[];for(let n=0;n<6;n++){const s=n/6*Math.PI*2+n*.27,r=.78+n%3*.18,o=new Le(.92*r,.96*r,3,4);o.translate(0,.48*r,0);const a=o.attributes.position;for(let c=0;c<a.count;c++){const h=a.getX(c),d=a.getY(c)/(.96*r),f=Math.abs(h)/(.46*r),m=d*.65*r+d*d*.34*r,v=d*.92*r-d*d*.32*r-f*f*.08*r+.05;a.setXYZ(c,h,v,m)}o.rotateY(s),o.computeVertexNormals();const l=o.attributes.normal;for(let c=0;c<l.count;c++){const h=l.getX(c)*.48,u=l.getY(c)*.48+.72,d=l.getZ(c)*.48,f=1/Math.hypot(h,u,d);l.setXYZ(c,h*f,u*f,d*f)}i.push(o)}const e=gr(i,!1);for(const n of i)n.dispose();return e}function Kx(){const i=[];for(let n=0;n<5;n++){const s=n/5*Math.PI+n%2*.2,r=new Le(1.38,1.18,2,3);r.translate(0,.52,0);const o=r.attributes.position;for(let a=0;a<o.count;a++){const l=o.getX(a),c=o.getY(a),h=Math.max(0,c/1.18),u=(l*l*.22+h*h*.2)*(n%2===0?1:-1);o.setXYZ(a,l,c,u)}r.rotateX((n%2===0?1:-1)*.14),r.rotateY(s),r.computeVertexNormals(),i.push(r)}const e=gr(i,!1);for(const n of i)n.dispose();return e}function Qx(){const i=[],t=[[0,.35,0,2.7],[.85,.1,.55,2.3],[-.85,.15,.45,2.3],[.35,-.05,-.88,2.35],[-.55,.05,-.72,2.2],[0,.65,.2,2.25],[.65,.42,-.35,2.1],[-.62,.45,.18,2.15]];for(let n=0;n<t.length;n++){const[s,r,o,a]=t[n],l=new Le(a,a,2,2),c=l.attributes.position;for(let h=0;h<c.count;h++){const u=c.getX(h),d=c.getY(h);c.setZ(h,-(u*u+d*d)*.11)}l.rotateX(-.55+n%3*.36),l.rotateY(n/t.length*Math.PI*2+.3),l.rotateZ((n%2===0?1:-1)*.25),l.translate(s,r,o),l.computeVertexNormals(),i.push(l)}const e=gr(i,!1);for(const n of i)n.dispose();return e}function ty(){const i=[],t=new Nt("#182e0f"),e=new Nt("#396c1f"),n=new Nt("#8ec23c"),s=new Nt,r=[[0,0,.15,.48,.036,.28],[-.11,.07,1.25,.36,.032,.36],[.12,-.06,2.35,.44,.034,.24],[-.07,-.11,3.45,.32,.03,.32],[.09,.11,4.55,.41,.033,.3],[-.03,.14,5.6,.29,.028,.4]];for(const[a,l,c,h,u,d]of r){const m=new de,v=[],g=[],p=[];for(let x=0;x<=4;x++){const T=x/4,E=u*.5*(1-T*T*.96),b=h*(T-.14*d*T*T),C=d*h*T*T;T<.45?s.copy(t).lerp(e,T/.45):s.copy(e).lerp(n,(T-.45)/.55),x<4?(v.push(-E,b,C,E,b,C),g.push(s.r,s.g,s.b,s.r,s.g,s.b)):(v.push(0,b,C),g.push(s.r,s.g,s.b))}for(let x=0;x<3;x++){const T=x*2;p.push(T,T+1,T+2),p.push(T+1,T+3,T+2)}const _=6;p.push(_,_+1,_+2),m.setAttribute("position",new le(v,3)),m.setAttribute("color",new le(g,3)),m.setIndex(p),m.rotateY(c),m.translate(a,-.04,l),m.computeVertexNormals();const y=m.attributes.normal;for(let x=0;x<y.count;x++){const T=y.getX(x)*.25,E=y.getY(x)*.25+.94,b=y.getZ(x)*.25,C=1/Math.hypot(T,E,b);y.setXYZ(x,T*C,E*C,b*C)}i.push(m)}const o=gr(i,!1);for(const a of i)a.dispose();return o}function ya(i){const t=new Ol(1,2),e=t.attributes.position;for(let n=0;n<e.count;n++){const s=e.getX(n),r=e.getY(n),o=e.getZ(n),a=Math.sin(s*2.7+i)*Math.cos(r*2.3-i*.7)*Math.sin(o*2.9+i*1.3),l=Math.sin(s*5.8-o*4.2+i*2.1)*.08,c=.88+a*.22+l,h=r<-.35?-.35+(r+.35)*.3:r;e.setXYZ(n,s*c,h*c*.76,o*c)}return t.computeVertexNormals(),t}function ey(i,t,e){const n=Bn(3032026),s=[],r={value:0},o=new hr;o.scale.setScalar(420),i.add(o);const a=o.material.uniforms;a.turbidity.value=2.5,a.rayleigh.value=2.4,a.mieCoefficient.value=.0032,a.mieDirectionalG.value=.92;const l=14.5,c=154,h=Bt.degToRad(90-l),u=Bt.degToRad(c),d=new P().setFromSphericalCoords(1,h,u).normalize(),f={value:d.clone()};a.sunPosition.value.copy(d),i.fog=new ur("#c2dcd8",.0068);const m=new fl(t);m.compileEquirectangularShader();const v=new bo,g=new hr;g.scale.setScalar(100),g.material.uniforms.turbidity.value=2.5,g.material.uniforms.rayleigh.value=2.4,g.material.uniforms.mieCoefficient.value=.0032,g.material.uniforms.mieDirectionalG.value=.92,g.material.uniforms.sunPosition.value.copy(d),v.add(g);const p=new pn(50,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),_=new Ve({color:"#1f3b19",side:ke});v.add(new st(p,_));const y=m.fromScene(v,.03);i.environment=y.texture,i.environmentIntensity=.52,p.dispose(),_.dispose(),g.geometry.dispose(),g.material.dispose(),m.dispose();const x=new Ze({uniforms:{uTime:r,uSunDir:{value:d.clone()}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:ke,fog:!1,toneMapped:!0}),T=new st(new pn(280,32,18),x);i.add(T);const E=new Ze({uniforms:{uColorCore:{value:new Nt("#fff9e4")},uColorHalo:{value:new Nt("#ffc46b")}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:je,fog:!1}),b=new st(new Le(132,132),E);b.position.copy(d).multiplyScalar(255),b.lookAt(0,0,0),i.add(b);const C=new gi("#ffdb96",5.4);C.position.copy(d).multiplyScalar(68),C.castShadow=!0,C.shadow.mapSize.set(2048,2048),C.shadow.camera.near=12,C.shadow.camera.far=148;const S=32;C.shadow.camera.left=-S,C.shadow.camera.right=S,C.shadow.camera.top=S,C.shadow.camera.bottom=-S,C.shadow.bias=-38e-5,C.shadow.normalBias=.032,C.shadow.radius=2.4,i.add(C);const w=new kl("#78c8f0","#234219",.94);i.add(w);const L=new gi("#7ccad2",.48);L.position.set(-d.x*40,18,-d.z*40),i.add(L);const B=new Le(Mo,Mo,Ah,Ah);B.rotateX(-Math.PI/2);const N=B.attributes.position,G=B.attributes.uv,W=new Float32Array(N.count*2);for(let V=0;V<N.count;V++){const wt=N.getX(V),$=N.getZ(V);N.setY(V,xe(wt,$)),W[V*2]=G.getX(V)*42,W[V*2+1]=G.getY(V)*42}B.setAttribute("uv1",new we(W,2)),B.computeVertexNormals();const X=new te({map:e.terrainAlbedo,roughnessMap:e.terrainRoughness,normalMap:e.terrainDetailNormal,normalScale:new it(.55,.55),roughness:.96,metalness:0,envMapIntensity:.45}),K=new st(B,X);K.receiveShadow=!0,i.add(K);const q=new Ze({uniforms:{uTime:r,uSunDir:{value:d.clone()},uFogColor:{value:new Nt("#c2dcd8")},uFogDensity:{value:.0068}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,toneMapped:!0}),lt=new st(new Le(360,360,48,48),q);lt.rotation.x=-Math.PI/2,lt.position.y=di,lt.renderOrder=2,i.add(lt);const mt=new te({map:e.palmBarkMap,bumpMap:e.palmBarkBump,bumpScale:.09,roughness:.92,metalness:0,envMapIntensity:.4}),pt=new te({map:e.hardwoodBarkMap,bumpMap:e.hardwoodBarkBump,bumpScale:.11,roughness:.94,metalness:0,envMapIntensity:.38}),Et=new te({map:e.palmFrondMap,alphaTest:.36,side:ye,roughness:.62,metalness:0,envMapIntensity:.36});Li(Et,r,.24,1.35,!0,"palm_frond",f,.62);const Yt=new te({map:e.canopyClusterMap,alphaTest:.4,side:ye,roughness:.66,metalness:0,envMapIntensity:.32});Li(Yt,r,.14,1.15,!1,"canopy",f,.45);const z=new te({map:e.fernFrondMap,alphaTest:.35,side:ye,roughness:.62,metalness:0,envMapIntensity:.34});Li(z,r,.075,1.7,!0,"fern",f,.48);const j=new te({map:e.monsteraLeafMap,alphaTest:.42,side:ye,roughness:.5,metalness:0,envMapIntensity:.42});Li(j,r,.06,1.45,!0,"monstera",f,.42);const et=new te({map:e.hibiscusBushMap,alphaTest:.38,side:ye,roughness:.6,metalness:0,envMapIntensity:.36});Li(et,r,.07,1.55,!0,"hib_flower",f,.36);const Q=new te({map:e.hibiscusPlainMap,alphaTest:.38,side:ye,roughness:.6,metalness:0,envMapIntensity:.36});Li(Q,r,.07,1.55,!0,"hib_plain",f,.36);const yt=new te({map:e.rockMap,bumpMap:e.rockBump,bumpScale:.08,roughness:.78,metalness:.02}),Rt=new te({color:"#345225",roughness:.85}),Lt=new te({color:"#6b5328",roughness:.52}),$t=new te({color:"#6d8a2a",roughness:.36}),rt=new te({color:"#d9b478",roughness:.65}),ot=Nh(4.2,1.62,1),R=Nh(3.45,1.45,.72),vt=new pn(.15,10,8);vt.scale(.88,1.15,.88);const ht=Qx(),At=$x(1.08,.44,8),xt=Jx(),qt=Kx(),Mt=[ya(1.1),ya(4.7),ya(9.3)],D=(V,wt,$,M,I,O,F)=>{const U=xe(V,wt)-.55,Y=Math.cos(I),J=Math.sin(I),ft=[new P(-Y*.14,-.35,-J*.14),new P(Y*M*.34,$*.28,J*M*.34),new P(Y*M*.82,$*.66,J*M*.82),new P(Y*M,$,J*M)],at=xn(ft,14,9,.24,.125,.2,$*.55),Tt=new ue;Tt.position.set(V,U,wt);const Vt=new st(at,mt);Vt.castShadow=O,Vt.receiveShadow=!0,Tt.add(Vt);const zt=ft[3],Zt=new ue;Zt.position.copy(zt),Tt.add(Zt);const Wt=5+Math.floor(n()*3);for(let bt=0;bt<Wt;bt++){const ce=bt/Wt*Math.PI*2+n()*.4,Xt=new st(vt,bt%2===0?$t:Lt);Xt.position.set(Math.cos(ce)*.2,-.22-bt%2*.08,Math.sin(ce)*.2),Zt.add(Xt)}const ee=8,ne=Math.max(.75,Math.min(1.22,$/10.5));for(let bt=0;bt<ee;bt++){const ce=bt/ee*Math.PI*2+(n()-.5)*.25,Xt=new st(ot,Et);Xt.rotation.y=ce,Xt.rotation.x=.08+n()*.22,Xt.rotation.z=(n()-.5)*.16,Xt.scale.setScalar(ne*(.9+n()*.22)),Xt.castShadow=O,Xt.receiveShadow=!0,Zt.add(Xt)}const Qt=5;for(let bt=0;bt<Qt;bt++){const ce=bt/Qt*Math.PI*2+.35+(n()-.5)*.22,Xt=new st(R,Et);Xt.rotation.y=ce,Xt.rotation.x=-.34-n()*.22,Xt.scale.setScalar(ne*(.78+n()*.18)),Xt.castShadow=O,Zt.add(Xt)}i.add(Tt),F&&s.push({x:V,z:wt,radius:.48})},A=(V,wt,$,M,I,O)=>{const F=xe(V,wt)-.68,U=new ue;U.position.set(V,F,wt);const Y=(n()-.5)*1.1,J=(n()-.5)*1.1,ft=[new P(0,0,0),new P(Y*.35,$*.36,J*.35),new P(Y,$*.68,J)],at=new st(xn(ft,10,9,M,M*.54,M*.65,2.8),pt);at.castShadow=I,at.receiveShadow=!0,U.add(at);const Tt=ft[2],Vt=4+($>8.5?1:0);for(let Wt=0;Wt<Vt;Wt++){const ee=Wt/Vt*Math.PI*2+n()*.45,ne=$*(.36+n()*.2),Qt=$*(.94+n()*.22),bt=new P(Tt.x+Math.cos(ee)*ne*.55,Bt.lerp(Tt.y,Qt,.58),Tt.z+Math.sin(ee)*ne*.55),ce=new P(Tt.x+Math.cos(ee)*ne,Qt,Tt.z+Math.sin(ee)*ne),Xt=new st(xn([Tt,bt,ce],7,6,M*.42,M*.14,0,2),pt);Xt.castShadow=I,U.add(Xt);const Te=new st(ht,Yt);Te.position.copy(ce),Te.position.y+=.25;const gn=$/8*(1.05+n()*.35);if(Te.scale.set(gn*1.18,gn*.85,gn*1.18),Te.rotation.y=n()*Math.PI*2,Te.castShadow=I,Te.receiveShadow=!0,U.add(Te),I&&n()>.45){const Ue=bt.x+(n()-.5)*.5,kn=bt.z+(n()-.5)*.5,Se=2.2+n()*2.8,rn=[new P(Ue,bt.y,kn),new P(Ue+(n()-.5)*.24,bt.y-Se*.5,kn+(n()-.5)*.24),new P(Ue+(n()-.5)*.32,Math.max(1.2,bt.y-Se),kn+(n()-.5)*.32)],on=new st(new Wi(new Vi(rn),8,.022,4,!1),Rt);U.add(on)}}const zt=new st(ht,Yt);zt.position.set(Tt.x,$*1.08,Tt.z);const Zt=$/8*1.35;zt.scale.set(Zt*1.22,Zt*.9,Zt*1.22),zt.rotation.y=n()*Math.PI*2,zt.castShadow=I,U.add(zt),i.add(U),O&&s.push({x:V,z:wt,radius:M*1.28+.16})},H=(V,wt,$,M,I,O)=>{const F=new dn(.11,.03,.028,10,1,!1,0,Math.PI*1.25),U=new st(F,rt);U.position.set(wt,$,M),U.rotation.y=I,U.scale.setScalar(O),V.add(U)};{const V=In[0],wt=xe(V.x,V.z),$=new ue;$.position.set(V.x,wt,V.z);const M=Math.sin(V.openAngle),I=Math.cos(V.openAngle),O=Math.atan2(I,M),F=new st(Mt[0],yt);F.position.set(-M*1.35,.32,-I*1.35),F.scale.set(1.15,.78,.96),F.rotation.y=.8,F.castShadow=!0,F.receiveShadow=!0,$.add(F),s.push({x:V.x-M*1.35,z:V.z-I*1.35,radius:.92});const U=5;for(let J=0;J<U;J++){const ft=J/(U-1),at=O+Math.PI*.35+ft*Math.PI*1.3,Tt=.84+J%2*.14,Vt=new st(qt,J%2===0?et:Q);Vt.position.set(Math.cos(at)*Tt,-.06,Math.sin(at)*Tt),Vt.scale.setScalar(.86+J%2*.18),Vt.rotation.y=at,Vt.castShadow=!0,Vt.receiveShadow=!0,$.add(Vt)}for(let J=0;J<6;J++){const ft=O+(J<2?J===0?.56:-.56:Math.PI*.45+(J-2)/3*Math.PI*1.1),at=J<2?.72:.68,Tt=new st(At,z);Tt.position.set(Math.cos(ft)*at,0,Math.sin(ft)*at),Tt.scale.setScalar(J<2?.64:.85),Tt.rotation.y=ft+.4,Tt.receiveShadow=!0,$.add(Tt)}const Y=new st(new pn(.45,14,8),pt);Y.scale.set(1.15,.28,1.05),Y.position.set(0,.02,0),Y.receiveShadow=!0,$.add(Y),i.add($)}{const V=In[1],wt=Math.sin(V.openAngle),$=Math.cos(V.openAngle),M=V.x-wt*1.28,I=V.z-$*1.28,O=xe(M,I),F=xe(V.x,V.z),U=new ue;U.position.set(M,O-.15,I);const Y=10.6,J=[new P(0,0,0),new P(-.2,Y*.35,.15),new P(.15,Y*.68,-.1)],ft=new st(xn(J,12,12,1.08,.68,.55,3.2),pt);ft.castShadow=!0,ft.receiveShadow=!0,U.add(ft);const at=Math.atan2($,wt),Tt=[at-.48,at+.48,at+1.48,at+2.45,at-2.48,at-1.5];for(let Wt=0;Wt<Tt.length;Wt++){const ee=Tt[Wt],ne=Wt<2?2.55:2.95,Qt=Wt<2?2.55:2.3,bt=[new P(Math.cos(ee)*.55,Qt,Math.sin(ee)*.55),new P(Math.cos(ee)*ne*.58,Qt*.42,Math.sin(ee)*ne*.58),new P(Math.cos(ee)*ne,-.1,Math.sin(ee)*ne)],ce=xn(bt,10,7,.36,.14,.08,2.2),Xt=new st(ce,pt);Xt.castShadow=!0,Xt.receiveShadow=!0,U.add(Xt)}const Vt=new st(Mt[1],pt);Vt.position.set(V.x-M,F-(O-.15)+.08,V.z-I),Vt.scale.set(.56,.24,.52),Vt.receiveShadow=!0,U.add(Vt);for(const Wt of[-1,1]){const ee=at+Wt*.62,ne=new st(At,z);ne.position.set(Math.cos(ee)*1.92,.14,Math.sin(ee)*1.92),ne.scale.setScalar(.86),U.add(ne),H(U,Math.cos(at+Wt*.4)*1.05,1.15+Wt*.18,Math.sin(at+Wt*.4)*1.05,at,1.25)}const zt=J[2];for(let Wt=0;Wt<6;Wt++){const ee=Wt/6*Math.PI*2+.2,ne=4.9+Wt%2*1.2,Qt=[zt,new P(zt.x+Math.cos(ee)*ne*.55,Y*.88,zt.z+Math.sin(ee)*ne*.55),new P(zt.x+Math.cos(ee)*ne,Y*1.05+Wt%2*.7,zt.z+Math.sin(ee)*ne)],bt=new st(xn(Qt,8,7,.36,.12,0,2.5),pt);bt.castShadow=!0,U.add(bt);const ce=new st(ht,Yt);ce.position.copy(Qt[2]),ce.scale.set(2.15,1.35,2.15),ce.rotation.y=ee,ce.castShadow=!0,U.add(ce);const Xt=Qt[1].x*1.1,Te=Qt[1].z*1.1,gn=[new P(Xt,Qt[1].y,Te),new P(Xt+Math.cos(ee+1)*.25,Qt[1].y*.48,Te+Math.sin(ee+1)*.25),new P(Xt,Math.abs(Math.atan2(Te,Xt)-at)<.8?2.4:0,Te)],Ue=new st(new Wi(new Vi(gn),10,.036,5,!1),Rt);U.add(Ue)}const Zt=new st(ht,Yt);Zt.position.set(0,Y*1.14,0),Zt.scale.set(2.55,1.5,2.55),Zt.castShadow=!0,U.add(Zt),i.add(U),s.push({x:M,z:I,radius:1.08})}{const V=In[2],wt=xe(V.x,V.z),$=new ue;$.position.set(V.x,wt,V.z);const M=Math.sin(V.openAngle),I=Math.cos(V.openAngle),O=Math.atan2(I,M),F=new st(Mt[2],yt);F.position.set(-M*1.18,.26,-I*1.18),F.scale.set(1.05,.68,.92),F.castShadow=!0,F.receiveShadow=!0,$.add(F),s.push({x:V.x-M*1.18,z:V.z-I*1.18,radius:.86});for(let U=0;U<6;U++){const Y=U/5,J=O+Math.PI*.34+Y*Math.PI*1.32,ft=.72+U%2*.18,at=new st(xt,j);at.position.set(Math.cos(J)*ft,-.04,Math.sin(J)*ft),at.scale.setScalar(.95+U%2*.22),at.rotation.y=J,at.castShadow=!0,at.receiveShadow=!0,$.add(at)}for(const U of[-1,1]){const Y=O+U*.58,J=new st(At,z);J.position.set(Math.cos(Y)*.78,0,Math.sin(Y)*.78),J.scale.setScalar(.68),$.add(J)}i.add($)}{const V=In[3],wt=xe(V.x,V.z),$=new ue;$.position.set(V.x,wt,V.z);const M=[new P(.08,-.22,-.08),new P(.04,.65,-.04),new P(0,1.48,0)],I=new st(xn(M,10,10,.5,.44,.36,2),pt);I.castShadow=!0,I.receiveShadow=!0,$.add(I);const O=new st(Mt[0],pt);O.position.set(0,1.42,0),O.scale.set(.46,.18,.46),O.castShadow=!0,O.receiveShadow=!0,$.add(O);const F=Math.atan2(Math.cos(V.openAngle),Math.sin(V.openAngle)),U=[F+1.12,F-1.12,F+Math.PI];for(let ft=0;ft<U.length;ft++){const at=U[ft],Tt=2.8+ft*.5,Vt=6.6+(ft===2?1.1:.2),zt=[new P(Math.cos(at)*.22,1.38,Math.sin(at)*.22),new P(Math.cos(at)*.95,2.8,Math.sin(at)*.95),new P(Math.cos(at)*Tt*.72,4.9,Math.sin(at)*Tt*.72),new P(Math.cos(at)*Tt,Vt,Math.sin(at)*Tt)],Zt=new st(xn(zt,12,8,.28,.1,0,2.6),pt);Zt.castShadow=!0,Zt.receiveShadow=!0,$.add(Zt);const Wt=new st(ht,Yt);Wt.position.copy(zt[3]),Wt.scale.set(1.85,1.25,1.85),Wt.rotation.y=at,Wt.castShadow=!0,$.add(Wt)}const Y=new st(At,z);Y.position.set(Math.cos(F+Math.PI)*.42,1.48,Math.sin(F+Math.PI)*.42),Y.scale.setScalar(.46),Y.rotation.z=.28,$.add(Y),H($,Math.cos(F+.8)*.46,.72,Math.sin(F+.8)*.46,F,1),H($,Math.cos(F-.7)*.42,1.08,Math.sin(F-.7)*.42,F+1,.82);const J=new st(At,z);J.position.set(-.62,0,.55),J.scale.setScalar(.8),$.add(J),i.add($),s.push({x:V.x,z:V.z,radius:.68})}{const V=In[4],wt=xe(V.x,V.z),$=new ue;$.position.set(V.x,wt,V.z);const M=new st(xn([new P(0,-.25,0),new P(0,.45,0),new P(0,.92,0)],6,10,.74,.64,.38,1.4),pt);M.castShadow=!0,M.receiveShadow=!0,$.add(M);for(const Y of[-1,1]){const J=[new P(Y*.44,.78,-.05),new P(Y*.58,1.55,-.08),new P(Y*.46,2.75,-.14),new P(Y*1.45,5.4,-.35+Y*.5),new P(Y*2.65,7.6,-.6+Y*.9)],ft=new st(xn(J,14,8,.27,.11,.08,3),pt);ft.castShadow=!0,ft.receiveShadow=!0,$.add(ft);const at=new st(ht,Yt);at.position.copy(J[4]),at.scale.set(2.05,1.35,2.05),at.rotation.y=Y*1.2,at.castShadow=!0,$.add(at)}const I=new st(xn([new P(0,.75,-.44),new P(0,1.68,-.48),new P(0,2.6,-.28)],8,8,.34,.22,0,1.5),pt);I.scale.set(1.55,1,.65),I.castShadow=!0,I.receiveShadow=!0,$.add(I);const O=new st(Mt[1],pt);O.position.set(0,.85,.04),O.scale.set(.42,.12,.36),O.receiveShadow=!0,$.add(O),H($,-.64,1.28,.14,.3,1.15),H($,.62,1.48,.1,-.4,.95);const F=new st(At,z);F.position.set(0,2.38,-.18),F.scale.setScalar(.55),F.rotation.x=.45,$.add(F);const U=new st(ht,Yt);U.position.set(0,8.2,-.4),U.scale.set(2.2,1.3,2.2),U.castShadow=!0,$.add(U),i.add($),s.push({x:V.x,z:V.z-.18,radius:.85})}const tt=[[-5.8,7.8,10.6,2.8,.25],[6.8,9.6,11.2,3,2.65],[-9.2,-1.8,12,3.2,-.35],[6.6,-4.4,11.8,2.6,2.05],[13,-2.2,10.4,2.9,2.8],[-6.6,-14.2,13,3.1,.72],[7.2,-15.6,12.4,2.8,2.25],[-15.2,1.6,12.5,3.4,-.15],[-14.8,10.6,10.9,2.7,.4],[15.2,8.6,11.8,3.2,2.45],[-3.6,16.4,10.5,2.4,-1.1],[11.4,14.8,12.1,3.3,2.1]];for(const[V,wt,$,M,I]of tt)D(V,wt,$,M,I,!0,!0);const ut=tt.map(([V,wt])=>[V,wt]);for(let V=0;V<30;V++){const wt=V/30*Math.PI*2+(n()-.5)*.2,$=19.5+n()*21,M=Math.cos(wt)*$,I=Math.sin(wt)*$;if(xe(M,I)<.35||Kr(M,I)<4||Math.hypot(M-$n,I-Jn)<5||Lh(M,I)<1.2||ut.some(([U,Y])=>Math.hypot(U-M,Y-I)<3.5))continue;ut.push([M,I]);const F=Math.atan2(-I,-M)+(n()-.5)*.9;D(M,I,9.8+n()*5.6,2.2+n()*2.4,F,$<25,$<25)}const nt=[[-16.2,-5.2,9.6,.58],[-15.8,-14.2,10.8,.64],[-10.4,-19.2,10.2,.6],[15.4,-13.4,9.8,.58],[16.8,-4.6,9.2,.52],[16.6,2.4,9.5,.56],[-16.4,7.6,9.4,.55],[-10.4,15.8,9,.52]];for(const[V,wt,$,M]of nt)A(V,wt,$,M,!0,!0),ut.push([V,wt]);for(let V=0;V<32;V++){const wt=V/32*Math.PI*2+(n()-.5)*.14,$=Math.atan2(Math.cos(wt),Math.sin(wt));if(Math.abs($-.34)<.38||Math.abs($-2.65)<.52||Math.abs($+2.95)<.32)continue;const M=25.5+n()*19,I=Math.cos(wt)*M,O=Math.sin(wt)*M,F=xe(I,O);F<.6||F>16||A(I,O,8.5+n()*4.4,.52+n()*.24,!1,!1)}const Ht=new dn(.56,.64,.24,10),St=Ht.attributes.position;for(let V=0;V<St.count;V++){const wt=St.getX(V),$=St.getZ(V),M=.88+.16*Math.sin(Math.atan2($,wt)*3+.5);St.setX(V,wt*M),St.setZ(V,$*M)}Ht.computeVertexNormals();for(let V=0;V<Dh.length;V++){const[wt,$]=Dh[V],M=new st(Ht,yt),I=xe(wt,$);M.position.set(wt,Math.max(di-.01,I+.05),$),M.scale.set(.88+V%2*.18,1,.78+(V+1)%2*.18),M.rotation.y=V*.9,M.castShadow=!0,M.receiveShadow=!0,i.add(M)}{const $=xe(-6.2,-2.2),M=[new P(-1.8,.18,-.6),new P(0,.28,0),new P(1.9,.12,.45)],I=new ue;I.position.set(-6.2,$-.08,-2.2);const O=new st(xn(M,10,9,.34,.22,.06,2.8),pt);O.castShadow=!0,O.receiveShadow=!0,I.add(O),H(I,-.3,.44,.24,.2,1),H(I,.15,.42,.26,-.1,.78),i.add(I),s.push({x:-6.2,z:-2.2,radius:.72})}{const V=In[1],wt=V.x+1.55,$=V.z+2.35,M=new st(qt,Q);M.position.set(wt,xe(wt,$)-.14,$),M.scale.setScalar(.82),M.rotation.y=.6,M.castShadow=!0,M.receiveShadow=!0,i.add(M)}const Ft=[],Gt=new Ie,gt=new P(0,1,0),Ut=new P,jt=new zn;for(let V=0;V<82;V++){const wt=V<38;let $=0,M=0;if(wt){M=-22+n()*44;const F=n()>.5?1:-1,U=1.9+Ae(10,36,M)*4.4;if($=4.2+Math.sin(M*.095+.35)*2.2+Math.cos(M*.045)*.9+F*(U*(.72+n()*.68)),Math.abs(M-4.6)<2.2)continue}else{const F=n()*Math.PI*2,U=6.5+n()*22;if($=Math.cos(F)*U,M=Math.sin(F)*U,xs($,M)>.2)continue}if(Kr($,M)<2.2||Math.hypot($-$n,M-Jn)<4.2)continue;const I=xe($,M),O=wt?.28+n()*.55:.45+n()*1.15;Gt.position.set($,I+O*.02,M),Gt.rotation.set((n()-.5)*.4,n()*Math.PI*2,(n()-.5)*.4),Gt.scale.set(O*(.85+n()*.45),O*(.58+n()*.42),O*(.82+n()*.42)),Gt.updateMatrix(),Ft.push({geoIdx:V%3,mat:Gt.matrix.clone()}),O>.85&&Math.hypot($,M)<24&&s.push({x:$,z:M,radius:O*.72})}for(let V=0;V<3;V++){const wt=Ft.filter(M=>M.geoIdx===V);if(wt.length===0)continue;const $=new Ko(Mt[V],yt,wt.length);$.castShadow=!0,$.receiveShadow=!0;for(let M=0;M<wt.length;M++)$.setMatrixAt(M,wt[M].mat);$.instanceMatrix.needsUpdate=!0,i.add($)}const Kt=[],kt=[],ae=[],ie=[];for(let V=0;V<410;V++){const wt=n()*Math.PI*2,$=Math.pow(n(),.72)*28,M=Math.cos(wt)*$,I=Math.sin(wt)*$,O=xe(M,I);if(O<di+.22||xs(M,I)>.22||Kr(M,I)<2||Math.hypot(M-$n,I-Jn)<3.6)continue;const F=Lh(M,I)<2.8;if(Sl(M,I,Ut),Ut.y<.88)continue;const U=-.1-(1-Ut.y)*1.1;Gt.position.set(M,O+U,I),jt.setFromUnitVectors(gt,Ut),Gt.quaternion.copy(jt),Gt.rotateY(n()*Math.PI*2);const Y=n();if(F&&Y<.54){const J=.72+n()*.56;Gt.scale.setScalar(J),Gt.updateMatrix(),kt.push(Gt.matrix.clone())}else if(Y<.6){const J=.65+n()*.74;Gt.scale.setScalar(J),Gt.updateMatrix(),Kt.push(Gt.matrix.clone())}else if(Y<.78){const J=.68+n()*.52;Gt.scale.setScalar(J),Gt.updateMatrix(),kt.push(Gt.matrix.clone())}else if(Y<.9&&$>7.5){const J=.78+n()*.55;Gt.scale.setScalar(J),Gt.updateMatrix(),ie.push(Gt.matrix.clone())}else if($>7){const J=.76+n()*.5;Gt.scale.setScalar(J),Gt.updateMatrix(),ae.push(Gt.matrix.clone())}}const me=(V,wt,$,M)=>{if($.length===0)return;const I=new Ko(V,wt,$.length);I.castShadow=M,I.receiveShadow=!0;const O=new Nt;for(let F=0;F<$.length;F++){I.setMatrixAt(F,$[F]);const U=.8+n()*.3;O.setRGB(U*(.94+n()*.12),U,U*(.88+n()*.1)),I.setColorAt(F,O)}I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0),i.add(I)};me(At,z,Kt,!1),me(xt,j,kt,!0),me(qt,et,ae,!0),me(qt,Q,ie,!0);const k=ty(),Ct=new te({vertexColors:!0,roughness:.64,metalness:0,envMapIntensity:.35,side:ye});Li(Ct,r,.135,2.05,!1,"grass_tuft",f,.58);const Z=[],ct=[],It=6500;let Dt=0;for(;Z.length<It&&Dt<It*3;){Dt++;const V=n()*Math.PI*2,wt=Math.pow(n(),.58)*28.5,$=Math.cos(V)*wt,M=Math.sin(V)*wt,I=xe($,M);if(I<di+.14||mr($,M)>.32||xs($,M)>.42||Kr($,M)<.82||(Sl($,M,Ut),Ut.y<.82))continue;const O=1-Ae(.14,.42,xs($,M)),F=(.52+n()*.96)*(.42+.58*O),U=.85+n()*.68;Gt.position.set($,I-.02,M),jt.setFromUnitVectors(gt,Ut),Gt.quaternion.copy(jt),Gt.rotateY(n()*Math.PI*2),Gt.scale.set(U,F,U),Gt.updateMatrix(),Z.push(Gt.matrix.clone());const Y=n(),J=.72+n()*.42;ct.push(new Nt(J*Bt.lerp(.84,1.18,Y),J*Bt.lerp(.92,1.08,Y),J*Bt.lerp(.74,.88,Y)))}const Jt=new Ko(k,Ct,Z.length);Jt.receiveShadow=!0,Jt.castShadow=!1;for(let V=0;V<Z.length;V++)Jt.setMatrixAt(V,Z[V]),Jt.setColorAt(V,ct[V]);Jt.instanceMatrix.needsUpdate=!0,Jt.instanceColor&&(Jt.instanceColor.needsUpdate=!0),i.add(Jt);const be=new Ze({uniforms:{uTime:r,uColor:{value:new Nt("#ffdf94")}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:je,side:ye}),Oe=[[-2.4,3.8,1.7,4.6],[4.4,1.6,1.5,4.2],[-8.6,-5.8,1.4,3.9],[8.2,-9.8,1.2,3.2],[-1.1,-13.6,1.4,3.8],[-9.2,4.2,1.2,3.3],[1.6,-2.2,1.9,5.2]],ge=new P(0,1,0),cn=new zn().setFromUnitVectors(ge,d);for(const[V,wt,$,M]of Oe){const O=new dn($,M,26,18,1,!0),F=new st(O,be),U=xe(V,wt);F.quaternion.copy(cn),F.position.set(V,U-.5,wt).addScaledVector(d,26*.48),F.renderOrder=3,i.add(F)}const sn=280,Mi=new Float32Array(sn*3),Sn=new Float32Array(sn*4);for(let V=0;V<sn;V++){const wt=n()*Math.PI*2,$=Math.pow(n(),.65)*24,M=Math.cos(wt)*$,I=Math.sin(wt)*$,O=xe(M,I)+.5+n()*6.5;Mi[V*3]=M,Mi[V*3+1]=O,Mi[V*3+2]=I,Sn[V*4]=M,Sn[V*4+1]=O,Sn[V*4+2]=I,Sn[V*4+3]=n()*Math.PI*2}const wn=new de;wn.setAttribute("position",new we(Mi,3));const Is=new Gi({color:"#fff2c2",map:e.softMoteMap,size:.14,transparent:!0,opacity:.64,depthWrite:!1,blending:je}),vr=new Ps(wn,Is);i.add(vr);const Us=[],Ln=new Rn;Ln.moveTo(0,0),Ln.bezierCurveTo(.05,.08,.11,.07,.09,.01),Ln.bezierCurveTo(.1,-.04,.05,-.07,0,-.02),Ln.closePath();const Zi=new fr(Ln);Zi.rotateX(-Math.PI/2);const Si=Zi.clone();Si.scale(-1,1,1);const Ns=["#3ad0ff","#ffbe3d","#4ce3c4","#ff7b54","#58b4ff","#ffd966"];for(let V=0;V<6;V++){const wt=new te({color:Ns[V],emissive:Ns[V],emissiveIntensity:.25,roughness:.3,side:ye}),$=new ue,M=new st(Si,wt),I=new st(Zi,wt);$.add(M,I),i.add($);const O=(V-2.5)*4.2,F=Math.sin(V*1.9)*8.5;Us.push({group:$,leftWing:M,rightWing:I,centerX:O,centerZ:F,baseY:Math.max(1.2,xe(O,F)+1.35+V%3*.4),radiusX:2.2+V%3*1.2,radiusZ:1.8+(V+1)%3*1.1,speed:.34+V%3*.09,phase:V*1.4,flapSpeed:12.5+V%3*2.2})}const Fs=[],$i=new Le(.95,.24);$i.rotateX(-Math.PI/2),$i.translate(.475,0,0);const xr=$i.clone();xr.scale(-1,1,1);const yr=new Ve({color:"#1b2c2d",side:ye});for(let V=0;V<5;V++){const wt=new ue,$=new st(xr,yr),M=new st($i,yr);wt.add($,M),i.add(wt),Fs.push({group:wt,leftWing:$,rightWing:M,centerX:-6+V%2*16,centerZ:-38-V%3*10,altitude:27+V*3.2,radius:14+V*3.5,speed:.14+V*.025,phase:V*1.35})}return{sunDirection:d,colliders:s,envRenderTarget:y,update(V,wt){r.value=V;const $=wn.attributes.position;for(let M=0;M<sn;M++){const I=Sn[M*4],O=Sn[M*4+1],F=Sn[M*4+2],U=Sn[M*4+3],Y=I+Math.sin(V*.32+U)*.85,J=O+Math.sin(V*.48+U*1.7)*.42,ft=F+Math.cos(V*.27+U*1.3)*.85;$.setXYZ(M,Y,J,ft)}$.needsUpdate=!0;for(const M of Us){const I=V*M.speed+M.phase,O=M.centerX+Math.sin(I)*M.radiusX,F=M.centerZ+Math.sin(I*2)*.5*M.radiusZ,U=M.baseY+Math.sin(I*3.4)*.36,Y=Math.cos(I)*M.radiusX,J=Math.cos(I*2)*M.radiusZ;M.group.position.set(O,U,F),M.group.rotation.y=Math.atan2(Y,J);const ft=Math.sin(V*M.flapSpeed+M.phase)*.95;M.leftWing.rotation.z=-ft,M.rightWing.rotation.z=ft}for(const M of Fs){const I=V*M.speed+M.phase,O=M.centerX+Math.cos(I)*M.radius,F=M.centerZ+Math.sin(I)*M.radius,U=M.altitude+Math.sin(I*2.1)*1.4;M.group.position.set(O,U,F),M.group.rotation.y=-I;const Y=Math.sin(V*2.8+M.phase*3)*.28+.12;M.leftWing.rotation.z=-Y,M.rightWing.rotation.z=Y}}}}function Ro(i,t,e,n,s=6){const r=new Le(i,t,2,s);r.translate(0,t*.5,0);const o=r.attributes.position;for(let a=0;a<o.count;a++){const l=o.getX(a),c=o.getY(a),h=Math.max(0,Math.min(1,c/t)),u=Math.sin(Math.pow(h,.62)*Math.PI*.94)+.14*(1-h),d=l*u,f=Math.abs(l/(i*.5||1))*n*(1-h*.4),m=e*h*h+f,v=c*(1-.16*e*h*h);o.setXYZ(a,d,v,m)}return r.computeVertexNormals(),r}function ny(i){const t=new ue,e=[new it(.001,0),new it(.014,.04),new it(.032,.13),new it(.052,.24),new it(.068,.34),new it(.072,.4),new it(.056,.43),new it(.001,.44)],n=new dr(e,20),s=n.attributes.position;for(let d=0;d<s.count;d++){const f=s.getX(d),m=s.getY(d),v=s.getZ(d),g=m/.44,p=Math.sin(g*Math.PI)*.018,_=1+Math.sin(g*42)*.025;s.setXYZ(d,f*_+p,m,v*_)}n.computeVertexNormals();const r=new pr({map:i.carrotSkin,roughness:.36,metalness:0,clearcoat:.28,clearcoatRoughness:.32,emissive:new Nt("#ff8c2b"),emissiveIntensity:.05}),o=new st(n,r);o.castShadow=!0,o.receiveShadow=!0,t.add(o);const a=new st(n,r);a.scale.set(.76,.78,.76),a.position.set(.09,.02,.05),a.rotation.set(.18,.5,-.32),a.castShadow=!0,t.add(a);const l=new te({color:"#2f8a2c",roughness:.52,side:ye,emissive:new Nt("#47a832"),emissiveIntensity:.03}),c=Ro(.085,.28,.14,.015),h=new ue;h.position.set(0,.425,0);for(let d=0;d<8;d++){const f=d/8*Math.PI*2+d%2*.22,m=new st(c,l);m.rotation.y=f,m.rotation.x=.28+d%3*.14,m.scale.setScalar(.82+d%2*.24),h.add(m)}t.add(h);const u=h.clone();return u.scale.setScalar(.66),u.position.set(.18,.33,.1),u.rotation.set(.18,.5,-.32),t.add(u),t.rotation.set(.55,.25,-.45),{group:t,emissiveTargets:[r]}}function iy(i){const t=new ue,e=new pn(.245,40,26),n=e.attributes.position;for(let m=0;m<n.count;m++){const v=n.getX(m),g=n.getY(m),p=n.getZ(m),_=Math.atan2(p,v),x=Math.hypot(v,p)/.245,T=1+.095*Math.cos(_*12)*Math.pow(x,.85);let E=g*.72;const b=Math.exp(-x*x*7.5)*.048;E>0?E-=b:E+=b*.7,n.setXYZ(m,v*T,E+.16,p*T)}e.computeVertexNormals();const s=new pr({map:i.pumpkinSkin,roughness:.34,metalness:0,clearcoat:.32,clearcoatRoughness:.36,emissive:new Nt("#f0951f"),emissiveIntensity:.06}),r=new st(e,s);r.castShadow=!0,r.receiveShadow=!0,t.add(r);const o=new Vi([new P(0,.27,0),new P(.012,.34,.01),new P(.042,.39,.025),new P(.082,.41,.015)]),a=new Wi(o,12,.024,8,!1),l=a.attributes.position;for(let m=0;m<l.count;m++){const v=l.getY(m);if(v<.31){const g=1+(.31-v)*14;l.setX(m,l.getX(m)*g),l.setZ(m,l.getZ(m)*g)}}a.computeVertexNormals();const c=new te({color:"#4e542a",roughness:.88}),h=new st(a,c);h.castShadow=!0,t.add(h);const u=[];for(let m=0;m<=18;m++){const v=m/18,g=v*Math.PI*3.8,p=.02+v*.028;u.push(new P(-.02-v*.14+Math.cos(g)*p,.31+Math.sin(v*Math.PI)*.055,.02+Math.sin(g)*p))}const d=new Wi(new Vi(u),18,.0045,5,!1),f=new te({color:"#458a2d",roughness:.55});return t.add(new st(d,f)),{group:t,emissiveTargets:[s]}}function sy(i){const t=new ue,e=[new it(.001,-.14),new it(.008,-.06),new it(.024,0),new it(.088,.045),new it(.145,.115),new it(.158,.185),new it(.136,.25),new it(.072,.288),new it(.001,.296)],n=new dr(e,28),s=n.attributes.position;for(let c=0;c<s.count;c++){const h=s.getX(c),u=s.getY(c),d=s.getZ(c),f=Math.atan2(d,h),m=1+Math.sin(f*3+u*9)*.028,v=u<0?Math.pow(-u/.14,1.5)*.032:0;s.setXYZ(c,h*m+v,u+.04,d*m)}n.computeVertexNormals();const r=new pr({map:i.turnipSkin,roughness:.3,metalness:0,clearcoat:.35,clearcoatRoughness:.26,emissive:new Nt("#c868c0"),emissiveIntensity:.06}),o=new st(n,r);o.castShadow=!0,o.receiveShadow=!0,t.add(o);const a=new te({color:"#348a2c",roughness:.45,side:ye}),l=Ro(.115,.27,.14,.02);for(let c=0;c<7;c++){const h=new st(l,a);h.position.set(0,.325,0),h.rotation.y=c/7*Math.PI*2+.18,h.rotation.x=.26+c%2*.18,h.scale.setScalar(.84+c%3*.12),h.castShadow=!0,t.add(h)}return t.rotation.set(.14,0,-.18),{group:t,emissiveTargets:[r]}}function _a(i,t,e){const n=new ue,s=new pn(i,28,20),r=s.attributes.position;for(let l=0;l<r.count;l++){const c=r.getX(l),h=r.getY(l),u=r.getZ(l),d=Math.atan2(u,c),f=Math.hypot(c,u)/i,m=1+.055*Math.cos(d*5)*f;let v=h*.84;v>0&&(v-=Math.exp(-f*f*9)*i*.2),r.setXYZ(l,c*m,v+i*.82,u*m)}s.computeVertexNormals();const o=new st(s,t);o.castShadow=!0,o.receiveShadow=!0,n.add(o);const a=Ro(i*.24,i*.65,.04,.008,4);for(let l=0;l<6;l++){const c=new st(a,e);c.position.set(0,i*1.44,0),c.rotation.y=l/6*Math.PI*2,c.rotation.x=1.24+l%2*.1,n.add(c)}return n}function ry(i){const t=new ue,e=new pr({map:i.tomatoSkin,roughness:.18,metalness:0,clearcoat:.72,clearcoatRoughness:.12,emissive:new Nt("#e62e1e"),emissiveIntensity:.08}),n=new te({color:"#2c6b21",roughness:.56,side:ye}),s=_a(.145,e,n);s.position.set(-.04,0,.02),t.add(s);const r=_a(.105,e,n);r.position.set(.13,-.01,-.04),r.rotation.z=-.24,t.add(r);const o=_a(.082,e,n);o.position.set(.05,.01,.14),o.rotation.x=.22,t.add(o);const a=new Vi([new P(-.04,.21,.02),new P(.02,.29,.04),new P(.11,.23,-.02),new P(.17,.16,-.04)]),l=new Wi(a,12,.011,6,!1);return t.add(new st(l,n)),{group:t,emissiveTargets:[e]}}function oy(i){const t=new ue,e=[new it(.001,0),new it(.046,.02),new it(.058,.06),new it(.049,.14),new it(.046,.28),new it(.052,.39),new it(.036,.41)],n=new dr(e,20),s=new pr({map:i.leekSkin,roughness:.32,metalness:0,clearcoat:.3,clearcoatRoughness:.3,emissive:new Nt("#d8f2c2"),emissiveIntensity:.07}),r=l=>{const c=new ue,h=new st(n,s);h.castShadow=!0,h.receiveShadow=!0,c.add(h);const u=new te({color:"#e5dec4",roughness:.85}),d=new dn(.003,.001,.055,4);for(let g=0;g<10;g++){const p=g/10*Math.PI*2,_=.012+g%3*.01,y=new st(d,u);y.position.set(Math.cos(p)*_,-.022,Math.sin(p)*_),y.rotation.z=Math.cos(p)*.35,y.rotation.x=Math.sin(p)*.35,c.add(y)}const f=new te({color:"#2c7834",roughness:.42,side:ye}),m=new te({color:"#57a84b",roughness:.42,side:ye}),v=Ro(.088,.34,.15,.026);for(let g=0;g<6;g++){const p=g%2===0?1:-1,_=Math.floor(g/2),y=new st(v,_===2?m:f);y.position.set(0,.34+_*.025,0),y.rotation.y=p*(Math.PI*.5)+(_-1)*.24,y.rotation.x=.22+(2-_)*.16,y.scale.set(1-_*.1,1.05-_*.1,1),y.castShadow=!0,c.add(y)}return c.scale.setScalar(l),c},o=r(1);o.rotation.set(.28,.2,.44),o.position.set(.06,-.04,.02),t.add(o);const a=r(.84);return a.rotation.set(.18,-.35,.62),a.position.set(-.02,-.02,-.04),t.add(a),{group:t,emissiveTargets:[s]}}function ay(i){const t=[],e=new pn(.64,12,10),n=new Ve({visible:!1});for(const s of In){const r=xe(s.x,s.z),o=new ue,a=new P(s.x,r+s.heightOffset,s.z);o.position.copy(a);let l;switch(s.id){case"carrot":l=ny(i);break;case"pumpkin":l=iy(i);break;case"turnip":l=sy(i);break;case"tomato":l=ry(i);break;case"leek":l=oy(i);break}const c=new ue;c.rotation.y=s.openAngle,c.add(l.group),o.add(c);const h=new st(e,n);h.position.set(0,.16,0),h.userData.vegetableId=s.id,o.add(h);const u=new Qs("#ffe8b3",.55,2.8,1.9);u.position.set(Math.sin(s.openAngle)*.45,.42,Math.cos(s.openAngle)*.45),o.add(u);const d=5,f=new Float32Array(d*3),m=new Float32Array(d*3);for(let _=0;_<d;_++)m[_*3]=_/d*Math.PI*2,m[_*3+1]=.22+_%3*.11,m[_*3+2]=.55+_%4*.22;const v=new de;v.setAttribute("position",new we(f,3));const g=new Gi({color:"#fff0b8",map:i.softMoteMap,size:.16,transparent:!0,opacity:0,depthWrite:!1,blending:je}),p=new Ps(v,g);o.add(p),t.push({id:s.id,landmark:s,root:o,visualGroup:c,hitMesh:h,shimmerPoints:p,shimmerMat:g,shimmerSeeds:m,warmLight:u,emissiveTargets:l.emissiveTargets,basePos:a,baseRot:c.rotation.clone(),collected:!1,collectProgress:0,hoverWeight:0})}return t}const to=1.66,ly=1.06,cy=.42,Ma=4.6,hy=7.4,uy=2.6,dy=5.4,Fh=58;class fy{day=3;title="Fiji Jungle";scene;camera;sound;callbacks;landscape;vegetables;hitTargets;raycaster=new Gl;centerNdc=new it(0,0);pointerNdc=new it(0,0);forwardVec=new P;rightVec=new P;moveWish=new P;euler=new ln(0,0,0,"YXZ");playerPos=new P;playerVel=new P;yaw=-.2;pitch=.085;currentEyeHeight=to;verticalVel=0;grounded=!0;bobPhase=0;lastStepSign=1;keysHeld=new Set;interactive=!1;pointerLocked=!1;dragLooking=!1;dragMovedDist=0;lastPointerX=0;lastPointerY=0;hasMovedOnce=!1;targetedVeg=null;lastReportedTargetId=null;completed=!1;celebrationBurstTimer=0;hintCurveStart=new P;hintCurveCtrl=new P;hintCurveEnd=new P;hintPoints;hintMat;hintCount=46;hintTimeLeft=0;hintDuration=5.6;particles=[];petalGeo=new Le(.11,.16);sparkleGeo=new pn(.032,6,6);constructor(t,e,n,s){this.sound=n,this.callbacks=s,this.scene=new bo,this.scene.background=new Nt("#9ed4dc"),this.camera=new qe(Fh,t,.08,480);const r=Zx();this.landscape=ey(this.scene,e,r),this.vegetables=ay(r),this.hitTargets=[];for(const l of this.vegetables)this.scene.add(l.root),this.hitTargets.push(l.hitMesh);const o=new Float32Array(this.hintCount*3),a=new de;a.setAttribute("position",new we(o,3)),this.hintMat=new Gi({color:"#ffea99",map:r.softMoteMap,size:.28,transparent:!0,opacity:0,depthWrite:!1,blending:je}),this.hintPoints=new Ps(a,this.hintMat),this.hintPoints.visible=!1,this.scene.add(this.hintPoints),this.resetPlayerToSpawn(),this.emitStatus()}getDefaultFov(){return Fh}getToneMappingExposure(){return .72}getPortalAnchorPose(){const t=xe($n,Jn)+to,e=new P($n,t,Jn),n=new P($n-Math.sin(-.2)*14,t+Math.sin(.085)*14,Jn-Math.cos(-.2)*14);return{position:e,target:n}}getProgress(){let t=0;for(const e of this.vegetables)e.collected&&t++;return{found:t,total:this.vegetables.length}}getVegetableStatuses(){return this.vegetables.map(t=>({id:t.id,name:t.landmark.name,accentColor:t.landmark.accentColor,spotLabel:t.landmark.spotLabel,found:t.collected}))}resetPlayerToSpawn(){const t=xe($n,Jn);this.playerPos.set($n,t,Jn),this.playerVel.set(0,0,0),this.verticalVel=0,this.grounded=!0,this.yaw=-.2,this.pitch=.085,this.currentEyeHeight=to,this.syncCameraTransform(0)}resetGame(){this.completed=!1,this.celebrationBurstTimer=0,this.hintTimeLeft=0,this.hintPoints.visible=!1,this.targetedVeg=null,this.reportTarget(null);for(const t of this.vegetables){t.collected=!1,t.collectProgress=0,t.hoverWeight=0,t.root.visible=!0,t.root.position.copy(t.basePos),t.visualGroup.position.set(0,0,0),t.visualGroup.rotation.copy(t.baseRot),t.visualGroup.scale.setScalar(1),t.warmLight.intensity=.55,t.hitMesh.visible=!0;for(const e of t.emissiveTargets)e.emissiveIntensity=.06}for(const t of this.particles)this.scene.remove(t.mesh),t.mesh.material.dispose();this.particles.length=0,this.resetPlayerToSpawn(),this.emitStatus(),this.callbacks.onToast?.("All 5 vegetables re-hidden across the Fiji jungle!")}onEnterWorld(){this.sound.unlock(),this.sound.startJungleAmbience(),this.emitStatus()}onExitWorld(){if(this.keysHeld.clear(),this.dragLooking=!1,this.reportTarget(null),this.sound.stopJungleAmbience(),document.pointerLockElement)try{document.exitPointerLock()}catch{}}setInteractive(t){this.interactive=t,t||(this.keysHeld.clear(),this.dragLooking=!1,this.reportTarget(null))}onPointerLockChange(t){this.pointerLocked=t,this.dragLooking=!1,t&&this.callbacks.onCursorChange("default"),this.callbacks.onPointerLockStateChange?.(t)}onWindowBlur(){this.keysHeld.clear(),this.dragLooking=!1}resize(t,e){this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix()}triggerHint(){const t=this.vegetables.filter(s=>!s.collected);if(t.length===0){this.callbacks.onToast?.("You've found all 5 vegetables — time for vegetal potage!");return}let e=t[0],n=this.playerPos.distanceTo(e.basePos);for(let s=1;s<t.length;s++){const r=this.playerPos.distanceTo(t[s].basePos);r<n&&(n=r,e=t[s])}this.camera.getWorldDirection(this.forwardVec),this.hintCurveStart.copy(this.camera.position).addScaledVector(this.forwardVec,1.8),this.hintCurveStart.y-=.25,this.hintCurveEnd.copy(e.basePos),this.hintCurveEnd.y+=.35,this.hintCurveCtrl.copy(this.hintCurveStart).lerp(this.hintCurveEnd,.5),this.hintCurveCtrl.y=Math.max(this.hintCurveStart.y,this.hintCurveEnd.y)+Math.min(3.8,n*.22),this.hintTimeLeft=this.hintDuration,this.hintPoints.visible=!0,this.sound.unlock(),this.sound.playBreezeHint(),this.callbacks.onToast?.(e.landmark.clue)}onPointerMove(t,e){if(!this.interactive)return;if(this.pointerLocked){const o=Math.max(-120,Math.min(120,t.movementX)),a=Math.max(-120,Math.min(120,t.movementY));this.yaw-=o*.0021,this.pitch=Math.max(-1.28,Math.min(1.25,this.pitch-a*.0021)),this.markFirstInteraction();return}const n=e.getBoundingClientRect();if(this.pointerNdc.x=(t.clientX-n.left)/Math.max(1,n.width)*2-1,this.pointerNdc.y=-((t.clientY-n.top)/Math.max(1,n.height))*2+1,this.dragLooking){const r=t.clientX-this.lastPointerX,o=t.clientY-this.lastPointerY;this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.dragMovedDist+=Math.hypot(r,o);const a=.0042;this.yaw-=r*a,this.pitch=Math.max(-1.28,Math.min(1.25,this.pitch-o*a)),this.markFirstInteraction();return}const s=this.pickVegetableAtNdc(this.pointerNdc);this.callbacks.onCursorChange(s?"pointer":"grab")}onPointerDown(t,e){if(!this.interactive||t.button!==0)return;if(this.sound.unlock(),this.pointerLocked){if(this.targetedVeg)this.collectVegetable(this.targetedVeg);else{const s=this.findGenerousFrontVegetable(3.4);s&&this.collectVegetable(s)}return}const n=e.getBoundingClientRect();this.pointerNdc.x=(t.clientX-n.left)/Math.max(1,n.width)*2-1,this.pointerNdc.y=-((t.clientY-n.top)/Math.max(1,n.height))*2+1,this.dragLooking=!0,this.dragMovedDist=0,this.lastPointerX=t.clientX,this.lastPointerY=t.clientY,this.callbacks.onCursorChange("grabbing")}onPointerUp(t,e){if(!this.interactive||this.pointerLocked)return;const n=this.dragLooking&&this.dragMovedDist<7;if(this.dragLooking=!1,this.callbacks.onCursorChange("grab"),n&&t.button===0){const s=this.pickVegetableAtNdc(this.pointerNdc);if(s){this.collectVegetable(s);return}if(!this.completed&&typeof e.requestPointerLock=="function")try{const r=e.requestPointerLock();r&&typeof r.catch=="function"&&r.catch(()=>{})}catch{}}}onWheel(t){}onKeyDown(t){if(!this.interactive)return;const e=t.code;if((e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight"||e==="Space")&&t.preventDefault(),this.keysHeld.add(e),this.sound.unlock(),(e==="KeyW"||e==="KeyA"||e==="KeyS"||e==="KeyD"||e==="ArrowUp"||e==="ArrowDown"||e==="ArrowLeft"||e==="ArrowRight")&&this.markFirstInteraction(),e==="Space"&&this.grounded)this.verticalVel=5.4,this.grounded=!1;else if(e==="KeyE"||e==="KeyF"){const n=this.targetedVeg??this.findGenerousFrontVegetable(3.4);n&&this.collectVegetable(n)}else e==="KeyH"?this.triggerHint():e==="KeyR"&&(this.resetPlayerToSpawn(),this.callbacks.onToast?.("Returned to the sunlit glade"))}onKeyUp(t){this.keysHeld.delete(t.code)}markFirstInteraction(){this.hasMovedOnce||(this.hasMovedOnce=!0,this.callbacks.onFirstInteraction?.())}pickVegetableAtNdc(t){const e=[];for(let r=0;r<this.vegetables.length;r++)this.vegetables[r].collected||e.push(this.hitTargets[r]);if(e.length===0)return null;this.raycaster.setFromCamera(t,this.camera),this.raycaster.far=dy;const n=this.raycaster.intersectObjects(e,!1);if(n.length===0)return null;const s=n[0].object.userData.vegetableId;return s?this.vegetables.find(r=>r.id===s&&!r.collected)??null:null}findGenerousFrontVegetable(t){this.camera.getWorldDirection(this.forwardVec);let e=null,n=.62;const s=new P;for(const r of this.vegetables){if(r.collected)continue;s.copy(r.basePos).sub(this.camera.position);const o=s.length();if(o>t||o<.01)continue;s.divideScalar(o);const a=s.dot(this.forwardVec);a>n&&(n=a,e=r)}return e}collectVegetable(t){if(t.collected)return;t.collected=!0,t.collectProgress=.001,this.hintTimeLeft=0,this.hintPoints.visible=!1;const{found:e,total:n}=this.getProgress();if(this.sound.playVegetableFound(e),this.spawnHarvestBurst(t.basePos,t.landmark.accentColor),this.emitStatus(),this.reportTarget(null),e<n){const s=n-e;this.callbacks.onToast?.(`Found ${t.landmark.name}! (${e}/${n} · ${s} more hidden)`)}else if(!this.completed){if(this.completed=!0,this.celebrationBurstTimer=.05,this.sound.playJungleComplete(),this.spawnCelebrationShower(46),document.pointerLockElement)try{document.exitPointerLock()}catch{}this.callbacks.onCompleted?.()}}spawnHarvestBurst(t,e){const n=["#ffe794",e,"#72cf5b","#fff8de"];for(let s=0;s<22&&!(this.particles.length>160);s++){const r=s%2===0,o=new Ve({color:n[s%n.length],transparent:!0,opacity:.96,side:ye,depthWrite:!r,blending:r?je:Bi}),a=new st(r?this.sparkleGeo:this.petalGeo,o);a.position.copy(t),a.position.y+=.2;const l=s/22*Math.PI*2+Math.random()*.4,c=.7+Math.random()*1.9;a.scale.setScalar(r?.9+Math.random()*1.1:.65+Math.random()*.55),this.scene.add(a),this.particles.push({mesh:a,vel:new P(Math.cos(l)*c,1.5+Math.random()*2.3,Math.sin(l)*c),rotVel:new P((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),life:0,maxLife:.85+Math.random()*.65,isConfetti:!1})}}spawnCelebrationShower(t){const e=["#ffe169","#ff7b54","#7bd389","#ff9ebb","#fff5cc","#62d9ce"];for(let n=0;n<t&&!(this.particles.length>190);n++){const s=new Ve({color:e[n%e.length],transparent:!0,opacity:.95,side:ye}),r=new st(this.petalGeo,s),o=Math.random()*Math.PI*2,a=1.4+Math.random()*8.5;r.position.set(this.playerPos.x+Math.cos(o)*a,this.camera.position.y+2.8+Math.random()*5.2,this.playerPos.z+Math.sin(o)*a),r.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),r.scale.setScalar(.8+Math.random()*.9),this.scene.add(r),this.particles.push({mesh:r,vel:new P((Math.random()-.5)*.8,-(.55+Math.random()*.75),(Math.random()-.5)*.8),rotVel:new P((Math.random()-.5)*5,(Math.random()-.5)*5,(Math.random()-.5)*4),life:0,maxLife:3.6+Math.random()*2.4,isConfetti:!0})}}emitStatus(){const{found:t,total:e}=this.getProgress();this.callbacks.onProgressChange?.(t,e),this.callbacks.onVegetablesChange?.(this.getVegetableStatuses())}reportTarget(t){this.targetedVeg=t;const e=t?t.id:null;e!==this.lastReportedTargetId&&(this.lastReportedTargetId=e,this.callbacks.onTargetChange?.(t?{name:t.landmark.name,spotLabel:t.landmark.spotLabel}:null))}syncCameraTransform(t){const e=Math.sin(this.bobPhase)*.052*t,n=Math.cos(this.bobPhase*.5)*.028*t,s=Math.cos(this.yaw),r=-Math.sin(this.yaw);this.camera.position.set(this.playerPos.x+s*n,this.playerPos.y+this.currentEyeHeight+e,this.playerPos.z+r*n),this.euler.set(this.pitch,this.yaw,0,"YXZ"),this.camera.quaternion.setFromEuler(this.euler)}stepMovement(t){this.forwardVec.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.rightVec.set(Math.cos(this.yaw),0,-Math.sin(this.yaw));let e=0,n=0;(this.keysHeld.has("KeyW")||this.keysHeld.has("ArrowUp"))&&(e+=1),(this.keysHeld.has("KeyS")||this.keysHeld.has("ArrowDown"))&&(e-=1),(this.keysHeld.has("KeyD")||this.keysHeld.has("ArrowRight"))&&(n+=1),(this.keysHeld.has("KeyA")||this.keysHeld.has("ArrowLeft"))&&(n-=1),this.moveWish.set(0,0,0),(e!==0||n!==0)&&this.moveWish.addScaledVector(this.forwardVec,e).addScaledVector(this.rightVec,n).normalize();const s=this.keysHeld.has("KeyC")||this.keysHeld.has("ControlLeft"),r=(this.keysHeld.has("ShiftLeft")||this.keysHeld.has("ShiftRight"))&&!s,o=s?uy:r?hy:Ma,a=this.moveWish.x*o,l=this.moveWish.z*o,h=Math.min(1,t*(e!==0||n!==0?11:12.5));this.playerVel.x=Bt.lerp(this.playerVel.x,a,h),this.playerVel.z=Bt.lerp(this.playerVel.z,l,h),this.playerPos.x+=this.playerVel.x*t,this.playerPos.z+=this.playerVel.z*t;for(const p of this.landscape.colliders){const _=this.playerPos.x-p.x,y=this.playerPos.z-p.z,x=p.radius+cy,T=_*_+y*y;if(T<x*x&&T>1e-5){const E=Math.sqrt(T),b=(x-E)/E;this.playerPos.x+=_*b,this.playerPos.z+=y*b}}const u=Math.hypot(this.playerPos.x,this.playerPos.z);if(u>Ch){const p=Ch/u;this.playerPos.x*=p,this.playerPos.z*=p}const d=xe(this.playerPos.x,this.playerPos.z),f=Math.max(di-.14,d);this.grounded?this.playerPos.y=Bt.lerp(this.playerPos.y,f,Math.min(1,t*16)):(this.verticalVel-=16*t,this.playerPos.y+=this.verticalVel*t,this.playerPos.y<=f&&(this.playerPos.y=f,this.verticalVel=0,this.grounded=!0));const m=s?ly:to;this.currentEyeHeight=Bt.lerp(this.currentEyeHeight,m,Math.min(1,t*10));const v=Math.hypot(this.playerVel.x,this.playerVel.z),g=this.grounded?Math.min(1,v/Ma):0;if(g>.14){const p=r?12.2:s?6.8:9.4;this.bobPhase+=t*p*Math.min(1.35,v/Ma+.2);const _=Math.sin(this.bobPhase);if(this.lastStepSign>=0&&_<0){const y=d<di+.04&&mr(this.playerPos.x,this.playerPos.z)>.35,x=xs(this.playerPos.x,this.playerPos.z)>.45;this.sound.playJungleFootstep(y?"water":x?"path":"grass")}this.lastStepSign=_}else this.bobPhase=Bt.lerp(this.bobPhase,Math.round(this.bobPhase/Math.PI)*Math.PI,Math.min(1,t*8));this.syncCameraTransform(g)}update(t,e){if(this.landscape.update(e,this.camera.position),this.interactive){this.stepMovement(t);const n=this.pointerLocked?this.pickVegetableAtNdc(this.centerNdc)??this.findGenerousFrontVegetable(2.75):this.pickVegetableAtNdc(this.pointerNdc)??this.findGenerousFrontVegetable(2.5);this.reportTarget(n)}for(const n of this.vegetables){if(n.collected){if(n.collectProgress<1){n.collectProgress=Math.min(1,n.collectProgress+t*1.9);const l=n.collectProgress,c=1-Math.pow(1-l,3);n.visualGroup.position.y=c*.95,n.visualGroup.rotation.y=n.baseRot.y+c*Math.PI*2.5;const h=Math.max(.001,1-l*l);n.visualGroup.scale.setScalar(h),n.warmLight.intensity=1.6*(1-l),n.shimmerMat.opacity=0,l>=1&&(n.root.visible=!1)}continue}const s=this.camera.position.distanceTo(n.basePos),r=this.targetedVeg===n;n.hoverWeight+=((r?1:0)-n.hoverWeight)*Math.min(1,t*9);const o=.5+.5*Math.sin(e*3.8+n.basePos.x);n.warmLight.intensity=.52+n.hoverWeight*.95+(s<6?o*.18:0),n.visualGroup.scale.setScalar(1+n.hoverWeight*.08);for(const l of n.emissiveTargets)l.emissiveIntensity=.055+n.hoverWeight*.24+(s<5?o*.04:0);const a=Math.max(0,Math.min(1,(9.8-s)/5.5));if(n.shimmerMat.opacity=a*(.48+.25*o),a>.02){const l=n.shimmerPoints.geometry.attributes.position;for(let c=0;c<l.count;c++){const h=n.shimmerSeeds[c*3]+e*.9,u=n.shimmerSeeds[c*3+1],d=n.shimmerSeeds[c*3+2],f=(e*d*.55+c*.21)%1;l.setXYZ(c,Math.cos(h)*u,.12+f*.72,Math.sin(h)*u)}l.needsUpdate=!0}}if(this.hintTimeLeft>0){this.hintTimeLeft=Math.max(0,this.hintTimeLeft-t);const n=this.hintTimeLeft/this.hintDuration,s=Math.min(1,(this.hintDuration-this.hintTimeLeft)/.45),r=Math.min(1,n/.25);this.hintMat.opacity=s*r*.92;const o=this.hintPoints.geometry.attributes.position,a=e*.52;for(let l=0;l<this.hintCount;l++){const c=(l/this.hintCount+a)%1,h=1-c,u=h*h*this.hintCurveStart.x+2*h*c*this.hintCurveCtrl.x+c*c*this.hintCurveEnd.x,d=h*h*this.hintCurveStart.y+2*h*c*this.hintCurveCtrl.y+c*c*this.hintCurveEnd.y,f=h*h*this.hintCurveStart.z+2*h*c*this.hintCurveCtrl.z+c*c*this.hintCurveEnd.z,m=Math.sin(c*Math.PI)*.34,v=c*14+e*4.5+l;o.setXYZ(l,u+Math.cos(v)*m,d+Math.sin(v*.8)*m*.65,f+Math.sin(v)*m)}o.needsUpdate=!0,this.hintTimeLeft<=0&&(this.hintPoints.visible=!1)}this.completed&&this.interactive&&(this.celebrationBurstTimer-=t,this.celebrationBurstTimer<=0&&(this.celebrationBurstTimer=1.65,this.spawnCelebrationShower(14)));for(let n=this.particles.length-1;n>=0;n--){const s=this.particles[n];if(s.life+=t,s.life>=s.maxLife){this.scene.remove(s.mesh),s.mesh.material.dispose(),this.particles.splice(n,1);continue}const r=s.life/s.maxLife;s.isConfetti?(s.mesh.position.x+=(s.vel.x+Math.sin(e*2.2+n)*.55)*t,s.mesh.position.y+=s.vel.y*t,s.mesh.position.z+=(s.vel.z+Math.cos(e*1.9+n*.7)*.55)*t,s.mesh.rotation.x+=s.rotVel.x*t,s.mesh.rotation.y+=s.rotVel.y*t,s.mesh.rotation.z+=s.rotVel.z*t,s.mesh.material.opacity=Math.min(1,r*5)*(1-Math.max(0,(r-.72)/.28))):(s.vel.multiplyScalar(Math.pow(.28,t)),s.vel.y-=2.6*t,s.mesh.position.addScaledVector(s.vel,t),s.mesh.rotation.x+=s.rotVel.x*t,s.mesh.rotation.y+=s.rotVel.y*t,s.mesh.material.opacity=1-r*r)}}}class py{ctx=null;noiseBuffer=null;muted=!1;lastTickTime=0;lastRustleTime=0;lastFootstepTime=0;footstepParity=!1;jungleActive=!1;jungleMasterGain=null;jungleNodes=[];birdTimerId=null;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.createNoiseBuffer()}this.ctx.state==="suspended"?this.ctx.resume().then(()=>{this.jungleActive&&!this.jungleMasterGain&&this.startJungleAmbience()}).catch(()=>{}):this.jungleActive&&!this.jungleMasterGain&&this.startJungleAmbience()}isMuted(){return this.muted}toggleMute(){if(this.muted=!this.muted,this.jungleMasterGain&&this.ctx){const t=this.ctx.currentTime;this.jungleMasterGain.gain.cancelScheduledValues(t),this.jungleMasterGain.gain.setTargetAtTime(this.muted?1e-4:.9,t,.14)}return this.muted}createNoiseBuffer(){if(!this.ctx)return;const t=this.ctx.sampleRate*2,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);let s=0;for(let r=0;r<t;r++){const o=Math.random()*2-1;s=(s+.08*o)/1.08,n[r]=o*.65+s*1.4}this.noiseBuffer=e}ready(){return this.muted||!this.ctx||!this.noiseBuffer||this.ctx.state!=="running"?null:this.ctx}playPerforationSnap(t=.7){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime;if(n-this.lastTickTime<.022)return;this.lastTickTime=n;const s=Math.max(.2,Math.min(1.2,t)),r=e.createBufferSource();r.buffer=this.noiseBuffer;const o=Math.random()*1.4,a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1600+Math.random()*1900,n),a.frequency.exponentialRampToValueAtTime(900+Math.random()*500,n+.045),a.Q.setValueAtTime(1.8+Math.random()*1.4,n);const l=e.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(650,n);const c=e.createGain(),h=.24*s;c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(h,n+.003),c.gain.exponentialRampToValueAtTime(1e-4,n+.032+Math.random()*.024),r.connect(l),l.connect(a),a.connect(c),c.connect(e.destination),r.start(n,o,.07);const u=e.createOscillator();u.type="triangle",u.frequency.setValueAtTime(240+Math.random()*110,n),u.frequency.exponentialRampToValueAtTime(95,n+.022);const d=e.createGain();d.gain.setValueAtTime(.055*s,n),d.gain.exponentialRampToValueAtTime(1e-4,n+.025),u.connect(d),d.connect(e.destination),u.start(n),u.stop(n+.028)}playPaperRustle(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime;if(n-this.lastRustleTime<.055)return;this.lastRustleTime=n;const s=Math.min(1,Math.max(.08,t)),r=e.createBufferSource();r.buffer=this.noiseBuffer;const o=e.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(950+s*1700+Math.random()*450,n),o.Q.setValueAtTime(1.1,n);const a=e.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.08*s,n+.015),a.gain.exponentialRampToValueAtTime(1e-4,n+.09),r.connect(o),o.connect(a),a.connect(e.destination),r.start(n,Math.random()*1.5,.11)}playFlapCompleteRip(){const t=this.ready();if(!t||!this.noiseBuffer)return;const e=t.currentTime;for(let s=0;s<4;s++){const r=e+s*.028,o=t.createBufferSource();o.buffer=this.noiseBuffer;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(1400+s*420,r),a.Q.setValueAtTime(1.5,r);const l=t.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.18*(1-s*.12),r+.005),l.gain.exponentialRampToValueAtTime(1e-4,r+.06),o.connect(a),a.connect(l),l.connect(t.destination),o.start(r,Math.random()*1.2,.08)}[523.25,659.25,783.99].forEach((s,r)=>{const o=t.createOscillator();o.type="sine",o.frequency.setValueAtTime(s,e+.08+r*.045);const a=t.createGain();a.gain.setValueAtTime(1e-4,e+.08+r*.045),a.gain.linearRampToValueAtTime(.045,e+.13+r*.045),a.gain.exponentialRampToValueAtTime(1e-4,e+.95+r*.08),o.connect(a),a.connect(t.destination),o.start(e+.08+r*.045),o.stop(e+1.15)})}playCornerHover(){const t=this.ready();if(!t||!this.noiseBuffer)return;const e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuffer;const s=t.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(1250,e),s.Q.setValueAtTime(2,e);const r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.032,e+.012),r.gain.exponentialRampToValueAtTime(1e-4,e+.055),n.connect(s),s.connect(r),r.connect(t.destination),n.start(e,Math.random()*1.2,.07)}playPortalWhoosh(t=!0){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime,s=e.createBufferSource();s.buffer=this.noiseBuffer;const r=e.createBiquadFilter();r.type="bandpass",r.Q.setValueAtTime(.85,n),t?(r.frequency.setValueAtTime(220,n),r.frequency.exponentialRampToValueAtTime(1450,n+.55),r.frequency.exponentialRampToValueAtTime(340,n+1.15)):(r.frequency.setValueAtTime(1100,n),r.frequency.exponentialRampToValueAtTime(260,n+.85));const o=e.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.14,n+.32),o.gain.exponentialRampToValueAtTime(1e-4,n+1.15),s.connect(r),r.connect(o),o.connect(e.destination),s.start(n,.1,1.25);const a=e.createOscillator();a.type="sine",a.frequency.setValueAtTime(t?146.83:293.66,n),a.frequency.exponentialRampToValueAtTime(t?293.66:164.81,n+.85);const l=e.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.065,n+.25),l.gain.exponentialRampToValueAtTime(1e-4,n+1.05),a.connect(l),l.connect(e.destination),a.start(n),a.stop(n+1.1)}playPiecePickup(){const t=this.ready();if(!t)return;const e=t.currentTime,n=t.createOscillator();n.type="triangle",n.frequency.setValueAtTime(340,e),n.frequency.exponentialRampToValueAtTime(520,e+.045);const s=t.createGain();s.gain.setValueAtTime(.06,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.055),n.connect(s),s.connect(t.destination),n.start(e),n.stop(e+.06)}playPieceRotate(){const t=this.ready();if(!t)return;const e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(620,e),n.frequency.exponentialRampToValueAtTime(440,e+.028);const s=t.createGain();s.gain.setValueAtTime(.035,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.035),n.connect(s),s.connect(t.destination),n.start(e),n.stop(e+.04)}playPieceSnap(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime,s=e.createBufferSource();s.buffer=this.noiseBuffer;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(2200,n),r.Q.setValueAtTime(2.2,n);const o=e.createGain();o.gain.setValueAtTime(.18,n),o.gain.exponentialRampToValueAtTime(1e-4,n+.032),s.connect(r),r.connect(o),o.connect(e.destination),s.start(n,Math.random()*1.2,.05);const a=e.createOscillator();a.type="triangle",a.frequency.setValueAtTime(195,n),a.frequency.exponentialRampToValueAtTime(92,n+.065);const l=e.createGain();l.gain.setValueAtTime(.14,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.075),a.connect(l),l.connect(e.destination),a.start(n),a.stop(n+.08);const c=[392,440,493.88,587.33,659.25,783.99,880],h=c[Math.min(c.length-1,Math.floor(t*c.length))],u=e.createOscillator();u.type="sine",u.frequency.setValueAtTime(h,n+.015);const d=e.createGain();d.gain.setValueAtTime(1e-4,n+.015),d.gain.linearRampToValueAtTime(.06,n+.025),d.gain.exponentialRampToValueAtTime(1e-4,n+.34),u.connect(d),d.connect(e.destination),u.start(n+.015),u.stop(n+.38)}playPieceReturn(){const t=this.ready();if(!t)return;const e=t.currentTime,n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(220,e),n.frequency.exponentialRampToValueAtTime(118,e+.06);const s=t.createGain();s.gain.setValueAtTime(.05,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.07),n.connect(s),s.connect(t.destination),n.start(e),n.stop(e+.08)}playPuzzleComplete(){const t=this.ready();if(!t)return;const e=t.currentTime;[293.66,369.99,440,554.37,587.33,659.25,880].forEach((s,r)=>{const o=e+r*.095,a=t.createOscillator();a.type=r<2?"triangle":"sine",a.frequency.setValueAtTime(s,o);const l=t.createOscillator();l.type="sine",l.frequency.setValueAtTime(s*2,o);const c=t.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(.075,o+.045),c.gain.exponentialRampToValueAtTime(1e-4,o+2.4);const h=t.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(.018,o+.04),h.gain.exponentialRampToValueAtTime(1e-4,o+1.2),a.connect(c),c.connect(t.destination),l.connect(h),h.connect(t.destination),a.start(o),a.stop(o+2.5),l.start(o),l.stop(o+1.3)})}startJungleAmbience(){if(this.jungleActive=!0,!this.ctx||!this.noiseBuffer||this.ctx.state!=="running"||this.jungleMasterGain)return;const t=this.ctx,e=t.currentTime,n=t.createGain();n.gain.setValueAtTime(1e-4,e),n.gain.setTargetAtTime(this.muted?1e-4:.9,e,.45),n.connect(t.destination),this.jungleMasterGain=n;const s=t.createBufferSource();s.buffer=this.noiseBuffer,s.loop=!0;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(420,e),r.Q.setValueAtTime(.7,e);const o=t.createOscillator();o.type="sine",o.frequency.setValueAtTime(.14,e);const a=t.createGain();a.gain.setValueAtTime(175,e),o.connect(a),a.connect(r.frequency);const l=t.createGain();l.gain.setValueAtTime(.028,e),s.connect(r),r.connect(l),l.connect(n);const c=t.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0;const h=t.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(290,e);const u=t.createGain();u.gain.setValueAtTime(.022,e),c.connect(h),h.connect(u),u.connect(n),s.start(e,0),o.start(e),c.start(e,.7),this.jungleNodes=[s,o,c,r,a,l,h,u],this.scheduleDistantBird()}scheduleDistantBird(){if(this.birdTimerId!==null&&(window.clearTimeout(this.birdTimerId),this.birdTimerId=null),!this.jungleActive)return;const t=3400+Math.random()*5400;this.birdTimerId=window.setTimeout(()=>{this.birdTimerId=null,this.jungleActive&&(this.playDistantTropicalBird(),this.scheduleDistantBird())},t)}playDistantTropicalBird(){const t=this.ready();if(!t||!this.jungleMasterGain)return;const e=t.currentTime,n=1350+Math.random()*900,s=Math.random()>.45?2:3;for(let r=0;r<s;r++){const o=e+r*(.14+Math.random()*.05),a=t.createOscillator();a.type="sine",a.frequency.setValueAtTime(n*(1+r*.14),o),a.frequency.exponentialRampToValueAtTime(n*(1.28+Math.random()*.18),o+.075),a.frequency.exponentialRampToValueAtTime(n*.96,o+.14);const l=t.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(.011,o+.022),l.gain.exponentialRampToValueAtTime(1e-4,o+.16),a.connect(l),l.connect(this.jungleMasterGain),a.start(o),a.stop(o+.18)}}stopJungleAmbience(){this.jungleActive=!1,this.birdTimerId!==null&&(window.clearTimeout(this.birdTimerId),this.birdTimerId=null);const t=this.jungleMasterGain,e=this.jungleNodes;if(this.jungleMasterGain=null,this.jungleNodes=[],!t||!this.ctx)return;const n=this.ctx.currentTime;t.gain.cancelScheduledValues(n),t.gain.setTargetAtTime(1e-4,n,.16),window.setTimeout(()=>{for(const s of e)try{"stop"in s&&typeof s.stop=="function"&&s.stop(),s.disconnect()}catch{}try{t.disconnect()}catch{}},650)}playJungleFootstep(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime;if(n-this.lastFootstepTime<.24)return;this.lastFootstepTime=n,this.footstepParity=!this.footstepParity;const s=this.footstepParity?1.07:.94,r=e.createBufferSource();r.buffer=this.noiseBuffer;const o=e.createBiquadFilter();o.type="bandpass";const a=e.createGain();t==="water"?(o.frequency.setValueAtTime(1150*s,n),o.frequency.exponentialRampToValueAtTime(480,n+.11),o.Q.setValueAtTime(1.1,n),a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.048,n+.015),a.gain.exponentialRampToValueAtTime(1e-4,n+.13)):t==="path"?(o.frequency.setValueAtTime(620*s,n),o.Q.setValueAtTime(1.4,n),a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.036,n+.01),a.gain.exponentialRampToValueAtTime(1e-4,n+.085)):(o.frequency.setValueAtTime(980*s,n),o.Q.setValueAtTime(.95,n),a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.03,n+.018),a.gain.exponentialRampToValueAtTime(1e-4,n+.11)),r.connect(o),o.connect(a),a.connect(e.destination),r.start(n,Math.random()*1.4,.15)}playVegetableFound(t){const e=this.ready();if(!e||!this.noiseBuffer)return;const n=e.currentTime,s=e.createBufferSource();s.buffer=this.noiseBuffer;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1750,n),r.Q.setValueAtTime(1.2,n);const o=e.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.11,n+.015),o.gain.exponentialRampToValueAtTime(1e-4,n+.14),s.connect(r),r.connect(o),o.connect(e.destination),s.start(n,Math.random()*1.2,.16);const a=[392,440,493.88,587.33,659.25],l=a[Math.max(0,Math.min(a.length-1,t-1))];[l,l*1.25,l*1.5].forEach((h,u)=>{const d=n+.02+u*.065,f=e.createOscillator();f.type=u===0?"triangle":"sine",f.frequency.setValueAtTime(h,d);const m=e.createGain();m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(.072-u*.012,d+.015),m.gain.exponentialRampToValueAtTime(1e-4,d+.65),f.connect(m),m.connect(e.destination),f.start(d),f.stop(d+.7)})}playBreezeHint(){const t=this.ready();if(!t||!this.noiseBuffer)return;const e=t.currentTime,n=t.createBufferSource();n.buffer=this.noiseBuffer;const s=t.createBiquadFilter();s.type="bandpass",s.Q.setValueAtTime(2.6,e),s.frequency.setValueAtTime(620,e),s.frequency.exponentialRampToValueAtTime(1680,e+.45),s.frequency.exponentialRampToValueAtTime(760,e+1.05);const r=t.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(.065,e+.24),r.gain.exponentialRampToValueAtTime(1e-4,e+1.15),n.connect(s),s.connect(r),r.connect(t.destination),n.start(e,.2,1.2),[587.33,739.99,880].forEach((a,l)=>{const c=e+l*.08,h=t.createOscillator();h.type="sine",h.frequency.setValueAtTime(a,c);const u=t.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(.032,c+.04),u.gain.exponentialRampToValueAtTime(1e-4,c+.75),h.connect(u),u.connect(t.destination),h.start(c),h.stop(c+.8)})}playJungleComplete(){const t=this.ready();if(!t)return;const e=t.currentTime;[392,493.88,587.33,739.99,783.99,880,987.77,1174.66].forEach((s,r)=>{const o=e+r*.085,a=t.createOscillator();a.type=r<3?"triangle":"sine",a.frequency.setValueAtTime(s,o);const l=t.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(.068,o+.03),l.gain.exponentialRampToValueAtTime(1e-4,o+2.2),a.connect(l),l.connect(t.destination),a.start(o),a.stop(o+2.3)})}}const zh="http://www.w3.org/2000/svg";function Qe(i,t="0 0 24 24"){const e=document.createElementNS(zh,"svg");e.setAttribute("viewBox",t),e.setAttribute("fill","none"),e.setAttribute("stroke","currentColor"),e.setAttribute("stroke-width","2"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),e.setAttribute("aria-hidden","true");for(const n of i){const s=document.createElementNS(zh,"path");s.setAttribute("d",n),e.appendChild(s)}return e}function _t(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}class my{portalFlash;calendarLeftGroup;calendarRightGroup;puzzleLeftGroup;puzzleRightGroup;jungleLeftGroup;jungleRightGroup;progressCountEl;jungleCountEl;jungleDotsRow;guideBtn;rotateBtn;muteButtons=[];swatchBtns=new Map;reticleWrap;reticleDot;reticlePrompt;reticlePromptName;reticlePromptKey;hintBar;toastEl;revealCard;jungleRevealCard;previewCard;previewTitle;previewDesc;toastTimeout=null;mode="calendar";calendarHintDismissed=!1;puzzleHintDismissed=!1;junglePointerLocked=!1;jungleHasTarget=!1;constructor(t,e){this.portalFlash=_t("div"),this.portalFlash.id="portal-flash",document.body.appendChild(this.portalFlash);const n=_t("div","hud-row");this.calendarLeftGroup=_t("div","hud-group");const s=_t("div","hud-brand");s.appendChild(_t("span","hud-brand-dot")),s.appendChild(_t("span","hud-brand-title","Advent Portals")),this.calendarLeftGroup.appendChild(s),this.calendarRightGroup=_t("div","hud-group");const r=_t("button","hud-pill hud-btn");r.type="button",r.title="Re-seal all torn paper flaps",r.appendChild(Qe(["M3 12a9 9 0 1 0 3-6.7L3 8","M3 3v5h5"])),r.appendChild(_t("span","hud-btn-label-sm","Re-seal Flaps")),r.addEventListener("click",()=>e.onResealFlaps());const o=this.createMuteButton(e);this.calendarRightGroup.append(r,o),this.puzzleLeftGroup=_t("div","hud-group hidden hud-overlay-left");const a=_t("button","hud-pill hud-btn");a.type="button",a.appendChild(Qe(["M19 12H5","M12 19l-7-7 7-7"])),a.appendChild(_t("span",void 0,"Calendar")),a.addEventListener("click",()=>e.onBackToCalendar());const l=_t("div","hud-pill");l.appendChild(Qe(["M12 2c.5 4.2-3 6.2-3 10a5 5 0 0 0 10 0c0-2.7-1.4-4.7-3-6.5-.3 1.8-1.4 2.7-2.2 2.7 1-2.5.4-4.7-1.8-6.2z"])),this.progressCountEl=_t("span","hud-progress-count","0 / 22"),l.appendChild(this.progressCountEl),this.puzzleLeftGroup.append(a,l),this.puzzleRightGroup=_t("div","hud-group hidden hud-overlay-right");const c=_t("div","swatch-group");c.title="Switch flame colorway";const h=[{id:"classic",cls:"swatch-classic",label:"Classic Red & Orange flame"},{id:"lavender",cls:"swatch-lavender",label:"Lavender & Purple flame"},{id:"amber",cls:"swatch-amber",label:"Amber & Yellow flame"}];for(const lt of h){const mt=_t("button",`swatch-btn ${lt.cls}${lt.id==="classic"?" active":""}`);mt.type="button",mt.title=lt.label,mt.setAttribute("aria-label",lt.label),mt.addEventListener("click",()=>{this.setActiveSwatch(lt.id),e.onColorwayChange(lt.id)}),this.swatchBtns.set(lt.id,mt),c.appendChild(mt)}this.guideBtn=_t("button","hud-pill hud-btn active"),this.guideBtn.type="button",this.guideBtn.title="Toggle silhouette outline guide",this.guideBtn.appendChild(Qe(["M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z","M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"])),this.guideBtn.appendChild(_t("span","hud-btn-label-sm","Guide")),this.guideBtn.addEventListener("click",()=>{const lt=e.onToggleGuide();this.guideBtn.classList.toggle("active",lt)}),this.rotateBtn=_t("button","hud-pill hud-btn"),this.rotateBtn.type="button",this.rotateBtn.title="Challenge mode: scramble piece rotation (Q/E or scroll while holding)",this.rotateBtn.appendChild(Qe(["M21 12a9 9 0 1 1-2.64-6.36","M21 3v6h-6"])),this.rotateBtn.appendChild(_t("span","hud-btn-label-sm","Twist")),this.rotateBtn.addEventListener("click",()=>{const lt=e.onToggleRotateMode();this.rotateBtn.classList.toggle("active",lt),lt&&this.showToast("Twist Challenge on — hold a piece & press Q/E or scroll to rotate")});const u=_t("button","hud-pill hud-btn");u.type="button",u.title="Highlight next piece (H)",u.appendChild(Qe(["M12 2l2.1 6.4L20.5 10l-6.4 1.6L12 18l-2.1-6.4L3.5 10l6.4-1.6L12 2z"])),u.appendChild(_t("span","hud-btn-label-sm","Hint")),u.addEventListener("click",()=>e.onHint());const d=_t("button","hud-pill hud-btn hud-btn-icon");d.type="button",d.title="Reset camera view (R)",d.setAttribute("aria-label","Reset camera view"),d.appendChild(Qe(["M15 3h6v6","M9 21H3v-6","M21 3l-7 7","M3 21l7-7"])),d.addEventListener("click",()=>e.onResetView());const f=_t("button","hud-pill hud-btn hud-btn-icon");f.type="button",f.title="Shuffle & restart puzzle",f.setAttribute("aria-label","Reset puzzle"),f.appendChild(Qe(["M3 12a9 9 0 1 0 3-6.7L3 8","M3 3v5h5"])),f.addEventListener("click",()=>{this.hideRevealCard(),e.onResetPuzzle()});const m=this.createMuteButton(e);this.puzzleRightGroup.append(c,this.guideBtn,this.rotateBtn,u,d,f,m),this.jungleLeftGroup=_t("div","hud-group hidden hud-overlay-left");const v=_t("button","hud-pill hud-btn hud-pill-jungle");v.type="button",v.appendChild(Qe(["M19 12H5","M12 19l-7-7 7-7"])),v.appendChild(_t("span",void 0,"Calendar")),v.addEventListener("click",()=>e.onBackToCalendar());const g=_t("div","hud-pill hud-pill-jungle");g.title="Hidden vegetables found across the Fiji jungle",g.appendChild(Qe(["M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z","M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"])),this.jungleCountEl=_t("span","hud-progress-count","0 / 5"),this.jungleDotsRow=_t("div","veg-dots-row"),g.append(this.jungleCountEl,this.jungleDotsRow),this.jungleLeftGroup.append(v,g),this.jungleRightGroup=_t("div","hud-group hidden hud-overlay-right");const p=_t("button","hud-pill hud-btn hud-pill-jungle");p.type="button",p.title="Send a golden breeze toward the nearest hidden vegetable (H)",p.appendChild(Qe(["M9.59 4.59A2 2 0 1 1 11 8H2","M12.59 19.41A2 2 0 1 0 14 16H2","M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2"])),p.appendChild(_t("span","hud-btn-label-sm","Breeze Hint")),p.addEventListener("click",()=>e.onJungleHint());const _=_t("button","hud-pill hud-btn hud-btn-icon hud-pill-jungle");_.type="button",_.title="Return to sunlit glade (R)",_.setAttribute("aria-label","Return to sunlit glade"),_.appendChild(Qe(["M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z","M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"])),_.addEventListener("click",()=>e.onJungleResetView());const y=_t("button","hud-pill hud-btn hud-btn-icon hud-pill-jungle");y.type="button",y.title="Re-hide all 5 vegetables",y.setAttribute("aria-label","Re-hide vegetables"),y.appendChild(Qe(["M3 12a9 9 0 1 0 3-6.7L3 8","M3 3v5h5"])),y.addEventListener("click",()=>{this.hideJungleRevealCard(),e.onJungleResetGame()});const x=this.createMuteButton(e);x.classList.add("hud-pill-jungle"),this.jungleRightGroup.append(p,_,y,x);const T=_t("div","hud-slot");T.append(this.calendarLeftGroup,this.puzzleLeftGroup,this.jungleLeftGroup);const E=_t("div","hud-slot");E.append(this.calendarRightGroup,this.puzzleRightGroup,this.jungleRightGroup),n.append(T,E),this.reticleWrap=_t("div","jungle-reticle-wrap hidden"),this.reticleDot=_t("div","jungle-reticle-dot"),this.reticlePrompt=_t("div","jungle-reticle-prompt hidden"),this.reticlePromptKey=_t("span","jungle-prompt-key","Click / E"),this.reticlePromptName=_t("span","jungle-prompt-name","Pick up"),this.reticlePrompt.append(this.reticlePromptKey,this.reticlePromptName),this.reticleWrap.append(this.reticleDot,this.reticlePrompt),this.toastEl=_t("div","hud-toast hidden");const b=_t("div","hud-bottom");this.previewCard=_t("div","portal-preview-card hidden"),this.previewTitle=_t("h2","portal-preview-title","Day 5 Portal"),this.previewDesc=_t("p","portal-preview-desc","This portal world is being crafted soon.");const C=_t("button","hud-pill hud-btn","Keep Exploring");C.type="button",C.addEventListener("click",()=>{this.hideMysteryPreview(),e.onDismissPreview()}),this.previewCard.append(this.previewTitle,this.previewDesc,C),this.revealCard=_t("div","reveal-card hidden"),this.revealCard.appendChild(_t("div","reveal-kicker","✦  Day 1 Secret Message Revealed  ✦")),this.revealCard.appendChild(_t("h1","reveal-message","let's make a game together!"));const S=_t("div","reveal-actions"),w=_t("button","hud-pill hud-btn hud-btn-primary","Inspect in 3D");w.type="button",w.addEventListener("click",()=>this.hideRevealCard());const L=_t("button","hud-pill hud-btn","Play Again");L.type="button",L.addEventListener("click",()=>{this.hideRevealCard(),e.onResetPuzzle()});const B=_t("button","hud-pill hud-btn","← Back to Calendar");B.type="button",B.addEventListener("click",()=>{this.hideRevealCard(),e.onBackToCalendar()}),S.append(w,L,B),this.revealCard.appendChild(S),this.jungleRevealCard=_t("div","reveal-card reveal-card-jungle hidden"),this.jungleRevealCard.appendChild(_t("div","reveal-kicker reveal-kicker-jungle","✦  All 5 Jungle Vegetables Found  ✦")),this.jungleRevealCard.appendChild(_t("h1","reveal-message reveal-message-jungle","Let's make vegetal potage!")),this.jungleRevealCard.appendChild(_t("p","reveal-submessage-jungle","(Like from the tokyo boat)"));const N=_t("div","reveal-veg-tags"),G=[["carrot","Carrot"],["pumpkin","Kabocha"],["turnip","Turnip"],["tomato","Tomato"],["leek","Leek"]];for(const[lt,mt]of G){const pt=_t("span","reveal-veg-chip");pt.appendChild(_t("span",`veg-dot veg-dot-${lt} found`)),pt.appendChild(document.createTextNode(mt)),N.appendChild(pt)}this.jungleRevealCard.appendChild(N);const W=_t("div","reveal-actions"),X=_t("button","hud-pill hud-btn hud-btn-jungle-primary","Keep Exploring");X.type="button",X.addEventListener("click",()=>this.hideJungleRevealCard());const K=_t("button","hud-pill hud-btn hud-pill-jungle","Play Again");K.type="button",K.addEventListener("click",()=>{this.hideJungleRevealCard(),e.onJungleResetGame()});const q=_t("button","hud-pill hud-btn hud-pill-jungle","← Back to Calendar");q.type="button",q.addEventListener("click",()=>{this.hideJungleRevealCard(),e.onBackToCalendar()}),W.append(X,K,q),this.jungleRevealCard.appendChild(W),this.hintBar=_t("div","hud-hint"),this.setCalendarHintText(),b.append(this.previewCard,this.revealCard,this.jungleRevealCard,this.hintBar),t.replaceChildren(n,this.reticleWrap,this.toastEl,b)}createMuteButton(t){const e=_t("button","hud-pill hud-btn hud-btn-icon");return e.type="button",e.title="Toggle sound effects",e.setAttribute("aria-label","Toggle sound effects"),this.renderSpeakerIcon(e,!1),this.muteButtons.push(e),e.addEventListener("click",()=>{const n=t.onToggleMute();for(const s of this.muteButtons)this.renderSpeakerIcon(s,n)}),e}renderSpeakerIcon(t,e){t.replaceChildren(Qe(e?["M11 5L6 9H2v6h4l5 4V5z","M23 9l-6 6","M17 9l6 6"]:["M11 5L6 9H2v6h4l5 4V5z","M15.54 8.46a5 5 0 0 1 0 7.07","M19.07 4.93a10 10 0 0 1 0 14.14"]))}setActiveSwatch(t){for(const[e,n]of this.swatchBtns)n.classList.toggle("active",e===t)}setCalendarHintText(){this.hintBar.replaceChildren(),this.hintBar.appendChild(document.createTextNode("Grab & drag a flap to ")),this.hintBar.appendChild(_t("strong",void 0,"tear it open")),this.hintBar.appendChild(document.createTextNode(" · Explore ")),this.hintBar.appendChild(_t("strong",void 0,"Day 1")),this.hintBar.appendChild(document.createTextNode(" or ")),this.hintBar.appendChild(_t("strong",void 0,"Day 3"))}setPuzzleHintText(){this.hintBar.replaceChildren(),this.hintBar.appendChild(_t("strong",void 0,"Drag pieces")),this.hintBar.appendChild(document.createTextNode(" onto the stand · ")),this.hintBar.appendChild(_t("strong",void 0,"Drag sky")),this.hintBar.appendChild(document.createTextNode(" to orbit in 3D · ")),this.hintBar.appendChild(_t("strong",void 0,"Scroll")),this.hintBar.appendChild(document.createTextNode(" to zoom"))}setJungleHintText(){this.hintBar.replaceChildren(),this.junglePointerLocked?(this.hintBar.appendChild(_t("strong",void 0,"WASD / Arrows")),this.hintBar.appendChild(document.createTextNode(" walk · ")),this.hintBar.appendChild(_t("strong",void 0,"Shift")),this.hintBar.appendChild(document.createTextNode(" sprint · ")),this.hintBar.appendChild(_t("strong",void 0,"C")),this.hintBar.appendChild(document.createTextNode(" crouch · ")),this.hintBar.appendChild(_t("strong",void 0,"H")),this.hintBar.appendChild(document.createTextNode(" breeze hint · ")),this.hintBar.appendChild(_t("strong",void 0,"Esc")),this.hintBar.appendChild(document.createTextNode(" cursor"))):(this.hintBar.appendChild(_t("strong",void 0,"Click jungle")),this.hintBar.appendChild(document.createTextNode(" to look freely (or drag) · ")),this.hintBar.appendChild(_t("strong",void 0,"WASD / Arrows")),this.hintBar.appendChild(document.createTextNode(" to walk · Find ")),this.hintBar.appendChild(_t("strong",void 0,"5 hidden vegetables")))}updateReticleVisibility(){const t=this.mode==="jungle"&&(this.junglePointerLocked||this.jungleHasTarget);this.reticleWrap.classList.toggle("hidden",!t),this.reticleDot.classList.toggle("hidden",!this.junglePointerLocked),this.reticleDot.classList.toggle("active",this.jungleHasTarget)}setMode(t){this.mode=t;const e=t==="calendar",n=t==="puzzle",s=t==="jungle";this.calendarLeftGroup.classList.toggle("hidden",!e),this.calendarRightGroup.classList.toggle("hidden",!e),this.puzzleLeftGroup.classList.toggle("hidden",!n),this.puzzleRightGroup.classList.toggle("hidden",!n),this.jungleLeftGroup.classList.toggle("hidden",!s),this.jungleRightGroup.classList.toggle("hidden",!s),t==="transition"?(this.hintBar.classList.add("hidden"),this.hideMysteryPreview(),this.hideRevealCard(),this.hideJungleRevealCard()):e?(this.setCalendarHintText(),this.hintBar.classList.toggle("hidden",this.calendarHintDismissed),this.hideRevealCard(),this.hideJungleRevealCard()):n?(this.setPuzzleHintText(),this.hintBar.classList.toggle("hidden",this.puzzleHintDismissed),this.hideMysteryPreview(),this.hideJungleRevealCard()):s&&(this.setJungleHintText(),this.hintBar.classList.remove("hidden"),this.hideMysteryPreview(),this.hideRevealCard()),this.updateReticleVisibility()}dismissCalendarHint(){this.calendarHintDismissed=!0,this.mode==="calendar"&&this.hintBar.classList.add("hidden")}dismissPuzzleHint(){this.puzzleHintDismissed=!0,this.mode==="puzzle"&&this.hintBar.classList.add("hidden")}updateProgress(t,e){this.progressCountEl.textContent=`${t} / ${e}`}updateJungleVegetables(t){const e=t.filter(n=>n.found).length;this.jungleCountEl.textContent=`${e} / ${t.length}`,this.jungleDotsRow.replaceChildren();for(const n of t){const s=_t("span",`veg-dot veg-dot-${n.id}${n.found?" found":""}`);s.title=n.found?`${n.name} (found!)`:"Hidden vegetable",s.setAttribute("aria-label",n.found?`${n.name} found`:"Hidden vegetable"),this.jungleDotsRow.appendChild(s)}}setJungleTarget(t){this.jungleHasTarget=t!==null,t?(this.reticlePromptName.textContent=`Pick up ${t.name}`,this.reticlePrompt.classList.remove("hidden")):this.reticlePrompt.classList.add("hidden"),this.updateReticleVisibility()}setJunglePointerLocked(t){this.junglePointerLocked=t,this.mode==="jungle"&&this.setJungleHintText(),this.updateReticleVisibility()}showRevealCard(){this.hintBar.classList.add("hidden"),this.revealCard.classList.remove("hidden")}hideRevealCard(){this.revealCard.classList.add("hidden")}showJungleRevealCard(){this.hintBar.classList.add("hidden"),this.jungleRevealCard.classList.remove("hidden")}hideJungleRevealCard(){this.jungleRevealCard.classList.add("hidden")}showMysteryPreview(t){this.previewTitle.textContent=`Day ${t.day} — Coming Soon`,this.previewDesc.textContent=t.subtitle,this.previewCard.classList.remove("hidden"),this.hintBar.classList.add("hidden")}hideMysteryPreview(){this.previewCard.classList.add("hidden")}setPortalFlash(t,e="ember"){this.portalFlash.classList.toggle("flash-jungle",e==="jungle"),this.portalFlash.style.opacity=String(Math.max(0,Math.min(1,t)))}showToast(t,e=3e3){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimeout!==null&&window.clearTimeout(this.toastTimeout),this.toastTimeout=window.setTimeout(()=>{this.toastEl.classList.add("hidden"),this.toastTimeout=null},e)}}const ku="advent_portals_opened_v1",Yn=1.08;function gy(){try{const i=window.localStorage.getItem(ku);if(!i)return[];const t=JSON.parse(i);return Array.isArray(t)?t.filter(e=>typeof e=="number"&&Number.isInteger(e)&&Cu.has(e)):[]}catch{return[]}}function Oh(i){try{const t=i.filter(e=>Number.isInteger(e)&&Cu.has(e));window.localStorage.setItem(ku,JSON.stringify(t))}catch{}}function Sa(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function wa(i){return 1-Math.pow(1-i,4)}function vy(){const i=document.getElementById("scene-canvas"),t=document.getElementById("hud-root");if(!i||!t)return;const e=new py,n=new zv({canvas:i,antialias:!0,powerPreference:"high-performance"}),s=Math.min(window.devicePixelRatio||1,2);n.setPixelRatio(s),n.setSize(window.innerWidth,window.innerHeight),n.shadowMap.enabled=!0,n.shadowMap.type=kh,n.toneMapping=Vh,n.toneMappingExposure=Yn,n.outputColorSpace=he;const r=z=>new xi(Math.max(1,Math.floor(window.innerWidth*s)),Math.max(1,Math.floor(window.innerHeight*s)),{minFilter:_n,magFilter:_n,format:Mn,type:z?Rs:Fn}),o=n.extensions.has("EXT_color_buffer_float")||n.extensions.has("EXT_color_buffer_half_float"),a=new Map([[1,r(!1)],[3,r(o)]]),l=new qe(42,window.innerWidth/Math.max(1,window.innerHeight),.08,480);let c="calendar",h=0,u=1,d=0,f=null,m=0;const v=z=>{i.classList.remove("cursor-grab","cursor-grabbing","cursor-pointer","cursor-move"),z!=="default"&&i.classList.add(`cursor-${z}`)};let g;const p=window.innerWidth/Math.max(1,window.innerHeight),_=new Nx(p,e,{onCursorChange:v,onProgressChange:(z,j)=>g?.updateProgress(z,j),onCompleted:()=>{window.setTimeout(()=>{c==="world"&&u===1&&g.showRevealCard()},900)},onFirstInteraction:()=>g?.dismissPuzzleHint(),onToast:z=>g?.showToast(z)}),y=new fy(p,n,e,{onCursorChange:v,onVegetablesChange:z=>g?.updateJungleVegetables(z),onTargetChange:z=>g?.setJungleTarget(z),onPointerLockStateChange:z=>g?.setJunglePointerLocked(z),onCompleted:()=>{window.setTimeout(()=>{c==="world"&&u===3&&g.showJungleRevealCard()},650)},onToast:z=>g?.showToast(z)}),x=new Map([[1,_],[3,y]]),T=(z,j)=>{x.has(z)&&(u=z,f=null,b.setActive(!1),v("default"),g.setMode("transition"),h=0,j>0?(c="pre-zoom",w=j):(c="zooming-in",q(),e.playPortalWhoosh(!0)))},E=()=>{if(c!=="world")return;const z=x.get(u);z?.setInteractive(!1),z?.onExitWorld?.(),v("default"),g.setMode("transition"),h=0,c="zooming-out",e.playPortalWhoosh(!1)},b=new jv(p,a,e,{onCursorChange:v,onFirstTearStarted:()=>g.dismissCalendarHint(),onDayOpened:z=>{Oh(b.getOpenedDays()),z.hasWorld&&x.has(z.day)?T(z.day,.42):(f=z.day,g.showMysteryPreview(z))},onPortalSelected:z=>{z.hasWorld&&x.has(z.day)?T(z.day,0):(f=z.day,g.showMysteryPreview(z))},onQuickTapHint:()=>{g.showToast("Hold & drag left to tear open the flap",2200)}});g=new my(t,{onBackToCalendar:E,onResealFlaps:()=>{f=null,g.hideMysteryPreview(),b.resealAllFlaps(),Oh([]),g.showToast("All 12 flaps re-sealed — drag any flap to tear it open again!")},onToggleMute:()=>e.toggleMute(),onColorwayChange:z=>_.setColorway(z),onToggleGuide:()=>_.toggleGuide(),onToggleRotateMode:()=>_.toggleRotateChallenge(),onHint:()=>_.triggerHint(),onResetPuzzle:()=>_.resetPuzzle(),onResetView:()=>_.resetCameraView(),onJungleHint:()=>y.triggerHint(),onJungleResetView:()=>{y.resetPlayerToSpawn(),g.showToast("Returned to the sunlit glade")},onJungleResetGame:()=>y.resetGame(),onDismissPreview:()=>{f=null}});const C=gy();C.length>0&&(b.restoreOpenedDays(C),g.dismissCalendarHint());const S=_.getProgress();g.updateProgress(S.placed,S.total),g.updateJungleVegetables(y.getVegetableStatuses()),g.setMode("calendar"),b.resize(window.innerWidth,window.innerHeight,s);let w=.42;const L=new P,B=new P,N=new P,G=new P,W=new P,X=new P,K=new P(0,1,0);function q(){L.copy(b.camera.position),B.set(0,.02,0)}i.addEventListener("contextmenu",z=>z.preventDefault()),i.addEventListener("pointermove",z=>{c==="calendar"?b.onPointerMove(z,i):c==="world"&&x.get(u)?.onPointerMove(z,i)}),i.addEventListener("pointerdown",z=>{c==="calendar"?b.onPointerDown(z,i):c==="world"&&x.get(u)?.onPointerDown(z,i)}),i.addEventListener("pointerup",z=>{c==="calendar"?b.onPointerUp(z,i):c==="world"&&x.get(u)?.onPointerUp(z,i)}),i.addEventListener("pointercancel",z=>{c==="calendar"?b.onPointerUp(z,i):c==="world"&&x.get(u)?.onPointerUp(z,i)}),i.addEventListener("wheel",z=>{c==="world"&&(z.preventDefault(),x.get(u)?.onWheel(z))},{passive:!1}),document.addEventListener("pointerlockchange",()=>{const z=document.pointerLockElement===i;z||(d=performance.now()),x.get(u)?.onPointerLockChange?.(z)}),window.addEventListener("blur",()=>{for(const z of x.values())z.onWindowBlur?.()}),window.addEventListener("keydown",z=>{if(z.key==="Escape"){if(c==="world"){if(document.pointerLockElement===i||performance.now()-d<350)return;E()}else f!==null&&(f=null,g.hideMysteryPreview());return}c==="world"&&x.get(u)?.onKeyDown(z)}),window.addEventListener("keyup",z=>{c==="world"&&x.get(u)?.onKeyUp?.(z)}),window.addEventListener("resize",()=>{const z=window.innerWidth,j=window.innerHeight,et=Math.min(window.devicePixelRatio||1,2);n.setPixelRatio(et),n.setSize(z,j);const Q=Math.max(1,Math.floor(z*et)),yt=Math.max(1,Math.floor(j*et));for(const Rt of a.values())Rt.setSize(Q,yt);b.resize(z,j,et),l.aspect=z/Math.max(1,j),l.updateProjectionMatrix();for(const Rt of x.values())Rt.resize(z,j)});function lt(z,j,et,Q,yt){const Rt=a.get(z);if(!Rt)return;const Lt=j.getPortalAnchorPose(),$t=et.position.x-Q.x,rt=et.position.y-Q.y;W.copy(Lt.position).sub(Lt.target).normalize(),X.crossVectors(K,W).normalize(),l.fov=et.fov,l.aspect=et.aspect,l.updateProjectionMatrix();const ot=z===3?.22:.34,R=z===3?.16:.28;l.position.copy(Lt.position).addScaledVector(X,$t*ot).addScaledVector(W,yt),l.position.y+=rt*R,l.lookAt(Lt.target);const vt=n.getRenderTarget();n.setRenderTarget(Rt),n.clear(),n.render(j.scene,l),n.setRenderTarget(vt)}function mt(z,j,et){for(const[Q,yt]of x)if(Q!==et&&b.isDayPortalVisible(Q)){yt.update(z,j);const Rt=b.getDayWorldCenter(Q);lt(Q,yt,b.camera,Rt,.9)}}let pt=performance.now(),Et=0;function Yt(z){requestAnimationFrame(Yt);const j=Math.max(0,Math.min(.05,(z-pt)/1e3));pt=z,Et+=j;const et=x.get(u)??_,Q=b.getDayWorldCenter(u),yt=et.getPortalAnchorPose(),Rt=et.getDefaultFov?.()??42,Lt=et.getToneMappingExposure?.()??Yn,$t=u===3?"jungle":"ember";if(c==="calendar"){if(n.toneMappingExposure=Yn,m+=((f!==null?1:0)-m)*Math.min(1,j*4.5),b.setLivePortalZoomFade(0),b.update(j,Et,m<.02),m>=.02&&f!==null){const ot=b.getDayWorldCenter(f);N.set(ot.x*.72,ot.y*.72,b.getBaseCameraZ()-4.1),b.camera.position.lerp(N,Math.min(1,j*5)),G.set(ot.x*.72,ot.y*.72,0),b.camera.lookAt(G)}mt(j,Et),n.render(b.scene,b.camera);return}if(c==="pre-zoom"){n.toneMappingExposure=Yn,h+=j,b.setLivePortalZoomFade(0),b.update(j,Et,!0),mt(j,Et),n.render(b.scene,b.camera),h>=w&&(h=0,q(),c="zooming-in",e.playPortalWhoosh(!0));return}if(c==="zooming-in"){h+=j;const ot=Math.min(1,h/1.32),R=.68;if(et.update(j,Et),b.update(j,Et,!1),W.copy(yt.position).sub(yt.target).normalize(),ot<R){n.toneMappingExposure=Yn;const vt=Sa(ot/R);b.camera.position.set(Bt.lerp(L.x,Q.x,vt),Bt.lerp(L.y,Q.y,vt),Bt.lerp(L.z,Q.z+.14,vt));const ht=Bt.lerp(B.x,Q.x,wa(ot/R)),At=Bt.lerp(B.y,Q.y,wa(ot/R));b.camera.lookAt(ht,At,Q.z-2),b.camera.fov=Bt.lerp(42,55,Math.sin(vt*Math.PI*.5)),b.camera.updateProjectionMatrix();const xt=Bt.smoothstep(ot/R,.62,.95);b.setLivePortalZoomFade(xt,u);const qt=Bt.lerp(.9,1.45,vt);lt(u,et,b.camera,Q,qt),mt(j,Et,u),n.render(b.scene,b.camera);const Mt=Math.pow(Bt.smoothstep(ot,.48,R),2)*.6;g.setPortalFlash(Mt,$t)}else{const vt=wa((ot-R)/(1-R));n.toneMappingExposure=Bt.lerp(Yn,Lt,vt);const ht=Bt.lerp(1.45,0,vt);et.camera.position.copy(yt.position).addScaledVector(W,ht),et.camera.lookAt(yt.target),et.camera.fov=Bt.lerp(55,Rt,vt),et.camera.updateProjectionMatrix(),g.setPortalFlash((1-vt)*.6,$t),n.render(et.scene,et.camera)}ot>=1&&(g.setPortalFlash(0,$t),n.toneMappingExposure=Lt,et.camera.fov=Rt,et.camera.updateProjectionMatrix(),u===1?_.resetCameraView():u===3&&y.resetPlayerToSpawn(),et.onEnterWorld?.(),et.setInteractive(!0),c="world",g.setMode(u===3?"jungle":"puzzle"));return}if(c==="zooming-out"){h+=j;const ot=Math.min(1,h/1.05),R=.24;if(et.update(j,Et),b.update(j,Et,!1),W.copy(yt.position).sub(yt.target).normalize(),ot<R){const vt=Sa(ot/R);n.toneMappingExposure=Bt.lerp(Lt,Yn,vt),N.copy(yt.position).addScaledVector(W,1.4),et.camera.position.lerp(N,Math.min(1,j*8+vt*.25)),et.camera.lookAt(yt.target),et.camera.fov=Bt.lerp(Rt,52,vt),et.camera.updateProjectionMatrix(),g.setPortalFlash(vt*.38,$t),n.render(et.scene,et.camera)}else{n.toneMappingExposure=Yn;const vt=Sa((ot-R)/(1-R));b.camera.position.set(Bt.lerp(Q.x,0,vt),Bt.lerp(Q.y,.05,vt),Bt.lerp(Q.z+.16,b.getBaseCameraZ(),vt)),b.camera.lookAt(Bt.lerp(Q.x,0,vt),Bt.lerp(Q.y,.02,vt),Bt.lerp(Q.z-2,0,vt)),b.camera.fov=Bt.lerp(52,42,vt),b.camera.updateProjectionMatrix(),b.setLivePortalZoomFade(1-Bt.smoothstep(vt,.04,.35),u);const ht=Bt.lerp(1.4,.9,vt);lt(u,et,b.camera,Q,ht),mt(j,Et,u),n.render(b.scene,b.camera),g.setPortalFlash((1-Bt.smoothstep(vt,0,.35))*.38,$t)}ot>=1&&(g.setPortalFlash(0,$t),n.toneMappingExposure=Yn,b.camera.fov=42,b.camera.updateProjectionMatrix(),b.setLivePortalZoomFade(0),b.setActive(!0),c="calendar",g.setMode("calendar"));return}n.toneMappingExposure=Lt,et.update(j,Et),n.render(et.scene,et.camera)}requestAnimationFrame(Yt)}vy();
