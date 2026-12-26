/* Built by tools/bundle.py. Edit the files in js/ and vendor/ instead. */
(() => {
const $parts = {};

// ---- vendor/landing.js
$parts["landing.js"] = (() => {
/* The part algotrade.hr does not have: where the funnel's candles go when the scroll continues.
   black-hole.js reads LAND while it draws; js/calendar.js fills in the places. */
const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const ease = (x) => { const t = clamp(x); return t * t * t * (t * (t * 6 - 15) + 10); };

const CELL = {
  size: 4,
};

const NOWHERE = { k: -1, l: 0, body: [0, 0, 0, 0, 0, 0], wick: [0, 0, 0, 0, 0] };
const FIRST = 8; // the outermost candle that is fully drawn
const SWALLOW = 0.62, FLIGHT = 0.5; // shares of the landing

const LAND = {
  target: 0, now: 0,
  plot: [-1, -1, 1, 1], cols: [18, 0.5], items: [], ringMax: 19,
  down: false, // phones: the chart lies down, time runs down the screen
  clock: 0, last: null, fall: 0,

  /** The hole hangs above the title; on the way in it comes to the middle, where the funnel opens. */
  lift() { return this.liftAt(this.fall); },
  liftAt(fall) { return 1 - ease(fall / 0.8); },

  /** The original scene's measures, on its image plane (tan of the angle from the hole): width of the
      logo and its upper edge under the hole. The second set is the original one for phones. */
  sizes: { wide: { logo: 1.12, top: 0.2025 }, compact: { logo: 0.8, top: 0.2025 } },
  /** Where that stands on the canvas: pixels for one unit, and the place of the hole. */
  frame: { unit: 1000, x: 720, y: 360, logo: 1.12, top: 0.2025 },
  view(w, h, params) {
    const { unit, x, y, logo, top } = this.frame;
    return { P: { ...params, bhX: 2 * x / w - 1, bhY: 1 - 2 * y / h, logoX: 0, logoW: logo, logoTop: -top }, tx: w / 2 / unit, ty: h / 2 / unit };
  },

  /** Takes the scene's time, returns the funnel's: it stops flowing while candles land. */
  tick(time) {
    const dt = this.last === null ? 0 : clamp(time - this.last, 0, 0.1);
    this.last = time;
    this.now += (this.target - this.now) * (1 - Math.exp(-dt / 0.09));
    if (Math.abs(this.target - this.now) < 1e-4) this.now = this.target;
    this.clock += dt * (1 - ease(this.now / 0.15));
    return this.clock;
  },
  /** The hole swallows the funnel's grid from the edge inwards: the radius that is still there. */
  edge(outer) { return outer * (1 - clamp(this.now / SWALLOW)) + 0.4 * clamp(this.now / SWALLOW); },
  open() { return this.now < SWALLOW; },
  /** The chart's paper is ruled from left to right, under the candles as they land; lying down, from the top. */
  ruled() {
    const [l, b, r, t] = this.plot, e = ease((this.now - 0.3) / 0.6);
    return this.down ? t - (t - b + 0.04) * e : l + (r - l + 0.04) * e;
  },
  /** The place of the candle in this slot of the spiral, if it has one. */
  of(slot) {
    if (this.now <= 0) return NOWHERE;
    const n = Math.floor(slot) - FIRST, k = n >= 0 && n % 2 === 0 ? n / 2 : -1;
    const it = this.items[k];
    if (!it) return NOWHERE;
    const l = ease((this.now - 0.04 - 0.4 * (k / this.items.length)) / FLIGHT) // let go as the edge of the grid passes it;
    return { k, l, body: [it.x, it.bottom, it.top, it.half, l, it.tint], wick: [it.x, it.low, it.high, l, it.tint] };
  },
  alpha(a, to) { return to.k >= 0 ? a + (1 - a) * Math.min(1, to.l * 4) : a; },
  /** Candles without a date go down with the grid. */
  size(slot, to) { return to.k >= 0 || this.now <= 0 ? 1 : 1 - ease((this.now - 0.005 * slot) / 0.14); },
};
return { CELL, LAND };
})();

// ---- vendor/well.js
$parts["well.js"] = (() => {
function e(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var t={width:1800,height:420,throatY:165,unit:25},n={horizon:1,photon:1.5,diskIn:3,diskOut:13,edge:20},r=Math.PI*2,i=Math.PI/180,a={elevation:48*i,distance:40,roll:-5*i},o={ring:.34,horizon:.7,photon:1,disk:.95,radial:.26},s={count:80,from:20,to:1.25,startAngle:150*i,sweep:450*i,perSecond:.3,range:3.6,lift:.15,halfBody:.3,seed:7},c=[.08,.14,.22,.34,.5,.72,1],l=.045;function u(e){return 2*Math.sqrt(Math.max(e-1,0))}function d(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function f(e,t,n){let r=u(e),i=u(t);return Array.from({length:n},(e,t)=>1+((r+(t+1)/(n+1)*(i-r))/2)**2)}function p(e){let{horizon:t,photon:r,diskIn:i,diskOut:a,edge:o}=n,[s,c,l,u]=e===`full`?[1,2,8,4]:[0,1,4,2];return[t,...f(t,r,s),r,...f(r,i,c),i,...f(i,a,l),a,...f(a,o,u)]}var m=e=>50;function h(e){let{ring:t,horizon:r,photon:i,disk:a}=o;return e===n.diskIn||e===n.diskOut?{ink:`accent`,strength:a}:e===n.photon?{ink:`ink`,strength:i}:e===n.horizon?{ink:`ink`,strength:r}:{ink:`ink`,strength:t}}var g=e=>1-d(n.diskOut,n.edge,e),_=e=>d(0,.14,e);function v(e,n){let r=Math.sin(a.elevation),i=Math.cos(a.elevation),o=Math.sin(a.roll),s=Math.cos(a.roll),c=-a.distance*i,l=a.distance*r,d=e/2,f=t.throatY*n,p={x:0,y:0,flatX:0,flatY:0,depth:0,focal:t.unit*n*a.distance,project(e,t,n){let a=t-c,u=n-l,m=a*i-u*r,h=p.focal/m;p.flatX=e*h,p.flatY=-(a*r+u*i)*h,p.depth=m,p.x=d+p.flatX*s-p.flatY*o,p.y=f+p.flatX*o+p.flatY*s},place(e,t,n){n.push(d+e*s-t*o,f+e*o+t*s)},facing(e,t,n){let r=-e*t,i=c-e*n,a=l-u(e),o=Math.sqrt(Math.max(e-1,0));return(-t*r-n*i+o*a)/(Math.hypot(r,i,a)*Math.sqrt(e))}};return p}function y(e){if(e<l)return-1;let t=0;for(let n=1;n<c.length;n++)Math.abs(c[n]-e)<Math.abs(c[t]-e)&&(t=n);return t}function b(){let e={ink:c.map(()=>[]),accent:c.map(()=>[])},t=`ink`,n=1,r=null,i=-1,a=!1,o=0,s=0,l=0;return{begin(e,i){t=e,n=i,r=null,a=!1},point(c,u,d){if(a){let a=y(n*(d+l)/2);a<0?r=null:r&&a===i?r.push(c,u):(r=[o,s,c,u],i=a,e[t][a].push(r))}a=!0,o=c,s=u,l=d},strokes(){let t=[];for(let n of[`ink`,`accent`])e[n].forEach((e,r)=>{e.length>0&&t.push({ink:n,alpha:c[r],lines:e})});return t}}}var x;function S(){if(x)return x;let{count:t,range:n,seed:r}=s,i=e(r),a=n/2,o=.27,c=[],l=a,u=!0;for(let e=0;e<t;e++){let e=.65+.3*(l-a)/a+(u?.12:-.12);u=i()<Math.min(.92,Math.max(.08,e));let t=(.4+i()*.95)*(i()<.12?1.5:1),n=u?-t:t;c.push(n),l+=n+o}let d=o-(l-a)/t,f=[],p=1/0;l=a;for(let e of c){let t=l,n=l+e,r=Math.max(t,n)+(i()<.5?i()*.55:.08),a=Math.min(t,n)-(.15+i()*.95)*(i()<.75?1:.3);f.push({open:t,close:n,high:r,low:a}),l=n+d,p=Math.min(p,a)}return x=f.map(e=>({open:e.open-p,close:e.close-p,high:e.high-p,low:e.low-p})),x}var C=s.lift,w=Math.log(s.from/s.to)/s.sweep,T=(s.from-s.to)/s.count,E=T*Math.sqrt(1+w*w)/w;function D(e){let t=s.from-e*T;return{r:t,angle:s.startAngle+Math.log(s.from/t)/w}}var O=s.count;function k(e,t=0){let{count:n,perSecond:r,halfBody:i}=s,a=e*r+t;return S().map((e,t)=>{let r=((t+a)%n+n)%n,o=r/n,{r:s,angle:c}=D(r),l=.4+.6*d(1.4,7,s),u=Math.max(e.open,e.close),f=Math.min(u-.12,Math.min(e.open,e.close));return{slot:r,r:s,angle:c,fade:d(0,.1,o)*(1-d(.9,1,o)),rising:e.close>e.open,top:u*l,bottom:f*l,high:e.high*l,low:e.low*l,half:i*E*l}})}function A(e,t){let n=[],r=(t,n)=>{let{r,angle:i}=D(t);e.project(r*Math.cos(i),r*Math.sin(i),u(r)+C+n)};for(let i of k(t)){let{slot:t,r:a,angle:o}=i,s=i.fade*_(e.facing(a,Math.cos(o),Math.sin(o)));if(s<l)continue;r(t-.5,0);let c=e.flatX,u=e.flatY;r(t+.5,0);let d=e.flatX-c,f=e.flatY-u,p=1.2*d*f/(d*d+f*f||1),m=[];r(t,i.top);let h=i.half*e.focal/e.depth,g=e.depth;e.place(e.flatX-h,e.flatY-p*h,m),e.place(e.flatX+h,e.flatY+p*h,m),r(t,i.bottom),e.place(e.flatX+h,e.flatY+p*h,m),e.place(e.flatX-h,e.flatY-p*h,m);let v=[];r(t,i.low),v.push(e.x,e.y),r(t,i.high),v.push(e.x,e.y),n.push({candle:{rising:i.rising,alpha:Math.round(s*100)/100,body:m,wick:v},depth:g})}return n.sort((e,t)=>t.depth-e.depth).map(e=>e.candle)}function j(e){let{width:t,scale:i,time:a,detail:s}=e,c=v(t,i),l=b(),d=s===`full`;for(let e of p(s)){let{ink:t,strength:n}=h(e),i=Math.min(128,Math.max(28,Math.round((d?28:16)*Math.sqrt(e)))),a=u(e),o=g(e);l.begin(t,n);for(let t=0;t<=i;t++){let n=t%i/i*r,s=Math.cos(n),u=Math.sin(n);c.project(e*s,e*u,a),l.point(c.x,c.y,o*_(c.facing(e,s,u)))}}let f=m(s),y=u(n.edge),x=Math.ceil(y/(d?.24:.5)),S=a/360*r;for(let e=0;e<f;e++){let t=e/f*r+S,n=Math.cos(t),i=Math.sin(t);l.begin(`ink`,o.radial);for(let e=0;e<=x;e++){let t=e/x*y,r=1+(t/2)**2;c.project(r*n,r*i,t),l.point(c.x,c.y,g(r)*_(c.facing(r,n,i)))}}return{strokes:l.strokes(),candles:A(c,a)}}
return { a: t, c: k, d: p, i: n, l: D, n: C, o: j, r: o, s: u, t: O, u: m };
})();

// ---- vendor/params.js
$parts["params.js"] = (() => {
var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},n={heroDist:30,heroEl:10,roll:-7,fov:.42,bhX:0,bhY:.2,textOn:!0,textD:16,logoX:0,logoY:-.255,logoW:1.12,sublines:!0,textGlow:.55,textOpacity:.9,ghost:.12,ghostAway:1,textSharp:!0,showRef:!1,showSoft:!1,diskIn:3,diskOut:13,diskGain:2.4,diskHeat:1,diskFalloff:3.2,diskOpacity:.9,diskSpeed:1,doppler:.55,turb:.85,rings:.6,spin:-1,exposure:1,bloom:.9,bloomThreshold:.85,stars:1,dust:1,nebula:1,grain:.03,vignette:.6,parallaxAz:6,parallaxEl:3.5,parallaxSettle:2.4,intro:!0,introDur:6.5,introAz:10,introEl:31,introDist:1.3,returnToHero:!0,fallDist:.35,fallEl:0,fallElBy:.25,fallTextFrom:.3,fallTextTo:.6,fallFade:.34,stepK:.14,maxSteps:220,maxPixels:2.25,adaptive:!0};Object.freeze(n);var r=Object.freeze({logoW:.8,logoY:-.24,bhY:.3}),i=Object.freeze({"Lens · text deep behind (default)":{},"Gentle · text close behind":{textD:6,introAz:-70,introEl:20,introDist:1.7,parallaxAz:7,parallaxEl:4},"Ring · hole in front of the wordmark":{textD:14,logoY:0,logoW:1.34,bhY:.04,sublines:!1,ghost:1,introAz:40,introEl:8,introDist:1.4}}),a=Object.freeze({heroDist:[`lut`,`layout`],textD:[`lut`,`layout`],stepK:[`lut`,`layout`],fov:[`layout`],bhX:[`layout`],bhY:[`layout`],logoX:[`layout`],logoY:[`layout`],logoW:[`layout`],sublines:[`lockup`],maxPixels:[`targets`]});function o(e){let t={};for(let[r,i]of Object.entries(e)){if(!Object.hasOwn(n,r))continue;let e=typeof n[r];(e===`boolean`&&typeof i==`boolean`||e===`number`&&typeof i==`number`&&Number.isFinite(i))&&(t[r]=i)}return t}function s(e){let t=new Set;for(let n of Object.keys(e))for(let e of a[n]??[])t.add(e);return t}
return { a: o, i: s, n: n, o: t, r: i, t: r };
})();

// ---- vendor/black-hole.js
$parts["black-hole.js"] = (() => {
/* Copied from https://algotrade.hr (mount.BWskmxo8.js), then extended with the landing in the calendar.
   Every edit is listed in vendor/README.md. */
const { c: e, d: t, i: n, l: r, n: i, r: a, s: o, t: s, u: c } = $parts["well.js"];const { a: l, i: u, n: d, o: f, t: p } = $parts["params.js"];const { LAND: LAND } = $parts["landing.js"];var h=.5,g=.1,_=1.5,v=Math.PI/180,y=(e,t,n)=>Math.min(Math.max(e,t),n),b=(e,t,n)=>{let r=y((n-e)/(t-e),0,1);return r*r*(3-2*r)},x=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],S=e=>{let t=Math.hypot(e[0],e[1],e[2]);return[e[0]/t,e[1]/t,e[2]/t]},C=(e,t,n,r)=>[e[0]*t+n[0]*r,e[1]*t+n[1]*r,e[2]*t+n[2]*r];function w(e,t,n,r){let i=e*v,a=y(t,-86,86)*v,o=r*v,s=[n*Math.cos(a)*Math.sin(i),n*Math.sin(a),n*Math.cos(a)*Math.cos(i)],c=S([-s[0],-s[1],-s[2]]),l=S(x(c,[0,1,0])),u=x(l,c),d=Math.cos(o),f=Math.sin(o);return{pos:s,fwd:c,right:C(l,d,u,f),up:C(l,-f,u,d)}}function T(e){return 1-(1-e*e*(3-2*e))**2.2}function E(){return{cam:{az:0,el:0,dist:1},pointer:{x:0,y:0,ax:0,ay:0,sx:0,sy:0,seen:!1},drag:{active:!1,pending:!1,pointerId:-1,startX:0,startY:0,az:0,el:0,vaz:0,vel:0,lastX:0,lastY:0,releasedAt:-1e9},intro:{t:1,playing:!1}}}var ee=Object.freeze({dist:1,el:0,hold:1,text:1,light:1}),D=Math.sqrt(3)*_;function O(e,t=D){return t/Math.sqrt(Math.max(e*e-t*t,1e-9))}var k={wider:1.008,perRadius:9e-4,at:10.5,lift:8e-4};function A(e){return{tan:O(e,D*(k.wider+k.perRadius*(e-k.at))),lift:k.lift}}function te(e,t){let n=y(e,0,1);if(!(n>0))return ee;let r=y(t.fallTextFrom,0,1);return{dist:Math.exp(Math.log(Math.max(t.fallDist,.001))*n),el:t.fallEl*b(0,y(t.fallElBy,.001,1),n),hold:1-n,text:1-b(r,Math.max(t.fallTextTo,r+.001),n),light:1-b(1-y(t.fallFade,.001,1),1,n)}}function ne(e,t,n,r,i,a=ee){let{cam:o,pointer:s,drag:c,intro:l}=e;l.playing&&(l.t=Math.min(1,l.t+n/t.introDur),l.t>=1&&(l.playing=!1));let u=1-T(l.t);if(t.parallaxSettle>0){let e=1-Math.exp(-n/t.parallaxSettle);s.ax+=(s.x-s.ax)*e,s.ay+=(s.y-s.ay)*e}else s.ax=s.ay=0;let d=i?0:y(s.x-s.ax,-1,1),f=i?0:y(s.y-s.ay,-1,1),p=1-Math.exp(-n*3.2);if(s.sx+=(d-s.sx)*p,s.sy+=(f-s.sy)*p,!c.active){c.az+=c.vaz*n,c.el+=c.vel*n;let i=Math.exp(-n*3.5);if(c.vaz*=i,c.vel*=i,ie(e,t.heroEl),t.returnToHero&&r-c.releasedAt>1.4){Math.abs(c.az)>180&&(c.az-=360*Math.round(c.az/360));let e=1-Math.exp(-n*1.6);c.az-=c.az*e,c.el-=c.el*e}}let m=(1-u)*(c.active?.25:1),{hold:h}=a;o.az=t.introAz*u+s.sx*t.parallaxAz*m*h+c.az*h,o.el=t.introEl*u-s.sy*t.parallaxEl*m*h+c.el*h+a.el,o.dist=(1+(t.introDist-1)*u)*a.dist}function re(e,t,n,r){let{pointer:i}=e;i.x=t,i.y=n,i.seen||(i.seen=!0,r>0&&(i.ax=i.x,i.ay=i.y))}function ie(e,t){let{drag:n}=e,r=-86-t,i=86-t;(n.el<r||n.el>i)&&(n.el=y(n.el,r,i),n.vel=0)}function ae(e,t,n,r){let{drag:i}=e,a=-t*.22,o=n*.18;i.az+=a,i.el+=o,i.vaz=a*60*.5,i.vel=o*60*.5,ie(e,r)}function oe(e,t){return Math.hypot(e,t)<10?`wait`:Math.abs(e)>=Math.abs(t)*1.2?`orbit`:`scroll`}var se={title:`Algotrade Hackathon 2027`,eventLeft:`HACKATHON`,eventRight:`2027`,accentChars:1,tagline:`The Premier Algorithmic Trading Competition`},ce=`/_astro/poppins-latin-300-normal.Dku2WoCh.woff2`,j=`/_astro/poppins-latin-400-normal.cpxAROuN.woff2`,le=`/_astro/poppins-latin-600-normal.zEkxB9Mr.woff2`,ue=`AlgotradeHeroPoppins`,de={300:ce,400:j,600:le};function fe(e,t={}){let n=new Map,r=!1,i=r=>{let i=n.get(r);if(!i){let a=t[r]??de[r],o=new FontFace(ue,`url("${a}") format("woff2")`,{weight:String(r),style:`normal`});e.fonts.add(o),i={face:o,loaded:o.load()},n.set(r,i)}return i.loaded};return{family:ue,async load(e){r||await Promise.all(e.map(i))},dispose(){r=!0;for(let{face:t}of n.values())e.fonts.delete(t);n.clear()}}}var M=()=>({px:0,pz:0,vx:0,vz:0,ax:0,az:0,r2:0});function pe(e,t,n){let r=1/Math.hypot(n,1);e.px=0,e.pz=t,e.vx=n*r,e.vz=-r;let i=e.px*e.vz-e.pz*e.vx,a=i*i;e.r2=e.px*e.px+e.pz*e.pz;let o=-_*a/(e.r2*e.r2*Math.sqrt(e.r2));return e.ax=o*e.px,e.az=o*e.pz,a}function me(e,t,n,r){let i=Math.sqrt(e.r2),a=r*Math.max(i-h,g);t.px=e.px+e.vx*a+.5*e.ax*a*a,t.pz=e.pz+e.vz*a+.5*e.az*a*a,t.r2=t.px*t.px+t.pz*t.pz;let o=-_*n/(t.r2*t.r2*Math.sqrt(t.r2));t.ax=o*t.px,t.az=o*t.pz,t.vx=e.vx+.5*(e.ax+t.ax)*a,t.vz=e.vz+.5*(e.az+t.az)*a}function he(e,t,n,r,i=600){let a=M(),o=M(),s=pe(a,e,t);for(let e=0;e<i;e++){me(a,o,s,r);let e=a.pz+n,t=o.pz+n;if(e*t<0){let n=e/(e-t),r=a.px+(o.px-a.px)*n,i=a.pz+(o.pz-a.pz)*n;return r*r+i*i>1?r:NaN}if(o.r2<1||o.r2>4e6&&o.px*o.vx+o.pz*o.vz>0)return NaN;let i=a;a=o,o=i}return NaN}function N(e,t,n,r=600){let i=M(),a=M(),o=pe(i,e,t);for(let t=0;t<r;t++){me(i,a,o,n);let t=i;if(i=a,a=t,i.r2<1)return!0;if(i.r2>e*e*4&&i.px*i.vx+i.pz*i.vz>0)return!1}return!0}function ge(e,t){let n=0,r=8/e;for(let i=0;i<40;i++){let i=.5*(n+r);N(e,i,t)?n=i:r=i}return .5*(n+r)}function _e(e){let{D0:t,d:n,stepK:r,N:i=2048,k:a=8,Rmax:o=600}=e,s=o/(o+a),c=o/Math.max(t+n,1)*1.4+1,l=1.6,u=14e3,d=6e3,f=new Float64Array(20001),p=new Float64Array(20001),m=0;for(let e=0;e<=u;e++)f[m++]=l*e/u;let h=(c/l)**(1/d);for(let e=1,t=l;e<=d;e++)t*=h,f[m++]=t;for(let e=0;e<m;e++)p[e]=he(t,f[e],n,r);let g=[],_=[],v=m-1;for(;v>=0;v--){let e=p[v];if(!(e>=0)||g.length&&e>=g[g.length-1])break;g.push(e),_.push(f[v])}let y=NaN;if(v>=0&&p[v]<0&&g.length){let e=g[g.length-1],t=_[_.length-1],n=p[v],r=f[v];y=r+(t-r)*(0-n)/(e-n),g.push(0),_.push(y)}g.reverse(),_.reverse();let b=g.length?g[0]:1/0,x=ge(t,r),S=new Float32Array(i),C=0;for(let e=0;e<i;e++){let t=e/(i-1)*s,n=a*t/(1-t);if(n<b||!g.length){S[e]=-1;continue}for(;C<g.length-2&&g[C+1]<n;)C++;let r=g[C],o=g[C+1],c=o>r?Math.min(Math.max((n-r)/(o-r),0),1):0;S[e]=_[C]+(_[C+1]-_[C])*c}return{lut:S,N:i,k:a,uMax:s,Rmin:b,tEinstein:y,tShadow:x}}function ve(e){let t=0;for(let n=0;n<e.N;n++)e.lut[n]===-1&&t++;return{N:e.N,k:e.k,uMax:e.uMax,Rmin:e.Rmin,tEinstein:e.tEinstein,tShadow:e.tShadow,first:e.lut[0],last:e.lut[e.N-1],hidden:t}}var ye=class extends Error{numberedSource;constructor(e,t=``){super(e),this.name=`ShaderError`,this.numberedSource=t}};function be(e){let t=e.getExtension(`WEBGL_debug_renderer_info`),n=[e.getParameter(e.RENDERER),t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``];return/swiftshader|llvmpipe|softpipe|software|basic render/i.test(n.join(` `))}function xe(e,t,n){let r=e.createShader(t);if(!r)throw new ye(`Shader could not be created (context lost?)`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);e.deleteShader(r);let i=n.split(`
`).map((e,t)=>`${String(t+1).padStart(4)}: ${e}`).join(`
`);throw new ye(`Shader compile failed:
`+t,i)}return r}function Se(e,t,n){let r=e.createProgram(),i=xe(e,e.VERTEX_SHADER,t),a;try{a=xe(e,e.FRAGMENT_SHADER,n)}catch(t){throw e.deleteShader(i),e.deleteProgram(r),t}if(e.attachShader(r,i),e.attachShader(r,a),e.bindAttribLocation(r,0,`aPos`),e.linkProgram(r),e.detachShader(r,i),e.detachShader(r,a),e.deleteShader(i),e.deleteShader(a),!e.getProgramParameter(r,e.LINK_STATUS)){let t=e.getProgramInfoLog(r);throw e.deleteProgram(r),new ye(`Program link failed:
`+t)}let o={},s=e.getProgramParameter(r,e.ACTIVE_UNIFORMS);for(let t=0;t<s;t++){let n=e.getActiveUniform(r,t);n&&(o[n.name]={loc:e.getUniformLocation(r,n.name),type:n.type})}function c(t){for(let n in t){let r=o[n];if(!r)continue;let i=t[n];switch(r.type){case e.FLOAT:e.uniform1f(r.loc,i);break;case e.INT:case e.BOOL:e.uniform1i(r.loc,i);break;case e.FLOAT_VEC2:e.uniform2fv(r.loc,i);break;case e.FLOAT_VEC3:e.uniform3fv(r.loc,i);break;case e.FLOAT_VEC4:e.uniform4fv(r.loc,i);break;case e.SAMPLER_2D:{let t=i;e.activeTexture(e.TEXTURE0+t.unit),e.bindTexture(e.TEXTURE_2D,t.tex),e.uniform1i(r.loc,t.unit);break}default:throw Error(`Unhandled uniform type for ${n}`)}}}return{set:c,use:()=>e.useProgram(r),dispose:()=>e.deleteProgram(r)}}function Ce(e){let t=e.createVertexArray();e.bindVertexArray(t);let n=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),{draw:()=>{e.bindVertexArray(t),e.drawArrays(e.TRIANGLES,0,3)},dispose:()=>{e.deleteVertexArray(t),e.deleteBuffer(n)}}}function we(e,t,n){let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,t,n,0,e.RGBA,e.HALF_FLOAT,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,r,0);let a=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,null);let o=()=>{e.deleteTexture(r),e.deleteFramebuffer(i)};if(!a)throw o(),Error(`Framebuffer incomplete`);return{tex:r,fbo:i,w:t,h:n,dispose:o}}function Te(e,t){let{w:n,h:r}=t,i=(t,i,a)=>{let o=e.createTexture();return e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,t,n,r,0,i,a,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),o},a=i(e.RGBA16F,e.RGBA,e.HALF_FLOAT),o=i(e.RG8,e.RG,e.UNSIGNED_BYTE),s=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,s),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.tex,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,a,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT2,e.TEXTURE_2D,o,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1,e.COLOR_ATTACHMENT2]);let c=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,null);let l=()=>{e.deleteTexture(a),e.deleteTexture(o),e.deleteFramebuffer(s)};if(!c)throw l(),Error(`Framebuffer incomplete`);return{tex:a,seen:o,fbo:s,w:n,h:r,dispose:l}}function Ee(e,t){let{w:n,h:r,data:i,internal:a,format:o,type:s,filter:c}=t,l=e.createTexture();return e.bindTexture(e.TEXTURE_2D,l),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,a,n,r,0,o,s,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,c),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),{tex:l,dispose:()=>e.deleteTexture(l)}}function De(e,t){let n=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,n),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,t.w,t.h);let r=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t.tex,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,n);let i=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;e.bindFramebuffer(e.FRAMEBUFFER,null);let a=()=>{e.deleteFramebuffer(r),e.deleteRenderbuffer(n)};if(!i)throw a(),Error(`Framebuffer incomplete`);return{fbo:r,dispose:a}}function Oe(e,t,n,r){let i=n.reduce((e,t)=>e+t,0)*4,a=0;n.forEach((n,o)=>{e.enableVertexAttribArray(t+o),e.vertexAttribPointer(t+o,n,e.FLOAT,!1,i,a),r&&e.vertexAttribDivisor(t+o,1),a+=n*4})}function ke(e,t){let n=e.createVertexArray();e.bindVertexArray(n);let r=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t.vertices,e.STATIC_DRAW),Oe(e,0,t.layout,!1);let i=e.createBuffer();e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,i),e.bufferData(e.ELEMENT_ARRAY_BUFFER,t.indices,e.STATIC_DRAW);let a=null,o=0,s=0;return t.instances&&(o=t.instances.layout.reduce((e,t)=>e+t,0),a=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,t.instances.capacity*o*4,e.DYNAMIC_DRAW),Oe(e,t.layout.length,t.instances.layout,!0)),e.bindVertexArray(null),{setInstances(t,n){a&&(s=n,e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferSubData(e.ARRAY_BUFFER,0,t,0,n*o))},draw(){e.bindVertexArray(n);let r=t.indices.length;a?s>0&&e.drawElementsInstanced(e.TRIANGLES,r,e.UNSIGNED_SHORT,0,s):e.drawElements(e.TRIANGLES,r,e.UNSIGNED_SHORT,0)},dispose(){e.deleteVertexArray(n),e.deleteBuffer(r),e.deleteBuffer(i),e.deleteBuffer(a)}}}var P=n.diskOut,Ae=o(P),F={caughtFrom:.5,caughtAt:.15,meshLead:.06,grownBy:.46,tiltFrom:.1,tiltBy:.86,restBy:.9,candlesFrom:.2,candlesBy:.82,releaseFrom:.74,swirl:.5,flow:5},je=n.horizon*.9,Me=n.edge*1.05;function Ne(e,t,n,r){let i=e*v,a=y(t,-90,90)*v,o=r*v,s=[Math.cos(a)*Math.sin(i),Math.sin(a),Math.cos(a)*Math.cos(i)],c=[-s[0],-s[1],-s[2]],l=[Math.cos(i),0,-Math.sin(i)],u=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],d=Math.cos(o),f=Math.sin(o);return{pos:[n*s[0],Ae+n*s[1],n*s[2]],fwd:c,right:[l[0]*d+u[0]*f,l[1]*d+u[1]*f,l[2]*d+u[2]*f],up:[u[0]*d-l[0]*f,u[1]*d-l[1]*f,u[2]*d-l[2]*f]}}var Pe=e=>Array.from({length:48},(t,n)=>[e,n/48*Math.PI*2,0]),I=Pe(17),L=Pe(P),R=Array.from({length:12},(e,t)=>r(3+t*3)).flatMap(({r:e,angle:t})=>[[e,t,0],[e,t,4]]);function z(e,t,n,r){let{pos:i,fwd:a,right:s,up:c}=Ne(0,e,t,n),l=0,u=1/0,d=-1/0;for(let[e,t,n]of r){let r=[e*Math.cos(t)-i[0],o(e)+n-i[1],-e*Math.sin(t)-i[2]],f=r[0]*a[0]+r[1]*a[1]+r[2]*a[2],p=(r[0]*s[0]+r[1]*s[1]+r[2]*s[2])/f,m=(r[0]*c[0]+r[1]*c[1]+r[2]*c[2])/f;l=Math.max(l,Math.abs(p)),u=Math.min(u,m),d=Math.max(d,m)}return{x:l,low:u,high:d}}function Fe(e,t=0,n=1/0){let[r,i]=e,a=1-b(.6,2.2,r/i),o=32+16*a,s=.84+.84*b(.55,1,a),c=e=>{let n=z(o,e,t,R);return{x:n.x,low:z(o,e,t,I).low,high:Math.max(n.high,z(o,e,t,L).high)}},l=24,u=600;for(let e=0;e<40;e++){let e=Math.sqrt(l*u),{x:t,low:n,high:a}=c(e);t<=s*r&&a-n<=1.8*i?u=e:l=e}let d=Math.min(u,n),{low:f,high:p}=c(d);return{el:o,dist:d,centreY:y(-.03-.1*b(.55,1,a)-(p+f)/(2*i),-.5,.6)}}function Ie(e,t){let n=y(e,0,1);return t>3?1-(1-n)**t:Math.max(t,0)*n*(1-n)**2+n*n*(3-2*n)}var Le=.09;function Re(e,t,n){let r=e;t>=2&&r<1?r=1:t<1&&r-t>1&&(r=Math.min(r,1));let i=r+(t-r)*(1-Math.exp(-Math.max(n,0)/Le));return Math.abs(t-i)<1e-4?t:i}function ze(e){return P/A(e.heroDist*te(1,e).dist).tan}function Be(e){let{framing:t,tanHalf:n,hole:r,hero:i}=e,a=Math.max(e.screens??0,0),o=Math.max(e.fallScreens??0,0),c=y(e.fall,0,1),l=c<1?0:y(e.hand,0,1),u=a>0?o/a:0,d=e=>A(i.heroDist*te(e,i).dist),f=d(c),p=d(1).tan,m=Math.max(P/t.dist,p),h=f.tan;if(l>0){let e=u>0?(p-d(.999).tan)/.001*F.restBy/u:0;h=p+(m-p)*Ie(l/F.restBy,m>p?e/(m-p):0)}let g=F.meshLead*u,_=y((l+Math.max(c-(1-F.meshLead),0)*u)/(F.grownBy+g),0,1),x=1-(1-_)**1.4,S=b(0,.8,_),C=i.roll*v,w=[r[0]+Math.sin(C)*f.lift/n[0],r[1]+Math.cos(C)*f.lift/n[1]],T=1-F.releaseFrom,E=e=>0,ee=t.centreY-E(T),D=b(F.tiltFrom,F.releaseFrom+.04,l),O=te(c,i).light;return{light:c>=1?1:b(F.caughtFrom,F.caughtAt,O),inner:P+(je-P)*x,outer:P+(Me-P)*S,front:b(0,.1,_)*(1-b(.82,1,_)),candles:(s+6)*y((l-F.candlesFrom)/(F.candlesBy-F.candlesFrom),0,1),flow:F.flow*l,swirl:0-F.swirl*(1-_)**2,el:90+(t.el-90)*b(F.tiltFrom,F.tiltBy,l),dist:P/h,centre:[w[0]+(r[0]-w[0])*D,w[1]+(ee-w[1])*D+E(Math.max(l-F.releaseFrom,0))],settle:b(.45,1,l)}}var Ve=e=>e<720,He=[3072,2048,1536];function Ue(e,t,n=1/0){let r=e*Math.min(t||1,2)>=2300?3072:Ve(e)?1536:2048;return r<=n?r:He.find(e=>e<=n)??Math.max(64,Math.floor(n))}function B(e,t,n){return LAND.view(e,t,n)}function We(e,t,n,r){let{P:i,tx:a,ty:o}=B(e,t,n),s=i.logoW*.5,c=s/r.aspect;return{tanHalf:[a,o],get shift(){return[-i.bhX*a,-i.bhY*o*LAND.lift()]},logoRect:[i.logoX,i.logoTop-c,s,c],logoW:i.logoW,cssW:e,cssH:t}}function Ge(e,t,n,r){let[i,a]=e.tanHalf,[,,o,s]=e.logoRect;return[i*t.w/(n*o),a*t.h/(r*s)]}var Ke=1.5;function qe(e,t,n){let r=2*e/n,i=2*t/r,a=i>0?Math.min(48,i/Ke):48;return[a*24/48,a]}var V=1e20;function Je(e,t,n,r,i){n[0]=0,r[0]=-1e20,r[1]=V;for(let t=1,a=0;t<i;t++){let i;do{let r=n[a];i=(e[t]+t*t-(e[r]+r*r))/(2*t-2*r)}while(i<=r[a]&&--a>-1);a++,n[a]=t,r[a]=i,r[a+1]=V}for(let a=0,o=0;a<i;a++){for(;r[o+1]<a;)o++;let i=n[o];t[a]=(a-i)*(a-i)+e[i]}}function Ye(e,t,n){let r=Math.max(t,n),i=new Float64Array(r),a=new Float64Array(r),o=new Int32Array(r),s=new Float64Array(r+1);for(let r=0;r<t;r++){for(let a=0;a<n;a++)i[a]=e[a*t+r];Je(i,a,o,s,n);for(let i=0;i<n;i++)e[i*t+r]=a[i]}for(let r=0;r<n;r++){let n=r*t;for(let r=0;r<t;r++)i[r]=e[n+r];Je(i,a,o,s,t);for(let r=0;r<t;r++)e[n+r]=a[r]}}function H(e,t,n,r){let i=new Float64Array(t*n),a=new Float64Array(t*n);for(let r=0;r<t*n;r++){let t=e[r*4+3]/255;if(t>=1)i[r]=0,a[r]=V;else if(t<=0)i[r]=V,a[r]=0;else{let e=.5-t;i[r]=e>0?e*e:0,a[r]=e<0?e*e:0}}Ye(i,t,n),Ye(a,t,n);let o=new Float32Array(t*n);for(let e=0;e<t*n;e++)o[e]=Math.max(-r,Math.min(r,Math.sqrt(i[e])-Math.sqrt(a[e])));return o}function Xe(e,t,n,r,i,a,o){let s=[...t],c=s.map(t=>e.measureText(t).width),l=e.measureText(s[0]),u=e.measureText(s[s.length-1]),d=-l.actualBoundingBoxLeft,f=c[c.length-1]-u.actualBoundingBoxRight,p=c.reduce((e,t)=>e+t,0)+i*(s.length-1)-d-f,m=a===`left`?n-d:a===`right`?n-p-d:n-p/2-d;return s.forEach((e,t)=>{o(e,m,r,t),m+=c[t]+i}),p}function U(e,t,n){let r=e.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`,{willReadFrequently:!0});if(!i)throw Error(`2D canvas is not available`);return i}async function Ze(e){let{doc:t,svgText:n,width:r=3072,pad:i=64,sublines:a=!0,compact:o=!1,font:s=`Poppins`,copy:c=se,isAborted:l}=e,{eventLeft:u,eventRight:d,accentChars:f,tagline:p}=c,m=n.match(/viewBox="([^"]+)"/);if(!m)throw Error(`The wordmark SVG has no viewBox`);let h=m[1].trim().split(/[\s,]+/).map(Number),g=h[2]/h[3],_=r,v=Math.round(r/g),y=n.replace(/<svg\b/,`<svg width="${_}" height="${v}" preserveAspectRatio="none"`),b=URL.createObjectURL(new Blob([y],{type:`image/svg+xml`}));try{let e=t.createElement(`img`);if(e.src=b,await e.decode(),l?.())return null;let n=_*(o?.06:.04),r=_*(o?.046:.0235),c=_*(o?.04:.03),m=_*(o?.046:.036),h=`600 ${n}px ${s}, system-ui, sans-serif`,y=e=>`${o?400:300} ${e}px ${s}, system-ui, sans-serif`,x=v,S=0,C=0,w=0;if(a){let e=t.createElement(`canvas`).getContext(`2d`);if(!e)throw Error(`2D canvas is not available`);e.font=h;let i=e.measureText(`H`).actualBoundingBoxAscent;w=n*(o?.34:.62),S=v+c+i,e.font=y(r);let a=e.measureText(p).width+r*.04*p.length;a>_*.98&&(r*=_*.98/a),e.font=y(r);let s=e.measureText(p);C=S+m+s.actualBoundingBoxAscent,x=Math.ceil(C+s.actualBoundingBoxDescent+2)}let T=_+2*i,E=x+2*i,ee=()=>{let e=U(t,T,E);return e.fillStyle=`#fff`,e.textBaseline=`alphabetic`,e.textAlign=`left`,e},D=ee(),O=ee();D.drawImage(e,i,i,_,v);let k=null;if(!a){let e=D.getImageData(0,0,T,E),t=e.data;for(let e=0;e<t.length;e+=4)t[e+2]>t[e]*.5&&(t[e+3]=0);O.putImageData(e,0,0),k=[i,i,i+_,i+v]}if(a){D.font=h,O.font=h,Xe(D,u,i,i+S,w,`left`,(e,t,n)=>D.fillText(e,t,n));let e=[...d].length;Xe(D,d,i+_,i+S,w,`right`,(t,n,r,i)=>{if(D.fillText(t,n,r),i>=e-f){O.fillText(t,n,r);let e=O.measureText(t),i=n-e.actualBoundingBoxLeft,a=n+e.actualBoundingBoxRight,o=r-e.actualBoundingBoxAscent,s=r+e.actualBoundingBoxDescent;k=k?[Math.min(k[0],i),Math.min(k[1],o),Math.max(k[2],a),Math.max(k[3],s)]:[i,o,a,s]}}),D.font=y(r),Xe(D,p,i+_/2,i+C,r*.04,`center`,(e,t,n)=>D.fillText(e,t,n))}let A=H(D.getImageData(0,0,T,E).data,T,E,i),te=new Float32Array(T*E*2);for(let e=0;e<T*E;e++)te[e*2]=A[e],te[e*2+1]=i;let ne=k;if(ne){let e=Math.max(0,Math.floor(ne[0]-i-2)),t=Math.max(0,Math.floor(ne[1]-i-2)),n=Math.min(T,Math.ceil(ne[2]+i+2)),r=Math.min(E,Math.ceil(ne[3]+i+2)),a=n-e,o=r-t,s=H(O.getImageData(e,t,a,o).data,a,o,i);for(let n=0;n<o;n++)for(let r=0;r<a;r++)te[((n+t)*T+r+e)*2+1]=s[n*a+r]}return{data:te,W:T,H:E,w:_,h:x,pad:i,aspect:_/x,wordAspect:g,wordFrac:v/x,dimV:a?(i+S+m*.5)/E:2}}finally{URL.revokeObjectURL(b)}}var Qe=1.26,W=1.06,$e=1.24,et=1,tt=250,nt=2.5,G=2,K=4,rt=60,it=20,q=60,at=6,ot=1.12,st=2,ct=3,lt=9,ut=4,dt=1.1,ft=2,pt=1.3,mt=3,ht=15,gt=2,_t=1.3,J=.5,Y=42,vt=4,yt=1e3/60;function bt(e=1){return{ema:yt,slowFor:0,fastFor:0,cooldown:0,settle:0,scale:e,floor:Math.min(e,.35),halfRate:!1,refresh:yt,frameMs:yt,halfMs:2*yt,probeWait:G,rateWait:K,sinceUp:1/0,sinceStep:1/0,probing:0,probeFrom:e,stalls:0,recent:[],recentScale:e,recentHalf:!1,typical:0,regular:!1,even:!1,goodFor:0,proven:!1,pixels:0,provenAt:0,lowestFor:0,farFor:0,oddFor:0,ticks:[],sinceTick:0,quick:0,quickMs:0,verdict:null}}function xt(e){let t=[];for(let n=1;n<e.length;n++){let r=e[n]-e[n-1];r>=3&&t.push(r)}if(t.length<3)return null;t.sort((e,t)=>e-t);let n=t[Math.floor(t.length*.25)];if(n>Y)return null;let r=t.filter(e=>e>n*.85&&e<n*1.15);return r.length<3?null:r.reduce((e,t)=>e+t,0)/r.length}function St(e,t){if(!Number.isFinite(t))return;let n=Math.min(Math.max(t,vt),Y);e.refresh=n,e.frameMs=n*Math.max(1,Math.ceil(15/n));let r=n*Math.max(1,Math.ceil(29/n));e.halfMs=r<=50?Math.max(r,e.frameMs):e.frameMs,Ct(e)||(e.halfRate=!1),e.quick=e.quickMs=0,e.oddFor=0,e.slowFor=0,e.fastFor=0,e.ema=wt(e)}var Ct=e=>e.halfMs>e.frameMs*1.1,wt=e=>e.halfRate?e.halfMs:e.frameMs;function Tt(e,t){return e.floor=Math.min(Math.max(t,.1),1),e.scale>=e.floor?!1:(e.scale=e.floor,!0)}function Et(e,t){if(!(t>0)||t===e.pixels)return;let n=e.pixels===0;e.pixels=t,e.proven&&t>e.provenAt*pt&&(e.proven=!1,e.goodFor=0),n||Ot(e)}function Dt(e,t){if(!e.halfRate)return!0;let n=t>=e.halfMs-.4*e.refresh,r=t>e.sinceTick?t-e.sinceTick:t;if(e.sinceTick=n?0:t,!n&&(e.ticks.push(r),e.ticks.length>8&&e.ticks.shift(),e.ticks.length>=6)){let t=1/0,n=0,r=0;for(let i of e.ticks)t=Math.min(t,i),n=Math.max(n,i),r+=i;let i=r/e.ticks.length;n-t<=Math.max(2.5,i*.08)&&Math.abs(i/e.refresh-1)>.1&&(e.ticks.length=0,St(e,i))}return n}function Ot(e,t=!1){e.ema=wt(e),e.slowFor=0,e.fastFor=0,e.settle=Math.max(e.settle,t?ct:st),e.stalls=0,e.recent.length=0,e.typical=0,e.lowestFor=0,e.farFor=0,e.oddFor=0,e.ticks.length=0,e.sinceTick=0,e.quick=e.quickMs=0}function kt(e){let t=e.probing>0&&e.sinceUp<e.sinceStep;return{scale:e.probing>0&&!t?Math.min(e.scale,e.probeFrom):e.scale,halfRate:e.halfRate||t&&Ct(e),probeWait:e.probeWait,rateWait:e.rateWait}}function At(e,t){let n=Math.max(t.scale,e.floor),r=n!==e.scale;return e.scale=n,e.halfRate=t.halfRate&&Ct(e),e.probeWait=t.probeWait,e.rateWait=t.rateWait,e.sinceUp=e.sinceStep=1/0,e.probing=0,e.cooldown=0,Ot(e),r}function jt(e,t){e.ema=wt(e),e.slowFor=0,e.fastFor=0,e.settle=Math.max(e.settle,t)}var X=[];function Mt(e){let t=e.recent.length;if(e.regular=e.even=!1,t<ut)return null;X.length=0;for(let t of e.recent)X.push(t);X.sort((e,t)=>e-t);let n=X[Math.floor(t*.5)];e.typical=n;let r=t>=7;return e.regular=(r?X[Math.floor(t*.75)]-X[Math.floor(t*.25)]:X[t-1]-X[0])<=Math.max(e.refresh*2.1,n*.3),e.even=r&&X[t-2]-X[1]<=Math.max(2.5,n*.08),n}function Nt(e,t,n=!0){if(e.verdict!==null||!(t>0))return!1;if(e.settle=Math.max(0,e.settle-Math.min(t,1e3)/1e3),t>Math.max(tt,nt*e.typical)){if(e.proven||++e.stalls<3)return!1}else e.stalls=0;(e.recentScale!==e.scale||e.recentHalf!==e.halfRate)&&(e.recent.length=0,e.recentScale=e.scale,e.recentHalf=e.halfRate),e.recent.push(t),e.recent.length>lt&&e.recent.shift();let r=Mt(e);e.ema+=(Math.min(t,100)-e.ema)*.08;let i=Math.min(t,tt)/1e3;if(e.cooldown=Math.max(0,e.cooldown-i),e.sinceUp+=i,e.sinceStep<q&&e.sinceStep+i>=q&&(e.probeWait=G),e.sinceStep+=i,e.probing=Math.max(0,e.probing-i),!e.halfRate){t<e.refresh*.75?(e.quick++,e.quickMs+=t,e.quick>=12&&(St(e,e.quickMs/e.quick),r=null)):e.quick=e.quickMs=0;let n=r===null?1:r/e.refresh;e.oddFor=e.even&&r!==null&&r<=Y&&n>1.1&&Math.abs(n-Math.round(n))>.1?e.oddFor+i:0,e.oddFor>J&&r!==null&&(St(e,r),r=null)}let a=wt(e),o=r!==null&&r>a*dt;!e.proven&&r!==null&&!o&&(e.goodFor+=i,e.goodFor>ft&&(e.proven=!0,e.provenAt=e.pixels));let s=Math.max(e.halfMs,e.frameMs),c=r===null?0:r*(e.floor/e.scale)**2,l=e.settle===0&&n&&!e.proven&&e.regular&&c>s*Qe*_t;if(!n||e.proven?e.farFor=0:e.settle===0&&r!==null&&(e.farFor=l?e.farFor+Math.min(t,3e3)/1e3:0),e.farFor>gt)return e.verdict=`slow`,!1;let u=e.ema>a*Qe&&e.settle===0,d=e.ema<a*(e.halfRate&&e.scale>=1?$e:W);e.slowFor=u?e.slowFor+i:0,e.fastFor=d?e.fastFor+i:Math.max(0,e.fastFor-2*i);let f=(e.halfRate||!Ct(e))&&e.scale<=e.floor+.01;if(e.lowestFor=n&&u&&o&&f&&e.probing===0?e.lowestFor+i:0,e.lowestFor>(e.proven?ht:mt))return e.verdict=`slow`,!1;if(e.slowFor>(e.probing>0?et/2:et))return e.slowFor=0,e.fastFor=0,l?!1:!e.halfRate&&Ct(e)?(e.halfRate=!0,e.rateWait=e.sinceUp<it?Math.min(rt,e.rateWait*2):K,e.sinceUp=1/0,e.probing=0,e.cooldown=1.5,jt(e,1),!1):!o&&e.probing===0?!1:e.sinceStep<q&&e.probeFrom<e.scale?(e.scale=Math.max(e.floor,e.probeFrom),e.probeWait=Math.min(rt,e.probeWait*2),e.sinceStep=1/0,e.probing=0,e.settle=Math.max(e.settle,1),e.cooldown=1.5,!0):(e.probing=0,o&&e.scale>e.floor+.01?(e.scale=Math.max(e.floor,e.scale*(r!==null&&r>a*1.6?.72:.86)),e.settle=Math.max(e.settle,1),e.cooldown=1.5,!0):!1);if(e.cooldown===0&&d){if(e.scale<1){let t=e.sinceStep>=at&&e.sinceStep<q;if(e.fastFor>(t?G:e.probeWait))return e.fastFor=0,e.cooldown=2,e.probeFrom=e.scale,e.probing=3,e.sinceStep=0,e.scale=Math.min(1,e.scale*ot),!0}else if(e.halfRate&&e.fastFor>e.rateWait)return e.halfRate=!1,e.sinceUp=0,e.cooldown=2,e.probing=3,jt(e,.3),!1}return!1}function Pt(e,t,n,r,i,a,o=1/0){let s=Math.min(n||1,2),c=Math.min(1,o/Math.max(e*s,t*s,1)),l=Math.max(2,Math.round(e*s*c)),u=Math.max(2,Math.round(t*s*c)),d=(a?1:Math.min(1,Math.sqrt(r*1e6/(l*u))))*i;return{bw:l,bh:u,w:Math.max(2,Math.round(l*d)),h:Math.max(2,Math.round(u*d))}}function Ft(e,t,n,r,i,a=1/0){let o=Pt(e,t,n,r,1,!1,a).w/Math.max(e,1),s=Math.min(Math.max((n||1)-1,0),1),c=.85+((i?1.4:1.1)-.85)*s;return Math.min(1,c/o)}function It(e,t){let n=[],r=e>>1,i=t>>1;for(;n.length<7&&r>=4&&i>=4;)n.push([r,i]),r>>=1,i>>=1;return n}var Lt=e=>Number.isInteger(e)?e.toFixed(1):String(e),Rt=[`#define STEP_SHIFT ${Lt(h)}`,`#define STEP_FLOOR ${Lt(g)}`,`#define HORIZON_R2 ${Lt(1)}`,`#define FORCE_K ${Lt(_)}`].join(`
`),zt=`#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`,Bt=`#version 300 es
precision highp float;
precision highp sampler2D;

#define MAX_STEPS 320
${Rt}
#define TAU 6.28318530718

uniform vec2  uRes;
uniform float uTime;
uniform vec3  uCamPos, uCamRight, uCamUp, uCamFwd;
uniform vec2  uTanHalf, uShift;
uniform float uStepK, uFar;
uniform int   uMaxSteps;

uniform float uDiskIn, uDiskOut, uDiskGain, uDiskSpeed, uDiskOpacity, uFlame;
uniform float uDoppler, uTurb, uRings, uSpin, uDiskFalloff, uDiskHeat;

uniform vec3  uHeroN, uHeroR, uHeroU;
uniform float uTextD, uTextOn, uTextRmax, uTextOpacity, uTextGlow, uGhost;
uniform vec4  uLogoRect;      // centre.xy, half-size.xy on the hero image plane
uniform vec2  uLogoUvScale;   // tight box -> padded texture
uniform float uSdfMax, uSdfAA, uDimV, uDimLevel;
uniform vec3  uTextColor, uAccentColor;
uniform sampler2D uLogoSdf;
uniform sampler2D uLut;
uniform vec3  uLutParams;     // k, (N-1)/uMax, N-1

uniform float uStarGain, uDustGain, uNebula;

layout(location = 0) out vec4 fragColor;
// Where this pixel's ray met the lockup, and how much light gets there: for a composite that
// draws the edge of the letters itself (see COMPOSITE_SHARP_FS). Only a framebuffer with these
// two colour attachments beside the first keeps them; any other drops them.
layout(location = 1) out vec4 fragText;
layout(location = 2) out vec4 fragSeen;

// ---- hashing / noise -------------------------------------------------------
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yxz + 33.33);
  return fract((p3.xxy + p3.yxx) * p3.zyx);
}
float hash31(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
// 2D value noise, periodic in x with period px (so it wraps around the disk).
float vnoise(vec2 p, float px) {
  vec2 i = floor(p), w = fract(p);
  w = w * w * (3.0 - 2.0 * w);
  float x0 = mod(i.x, px), x1 = mod(i.x + 1.0, px);
  float a = hash21(vec2(x0, i.y)),       b = hash21(vec2(x1, i.y));
  float c = hash21(vec2(x0, i.y + 1.0)), d = hash21(vec2(x1, i.y + 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p), w = fract(p);
  w = w * w * (3.0 - 2.0 * w);
  float n000 = hash31(i),                 n100 = hash31(i + vec3(1, 0, 0));
  float n010 = hash31(i + vec3(0, 1, 0)), n110 = hash31(i + vec3(1, 1, 0));
  float n001 = hash31(i + vec3(0, 0, 1)), n101 = hash31(i + vec3(1, 0, 1));
  float n011 = hash31(i + vec3(0, 1, 1)), n111 = hash31(i + vec3(1, 1, 1));
  return mix(mix(mix(n000, n100, w.x), mix(n010, n110, w.x), w.y),
             mix(mix(n001, n101, w.x), mix(n011, n111, w.x), w.y), w.z);
}

// ---- accretion disk --------------------------------------------------------
// Streaky turbulence: few cells around the circumference, many across the
// radius, so features stretch along the orbit.
float diskFbm(float ang, float r, float seed) {
  float n = 0.0, amp = 0.5, fa = 5.0, fr = 1.15;
  for (int o = 0; o < 5; o++) {
    n += amp * vnoise(vec2(ang * fa, r * fr + seed), fa);
    fa *= 2.0; fr *= 1.9; amp *= 0.5; seed += 17.3;
  }
  return n / 0.96875;
}

vec3 diskRamp(float t) {
  // Linear-light ramp in the poster's colours (Ana's artwork): its dark greys at the rim, the brand's
  // orange-red (#fc5837) as the one colour, its white (#f2f2f2) where the gas is hottest. The original went
  // from a red ember to the same orange to a warm white.
  const vec3 c0 = vec3(0.012, 0.012, 0.012);
  const vec3 c1 = vec3(0.105, 0.100, 0.096);   // between #404040 and #666666
  const vec3 c2 = vec3(0.973, 0.098, 0.038);
  const vec3 c3 = vec3(1.000, 0.200, 0.066);
  const vec3 c4 = vec3(1.000, 0.560, 0.380);
  const vec3 c5 = vec3(0.960, 0.955, 0.950);   // #f2f2f2, no yellow in it
  // wide, overlapping steps: grey into orange into white without bands
  vec3 c = mix(c0, c1, smoothstep(0.00, 0.34, t));
  c = mix(c, c2, smoothstep(0.26, 0.60, t));
  c = mix(c, c3, smoothstep(0.50, 0.76, t));
  c = mix(c, c4, smoothstep(0.64, 0.98, t));
  c = mix(c, c5, smoothstep(0.84, 1.24, t));
  return c;
}

void shadeDisk(vec3 hit, vec3 v, inout vec3 col, inout float trans) {
  float r = length(hit.xz);
  if (r < uDiskIn || r > uDiskOut) return;

  // Thin-disk temperature profile (Novikov-Thorne shape), peak normalised to 1.
  float x = uDiskIn / r;
  float temp = pow(x, 0.75) * pow(max(1.0 - sqrt(x), 0.0), 0.25) / 0.4878;

  // Relativistic beaming + gravitational redshift.
  vec3 tang = uSpin * vec3(-hit.z, 0.0, hit.x) / r;
  float beta = sqrt(0.5 / r);
  float gam = inversesqrt(1.0 - beta * beta);
  float dopp = 1.0 / (gam * (1.0 - beta * dot(tang, -normalize(v))));
  float grav = sqrt(max(1.0 - 1.0 / r, 0.02));
  float shift = mix(1.0, dopp, uDoppler) * grav;

  // Differential rotation without ever-tightening spirals: two copies of the
  // pattern, each sheared for a limited time, cross-faded out of phase.
  float ang = atan(hit.z, hit.x) / TAU + 0.5;
  float om = uSpin * 2.6 * pow(r, -1.5);
  float cyc = uTime * uDiskSpeed * 0.035;
  float t0 = fract(cyc), t1 = fract(cyc + 0.5);
  float w0 = 1.0 - abs(2.0 * t0 - 1.0), w1 = 1.0 - w0;
  float base = ang - uSpin * uTime * uDiskSpeed * 0.004;
  float n0 = diskFbm(base - om * (t0 - 0.5) * 4.5, r, 0.0);
  float n1 = diskFbm(base - om * (t1 - 0.5) * 4.5 + 0.37, r, 41.0);
  float n = 0.5 + ((n0 - 0.5) * w0 + (n1 - 0.5) * w1) * inversesqrt(w0 * w0 + w1 * w1);
  n = smoothstep(0.18, 0.86, n);

  float ringN = vnoise(vec2(0.5, r * 2.1), 1.0) * 0.65 + vnoise(vec2(3.5, r * 6.3), 7.0) * 0.35;
  float rings = mix(1.0, 0.25 + 1.25 * ringN * ringN, uRings);

  float dens = mix(1.0, 0.12 + 1.15 * n, uTurb) * rings;
  float fade = smoothstep(uDiskIn, uDiskIn * 1.07, r) * smoothstep(uDiskOut, uDiskOut * 0.62, r);

  float inten = pow(temp, uDiskFalloff) * pow(shift, 3.0);
  vec3 emit = diskRamp(temp * shift * uDiskHeat) * inten * dens * uDiskGain * fade;
  float alpha = clamp(dens * uDiskOpacity, 0.0, 1.0) * fade;

  col += trans * emit;
  trans *= 1.0 - alpha;
}

// ---- anamorphic wordmark ---------------------------------------------------
float lutTan(float R) {
  float u = R / (R + uLutParams.x);
  float xi = min(u * uLutParams.y, uLutParams.z);
  float i0 = floor(xi);
  float a = texelFetch(uLut, ivec2(int(i0), 0), 0).r;
  float b = texelFetch(uLut, ivec2(int(min(i0 + 1.0, uLutParams.z)), 0), 0).r;
  if (a < 0.0 || b < 0.0) return -1.0;
  return mix(a, b, xi - i0);
}

// Lockup lookup at a point on the text plane. The plane is textured with
// "where would the hero camera see this point", which is what makes the lensed
// image read straight from exactly one angle.
// Returns (signed distance in SDF texels, + outside; accent flag; brightness). The other two
// arguments say whether this point of the plane has a place in the lockup's texture space,
// and which: it can lie outside the texture.
vec3 logoSample(vec3 hit, out vec2 at, out bool mapped) {
  vec3 miss = vec3(uSdfMax, 0.0, 1.0);
  at = vec2(0.0);
  mapped = false;
  vec2 q = vec2(dot(hit, uHeroR), dot(hit, uHeroU));
  float R = length(q);
  if (R > uTextRmax || R < 1e-4) return miss;
  float t = lutTan(R);
  if (t < 0.0) return miss;
  vec2 ip = q * (t / R);
  vec2 uv = (ip - uLogoRect.xy) / uLogoRect.zw;
  vec2 tuv = vec2(0.5 + 0.5 * uv.x * uLogoUvScale.x, 0.5 - 0.5 * uv.y * uLogoUvScale.y);
  at = tuv;
  mapped = true;
  if (tuv.x <= 0.0 || tuv.x >= 1.0 || tuv.y <= 0.0 || tuv.y >= 1.0) return miss;
  vec2 s = textureLod(uLogoSdf, tuv, 0.0).rg;
  return vec3(s.r, step(s.g, s.r + 0.75), tuv.y > uDimV ? uDimLevel : 1.0);
}

// ---- sky -------------------------------------------------------------------
vec3 starLayer(vec3 d, float scale, float pixAng, float seed, float density, float rad0) {
  vec3 p = d * scale;
  vec3 c = floor(p);
  vec3 h = hash33(c + seed * 19.19);
  if (h.x > density) return vec3(0.0);
  vec3 sp = c + 0.5 + (hash33(c * 1.7 + seed + 7.3) - 0.5) * 0.7;
  float dist = length(p - sp);
  float rad = max(rad0, pixAng * scale * 0.85);
  float core = smoothstep(rad, 0.0, dist);
  core *= core;
  float mag = pow(h.y, 9.0) * 7.0 + 0.12;
  vec3 tint = mix(vec3(1.0, 0.80, 0.66), vec3(0.82, 0.90, 1.0), h.z);
  return tint * core * mag * (rad0 * rad0) / (rad * rad);
}

vec3 background(vec3 d, float pixAng) {
  vec3 col = vec3(0.0);
  col += starLayer(d, 85.0, pixAng, 1.0, 0.55, 0.040) * 1.6;
  col += starLayer(d, 190.0, pixAng, 2.0, 0.50, 0.050) * 0.7;
  col += starLayer(d, 400.0, pixAng, 3.0, 0.45, 0.060) * 0.35;
  col *= uStarGain;

  // Sparse ember-coloured dust, a nod to last year's particle field.
  vec3 dust = starLayer(d, 55.0, pixAng, 5.0, 0.40, 0.085) + starLayer(d, 120.0, pixAng, 6.0, 0.35, 0.075) * 0.6;
  col += dot(dust, vec3(0.333)) * vec3(1.0, 0.16, 0.06) * uDustGain;

  float neb = vnoise3(d * 2.2 + 3.1) * 0.55 + vnoise3(d * 5.1 - 1.7) * 0.30 + vnoise3(d * 11.0) * 0.15;
  neb = smoothstep(0.42, 0.95, neb);
  col += vec3(0.060, 0.011, 0.004) * neb * neb * uNebula;
  return col;
}

void main() {
  vec2 ndc = (gl_FragCoord.xy / uRes) * 2.0 - 1.0;
  vec2 ipx = ndc * uTanHalf + uShift;
  vec3 v = normalize(uCamFwd + ipx.x * uCamRight + ipx.y * uCamUp);
  vec3 p = uCamPos;

  vec3 Lv = cross(p, v);
  float h2 = dot(Lv, Lv);
  float r2 = dot(p, p);
  vec3 a = -FORCE_K * h2 * p / (r2 * r2 * sqrt(r2));

  vec3 col = vec3(0.0);
  float trans = 1.0;
  float sdFirst = uSdfMax;   // nearest text crossing: resolved after the loop for clean AA
  float trFirst = 0.0, accFirst = 0.0;
  bool haveFirst = false;
  // For a composite that draws the letters itself (fragText, fragSeen): where the ray met the
  // text plane, in the lockup's texture space, how much light gets through to there, and how
  // often it met it.
  vec2 uvMet = vec2(0.0);
  float seenMet = 0.0;
  int met = 0;
  float ghostCov = 0.0;
  bool escaped = false;
  float far2 = uFar * uFar;

  for (int i = 0; i < MAX_STEPS; i++) {
    if (i >= uMaxSteps) break;
    // Mirror of stepRay() in geodesic.ts: same step rule, same velocity-Verlet update.
    float r = sqrt(r2);
    float dt = uStepK * max(r - STEP_SHIFT, STEP_FLOOR);
    vec3 pn = p + v * dt + 0.5 * a * dt * dt;
    float rn2 = dot(pn, pn);
    vec3 an = -FORCE_K * h2 * pn / (rn2 * rn2 * sqrt(rn2));
    vec3 vn = v + 0.5 * (a + an) * dt;

    // Sheet crossings inside this step, handled nearest-first.
    float tD = 2.0, tT = 2.0;
    if (p.y * pn.y < 0.0) tD = p.y / (p.y - pn.y);
    float s0 = dot(uHeroN, p) + uTextD, s1 = dot(uHeroN, pn) + uTextD;
    if (uTextOn > 0.5 && s0 * s1 < 0.0) tT = s0 / (s0 - s1);

    for (int k = 0; k < 2; k++) {
      bool diskTurn = (k == 0) == (tD < tT);
      if (diskTurn) {
        if (tD <= 1.0) shadeDisk(mix(p, pn, tD), mix(v, vn, tD), col, trans);
      } else if (tT <= 1.0) {
        vec3 hit = mix(p, pn, tT);
        if (dot(hit, hit) > HORIZON_R2) {
          vec2 at;
          bool mapped;
          vec3 ls = logoSample(hit, at, mapped);
          if (mapped) {
            // A ray stays in one plane through the hole. If it has swung more
            // than half a turn round the hole to get here, this is a mirror
            // image of the text (the inside of an Einstein ring); uGhost sets
            // how much of those survive.
            float side = dot(cross(uCamPos, hit), Lv) * inversesqrt(dot(uCamPos, uCamPos) * dot(hit, hit) * h2 + 1e-12);
            float seen = mix(uGhost, 1.0, smoothstep(-0.04, 0.04, side));
            if (met == 0) { uvMet = at; seenMet = trans * seen; }
            met++;
            if (ls.x < uSdfMax) {
              float wgt = seen * ls.z;
              float covApprox = clamp(0.5 - ls.x / uSdfAA, 0.0, 1.0);
              if (!haveFirst) {
                haveFirst = true; sdFirst = ls.x; trFirst = trans * wgt; accFirst = ls.y;
              } else {
                ghostCov += trans * covApprox * wgt;
              }
              trans *= 1.0 - covApprox * uTextOpacity * wgt;
            }
          }
        }
      }
    }

    if (rn2 < HORIZON_R2) break;                            // swallowed
    p = pn; v = vn; a = an; r2 = rn2;
    if (rn2 > far2 && dot(pn, vn) > 0.0) { escaped = true; break; }
  }

  float pixAng = 2.0 * uTanHalf.y / uRes.y;
  if (escaped) col += trans * background(normalize(v), pixAng);

  // On the way into the funnel the hole is a black circle: a ring of flames stands round it, like the sun's
  // corona round the moon. It is set by how far from the hole the ray would pass, so it hugs the shadow from
  // every side; tongues of different length lick outwards and flicker.
  if (uFlame > 0.0) {
    float b = sqrt(h2), x = b / 2.598 - 1.0;
    vec3 toHole = -uCamPos;
    vec2 hole = vec2(dot(toHole, uCamRight), dot(toHole, uCamUp)) / dot(toHole, uCamFwd);
    float ang = atan(ipx.y - hole.y, ipx.x - hole.x) / TAU + 0.5;
    float tongue = vnoise(vec2(ang * 40.0, uTime * 0.55), 40.0) * 0.55 + vnoise(vec2(ang * 96.0 + 7.0, uTime * 0.9 + 3.0), 96.0) * 0.3
                 + vnoise(vec2(ang * 14.0, uTime * 0.3 + 9.0), 14.0) * 0.5;
    float reach = 0.03 + 0.15 * tongue * tongue;
    float rim = smoothstep(-0.012, 0.004, x);
    float fire = rim * (exp(-max(x, 0.0) / reach) + 0.12 * exp(-max(x, 0.0) / (reach * 2.2)));
    // the disk's orange (c3 of diskRamp) and its lighter tone (c4)
    vec3 hot = mix(vec3(1.000, 0.200, 0.066), vec3(1.000, 0.700, 0.560), exp(-max(x, 0.0) / (reach * 0.35)));
    col += hot * fire * 0.22 * uFlame;
  }

  // Wordmark coverage with analytic anti-aliasing from screen-space derivatives.
  float aaw = clamp(length(vec2(dFdx(sdFirst), dFdy(sdFirst))), 0.02, uSdfMax * 0.5);
  float cov = clamp(0.5 - sdFirst / aaw, 0.0, 1.0) * trFirst + ghostCov;
  cov = clamp(cov, 0.0, 1.0);

  // Alpha carries the lockup coverage; its sign marks accent-coloured glyphs.
  bool accent = accFirst > 0.5;
  col += (accent ? uAccentColor : uTextColor) * cov * uTextGlow;
  fragColor = vec4(col, accent ? -cov : cov);

  // The coverage above is as coarse as this buffer. A composite that runs at a higher
  // resolution can do better with the coordinate: it varies smoothly from pixel to pixel
  // where the letters' edges do not. It is stored as the difference from the coordinate this
  // pixel would read if the lockup lay flat on the screen (the composite adds its own flat
  // coordinate back): zero at the hero pose. Away from that pose, in the intro and in the
  // fall, the difference is large, and a half float has too few steps for it: the edges of
  // the letters would move in steps. So each part is split into a coarse part that a half
  // float holds exactly (sixteenths) and the small rest: r + g across, b + a down.
  // The red of the third output is 0 where there is nothing to go by: no crossing, or more
  // than one (the mirror images a camera behind the text plane sees are left to the coverage
  // above). Otherwise it is the light that gets through to the crossing, in the 254 steps a
  // byte has left above 1.
  vec2 luv = (ipx - uLogoRect.xy) / uLogoRect.zw;
  vec2 flatUv = vec2(0.5 + 0.5 * luv.x * uLogoUvScale.x, 0.5 - 0.5 * luv.y * uLogoUvScale.y);
  vec2 off = uvMet - flatUv;
  vec2 coarse = floor(off * 16.0 + 0.5) / 16.0;
  bool one = met == 1;
  fragText = one ? vec4(coarse.x, off.x - coarse.x, coarse.y, off.y - coarse.y) : vec4(0.0);

  // Its green says whether the composite can have a letter to draw next to this pixel, so
  // that it can skip the rest of the picture, which is most of it. The span is how many texels
  // the coordinate moves from this pixel to the next. The derivatives see only the steps
  // inside this block of four pixels, so a step to a pixel beside the block is taken to be up
  // to three times as large. The composite draws a letter only closer to its contour than one
  // such step, and never further than a quarter of the field's reach. It does so between four
  // scene pixels, at most 0.71 steps from the nearest of them, and the distance changes by at
  // most 2 per texel: so that pixel is closer to a contour than the sum below. Where the
  // coordinate moves fast, as in the squeezed mirror images, the sum is beyond the field's
  // reach and every pixel with a coordinate is marked.
  vec2 texels = vec2(textureSize(uLogoSdf, 0));
  float span = max(length(dFdx(uvMet) * texels), length(dFdy(uvMet) * texels));
  bool near = one && sdFirst < min(0.25 * uSdfMax, 3.0 * span) + 2.0 * 0.71 * 3.0 * span;
  fragSeen = vec4(one ? (1.0 + 254.0 * seenMet) / 255.0 : 0.0, near ? 1.0 : 0.0, 0.0, 0.0);
}
`,Vt=`#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexel;      // 1 / source size
uniform vec2 uOutRes;
uniform float uThreshold, uKnee;
// Above 0 when the scene buffer comes without the light of the lockup, because the composite
// adds it (see COMPOSITE_SHARP_FS). The bloom still gets its share of it, from the coverage in
// alpha.
uniform float uTextGlow;
uniform vec3 uTextColor, uAccentColor;
out vec4 fragColor;
vec3 lit(vec2 uv) {
  vec4 s = texture(uTex, uv);
  return s.rgb + (s.a < 0.0 ? uAccentColor : uTextColor) * (abs(s.a) * uTextGlow);
}
void main() {
  vec2 uv = gl_FragCoord.xy / uOutRes;
  vec2 o = 0.5 * uTexel;
  vec3 c = lit(uv + vec2(-o.x, -o.y)) + lit(uv + vec2(o.x, -o.y))
         + lit(uv + vec2(-o.x,  o.y)) + lit(uv + vec2(o.x,  o.y));
  c = min(c * 0.25, vec3(24.0));
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
  soft = soft * soft / (4.0 * uKnee + 1e-4);
  float contrib = max(soft, br - uThreshold) / max(br, 1e-4);
  fragColor = vec4(c * contrib, 1.0);
}
`,Ht=`#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform vec2 uOutRes;
out vec4 fragColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uOutRes;
  vec2 h = uTexel;
  vec3 s = texture(uTex, uv).rgb * 4.0;
  s += texture(uTex, uv - h).rgb + texture(uTex, uv + h).rgb;
  s += texture(uTex, uv + vec2(h.x, -h.y)).rgb + texture(uTex, uv - vec2(h.x, -h.y)).rgb;
  fragColor = vec4(s / 8.0, 1.0);
}
`,Ut=`#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uTexel;
uniform vec2 uOutRes;
uniform float uWeight;
out vec4 fragColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uOutRes;
  vec2 h = uTexel;
  vec3 s = texture(uTex, uv + vec2(-h.x * 2.0, 0.0)).rgb + texture(uTex, uv + vec2(h.x * 2.0, 0.0)).rgb
         + texture(uTex, uv + vec2(0.0, h.y * 2.0)).rgb + texture(uTex, uv + vec2(0.0, -h.y * 2.0)).rgb;
  s += (texture(uTex, uv + vec2(-h.x, h.y)).rgb + texture(uTex, uv + vec2(h.x, h.y)).rgb
      + texture(uTex, uv + vec2(h.x, -h.y)).rgb + texture(uTex, uv + vec2(-h.x, -h.y)).rgb) * 2.0;
  fragColor = vec4(s / 12.0 * uWeight, 1.0);
}
`,Wt=`
// Sharp text (see main). uText and uSeen are the scene pass's second and third output (see the
// end of SCENE_FS) and uSceneRes their size; uSdfRes is the size of the lockup texture and
// uTextStep how many of its texels one scene pixel spans, across and down, where the lockup
// lies flat. uTextTrust is how many such steps apart two neighbours may lie (textTrust in
// layout.ts).
uniform sampler2D uText, uSeen;
uniform float uTextGlow, uDimV, uDimLevel, uSoftOn;
uniform vec2 uSceneRes, uSdfRes, uTextStep, uTextTrust;`,Gt=`
  // The scene buffer is smaller than the canvas, and the coverage in it as soft as the
  // stretched picture. So the edge of the letters is drawn here instead, per canvas pixel:
  // the scene pass has also stored where each of its rays met the lockup (uText), that
  // coordinate is smooth enough to be stretched, and the distance field is read with it.
  float traced = 0.0;
  {
    // Most of the picture shows no letter, and the scene pass has marked where one can be
    // (the green of uSeen): only there are the coordinate and the distance read.
    vec2 tuv = vec2(0.0), sd = vec2(uSdfMax);
    if (textureLod(uSeen, uv, 0.0).g > 0.0 || cov > 0.0) {
      vec4 tx = textureLod(uText, uv, 0.0);
      vec2 ip = (uv * 2.0 - 1.0) * uTanHalf + uShift;
      vec2 luv = (ip - uLogoRect.xy) / uLogoRect.zw;
      tuv = vec2(0.5 + 0.5 * luv.x * uLogoUvScale.x, 0.5 - 0.5 * luv.y * uLogoUvScale.y)
          + vec2(tx.r + tx.g, tx.b + tx.a);
      sd = textureLod(uLogoSdf, tuv, 0.0).rg;
    }
    // How far the distance moves from one canvas pixel to the next: the width of the edge.
    // Taken here, outside the branch, where every pixel has a value to compare.
    float aaw = clamp(length(vec2(dFdx(sd.r), dFdy(sd.r))), 0.02, uSdfMax * 0.5);

    // A stretched coordinate is only right where the four scene pixels around this one all
    // have one, and where these do not lie far apart: at the hero pose the image of the
    // lockup is torn along the ring around the hole, and close to the hole's shadow it is
    // squeezed to nothing. There the traced coverage stays. Only pixels that show a letter,
    // by either account, need the eight reads.
    float trust = 0.0, sharp = 0.0;
    if (sd.r < 0.5 * aaw || cov > 0.0) {
      vec2 at = uv * uSceneRes - 0.5;
      vec2 f = fract(at);
      ivec2 i0 = ivec2(floor(at)), top = ivec2(uSceneRes) - 1;
      ivec2 a = clamp(i0, ivec2(0), top), b = clamp(i0 + 1, ivec2(0), top);
      vec4 seen = vec4(texelFetch(uSeen, a, 0).r, texelFetch(uSeen, ivec2(b.x, a.y), 0).r,
                       texelFetch(uSeen, ivec2(a.x, b.y), 0).r, texelFetch(uSeen, b, 0).r);
      if (min(min(seen.x, seen.y), min(seen.z, seen.w)) > 0.0) {
        vec4 t00 = texelFetch(uText, a, 0), t10 = texelFetch(uText, ivec2(b.x, a.y), 0);
        vec4 t01 = texelFetch(uText, ivec2(a.x, b.y), 0), t11 = texelFetch(uText, b, 0);
        // Steps of the coordinate between neighbours, in texels of the lockup.
        vec2 c00 = t00.rb + t00.ga, c10 = t10.rb + t10.ga;
        vec2 c01 = t01.rb + t01.ga, c11 = t11.rb + t11.ga;
        vec2 across = vec2(uTextStep.x, 0.0), down = vec2(0.0, -uTextStep.y);
        vec2 dx0 = (c10 - c00) * uSdfRes + across, dx1 = (c11 - c01) * uSdfRes + across;
        vec2 dy0 = (c01 - c00) * uSdfRes + down, dy1 = (c11 - c10) * uSdfRes + down;
        float far = max(max(dot(dx0, dx0), dot(dx1, dx1)), max(dot(dy0, dy0), dot(dy1, dy1)));
        trust = 1.0 - smoothstep(uTextTrust.x, uTextTrust.y, sqrt(far) / uTextStep.x);

        // The width above compares this pixel with its neighbours on the canvas, and one of
        // these may lie where the coordinate is not to be trusted: then it is far too wide.
        // The distance cannot move faster than the coordinate does, times the steepest slope
        // of the field: 2 per texel, right on the contour, where the distance transform
        // counts from pixel centres on either side. How fast the coordinate moves here is
        // known from the four steps: the larger stretch of the two directions.
        vec2 per = uSceneRes / uRes;
        vec2 jx = mix(dx0, dx1, f.y) * per.x, jy = mix(dy0, dy1, f.x) * per.y;
        float sum = dot(jx, jx) + dot(jy, jy), det = jx.x * jy.y - jx.y * jy.x;
        float stretch = sqrt(0.5 * (sum + sqrt(max(sum * sum - 4.0 * det * det, 0.0))));
        aaw = min(aaw, max(2.0 * stretch, 0.02));
        float edge = clamp(0.5 - sd.r / aaw, 0.0, 1.0);
        float lit = mix(mix(seen.x, seen.y, f.x), mix(seen.z, seen.w, f.x), f.y);
        sharp = edge * (lit * 255.0 - 1.0) / 254.0 * (tuv.y > uDimV ? uDimLevel : 1.0);
      }
    }
    // The colour follows whichever of the two accounts counts for more.
    if (trust > 0.5) accent = sd.g <= sd.r + 0.75;
    traced = (1.0 - trust) * cov;
    cov = mix(cov, min(sharp, 1.0), trust);
    // The lockup's own light, which the scene pass left out for this (see PREFILTER_FS).
    light += (accent ? uAccentColor : uTextColor) * (cov * uTextGlow);
  }
`,Kt=`
  // Debug: what is left of the traced coverage where the text is drawn sharp.
  if (uSoftOn > 0.5) col = mix(col, vec3(1.0, 0.0, 1.0), min(traced * 4.0, 1.0));
`,qt=e=>`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uScene, uBloom, uLogoSdf;
uniform vec2 uRes;
uniform float uExposure, uBloomGain, uGrain, uVignette, uTime, uFade, uTextSolid;
uniform vec3 uTextColor, uAccentColor;
uniform float uRefOn, uSdfMax;
uniform vec2 uTanHalf, uShift, uLogoUvScale;
uniform vec4 uLogoRect;${e?Wt:``}
out vec4 fragColor;

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec4 s = texture(uScene, uv);
  vec3 light = s.rgb;
  // The lockup as the scene pass traced it: coverage in alpha, its sign marks the accent.
  float cov = min(abs(s.a), 1.0);
  bool accent = s.a < 0.0;
${e?Gt:``}
  vec3 col = light + texture(uBloom, uv).rgb * uBloomGain;

  vec2 c = uv - 0.5;
  col *= mix(1.0, smoothstep(0.95, 0.25, length(c * vec2(1.0, 0.85))), uVignette);
  col = aces(col * uExposure);

  // The lockup is laid over the graded image so its colours stay exact.
  col = mix(col, accent ? uAccentColor : uTextColor, cov * uTextSolid);
${e?Kt:``}
  if (uRefOn > 0.5) {
    // Debug: outline of the flat, un-lensed logo at its hero position.
    vec2 ip = (uv * 2.0 - 1.0) * uTanHalf + uShift;
    vec2 luv = (ip - uLogoRect.xy) / uLogoRect.zw;
    vec2 tuv = vec2(0.5 + 0.5 * luv.x * uLogoUvScale.x, 0.5 - 0.5 * luv.y * uLogoUvScale.y);
    if (tuv.x > 0.0 && tuv.x < 1.0 && tuv.y > 0.0 && tuv.y < 1.0) {
      float sd = texture(uLogoSdf, tuv).r;
      float w = fwidth(sd) * 1.2 + 1e-4;
      col = mix(col, vec3(0.1, 1.0, 0.9), (1.0 - smoothstep(0.0, w, abs(sd))) * 0.9);
    }
  }

  col = pow(col, vec3(1.0 / 2.2)) * uFade;
  col += (hash21(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) * uGrain;
  fragColor = vec4(col, 1.0);
}
`,Jt=qt(!1),Yt=qt(!0),Xt=`#version 300 es
precision highp float;
uniform float uGrain, uTime, uSign;
out vec4 fragColor;
float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
void main() {
  float g = (hash21(gl_FragCoord.xy + fract(uTime) * 91.7) - 0.5) * uGrain * uSign;
  fragColor = vec4(vec3(max(g, 0.0)), 0.0);
}
`,Z=`
uniform vec3 uCamPos, uCamRight, uCamUp, uCamFwd;
uniform vec2 uTanHalf, uShift;
const float NEAR = 2.0, FAR = 900.0;
vec4 toClip(vec3 p) {
  vec3 v = p - uCamPos;
  float depth = dot(v, uCamFwd);
  vec2 ip = vec2(dot(v, uCamRight), dot(v, uCamUp));
  return vec4((ip - uShift * depth) / uTanHalf,
              ((FAR + NEAR) * depth - 2.0 * FAR * NEAR) / (FAR - NEAR), depth);
}
`,Zt=`#version 300 es
precision highp float;
#define TAU 6.28318530718
layout(location = 0) in vec3 aVert;   // radius, turn around the throat 0..1, ring coordinate
${Z}
out vec3 vPos, vNormal;
out vec3 vGrid;                       // radius, turn, ring coordinate
uniform float uLand, uRadials, uRingMax;
uniform vec4 uPlot;                   // left, bottom, right, top of the calendar, in clip units
uniform vec2 uCols;                   // week columns, share of the width they take
uniform float uDown;                  // phones: time runs down the screen, the price to the right
void main() {
  float r = aVert.x, a = aVert.y * TAU;
  float c = cos(a), s = sin(a);
  // Flamm's paraboloid for a Schwarzschild radius of 1, as flammHeight() in the event section.
  float slope = sqrt(max(r - 1.0, 0.0));
  vPos = vec3(r * c, 2.0 * slope, -r * s);
  vNormal = vec3(-c, slope, s) * inversesqrt(r);
  vGrid = aVert;
  gl_Position = toClip(vPos);
  if (uLand > 0.0) {
    float n = uRadials * 0.5, k = n - abs(aVert.y * uRadials - n);
    float u = k < uCols.x ? k / uCols.x * uCols.y : mix(uCols.y, 1.0, (k - uCols.x) / (n - uCols.x));
    vec3 to = uDown > 0.5 ? vec3(mix(uPlot.x, uPlot.z, aVert.z / uRingMax), mix(uPlot.w, uPlot.y, u), 0.9)
                          : vec3(mix(uPlot.x, uPlot.z, u), mix(uPlot.y, uPlot.w, aVert.z / uRingMax), 0.9);
    gl_Position = vec4(to, 1.0);
  }
}
`,Qt=`#version 300 es
precision highp float;
uniform vec3  uCamPos;
uniform float uPx;          // scene pixels per CSS pixel: lines are one CSS pixel wide
uniform float uRadials, uTurn;
uniform vec4  uRingIds;     // ring coordinate of the horizon, the photon sphere, the disk's edges
uniform vec4  uWeights;     // line weight of a plain ring, the horizon, the photon sphere, the disk's edges
uniform float uRadialWeight;
uniform float uDiskOut, uEdge;
uniform float uInner, uOuter, uFront, uFogFrom, uEmber, uLand, uSettle, uRingMax, uRuled, uDown;
uniform vec3  uInk, uAccent;
uniform vec2  uRes;
in vec3 vPos, vNormal, vGrid;
out vec4 fragColor;

// Smooth noise along a ring, closing on itself after p steps.
float flame1(float x, float p) {
  float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(mod(i, p) * 91.7 + 3.1) * 43758.5453), b = fract(sin(mod(i + 1.0, p) * 91.7 + 3.1) * 43758.5453);
  return mix(a, b, f);
}

// Coverage of the line on the integers of x: one CSS pixel wide, whatever the perspective.
float gridLine(float x, float w) {
  float d = abs(fract(x + 0.5) - 0.5) / max(w, 1e-6);
  return clamp(0.5 * uPx + 0.5 - d, 0.0, 1.0);
}

void main() {
  float r = vGrid.x;
  if (uLand > 0.5 ? (uDown > 0.5 ? gl_FragCoord.y / uRes.y * 2.0 - 1.0 < uRuled : gl_FragCoord.x / uRes.x * 2.0 - 1.0 > uRuled) : r > uOuter + 2.0 * fwidth(r) + uInner * 0.6 * (1.0 - smoothstep(0.5, 3.0, uOuter - uInner))) discard; // room for the flames
  vec3 toCam = uCamPos - vPos;
  float away = length(toCam);
  float facing = dot(normalize(vNormal), toCam / away);

  // Rings. Where they come closer than a few pixels only the hero's radii are kept.
  float wRing = fwidth(vGrid.z);
  float id = floor(vGrid.z + 0.5);
  float ring = gridLine(vGrid.z, wRing);
  vec3 ringCol = uInk * uWeights.x * (1.0 - smoothstep(0.16, 0.42, wRing));
  if (id == uRingIds.x) ringCol = uInk * uWeights.y;
  // The hero's radii burn: these two feed the bloom.
  if (id == uRingIds.y) ringCol = uInk * uWeights.z * 2.0;
  if (id == uRingIds.z || id == uRingIds.w) ringCol = uAccent * uWeights.w * 1.7;

  float turn = vGrid.y * uRadials + uTurn;
  float wTurn = fwidth(turn);
  float radial = gridLine(turn, wTurn) * uRadialWeight * (1.0 - smoothstep(0.14, 0.36, wTurn));

  // Where two lines cross neither gets brighter.
  vec3 col = max(ringCol * ring, uInk * radial);

  // The mesh dissolves towards its edge, where it turns away from the camera, down in the
  // throat and with distance.
  float fade = (1.0 - smoothstep(uDiskOut, uEdge, r)) * smoothstep(0.0, 0.14, facing);
  fade *= mix(0.3, 1.0, smoothstep(0.0, 2.4, vPos.y));
  fade *= exp(-max(away - uFogFrom, 0.0) * 0.022);

  // The disk's light lies on the surface as a faint ember, hottest at its inner edge.
  float x = 3.0 / max(r, 3.0);
  float heat = pow(x, 0.75) * pow(max(1.0 - sqrt(x), 0.0), 0.25) / 0.4878;
  col += uAccent * uEmber * heat * heat * smoothstep(uDiskOut, uDiskOut * 0.6, r);

  // The mesh exists between two fronts that both start on the rim: one runs down to the
  // throat, one out to the edge. A line that lies on a front, the bare rim at first, is whole.
  float wr = max(fwidth(r), 1e-6);
  float inside = clamp((r - uInner) / wr + 1.5, 0.0, 1.0) * clamp((uOuter - r) / wr + 1.5, 0.0, 1.0);
  // While it grows each front is the crest of a wave: a thin bright line, the inner one the
  // brighter, and the lines it has just drawn still glow behind it.
  float crest = clamp(0.5 * uPx + 1.0 - abs(r - uInner) / wr, 0.0, 1.0)
              + 0.4 * clamp(0.5 * uPx + 1.0 - abs(r - uOuter) / wr, 0.0, 1.0);
  float wake = max(exp(-max(r - uInner, 0.0) / (0.1 * uDiskOut)),
                   0.6 * exp(-max(uOuter - r, 0.0) / (0.1 * uDiskOut)));
  col = col * fade * inside * (1.0 + 1.4 * wake * uFront)
      + mix(uAccent, uInk, 0.12) * crest * max(uFront, 1.0 - smoothstep(0.0, 0.6, uOuter - uInner)) * 0.8 * fade;

  // The circle the funnel opens on burns: tongues of flame of different length lick outwards from it, like the
  // sun's corona round the moon. They change as the circle grows and go out once the funnel is open.
  float fa = vGrid.y, dr = r - uInner;
  float tongue = flame1(fa * 48.0 + uInner * 1.7, 48.0) * 0.55 + flame1(fa * 110.0 + 5.0 - uInner * 2.3, 110.0) * 0.3
               + flame1(fa * 17.0 + uInner * 0.6, 17.0) * 0.5;
  float reach = uInner * (0.035 + 0.2 * tongue * tongue);
  float fire = dr > 0.0 ? exp(-dr / reach) + 0.15 * exp(-dr / (reach * 2.5)) : exp(dr / (uInner * 0.025));
  fire *= 1.0 - smoothstep(0.25, 0.95, (r - uOuter) / max(uInner * 0.6 * (1.0 - smoothstep(0.5, 3.0, uOuter - uInner)), 1e-4)); // out before the edge of what is drawn
  vec3 hot = mix(vec3(1.000, 0.200, 0.066), vec3(1.000, 0.700, 0.560), exp(-abs(dr) / (reach * 0.3))); // the disk's orange and its lighter tone, as round the hole
  col += hot * fire * 0.36 * (1.0 - smoothstep(0.5, 3.0, uOuter - uInner)) * fade;

  // Landed: crisp ruled chart paper. A base line, every fourth level, and subtle columns that fade once settled.
  float level = id < 0.5 ? 0.24 : mod(id, 4.0) == 3.0 ? 0.038 : 0.0;
  float colLine = 0.045 * gridLine(turn, wTurn) * (1.0 - smoothstep(0.72, 0.98, uSettle));
  col = mix(col, uInk * max(level * ring, colLine), uLand);
  col *= mix(smoothstep(0.0, 0.14, gl_FragCoord.y / uRes.y), 1.0, uDown * step(0.5, uLand));

  fragColor = vec4(col, 0.0);
}
`,$t=`#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;      // a box from -1 to 1
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aFace;     // the face's own coordinates, -1..1
layout(location = 3) in vec4 iPlace;    // foot x, foot z, bottom, top
layout(location = 4) in vec4 iShape;    // half width, direction of the path (x, z), rising
layout(location = 5) in float iAlpha;
layout(location = 6) in vec4 iTo;       // calendar: centre, bottom, top, half width, in clip units
layout(location = 7) in vec2 iLand;     // how far it has landed, tint
uniform float uDown;                    // lying down: iTo is then centre y, left, right, half height
out vec2 vLand;
${Z}
out vec3 vNormal;
out vec2 vFace;
out float vRising, vAlpha, vUp;
// Let go by the hole, a candle swings outwards first and then into its place.
vec3 fly(vec3 from, vec3 to, float l) {
  vec3 out_ = from; out_.xy += (from.xy + uShift / uTanHalf) * vec2(0.12, 0.55);
  return mix(mix(from, out_, l), mix(out_, to, l), l);
}
void main() {
  // A candle that lands in the other colour turns over on the way.
  bool other = (iShape.w > 0.5) == (iLand.y > 1.5);
  float turn = iLand.x > 0.0 && other ? max(abs(cos(3.14159265 * iLand.x)), 0.08) : 1.0;
  vec3 along = vec3(iShape.y, 0.0, iShape.z);
  vec3 across = vec3(-iShape.z, 0.0, iShape.y);
  float h = aPos.y * 0.5 + 0.5;
  // Half as deep as it is wide: a bar of a chart, not a pillar.
  vec3 p = vec3(iPlace.x, mix(iPlace.z, iPlace.w, h), iPlace.y)
         + (along * aPos.x * turn + across * aPos.z * 0.55) * iShape.x;
  vNormal = along * aNormal.x + vec3(0.0, aNormal.y, 0.0) + across * aNormal.z;
  vFace = aFace;
  vRising = iShape.w;
  vAlpha = iAlpha;
  vUp = h;
  vLand = iLand;
  gl_Position = toClip(p);
  if (iLand.x > 0.0) {
    vec3 to = uDown > 0.5 ? vec3(mix(iTo.y, iTo.z, h), iTo.x - aPos.x * turn * iTo.w, 0.1 * aPos.z)
                          : vec3(iTo.x + aPos.x * turn * iTo.w, mix(iTo.y, iTo.z, h), 0.1 * aPos.z);
    float w = mix(gl_Position.w, 1.0, iLand.x);
    gl_Position = vec4(fly(gl_Position.xyz / gl_Position.w, to, iLand.x) * w, w);
  }
}
`,en=`#version 300 es
precision highp float;
uniform vec3 uFall, uRise;
uniform float uGain;
uniform vec2 uRes;
in vec3 vNormal;
in vec2 vFace;
in float vRising, vAlpha, vUp;
in vec2 vLand;
out vec4 fragColor;
void main() {
  // Lit from above and from the left, like a bar standing in the disk's light.
  vec3 n = normalize(vNormal);
  float lit = 0.5 + 0.34 * max(dot(n, normalize(vec3(-0.45, 0.8, 0.4))), 0.0) + 0.3 * max(n.y, 0.0);
  lit *= mix(0.78, 1.0, vUp);
  vec3 funnel = (vRising > 0.5 ? uRise : uFall) * lit * uGain;
  vec3 landed = (vLand.y > 1.5 ? uFall * 1.15 : vec3(vLand.y > 0.5 ? 0.86 : 0.16)) * mix(0.86, 1.04, vUp);
  vec3 col = mix(funnel, landed, smoothstep(0.15, 0.85, vLand.x));
  // The faces end in a soft pixel: the box is anti-aliased without multisampling.
  vec2 edge = (1.0 - abs(vFace)) / max(fwidth(vFace), vec2(1e-6));
  float a = vAlpha * clamp(min(edge.x, edge.y) + 0.5, 0.0, 1.0);
  a *= mix(smoothstep(0.0, 0.14, gl_FragCoord.y / uRes.y), 1.0, vLand.x);
  fragColor = vec4(col * a, a);
}
`,tn=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner;   // 0 or 1 along the wick, -1 or 1 across it
layout(location = 1) in vec3 iLow;
layout(location = 2) in vec3 iHigh;
layout(location = 3) in float iAlpha;
layout(location = 4) in vec4 iTo;       // calendar: centre, low, high, how far it has landed
layout(location = 5) in float iTint;    // calendar: 2 is orange, 1 white, 0 grey
out float vWarm, vCool;
uniform vec2 uRes;
uniform float uPx, uDown;
${Z}
out float vAcross, vAlpha;
// Let go by the hole, a candle swings outwards first and then into its place.
vec3 fly(vec3 from, vec3 to, float l) {
  vec3 out_ = from; out_.xy += (from.xy + uShift / uTanHalf) * vec2(0.12, 0.55);
  return mix(mix(from, out_, l), mix(out_, to, l), l);
}
void main() {
  vec4 a = toClip(iLow), b = toClip(iHigh);
  if (iTo.w > 0.0) {
    a = vec4(fly(a.xyz / a.w, uDown > 0.5 ? vec3(iTo.y, iTo.x, 0.2) : vec3(iTo.x, iTo.y, 0.2), iTo.w), 1.0);
    b = vec4(fly(b.xyz / b.w, uDown > 0.5 ? vec3(iTo.z, iTo.x, 0.2) : vec3(iTo.x, iTo.z, 0.2), iTo.w), 1.0);
  }
  vec2 dir = (b.xy / b.w - a.xy / a.w) * uRes;
  dir = dir / max(length(dir), 1e-6);
  // One CSS pixel wide, plus half a pixel on either side to fade out over.
  float half_ = 0.5 * uPx + 0.5;
  vec4 p = mix(a, b, aCorner.x);
  p.xy += vec2(-dir.y, dir.x) * aCorner.y * half_ * 2.0 / uRes * p.w;
  vAcross = aCorner.y * half_;
  vWarm = iTo.w * step(1.5, iTint);
  vCool = iTo.w * step(iTint, 0.5);
  vAlpha = iAlpha;
  gl_Position = p;
}
`,nn=`#version 300 es
precision highp float;
uniform vec3 uInk;
uniform float uPx;
uniform vec2 uRes;
in float vAcross, vAlpha, vWarm, vCool;
out vec4 fragColor;
void main() {
  float a = vAlpha * 0.9 * clamp(0.5 * uPx + 0.5 - abs(vAcross), 0.0, 1.0);
  a *= mix(smoothstep(0.0, 0.14, gl_FragCoord.y / uRes.y), 1.0, max(vWarm, vCool));
  fragColor = vec4(mix(mix(uInk, vec3(0.974, 0.096, 0.034) * 1.15, vWarm), vec3(0.24), vCool) * a, a);
}
`,rn=.3;function an(e){let r=t(e),i=e===`full`?150:100,a=[],s=[...r,n.edge];for(let e=0;e<s.length-1;e++){let t=o(s[e]),n=o(s[e+1]),r=Math.max(1,Math.ceil((n-t)/rn));for(let i=0;i<r;i++){let o=t+(n-t)*i/r;a.push({r:1+(o/2)**2,ring:e+i/r})}}a.push({r:n.edge,ring:s.length-1});for(let e of a)Number.isInteger(e.ring)&&(e.r=s[e.ring]);let l=i+1,u=new Float32Array(a.length*l*3);a.forEach((e,t)=>{for(let n=0;n<l;n++)u.set([e.r,n/i,e.ring],(t*l+n)*3)});let d=new Uint16Array((a.length-1)*i*6),f=0;for(let e=0;e<a.length-1;e++)for(let t=0;t<i;t++){let n=e*l+t,r=n+l;d.set([n,r,n+1,n+1,r,r+1],f),f+=6}return{vertices:u,indices:d,ringMax:s.length-1,rings:{horizon:r.indexOf(n.horizon),photon:r.indexOf(n.photon),diskIn:r.indexOf(n.diskIn),diskOut:r.indexOf(n.diskOut)},radials:c(e)}}function on(){let e=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[0,1,0],[1,0,0]]],t=[],n=[];return e.forEach(([e,r,i],a)=>{for(let[n,a]of[[-1,-1],[1,-1],[1,1],[-1,1]]){for(let o=0;o<3;o++)t.push(e[o]+r[o]*n+i[o]*a);t.push(...e,n,a)}n.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3)}),{vertices:new Float32Array(t),indices:new Uint16Array(n)}}var sn=1.3,cn=14;function ln(){let t=e(0).length;return{bodies:new Float32Array(t*15),wicks:new Float32Array(t*12)}}function un(t,a,s,c,l){let u=[];for(let t of e(a,s.travel)){let e=b(t.slot,t.slot+s.rise,s.head),to=LAND.of(t.slot),a=LAND.alpha(t.fade*e,to);if(a<.02||LAND.size(t.slot,to)<.03)continue;let d=(.3+.7*b(n.edge,cn,t.r))*LAND.size(t.slot,to),f=sn*e*d,{r:p,angle:m,slot:h}=t,g=p*Math.cos(m),_=-p*Math.sin(m),v=o(p)+i,y=r(h-.5),x=r(h+.5),S=x.r*Math.cos(x.angle)-y.r*Math.cos(y.angle),C=-(x.r*Math.sin(x.angle)-y.r*Math.sin(y.angle)),w=Math.hypot(S,C)||1;u.push({depth:(g-c[0])*l[0]+(v-c[1])*l[1]+(_-c[2])*l[2],body:[g,_,v+t.bottom*f,v+t.top*f,t.half*d,S/w,C/w,+!!t.rising,a,...to.body],wick:[g,v+t.low*f,_,g,v+t.high*f,_,a,...to.wick]})}return u.sort((e,t)=>t.depth-e.depth),u.forEach((e,n)=>{t.bodies.set(e.body,n*15),t.wicks.set(e.wick,n*12)}),u.length}var dn=`hero:offscreen`,fn=`hero:hidden`,pn=`hero:empty`,mn=`hero:lost`,hn=`hero:fallen`,gn=`hero:sliver`,_n=.04,vn=6,yn=40,bn=300,xn=.2,Sn=[.97,.96,.95],Cn=[.974,.096,.034],wn=[.91,.91,.91],Tn=[.91,.91,.91],En=e=>1.4*e**2.2,Dn=[3.2,.9],On=16,kn=90,An=48,jn=.72,Mn=2,Nn=e=>e instanceof Error?e.message:String(e);function Pn(e,t={}){let r=e.ownerDocument,i=r.defaultView,o={...d,...l(t.params??{})},s=t.copy??se,c=t.wordmarkSvg??`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0.000 -0.125 605.000 58.000" fill="#ffffff">
  <path transform="translate(0.0,1.2)" d="M 0,55.2 H 15.2 L 19.5,45.1 H 29.9 L 35.2,32.7 H 24.7 l 8.6,-20.3 h 4.8 l 8.6,20.3 h -0.1 l 5.3,12.4 4.3,10.1 H 71.4 L 47.2,0 h -23 z"/>
  <path transform="translate(75.9,1.0)" d="m 0,15.5 v 10.8 4.9 10.7 13.9 H 14 15.5 44.1 50 V 42 41.9 H 15.5 V 0 H 0 Z"/>
  <path transform="translate(128.5,0.0)" d="m 34.8,36.1 h 19.4 v 0.1 c 0,0.3 -0.2,0.8 -0.6,1.4 -0.4,0.6 -1,1.3 -2,2.1 -1,0.8 -2.1,1.5 -3.5,2.1 -1.4,0.6 -3.2,1.2 -5.5,1.6 -2.3,0.4 -4.8,0.7 -7.6,0.7 -6.3,0 -11,-1.5 -14.1,-4.4 -3.1,-2.9 -4.6,-6.5 -4.6,-10.6 v -0.8 c 0,-10 6.3,-15.1 18.8,-15.1 10.1,0 16,2.6 17.6,7.9 H 69.2 V 21 c 0,-1.7 -0.3,-3.5 -0.8,-5.1 C 67.9,14.2 66.9,12.4 65.5,10.4 64,8.4 62.2,6.6 59.9,5.2 57.6,3.7 54.5,2.5 50.4,1.5 46.4,0.5 41.7,0 36.4,0 H 33.5 C 28,0 23.2,0.6 19.1,1.9 15,3.1 11.7,4.7 9.4,6.6 7,8.5 5.1,10.7 3.6,13.3 2.1,15.9 1.1,18.3 0.7,20.6 0.2,22.9 0,25.2 0,27.7 v 2.1 c 0,2.4 0.3,4.9 0.8,7.2 0.6,2.4 1.6,4.8 3.1,7.4 1.5,2.6 3.4,4.8 5.8,6.7 2.4,1.9 5.6,3.5 9.5,4.8 4,1.2 8.6,1.9 13.7,1.9 h 1.4 c 10.9,0 18.8,-3.2 23.8,-9.7 0.1,3.7 0.1,8.7 0.1,8.7 H 69.4 V 25.5 H 34.5 v 10.6 z"/>
  <path transform="translate(203.9,-0.1)" d="M 70.4,17.9 C 69.8,16 69,14.2 68,12.6 67,11 65.6,9.4 63.8,7.8 62,6.2 59.9,4.8 57.6,3.7 55.2,2.6 52.3,1.7 48.8,1 45.3,0.3 41.4,0 37.1,0 H 35 C 30.7,0 26.8,0.3 23.2,1 19.6,1.7 16.7,2.6 14.3,3.7 11.9,4.8 9.8,6.2 8.1,7.8 6.3,9.4 4.9,11 3.9,12.6 2.9,14.2 2.1,16 1.5,17.9 0.9,19.8 0.5,21.5 0.3,23 0.1,24.5 0,26 0,27.7 v 0 0 2.3 c 0,1.6 0.1,3.2 0.3,4.7 0.2,1.5 0.6,3.2 1.2,5.1 0.6,1.9 1.4,3.7 2.4,5.3 1,1.6 2.4,3.3 4.2,4.9 1.8,1.6 3.9,3 6.2,4.1 2.4,1.1 5.3,2 8.9,2.7 3.6,0.7 7.5,1.1 11.8,1.1 h 2.1 c 4.3,0 8.2,-0.4 11.8,-1.1 3.5,-0.7 6.5,-1.6 8.8,-2.7 2.4,-1.1 4.4,-2.5 6.2,-4.1 1.8,-1.6 3.2,-3.3 4.2,-4.9 1,-1.6 1.8,-3.4 2.4,-5.3 0.6,-1.9 1,-3.6 1.2,-5.1 C 71.9,33.2 72,31.6 72,30 v 0 -2.2 0 C 72,26.1 71.9,24.6 71.7,23.1 71.4,21.5 71,19.8 70.4,17.9 Z M 47.7,15.7 v 0 c 0.7,0.3 1.4,0.7 2.1,1.2 1.7,1.2 2.8,2.5 3.5,3.5 0.6,0.8 1.3,2.2 1.8,3.9 0.4,1.4 0.5,2.6 0.5,3.6 0,0.1 0,0.3 0,0.4 v 0 0 1 c 0,1.8 -0.3,3.5 -0.8,5.1 -0.6,1.6 -1.5,3.2 -2.9,4.8 -1.4,1.6 -3.5,2.8 -6.2,3.8 -2.4,0.8 -5.3,1.3 -8.7,1.4 -0.5,0 -1.3,0 -1.6,0 C 31.8,44.3 28.7,43.9 26.1,43 23.3,42 21.2,40.8 19.9,39.2 18.6,37.6 17.6,36 17.1,34.4 16.5,32.8 16.3,31.1 16.3,29.3 v -0.9 c 0,-0.3 0,-0.6 0,-0.8 0.1,-4.1 1.7,-6.6 2.4,-7.6 0,0 3.8,-5.1 13.4,-6.1 1.4,-0.1 3,-0.2 3,-0.2 0.3,0 1.2,0 1.8,0 v 0 c 0.1,0 0.2,0 0.3,0 2.6,0.1 4.8,0.4 6.8,0.9 1.4,0.3 2.5,0.6 3.7,1.1 z"/>
  <path transform="translate(280.2,1.8)" d="m 0,12.5 c 7,0 14,0 20.9,0 0,14.2 0,28.3 0.1,42.5 h 15.4 c 0,-14.2 0,-28.3 0,-42.5 7,0 14,0 21.1,0 0,-4.2 0,-8.3 0,-12.5 H 0 c 0,4.2 0,8.4 0,12.5 z"/>
  <path transform="translate(342.0,1.8)" d="M 47.5,27.2 C 53,25 55.8,21 55.8,15.2 v 0 0 -0.9 C 55.8,5.4 50.1,0.7 38.6,0.1 37.8,0.1 37,0 36.2,0 H 0 V 12.5 23.3 55 55 h 14.1 v 0 -19.5 h 18.4 c 3.4,0 5.8,0.8 7.3,2.3 1.4,1.5 2.1,4 2.1,7.4 V 55 55 H 56 v 0 -15.1 0 C 56,36.6 55.2,33.8 53.6,31.7 52.1,29.6 50,28.1 47.5,27.2 Z M 14.1,12.6 v 0 h 21.3 c 1.9,0 3.4,0.5 4.3,1.5 0.9,1 1.4,2.3 1.4,3.8 V 18 c 0,1.6 -0.5,2.9 -1.4,3.9 -0.9,1 -2.4,1.5 -4.3,1.5 H 14.1 Z"/>
  <path transform="translate(401.5,1.5)" d="m 33.3,12.4 h 4.9 l 8.5,20.3 5.2,12.4 4.3,10.1 H 71.4 L 47.3,0 H 24.2 L 0,55.2 H 15.3 L 19.5,45.1 H 30 L 35.2,32.7 H 24.7 Z"/>
  <path transform="translate(477.4,0.9)" d="M 65.4,13.9 C 64.5,11.9 63.1,10 61.3,8.4 59.5,6.8 57.4,5.3 54.9,4 52.4,2.7 49.3,1.7 45.5,1 41.8,0.3 37.6,0 32.9,0 V 0 H 0 v 13.1 10.8 31.8 0.2 h 33 c 5.6,0 10.5,-0.6 14.8,-1.7 4.3,-1.2 7.7,-2.6 10.2,-4.4 2.5,-1.8 4.5,-3.9 6.1,-6.4 1.6,-2.5 2.6,-4.9 3.2,-7.3 0.5,-2.3 0.8,-4.8 0.8,-7.5 V 28.5 26.3 26.2 C 68.1,24 67.9,21.8 67.5,19.9 67,18 66.3,16 65.4,13.9 Z M 15.6,13.1 h 16.2 c 13.3,0 20,4.8 20,14.4 v 0.4 c 0,9.6 -6.7,14.4 -20,14.4 H 15.6 Z"/>
  <path transform="translate(551.9,0.8)" d="M 31.2,12.7 H 39 53.1 V 0 H 39 31.2 0 V 56 H 53.1 V 43 H 15.4 v -9.2 c 8.8,0 17.6,0 26.4,0 V 21 C 33,21 24.2,21 15.4,21 v -8.3 c 0,0 15.8,0 15.8,0 z"/>
</svg>
`,f=t.debug??{},p=f.camera?{...f.camera}:null,m=f.time??null,h=f.scale!=null&&f.scale>0?f.scale:null,g=f.frameLimit??1/0,_=`loading`,v=!1,x=null,C=!1,T=!1,D=0,O=!1,k=0,A=-1,ie=0,ce=0,j=+!!p,le=!1,ue=!1,de=0,M=0,pe=0,me=0,he=!1,N=0,ge=!1,ye=!0,xe=null,Oe=!1,P=!1,Ae=!1,F=new Set,je=()=>void 0,Me=!1,Pe=new Promise(e=>{je=t=>{Me||(Me=!0,e(t))}}),I=E(),L=bt(h??1),R={tanHalf:[1,1],shift:[0,0],logoRect:[0,0,1,1],logoW:1,cssW:1,cssH:1},z=!0,Ie=!0,Le=!0,He=new AbortController,B=[],Ke=t.reducedMotion===void 0?i?.matchMedia(`(prefers-reduced-motion: reduce)`)??null:null,V=t.reducedMotion??Ke?.matches??!1,Je=!0,Ye={get status(){return _},get frames(){return k},get cam(){return{...I.cam}},get layout(){return structuredClone(R)},get lut(){return dt},get params(){return{...o}},get render(){return{canvasWidth:e.width,canvasHeight:e.height,width:U?.w??0,height:U?.h??0,scale:L.scale,floor:L.floor,rate:L.halfRate?`half`:`full`,refresh:L.refresh,frameMs:L.ema,sharpText:tt,proven:L.proven,verdict:L.verdict}},get lockup(){return q?{...q,key:ot,fontFallback:lt}:null},get intro(){return{...I.intro}},get dragging(){return I.drag.active},get reducedMotion(){return V},get scroll(){return{target:de,now:Math.min(N,1),handoff:{target:M,now:Math.max(N-1,0)}}},get holds(){return[...F]},get clock(){return ce}},H=null,Xe=2048,U=null,Qe=null,W=null,$e=!0,et=!1,tt=!1,nt=0,G=[],K=null,rt=null,it=ln(),q=null,at=null,ot=``,st=null,ct=null,lt=!1,ut=null,dt=null,ft=null;function pt(){let e=x?`failed`:v?`destroyed`:F.has(mn)?`lost`:C?F.size>0?`paused`:V?`static`:`running`:`loading`;e!==_&&(_=e,t.onStatus?.(e,x??void 0))}function mt(){if(!v){v=!0,He.abort(),D&&i?.cancelAnimationFrame(D),D=0,I.drag.pointerId=-1,I.drag.pending=!1,I.drag.active&&(I.drag.active=!1,t.onDragChange?.(!1));for(let e=B.length-1;e>=0;e--)B[e]();B.length=0,F.clear(),je({ok:!1,reason:`destroyed`}),pt()}}function ht(e,t){v||(x={reason:e,detail:t===void 0?void 0:Nn(t)},je({ok:!1,...x}),mt())}let gt={ready:Pe,state:Ye,destroy:mt,setPaused:()=>void 0,setParams:()=>void 0,resize:()=>void 0,playIntro:()=>void 0,skipIntro:()=>void 0,setScroll:()=>void 0},_t=i?e.getContext(`webgl2`,{antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!t.allowSoftware}):null;if(!i||!_t)return ht(`no-webgl2`),gt;let J=i,Y=_t;if(Y.isContextLost())return ht(`context-lost`),gt;B.push(()=>Y.getExtension(`WEBGL_lose_context`)?.loseContext());function vt(){if(U?.dispose(),Qe?.dispose(),W?.dispose(),K?.dispose(),G.forEach(e=>e.dispose()),at?.dispose(),ft?.dispose(),H)for(let e of Object.values(H))e?.dispose();yt()}function yt(){H=null,U=null,Qe=null,W=null,$e=!0,et=!1,K=null,G=[],at=null,ft=null,ot=``,Ie=!0,z=!0,Le=!0}function Ct(){if(!t.allowSoftware&&be(Y))return ht(`software`),!1;if(!Y.getExtension(`EXT_color_buffer_float`)&&!Y.getExtension(`EXT_color_buffer_half_float`))return ht(`no-float-targets`),!1;Xe=Y.getParameter(Y.MAX_TEXTURE_SIZE),Y.disable(Y.DEPTH_TEST);let e=[];try{let t=t=>(e.push(t),t),n=(e,n=zt)=>t(Se(Y,n,e)),r=e=>{try{return n(e)}catch(e){if(Y.isContextLost())throw e;return $e=!1,null}},i=t(Ce(Y)),a=it.bodies.length/15;H={tri:i,scene:n(Bt),pre:n(Vt),down:n(Ht),up:n(Ut),comp:n(Jt),compSharp:r(Yt),grain:n(Xt),well:n(Qt,Zt),candle:n(en,$t),wick:n(nn,tn),box:t(ke(Y,{...on(),layout:[3,3,2],instances:{layout:[4,4,1,4,2],capacity:a}})),line:t(ke(Y,{vertices:new Float32Array([0,-1,1,-1,1,1,0,1]),indices:new Uint16Array([0,1,2,0,2,3]),layout:[2],instances:{layout:[3,3,1,4,1],capacity:a}}))}}catch(t){return e.forEach(e=>e.dispose()),Y.isContextLost()||ht(`shader`,t),!1}return!0}if(B.push(vt),!Ct()&&v)return gt;let wt=fe(r,t.fontFiles);B.push(()=>wt.dispose());let jt=()=>Ve(e.clientWidth),X=()=>Ue(e.clientWidth,J.devicePixelRatio,Xe-96),Mt=()=>`${o.sublines}|${jt()}|${X()}`;function Lt(){return v||!H||Mt()===ot?Promise.resolve():(st??=Rt().finally(()=>{st=null}),st)}async function Rt(){let e=Mt(),t=X(),n=jt(),i=o.sublines;try{let a=!1;if(i){try{await wt.load([600,n?400:300])}catch{a=!0}if(v)return}let o=await Ze({doc:r,svgText:c,width:t,pad:An,sublines:i,compact:n,font:wt.family,copy:s,isAborted:()=>v});if(v||!o||!H)return;at?.dispose(),at=Ee(Y,{w:o.W,h:o.H,data:o.data,internal:Y.RG16F,format:Y.RG,type:Y.FLOAT,filter:Y.LINEAR}),q={W:o.W,H:o.H,w:o.w,h:o.h,pad:o.pad,aspect:o.aspect,wordAspect:o.wordAspect,wordFrac:o.wordFrac,dimV:o.dimV},ot=e,lt=a,ct=null,Le=!0,Xn()}catch(e){ct=e}}function Wt(){ut=_e({D0:o.heroDist,d:o.textD,stepK:o.stepK}),dt=ve(ut),ft?.dispose(),ft=Ee(Y,{w:ut.N,h:1,data:ut.lut,internal:Y.R32F,format:Y.RED,type:Y.FLOAT,filter:Y.NEAREST})}function Gt(){v||p||V||(I.intro.t=0,I.intro.playing=!0,I.drag.az=I.drag.el=0,ue=!1)}function Kt(){v||(le=!0,I.intro.t=1,I.intro.playing=!1,j=1,Xn())}function qt(e,t,n){if(p)Object.assign(I.cam,p);else{if(V){let{intro:e,pointer:t,drag:n}=I;e.t=1,e.playing=!1,t.sx=t.sy=0,n.active||(n.az=n.el=n.vaz=n.vel=0),j=1}ne(I,o,e,t,V,n)}}let Z=He.signal,rn=null,sn=()=>rn??=e.getBoundingClientRect(),cn=n=>{let{drag:r}=I;r.pending=!1,r.active=!0,r.lastX=n.clientX,r.lastY=n.clientY,r.vaz=r.vel=0;try{e.setPointerCapture(n.pointerId)}catch{}t.onDragChange?.(!0)},Pn=e=>{let{drag:n}=I;n.pointerId=-1,n.pending=!1,n.active&&(n.active=!1,e&&(n.vaz=n.vel=0),n.releasedAt=J.performance.now()/1e3,t.onDragChange?.(!1),Xn())};J.addEventListener(`pointermove`,e=>{let{drag:t}=I;if(e.pointerId===t.pointerId){if(t.pending){let n=oe(e.clientX-t.startX,e.clientY-t.startY);n===`orbit`?cn(e):n===`scroll`&&Pn(!0)}else t.active&&(ae(I,e.clientX-t.lastX,e.clientY-t.lastY,o.heroEl),t.lastX=e.clientX,t.lastY=e.clientY,Xn())}if(e.pointerType===`touch`||F.size>0)return;let n=sn();n.width<=0||n.height<=0||re(I,y((e.clientX-n.left)/n.width*2-1,-1,1),y((e.clientY-n.top)/n.height*2-1,-1,1),o.parallaxSettle)},{signal:Z}),e.addEventListener(`pointerdown`,e=>{let{drag:t}=I;p||F.size>0||e.isPrimary&&e.button===0&&t.pointerId===-1&&(t.pointerId=e.pointerId,t.startX=e.clientX,t.startY=e.clientY,e.pointerType===`touch`?t.pending=!0:cn(e))},{signal:Z}),e.addEventListener(`pointerup`,e=>{e.pointerId===I.drag.pointerId&&Pn(!1)},{signal:Z}),e.addEventListener(`pointercancel`,e=>{e.pointerId===I.drag.pointerId&&Pn(!0)},{signal:Z}),e.addEventListener(`pointerleave`,()=>{!I.drag.active&&o.parallaxSettle<=0&&(I.pointer.x=0,I.pointer.y=0)},{signal:Z});function Fn(){if(h===null){let t=Pt(e.clientWidth,e.clientHeight,J.devicePixelRatio,o.maxPixels,1,!1,Xe);Et(L,t.w*t.h),Tt(L,Ft(e.clientWidth,e.clientHeight,J.devicePixelRatio,o.maxPixels,Ve(e.clientWidth),Xe))}let t=Pt(e.clientWidth,e.clientHeight,J.devicePixelRatio,o.maxPixels,L.scale,h!==null,Xe);(e.width!==t.bw||e.height!==t.bh)&&(e.width=t.bw,e.height=t.bh);let n=Math.max(8,t.w),r=Math.max(8,t.h);if(!(U&&U.w===n&&U.h===r)){U?.dispose(),Qe?.dispose(),W?.dispose(),G.forEach(e=>e.dispose()),U=null,Qe=null,W=null,G=[],U=we(Y,n,r);for(let[e,t]of It(n,r))G.push(we(Y,e,t))}}function In(t,n){if(!o.textSharp||!o.textOn||!(n>0)||!$e||t.w===e.width&&t.h===e.height)return null;try{W??=Te(Y,t)}catch(e){if(!Y.isContextLost())$e=!1;else throw e}return W}function Ln(){W?.dispose(),W=null}let Rn=()=>h===null&&o.adaptive;function zn(e){if(!Rn())return;let t=ye&&Q()<_n;Nt(L,e,t)&&(z=!0)}let Bn=(()=>{let e=[],t=0,n=0,r=!0,i=()=>void 0,a=new Promise(e=>i=e),o=()=>{r=!1,J.cancelAnimationFrame(t),J.clearTimeout(n),i()},s=n=>{e.push(n),e.length>vn&&i(),e.length<yn&&(t=J.requestAnimationFrame(s))};return h===null?(n=J.setTimeout(i,bn),t=J.requestAnimationFrame(s),B.push(o)):o(),{enough:a,read(){if(!r)return;o();let t=xt(e);t!==null&&St(L,t)}}})();function Vn(t){Y.bindFramebuffer(Y.FRAMEBUFFER,t?t.fbo:null),Y.viewport(0,0,t?t.w:e.width,t?t.h:e.height),H.tri.draw()}function Hn(t,n,r){let i=Y,{pre:a,down:s,up:c}=H,l=q,u=r.sharp??null,d=u&&H.compSharp||H.comp,f=u?o.textGlow*r.text:0;a.use(),a.set({uTex:{tex:t.tex,unit:0},uTexel:[1/t.w,1/t.h],uOutRes:[G[0].w,G[0].h],uThreshold:o.bloomThreshold,uKnee:.5,uTextGlow:f,uTextColor:Sn,uAccentColor:Cn}),Vn(G[0]),s.use();for(let e=1;e<G.length;e++){let t=G[e-1],n=G[e];s.set({uTex:{tex:t.tex,unit:0},uTexel:[1/t.w,1/t.h],uOutRes:[n.w,n.h]}),Vn(n)}i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE),c.use();for(let e=G.length-2;e>=0;e--){let t=G[e+1],n=G[e];c.set({uTex:{tex:t.tex,unit:0},uTexel:[1/t.w,1/t.h],uOutRes:[n.w,n.h],uWeight:1}),Vn(n)}i.disable(i.BLEND),d.use(),d.set({uScene:{tex:t.tex,unit:0},uBloom:{tex:G[0].tex,unit:1},uLogoSdf:{tex:at.tex,unit:2},uRes:[e.width,e.height],uExposure:o.exposure,uBloomGain:o.bloom/G.length,uGrain:r.grain,uVignette:o.vignette,uTime:n,uFade:r.fade,uTextSolid:r.text,uTextColor:Sn,uAccentColor:Cn,uRefOn:+!!o.showRef,uSdfMax:l.pad,uTanHalf:R.tanHalf,uShift:R.shift,uLogoUvScale:[l.w/l.W,l.h/l.H],uLogoRect:R.logoRect}),u&&d.set({uText:{tex:u.tex,unit:3},uSeen:{tex:u.seen,unit:4},uSceneRes:[t.w,t.h],uSdfRes:[l.W,l.H],uTextStep:Ge(R,l,t.w,t.h),uTextTrust:qe(R.tanHalf[0],ut.tEinstein,t.w),uTextGlow:f,uDimV:l.dimV,uDimLevel:jn,uSoftOn:+!!o.showSoft}),r.over&&(i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE)),Vn(null),i.disable(i.BLEND)}function Un(e,t){let n=Y,r=H.grain;r.use(),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE),r.set({uGrain:e,uTime:t,uSign:1}),Vn(null),n.blendEquation(n.FUNC_REVERSE_SUBTRACT),r.set({uGrain:e,uTime:t,uSign:-1}),Vn(null),n.blendEquation(n.FUNC_ADD),n.disable(n.BLEND)}function Wn(e,t){return rt??=Fe(R.tanHalf,o.roll,ze(o)),Be({fall:e,hand:t,framing:rt,tanHalf:R.tanHalf,hole:[-R.shift[0]/R.tanHalf[0],-R.shift[1]/R.tanHalf[1]],screens:pe,fallScreens:me,hero:o})}function Gn(t,r,i){r=LAND.tick(r);let s=Y,{well:c,candle:l,wick:u,box:d,line:f}=H,p=U;Qe??=De(s,p);let m=jt()?`light`:`full`;if(K?.detail!==m){K?.dispose();let e=an(m),{horizon:t,photon:n,diskIn:r,diskOut:i}=e.rings;K=Object.assign(ke(s,{...e,layout:[3]}),{detail:m,vertexRings:[e.ringMax],ringIds:[t,n,r,i],radials:e.radials})}let{pointer:h,drag:g}=I,_=t.settle*(Dn[0]*Math.sin(r*.23)+h.sx*o.parallaxAz+g.az),v=t.el+t.settle*(Dn[1]*Math.sin(r*.17+1)-h.sy*o.parallaxEl+g.el),b=Ne(_,t.settle>0?y(v,On,kn):t.el,t.dist,o.roll),x={uCamPos:b.pos,uCamRight:b.right,uCamUp:b.up,uCamFwd:b.fwd,uTanHalf:R.tanHalf,uShift:[-t.centre[0]*R.tanHalf[0],-t.centre[1]*R.tanHalf[1]],uDown:LAND.down?1:0},S=p.w/Math.max(e.clientWidth,1),C=[p.w,p.h];s.bindFramebuffer(s.FRAMEBUFFER,Qe.fbo),s.viewport(0,0,p.w,p.h),s.depthMask(!0),s.clearColor(0,0,0,0),s.clearDepth(1),s.clear(s.COLOR_BUFFER_BIT|s.DEPTH_BUFFER_BIT),s.enable(s.DEPTH_TEST),s.depthFunc(s.LEQUAL),s.disable(s.BLEND),c.use(),c.set({...x,uPx:S,uRadials:K.radials,uTurn:-((r/360+t.swirl/(2*Math.PI))*K.radials%1),uLand:0,uSettle:LAND.now,uRuled:1,uPlot:LAND.plot,uCols:LAND.cols,uRingMax:LAND.ringMax=Math.max(...K.vertexRings),uRingIds:K.ringIds,uWeights:[En(a.ring),En(a.horizon),En(a.photon),En(a.disk)],uRadialWeight:En(a.radial),uDiskOut:n.diskOut,uEdge:n.edge,uInner:t.inner,uOuter:LAND.edge(t.outer),uFront:Math.max(t.front,Math.min(1,LAND.now*12)),uFogFrom:t.dist,uEmber:.05,uRes:C,uInk:wn,uAccent:Cn}),LAND.open()&&K.draw();if(LAND.now>0){s.disable(s.DEPTH_TEST);s.enable(s.BLEND);s.blendFunc(s.ONE,s.ONE);c.set({uLand:1,uSettle:LAND.now,uTurn:0,uRuled:LAND.ruled()});K.draw();s.disable(s.BLEND);s.enable(s.DEPTH_TEST)}let w=t.candles>0?un(it,r,{head:t.candles,rise:6,travel:t.flow},b.pos,b.fwd):0;w>0&&(s.enable(s.BLEND),s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE),f.setInstances(it.wicks,w),u.use(),u.set({...x,uPx:S,uRes:C,uInk:wn}),f.draw(),s.enable(s.CULL_FACE),d.setInstances(it.bodies,w),l.use(),l.set({...x,uRes:C,uFall:Cn,uRise:Tn,uGain:1.25}),d.draw(),s.disable(s.CULL_FACE)),s.disable(s.DEPTH_TEST),s.disable(s.BLEND),Hn(p,r,{fade:t.light*j*j*(3-2*j),grain:i?0:o.grain*t.light,text:0,over:i})}function Kn(){Y.bindFramebuffer(Y.FRAMEBUFFER,null),Y.clearColor(0,0,0,1),Y.clear(Y.COLOR_BUFFER_BIT)}let Q=()=>de>=1?1+M:de;function qn(n,r){let i=Y,a=H.scene;tt?nt=0:W&&(nt+=r)>Mn&&Ln(),tt=!1,Le&&=(R=We(e.clientWidth,e.clientHeight,o,q),rt=null,Lt(),!1),z&&=(Fn(),!1),Ie&&=(Wt(),!1);let s=!p&&!V,c=Q();s&&N!==c&&(N=c>=1&&!he?1:Re(N,c,r));LAND.fall=Math.min(N,1);let l=s?te(Math.min(N,1),o):ee,u=!s||N<_n;u!==ye&&(ye=u,u?xe&&=(h===null&&At(L,xe)&&(z=!0,Je=!0),null):xe=kt(L)),qt(r,n,l),!ue&&!I.intro.playing&&(ue=!0,t.onIntroEnd?.()),ce=n-ie;let d=m??ce;p||(j=Math.min(1,j+r/1.6));let f=s&&he?Wn(Math.min(N,1),Math.max(N-1,0)):null;if(ge=f!==null&&N>=1,f&&ge){Gn(f,d,!1),k++;return}if(s&&N>=1){Kn(),k++;return}let g=I.cam,_=U,v=q,y=ut,x=In(_,l.text),C=w(0,o.heroEl,o.heroDist,o.roll),T=S(C.pos),E=w(g.az,o.heroEl+g.el,o.heroDist*g.dist,o.roll),[D,O,A,ne]=R.logoRect,re=Math.hypot(Math.abs(D)+A*1.1,Math.abs(O)+ne*1.6)*(o.heroDist+Math.max(o.textD,0))*1.03+1,ae=Math.max(o.diskOut,Math.hypot(re,o.textD),o.heroDist*g.dist)+1,oe=[v.w/v.W,v.h/v.H],se=R.logoW/(2*R.tanHalf[0])*_.w,le=Math.hypot(g.az,g.el)+Math.abs(g.dist-1)*40,de=o.ghost+(o.ghostAway-o.ghost)*b(3,16,le),fe={uRes:[_.w,_.h],uTime:d,uCamPos:E.pos,uCamRight:E.right,uCamUp:E.up,uCamFwd:E.fwd,uTanHalf:R.tanHalf,uShift:R.shift,uStepK:o.stepK,uFar:ae,uMaxSteps:o.maxSteps,uDiskIn:o.diskIn,uDiskOut:o.diskOut,uDiskGain:o.diskGain,uFlame:b(.55,.88,LAND.fall),uDiskSpeed:o.diskSpeed,uDiskOpacity:o.diskOpacity,uDoppler:o.doppler,uTurb:o.turb,uRings:o.rings,uSpin:o.spin,uDiskFalloff:o.diskFalloff,uDiskHeat:o.diskHeat,uHeroN:T,uHeroR:C.right,uHeroU:C.up,uTextD:o.textD,uTextOn:+!!o.textOn,uTextRmax:re,uTextOpacity:o.textOpacity*l.text,uGhost:de,uLogoRect:R.logoRect,uLogoUvScale:oe,uSdfMax:v.pad,uSdfAA:Math.max(1,v.w/se),uDimV:v.dimV,uDimLevel:jn,uTextColor:Sn,uAccentColor:Cn,uLogoSdf:{tex:at.tex,unit:0},uLut:{tex:ft.tex,unit:1},uLutParams:[y.k,(y.N-1)/y.uMax,y.N-1],uStarGain:o.stars,uDustGain:o.dust,uNebula:o.nebula},M=f!==null&&f.light>0,pe=e=>{i.disable(i.BLEND),a.use(),a.set(fe),a.set({uTextGlow:e?0:o.textGlow*l.text}),Vn(e??_),Hn(_,d,{grain:M?0:o.grain*l.light,fade:j*j*(3-2*j)*l.light,text:l.text,sharp:e})};if(x&&!et){for(let e=0;e<8&&i.getError()!==i.NO_ERROR;e++);pe(x),et=!0,i.getError()!==i.NO_ERROR&&!i.isContextLost()&&($e=!1,Ln(),x=null,pe(null))}else pe(x);tt=x!==null,M&&(Gn(f,d,!0),Un(o.grain*Math.max(l.light,f.light),d)),k++}function Jn(e){D=0,rn=null;let n=Oe;if(Oe=!1,!H||Y.isContextLost()){A=e;return}if(!n&&!ge&&!V&&Rn()&&k<g&&!Dt(L,e-A)){D=J.requestAnimationFrame(Jn);return}let r=e-A;A=e,Je=!1,O=!0;try{try{ge?Ot(L):zn(r),qn(e/1e3,Math.min(r/1e3,.1))}catch(e){Y.isContextLost()||ht(`render`,e);return}je({ok:!0}),T||(T=!0,t.onPresent?.()),L.verdict!==null&&!P&&(P=!0,t.onSlow?.())}finally{O=!1}v||(p||V||he||N!==1||Q()!==1||$(hn,!0),ge&&Ae&&N===Q()&&$(gn,!0),F.size>0||k>=g||(V?Yn():D=J.requestAnimationFrame(Jn)))}function Yn(){v||!C||F.size>0||D||O||k>=g||(!V||Je)&&(Ot(L,!T),D=J.requestAnimationFrame(e=>{A>=0&&(ie+=(e-A)/1e3),A=e,Oe=!0,Jn(e)}))}function Xn(){Je=!0,Yn()}function $(e,t){v||F.has(e)===t||(t?F.add(e):F.delete(e),F.size>0?(D&&J.cancelAnimationFrame(D),D=0,I.pointer.seen=!1,Pn(!0)):Yn(),pt())}let Zn=new J.IntersectionObserver(e=>{let t=e[e.length-1];!t.isIntersecting&&ge&&H&&!Y.isContextLost()&&Kn(),$(dn,!t.isIntersecting),Ae=t.isIntersecting&&t.intersectionRatio<xn,Ae||$(gn,!1)},{threshold:[0,xn]});Zn.observe(e),B.push(()=>Zn.disconnect()),r.addEventListener(`visibilitychange`,()=>$(fn,r.hidden),{signal:Z}),r.hidden&&F.add(fn);let Qn=()=>$(pn,e.clientWidth<1||e.clientHeight<1),$n=new J.ResizeObserver(()=>{Le=!0,z=!0,rn=null,Qn(),Xn()});$n.observe(e),B.push(()=>$n.disconnect()),(e.clientWidth<1||e.clientHeight<1)&&F.add(pn),Ke?.addEventListener(`change`,e=>{v||e.matches===V||(V=e.matches,Xn(),pt())},{signal:Z}),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),yt(),T=!1,$(mn,!0)},{signal:Z}),e.addEventListener(`webglcontextrestored`,()=>{Ct()&&er()},{signal:Z});async function er(){await Promise.all([Lt(),Bn.enough]),Bn.read(),!v&&H&&(!at||!q?ht(`asset`,ct??`the lockup was not built`):(C||(C=!0,o.intro&&!le&&Gt()),Je=!0,$(mn,!1),F.size>0&&je({ok:!0}),pt(),Yn()))}return H&&er(),{ready:Pe,state:Ye,destroy:mt,setPaused(e,t=`page`){$(t,e)},setParams(e){if(v)return;let t=l(e);Object.assign(o,t);let n=u(t);n.has(`lut`)&&(Ie=!0),n.has(`layout`)&&(Le=!0),n.has(`targets`)&&(z=!0),n.has(`lockup`)&&Lt(),Xn()},resize(){v||(Le=!0,z=!0,Xn())},playIntro:Gt,skipIntro:Kt,setScroll(e,{immediate:t=!1,handoff:n,handoffScreens:r,fallScreens:i}={}){if(v||!Number.isFinite(e))return;de=y(e,0,1),n!==void 0&&Number.isFinite(n)&&(he=!0,M=y(n,0,1),r!==void 0&&Number.isFinite(r)&&(pe=y(r,0,4)),i!==void 0&&Number.isFinite(i)&&(me=y(i,0,8)));let a=Q(),o=a>=2&&N<1||a<1&&N-a>1;(t||o||a>=1&&!he)&&(Oe=!0),(t||!T)&&(N=Q()),F.has(dn)&&N!==Q()&&(N=Q(),H&&!Y.isContextLost()&&Kn()),(he||Q()!==1)&&$(hn,!1),Yn()}}}var Fn=f({mountHero:()=>In});function In(e,t={}){let n=e.ownerDocument,r=n.defaultView,i=n.createElement(`canvas`);i.setAttribute(`aria-hidden`,`true`);let a=i.style;a.position=`absolute`,a.inset=`0`,a.width=`100%`,a.height=`100%`,a.display=`block`,a.cursor=`grab`,a.touchAction=`pan-y pinch-zoom`,e.append(i),e.dataset.heroState=`loading`;let o=!1,s=Pn(i,{...t,onDragChange(n){e.toggleAttribute(`data-hero-dragging`,n),a.cursor=n?`grabbing`:`grab`,t.onDragChange?.(n)},onStatus(n,r){o||(n===`failed`?(e.dataset.heroState=`failed`,e.dataset.heroReason=r?.reason??``):n===`lost`?e.dataset.heroState=`lost`:n!==`loading`&&n!==`destroyed`&&(e.dataset.heroState=`ready`)),t.onStatus?.(n,r)}});s.ready.then(t=>{o||t.ok||(e.dataset.heroState=`failed`,e.dataset.heroReason=t.reason)});let c=null;let l=null;return t.expose&&r&&(l={hero:s,get frames(){return s.state.frames},get cam(){return s.state.cam},get layout(){return s.state.layout},get lut(){return s.state.lut},get params(){return s.state.params},playIntro:()=>s.playIntro()},r.__bh=l),{hero:s,canvas:i,destroy(){o||(o=!0,c?.destroy(),c=null,s.destroy(),i.remove(),delete e.dataset.heroState,delete e.dataset.heroReason,e.removeAttribute(`data-hero-dragging`),l&&r&&r.__bh===l&&delete r.__bh)}}}
return { n: Fn, t: In };
})();

// ---- js/calendar.js
$parts["calendar.js"] = (() => {
/* The calendar: 25 candles of the same width, spread evenly over the 133 days from 11 January to 23 May,
   so a place along the plot is a date. Laid out in smooth CSS pixels at full screen resolution,
   for both the WebGL landing and the still version. */
const COUNT = 25;
const SPAN_DAYS = 133;

const GREY = 0, WHITE = 1, ORANGE = 2;
// Days counted from 11 January. Orange: applications open and close, results, and the days in Zagreb.
// White: the week of lectures. Every other candle is grey.
const KEY = [0, 49, 63, 131], LECTURES = [126];
const at = (day) => Math.floor((day * 25) / 133);
const tintOf = (i) => KEY.some((d) => at(d) === i) ? ORANGE : LECTURES.some((d) => at(d) === i) ? WHITE : GREY;
const OPEN = 6;
const CLOSE = [21, 11, 28, 38, 24, 32, 18, 36, 26, 46, 56, 40, 30, 45, 36, 54, 67, 55, 40, 59, 72, 58, 67, 81, 97];
const UPPER = [3, 5, 4, 7, 3, 6, 2, 5, 3, 3, 6, 4, 3, 7, 2, 4, 6, 3, 4, 5, 6, 3, 7, 4, 2];
const LOWER = [4, 3, 6, 3, 5, 2, 6, 4, 5, 4, 2, 3, 7, 3, 5, 3, 2, 6, 7, 3, 4, 6, 3, 5, 4];

// On a phone time runs down the screen and the price to the right. Neighbouring candles are merged there,
// so the bars are thin with room around them and fewer are grey: the first of the 25 that goes into each bar.
const FIRST_OF = [0, 1, 4, 7, 9, 10, 11, 12, 15, 18, 21, 23, 24];
/** The bar that candle i is part of. */
const barOf = (i) => FIRST_OF.findLastIndex((f) => f <= i);

/** Plot rectangle in CSS px relative to the stage -> smooth positions in CSS px, counted from the top left. */
function layout(rect) {
  const left = Math.round(rect.left), base = Math.round(rect.top + rect.height) - 1;
  const total = Math.max(COUNT * 4, Math.round(rect.width)), height = Math.max(40, Math.round(rect.height) - 2), top = base - height;
  const span = total / COUNT;
  const body = Math.max(4, Math.min(Math.round(span * 0.42), Math.round(height * 0.11), 18));
  const y = (v) => base - (v / 100) * (height - 4);
  const columns = CLOSE.map((close, i) => {
    const open = i ? CLOSE[i - 1] : OPEN, cx = left + (i + 0.5) * span;
    const hi = Math.max(open, close), lo = Math.min(open, close);
    const barTop = y(hi), barBottom = Math.max(y(lo), barTop + 2);
    return {
      column: left + i * span, span, cx, x: cx - body / 2, body, tint: tintOf(i),
      top: barTop, bottom: barBottom,
      high: y(Math.min(100, hi + UPPER[i])), low: Math.min(base, y(lo - LOWER[i])),
    };
  });
  return { left, top, base, span, total, height, columns };
}

/** The phone's plot: rows instead of columns. The base line stands at the left. */
function layoutDown(rect) {
  const left = Math.round(rect.left), top = Math.round(rect.top), rows = FIRST_OF.length;
  const width = Math.max(40, Math.round(rect.width)), total = Math.max(rows * 6, Math.round(rect.height));
  const pitch = total / rows, thick = Math.max(4, Math.min(Math.round(pitch * 0.32), 10));
  const x = (v) => left + 2 + (Math.min(Math.max(v, 0), 100) / 100) * (width - 4);
  const columns = FIRST_OF.map((first, g) => {
    const last = (FIRST_OF[g + 1] ?? COUNT) - 1, open = first ? CLOSE[first - 1] : OPEN, close = CLOSE[last];
    const hi = Math.max(open, close), lo = Math.min(open, close);
    let high = hi, low = lo;
    for (let i = first; i <= last; i++) {
      const o = i ? CLOSE[i - 1] : OPEN;
      high = Math.max(high, Math.max(o, CLOSE[i]) + UPPER[i]); low = Math.min(low, Math.min(o, CLOSE[i]) - LOWER[i]);
    }
    const cy = top + (g + 0.5) * pitch, from = x(lo), to = Math.max(x(hi), from + 2);
    return {
      row: cy - thick / 2, cy, thick, tint: tintOf(first),
      from, to, low: x(low), high: Math.max(x(high), to),
    };
  });
  return { down: true, left, top, width, pitch, total, columns };
}

/** The same places in clip units, for the shader. */
function toClip(plan, vw, vh) {
  const X = (px) => (px / vw) * 2 - 1, Y = (px) => 1 - (px / vh) * 2;
  if (plan.down) return {
    down: true,
    plot: [X(plan.left + 0.5), Y(plan.top + plan.total), X(plan.left + plan.width), Y(plan.top)],
    cols: [18, 18 / COUNT],
    items: plan.columns.map((c) => ({
      x: Y(c.cy), half: c.thick / vh, tint: c.tint,
      bottom: X(c.from), top: X(c.to), low: X(c.low), high: X(c.high),
    })),
  };
  return {
    down: false,
    plot: [X(plan.left), Y(plan.base - 0.5), X(plan.left + plan.total), Y(plan.top)],
    cols: [18, 18 / COUNT],
    items: plan.columns.map((c) => ({
      x: X(c.cx), half: c.body / vw, tint: c.tint,
      bottom: Y(c.bottom), top: Y(c.top), low: Y(c.low), high: Y(c.high),
    })),
  };
}

/** Still version, on a high-DPI 2D canvas. */
function drawStill(canvas, plan) {
  const dpr = Math.min(globalThis.devicePixelRatio || 1, 2);
  if (plan.down) {
    const w = plan.width + 1, h = plan.total;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.dataset.cssW = w; canvas.dataset.cssH = h;
    const g = canvas.getContext('2d'), dx = -plan.left, dy = -plan.top;
    g.scale(dpr, dpr);
    g.fillStyle = '#2e2e2e';
    for (const r of [3, 7, 11, 15, 19]) g.fillRect(Math.round((plan.width * r) / 19), 0, 1, plan.total);
    g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, 1, plan.total);
    for (const c of plan.columns) {
      g.fillStyle = ['#6e6e6e', '#f2f2f2', '#fc5837'][c.tint];
      g.fillRect(c.low + dx, Math.round(c.cy + dy) - 0.75, c.high - c.low, 1.5);
      g.fillRect(c.from + dx, c.row + dy, c.to - c.from, c.thick);
    }
    return;
  }
  const w = plan.total + 1, h = plan.height + 1;
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  canvas.dataset.cssW = w; canvas.dataset.cssH = h;
  const g = canvas.getContext('2d'), dx = -plan.left, dy = -plan.top;
  g.scale(dpr, dpr);
  g.fillStyle = '#2e2e2e';
  for (const r of [3, 7, 11, 15, 19]) g.fillRect(0, Math.round(plan.height - (plan.height * r) / 19), plan.total, 1);
  g.fillStyle = '#7a7a7a'; g.fillRect(0, plan.height, plan.total + 1, 1);
  for (const c of plan.columns) {
    g.fillStyle = ['#6e6e6e', '#f2f2f2', '#fc5837'][c.tint];
    g.fillRect(Math.round(c.cx + dx) - 0.75, c.high + dy, 1.5, c.low - c.high);
    g.fillRect(c.x + dx, c.top + dy, c.body, c.bottom - c.top);
  }
}
return { COUNT, SPAN_DAYS, barOf, layout, layoutDown, toClip, drawStill };
})();

// ---- js/mark.js
$parts["mark.js"] = (() => {
// The logo of assets/brand/logo-white.svg, for the scene, which bends it.
const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 190.97624 34.164425" xmlns:c2pa="http://c2pa.org/manifest"><g transform="translate(-10.759053,-132.19091)"><g transform="matrix(0.3156632,0,0,0.315461,10.759053,132.22246)"><g><path fill="#ffffff" transform="translate(409.3,73.7)" d="m 0,33.9 v -3.8 c 0,-0.8 0,-1.6 0.1,-2.3 0.1,-0.7 0.2,-1.5 0.5,-2.4 0.3,-0.9 0.6,-1.8 1.1,-2.5 0.5,-0.7 1.2,-1.6 2.1,-2.4 0.9,-0.9 2,-1.6 3.2,-2.3 1.2,-0.7 2.8,-1.4 4.6,-2 1.9,-0.6 4,-1.2 6.3,-1.6 L 26.4,13 c 2.3,-0.4 3.7,-0.8 4.4,-1.2 0.7,-0.4 1,-0.9 1,-1.6 C 31.8,9.7 31.6,9.3 31.2,8.9 30.8,8.6 29.9,8.3 28.5,8 27.1,7.7 25.1,7.6 22.6,7.6 c -2.2,0 -4,0.2 -5.4,0.5 -1.4,0.3 -2.5,0.7 -3.1,1.3 -0.6,0.6 -1,1 -1.3,1.5 -0.2,0.4 -0.3,0.9 -0.4,1.5 H 0.5 V 12 C 0.5,11 0.6,10.1 0.8,9.3 1,8.4 1.5,7.4 2.3,6.2 3.1,5 4.2,4 5.6,3.1 7,2.2 9,1.5 11.7,0.9 14.4,0.3 17.5,0 21.1,0 h 2 c 3.3,0 6.2,0.2 8.7,0.6 2.5,0.4 4.5,0.9 6,1.5 1.5,0.6 2.7,1.4 3.6,2.3 0.9,0.9 1.5,1.8 1.900,2.8 0.3,0.9 0.5,2 0.5,3.1 v 0.1 c 0,1.4 -0.2,2.5 -0.5,3.5 -0.4,0.9 -1,1.9 -2,2.7 -1,0.9 -2.4,1.6 -4.3,2.2 -1.9,0.6 -4.3,1.1 -7.2,1.6 l -10,1.5 c -6.4,1.1 -9.6,2.5 -9.6,4.2 H 33.3 V 21.8 H 44.5 V 34 Z"/><path fill="#ffffff" transform="translate(458.2,73.3)" d="m 50.3,17.5 c 0,1.4 -0.1,2.7 -0.4,3.9 -0.3,1.3 -0.9,2.7 -2,4.3 -1,1.6 -2.4,2.9 -4,4.1 -1.700,1.1 -4,2.1 -7.1,2.9 -3,0.8 -6.6,1.2 -10.6,1.2 h -2.1 c -4,0 -7.6,-0.4 -10.6,-1.2 -3,-0.8 -5.4,-1.8 -7,-2.9 -1.7,-1.1 -3,-2.5 -4,-4.1 -1,-1.6 -1.7,-3 -2,-4.3 C 0.2,20.1 0,18.8 0,17.5 V 16.2 C 0,14.8 0.2,13.5 0.5,12.3 0.8,11 1.5,9.6 2.5,8 3.5,6.4 4.9,5.1 6.5,4 8.2,2.9 10.5,1.9 13.5,1.2 16.5,0.4 20.1,0 24.1,0 h 2.1 c 4,0 7.6,0.4 10.6,1.2 3,0.8 5.4,1.7 7.1,2.8 1.7,1.1 3,2.5 4,4 1,1.6 1.7,3 2,4.3 0.3,1.3 0.4,2.6 0.4,3.9 z m -11.7,-1 c 0,-1 -0.2,-2 -0.6,-2.9 C 37.6,12.7 36.9,11.8 36,10.9 35.1,10 33.7,9.3 31.8,8.8 29.9,8.3 27.7,8 25.1,8 23,8 21.1,8.2 19.4,8.6 17.8,9 16.5,9.4 15.5,10 c -1,0.6 -1.7,1.2 -2.4,2 -0.6,0.8 -1,1.5 -1.2,2.3 -0.2,0.7 -0.3,1.5 -0.3,2.3 v 0.5 c 0,1 0.2,2 0.6,3 0.4,1 1.1,1.9 2,2.8 0.9,0.9 2.3,1.7 4.2,2.2 1.9,0.5 4.1,0.8 6.7,0.8 2.6,0 4.8,-0.3 6.7,-0.8 1.9,-0.5 3.2,-1.3 4.2,-2.2 1,-0.9 1.6,-1.8 2,-2.8 0.4,-0.9 0.6,-1.9 0.6,-3 z"/><path fill="#ffffff" transform="translate(512.3,73.7)" d="m 0,33.9 v -3.8 c 0,-0.8 0,-1.6 0.1,-2.3 0.1,-0.7 0.2,-1.5 0.5,-2.4 0.3,-0.9 0.6,-1.8 1.1,-2.5 0.5,-0.7 1.2,-1.6 2.1,-2.4 0.9,-0.9 2,-1.6 3.2,-2.3 1.2,-0.7 2.8,-1.4 4.6,-2 1.9,-0.6 4,-1.2 6.3,-1.6 L 26.4,13 c 2.3,-0.4 3.7,-0.8 4.4,-1.2 0.7,-0.4 1,-0.9 1,-1.6 C 31.8,9.7 31.6,9.3 31.2,8.9 30.8,8.6 29.9,8.3 28.5,8 27.1,7.7 25.1,7.6 22.6,7.6 c -2.2,0 -4,0.2 -5.4,0.5 -1.4,0.3 -2.5,0.7 -3.1,1.3 -0.6,0.6 -1,1 -1.2,1.5 -0.2,0.4 -0.3,0.9 -0.4,1.5 H 0.6 V 12 C 0.6,11 0.7,10.1 0.9,9.3 1.1,8.4 1.6,7.4 2.4,6.2 3.2,5 4.3,4 5.7,3.1 7.1,2.2 9.1,1.5 11.8,0.9 14.5,0.3 17.6,0 21.2,0 h 2 c 3.3,0 6.2,0.2 8.7,0.6 2.5,0.4 4.5,0.9 6,1.5 1.5,0.6 2.7,1.4 3.6,2.3 0.9,0.9 1.5,1.8 1.9,2.8 0.3,0.9 0.5,2 0.5,3.1 v 0.1 c 0,1.4 -0.2,2.5 -0.5,3.5 -0.4,0.9 -1,1.9 -2,2.7 -1,0.9 -2.4,1.6 -4.3,2.2 -1.9,0.6 -4.3,1.1 -7.2,1.6 l -10,1.5 c -6.4,1.1 -9.6,2.5 -9.6,4.2 H 33.4 V 21.8 H 44.6 V 34 Z"/><path fill="#ffffff" transform="translate(0,73.4)" d="m 0,0 h 11.1 v 13.5 c 3.4,-3.1 7.8,-4.7 13.2,-4.7 h 0.3 c 4.3,0 7.6,0.9 9.8,2.8 2.2,1.9 3.3,4.1 3.3,6.8 V 33.9 H 26.5 V 21.8 c 0,-1.9 -0.6,-3.5 -1.8,-4.5 -1.2,-1.1 -3,-1.6 -5.4,-1.6 -2.5,0 -4.5,0.6 -6,1.8 -1.5,1.2 -2.2,2.8 -2.2,4.8 V 33.9 H 0 Z"/><path fill="#ffffff" transform="translate(42.1,81.8)" d="M 36.7,19.1 V 26 h -8.5 c -2.3,0 -3.6,-1.2 -4,-3.5 -0.8,1 -2.1,1.9 -4,2.7 -1.9,0.8 -4.5,1.2 -7.7,1.2 H 11.9 C 7.9,26.4 4.9,25.6 3,24.1 1.1,22.5 0.1,20.6 0.1,18.2 v -0.3 c 0,-2.3 0.8,-4.1 2.5,-5.3 1.6,-1.2 4.4,-2 8.2,-2.3 L 22.2,9.2 C 23.3,9.1 23.8,8.6 23.8,7.9 23.8,7.5 23.7,7.2 23.5,6.9 23.3,6.6 22.7,6.4 21.6,6.2 20.6,6 19.1,5.8 17.2,5.8 H 0 V 0 h 18.3 c 2.8,0 5.2,0.2 7.3,0.5 2,0.3 3.5,0.8 4.6,1.3 1.1,0.5 1.9,1.1 2.5,1.9 0.6,0.8 1,1.5 1.1,2.1 0.1,0.6 0.2,1.4 0.2,2.3 v 9.7 c 0,0.8 0.4,1.3 1.3,1.3 z m -12.9,-5.2 -10,1.5 c -1.4,0.2 -2.4,0.5 -3,0.8 C 10.2,16.5 10,17 10,17.7 v 0 c 0,0.8 0.4,1.5 1.1,2 0.7,0.6 1.9,0.8 3.5,0.8 2.7,0 4.9,-0.6 6.6,-1.8 1.7,-1.2 2.6,-2.6 2.6,-4.2 z"/><path fill="#ffffff" transform="translate(82.8,81.6)" d="M 18.6,26 C 15.7,26 13.1,25.7 10.8,25.2 8.5,24.7 6.7,24 5.4,23.1 4.1,22.3 3,21.3 2.1,20.1 1.2,18.9 0.7,17.8 0.4,16.7 0.1,15.6 0,14.5 0,13.3 V 12.4 C 0,11.2 0.1,10.1 0.4,9 0.7,7.9 1.3,6.8 2.1,5.7 2.9,4.6 4,3.6 5.4,2.8 6.7,2 8.5,1.3 10.8,0.8 13.1,0.3 15.6,0 18.6,0 h 2.8 c 3.2,0 6,0.3 8.4,0.8 2.4,0.5 4.2,1.2 5.5,2 1.3,0.8 2.3,1.7 3.1,2.7 0.8,1 1.3,2 1.5,2.8 0.2,0.8 0.3,1.6 0.3,2.4 v 0.1 H 28.8 C 28,7.8 25.1,6.4 19.9,6.4 h -0.1 c -3,0 -5.1,0.6 -6.5,1.7 -1.3,1.1 -2,2.6 -2,4.4 v 0.3 c 0,1.9 0.7,3.4 2,4.7 1.3,1.3 3.5,1.9 6.5,1.9 h 0.1 c 5.1,0 8.1,-1.5 8.9,-4.5 H 40.2 V 15 c 0,0.9 -0.1,1.7 -0.3,2.5 -0.2,0.8 -0.7,1.7 -1.4,2.8 -0.8,1.1 -1.8,2 -3.1,2.8 -1.3,0.8 -3.1,1.4 -5.5,2 -2.4,0.6 -5.3,0.8 -8.5,0.8 z"/><path fill="#ffffff" transform="translate(128.4,73.4)" d="M 0,0 H 11.1 V 19.2 L 21.9,9.4 h 12.3 l -12.6,11 14.2,13.5 h -13 L 11.1,22.6 V 33.9 H 0 Z"/><path fill="#ffffff" transform="translate(166.1,81.8)" d="M 36.6,19.1 V 26 h -8.5 c -2.3,0 -3.6,-1.2 -4,-3.5 -0.8,1 -2.1,1.9 -4,2.7 -1.9,0.8 -4.5,1.2 -7.7,1.2 h -0.6 c -4,0 -7,-0.8 -8.9,-2.3 C 1,22.5 0,20.6 0,18.2 v -0.3 c 0,-2.3 0.8,-4.1 2.5,-5.3 1.6,-1.2 4.4,-2 8.2,-2.3 L 22.3,9.2 C 23.4,9.1 23.9,8.6 23.9,7.9 23.9,7.5 23.8,7.2 23.6,6.9 23.4,6.6 22.8,6.4 21.7,6.2 20.7,6 19.2,5.8 17.3,5.8 H 0.1 V 0 h 18.3 c 2.8,0 5.2,0.2 7.3,0.5 2,0.3 3.5,0.8 4.6,1.3 1.1,0.5 1.9,1.1 2.5,1.9 0.6,0.8 1,1.5 1.1,2.1 0.1,0.6 0.2,1.4 0.2,2.3 v 9.7 c 0,0.8 0.4,1.3 1.3,1.3 z m -12.8,-5.2 -10,1.5 c -1.4,0.2 -2.4,0.5 -3,0.8 C 10.2,16.5 10,17 10,17.7 v 0 c 0,0.8 0.4,1.5 1.1,2 0.7,0.6 1.9,0.8 3.5,0.8 2.7,0 4.9,-0.6 6.6,-1.8 1.7,-1.2 2.6,-2.6 2.6,-4.2 z"/><path fill="#ffffff" transform="translate(206.7,75.4)" d="M 5.2,24.8 V 14 H 0 V 7.2 H 5.2 V 0 h 10.9 v 7.2 h 5.3 V 14 h -5.3 v 8.9 c 0,0.7 0.1,1.3 0.4,1.6 0.3,0.3 0.9,0.5 1.8,0.5 h 3 v 6.8 h -9.6 c -4.3,0 -6.5,-2.3 -6.5,-7 z"/><path fill="#ffffff" transform="translate(233.5,73.4)" d="M 0.1,0 H 11.2 V 13.5 C 14.6,10.4 19,8.8 24.4,8.8 h 0.3 c 4.3,0 7.6,0.9 9.8,2.8 2.2,1.9 3.3,4.1 3.3,6.8 V 33.9 H 26.5 V 21.8 c 0,-1.9 -0.6,-3.5 -1.8,-4.5 -1.2,-1.1 -3,-1.6 -5.4,-1.6 -2.5,0 -4.5,0.6 -6,1.8 -1.5,1.2 -2.2,2.8 -2.2,4.8 V 33.9 H 0 Z"/><path fill="#fc5837" transform="translate(322.1,82.1)" d="M 11,0.5 V 4.7 C 14.4,1.5 18.9,0 24.3,0 h 0.3 c 4.3,0 7.6,0.9 9.8,2.8 2.2,1.9 3.3,4.1 3.3,6.8 V 25.1 H 26.5 V 13 c 0,-1.9 -0.6,-3.5 -1.8,-4.5 -1.2,-1.1 -3,-1.6 -5.4,-1.6 -2.5,0 -4.5,0.6 -6,1.8 -1.5,1.2 -2.2,2.8 -2.2,4.8 V 25.1 H 0 V 0.5 Z"/><path fill="#ffffff" transform="translate(75.9,1)" d="m 0,15.5 v 10.8 4.9 10.7 13.9 H 14 15.5 44.1 50 V 42 41.9 H 15.5 V 0 H 0 Z"/><path fill="#ffffff" transform="translate(477.4,0.9)" d="M 65.4,13.9 C 64.5,11.9 63.1,10 61.3,8.4 59.5,6.8 57.4,5.3 54.9,4 52.4,2.7 49.3,1.7 45.5,1 41.8,0.3 37.6,0 32.9,0 V 0 H 0 v 13.1 10.8 31.8 0.2 h 33 c 5.6,0 10.5,-0.6 14.8,-1.7 4.3,-1.2 7.7,-2.6 10.2,-4.4 2.5,-1.8 4.5,-3.9 6.1,-6.4 1.6,-2.5 2.6,-4.9 3.2,-7.3 0.5,-2.3 0.8,-4.8 0.8,-7.5 V 28.5 26.3 26.2 C 68.1,24 67.9,21.8 67.5,19.9 67,18 66.3,16 65.4,13.9 Z M 15.6,13.1 h 16.2 c 13.3,0 20,4.8 20,14.4 v 0.4 c 0,9.6 -6.7,14.4 -20,14.4 H 15.6 Z"/><path fill="#ffffff" transform="translate(203.9,-0.1)" d="M 70.4,17.9 C 69.8,16 69,14.2 68,12.6 67,11 65.6,9.4 63.8,7.8 62,6.2 59.9,4.8 57.6,3.7 55.2,2.6 52.3,1.7 48.8,1 45.3,0.3 41.4,0 37.1,0 H 35 C 30.7,0 26.8,0.3 23.2,1 19.6,1.7 16.7,2.6 14.3,3.7 11.9,4.8 9.8,6.2 8.1,7.8 6.3,9.4 4.9,11 3.9,12.6 2.9,14.2 2.1,16 1.5,17.9 0.9,19.8 0.5,21.5 0.3,23 0.1,24.5 0,26 0,27.7 v 0 0 2.3 c 0,1.6 0.1,3.2 0.3,4.7 0.2,1.5 0.6,3.2 1.2,5.1 0.6,1.9 1.4,3.7 2.4,5.3 1,1.6 2.4,3.3 4.2,4.9 1.8,1.6 3.9,3 6.2,4.1 2.4,1.1 5.3,2 8.9,2.7 3.6,0.7 7.5,1.1 11.8,1.1 h 2.1 c 4.3,0 8.2,-0.4 11.8,-1.1 3.5,-0.7 6.5,-1.6 8.8,-2.7 2.4,-1.1 4.4,-2.5 6.2,-4.1 1.8,-1.6 3.2,-3.3 4.2,-4.9 1,-1.6 1.8,-3.4 2.4,-5.3 0.6,-1.9 1,-3.6 1.2,-5.1 C 71.9,33.2 72,31.6 72,30 v 0 -2.2 0 C 72,26.1 71.9,24.6 71.7,23.1 71.4,21.5 71,19.8 70.4,17.9 Z M 47.7,15.7 v 0 c 0.7,0.3 1.4,0.7 2.1,1.2 1.7,1.2 2.8,2.5 3.5,3.5 0.6,0.8 1.3,2.2 1.8,3.9 0.4,1.4 0.5,2.6 0.5,3.6 0,0.1 0,0.3 0,0.4 v 0 0 1 c 0,1.8 -0.3,3.5 -0.8,5.1 -0.6,1.6 -1.5,3.2 -2.9,4.8 -1.4,1.6 -3.5,2.8 -6.2,3.8 -2.4,0.8 -5.3,1.3 -8.7,1.4 -0.5,0 -1.3,0 -1.6,0 C 31.8,44.3 28.7,43.9 26.1,43 23.3,42 21.2,40.8 19.9,39.2 18.6,37.6 17.6,36 17.1,34.4 16.5,32.8 16.3,31.1 16.3,29.3 v -0.9 c 0,-0.3 0,-0.6 0,-0.8 0.1,-4.1 1.7,-6.6 2.4,-7.6 0,0 3.8,-5.1 13.4,-6.1 1.4,-0.1 3,-0.2 3,-0.2 0.3,0 1.2,0 1.8,0 v 0 c 0.1,0 0.2,0 0.3,0 2.6,0.1 4.8,0.4 6.8,0.9 1.4,0.3 2.5,0.6 3.7,1.1 z"/><path fill="#ffffff" transform="translate(128.5)" d="m 34.8,36.1 h 19.4 v 0.1 c 0,0.3 -0.2,0.8 -0.6,1.4 -0.4,0.6 -1,1.3 -2,2.1 -1,0.8 -2.1,1.5 -3.5,2.1 -1.4,0.6 -3.2,1.2 -5.5,1.6 -2.3,0.4 -4.8,0.7 -7.6,0.7 -6.3,0 -11,-1.5 -14.1,-4.4 -3.1,-2.9 -4.6,-6.5 -4.6,-10.6 v -0.8 c 0,-10 6.3,-15.1 18.8,-15.1 10.1,0 16,2.6 17.6,7.9 H 69.2 V 21 c 0,-1.7 -0.3,-3.5 -0.8,-5.1 C 67.9,14.2 66.9,12.4 65.5,10.4 64,8.4 62.2,6.6 59.9,5.2 57.6,3.7 54.5,2.5 50.4,1.5 46.4,0.5 41.7,0 36.4,0 H 33.5 C 28,0 23.2,0.6 19.1,1.9 15,3.1 11.7,4.7 9.4,6.6 7,8.5 5.1,10.7 3.6,13.3 2.1,15.9 1.1,18.3 0.7,20.6 0.2,22.9 0,25.2 0,27.7 v 2.1 c 0,2.4 0.3,4.9 0.8,7.2 0.6,2.4 1.6,4.8 3.1,7.4 1.5,2.6 3.4,4.8 5.8,6.7 2.4,1.9 5.6,3.5 9.5,4.8 4,1.2 8.6,1.9 13.7,1.9 h 1.4 c 10.9,0 18.8,-3.2 23.8,-9.7 0.1,3.7 0.1,8.7 0.1,8.7 H 69.4 V 25.5 H 34.5 v 10.6 z"/><path fill="#ffffff" transform="translate(280.2,1.8)" d="m 0,12.5 c 7,0 14,0 20.9,0 0,14.2 0,28.3 0.1,42.5 h 15.4 c 0,-14.2 0,-28.3 0,-42.5 7,0 14,0 21.1,0 0,-4.2 0,-8.3 0,-12.5 H 0 c 0,4.2 0,8.4 0,12.5 z"/><path fill="#ffffff" transform="translate(401.5,1.5)" d="m 33.3,12.4 h 4.9 l 8.5,20.3 5.2,12.4 4.3,10.1 H 71.4 L 47.3,0 H 24.2 L 0,55.2 H 15.3 L 19.5,45.1 H 30 L 35.2,32.7 H 24.7 Z"/><path fill="#ffffff" transform="translate(342,1.8)" d="M 47.5,27.2 C 53,25 55.8,21 55.8,15.2 v 0 0 -0.9 C 55.8,5.4 50.1,0.7 38.6,0.1 37.8,0.1 37,0 36.2,0 H 0 V 12.5 23.3 55 55 h 14.1 v 0 -19.5 h 18.4 c 3.4,0 5.8,0.8 7.3,2.3 1.4,1.5 2.1,4 2.1,7.4 V 55 55 H 56 v 0 -15.1 0 C 56,36.6 55.2,33.8 53.6,31.7 52.1,29.6 50,28.1 47.5,27.2 Z M 14.1,12.6 v 0 h 21.3 c 1.9,0 3.4,0.5 4.3,1.5 0.9,1 1.4,2.3 1.4,3.8 V 18 c 0,1.6 -0.5,2.9 -1.4,3.9 -0.9,1 -2.4,1.5 -4.3,1.5 H 14.1 Z"/><path fill="#ffffff" transform="translate(551.9,0.8)" d="M 31.2,12.7 H 39 53.1 V 0 H 39 31.2 0 V 56 H 53.1 V 43 H 15.4 v -9.2 c 8.8,0 17.6,0 26.4,0 V 21 C 33,21 24.2,21 15.4,21 v -8.3 c 0,0 15.8,0 15.8,0 z"/><g><path fill="#fc5837" transform="translate(276,81.7)" d="m 26.5,0.1 c -0.1,0 -0.1,0 0,0 -0.3,0 -0.7,0 -1,-0.1 v 0 0 c -0.1,0 -0.1,0 -0.2,0 v 6.9 c 0,0 0,0 0.1,0 v 0 c 1.2,0.3 2.1,0.7 2.9,1.3 1.5,1.2 2.2,2.7 2.2,4.4 v 0.2 c 0,1.7 -0.7,3.2 -2.2,4.5 -1.5,1.2 -4,1.9 -7.4,1.9 -0.9,0 -1.7,0 -2.4,-0.1 -2.2,-0.2 -3.9,-0.8 -5,-1.8 -1.5,-1.2 -2.2,-2.7 -2.2,-4.5 v -0.2 c 0,-1.8 0.7,-3.3 2.2,-4.4 0.3,-0.3 0.8,-0.5 1.2,-0.7 h 0.1 C 14.9,7.4 15.1,7.4 15.2,7.3 15.3,7.2 15.5,7.2 15.6,7.1 15.7,7.1 15.8,7 15.9,7 16,7 16.2,6.9 16.3,6.9 V 0 c -0.3,0 -0.6,0 -0.9,0.1 -0.1,0 -0.2,0 -0.3,0 -0.4,0 -0.8,0.1 -1.2,0.1 -0.1,0 -0.2,0 -0.3,0 -0.3,0 -0.5,0.1 -0.8,0.1 -0.2,0 -0.3,0.1 -0.5,0.1 -0.2,0 -0.5,0.1 -0.7,0.1 -0.1,0 -0.3,0 -0.4,0.1 C 8.9,1.1 7,1.8 5.7,2.6 4.3,3.4 3.2,4.4 2.3,5.5 1.4,6.6 0.8,7.7 0.5,8.8 0.2,9.9 0,11.1 0,12.3 v 0.8 c 0,1.2 0.2,2.4 0.5,3.5 0.3,1.1 0.9,2.2 1.8,3.4 0.9,1.2 2,2.1 3.4,3 1.4,0.8 3.2,1.5 5.5,2 1.2,0.3 2.4,0.5 3.7,0.6 0.3,0 0.6,0.1 0.9,0.1 0,0 0,0 0.1,0 1,0.1 2.1,0.1 3.2,0.1 h 3.5 c 12.8,0 19.2,-4.2 19.2,-12.7 V 12.3 C 41.7,5 36.6,0.9 26.5,0.1 Z"/><path fill="#fc5837" transform="translate(294.4,75.8)" d="m 4.8,11.6 c 0,-5.5 0,-8.7 0,-8.7 v 0 0 0 0 0 C 4.1,1.9 3.3,1 2.6,0.1 2.6,0.1 2.5,0 2.4,0 V 0 0 C 2.3,0 2.2,0.1 2.2,0.1 1.5,1 0.6,1.9 0,2.9 v 0 0 0 0 0 c 0,0 0,3.2 0,8.7 v 0 5.9 h 5 z"/></g></g><path fill="#ffffff" transform="translate(0,1.2)" d="M 0,55.2 H 15.2 L 19.5,45.1 H 29.9 L 35.2,32.7 H 24.7 l 8.6,-20.3 h 4.8 l 8.6,20.3 h -0.1 l 5.3,12.4 4.3,10.1 H 71.4 L 47.2,0 h -23 z"/></g></g><g id="year-digit" fill="#fc5837"><path d="M 176.950,23.281 H 189.250 A 1.7,1.7 0 0 1 190.950,24.981 V 26.531 L 185.400,34.006 H 181.350 L 186.700,25.731 H 176.950 Z"/></g></svg>`;
return { MARK };
})();

// ---- js/main.js
$parts["main.js"] = (() => {
const { LAND: LAND, CELL: CELL } = $parts["landing.js"];
const { layout: layout, layoutDown: layoutDown, barOf: barOf, toClip: toClip, drawStill: drawStill, COUNT: COUNT, SPAN_DAYS: SPAN_DAYS } = $parts["calendar.js"];
const { MARK: MARK } = $parts["mark.js"];

const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const root = document.documentElement, clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---- opening scene ------------------------------------------------------ */
const track = $('[data-track]'), stage = $('[data-stage]'), host = $('[data-host]');
const intro = $('[data-intro]'), dates = $('[data-dates]'), plot = $('[data-plot]'), still = $('[data-still]');
// Screens of scroll: into the hole, funnel, landing, then the calendar stands for a moment.
const SETTLE = 1.05, HOLD = 0.35, LOGO = 190.97624 / 34.164425;
let FALL = 0.86, HAND = 1.1; // scroll lengths in screens. The fall is the original's; the hand-over to the funnel is longer, to be seen
let scene = null, screenH = 0;

const live = () => root.classList.contains('is-live');

/* The original scene's framing: how large the logo is, how far under the hole, for how wide a view.
   The date and the button hang under the logo; the view widens only if they would not fit. */
function frame(vw) {
  const compact = vw < 720, size = LAND.sizes[compact ? 'compact' : 'wide'], logoH = size.logo / LOGO, above = 0.19; // the disk over the hole
  const text = $('.intro__under', intro).offsetHeight, bar = $('.bar').offsetHeight, foot = compact ? 32 : 24, gap = clamp(screenH * 0.062, 28, 64);
  const room = screenH - bar - foot - gap - text;
  const unit = Math.min(screenH / 2 / 0.42, vw / (size.logo * 1.1), room / (above + size.top + logoH));
  const y = bar + (room - unit * (above + size.top + logoH)) * 0.5 + unit * above;
  LAND.frame = { unit, x: vw / 2, y, logo: size.logo, top: size.top };
  for (const [k, v] of Object.entries({ unit, hole: y, logo: size.logo * unit, top: y + size.top * unit, gap })) intro.style.setProperty(`--${k}`, `${v}px`);
}

let levels = 19; // the lines of the chart's paper: the rings of the scene's funnel, known once it has drawn
function measure() {
  const vw = root.clientWidth, dpr = devicePixelRatio || 1;
  // Kept on :root for the sections below the opening scene (podium, tier rules, nav underline).
  const cell = Math.max(1, Math.round(Math.min(Math.max(vw / 331, 3), 7) * dpr)) / dpr;
  root.style.setProperty('--cell', `${cell}px`);
  CELL.size = cell;
  screenH = intro.clientHeight;
  [FALL, HAND] = vw < 720 ? [0.7, 0.85] : [0.86, 1.1];
  root.style.setProperty('--screens', 1 + FALL + HAND + SETTLE + HOLD);
  frame(vw);

  const box = plot.getBoundingClientRect(), from = (live() ? stage : plot).getBoundingClientRect();
  const down = matchMedia('(max-width: 45rem)').matches; // phones: time runs down the screen
  levels = live() ? LAND.ringMax : 19;
  const dx = box.left - from.left, dy = box.top - from.top;
  const plan = (down ? layoutDown : layout)({ left: dx, top: dy, width: box.width, height: box.height });
  if (down) {
    // every date stands beside its own bar; "Today" goes on the side of the bar that is empty
    const y = (c) => c.cy - dy;
    for (let i = 0; i < COUNT; i++) {
      const g = barOf(i), c = plan.columns[g], flip = g >= plan.columns.length / 2;
      dates.style.setProperty(`--c${i}`, `${(flip ? c.low - 4 : c.high + 4) - dx}px`);
      dates.style.setProperty(`--h${i}`, `${y(c)}px`);
      dates.style.setProperty(`--f${i}`, flip ? 1 : 0);
    }
    for (const li of dates.querySelectorAll('.calls li')) {
      const bar = plan.columns[barOf(Math.floor(parseFloat(li.style.getPropertyValue('--t')) * COUNT))];
      li.style.setProperty('--y', `${y(bar)}px`);
    }
    dates.style.setProperty('--total', `${plan.top + plan.total - dy}px`);
  } else {
    const middle = (c) => c.cx - dx;
    plan.columns.forEach((c, i) => {
      // the "Today" label (60 px wide) stands above every candle it would cover, on a stem down to its own
      const label = Math.max(30, middle(c));
      const top = Math.min(c.high, ...plan.columns.filter((o) => Math.abs(middle(o) - label) < 30 + o.body / 2).map((o) => o.high));
      dates.style.setProperty(`--c${i}`, `${middle(c)}px`);
      dates.style.setProperty(`--h${i}`, `${top - 4 - dy}px`);
      dates.style.setProperty(`--stem${i}`, `${c.high - top + 4}px`);
    });
    // the plot's left edge and width: the months and the dates under it are placed along these
    dates.style.setProperty('--x0', `${plan.left - dx}px`);
    dates.style.setProperty('--w', `${plan.total}px`);
  }
  if (live()) Object.assign(LAND, toClip(plan, host.clientWidth || vw, host.clientHeight || screenH));
  else {
    drawStill(still, plan);
    still.style.marginTop = `${plan.top - dy}px`;
    still.style.width = `${still.dataset.cssW}px`; still.style.height = `${still.dataset.cssH}px`;
  }
}

function follow() {
  if (!live()) return;
  if (LAND.ringMax !== levels) measure();
  const y = -track.getBoundingClientRect().top / screenH;
  const fall = clamp(y / FALL), hand = clamp((y - FALL) / HAND), land = clamp((y - FALL - HAND) / SETTLE);
  LAND.target = land;
  scene?.hero.setScroll(fall, { handoff: hand, handoffScreens: HAND, fallScreens: FALL });
  // The lines under the logo stand on its plane: they grow and go with it.
  const out = clamp((fall - 0.3) / 0.3), shown = clamp((land - 0.62) / 0.3), { y: hole } = LAND.frame;
  intro.style.setProperty('--grow', 46 / (30 * 0.35 ** fall + 16)); intro.style.setProperty('--sink', `${(screenH / 2 - hole) * (1 - LAND.liftAt(fall))}px`);
  intro.style.opacity = 1 - out * out * (3 - 2 * out); intro.inert = fall > 0.3;
  dates.style.opacity = shown;
}

function goStill() {
  scene?.destroy(); scene = null;
  root.classList.remove('is-live', 'has-scene');
  intro.style.opacity = dates.style.opacity = ''; intro.inert = false;
  measure();
}

/* The first frames are slow, while the browser prepares the scene. */
const smooth = () => new Promise((done) => {
  const end = performance.now() + 6000; let last = performance.now(), good = 0;
  requestAnimationFrame(function tick(t) {
    good = t - last < 50 ? good + 1 : 0; last = t;
    if (good > 5 || t > end) done(); else requestAnimationFrame(tick);
  });
});

async function open() {
  measure();
  if (!live()) return;
  try {
    const { t: mountHero } = $parts["black-hole.js"];
    scene = mountHero(host, {
      reducedMotion: false, allowSoftware: true, expose: true, wordmarkSvg: MARK,
      params: {
        // Višen's original algotrade-web-2027 defaults for look, camera, lens, intro, pointer and fall.
        sublines: false, nebula: 0, dust: 0, // no orange haze behind the hole
        // less beaming than the original (0.55): the side of the disk that turns towards us is only a little
        // brighter and whiter than the other. Heat and gain make up for the light it added (1 and 2.4).
        doppler: 0.3, diskHeat: 1.1, diskGain: 2.8,
      },
    });
    const { ok } = await scene.hero.ready;
    if (!ok) return goStill();
    await smooth();
    // The intro plays from black. Where the scene takes long to get ready, its still is there first (css) and
    // fades out. The original drops the intro then; here it always plays, as it is what bends the logo.
    if (scrollY > screenH * 0.2) scene.hero.skipIntro(); else scene.hero.playIntro();
    intro.style.setProperty('--shown', getComputedStyle(document.querySelector('.intro h1 img')).opacity);
    root.classList.add('has-scene');
  } catch (e) { console.warn('[scene] still version', e); goStill(); }
}

addEventListener('scroll', follow, { passive: true });
new ResizeObserver(() => { measure(); scene?.hero.resize(); follow(); }).observe(stage);
calm.addEventListener('change', () => { if (calm.matches && live()) goStill(); });
document.fonts?.ready.then(() => { measure(); scene?.hero.resize(); follow(); });
open().then(follow);

/* ---- links into the page -------------------------------------------------- */
const toDates = () => scrollTo({ top: track.offsetTop + (FALL + HAND + SETTLE + 0.1) * screenH });
if (location.hash === '#dates' && live()) addEventListener('load', toDates);
$$('a[href="#dates"]').forEach((a) => a.addEventListener('click', (e) => {
  if (!live()) return;
  e.preventDefault();
  toDates();
  dates.focus({ preventScroll: true });
  history.replaceState(null, '', '#dates');
}));

const menu = $('[data-menu]');
menu.addEventListener('click', (e) => { if (e.target.closest('nav a')) menu.open = false; });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; $('summary', menu).focus(); } });

/* ---- applications: what the main button does today ------------------------- */
const OPENS = new Date('2027-01-11T00:00:00+01:00'), CLOSES = new Date('2027-03-02T00:00:00+01:00');
const APPLY_URL = ''; // put the application form here before 11 January
// MAILING LIST: not connected yet. Put the list's sign-up address here (a form that takes a field called "email"),
// or replace join() below with the service's own call. While it is empty the form only shows its confirmation.
const LIST_URL = '';
// ?today=2027-03-10 shows the page as it will be on that day
const asked = new URLSearchParams(location.search).get('today');
const now = /^\d{4}-\d\d-\d\d$/.test(asked) ? new Date(`${asked}T12:00:00+01:00`) : new Date(), state = now < OPENS ? 'soon' : now >= CLOSES ? 'closed' : APPLY_URL ? 'open' : 'wait';

const ICS = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AlgoTrade//2027//EN', 'BEGIN:VEVENT',
  'UID:applications-open-2027@algotrade.hr', 'DTSTAMP:20261225T000000Z',
  'DTSTART;VALUE=DATE:20270111', 'DTEND;VALUE=DATE:20270112',
  'SUMMARY:AlgoTrade 2027 applications open', 'URL:https://algotrade.hr',
  'DESCRIPTION:Apply at algotrade.hr. Applications close on 1 March 2027.',
  'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:AlgoTrade 2027 applications open', 'TRIGGER:PT9H', 'END:VALARM',
  'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');

const GCAL = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=AlgoTrade%202027%20applications%20open'
  + '&dates=20270111/20270112&details=Applications%20close%20on%201%20March%202027.';

$$('[data-apply-note]').forEach((el) => {
  el.hidden = false;
  el.textContent = { soon: 'Applications open on 11 January', wait: 'Applications open soon', open: 'Applications are open until 1 March', closed: 'Applications are closed' }[state];
});

/* Until there is a form to apply with, the button opens two choices beside itself: the mailing list, and the
   opening day in the calendar. What was chosen is confirmed in the same place. */
function join(email) {
  if (!LIST_URL) return Promise.resolve(false); // design only: nothing is sent anywhere yet
  return fetch(LIST_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams({ email }) }).then(() => true);
}
let openPanel = null;
function close(focus) {
  if (!openPanel) return;
  const { panel, button } = openPanel; openPanel = null;
  panel.hidden = true; button.setAttribute('aria-expanded', 'false');
  if (focus) button.focus();
}
for (const a of $$('[data-apply]')) {
  if (state === 'open') { a.textContent = 'Apply'; a.href = APPLY_URL; continue; }
  if (state === 'closed') { a.hidden = true; continue; }
  if (state === 'wait') a.textContent = a.closest('.bar') ? 'Get updates' : 'Tell me when applications open';
  const id = `remind-${a.closest('.bar') ? 'bar' : a.closest('.intro') ? 'intro' : 'end'}`;
  const panel = document.createElement('div');
  panel.className = 'remind__panel'; panel.id = id; panel.hidden = true;
  panel.innerHTML = `
    <form class="remind__list" novalidate>
      <label for="${id}-email">Email me when applications open</label>
      <div><input id="${id}-email" type="email" name="email" autocomplete="email" placeholder="name@university.edu" required>
      <button class="btn btn--small" type="submit">Join the list</button></div>
      <p class="remind__say" role="status" hidden></p>
    </form>
    ${state === 'soon' ? `<div class="remind__cal">
      <a class="link" data-ics download="algotrade-2027-applications-open.ics">Add 11 January to my calendar</a>
      <p class="remind__say" role="status" hidden></p>
    </div>` : ''}`;
  a.after(panel);
  a.setAttribute('role', 'button'); a.setAttribute('aria-expanded', 'false'); a.setAttribute('aria-controls', id);
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const mine = openPanel?.panel === panel;
    close();
    if (mine) return;
    panel.hidden = false; a.setAttribute('aria-expanded', 'true'); openPanel = { panel, button: a };
    $('input', panel).focus({ preventScroll: true });
  });
  const form = $('form', panel), said = $('.remind__say', form), input = $('input', form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    said.hidden = false;
    if (!input.validity.valid) { said.textContent = input.value ? 'That does not look like an email address.' : 'Write your email address first.'; input.focus(); return; }
    join(input.value).then((sent) => {
      form.classList.add('is-done');
      said.textContent = sent ? 'You are on the list. We will write to you when applications open.'
        : 'You are on the list. (Preview: the mailing list is not connected yet.)';
    }, () => { said.textContent = 'That did not go through. Try again, or write to info@algotrade.hr.'; });
  });
  const ics = $('[data-ics]', panel);
  if (ics) {
    ics.href = URL.createObjectURL(new Blob([ICS], { type: 'text/calendar' }));
    ics.addEventListener('click', () => {
      const say = $('.remind__cal .remind__say', panel);
      say.hidden = false;
      say.innerHTML = `Calendar file saved. No file? <a class="link" href="${GCAL}" target="_blank" rel="noopener">Add it to Google Calendar</a>`;
    });
  }
}
addEventListener('keydown', (e) => { if (e.key === 'Escape' && openPanel) close(true); });
addEventListener('pointerdown', (e) => { if (openPanel && !e.target.closest('.remind')) close(); });

// One reminder button at a time: the bar's steps aside while the first screen's own is in view.
const heroBtn = $('.intro [data-apply]'), barBtn = $('.bar [data-apply]');
function twin() {
  const r = heroBtn.getBoundingClientRect();
  root.classList.toggle('has-scrolled', scrollY > 8); // the word "Scroll" on the first screen goes once it is obeyed
  barBtn.classList.toggle('is-twin', !heroBtn.hidden && r.bottom > 0 && r.top < innerHeight && !intro.inert);
}
addEventListener('scroll', twin, { passive: true }); addEventListener('resize', twin); twin();

/* Days are counted in Zagreb time. */
const days = (to) => {
  const today = new Date(now.toLocaleDateString('en-CA', { timeZone: 'Europe/Zagreb' }));
  return Math.round((new Date(to) - today) / 864e5);
};
const until = state === 'soon' ? OPENS : CLOSES, counts = state === 'soon' || state === 'open', clock = $('[data-clock]'), started = Date.now();
$('[data-countdown]').textContent = { soon: 'Applications open in', wait: 'Applications open soon', open: 'Applications close in', closed: 'Applications are closed' }[state];
// The countdown's digits are drawn in pixels, five wide and seven high, like the vortex they stand beside.
const DIGITS = ['01110100011001110101110011000101110', '00100011000010000100001000010001110', '01110100010000100010001000100011111',
  '11110000010000101110000010000111110', '00010001100101010010111110001000010', '11111100001111000001000011000101110',
  '00110010001000011110100011000101110', '11111000010001000100010000100001000', '01110100011000101110100011000101110',
  '01110100011000101111000010001001100'];
function pixels(text) {
  let d = '';
  [...text].forEach((ch, n) => [...DIGITS[ch]].forEach((on, i) => { if (on === '1') d += `M${n * 6 + (i % 5)} ${Math.floor(i / 5)}h1v1h-1z`; }));
  return `<span>${text}</span><svg viewBox="0 0 ${text.length * 6 - 1} 7" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}"/></svg>`;
}
function count() {
  const s = Math.floor((until - now - (Date.now() - started)) / 1000);
  if (s < 0) { location.reload(); return; } // the button and the text change at that moment
  [['d', Math.floor(s / 86400)], ['h', Math.floor(s / 3600) % 24], ['m', Math.floor(s / 60) % 60], ['s', s % 60]].forEach(([k, n], i) => {
    const el = $(`[data-${k}]`, clock);
    el.innerHTML = pixels(i ? String(n).padStart(2, '0') : String(n));
    el.nextElementSibling.textContent = ['day', 'hour', 'minute', 'second'][i] + (n === 1 ? '' : 's');
  });
  setTimeout(count, 1000 - ((Date.now() - started) % 1000));
}
if (counts) { clock.hidden = false; count(); }

/* The candle we are in now. */
const since = -days('2027-01-11'), current = Math.floor((since * COUNT) / SPAN_DAYS);
if (since >= 0 && current < COUNT) {
  const tag = $('[data-today]');
  tag.style.setProperty('--today-x', `var(--c${current})`); tag.style.setProperty('--today-y', `var(--h${current})`); tag.style.setProperty('--stem', `var(--stem${current})`); tag.style.setProperty('--flip', `var(--f${current})`);
  tag.hidden = false;
}

/* ---- where we are, in the menu --------------------------------------------- */
const sections = $$('main > section'), links = $$('nav a[href^="#"]');
let here = null, queued = false;
function locate() {
  queued = false;
  const line = Math.min(innerHeight * 0.45, 300);
  let id = '';
  if (track.getBoundingClientRect().bottom > line) {
    if (live() ? LAND.target > 0.55 : dates.getBoundingClientRect().top < line) id = 'dates';
  } else if (scrollY + innerHeight > root.scrollHeight - 4) id = sections.at(-1).id;
  else id = sections.findLast((s) => s.getBoundingClientRect().top <= line)?.id ?? '';
  if (id === here) return;
  here = id;
  for (const a of links) {
    if (a.getAttribute('href') === `#${id}`) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(locate); } }, { passive: true });
locate();
})();

// ---- js/motion.js
$parts["motion.js"] = (() => {
/* Movement below the opening scene, after kioskconference.com: headings come up word by word,
   the photo strip runs by itself and can be dragged. Without this file, or with reduced motion, everything simply stands there. */
const all = (q, el = document) => [...el.querySelectorAll(q)];
const calmly = matchMedia('(prefers-reduced-motion: reduce)');

if (!calmly.matches && !/[?&]still\b/.test(location.search)) {
  const html = document.documentElement;
  for (const h of all('main > section h2')) {
    const words = h.textContent.trim().split(/\s+/);
    h.replaceChildren(...words.flatMap((w, i) => {
      const box = document.createElement('span'), word = document.createElement('span');
      box.className = 'word'; word.textContent = w; word.style.setProperty('--i', i); box.append(word);
      return i ? [' ', box] : [box];
    }));
    h.dataset.in = 'words';
  }
  for (const el of all('.prose > *, .place h3, .place p, .place .link, .partners__text > *, .tiers h3, .tiers h4, .questions details')) el.dataset.in = 'rise';
  for (const el of all('.rows > div')) el.dataset.in = 'row';
  for (const el of all('.tier li')) el.dataset.in = 'rise';
  for (const el of all('.podium')) el.dataset.in = 'podium';
  for (const el of all('[data-in]')) {
    const same = [...el.parentElement.children].filter((x) => x.dataset.in === el.dataset.in);
    if (el.dataset.in !== 'words') el.style.setProperty('--i', same.indexOf(el) % 7);
  }
  html.classList.add('moves');
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting, boundingClientRect: box } of entries) {
      if (!isIntersecting && box.top > 0) continue; // also what was jumped over
      target.style.setProperty('--h', `${target.offsetHeight}px`);
      target.classList.add('is-in'); seen.unobserve(target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  const early = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting || e.boundingClientRect.top <= 0) { e.target.classList.add('is-in'); early.unobserve(e.target); }
  }, { rootMargin: '0px 0px -3% 0px' }); // the podium is tall: it starts as soon as it shows
  all('[data-in]').forEach((el) => (el.dataset.in === 'podium' ? early : seen).observe(el));
  // Nothing may stay hidden from someone who tabs or prints.
  document.addEventListener('focusin', (e) => e.target.closest('[data-in]')?.classList.add('is-in'));
  addEventListener('beforeprint', () => all('[data-in]').forEach((el) => el.classList.add('is-in')));
  calmly.addEventListener('change', () => { if (calmly.matches) html.classList.remove('moves'); });

  /* The strip runs by itself. A mouse takes it and drags it along, and it runs on when let go.
     A finger, the keyboard or a sideways wheel scroll it the usual way, and then it stays put. */
  const strip = document.querySelector('.strip');
  if (strip) {
    const items = [...strip.children];
    for (const li of items) { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); strip.append(c); }
    strip.classList.add('strip--runs');
    const wrap = (x) => { const loop = strip.children[items.length].offsetLeft - strip.children[0].offsetLeft; return ((x % loop) + loop) % loop; };
    let last = 0, at = 0, held = null, taken = false, near = false;
    const stop = () => { taken = true; strip.classList.remove('strip--runs'); };
    const run = (t) => {
      if (taken || !near || calmly.matches) { last = 0; return; }
      if (last && !held) { at = wrap(at + Math.min(t - last, 50) * 0.045); strip.scrollLeft = at; }
      last = t; requestAnimationFrame(run);
    };
    strip.addEventListener('pointerdown', (e) => {
      if (taken) return;
      if (e.pointerType !== 'mouse') return stop();
      if (e.button) return;
      e.preventDefault(); strip.setPointerCapture(e.pointerId); strip.classList.add('is-held');
      held = { x: e.clientX, from: strip.scrollLeft };
    });
    strip.addEventListener('pointermove', (e) => { if (held) { at = wrap(held.from - (e.clientX - held.x)); strip.scrollLeft = at; } });
    for (const type of ['pointerup', 'pointercancel']) strip.addEventListener(type, () => { held = null; strip.classList.remove('is-held'); });
    for (const type of ['focus', 'keydown']) strip.addEventListener(type, stop);
    strip.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }, { passive: true });
    new IntersectionObserver(([e]) => { const was = near; near = e.isIntersecting; if (near && !was) { at = strip.scrollLeft; requestAnimationFrame(run); } }).observe(strip);
  }
}
})();

// ---- vendor/market-book.js
$parts["market-book.js"] = (() => {
var e=.01,t=1e4,n=9900;function r(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function i(e){let t=String(e),n=0x811c9dc5;for(let e=0;e<t.length;e++)n^=t.charCodeAt(e),n=Math.imul(n,16777619);return n>>>0}function a(t){return(Math.round(t)*e).toFixed(2)}function o(e,a=600){let o=r(i(e)),s={bid:new Float64Array(201),ask:new Float64Array(201)},c={bid:new Float64Array(201),ask:new Float64Array(201)},l={bid:0,ask:0},u=9998,d=10002,f=0,p=0,m=e=>-e*Math.log(1-o()),h=e=>{let t=Math.exp(-e),n=0,r=o();for(;r>t;)n++,r*=o();return n};function g(e){let t=s[e];if(e===`bid`){let e=u-n;for(;e>0&&t[e]===0;)e--;u=e+n}else{let e=d-n;for(;e<200&&t[e]===0;)e++;d=e+n}}function _(e,t,r,i){let a=t-n;a<0||a>=201||r<=0||(s[e][a]===0&&l[e]++,s[e][a]+=r,i&&(c[e][a]+=r),f+=r,e===`bid`&&t>u&&(u=t),e===`ask`&&t<d&&(d=t))}function v(e,t,r,i=!1){let a=t-n,o=s[e][a],p=Math.min(r,o);if(p<=0)return;let m=o-c[e][a],h=i?Math.min(p,c[e][a]):Math.max(0,p-m);s[e][a]=o-p,c[e][a]-=h,f-=p,s[e][a]===0&&(l[e]--,t===(e===`bid`?u:d)&&g(e))}let y=(e,t)=>s[e][t-n]??0,b=(e,t)=>c[e][t-n]??0;function x(){let e=o()<.5,n=o(),r=(u+d)/2,i=r+.4*(t-r),a,s,c,l=n<.085;l?(a=14+Math.floor(o()*66),s=100*(2+Math.floor(o()*4)),c=5):n<.505?(a=2+Math.floor(m(2.6)),s=5*(1+Math.floor(m(5))),c=1):(a=2+Math.floor(o()**.66*78),s=20*(1+Math.floor((3.5+a/12)*(.3+1.4*o()))),c=a>30?4:a>10?2:1);let f=e?`bid`:`ask`,p=e?-1:1,h=e?Math.ceil(i)-a:Math.floor(i)+a;if(c>1&&(h=e?Math.floor(h/c)*c:Math.ceil(h/c)*c),l)for(let e=0;e<3&&b(f,h)>0;e++)h+=p*c;h=e?Math.min(h,d-1):Math.max(h,u+1),_(f,h,s,l)}function S(){let e=o()<.5?`bid`:`ask`,t=Math.floor(o()*96),r=o()<.35,i=.35+.65*o(),a=e===`bid`?u-t:d+t,f=a-n;if(f<0||f>=201)return;let p=s[e][f];if(p===0)return;let m=c[e][f],h=p-m,g=r&&m>0?m:Math.ceil(h*i/5)*5;g>=p&&l[e]<=1||v(e,a,Math.min(g,r?m:h),r)}function C(e,t){let r=e===`buy`?`ask`:`bid`,i=Math.max(0,Math.floor(t)),a=0,o=0;for(;i>0&&l[r]>1;){let e=r===`ask`?d:u,t=s[r][e-n],c=Math.min(i,t);v(r,e,c),i-=c,a+=c*e,c===t&&o++}let c=Math.max(0,Math.floor(t))-i;return{side:e,requested:t,filled:c,levels:o,average:c>0?a/c:null}}function w(){for(let e=h(2.5);e>0;e--)x();for(let e=h(5.5);e>0;e--)S();if(o()<.085){let e=(u+d)/2-t;C(o()<Math.min(.9,Math.max(.1,.5-.07*e))?`buy`:`sell`,20*(1+Math.floor(m(5))))}p++}function T(e){let t=[],r=s[e],i=e===`bid`?-1:1,a=0,o=0;for(let s=(e===`bid`?u:d)-n;s>=0&&s<201;s+=i){let i=r[s];if(i===0)continue;let l=c[e][s];a+=i,o+=l,t.push({price:s+n,size:i,block:l,cumulative:a,cumulativeBlock:o})}return t}_(`bid`,u,50,!1),_(`ask`,d,50,!1);for(let e=0;e<a;e++)w();return{get bestBid(){return u},get bestAsk(){return d},get spread(){return d-u},get mid(){return(u+d)/2},get restingVolume(){return f},get steps(){return p},sizeAt:y,blockAt:b,depth:T,step:w,marketOrder:C}}var s={narrow:30,wide:60},c=`(min-width: 48rem)`,l=.88,u=[.1,.2,.3,.4,.5,.6,.7,.8,.9,1],d={bid:.38,ask:.3},f=5,p=400,m={hatch:4,hatchInk:2,tile:7,dots:[[1.75,1.75],[5.25,5.25]],sparseRadius:1.65,heavyRadius:1.53},h=201,g=t-100,_=(e,n)=>.5+(e-t)/(2*n),v=(e,n)=>Math.round(t+(e-.5)*2*n);function y(e){return String(Math.round(e)).replace(/\B(?=(\d{3})+(?!\d))/g,`,`)}function b(e,t,n){let r=0;if(t===`bid`)for(let t=e.bestBid;t>=n;t--)r+=e.sizeAt(`bid`,t);else for(let t=e.bestAsk;t<=n;t++)r+=e.sizeAt(`ask`,t);return r}function x(e,n,r){return b(e,n,n===`bid`?t-r+1:t+r-1)}var S=.18,C=100;function w(e,n,r){let i=x(e,n,r)*S,a=Math.max(C,Math.round(i/C)*C),o=t+(n===`bid`?-1:1)*(r-10),s=(Math.floor(b(e,n,o)/C)-1)*C;return Math.max(0,Math.min(a,s))}function T(e,t){let n=Math.max(x(e,`bid`,t),x(e,`ask`,t));return Math.max(1,n)/l}function E(e,t){let n={size:{bid:new Float64Array(h),ask:new Float64Array(h)},block:{bid:new Float64Array(h),ask:new Float64Array(h)},wall:{bid:e.bestBid,ask:e.bestAsk},scale:T(e,t)};for(let t of[`bid`,`ask`])for(let r=0;r<h;r++)n.size[t][r]=e.sizeAt(t,g+r),n.block[t][r]=e.blockAt(t,g+r);return n}var D={size:150,wall:170,scale:1100};function ee(e,t,n,r){let i=1-Math.exp(-r/D.size),a=1-Math.exp(-r/D.wall),o=1-Math.exp(-r/D.scale),s=!1;for(let n of[`bid`,`ask`]){let r=e.size[n],o=e.block[n];for(let e=0;e<h;e++){let a=t.sizeAt(n,g+e),c=t.blockAt(n,g+e);r[e]!==a&&(r[e]+=(a-r[e])*i,Math.abs(a-r[e])<.5?r[e]=a:s=!0),o[e]!==c&&(o[e]+=(c-o[e])*i,Math.abs(c-o[e])<.5?o[e]=c:s=!0)}let c=n===`bid`?t.bestBid:t.bestAsk;e.wall[n]!==c&&(e.wall[n]+=(c-e.wall[n])*a,Math.abs(c-e.wall[n])<.02?e.wall[n]=c:s=!0)}let c=T(t,n);return e.scale!==c&&(e.scale+=(c-e.scale)*o,Math.abs(c-e.scale)<c*.002?e.scale=c:s=!0),s}function O(e,t){let n=0;for(let r of e)t>=r.x0&&t<=r.x1&&r.h>n&&(n=r.h);return n}function k(e,n,r,i,a){let o=[],s=n===`bid`?-1:1,c=t+s*i,l=_(r,i),u=n===`bid`?0:1,d=0,f=n===`bid`?Math.floor(r):Math.ceil(r);for(let t=f-s;t>=g&&t<g+h;t-=s)d+=e[t-g];let p=l,m=e=>{if(e===p)return;let t=Math.min(1,d/a);t>0&&o.push(n===`bid`?{x0:e,x1:p,h:t}:{x0:p,x1:e,h:t}),p=e};for(let t=f;s*(c-t)>=0;t+=s){let n=e[t-g];n>0&&(m(_(t,i)),d+=n)}return m(u),o}function A(e,n,r,i){let a=n===`bid`?-1:1,o=e.block[n],s=[],c=t+a*(i+f),l=t+a*(r-f-1);for(let e=c;a*(l-e)>=0;e+=a){let t=o[e-g];t>=p&&s.push({price:e,size:t})}s.sort((e,t)=>t.size-e.size||(e.price-t.price)*a);let u=[];for(let e of s){if(u.length===2)break;u.every(t=>Math.abs(t-e.price)>=10)&&u.push(e.price)}return u.map(e=>{let t=_(e,r),n=_(e+a*f,r);return{x0:Math.min(t,n),x1:Math.max(t,n),tint:`dash`}})}function j(e,n,r){let i=n===`bid`?-1:1,a=_(e.wall[n],r),o=n===`bid`?0:1,s=k(e.size[n],n,e.wall[n],r,e.scale),c=k(e.block[n],n,e.wall[n],r,e.scale),l=Math.round(d[n]*r),u=_(t+i*l,r),f=n===`bid`?`heavy`:`sparse`,p=(e,t,n)=>({x0:Math.min(e,t),x1:Math.max(e,t),tint:n}),m=n===`bid`?a>u:a<u,h=m?[p(a,u,f),p(u,o,`hatch`)]:[p(a,o,`hatch`)],g=A(e,n,r,l);for(let e of g)h=h.flatMap(t=>t.tint!==`hatch`||e.x1<=t.x0||e.x0>=t.x1?[t]:[{x0:t.x0,x1:e.x0,tint:`hatch`},e,{x0:e.x1,x1:t.x1,tint:`hatch`}].filter(e=>e.x1>e.x0));let v=[...m?[u]:[],...g.flatMap(e=>[e.x0,e.x1])].map(e=>({x:e,top:O(s,e),bottom:O(c,e)})).filter(e=>e.top>e.bottom);return{side:n,wall:a,back:s,bands:h,dividers:v,front:c,frontTint:n===`bid`?`sparse`:`heavy`}}function M(e,t){return{bid:j(e,`bid`,t),ask:j(e,`ask`,t)}}function N(e,t){let n=t.at(0),r=t.at(-1);if(!n||!r)return[];let i=e===`bid`,a=[[i?n.x1:n.x0,0]];for(let e of t)a.push(i?[e.x1,e.h]:[e.x0,e.h]),a.push(i?[e.x0,e.h]:[e.x1,e.h]);return a.push([i?r.x0:r.x1,0]),a}var P=[`heavy`,`hatch`,`sparse`,`dash`];function F(e,t,n){let{hatch:r,hatchInk:i,tile:a,dots:o,sparseRadius:s,heavyRadius:c}=m,l=e===`hatch`?r:e===`dash`?r*a:a,u=e===`hatch`?r:a,d=document.createElement(`canvas`);d.width=l*n,d.height=u*n;let f=d.getContext(`2d`);if(!f)return d;f.scale(n,n),f.fillStyle=t;let p=e=>{for(let t=0;t<l;t+=a)for(let[n,r]of o)f.beginPath(),f.arc(t+n,r,e,0,Math.PI*2),f.fill()};if(e===`hatch`)f.fillRect(0,0,i,u);else if(e===`sparse`)p(s);else if(f.fillRect(0,0,l,u),f.globalCompositeOperation=`destination-out`,p(c),e===`dash`)for(let e=i;e<l;e+=r)f.fillRect(e,0,r-i,u);return d}function te(e,t){let n=e.getContext(`2d`);if(!n)return null;let r=n,i=0,a=0,o=0,s=2,c=1,l={bid:{},ask:{}},d={bid:t.ink,ask:t.accent},f={bid:t.black,ask:t.oxblood};function p(){let e=o<=1?1:2,t=new DOMMatrix().scale(o/e);for(let n of[`bid`,`ask`])for(let i of P){let a=r.createPattern(F(i,d[n],e),`repeat`);a&&(o!==e&&a.setTransform(t),l[n][i]=a)}}let h=e=>Math.round(e*i),g=e=>Math.round((1-e)*a);function _(e,t,n){let i=N(e.side,t);if(i.length===0)return;let o=a;r.save(),r.beginPath(),i.forEach(([e,t],n)=>{let i=g(t);i<o&&(o=i),n===0?r.moveTo(h(e),i):r.lineTo(h(e),i)}),r.closePath(),r.clip();for(let t of n){let n=h(t.x0),i=h(t.x1)-n;r.fillStyle=f[e.side],r.fillRect(n,o,i,a-o);let s=l[e.side][t.tint];s&&(r.fillStyle=s,r.fillRect(n,o,i,a-o))}r.restore()}function v(e){let t=e.side===`bid`;e.back.forEach((n,i)=>{let a=h(n.x0),o=h(n.x1),c=g(n.h);r.fillRect(a,c,o-a,s);let l=e.back[i+1];if(!l)return;let u=g(l.h);r.fillRect(t?a-s:o,u,s,c-u+s)})}function y(e){let t=e.side===`bid`,n=Math.round(m.hatch*o),i=Math.round(m.hatchInk*o),s=(e,t,a)=>{for(let o=Math.ceil(e/n)*n;o<t;o+=n)r.fillRect(o,a,Math.min(i,t-o),c)},l=(e,t,a)=>{for(let o=Math.ceil(e/n)*n;o<t;o+=n)r.fillRect(a,o,c,Math.min(i,t-o))};r.fillStyle=d[e.side];let u=a;for(let n of e.steps){let e=h(n.x0),r=h(n.x1),i=g(n.h);l(i,u,t?r-c:e),s(e,r,i),u=i}}function b(e,n){let o=e.side===`bid`,l=h(e.wall);r.fillStyle=t.rule;for(let e of u){let t=Math.min(g(e),a-c);o?r.fillRect(0,t,l,c):r.fillRect(l,t,i-l,c)}n&&y(n),_(e,e.back,e.bands),_(e,e.front,[{x0:o?0:e.wall,x1:o?e.wall:1,tint:e.frontTint}]),r.fillStyle=d[e.side],v(e);for(let t of e.dividers){let e=g(t.top);r.fillRect(h(t.x)-Math.floor(s/2),e,s,g(t.bottom)-e)}r.fillRect(o?l-s:l,0,s,a)}function x(e){let n=h(e.x);if(r.fillStyle=t.black,r.fillRect(n-c,0,3*c,a),r.fillStyle=t.ink,r.fillRect(n,0,c,a),!e.side)return;let i=g(e.h),s=Math.round(5*o),l=Math.round(3*o);r.fillStyle=t.black,r.fillRect(n-s,i-s,2*s+c,2*s+c),r.fillStyle=d[e.side],r.fillRect(n-l,i-l,2*l+c,2*l+c)}return{resize(t,n,r){let l=Math.max(1,Math.round(t*r)),u=Math.max(1,Math.round(n*r));(l!==i||u!==a)&&(e.width=i=l,e.height=a=u),r!==o&&(o=r,s=Math.max(1,Math.round(2*o)),c=Math.max(1,Math.round(o)),p())},draw(e,t,n){o!==0&&(r.clearRect(0,0,i,a),b(e.bid,n?.side===`bid`?n:null),b(e.ask,n?.side===`ask`?n:null),t&&x(t))}}}var I=100,ne=2,L=1100,re=30,ie=1800,R=8;function ae(){let e=getComputedStyle(document.documentElement),t=(t,n)=>e.getPropertyValue(t).trim()||n;return{black:t(`--color-black`,`#000000`),ink:t(`--color-ink`,`#f5f5f5`),accent:t(`--color-accent`,`#fc5837`),oxblood:t(`--color-oxblood`,`#460000`),rule:t(`--color-rule`,`#262626`)}}function z(n){if(n.dataset.mounted===`true`)return;let r=n.querySelector(`[data-market-chart]`),i=n.querySelector(`canvas`);if(!r||!i)return;let l=te(i,ae());if(!l)return;let u=r,d=l;n.dataset.mounted=`true`;let f=e=>n.querySelector(e),p={bid:f(`[data-market-bid]`),ask:f(`[data-market-ask]`)},m=f(`[data-market-spread]`),h=f(`[data-market-volume]`),g=f(`[data-market-probe]`),x=f(`[data-market-probe-price]`),S=f(`[data-market-probe-depth]`),C=f(`[data-market-ticket]`),D=window.matchMedia(c),k=window.matchMedia(`(prefers-reduced-motion: reduce)`),A=o(n.dataset.seed??`market`),j=D.matches?s.wide:s.narrow,N=E(A,j),P=0,F=!1,z=0,B=0,V=0,H=0,U=null,W=0,G=null,K=new Map,q=(e,t)=>{e&&K.get(e)!==t&&(K.set(e,t),e.textContent=t)},J=new Map,Y=(e,t)=>{let n=Math.round(t*2)/2;e&&J.get(e)!==n&&(J.set(e,n),e.style.setProperty(`--x`,`${n}px`))};function oe(e){if(U===null)return null;let n=Math.max(t-j,Math.min(t+j,v(U,j))),r=n<=A.bestBid?`bid`:n>=A.bestAsk?`ask`:null,i=_(n,j);return{x:i,side:r,price:n,h:r?O(e[r].back,i):0,depth:r?b(A,r,n):0}}function X(){let t=M(N,j),n=oe(t),r=G?G.scale/N.scale:1;d.draw(t,n,G&&{side:G.side,steps:G.steps.map(e=>({...e,h:Math.min(1,e.h*r)}))}),q(p.bid,a(A.bestBid)),q(p.ask,a(A.bestAsk));let i=(p.bid?.offsetWidth??0)+R,o=(p.ask?.offsetWidth??0)+R;if(Y(p.bid,Math.max(i,t.bid.wall*P)),Y(p.ask,Math.min(P-o,t.ask.wall*P)),q(m,(A.spread*e).toFixed(2)),q(h,y(A.restingVolume)),!g||(g.hidden!==(n===null)&&(g.hidden=n===null),!n))return;g.dataset.side=n.side??`spread`,q(x,a(n.price)),q(S,y(n.depth));let s=g.offsetWidth/2+4;Y(g,Math.max(s,Math.min(P-s,n.x*P)))}function Z(){N=E(A,j),Q(),X()}function Q(){G&&N.scale<G.scale&&(N.scale=G.scale)}function se(e){z=requestAnimationFrame(se);let t=e-B;if(t<31.333333333333336)return;B=e;let n=Math.min(t,250);V+=n;for(let e=0;V>=I&&e<3;e++)A.step(),V-=I;V>=I&&(V=0),G&&e>=G.until&&(G=null),ee(N,A,j,n),Q(),X()}let ce=()=>F&&!document.hidden&&!k.matches;function $(){if(ce()){if(z)return;B=performance.now(),G&&G.until===1/0&&(G.until=B+L),z=requestAnimationFrame(se)}else z&&=(cancelAnimationFrame(z),0)}function le(){let e=u.getBoundingClientRect();if(e.width===0||e.height===0)return;P=e.width;let t=Math.max(1,Math.min(ne,window.devicePixelRatio||1));d.resize(e.width,e.height,t),J.clear(),X()}function ue(){j=D.matches?s.wide:s.narrow,G=null,N.scale=T(A,j),X()}function de(t){let n=z!==0;if(!n){if(H>0)for(let e=0;e<re;e++)A.step();G=null,N=E(A,j)}H++;let r=t===`buy`?`ask`:`bid`,i=M(N,j)[r].back,a=A.marketOrder(t,w(A,r,j));if(a.filled===0||a.average===null)q(C,`Nothing filled: no ${r}s left in reach`);else{let o=a.filled<a.requested?`${y(a.filled)} of ${y(a.requested)}`:y(a.filled);q(C,`${t===`buy`?`Bought`:`Sold`} ${o} at an average of ${(a.average*e).toFixed(2)}`),G={side:r,steps:i,scale:N.scale,until:n?performance.now()+L:1/0}}n||Z()}function fe(e){let t=u.getBoundingClientRect();t.width!==0&&(window.clearTimeout(W),U=Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)),z||X())}function pe(){U=null,z||X()}le(),n.dataset.live=`true`,new ResizeObserver(le).observe(u),new IntersectionObserver(e=>{F=e.some(e=>e.isIntersecting),$()}).observe(u),document.addEventListener(`visibilitychange`,$),D.addEventListener(`change`,ue),k.addEventListener(`change`,()=>{G=null,$(),k.matches&&Z()}),u.addEventListener(`pointermove`,fe,{passive:!0}),u.addEventListener(`pointerdown`,fe,{passive:!0}),u.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`&&pe()});for(let e of[`pointerup`,`pointercancel`])u.addEventListener(e,e=>{e.pointerType!==`mouse`&&(window.clearTimeout(W),W=window.setTimeout(pe,ie))});n.querySelectorAll(`[data-market-order]`).forEach(e=>{e.disabled=!1,e.addEventListener(`click`,()=>{de(e.dataset.marketOrder===`buy`?`buy`:`sell`)})})}function B(e=document){`IntersectionObserver`in window&&`ResizeObserver`in window&&e.querySelectorAll(`[data-market]`).forEach(z)}B();
})();
})();
