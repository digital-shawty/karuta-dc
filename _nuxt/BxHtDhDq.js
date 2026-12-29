const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./BeQUog31.js","./BCiCTKAo.js","./CuVZbDBv.js","./gGyazkec.js","./entry.E349QLXO.css"])))=>i.map(i=>d[i]);
import{r as e}from"./BCiCTKAo.js";import{$ as t,C as n,Ft as r,G as i,J as a,K as o,M as s,Mt as c,O as l,P as u,Pt as d,Q as f,R as p,S as m,T as h,V as g,W as _,Z as v,a as y,at as b,b as x,dt as S,g as C,j as w,k as T,lt as E,mt as D,nt as O,ot as k,q as A,tt as j,w as M,x as N,z as P}from"./gGyazkec.js";import{a as F,c as ee,i as I,l as te,o as ne,r as L,s as R,t as z,u as B}from"#entry";var re=[`aria-checked`,`aria-label`],ie={class:`grid whitespace-nowrap text-left text-[calc(1.3125rem*var(--text-scale))] font-semibold uppercase tracking-[0.18em] max-sm:tracking-normal`},ae={__name:`CardgenToggle`,props:{modelValue:{type:String,required:!0},options:{type:Array,required:!0},labels:{type:Object,required:!0}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,a=t,o=N(()=>n.modelValue===n.options[1]),s=N(()=>n.labels[n.modelValue]);function l(){a(`update:modelValue`,o.value?n.options[0]:n.options[1])}return(t,n)=>(i(),h(`button`,{type:`button`,role:`switch`,"aria-checked":D(o),"aria-label":D(s),class:`group flex items-center gap-[1.125rem] rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent`,onClick:l},[m(`span`,{class:c([`relative inline-flex h-[2.625rem] w-[4.5rem] shrink-0 items-center rounded-full border-[3px] border-ink transition-colors`,D(o)?`bg-accent`:`bg-surface`])},[m(`span`,{class:c([`absolute size-6 rounded-full border-[3px] border-ink transition-[left] duration-150`,D(o)?`left-[2.4375rem] bg-surface`:`left-1.5 bg-ink`])},null,2)],2),m(`span`,ie,[(i(!0),h(C,null,A(e.options,t=>(i(),h(`span`,{key:t,class:c([`col-start-1 row-start-1`,t!==e.modelValue&&`invisible`])},r(e.labels[t]),3))),128))])],8,re))}},V=Uint8Array,H=Uint16Array,oe=Int32Array,se=new V([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ce=new V([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),U=new V([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),le=function(e,t){for(var n=new H(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new oe(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},ue=le(se,2),de=ue.b,fe=ue.r;de[28]=258,fe[258]=28;var pe=le(ce,0);pe.b;for(var me=pe.r,he=new H(32768),W=0;W<32768;++W){var G=(W&43690)>>1|(W&21845)<<1;G=(G&52428)>>2|(G&13107)<<2,G=(G&61680)>>4|(G&3855)<<4,he[W]=((G&65280)>>8|(G&255)<<8)>>1}for(var ge=(function(e,t,n){for(var r=e.length,i=0,a=new H(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new H(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new H(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[he[d]>>c]=l}else for(s=new H(r),i=0;i<r;++i)e[i]&&(s[i]=he[o[e[i]-1]++]>>15-e[i]);return s}),_e=new V(288),W=0;W<144;++W)_e[W]=8;for(var W=144;W<256;++W)_e[W]=9;for(var W=256;W<280;++W)_e[W]=7;for(var W=280;W<288;++W)_e[W]=8;for(var ve=new V(32),W=0;W<32;++W)ve[W]=5;var ye=ge(_e,9,0),be=ge(ve,5,0),xe=function(e){return(e+7)/8|0},Se=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new V(e.subarray(t,n))},Ce=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],we=function(e,t,n){var r=Error(t||Ce[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,we),!n)throw r;return r},K=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},Te=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},Ee=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(!i)return{t:Ne,l:0};if(i==1){var o=new V(n[0].s+1);return o[n[0].s]=1,{t:o,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var s=n[0],c=n[1],l=0,u=1,d=2;for(n[0]={s:-1,f:s.f+c.f,l:s,r:c};u!=i-1;)s=n[n[l].f<n[d].f?l++:d++],c=n[l!=u&&n[l].f<n[d].f?l++:d++],n[u++]={s:-1,f:s.f+c.f,l:s,r:c};for(var f=a[0].s,r=1;r<i;++r)a[r].s>f&&(f=a[r].s);var p=new H(f+1),m=De(n[u-1],p,0);if(m>t){var r=0,h=0,g=m-t,_=1<<g;for(a.sort(function(e,t){return p[t.s]-p[e.s]||e.f-t.f});r<i;++r){var v=a[r].s;if(p[v]>t)h+=_-(1<<m-p[v]),p[v]=t;else break}for(h>>=g;h>0;){var y=a[r].s;p[y]<t?h-=1<<t-p[y]++-1:++r}for(;r>=0&&h;--r){var b=a[r].s;p[b]==t&&(--p[b],++h)}m=t}return{t:new V(p),l:m}},De=function(e,t,n){return e.s==-1?Math.max(De(e.l,t,n+1),De(e.r,t,n+1)):t[e.s]=n},Oe=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new H(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},ke=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},Ae=function(e,t,n){var r=n.length,i=xe(t+2);e[i]=r&255,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},je=function(e,t,n,r,i,a,o,s,c,l,u){K(t,u++,n),++i[256];for(var d=Ee(i,15),f=d.t,p=d.l,m=Ee(a,15),h=m.t,g=m.l,_=Oe(f),v=_.c,y=_.n,b=Oe(h),x=b.c,S=b.n,C=new H(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=Ee(C,7),E=T.t,D=T.l,O=19;O>4&&!E[U[O-1]];--O);var k=l+5<<3,A=ke(i,_e)+ke(a,ve)+o,j=ke(i,f)+ke(a,h)+o+14+3*O+ke(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&k<=A&&k<=j)return Ae(t,u,e.subarray(c,c+l));var M,N,P,F;if(K(t,u,1+(j<A)),u+=2,j<A){M=ge(f,p,0),N=f,P=ge(h,g,0),F=h;var ee=ge(E,D,0);K(t,u,y-257),K(t,u+5,S-1),K(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)K(t,u+3*w,E[U[w]]);u+=3*O;for(var I=[v,x],te=0;te<2;++te)for(var ne=I[te],w=0;w<ne.length;++w){var L=ne[w]&31;K(t,u,ee[L]),u+=E[L],L>15&&(K(t,u,ne[w]>>5&127),u+=ne[w]>>12)}}else M=ye,N=_e,P=be,F=ve;for(var w=0;w<s;++w){var R=r[w];if(R>255){var L=R>>18&31;Te(t,u,M[L+257]),u+=N[L+257],L>7&&(K(t,u,R>>23&31),u+=se[L]);var z=R&31;Te(t,u,P[z]),u+=F[z],z>3&&(Te(t,u,R>>5&8191),u+=ce[z])}else Te(t,u,M[R]),u+=N[R]}return Te(t,u,M[256]),u+N[256]},Me=new oe([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Ne=new V(0),Pe=function(e,t,n,r,i,a){var o=a.z||e.length,s=new V(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7;if(t){u&&(c[0]=a.r>>3);for(var d=Me[t-1],f=d>>13,p=d&8191,m=(1<<n)-1,h=a.p||new H(32768),g=a.h||new H(m+1),_=Math.ceil(n/3),v=2*_,y=function(t){return(e[t]^e[t+1]<<_^e[t+2]<<v)&m},b=new oe(25e3),x=new H(288),S=new H(32),C=0,w=0,T=a.i||0,E=0,D=a.w||0,O=0;T+2<o;++T){var k=y(T),A=T&32767,j=g[k];if(h[A]=j,g[k]=A,D<=T){var M=o-T;if((C>7e3||E>24576)&&(M>423||!l)){u=je(e,c,0,b,x,S,w,E,O,T-O,u),E=C=w=0,O=T;for(var N=0;N<286;++N)x[N]=0;for(var N=0;N<30;++N)S[N]=0}var P=2,F=0,ee=p,I=A-j&32767;if(M>2&&k==y(T-I))for(var te=Math.min(f,M)-1,ne=Math.min(32767,T),L=Math.min(258,M);I<=ne&&--ee&&A!=j;){if(e[T+P]==e[T+P-I]){for(var R=0;R<L&&e[T+R]==e[T+R-I];++R);if(R>P){if(P=R,F=I,R>te)break;for(var z=Math.min(I,R-2),B=0,N=0;N<z;++N){var re=T-I+N&32767,ie=re-h[re]&32767;ie>B&&(B=ie,j=re)}}}A=j,j=h[A],I+=A-j&32767}if(F){b[E++]=268435456|fe[P]<<18|me[F];var ae=fe[P]&31,U=me[F]&31;w+=se[ae]+ce[U],++x[257+ae],++S[U],D=T+P,++C}else b[E++]=e[T],++x[e[T]]}}for(T=Math.max(T,D);T<o;++T)b[E++]=e[T],++x[e[T]];u=je(e,c,l,b,x,S,w,E,O,T-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=g,a.p=h,a.i=T,a.w=D)}else{for(var T=a.w||0;T<o+l;T+=65535){var le=T+65535;le>=o&&(c[u/8|0]=l,le=o),u=Ae(c,u+1,e.subarray(T,le))}a.i=o}return Se(s,0,r+xe(u)+i)},Fe=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),Ie=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=Fe[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},Le=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new V(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return Pe(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},Re=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},q=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8};function ze(e,t){return Le(e,t||{},0,0)}var Be=function(e,t,n,r){for(var i in e){var a=e[i],o=t+i,s=r;Array.isArray(a)&&(s=Re(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[o]=[a,s]:(n[o+=`/`]=[new V(0),s],Be(a,o,n,r))}},Ve=typeof TextEncoder<`u`&&new TextEncoder,He=typeof TextDecoder<`u`&&new TextDecoder;try{He.decode(Ne,{stream:!0})}catch{}function Ue(e,t){if(t){for(var n=new V(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(Ve)return Ve.encode(e);for(var i=e.length,a=new V(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new V(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return Se(a,0,o)}var We=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;r>65535&&we(9),t+=r+4}return t},Ge=function(e,t,n,r,i,a,o,s){var c=r.length,l=n.extra,u=s&&s.length,d=We(l);q(e,t,o==null?67324752:33639248),t+=4,o!=null&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression&255,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&we(10),q(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a!=-1&&(q(e,t,n.crc),q(e,t+4,a<0?-a-2:a),q(e,t+8,n.size)),q(e,t+12,c),q(e,t+14,d),t+=16,o!=null&&(q(e,t,u),q(e,t+6,n.attrs),q(e,t+10,o),t+=14),e.set(r,t),t+=c,d)for(var m in l){var h=l[m],g=h.length;q(e,t,+m),q(e,t+2,g),e.set(h,t+4),t+=4+g}return u&&(e.set(s,t),t+=u),t},Ke=function(e,t,n,r,i){q(e,t,101010256),q(e,t+8,n),q(e,t+10,n),q(e,t+12,r),q(e,t+16,i)};function qe(e,t){t||={};var n={},r=[];Be(e,``,n,t);var i=0,a=0;for(var o in n){var s=n[o],c=s[0],l=s[1],u=l.level==0?0:8,d=Ue(o),f=d.length,p=l.comment,m=p&&Ue(p),h=m&&m.length,g=We(l.extra);f>65535&&we(11);var _=u?ze(c,l):c,v=_.length,y=Ie();y.p(c),r.push(Re(l,{size:c.length,crc:y.d(),c:_,f:d,m,u:f!=o.length||m&&p.length!=h,o:i,compression:u})),i+=30+f+g+v,a+=76+2*(f+g)+(h||0)+v}for(var b=new V(a+22),x=i,S=a-i,C=0;C<r.length;++C){var d=r[C];Ge(b,d.o,d,d.f,d.u,d.c.length);var w=30+d.f.length+We(d.extra);b.set(d.c,d.o+w),Ge(b,i,d,d.f,d.u,d.c.length,d.o,d.m),i+=16+w+(d.m?d.m.length:0)}return Ke(b,i,r.length,S,x),b}var Je=new Map;async function Ye(e){let t=await createImageBitmap(e),{width:n,height:r}=t;return t.close(),{src:URL.createObjectURL(e),blob:e,width:n,height:r}}async function Xe(e){let t=Je.get(e);if(t)return t;let n=new Image;return n.src=e,await n.decode(),Je.set(e,n),n}function Ze(e,t){let n=new Set(t),r=[];for(let t of e)t!==void 0&&!n.has(t)&&!r.includes(t)&&r.push(t);return r}function Qe(e){e&&(Je.delete(e.src),URL.revokeObjectURL(e.src))}function $e(e){return e.type.startsWith(`image/`)}var et=`.jpg, .png, .gif, .webp, .avif, .bmp`,tt=``;function nt(e){tt=e.replace(/\/+$/,``)}function rt(e){return tt+e}var it={vs:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -10 240 120" width="240" height="120">
  <!--
    Generated by scripts/frames/build-vs-mark.py. Do not edit by hand.

    The versus mark: a pixel-art VS, outline only. There is no fill, so the
    letters are hollow and the matchup behind shows through them. That keeps
    the mark readable over any background without picking a colour that has to
    suit every one of them.

    \`stroke\` is the only colour the mark has. The resolver swaps it and sets
    the root width and height before rasterising, so a palette could be added
    later without touching these paths.

    Drawn rather than typeset: an SVG rendered into a canvas cannot fetch a
    font, so a <text> element would fall back to whatever the machine has.
  -->
  <g fill="none" stroke="#000000" stroke-width="10"
     stroke-linejoin="miter" stroke-linecap="square" stroke-miterlimit="4">
    <path d="M 120,0 L 220,0 L 220,20 L 150,20 L 150,40 L 220,40 L 220,100 L 120,100 L 120,80 L 190,80 L 190,60 L 120,60 Z"/>
    <path d="M 30,100 L 30,80 L 20,80 L 20,60 L 10,60 L 10,40 L 0,40 L 0,0 L 30,0 L 30,40 L 40,40 L 40,60 L 60,60 L 60,40 L 70,40 L 70,0 L 100,0 L 100,40 L 90,40 L 90,60 L 80,60 L 80,80 L 70,80 L 70,100 Z"/>
  </g>
</svg>
`,"1st":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 157 112" width="157" height="112">
  <!--
    Rank mark "1ST". Flat shapes with an outline, white inside black,
    matching vs-default.svg. \`fill\` is the face and \`stroke\` is the outline; the
    mark resolver swaps both and sets the root width and height before drawing.

    Every character is a closed polygon with no curves, so the set reads as one
    blocky family. D and R carry their counters as a second subpath, which is
    why the group sets fill-rule="evenodd": the counter punches a hole and the
    outline traces it too.

    Drawn rather than typeset. An SVG rendered into a canvas cannot fetch a
    font, so a <text> element would fall back to whatever the machine has.
  -->
  <g transform="translate(6,6)" fill="#ffffff" stroke="#000000"
     stroke-width="5" stroke-linejoin="miter" stroke-miterlimit="6" fill-rule="evenodd">
    <path d="M 0,22 L 26,0 L 52,0 L 52,100 L 26,100 L 26,34 Z"/>
    <g transform="translate(62,0)"><path d="M 0,0 L 38,0 L 38,12 L 12,12 L 12,21 L 38,21 L 38,55 L 0,55 L 0,43 L 26,43 L 26,33 L 0,33 Z"/></g>
    <g transform="translate(107,0)"><path d="M 0,0 L 38,0 L 38,12 L 25,12 L 25,55 L 13,55 L 13,12 L 0,12 Z"/></g>
  </g>
</svg>
`,"2nd":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 171 112" width="171" height="112">
  <!--
    Rank mark "2ND". Flat shapes with an outline, white inside black,
    matching vs-default.svg. \`fill\` is the face and \`stroke\` is the outline; the
    mark resolver swaps both and sets the root width and height before drawing.

    Every character is a closed polygon with no curves, so the set reads as one
    blocky family. D and R carry their counters as a second subpath, which is
    why the group sets fill-rule="evenodd": the counter punches a hole and the
    outline traces it too.

    Drawn rather than typeset. An SVG rendered into a canvas cannot fetch a
    font, so a <text> element would fall back to whatever the machine has.
  -->
  <g transform="translate(6,6)" fill="#ffffff" stroke="#000000"
     stroke-width="5" stroke-linejoin="miter" stroke-miterlimit="6" fill-rule="evenodd">
    <path d="M 0,0 L 70,0 L 70,42 L 24,76 L 70,76 L 70,100 L 0,100 L 0,76 L 46,42 L 46,24 L 0,24 Z"/>
    <g transform="translate(80,0)"><path d="M 0,0 L 12,0 L 24,33 L 24,0 L 36,0 L 36,55 L 24,55 L 12,22 L 12,55 L 0,55 Z"/></g>
    <g transform="translate(123,0)"><path d="M 0,0 L 27,0 L 36,9 L 36,46 L 27,55 L 0,55 Z M 12,12 L 24,12 L 24,43 L 12,43 Z"/></g>
  </g>
</svg>
`,"3rd":`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 171 112" width="171" height="112">
  <!--
    Rank mark "3RD". Flat shapes with an outline, white inside black,
    matching vs-default.svg. \`fill\` is the face and \`stroke\` is the outline; the
    mark resolver swaps both and sets the root width and height before drawing.

    Every character is a closed polygon with no curves, so the set reads as one
    blocky family. D and R carry their counters as a second subpath, which is
    why the group sets fill-rule="evenodd": the counter punches a hole and the
    outline traces it too.

    Drawn rather than typeset. An SVG rendered into a canvas cannot fetch a
    font, so a <text> element would fall back to whatever the machine has.
  -->
  <g transform="translate(6,6)" fill="#ffffff" stroke="#000000"
     stroke-width="5" stroke-linejoin="miter" stroke-miterlimit="6" fill-rule="evenodd">
    <path d="M 0,0 L 70,0 L 70,100 L 0,100 L 0,76 L 46,76 L 46,62 L 20,62 L 20,38 L 46,38 L 46,24 L 0,24 Z"/>
    <g transform="translate(80,0)"><path d="M 0,0 L 28,0 L 36,8 L 36,27 L 29,34 L 36,55 L 23,55 L 17,35 L 12,35 L 12,55 L 0,55 Z M 12,12 L 24,12 L 24,23 L 12,23 Z"/></g>
    <g transform="translate(123,0)"><path d="M 0,0 L 27,0 L 36,9 L 36,46 L 27,55 L 0,55 Z M 12,12 L 24,12 L 24,43 L 12,43 Z"/></g>
  </g>
</svg>
`},at=`#ffffff`,ot=`#000000`,st=new Map;function ct(e){let t=e.match(/viewBox="(-?[\d.]+)\s+(-?[\d.]+)\s+([\d.]+)\s+([\d.]+)"/);if(!t)throw Error(`mark is missing a viewBox`);return{w:Number(t[3]),h:Number(t[4])}}function lt(e,t){let{w:n,h:r}=ct(it[e]);return t*n/r}async function ut(e,t,n=at,r=ot){let i=Math.max(1,Math.round(t)),a=Math.max(1,Math.round(lt(e,i))),o=`${e}|${a}x${i}|${n}|${r}`,s=st.get(o);if(s)return s;let c=it[e].replace(`fill="#ffffff"`,`fill="${n}"`).replace(`stroke="#000000"`,`stroke="${r}"`).replace(/width="[\d.]+" height="[\d.]+"/,`width="${a}" height="${i}"`),l=URL.createObjectURL(new Blob([c],{type:`image/svg+xml`}));try{let e=new Image;return e.src=l,await e.decode(),st.set(o,e),e}finally{URL.revokeObjectURL(l)}}var J={w:274,h:405},dt=J.w/10,Y={w:1920,h:1152};function ft(e,t,n){let r=Math.min(n.w/e,n.h/t),i=e*r,a=t*r;return{x:n.x+(n.w-i)/2,y:n.y+(n.h-a)/2,w:i,h:a}}function pt(e,t,n){let r=Math.min(n,t.w/2,t.h/2);e.beginPath(),e.moveTo(t.x+r,t.y),e.arcTo(t.x+t.w,t.y,t.x+t.w,t.y+t.h,r),e.arcTo(t.x+t.w,t.y+t.h,t.x,t.y+t.h,r),e.arcTo(t.x,t.y+t.h,t.x,t.y,r),e.arcTo(t.x,t.y,t.x+t.w,t.y,r),e.closePath()}function mt(e,t){e.save(),e.fillStyle=`rgba(255, 255, 255, 0.86)`,e.strokeStyle=`rgba(24, 24, 27, 0.35)`,e.lineWidth=Math.max(2,t.w*.012),e.setLineDash([t.w*.07,t.w*.05]),pt(e,t,t.w*.06),e.fill(),e.stroke(),e.restore()}async function ht(e,t,n){let r;try{r=await Xe(t.src)}catch(e){console.warn(`cc-gen: a card image could not be loaded, leaving its slot empty`,e);return}let i=ft(r.naturalWidth,r.naturalHeight,n);if(e.drawImage(r,i.x,i.y,i.w,i.h),t.mask)try{let n=await Xe(rt(t.mask.url)),{inset:r}=t.mask;e.drawImage(n,i.x+r.x*i.w,i.y+r.y*i.h,r.w*i.w,r.h*i.h);return}catch(e){console.warn(`cc-gen: could not load the frame mask`,e)}e.save(),e.fillStyle=`#000000`;for(let n of t.redactions)e.fillRect(i.x+n.x/J.w*i.w,i.y+n.y/J.h*i.h,n.w/J.w*i.w,n.h/J.h*i.h);e.restore()}function gt(e){return{x:e.x,y:e.y,w:J.w*e.scale,h:J.h*e.scale}}async function _t(e,t,n={}){let{w:r,h:i}=t.canvas;e.clearRect(0,0,r,i),e.imageSmoothingEnabled=!0,e.imageSmoothingQuality=`high`;let a=await Xe(t.background.src);e.drawImage(a,0,0,r,i);for(let r=0;r<t.slots.length;r++){let i=gt(t.slots[r]),a=t.cards[r];a?await ht(e,a,i):n.placeholders&&mt(e,i)}for(let n of t.marks){let t=n.h,r=lt(n.kind,t);n.maxW&&r>n.maxW&&(t*=n.maxW/r,r=n.maxW);let i=await ut(n.kind,t);e.drawImage(i,n.cx-r/2,n.cy-t/2,r,t)}}function vt(){let e=new Date,t=e=>String(e).padStart(2,`0`);return`${e.getFullYear()}${t(e.getMonth()+1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}`}async function yt(e){let{w:t,h:n}=e.canvas;if(typeof OffscreenCanvas<`u`){let r=new OffscreenCanvas(t,n),i=r.getContext(`2d`);if(!i)throw Error(`could not get a drawing context`);return await _t(i,e),r.convertToBlob({type:`image/png`})}let r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`);if(!i)throw Error(`could not get a drawing context`);return await _t(i,e),new Promise((e,t)=>{r.toBlob(n=>n?e(n):t(Error(`the canvas produced no image`)),`image/png`)})}function bt(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)}var xt={png:{description:`PNG image`,accept:{"image/png":[`.png`]}},zip:{description:`Zip archive`,accept:{"application/zip":[`.zip`]}}};async function St(e,t){let n=globalThis.showSaveFilePicker;if(!n)return{chosen:!1,write:async t=>bt(t,e)};try{let r=await n({suggestedName:e,types:[xt[t]]});return{chosen:!0,write:async e=>{let t=await r.createWritable();await t.write(e),await t.close()}}}catch(t){return t.name===`AbortError`?void 0:(console.warn(`cc-gen: could not open the save dialog`,t),{chosen:!1,write:async t=>bt(t,e)})}}function Ct(){return`winners-${vt()}.png`}function wt(e,t){return`matchup-${String(e+1).padStart(2,`0`)}-${t}.png`}async function Tt(e){let t={};for(let n of e)t[n.name]=[new Uint8Array(await n.blob.arrayBuffer()),{level:0}];return new Blob([qe(t)],{type:`application/zip`})}function Et(){return`matchups-${vt()}.zip`}var Dt=[[`#000000`,`#434343`,`#666666`,`#999999`,`#b7b7b7`,`#cccccc`,`#d9d9d9`,`#efefef`,`#f3f3f3`,`#ffffff`],[`#980000`,`#ff0000`,`#ff9900`,`#ffff00`,`#00ff00`,`#00ffff`,`#4a86e8`,`#0000ff`,`#9900ff`,`#ff00ff`],[`#e6b8af`,`#f4cccc`,`#fce5cd`,`#fff2cc`,`#d9ead3`,`#d0e0e3`,`#c9daf8`,`#cfe2f3`,`#d9d2e9`,`#ead1dc`],[`#dd7e6b`,`#ea9999`,`#f9cb9c`,`#ffe599`,`#b6d7a8`,`#a2c4c9`,`#a4c2f4`,`#9fc5e8`,`#b4a7d6`,`#d5a6bd`],[`#cc4125`,`#e06666`,`#f6b26b`,`#ffd966`,`#93c47d`,`#76a5af`,`#6d9eeb`,`#6fa8dc`,`#8e7cc3`,`#c27ba0`],[`#a61c00`,`#cc0000`,`#e69138`,`#f1c232`,`#6aa84f`,`#45818e`,`#3c78d8`,`#3d85c6`,`#674ea7`,`#a64d79`],[`#85200c`,`#990000`,`#b45f06`,`#bf9000`,`#38761d`,`#134f5c`,`#1155cc`,`#0b5394`,`#351c75`,`#741b47`],[`#5b0f00`,`#660000`,`#783f04`,`#7f6000`,`#274e13`,`#0c343d`,`#1c4587`,`#073763`,`#20124d`,`#4c1130`]],Ot=[...Dt.slice(1),Dt[0]].flatMap(e=>e.slice().reverse());function kt(e,t,n=``,r=``){let i=Object.fromEntries(Object.entries(e).filter(([e])=>t.has(e)));if(!r||Object.hasOwn(i,r))return i;let a=new Set(Object.values(i)),o=!t.has(n)&&Object.hasOwn(e,n)?e[n]:void 0,s=o&&!a.has(o)?o:Ot.find(e=>!a.has(e));return s&&(i[r]=s),i}var At=.6,jt={"cards-2":{margin:2,teamGap:8,duoGap:0,teams:2,perTeam:1},"cards-3":{margin:1,teamGap:2.5,duoGap:0,teams:3,perTeam:1},"pairs-2":{margin:1,teamGap:3,duoGap:At,teams:2,perTeam:2},"pairs-3":{margin:1,teamGap:2.5,duoGap:At,teams:3,perTeam:2}},Mt=46,Nt=.833,Pt=1.2,Ft=[{cx:.5,lift:.072},{cx:.158,lift:0},{cx:.842,lift:0}],It=[{scale:1,cx:.3,cy:.464},{scale:.54,cx:.819,cy:.278},{scale:.54,cx:.819,cy:.709}],Lt=.1,Rt=.8,zt=.03;function Bt(e,t){return(t===`pair`?2:3)*(e===`duos`?2:1)}function Vt(e,t){let n=Bt(e,`pair`),r=Bt(e,`trio`),i={pairs:0,trios:0,leftover:t};for(let e=0;e*r<=t;e++){let a=t-e*r,o=Math.floor(a/n),s=a-o*n;s<i.leftover&&(i={pairs:o,trios:e,leftover:s})}return{sizes:[...Array.from({length:i.pairs},()=>`pair`),...Array.from({length:i.trios},()=>`trio`)],leftover:i.leftover}}function Ht(e,t=Math.random,n){let r=qt(e,t);if(!n)return r;let i=Kt(r,n,t),a=Gt(i,n);for(let r=0;r<20&&a>0;r++){let r=Kt(qt(e,t),n,t),o=Gt(r,n);o<a&&([i,a]=[r,o])}return i}function Ut(e){return(e??``).trim().replace(/\s+/g,` `).toLowerCase()}function Wt(e,{ownerOf:t,perSide:n}){let r=e.map(e=>Ut(t(e))),i=0;for(let e=0;e<r.length;e++)if(r[e])for(let t=e+1;t<r.length;t++)Math.floor(e/n)!==Math.floor(t/n)&&r[e]===r[t]&&i++;return i}function Gt(e,t){return e.reduce((e,n)=>e+Wt(n,t),0)}function Kt(e,t,n){let r=e.map(e=>e.slice()),i=r.flatMap((e,t)=>e.map((e,n)=>({g:t,i:n}))),a=e=>e[Math.floor(n()*e.length)],o=(e,t)=>{let n=r[e.g][e.i];r[e.g][e.i]=r[t.g][t.i],r[t.g][t.i]=n},s=(e,n)=>Wt(r[e],t)+(e===n?0:Wt(r[n],t)),c=r.map(e=>e.slice()),l=Gt(r,t);for(let e=0;e<i.length+50&&l>0;e++){let e=a(i.filter(({g:e,i:n})=>{let i=r[e],a=Ut(t.ownerOf(i[n])),o=Math.floor(n/t.perSide);return a&&i.some((e,n)=>Math.floor(n/t.perSide)!==o&&Ut(t.ownerOf(e))===a)})),n=-1/0,u=[];for(let t of i){if(t===e)continue;let r=s(e.g,t.g);o(e,t);let i=r-s(e.g,t.g);o(e,t),i>n?[n,u]=[i,[t]]:i===n&&u.push(t)}o(e,a(u));let d=Gt(r,t);d<l&&([c,l]=[r.map(e=>e.slice()),d])}return c}function qt(e,t){let n=e.flat();for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1)),i=n[e];n[e]=n[r],n[r]=i}let r=0;return e.map(e=>{let t=n.slice(r,r+e.length);return r+=e.length,t})}function Jt(e,t,n){return e===`winners`?t===`duos`?`winners-pairs`:`winners-cards`:t===`duos`?n===`pair`?`pairs-2`:`pairs-3`:n===`pair`?`cards-2`:`cards-3`}function Yt(e,t,n){return e===`winners`?t===`duos`?6:3:Bt(t,n)}function Xt(e){return 2*e.margin+e.teams*e.perTeam*10+(e.teams-1)*e.teamGap+e.teams*(e.perTeam-1)*e.duoGap}function Zt(e){let t=e*dt,n=Math.min(t,Y.w);return{w:Math.round(n),span:n,scale:n/t}}function Qt(e){return Math.round(Y.h*(e/Y.w))}function $t(e){let t=Y.w/Y.h;return{exact:e.width===Y.w&&e.height===Y.h,distortion:Math.abs(e.width/e.height/t-1),upscale:Math.max(0,Y.w/e.width-1)}}function en(e){let t=jt[e],{w:n,span:r,scale:i}=Zt(Xt(t)),a=Qt(n),o=dt*i,s=J.w*i,c=J.h*i,l=(a-c)/2,u=[],d=[],f=(n-r)/2+t.margin*o;for(let e=0;e<t.teams;e++){if(e>0){let e=f;f+=t.teamGap*o,d.push({kind:`vs`,cx:(e+f)/2,cy:l+c/2-zt*c,h:Lt*c,maxW:t.teamGap*o*Rt})}for(let e=0;e<t.perTeam;e++)e>0&&(f+=t.duoGap*o),u.push({x:f,y:l,scale:i}),f+=s}return{canvas:{w:n,h:a},slots:u,marks:d}}function tn(){let{w:e,scale:t}=Zt(Mt),n=Qt(e),r=t*Pt,i=J.w*r,a=J.h*r,o=Ft.map(t=>{let o=(Nt-t.lift)*n;return{x:t.cx*e-i/2,y:o-a,scale:r}});return{canvas:{w:e,h:n},slots:o,marks:[]}}function nn(){let{w:e,scale:t}=Zt(Mt),n=Qt(e),r=[];for(let i of It){let a=t*i.scale,o=J.w*a,s=J.h*a,c=At*dt*a,l=o*2+c,u=i.cx*e-l/2,d=i.cy*n-s/2;r.push({x:u,y:d,scale:a}),r.push({x:u+o+c,y:d,scale:a})}return{canvas:{w:e,h:n},slots:r,marks:[]}}function rn(e,t,n){let r=Jt(e.mode,e.teamSize,t),i=r===`winners-cards`?tn():r===`winners-pairs`?nn():en(r);return{background:e.background,...i,cards:i.slots.map((e,t)=>n[t])}}var an=.16,on=50,sn=4,cn=.14,ln=.55,un=.285,dn=.032,fn=.06,pn=.9,mn=6,hn=.03,gn=4;function _n(e,t){return .299*e[t]+.587*e[t+1]+.114*e[t+2]}function vn(e,t,n){let r=[],i=-1,a=-1;for(let o=0;o<t;o++)_n(e,(n*t+o)*4)<on?(i<0&&(i=o),a=o):i>=0&&o-a>sn&&(r.push({start:i,end:a+1}),i=-1);return i>=0&&r.push({start:i,end:a+1}),r.filter(e=>e.end-e.start>=t*cn&&e.end-e.start<=t*ln)}function yn(e,t,n,r,i){let a=[],o=[];for(let n=r;n<i;n++){let r=[];for(let i of vn(e,t,n)){let e=a.find(e=>!r.includes(e)&&i.start<e.x1&&i.end>e.x0);e?(e.x0=Math.min(e.x0,i.start),e.x1=Math.max(e.x1,i.end),e.y1=n+1,r.push(e)):r.push({x0:i.start,x1:i.end,y0:n,y1:n+1})}for(let e of a)r.includes(e)||o.push(e);a=r}o.push(...a);let s;for(let e of o){let i=e.x1-e.x0,a=e.y1-e.y0;if(a<mn||i>t*ln||e.x0<t*hn||e.x1>t*.97)continue;let o=i/a;if(o<2.2||o>15)continue;let c=Math.abs(i/t-un)/un+Math.abs(a/n-dn)/dn/2+Math.abs(e.y0/n-(r===0?fn:pn))*6;(!s||c<s.score)&&(s={score:c,box:e})}if(!s)return;let{box:c}=s;return{x:c.x0-gn,y:c.y0-gn,w:c.x1-c.x0+8,h:c.y1-c.y0+8}}function bn(e,t,n){let r=Math.max(0,Math.min(e.x,t)),i=Math.max(0,Math.min(e.y,n));return{x:r,y:i,w:Math.min(e.w,t-r),h:Math.min(e.h,n-i)}}function xn(e,t=J.w,n=J.h){let r=Math.round(n*an),i=yn(e,t,n,0,r),a=yn(e,t,n,n-r,n);return{top:i&&bn(i,t,n),bottom:a&&bn(a,t,n)}}function Sn(e){let t=document.createElement(`canvas`);t.width=J.w,t.height=J.h;let n=t.getContext(`2d`,{willReadFrequently:!0});return n?(n.fillStyle=`#ffffff`,n.fillRect(0,0,J.w,J.h),n.drawImage(e,0,0,J.w,J.h),xn(n.getImageData(0,0,J.w,J.h).data)):{}}var X={w:64,h:96,ringX:11,ringY:16,url:`/card-frame-prints.png`},Cn=`100kservers|163,49,281,28,0|535,925,281,28,0|49
abandonedchurch|160,46,286,32,0|538,912,239,28,0|56
aerial|84,39,315,33,0|606,933,310,32,0|33
alchemist|155,51,281,30,0|517,923,281,30,0|24
alienalloy|197,46,270,32,0|546,919,273,32,0|21
apollo|365,44,273,28,0|365,930,273,30,0|32
arabiannights|168,32,286,32,0|530,928,276,32,0|36
arcademachine|79,37,407,28,0|446,932,323,33,0|131
arcana|186,42,278,30,0|541,928,268,28,0|36
archangel|231,49,297,26,0|525,926,286,28,0|73
archery|247,47,199,30,0|549,921,202,32,0|95
architectura|186,49,231,28,0|541,923,234,35,0|96
archlight|370,44,260,30,0|370,928,260,30,0|36
archon|367,40,268,28,0|365,932,273,30,0|36
artnouveau|157,40,289,32,0|556,919,294,32,0|20
ascendant|136,54,260,28,0|606,918,257,30,0|51
ashes|171,28,294,28,0|517,942,328,28,0|66
astrolabe|152,26,286,37,0|572,940,283,35,0|45
autumnbreeze|184,53,257,33,0|570,916,249,33,0|60
autumnview|160,40,281,35,0|538,919,234,32,0|76
aztecjungle|171,53,278,32,0|551,923,210,33,0|66
azureclaw|160,42,291,30,0|556,933,289,30,0|22
bamboostalks|157,37,283,39,0|549,925,283,37,0|73
banliang|163,42,265,30,0|554,928,268,30,0|107
barbecue|152,44,283,28,0|546,925,281,30,0|61
baroque|173,40,265,44,0|554,914,270,40,0|125
beach|165,49,273,28,0|543,928,226,28,0|92
beachtowel|178,42,265,35,0|564,919,252,35,0|51
beauty|147,35,276,40,0|514,923,273,40,0|89
bewitchedparchment|126,58,252,33,0|564,916,270,44,0|81
blacktiara|207,46,286,33,0|509,921,286,33,0|17
blackwidow|362,23,278,35,0|360,944,281,35,0|46
blaze|360,46,283,30,0|357,923,289,30,0|23
bloodmoonbite|352,30,299,32,0|354,939,294,30,0|37
bloodthorn|354,33,294,30,0|354,940,294,30,0|34
blossom|168,51,268,25,0|530,921,249,33,0|105
blueprint|189,47,231,28,0|543,921,228,28,0|87
boardwalk|336,37,328,33,0|336,933,328,32,0|44
boneconstruct|163,42,283,37,0|525,918,286,39,0|50
boneslasher|136,46,318,30,0|543,925,315,28,0|48
bookworm|207,47,192,33,0|556,907,192,33,0|105
borealsparkles|115,44,336,32,0|546,923,304,32,0|40
brass|165,47,278,30,0|543,921,239,32,0|69
brawler|157,37,283,47,0|509,916,320,44,0|138
bridesmaid|207,30,252,25,0|533,939,252,25,0|121
brokenmirror|150,44,260,32,0|564,944,273,32,0|39
bronzerank|152,47,312,28,0|538,925,310,30,0|43
bubblebath|210,42,265,42,0|525,916,268,42,0|90
bubblefountain|108,32,297,39,0|598,932,297,40,0|66
bubbletea|171,39,283,51,0|554,916,281,53,0|166
buccaneer|186,47,239,32,0|538,921,239,30,0|48
budokai|184,54,273,30,0|570,928,281,30,0|35
bunnybliss|365,46,270,30,0|367,923,268,30,0|36
bunnypaws|171,46,265,30,0|593,930,262,28,0|38
butler|147,25,294,54,0|591,928,291,49,0|172
butterflygarden|192,51,252,32,0|533,928,268,26,0|77
butterflywoods|155,25,278,35,0|564,942,283,37,0|49
cagedessence|147,47,310,30,0|546,921,310,32,0|33
candyland|171,44,273,32,0|554,923,239,32,0|123
carnations|163,47,278,30,0|554,921,281,30,0|57
carraramarble|152,28,286,32,0|535,935,286,32,0|33
carvedstone|144,51,320,35,0|541,933,318,33,0|41
casefiles|147,44,325,42,0|499,912,302,47,0|120
casino|176,54,265,28,0|538,914,236,28,0|80
catcafe|194,33,304,19,0|499,947,302,19,0|111
celestial|157,40,234,28,0|612,935,234,26,0|73
cemetary|181,44,260,32,0|538,916,278,33,0|49
championrank|173,39,307,28,0|520,935,307,28,0|48
chaosborn|357,44,289,35,0|357,921,289,35,0|31
chefskitchen|152,46,281,32,0|507,919,281,46,0|96
cherryberry|178,40,262,35,0|530,919,260,35,0|49
chess|163,33,273,44,0|522,926,268,46,0|104
chocodrizzle|354,39,286,32,0|365,928,273,32,0|21
chocolatebunny|184,47,239,30,0|564,916,247,30,0|63
chocolateorange|171,47,260,32,0|564,921,249,32,0|57
chocomint|142,46,323,30,0|549,923,312,32,0|40
chopsticks|184,44,268,35,0|525,926,265,33,0|38
chrome|202,51,257,25,0|564,919,236,21,0|98
circustent|171,51,265,25,0|533,921,231,25,0|86
classroom|163,46,286,40,0|528,918,241,40,0|221
cleave|362,46,278,32,0|362,930,278,25,0|39
coffeeshop|173,47,257,28,0|546,925,223,26,0|81
constellations|197,14,354,49,0|420,942,386,46,0|121
coralreef|152,40,291,35,0|522,939,260,37,0|74
corruptedtitanium|144,49,315,30,0|543,923,312,30,0|40
cosmicentity|134,46,268,32,0|609,923,265,32,0|35
cosmicwhirlwind|383,56,234,28,0|383,921,234,30,0|67
crimescene|150,40,291,42,0|517,921,294,40,0|75
crimsonbleed|139,46,315,32,0|546,921,320,35,0|44
crispwind|220,54,231,25,0|546,923,231,25,0|94
crow|168,51,270,25,0|538,926,239,25,0|86
crystal|168,49,276,30,0|533,923,255,32,0|72
crystallinelocket|178,53,247,26,0|572,918,247,26,0|78
crystalwings|73,51,307,30,0|601,940,325,26,0|66
cupidsarrow|184,42,273,26,0|559,930,247,28,0|93
cupidslock|184,42,273,26,0|559,930,247,28,0|93
cursedplace|184,49,239,30,0|538,921,236,30,0|59
cursedrelics|360,39,283,40,0|360,923,283,40,0|64
darkcathedral|168,46,273,30,0|562,921,276,32,0|25
darkiron|178,51,252,33,0|499,923,283,35,0|39
deathbringer|131,46,349,30,0|520,923,346,32,0|60
demonflame|176,37,299,32,0|535,939,312,32,0|34
desertrose|147,47,278,30,0|549,925,247,32,0|113
destiny|352,23,297,35,0|357,958,286,33,0|51
deviation|360,58,283,30,0|360,909,281,32,0|31
diamondrank|176,39,304,28,0|520,935,307,28,0|47
divineduality|160,39,273,37,0|562,923,276,37,0|49
divinity|184,42,265,35,0|541,918,215,37,0|109
djinnlamp|105,33,289,30,0|609,935,289,32,0|30
doton|92,44,299,30,0|606,928,302,32,0|25
dragonballs|160,42,289,42,0|559,916,286,42,0|95
dragonfruit|362,54,278,30,0|362,923,278,28,0|34
dragonhunt|163,49,281,30,0|501,925,276,30,0|68
dreadstone|129,46,270,30,0|604,928,268,30,0|29
earthen|144,61,297,30,0|559,911,299,30,0|44
easel|181,44,247,30,0|580,923,236,30,0|54
edofurin|199,42,281,30,0|546,925,268,33,0|46
eldritch|325,30,352,42,0|323,930,354,42,0|124
electrified|123,46,255,26,0|630,921,241,30,0|82
electrocell|165,47,278,30,0|543,926,234,30,0|61
elegance|97,63,283,32,0|588,937,310,32,0|36
elvenblossom|202,35,307,42,0|493,923,304,42,0|99
emperor|357,46,286,28,0|349,926,302,30,0|37
empyrean|121,39,320,39,0|619,937,297,44,0|93
enchantedgarden|155,56,265,30,0|583,930,268,30,0|33
enchantedstar|129,46,268,33,0|604,923,270,33,0|27
etherealgrasp|328,51,346,30,0|331,919,341,32,0|60
exoticbirds|160,51,283,23,0|483,921,294,33,0|103
explosion|362,56,276,32,0|365,916,276,30,0|42
faerieforest|168,46,273,33,0|541,923,231,32,0|55
fallen|336,14,328,32,0|344,942,315,40,0|85
fanservice|189,49,236,28,0|575,925,236,28,0|80
festivedinner|213,23,252,33,0|541,946,252,32,0|53
festivity|360,25,281,32,0|362,946,278,30,0|35
festivusfreeze|142,46,276,30,0|591,940,276,30,0|27
festivuslights|375,51,252,35,0|375,916,249,33,0|50
festivusnight|176,42,249,33,0|543,930,255,25,0|60
festivuspark|202,42,252,28,0|543,946,249,30,0|68
festivuspresents|160,49,320,30,0|525,937,318,32,0|45
fireandice|213,40,281,30,0|496,925,273,32,0|80
fireelement|160,46,312,33,0|528,919,344,35,0|59
fishingtrip|129,46,234,30,0|640,923,236,30,0|56
flameborn|370,33,257,30,0|370,937,257,28,0|51
flametemple|94,39,252,28,0|664,928,252,30,0|59
flowerbuds|365,42,273,28,0|365,930,270,35,0|39
flyingdragon|142,46,265,30,0|486,914,257,30,0|48
forbidden|168,42,260,30,0|570,928,262,30,0|41
fortress|173,56,270,26,0|549,932,228,26,0|92
fragrantbloom|370,51,262,28,0|370,926,262,30,0|41
frenchmaid|178,26,320,47,0|499,928,312,44,0|86
frills|210,42,260,32,0|535,930,262,30,0|47
frostborn|92,44,297,30,0|614,926,297,30,0|28
frostedglass|163,35,291,42,0|533,918,260,40,0|165
frostwood|165,46,273,30,0|562,928,273,28,0|32
fuselage|176,51,260,25,0|546,925,228,30,0|72
fuuton|139,44,315,30,0|551,925,318,30,0|43
gamingchair|113,49,262,30,0|625,944,262,28,0|43
gardenfountain|155,30,239,32,0|601,926,241,35,0|63
gardensnake|173,46,270,33,0|556,919,260,33,0|33
gazebo|173,77,286,26,0|580,947,234,28,0|96
geode|150,23,273,28,0|559,951,220,25,0|123
gildedstars|176,49,270,26,0|556,921,252,26,0|82
gingerbake|365,53,273,30,0|362,953,278,30,0|36
glinted|94,30,268,35,0|643,939,268,37,0|56
glory|150,44,281,32,0|570,923,283,32,0|21
goldenhour|362,42,276,30,0|362,932,276,30,0|32
goldennectar|367,46,268,30,0|367,928,268,30,0|30
goldrank|176,42,299,32,0|528,926,297,32,0|19
gothiccloak|108,49,344,35,0|612,914,299,32,0|65
gothicornament|126,37,318,47,0|556,919,318,47,0|141
gothictower|168,54,270,30,0|533,923,270,32,0|40
graspingshadows|147,44,286,32,0|533,923,315,30,0|32
grimrose|360,44,283,30,0|357,937,291,30,0|23
groomsman|205,30,273,25,0|514,940,273,25,0|87
grovedruid|236,46,331,35,0|522,918,336,33,0|75
hacker|184,46,234,30,0|577,921,236,28,0|63
halloweenporch|163,44,299,35,0|541,921,228,33,0|80
hangingscrolls|173,46,260,32,0|559,921,265,30,0|61
hannya|223,44,270,30,0|509,925,270,30,0|35
harpstring|113,67,304,39,0|585,898,304,42,0|107
hauntedharvest|129,46,265,30,0|606,923,265,30,0|35
hauntedstone|79,33,260,30,0|646,932,255,30,0|47
hauntedthicket|336,46,457,32,0|357,921,289,33,0|103
heartbreak|139,33,286,30,0|593,942,297,28,0|57
heartofsilver|168,35,268,46,0|522,935,265,46,0|132
heraldic|157,51,286,28,0|522,916,299,39,0|88
herbedroom|131,42,304,33,0|501,940,349,33,0|77
hexweave|352,44,299,39,0|344,923,312,39,0|66
higasa|168,51,260,28,0|538,923,252,33,0|47
holidaytreats|173,49,283,35,0|520,925,281,32,0|20
holovortex|171,40,268,30,0|562,930,268,28,0|38
holyknight|367,54,270,23,0|367,930,270,37,0|87
holyroman|163,47,286,33,0|538,925,239,33,0|37
honeycomb|100,47,344,46,0|572,909,336,42,0|130
husband|362,21,273,32,0|381,944,236,30,0|71
icecreamparlor|129,56,270,32,0|617,916,236,30,0|51
icecube|152,47,278,28,0|564,930,278,30,0|26
icicle|144,46,286,26,0|567,930,283,26,0|40
illusion|113,49,281,33,0|612,914,281,33,0|23
infinityvoid|152,21,270,28,0|580,953,273,30,0|58
interface|383,58,236,28,0|383,914,236,30,0|71
inwonderland|171,49,278,30,0|575,923,270,26,0|57
ironrank|163,46,289,30,0|583,933,273,28,0|30
islandgrotto|178,47,252,26,0|612,949,244,26,0|97
islandluau|21,25,488,32,0|677,921,244,33,0|156
jadecherrywood|178,51,241,30,0|580,923,236,32,0|49
jamboree|142,44,336,39,0|507,926,286,23,0|88
japanesealley|168,39,273,32,0|535,918,336,35,0|59
jewelrybox|173,42,249,32,0|525,923,260,33,0|38
jinglebells|84,25,270,35,0|648,951,273,35,0|54
jurassic|155,46,310,32,0|491,921,304,32,0|27
karutaanniversary2022|168,47,315,30,0|514,925,318,32,0|40
karutaanniversary2023|168,49,257,30,0|580,921,255,30,0|42
karutaanniversary2024|349,47,304,30,0|352,935,299,32,0|24
karutaanniversary2025|365,47,273,32,0|344,926,312,39,0|53
karutaanniversary2026|357,42,286,30,0|354,932,291,30,0|21
karutaboy|173,49,276,30,0|551,923,228,32,0|46
karutavice|184,46,234,30,0|585,928,236,28,0|59
katon|142,44,307,30,0|551,923,307,32,0|32
kawaiibento|163,47,270,33,0|499,930,273,35,0|34
kimono|121,26,357,21,0|470,954,451,21,0|210
kintsugi|165,58,278,28,0|543,935,226,26,0|126
kitsune|168,42,236,40,0|541,930,244,39,0|85
kominka|157,44,291,32,0|535,923,294,28,0|69
kraken|181,47,236,30,0|554,919,226,32,0|56
labpunk|129,42,299,30,0|562,921,304,30,0|36
lagoon|367,25,268,30,0|365,947,270,30,0|49
leatherbelt|165,37,294,44,0|538,918,260,44,0|101
legendrank|173,39,307,30,0|520,933,310,28,0|43
lich|176,77,247,28,0|554,926,270,28,0|68
lifedeath|150,47,331,32,0|522,925,268,30,0|90
lifeguard|134,46,260,30,0|612,923,257,30,0|40
lighthousestorm|144,44,241,32,0|667,916,249,32,0|44
livestream|142,37,244,32,0|619,954,244,32,0|51
livingdead|136,32,415,39,0|454,925,388,40,0|136
longhair|176,40,255,32,0|528,919,265,32,0|42
luminouswings|360,42,283,35,0|360,926,283,33,0|23
macawchief|228,42,278,32,0|507,930,281,32,0|24
madscientist|129,33,325,51,0|533,916,249,54,0|188
madteaparty|105,35,357,44,0|470,912,404,51,0|193
magicalgirl|173,56,276,28,0|538,921,236,37,0|106
magiclibrary|184,46,239,32,0|583,925,239,32,0|57
magitek|165,51,276,26,0|546,928,223,26,0|73
magitor|176,44,257,32,0|567,926,257,32,0|28
magus|163,49,278,30,0|538,923,239,30,0|111
mahou|360,44,281,28,0|357,928,286,28,0|40
malicetree|157,35,357,47,0|517,916,286,44,0|141
manekineko|171,47,268,28,0|567,921,268,28,0|56
mangaartist|186,44,228,32,0|564,919,189,32,0|105
manticore|113,54,328,25,0|562,925,331,26,0|82
mardigras|163,47,281,30,0|556,921,270,30,0|53
martialartist|176,46,255,35,0|525,925,255,35,0|79
mermaid|136,32,362,44,0|522,926,341,37,0|126
midnightbloom|352,51,299,32,0|352,919,299,32,0|26
midnightpetal|136,51,297,30,0|570,919,297,32,0|26
mingvase|165,49,268,28,0|559,923,270,28,0|66
mirroredenergy|383,46,236,30,0|383,925,236,28,0|60
mistletoeseason|178,44,244,32,0|577,919,247,30,0|71
mobilesuit|102,40,257,33,0|593,930,262,44,0|78
molten|155,46,291,30,0|554,926,294,30,0|24
monsterific|171,46,278,25,0|528,923,270,28,0|53
moonaltar|71,49,270,33,0|664,916,273,35,0|43
moonkingdom|155,25,234,28,0|522,939,247,35,0|100
moonlitbloom|370,46,262,30,0|367,926,265,30,0|38
morningdew|205,42,231,28,0|554,926,236,28,0|92
musicalnotes|199,42,252,28,0|559,928,255,30,0|76
nether|360,54,281,33,0|365,935,283,33,0|20
nightfestival|171,35,241,32,0|583,933,236,30,0|51
nightlotus|357,39,289,32,0|362,918,278,26,0|49
nightmare|165,44,286,32,0|556,926,294,28,0|42
nightooze|157,51,278,30,0|512,926,289,30,0|28
nightwalker|136,47,304,32,0|598,942,270,30,0|37
nimbuscloud|228,51,244,26,0|517,926,257,28,0|82
ninjutsu|173,37,260,46,0|520,916,265,44,0|103
noble|113,35,286,35,0|643,944,286,26,0|59
nordic|192,40,231,32,0|528,918,247,30,0|81
nova|349,7,304,32,0|349,961,304,32,0|59
noxious|213,46,244,30,0|549,926,244,30,0|51
nursesoffice|189,49,234,28,0|541,923,234,28,0|91
oceanic|375,49,252,32,0|370,930,262,32,0|42
omnitech|207,49,257,33,0|538,926,257,32,0|42
orbweaver|194,30,294,30,0|525,940,294,28,0|70
origami|157,46,336,30,0|530,926,260,28,0|107
ornamental|165,35,276,37,0|512,921,273,37,0|77
ornatestars|378,21,247,28,0|381,958,244,28,0|92
ostara|168,42,268,30,0|543,919,249,33,0|49
panda|173,19,262,32,0|562,940,220,32,0|113
parkpicnic|136,47,236,26,0|622,928,249,28,0|73
pastelcastle|165,53,273,32,0|543,926,228,32,0|48
pastelgeometry|115,40,278,30,0|514,930,286,30,0|24
pastelwisps|168,32,241,37,0|593,935,241,37,0|73
patchwork|160,44,283,33,0|528,921,249,32,0|100
peppermint|173,42,257,30,0|596,933,257,28,0|48
petals|181,49,239,32,0|583,923,236,30,0|49
phantomblade|142,42,315,32,0|549,926,315,33,0|34
phantomslament|360,44,281,32,0|360,926,281,32,0|15
pharaoh|163,58,276,26,0|570,933,278,28,0|48
pirate|165,46,278,32,0|514,923,283,32,0|33
pistilsuit|165,58,273,30,0|522,935,278,30,0|45
plasmagun|147,46,294,30,0|562,926,294,30,0|25
platinumrank|173,39,310,28,0|517,923,310,30,0|48
pocketpet|341,33,320,49,0|257,907,491,74,0|227
polaroid|126,46,234,30,0|646,925,234,28,0|86
polishedlocket|213,54,228,26,0|562,916,244,25,0|96
poolside|152,46,278,32,0|512,912,289,39,0|85
popidol|199,33,236,32,0|549,926,236,32,0|57
prehistoric|160,42,315,39,0|509,916,344,46,0|115
presenttime|118,65,234,32,0|667,935,231,32,0|68
primrose|341,44,320,26,0|357,933,289,32,0|63
prisonbreak|105,47,234,28,0|661,923,234,30,0|62
prototype|81,26,386,32,0|533,942,386,33,0|100
pumpkinking|168,49,276,26,0|546,923,273,26,0|50
pumpkinseason|160,47,270,30,0|533,921,270,33,0|62
rabbithole|173,46,249,26,0|533,923,252,26,0|75
radiance|352,37,297,32,0|352,933,299,32,0|20
rainbowgalaxy|171,47,286,30,0|543,923,231,32,0|67
rainforest|171,49,273,30,0|499,916,297,35,0|41
raiton|102,44,294,30,0|601,921,294,32,0|24
raven|150,54,289,35,0|564,912,286,33,0|32
ravenscript|472,56,260,28,0|257,918,270,30,0|81
rebellion|192,32,278,28,0|533,939,281,28,0|43
reclaimedbynature|186,54,236,32,0|509,925,291,32,0|39
regent|346,18,310,32,0|349,925,310,30,0|53
renaissance|136,23,299,32,0|564,951,291,33,0|57
ripple|349,35,304,30,0|346,933,307,32,0|36
ritual|97,46,270,32,0|643,923,255,32,0|28
robotic|239,56,215,26,0|559,918,257,25,0|96
roseknight|63,37,304,32,0|572,925,278,33,0|39
royalprincess|163,49,286,32,0|538,932,286,30,0|43
royalty|100,58,273,30,0|622,914,273,32,0|42
rozen|215,74,218,26,0|535,919,218,23,0|118
ruineddragon|168,44,312,33,0|522,930,297,33,0|44
runic|383,61,236,28,0|383,912,236,28,0|79
runicfrost|110,54,257,33,0|630,912,257,33,0|43
rusticspringtide|194,46,339,32,0|451,939,341,32,0|51
rustyfortress|160,49,320,30,0|499,925,320,30,0|55
sakurakatana|378,26,265,30,0|598,942,262,32,0|43
sakurasnack|163,35,339,40,0|449,926,341,39,0|114
saloonbrawl|160,44,302,32,0|501,928,299,32,0|19
samurai|115,44,323,30,0|541,926,294,30,0|49
sandcastle|160,61,234,30,0|554,928,239,30,0|63
sanguinewisps|155,46,270,30,0|580,925,262,28,0|44
scarletastral|147,60,286,30,0|572,911,283,30,0|35
scimitarfight|163,51,278,28,0|528,918,241,26,0|69
seaglass|365,47,273,32,0|365,928,273,30,0|24
sealedgraveyard|163,49,268,28,0|572,928,268,28,0|40
seamster|192,51,260,30,0|504,911,294,42,0|75
seatemple|352,46,299,37,0|370,921,262,35,0|52
serpenttemple|123,46,383,32,0|451,926,381,32,0|76
shadowborn|129,44,312,32,0|556,923,315,32,0|31
shadowglass|192,49,255,33,0|562,925,231,33,0|55
shadowneedlework|370,44,262,39,0|360,918,283,46,0|89
shatteredplumes|105,42,312,37,0|572,925,318,33,0|51
sheeppuff|176,42,283,35,0|499,928,307,30,0|37
shibainu|121,44,239,32,0|614,902,239,32,0|64
shimmer|147,51,289,30,0|564,921,289,30,0|24
shiningdiamond|165,58,283,32,0|509,923,286,33,0|43
shisa|150,46,273,32,0|535,926,265,32,0|24
shoji|357,44,286,30,0|346,932,283,35,0|35
shortbread|192,28,236,26,0|567,942,241,30,0|93
showman|163,63,278,25,0|538,921,299,28,0|103
silentburial|365,33,270,39,0|367,932,268,35,0|52
silverrank|202,46,276,30,0|520,919,302,30,0|36
simulation|176,46,257,30,0|520,923,255,28,0|48
sinisterreach|160,46,276,30,0|564,923,281,30,0|26
skipbeat|339,51,304,30,0|344,916,304,28,0|49
slums|163,54,268,30,0|541,923,220,39,0|97
smithyforge|155,40,276,32,0|530,939,268,30,0|36
snowday|147,53,283,28,0|585,923,281,28,0|35
snowdrop|163,44,260,32,0|559,928,281,32,0|49
snowedin|173,61,249,32,0|583,935,241,32,0|58
snowfire|357,47,289,32,0|362,923,278,32,0|18
snowglobe|165,42,265,32,0|572,932,265,30,0|27
snowlands|165,47,278,30,0|562,925,226,30,0|82
snowtree|171,40,239,39,0|538,923,231,39,0|88
solisfairsip|173,49,262,26,0|570,921,265,26,0|58
solisfairstand|165,49,268,32,0|646,919,236,32,0|47
solisfairswirl|365,46,270,30,0|381,946,236,32,0|50
solsticelantern|147,25,265,30,0|588,954,265,30,0|55
spaceship|173,40,257,40,0|541,919,223,39,0|113
spectralsigils|113,46,257,32,0|627,923,268,32,0|35
spellbook|344,21,315,32,0|336,942,336,35,0|66
spiderlily|202,60,273,33,0|488,909,307,39,0|73
spiderqueen|102,49,268,28,0|656,935,262,26,0|48
spirit|176,49,265,26,0|507,923,289,28,0|77
spiritsilk|357,51,283,39,0|362,907,273,37,0|76
springbreeze|163,49,257,30,0|580,923,260,28,0|45
springcrafts|157,30,302,53,0|509,914,307,47,0|151
springglimmer|142,47,257,30,0|572,918,257,30,0|42
springhatchling|304,51,394,37,0|302,914,394,37,0|119
springlilies|171,40,276,30,0|556,932,276,30,0|25
springrain|160,47,265,30,0|564,923,291,35,0|38
springtideserenity|378,33,247,30,0|378,942,247,28,0|62
springtidetimber|181,46,241,32,0|580,923,244,32,0|40
springtidetreats|155,40,297,42,0|520,918,276,37,0|73
springtidevibes|142,53,297,28,0|567,935,297,30,0|49
springwhimsy|142,40,294,42,0|543,923,294,44,0|102
stackeddeck|168,42,291,35,0|535,926,286,30,0|41
stainedglass|160,47,289,33,0|556,926,220,30,0|75
starrysky|165,51,276,28,0|549,925,220,28,0|86
starshine|357,33,289,37,0|357,932,286,39,0|48
startertown|184,28,260,28,0|546,944,276,26,0|96
steampulse|144,42,297,32,0|554,928,297,32,0|17
stellar|354,46,294,30,0|354,925,294,32,0|21
strawberrydessert|181,30,281,28,0|541,937,281,28,0|57
submarine|168,49,273,28,0|543,925,228,32,0|75
suiton|118,46,278,32,0|606,919,278,30,0|27
summersplash|126,47,252,30,0|619,925,252,30,0|46
suncatcher|370,37,270,28,0|388,949,236,32,0|64
sundae|176,51,276,26,0|551,928,226,26,0|72
superhero|383,49,236,28,0|383,925,234,28,0|65
susanoo|160,47,286,28,0|562,921,281,28,0|34
sushi|147,51,318,30,0|538,930,268,30,0|66
sweetheart|108,18,283,33,0|609,935,286,32,0|44
swordsman|150,49,281,28,0|572,925,281,28,0|33
tanglung|173,40,252,32,0|564,926,265,33,0|67
tao|176,49,265,32,0|549,923,262,32,0|32
tarotcard|181,39,241,32,0|533,921,241,40,0|102
tatami|134,44,189,19,0|680,939,189,19,0|173
tetromino|184,44,236,30,0|538,919,234,30,0|59
tetsuo|181,46,234,28,0|541,925,234,28,0|67
textingbuddy|139,49,286,30,0|593,937,281,28,0|108
thelight|113,46,294,30,0|596,928,291,30,0|23
thenutcracker|189,46,286,35,0|535,918,265,37,0|46
tiara|157,46,289,37,0|533,926,255,32,0|73
tipsy|186,47,234,28,0|575,923,231,26,0|110
titanscales|108,39,270,30,0|627,935,270,32,0|27
tombrelic|168,47,270,30,0|543,923,218,28,0|91
toploader|150,40,249,32,0|601,928,249,30,0|45
toymecha|186,49,228,26,0|538,923,244,26,0|94
tpd|157,42,312,37,0|507,926,286,35,0|47
tranquilblossom|365,47,273,30,0|352,907,297,30,0|61
treefrog|92,25,394,67,0|514,909,394,67,0|189
tribalchief|168,49,281,32,0|538,925,281,30,0|17
tropicalflame|142,74,304,32,0|567,937,289,28,0|56
undeaddomain|157,46,276,32,0|570,928,273,30,0|25
undine|362,49,278,32,0|365,918,270,30,0|31
valleyelegance|360,46,283,32,0|362,925,278,30,0|18
vaporwave|367,51,262,32,0|370,926,257,33,0|30
vendingmachine|381,40,239,30,0|381,939,239,30,0|55
venicecarnival|168,51,268,23,0|549,926,213,23,0|115
verdant|160,30,328,32,0|512,935,333,32,0|64
vizier|157,46,278,32,0|541,921,276,32,0|17
voidspawn|131,47,320,30,0|554,925,320,30,0|43
volcanic|165,47,278,33,0|554,921,220,32,0|75
volleyball|165,42,273,35,0|520,939,273,37,0|65
vortexprime|354,51,252,23,0|370,935,247,23,0|87
wanted|84,42,257,32,0|654,926,257,32,0|41
warmmantle|373,53,249,28,0|373,926,283,32,0|52
warmrain|144,33,286,33,0|606,928,291,32,0|45
waterelement|79,39,312,35,0|491,933,278,32,0|36
watermelonjuice|168,68,249,21,0|585,904,249,21,0|139
watervial|383,46,236,30,0|383,923,236,30,0|55
whirlpool|168,46,265,35,0|528,919,255,33,0|51
wife|373,53,260,32,0|362,926,278,28,0|43
wildwaters|94,39,294,40,0|622,923,286,32,0|47
wildwest|181,46,247,30,0|533,919,244,33,0|50
winenebula|147,25,291,32,0|562,949,286,33,0|34
winnerspodium|134,39,333,33,0|504,928,331,33,0|50
wintercampfire|136,47,278,32,0|606,916,276,39,0|41
winterpostcard|173,49,236,30,0|588,921,236,28,0|61
winterwonderland|362,28,270,32,0|365,937,268,32,0|29
witchaltar|244,28,294,32,0|499,949,302,28,0|60
witchsbrew|184,39,265,40,0|525,916,257,37,0|76
witchsbroom|173,49,291,30,0|546,926,278,23,0|61
wizardshut|45,14,283,42,0|583,923,268,37,0|84
wrapped|55,51,281,30,0|667,926,281,30,0|22
yakuza|362,56,262,42,0|383,925,231,40,0|100
yearoftheboar|375,47,252,32,0|373,928,255,30,0|38
yearofthedog|370,47,255,32,0|370,928,255,32,0|31
yearofthedragon|373,47,255,30,0|373,926,257,32,0|45
yearofthehorse|375,46,252,30,0|375,926,252,28,0|48
yearofthemonkey|375,51,252,30,0|375,930,252,32,0|35
yearoftheox|375,44,252,30,0|375,928,252,30,0|42
yearoftherabbit|375,42,255,30,0|375,923,255,30,0|48
yearoftherat|375,46,252,30,0|375,925,252,32,0|42
yearoftherooster|373,46,257,30,0|373,925,257,32,0|34
yearofthesheep|375,46,252,30,0|375,925,252,32,0|38
yearofthesnake|375,42,252,30,0|375,925,252,30,0|45
yearofthetiger|375,46,252,30,0|375,925,252,32,0|46
yinandyang|173,23,286,28,0|541,953,286,25,0|81
yulesleigh|152,26,265,32,0|588,947,262,32,0|44
zenith|160,49,307,30,0|562,923,286,30,0|35`,Z={x:10/J.w,y:10/J.h,w:254/J.w,h:380/J.h},wn={x:0,y:0,w:1,h:1},Tn=.5,En=.12,Dn=6,On=.05,kn=8,An=16,jn=1/12,Mn=110,Nn=150,Pn=[];for(let e=0;e<X.h;e++)for(let t=0;t<X.w;t++)(t<X.ringX||t>=X.w-X.ringX||e<X.ringY||e>=X.h-X.ringY)&&Pn.push(e*X.w+t);var Q=Pn.length,Fn=new Int32Array(Q*4).fill(-1);{let e=new Map(Pn.map((e,t)=>[e,t]));for(let[t,n]of Pn.entries()){let r=n%X.w,i=Math.floor(n/X.w),a=0;for(let[n,o]of[[-1,0],[1,0],[0,-1],[0,1]]){let s=r+n,c=i+o;if(s<0||c<0||s>=X.w||c>=X.h)continue;let l=e.get(c*X.w+s);l!==void 0&&(Fn[t*4+a++]=l)}}}var In;function Ln(){return In??=Cn.trim().split(`
`).map(e=>{let[t,n,r,i]=e.split(`|`),a=n.split(`,`).map(Number),o=r.split(`,`).map(Number);return{id:t,top:a.slice(0,4),bottom:o.slice(0,4),pale:[a[4]===1,o[4]===1],score:Number(i)}}),In}function Rn(e,t=0){let n=new Float32Array(Q);for(let r=0;r<Q;r++){let i=e[t+r],a=1;for(let n=r*4;n<r*4+4&&Fn[n]>=0;n++)i+=e[t+Fn[n]],a++;n[r]=e[t+r]-i/a}return n}function zn(e,t,n){let r=Ln();if(t!==Q||n<r.length*2)throw Error(`frame sprite is ${t}x${n}, expected ${Q}x${r.length*2}`);let i=new Uint8Array(r.length*Q),a=new Uint8Array(r.length*Q),o=new Uint8Array(r.length*Q);for(let n=0;n<r.length;n++){for(let o=0;o<Q;o++)i[n*Q+o]=e[(n*t+o)*4],a[n*Q+o]=e[((r.length+n)*t+o)*4];o.set(Bn(a.subarray(n*Q,(n+1)*Q)),n*Q)}let s=new Float32Array(r.length*Q);for(let e=0;e<r.length;e++)s.set(Rn(i,e*Q),e*Q);return{frames:r,prints:i,coverage:a,weights:o,relief:s}}function Bn(e){let t=e.map(e=>e>=255?255:0),n=new Uint8Array(Q),r=0;for(let e=0;e<Q;e++){if(!t[e])continue;let i=!0;for(let n=e*4;n<e*4+4&&Fn[n]>=0;n++)if(!t[Fn[n]]){i=!1;break}i&&(n[e]=255,r++)}return r>=Q*jn?n:t}function Vn(e,t,n,r=0,i=0){let{w:a,h:o}=X,s=Math.round(Z.x*t)+r,c=Math.round(Z.y*n)+i,l=Math.round(Z.w*t),u=Math.round(Z.h*n),d=new Float32Array(Q);for(let[r,i]of Pn.entries()){let f=i%a,p=Math.floor(i/a),m=s+Math.floor(f*l/a),h=s+Math.max(Math.floor(f*l/a)+1,Math.floor((f+1)*l/a)),g=c+Math.floor(p*u/o),_=c+Math.max(Math.floor(p*u/o)+1,Math.floor((p+1)*u/o)),v=0,y=0;for(let r=g;r<_;r++)for(let i=m;i<h;i++){if(i<0||r<0||i>=t||r>=n)continue;let a=(r*t+i)*4,o=e[a],s=e[a+1],c=e[a+2];v+=(Math.max(o,s,c)+Math.min(o,s,c))/2,y++}d[r]=y?v/y:0}return d}function Hn(e,t,n,r){let i=0,a=0,o=0;for(let s=0;s<Q;s++){let c=r[n+s];c&&(i+=c,a+=c*e[s],o+=c*t[n+s])}if(i<Q*255*On)return-1;let s=a/i,c=o/i,l=0,u=0,d=0;for(let i=0;i<Q;i++){let a=r[n+i];if(!a)continue;let o=e[i]-s,f=t[n+i]-c;l+=a*o*f,u+=a*o*o,d+=a*f*f}return l/Math.sqrt(u*d+1e-9)}function Un(e,t,n,r){let i=r*Q,a=Hn(e,n.prints,i,n.weights);return a===-1?-1:(a+Hn(t,n.relief,i,n.weights))/2}function Wn(e,t){let[n,r,i,a]=e;return{x:(t.x+n/1e3*t.w)*J.w,y:(t.y+r/1e3*t.h)*J.h,w:i/1e3*t.w*J.w,h:a/1e3*t.h*J.h}}function Gn(e,t,n=Z){return{id:e.id,score:Math.round(t*1e3)/1e3,inset:n,confidence:e.score,maskUrl:`/card-frame-masks/${e.id}.png`,redactions:[Wn(e.top,n),Wn(e.bottom,n)]}}function Kn(e,t,n=kn){let r=Rn(e);return t.frames.map((n,i)=>({frame:n,score:Un(e,r,t,i)})).sort((e,t)=>t.score-e.score).slice(0,n).map(e=>Gn(e.frame,e.score))}function qn(e,t,n,r,i){let a=new Map(r.frames.map((e,t)=>[e.id,t])),o=new Map(i.map(e=>[e.id,e]));for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){if(!s&&!i)continue;let c=Vn(e,t,n,s,i),l=Rn(c);for(let[e,t]of o){let n=a.get(e),i=Un(c,l,r,n);i>t.score&&o.set(e,Gn(r.frames[n],i))}}return[...o.values()].sort((e,t)=>t.score-e.score)}function Jn(e,t,n,r){let i=t/J.w,a=n/J.h,o=Math.round((r.x+r.w*.15)*i),s=Math.round((r.x+r.w*.85)*i),c=Math.round((r.y+r.h*.2)*a),l=Math.round((r.y+r.h*.8)*a),u=0,d=0;for(let r=Math.max(0,c);r<Math.min(n,l);r++)for(let n=Math.max(0,o);n<Math.min(t,s);n++){let i=(r*t+n)*4;u+=.299*e[i]+.587*e[i+1]+.114*e[i+2],d++}return d?u/d:255}function Yn(e,t,n,r,i){let a=i.frames.find(e=>e.id===r.id);return a?r.redactions.every((r,i)=>{let o=Jn(e,t,n,r);return a.pale[i]?o>Nn:o<Mn}):!1}function Xn(e,t){return e.redactions.every((e,n)=>{let r=t.redactions[n];return Math.abs(e.x-r.x)<=Dn&&Math.abs(e.y-r.y)<=Dn&&Math.abs(e.w-r.w)<=Dn&&Math.abs(e.h-r.h)<=Dn})}function Zn(e){let t=e[0];if(!t||t.score<Tn)return;let n=e.slice(1).find(e=>!Xn(e,t));if(!(n&&t.score-n.score<En))return t}function Qn(e,t,n,r,i=Z){let a=Zn($n(e,t,n,r));return!a||i===Z?a:Gn(r.frames.find(e=>e.id===a.id),a.score,i)}function $n(e,t,n,r){return qn(e,t,n,r,Kn(Vn(e,t,n),r,An)).filter(i=>Yn(e,t,n,i,r))}var er;function tr(){return er??=(async()=>{try{let e=await Xe(rt(X.url)),t=document.createElement(`canvas`);t.width=e.naturalWidth,t.height=e.naturalHeight;let n=t.getContext(`2d`,{willReadFrequently:!0});if(!n)throw Error(`no 2d context`);return n.drawImage(e,0,0),zn(n.getImageData(0,0,t.width,t.height).data,t.width,t.height)}catch(e){throw er=void 0,e}})(),er}async function nr(e){let t=await tr(),n=document.createElement(`canvas`);n.width=J.w,n.height=J.h;let r=n.getContext(`2d`,{willReadFrequently:!0});if(!r)return;let i;for(let n of[Z,wn]){r.fillStyle=`#ffffff`,r.fillRect(0,0,J.w,J.h),n===Z?r.drawImage(e,0,0,J.w,J.h):r.drawImage(e,Z.x*J.w,Z.y*J.h,Z.w*J.w,Z.h*J.h);let a=r.getImageData(0,0,J.w,J.h).data,o=Qn(a,J.w,J.h,t,n);o&&(!i||o.score>i.score)&&(i=o)}return i}var rr={width:.283,height:.032};function ir(){return[{x:70,y:6,w:134,h:30},{x:78,y:362,w:118,h:30}]}function ar(e){let[t,n]=ir(),r=!!(e.top||e.bottom);return{redactions:[e.top??t,e.bottom??n],detect:r?`pixel`:`fallback`}}async function or(e,t){if(!t)return{...e,redactions:ir(),detect:`fallback`};try{let n=await nr(t);if(n)return{...e,redactions:n.redactions,mask:{url:n.maskUrl,inset:n.inset},detect:`frame`,frame:n.id}}catch(e){console.warn(`cc-gen: frame matching failed, scanning instead`,e)}try{return{...e,...ar(Sn(t))}}catch{return{...e,redactions:ir(),detect:`fallback`}}}function sr(e){return e.detect===`pixel`||e.detect===`fallback`}function cr(e,t){if(!t)return[e];let n=Math.min(e.x,t.x),r=Math.min(e.y,t.y),i=Math.max(e.x+e.w,t.x+t.w)-n,a=Math.max(e.y+e.h,t.y+t.h)-r;return i<e.w+t.w&&a<e.h+t.h?[{x:n,y:r,w:i,h:a}]:[e,t]}async function lr(e,t){if(sr(e))try{let{readPlates:n}=await L(async()=>{let{readPlates:e}=await import(`./BeQUog31.js`);return{readPlates:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),r=await n(t);if(!r.top&&!r.bottom)return;let[i,a]=e.redactions;return{...e,redactions:[...cr(i,r.top),...cr(a,r.bottom)],detect:r.top&&r.bottom?`ocr`:e.detect}}catch(e){console.warn(`cc-gen: could not read the card text`,e);return}}function ur(e){let t=Math.max(8,Math.min(e.w,J.w)),n=Math.max(8,Math.min(e.h,J.h));return{w:t,h:n,x:Math.max(0,Math.min(e.x,J.w-t)),y:Math.max(0,Math.min(e.y,J.h-n))}}var dr=`draft`,fr=`winners`,pr=`application/x-cardgen-slot`;function mr(){return Math.random().toString(36).slice(2,10)}function hr(){let e=E(`setup`),t=E(),n=E(`versus`),r=E(`singles`),i=E([]),a=E([]),o=E(null),s=E({}),c=E({}),l=E(!1),u=E(``),d=E(``),f=E(``),p;function m(e){f.value=e,clearTimeout(p),p=setTimeout(h,5e3)}function h(){clearTimeout(p),f.value=``}let g=`Some cards with the same owner are against each other`,_=`Please insert valid image file (${et})`;function v(e){return $e(e)?!0:(m(_),!1)}async function y(e){let t=await Ye(e),n=new Image;return n.src=t.src,await n.decode(),k(await or(t,n))}function b(e,t){let n=n=>n&&n.src===e&&n.detect!==`manual`?t:n;i.value=i.value.map(n),a.value=a.value.map(e=>({...e,cards:e.cards.map(n)})),o.value&&={...o.value,cards:o.value.cards.map(n)}}function x(e){sr(e)&&(async()=>{try{let t=new Image;t.src=e.src,await t.decode();let n=await lr(e,t);n&&b(e.src,k(n))}catch(e){console.warn(`cc-gen: could not refine the mask`,e)}})()}function S(e,i){return t.value?rn({background:t.value,mode:n.value,teamSize:r.value},e,i):null}async function C(e){if(v(e)){d.value=``;try{let n=k(await Ye(e));Qe(t.value),t.value=n}catch{d.value=`That file could not be read as an image.`}}}function w(){let e=Yt(`winners`,r.value,`pair`),t=i.value.slice(0,e);for(;t.length<e;)t.push(void 0);i.value=t}function T(e){n.value=e}function D(e){e!==r.value&&(r.value=e,se(),o.value=null,w())}let O=N(()=>!!t.value);function A(){O.value&&(w(),e.value=`build`)}function j(){e.value=`setup`}async function M(e,t){if(v(t)){d.value=``;try{let n=await y(t),r=i.value.slice();Qe(r[e]),r[e]=n,i.value=r,x(n)}catch{d.value=`That card could not be read as an image.`}}}function P(e,t){let n=i.value.slice();n[e]=k(t),i.value=n}function F(e){let t=i.value.slice();Qe(t[e]),t[e]=void 0,i.value=t}let ee=N(()=>S(`pair`,i.value)),I=N(()=>i.value.length>0&&i.value.every(Boolean));async function te(){let e=ee.value;if(!e||!I.value||l.value)return;let t=await St(Ct(),`png`);if(t){l.value=!0,d.value=``;try{await t.write(await yt(e))}catch{d.value=`The image could not be generated.`}finally{l.value=!1}}}function ne(e){ie();let t=Bt(r.value,e);o.value={id:mr(),size:e,cards:Array.from({length:t},()=>void 0),editing:!1}}function L(e){let t=a.value.find(t=>t.id===e);t&&(o.value={id:e,size:t.size,cards:t.cards.slice(),editing:!0})}async function R(e,t){if(o.value&&v(t)){d.value=``;try{let n=await y(t),r=o.value.cards.slice(),i=r[e];for(let e of Ze([i],z()))Qe(e);r[e]=n,o.value={...o.value,cards:r},x(n)}catch{d.value=`That card could not be read as an image.`}}}function z(){return o.value?.editing?a.value.find(e=>e.id===o.value.id)?.cards??[]:[]}function B(e,t){if(!o.value)return;let n=o.value.cards.slice();n[e]=k(t),o.value={...o.value,cards:n}}function re(e){if(!o.value)return;let t=o.value.cards.slice();for(let n of Ze([t[e]],z()))Qe(n);t[e]=void 0,o.value={...o.value,cards:t}}function ie(){let e=o.value;if(e)for(let t of Ze(e.cards,z()))Qe(t);o.value=null}let ae=N(()=>!!o.value&&o.value.cards.every(Boolean)),V=N(()=>o.value?S(o.value.size,o.value.cards):null);function H(){let e=o.value;if(!e||!ae.value)return;let t={id:e.id,size:e.size,cards:e.cards.slice()},n=a.value.findIndex(t=>t.id===e.id);if(n>=0){let e=a.value.slice();for(let r of Ze(e[n].cards,t.cards))Qe(r);e[n]=t,a.value=e}else a.value=[...a.value,t];o.value=null}function oe(e){let t=a.value.find(t=>t.id===e);if(t){o.value?.id===e&&ie();for(let e of t.cards)Qe(e);a.value=a.value.filter(t=>t.id!==e)}}function se(){for(let e of a.value)for(let t of e.cards)Qe(t);a.value=[]}function ce(){ie(),se()}function U(e){return(e&&s.value[e.src])??``}let le=N(()=>{let e=new Map;for(let t of[...a.value.map(e=>e.cards),o.value?.cards??[]])for(let n of t){let t=U(n).trim(),r=Ut(t);r&&!e.has(r)&&e.set(r,t)}return e});function ue(e,t){let n=Ut(U(e));s.value[e.src]=t,c.value=kt(c.value,new Set(le.value.keys()),n,Ut(t))}function de(e){let t=Ut(U(e));return t?c.value[t]:void 0}function fe(e){let t=Ut(U(e)),n={};for(let[e,r]of le.value){let i=c.value[e];i&&e!==t&&(n[i]=r)}return n}function pe(e,t){let n=Ut(U(e));if(!n||fe(e)[t])return;let r=kt(c.value,new Set(le.value.keys()));c.value={...r,[n]:t}}async function me(e){let t=[...e],n=t.filter($e);if(n.length<t.length&&m(_),n.length&&!l.value){l.value=!0,d.value=``;try{let e=[];for(let[t,r]of n.entries())u.value=`Reading ${t+1} of ${n.length}`,e.push(await y(r));let{sizes:t,leftover:i}=Vt(r.value,e.length),s=[],c=0;for(let n of t){let t=Bt(r.value,n);s.push({id:mr(),size:n,cards:e.slice(c,c+t)}),c+=t}if(a.value=[...a.value,...s],i>0){ie();let t=e.slice(c),n=Bt(r.value,`pair`);o.value={id:mr(),size:`pair`,editing:!1,cards:Array.from({length:n},(e,n)=>t[n])}}e.forEach(x)}catch{d.value=`Those cards could not all be read as images.`}finally{l.value=!1,u.value=``}}}function he(){if(!a.value.length)return;o.value?.editing&&ie();let e={ownerOf:U,perSide:r.value===`duos`?2:1},t=Ht(a.value.map(e=>e.cards),Math.random,e);a.value=a.value.map((e,n)=>({...e,cards:t[n]})),Gt(t,e)>0?m(g):f.value===g&&h()}let W=E(null),G=E(null);function ge(e){if(e)return e.scope===`draft`?o.value?.cards[e.index]:e.scope===`winners`?i.value[e.index]:a.value.find(t=>t.id===e.scope)?.cards[e.index]}function _e(e,t){if(!e||e.scope===t.scope&&e.index===t.index)return!1;let n=e=>e===`draft`||e===`winners`;if(n(e.scope)||n(t.scope))return e.scope===t.scope;let r=o.value?.editing?o.value.id:null;return!r||e.scope!==r&&t.scope!==r}function ve(e,t){W.value={scope:e,index:t},G.value=null}function ye(e,t){let n=G.value;n&&n.scope===e&&n.index===t||_e(W.value,{scope:e,index:t})&&(G.value={scope:e,index:t})}function be(e,t){let n=G.value;n&&n.scope===e&&n.index===t&&(G.value=null)}function xe(){W.value=null,G.value=null}function Se(e,t){let n=W.value,r=G.value;if(n&&r){if(r.scope===e&&r.index===t)return ge(n);if(n.scope===e&&n.index===t)return ge(r)}}function Ce(e,t){let n=W.value,r={scope:e,index:t};if(xe(),!_e(n,r)||!n)return;if(n.scope===`draft`){if(!o.value)return;let e=o.value.cards.slice(),t=e[n.index];e[n.index]=e[r.index],e[r.index]=t,o.value={...o.value,cards:e};return}if(n.scope===`winners`){let e=i.value.slice(),t=e[n.index];e[n.index]=e[r.index],e[r.index]=t,i.value=e;return}let s=ge(n),c=ge(r);a.value=a.value.map(e=>{if(e.id!==n.scope&&e.id!==r.scope)return e;let t=e.cards.slice();return e.id===n.scope&&(t[n.index]=c),e.id===r.scope&&(t[r.index]=s),{...e,cards:t}})}function we(e){return S(e.size,e.cards)}let K=N(()=>a.value.length>0);async function Te(e){let t=a.value.findIndex(t=>t.id===e),n=a.value[t];if(!n||l.value)return;let r=await St(wt(t,n.size),`png`);if(r){l.value=!0,d.value=``;try{let e=we(n);e&&await r.write(await yt(e))}catch{d.value=`The image could not be generated.`}finally{l.value=!1}}}async function Ee(){if(!K.value||l.value)return;let e=a.value,t=e.length===1?e[0]:void 0,n=t?await St(wt(0,t.size),`png`):await St(Et(),`zip`);if(n){l.value=!0,d.value=``;try{if(t){let e=we(t);e&&await n.write(await yt(e))}else{let t=[];for(let[n,r]of e.entries()){u.value=`Rendering ${n+1} of ${e.length}`;let i=we(r);i&&t.push({name:wt(n,r.size),blob:await yt(i)})}u.value=`Packing the archive`,await n.write(await Tt(t))}}catch{d.value=`The download could not be generated.`}finally{l.value=!1,u.value=``}}}return{step:e,background:t,mode:n,teamSize:r,winnersCards:i,matchups:a,draft:o,busy:l,progress:u,error:d,toast:f,dismissToast:h,canAdvance:O,winnersScene:ee,winnersReady:I,draftScene:V,draftReady:ae,versusReady:K,dragFrom:W,setBackground:C,setMode:T,setTeamSize:D,next:A,back:j,setWinnersCard:M,updateWinnersCard:P,clearWinnersCard:F,downloadWinners:te,startDraft:ne,editMatchup:L,setDraftCard:R,updateDraftCard:B,clearDraftCard:re,cancelDraft:ie,commitDraft:H,removeMatchup:oe,clearAll:ce,ownerOf:U,setOwner:ue,ownerColor:de,colorHolders:fe,setOwnerColor:pe,addMulti:me,shuffleMatchups:he,beginDrag:ve,hoverSlot:ye,leaveSlot:be,endDrag:xe,pendingAt:Se,dropOn:Ce,sceneForMatchup:we,downloadMatchup:Te,downloadMatchups:Ee}}var gr;function $(){return gr??=hr()}var _r={class:`flex w-full flex-col gap-8 rounded-2xl bg-surface p-6 md:p-10`},vr={class:`grid gap-10 lg:grid-cols-[minmax(0,calc(var(--preview-max-h)*5/3))_minmax(24rem,1fr)] lg:items-center`},yr={class:`flex flex-col items-center gap-3`},br=[`src`],xr={key:1,class:`grid h-full place-items-center px-4 text-center text-sm text-muted`},Sr={class:`max-w-prose text-center text-xs leading-relaxed text-muted/80`},Cr={key:1,class:`text-center text-xs leading-relaxed`},wr={class:`text-muted`},Tr={key:0,class:`mt-1 text-danger`},Er={key:1,class:`mt-1 text-danger`},Dr={class:`flex flex-col items-center gap-5`},Or={class:`flex flex-col gap-5`},kr={class:`max-w-96 text-center text-xs leading-relaxed text-muted`},Ar={key:0,class:`text-center text-sm text-danger`},jr={class:`flex justify-center`},Mr=[`disabled`],Nr=.08,Pr=.15,Fr={__name:`CardgenSetupStep`,setup(e){let t=$(),n=E(null),a=E(!1),o=N(()=>{let e=t.background.value;return e?$t(e):null});function s(e){let n=e.target.files?.[0];n&&t.setBackground(n),e.target.value=``}function u(e){a.value=!1;let n=e.dataTransfer?.files?.[0];n&&t.setBackground(n)}return(e,d)=>{let f=ae;return i(),h(`section`,_r,[m(`div`,vr,[m(`div`,yr,[m(`button`,{type:`button`,class:c([`mx-auto w-full overflow-hidden rounded-xl border-2 bg-canvas/40 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`,[D(a)?`border-accent bg-accent/5`:`border-line`,D(t).background.value?`border-solid`:`border-dashed`]]),style:{"aspect-ratio":`5 / 3`,"max-width":`calc(var(--preview-max-h) * 5 / 3)`},onClick:d[0]||=e=>D(n)?.click(),onDragover:d[1]||=B(e=>a.value=!0,[`prevent`]),onDragleave:d[2]||=e=>a.value=!1,onDrop:B(u,[`prevent`])},[D(t).background.value?(i(),h(`img`,{key:0,src:D(t).background.value.src,alt:`The uploaded background`,class:`h-full w-full object-contain`},null,8,br)):(i(),h(`span`,xr,` Browse or drag image here `))],34),m(`p`,Sr,` Final image will be adjusted to `+r(D(Y).w)+` × `+r(D(Y).h)+`, as this is the optimal size to fit cards on a background. Please use backgrounds as close to these dimensions as possible to minimize distortion. `,1),D(t).background.value?(i(),h(`button`,{key:0,type:`button`,class:`min-h-11 py-1.5 rounded-lg border-2 border-dashed border-line/80 bg-surface/60 px-5 text-sm text-muted transition-colors hover:border-accent hover:bg-accent/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`,onClick:d[3]||=e=>D(n)?.click()},` Replace background `)):M(``,!0),D(t).background.value?(i(),h(`div`,Cr,[m(`p`,wr,[l(r(D(t).background.value.width)+` × `+r(D(t).background.value.height)+` pixels. `,1),D(o).exact?(i(),h(C,{key:0},[l(`Exact match.`)],64)):(i(),h(C,{key:1},[l(` Stretched to `+r(D(Y).w)+` × `+r(D(Y).h)+`. `,1)],64))]),D(o).distortion>Nr?(i(),h(`p`,Tr,` That is a different shape, so the artwork will look squashed or pulled. A `+r(D(Y).w)+` × `+r(D(Y).h)+` background avoids it. `,1)):D(o).upscale>Pr?(i(),h(`p`,Er,` That is smaller than the target, so the background will look soft. `)):M(``,!0)])):M(``,!0)]),m(`div`,Dr,[m(`div`,Or,[T(f,{"model-value":D(t).mode.value,options:[`versus`,`winners`],labels:{versus:`Versus`,winners:`Winners`},"onUpdate:modelValue":D(t).setMode},null,8,[`model-value`,`onUpdate:modelValue`]),T(f,{"model-value":D(t).teamSize.value,options:[`singles`,`duos`],labels:{singles:`Singles`,duos:`Duos`},"onUpdate:modelValue":D(t).setTeamSize},null,8,[`model-value`,`onUpdate:modelValue`])]),m(`p`,kr,r(D(t).mode.value===`winners`?`One podium image, first place largest.`:`Build as many matchups as you like, then download them together.`)+` `+r(D(t).teamSize.value===`duos`?`Two cards per side.`:`One card per side.`),1)])]),D(t).error.value?(i(),h(`p`,Ar,r(D(t).error.value),1)):M(``,!0),m(`div`,jr,[m(`button`,{type:`button`,disabled:!D(t).canAdvance.value,class:c([`min-h-11 min-w-40 px-5 py-1.5 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`,D(t).canAdvance.value?`bg-accent text-canvas hover:opacity-90`:`cursor-not-allowed bg-surface text-muted`]),onClick:d[4]||=(...e)=>D(t).next&&D(t).next(...e)},` Next `,10,Mr)]),m(`input`,{ref_key:`input`,ref:n,type:`file`,accept:`image/*`,class:`sr-only`,onChange:s},null,544)])}}},Ir=[`draggable`,`onDragstart`,`onDragover`,`onDragleave`,`onDrop`],Lr=[`src`],Rr={key:0,class:`absolute inset-0 grid place-items-center text-sm text-muted`},zr=170,Br={__name:`CardgenCanvasPreview`,props:{scene:{type:Object,default:null},placeholders:{type:Boolean,default:!0},scope:{type:String,default:``}},setup(e){let n=e,r=$(),o=E(null),s=N(()=>{let e=n.scene;return!e||!n.scope?[]:e.slots.map((t,n)=>({index:n,slot:t,card:e.cards[n],style:{left:`${t.x/e.canvas.w*100}%`,top:`${t.y/e.canvas.h*100}%`,width:`${J.w*t.scale/e.canvas.w*100}%`,height:`${J.h*t.scale/e.canvas.h*100}%`}}))}),u=N(()=>{let e=n.scene?.canvas??{w:5,h:3};return{aspectRatio:`${e.w} / ${e.h}`,maxWidth:`calc(var(--preview-max-h) * ${e.w} / ${e.h})`}}),f=Promise.resolve();async function p(){let e=o.value,t=n.scene;if(!e||!t)return;e.width=t.canvas.w,e.height=t.canvas.h;let r=e.getContext(`2d`);r&&await _t(r,t,{placeholders:n.placeholders})}function v(){f=f.then(p).catch(e=>console.error(`cc-gen: preview failed to draw`,e))}t(()=>n.scene,v,{deep:!0}),_(v);let y=null;function b(e){let t=o.value;if(!t)return null;let n=Math.round(J.w*e.scale),r=Math.round(J.h*e.scale),i=Math.min(1,zr/r),a=document.createElement(`canvas`);a.width=Math.max(1,Math.round(n*i)),a.height=Math.max(1,Math.round(r*i));let s=a.getContext(`2d`);return s?(s.drawImage(t,Math.round(e.x),Math.round(e.y),n,r,0,0,a.width,a.height),a.style.cssText=`position:fixed;top:-1000px;left:-1000px;pointer-events:none`,document.body.append(a),a):null}function x(){y?.remove(),y=null}function S(e,t){t.card&&(e.dataTransfer.setData(pr,`${n.scope}:${t.index}`),e.dataTransfer.effectAllowed=`move`,y=b(t.slot),y&&e.dataTransfer.setDragImage(y,y.width/2,y.height/2),r.beginDrag(n.scope,t.index))}function w(){x(),r.endDrag()}function T(e,t){[...e.dataTransfer?.types??[]].includes(`application/x-cardgen-slot`)&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`,r.hoverSlot(n.scope,t))}function k(e){x(),r.dropOn(n.scope,e)}return g(x),(t,n)=>(i(),h(`div`,{class:`relative mx-auto w-full overflow-hidden rounded-xl border border-line bg-surface`,style:d(D(u))},[O(m(`canvas`,{ref_key:`canvas`,ref:o,class:`absolute inset-0 h-full w-full`},null,512),[[ee,e.scene]]),(i(!0),h(C,null,A(D(s),t=>(i(),h(`div`,{key:t.index,class:c([`absolute rounded-sm transition-colors`,[t.card?`cursor-grab active:cursor-grabbing`:``,D(r).pendingAt(e.scope,t.index)&&`outline outline-2 outline-dashed outline-accent`]]),style:d(t.style),draggable:!!t.card,onDragstart:e=>S(e,t),onDragend:w,onDragover:e=>T(e,t.index),onDragleave:n=>D(r).leaveSlot(e.scope,t.index),onDrop:B(e=>k(t.index),[`prevent`])},[D(r).pendingAt(e.scope,t.index)?(i(),h(`img`,{key:0,src:D(r).pendingAt(e.scope,t.index).src,alt:``,draggable:`false`,class:`pointer-events-none h-full w-full object-contain opacity-60`},null,8,Lr)):M(``,!0)],46,Ir))),128)),e.scene?M(``,!0):(i(),h(`p`,Rr,[a(t.$slots,`empty`,{},()=>[n[0]||=l(`Background preview`,-1)])]))],4))}},Vr=[`disabled`,`aria-expanded`,`title`],Hr=[`disabled`,`aria-label`,`aria-pressed`,`title`,`onClick`],Ur={key:0,viewBox:`0 0 16 16`,class:`size-4`,fill:`none`,stroke:`currentColor`,"stroke-width":`2.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},Wr=[`d`],Gr={__name:`CardgenOwnerColor`,props:{card:{type:Object,required:!0}},setup(e){let n=e,r=$(),a=E(!1),o=E(null),s=E(null),l=E(null),u=N(()=>r.ownerColor(n.card)),f=N(()=>!!r.ownerOf(n.card).trim()),p=N(()=>r.colorHolders(n.card));t(f,e=>{e||(a.value=!1)});async function v(){a.value=!a.value,a.value&&(await P(),l.value?.scrollIntoView({block:`nearest`}))}function y(e){r.setOwnerColor(n.card,e),b()}function b(){a.value=!1,s.value?.focus()}function x(e){o.value?.contains(e.target)||(a.value=!1)}function S(e){let[t,n,r]=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));return t*.299+n*.587+r*.114>140?`#000000`:`#ffffff`}function w(e){if(e===u.value)return`${e}, selected`;let t=p.value[e];return t?`${e}, used by ${t}`:e}return _(()=>document.addEventListener(`pointerdown`,x)),g(()=>document.removeEventListener(`pointerdown`,x)),(e,t)=>(i(),h(`div`,{ref_key:`root`,ref:o,class:`relative flex shrink-0`,onKeydown:t[0]||=te(e=>D(a)&&b(),[`esc`])},[m(`button`,{ref_key:`square`,ref:s,type:`button`,disabled:!D(f),"aria-label":`Owner color`,"aria-expanded":D(a),title:D(f)?`Change this owner's color`:`Type an owner to give them a color`,class:c([`size-9 rounded-md border-2 border-line transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent`,D(f)?`hover:border-ink`:`cursor-not-allowed border-dashed`]),style:d({backgroundColor:D(u)}),onClick:v},null,14,Vr),D(a)?(i(),h(`div`,{key:0,ref_key:`panel`,ref:l,role:`group`,"aria-label":`Owner colors`,class:`absolute right-0 top-full z-30 mt-1.5 grid w-max scroll-m-4 grid-cols-10 gap-1 rounded-lg border border-line bg-surface p-2 shadow-lg`},[(i(!0),h(C,null,A(D(Dt),(e,t)=>(i(),h(C,{key:t},[(i(!0),h(C,null,A(e,e=>(i(),h(`button`,{key:e,type:`button`,disabled:!!D(p)[e],"aria-label":w(e),"aria-pressed":e===D(u),title:D(p)[e]&&`Used by ${D(p)[e]}`,class:c([`grid size-6 place-items-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent`,[t<2&&`mb-1.5`,e===D(u)&&`outline-2 outline-ink`,D(p)[e]?`cursor-not-allowed opacity-30`:`hover:outline-2 hover:outline-ink`]]),style:d({backgroundColor:e,color:S(e)}),onClick:t=>y(e)},[e===D(u)||D(p)[e]?(i(),h(`svg`,Ur,[m(`path`,{d:e===D(u)?`M3 8.5l3.5 3.5L13 4.5`:`M3 3l10 10M13 3L3 13`},null,8,Wr)])):M(``,!0)],14,Hr))),128))],64))),128))],512)):M(``,!0)],544))}},Kr={class:`flex min-w-0 flex-col gap-1.5`},qr={key:0,class:`text-xs font-semibold uppercase tracking-[0.14em] text-muted`},Jr={class:`relative`},Yr=[`src`,`draggable`],Xr={key:1,class:`flex flex-wrap items-center gap-x-2 gap-y-1`},Zr=[`for`],Qr={class:`flex min-w-40 flex-1 items-center gap-2`},$r=[`id`,`value`],ei={__name:`CardgenCardField`,props:{card:{type:Object,default:null},label:{type:String,default:``},scope:{type:String,default:``},index:{type:Number,default:0},askOwner:{type:Boolean,default:!1}},emits:[`file`,`edit`,`clear`],setup(e,{emit:t}){let n=e,a=t,o=$(),s=E(null),l=f(),u=E(!1),d=N(()=>n.scope?o.pendingAt(n.scope,n.index):void 0),p=N(()=>d.value??n.card);function g(){n.card?a(`edit`):s.value?.click()}function _(e){let t=e.target.files?.[0];t&&a(`file`,t),e.target.value=``}function v(e){return[...e.dataTransfer?.types??[]].includes(pr)}function y(e){n.scope&&n.card&&(e.dataTransfer.setData(pr,`${n.scope}:${n.index}`),e.dataTransfer.effectAllowed=`move`,o.beginDrag(n.scope,n.index))}function b(e){if(v(e)){if(!n.scope)return;e.preventDefault(),e.dataTransfer.dropEffect=`move`,o.hoverSlot(n.scope,n.index)}else e.preventDefault(),u.value=!0}function x(){u.value=!1,n.scope&&o.leaveSlot(n.scope,n.index)}function S(e){if(u.value=!1,v(e)){n.scope&&o.dropOn(n.scope,n.index);return}let t=e.dataTransfer?.files?.[0];t&&a(`file`,t)}return(t,n)=>{let f=Gr;return i(),h(`div`,Kr,[e.label?(i(),h(`p`,qr,r(e.label),1)):M(``,!0),m(`div`,Jr,[m(`button`,{type:`button`,class:c([`flex min-h-11 w-full items-center gap-2 rounded-lg border px-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`,[e.card?`border-solid border-line bg-surface`:`border-2 border-dashed border-line/80 bg-surface/60`,(D(u)||D(d))&&`border-accent bg-accent/5`,e.card&&`pr-8`]]),onClick:g,onDragover:B(b,[`prevent`]),onDragleave:x,onDrop:B(S,[`prevent`])},[D(p)?(i(),h(`img`,{key:0,src:D(p).src,alt:``,class:c([`size-7 shrink-0 rounded-sm object-cover`,[D(d)&&`opacity-50`,e.scope&&e.card&&`cursor-grab active:cursor-grabbing`]]),draggable:!!(e.scope&&e.card),onDragstart:y,onDragend:n[0]||=(...e)=>D(o).endDrag&&D(o).endDrag(...e),onClick:B(g,[`stop`])},null,42,Yr)):M(``,!0),m(`span`,{class:c([`min-w-0 flex-1 py-1 leading-tight`,e.card?`text-ink`:`text-muted`])},r(e.card?`Edit image`:`Browse or drag image here`),3)],34),e.card?(i(),h(`button`,{key:0,type:`button`,"aria-label":`Remove image`,class:`absolute right-1.5 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-md text-muted transition-colors hover:bg-danger-soft hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent`,onClick:n[1]||=B(e=>a(`clear`),[`stop`])},[...n[3]||=[m(`svg`,{viewBox:`0 0 16 16`,class:`size-3.5`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`},[m(`path`,{d:`M4 4l8 8M12 4l-8 8`})],-1)]])):M(``,!0),m(`input`,{ref_key:`input`,ref:s,type:`file`,accept:`image/*`,class:`sr-only`,onChange:_},null,544)]),e.askOwner&&e.card?(i(),h(`div`,Xr,[m(`label`,{for:D(l),class:`whitespace-nowrap text-xs text-muted`},`Owner (Optional):`,8,Zr),m(`div`,Qr,[m(`input`,{id:D(l),type:`text`,maxlength:`60`,autocomplete:`off`,value:D(o).ownerOf(e.card),class:`min-h-9 w-0 min-w-0 flex-1 rounded-md border border-line bg-surface px-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent`,onInput:n[2]||=t=>D(o).setOwner(e.card,t.target.value)},null,40,$r),T(f,{card:e.card},null,8,[`card`])])])):M(``,!0)])}}},ti={role:`dialog`,"aria-modal":`true`,"aria-label":`Edit card`,class:`flex max-h-full w-full max-w-2xl flex-col gap-4 overflow-y-auto rounded-xl bg-surface p-6 text-ink`},ni=[`src`],ri=[`onPointerdown`],ii=[`onPointerdown`],ai={class:`flex items-center gap-2 text-xs text-muted`},oi={class:`flex flex-wrap items-center gap-2`},si={__name:`CardgenCardEditModal`,props:{card:{type:Object,required:!0}},emits:[`update`,`replace`,`close`],setup(e,{emit:n}){let a=e,o=n,s=E(a.card.redactions.map(e=>({...e})));t(()=>a.card,e=>{s.value=e.redactions.map(e=>({...e}))});let u=E(null),f=E(null),p=E(!0),v=N(()=>{switch(a.card.detect){case`frame`:return{label:`Matched the ${a.card.frame} frame, so these are its exact plates.`,warn:!1};case`ocr`:return{label:`This frame is new, so the code was found by reading it.`,warn:!1};case`manual`:return{label:`You placed these by hand.`,warn:!1};case`pixel`:return{label:`This frame is new. The dark bars were found by scanning, so check them.`,warn:!0};default:return{label:`Nothing was recognised, so these sit where codes usually are. Check them.`,warn:!0}}}),y=null;function x(e,t){return`${e/t*100}%`}function S(e){return{left:x(e.x,J.w),top:x(e.y,J.h),width:x(e.w,J.w),height:x(e.h,J.h)}}function w(e,t,n){let r=u.value?.getBoundingClientRect();r?.width&&(e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId),y={index:t,mode:n,x:e.clientX,y:e.clientY,from:{...s.value[t]},unit:J.w/r.width})}function T(e){if(!y)return;let t=(e.clientX-y.x)*y.unit,n=(e.clientY-y.y)*y.unit,r=y.from,i=y.mode===`move`?{...r,x:r.x+t,y:r.y+n}:{...r,w:r.w+t,h:r.h+n},a=s.value.slice();a[y.index]=ur(i),s.value=a}function k(){y&&(y=null,j())}function j(){o(`update`,{...a.card,redactions:s.value.map(e=>({...e})),mask:void 0,detect:`manual`})}function P(){s.value=ir(),j()}function F(e){let t=e.target.files?.[0];t&&o(`replace`,t),e.target.value=``}function ee(e){e.key===`Escape`&&o(`close`)}return _(()=>document.addEventListener(`keydown`,ee)),g(()=>document.removeEventListener(`keydown`,ee)),(t,n)=>(i(),h(`div`,{class:`fixed inset-0 z-50 grid place-items-center bg-canvas/80 p-4`,onPointerdown:n[3]||=B(e=>o(`close`),[`self`])},[m(`div`,ti,[m(`div`,null,[n[4]||=m(`h2`,{class:`text-base font-semibold`},`Cover the code`,-1),n[5]||=m(`p`,{class:`mt-1 text-xs text-muted`},` Drag a box to move it, or its corner to resize. Both boxes are included in the download whether or not they are shown here. `,-1),m(`p`,{class:c([`mt-1.5 text-xs`,D(v).warn?`text-danger`:`text-muted`])},r(D(v).label),3)]),m(`div`,{ref_key:`frame`,ref:u,class:`relative mx-auto shrink-0 w-full max-w-[18rem] touch-none select-none overflow-hidden rounded-lg border border-line`,onPointermove:T,onPointerup:k,onPointercancel:k},[m(`img`,{src:e.card.src,alt:``,class:`block w-full`,draggable:`false`},null,8,ni),D(p)?(i(!0),h(C,{key:0},A(D(s),(e,t)=>(i(),h(`div`,{key:t,class:`absolute cursor-move bg-black outline outline-2 outline-offset-[-2px] outline-accent/70`,style:d(S(e)),onPointerdown:e=>w(e,t,`move`)},[m(`span`,{class:`absolute -bottom-1 -right-1 size-3 cursor-nwse-resize rounded-sm border-2 border-ink bg-accent`,onPointerdown:B(e=>w(e,t,`resize`),[`stop`])},null,40,ii)],44,ri))),128)):M(``,!0)],544),m(`label`,ai,[O(m(`input`,{"onUpdate:modelValue":n[0]||=e=>b(p)?p.value=e:null,type:`checkbox`,class:`size-5 accent-[color:var(--color-accent)]`},null,512),[[R,D(p)]]),n[6]||=l(` Show the boxes `,-1)]),m(`div`,oi,[m(`button`,{type:`button`,class:`min-h-9 py-1.5 rounded-lg border border-line px-3 text-xs font-semibold transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`,onClick:n[1]||=e=>D(f)?.click()},` Replace image `),m(`button`,{type:`button`,class:`min-h-9 py-1.5 rounded-lg border border-line px-3 text-xs font-semibold transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`,onClick:P},` Reset boxes `),m(`button`,{type:`button`,class:`ml-auto min-h-9 py-1.5 rounded-lg bg-accent px-4 text-xs font-semibold text-canvas transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`,onClick:n[2]||=e=>o(`close`)},` Done `)]),m(`input`,{ref_key:`input`,ref:f,type:`file`,accept:`image/*`,class:`sr-only`,onChange:F},null,544)])],32))}},ci={class:`flex w-full flex-col gap-6 rounded-2xl bg-surface p-6 md:p-8`},li={class:`grid gap-4 lg:grid-cols-3`},ui={class:`text-xs font-semibold uppercase tracking-[0.14em] text-muted`},di={key:0,class:`text-center text-sm text-danger`},fi={class:`flex justify-center`},pi=[`disabled`],mi={__name:`CardgenWinnersStep`,setup(e){let t=$(),a=E(null),o=N(()=>{let e=t.teamSize.value===`duos`?2:1,n=t=>Array.from({length:e},(n,r)=>t*e+r);return[{label:`2nd place`,slots:n(1)},{label:`1st place`,slots:n(0)},{label:`3rd place`,slots:n(2)}]}),s=N(()=>a.value===null?null:t.winnersCards.value[a.value]);async function l(e){a.value!==null&&await t.setWinnersCard(a.value,e)}return(e,u)=>{let d=Br,f=ei,p=si;return i(),h(`section`,ci,[T(d,{scene:D(t).winnersScene.value,scope:D(fr)},null,8,[`scene`,`scope`]),m(`div`,li,[(i(!0),h(C,null,A(D(o),e=>(i(),h(`div`,{key:e.label,class:`flex min-w-0 flex-col gap-2`},[m(`p`,ui,r(e.label),1),(i(!0),h(C,null,A(e.slots,e=>(i(),n(f,{key:e,card:D(t).winnersCards.value[e],scope:D(fr),index:e,onFile:n=>D(t).setWinnersCard(e,n),onEdit:t=>a.value=e,onClear:n=>D(t).clearWinnersCard(e)},null,8,[`card`,`scope`,`index`,`onFile`,`onEdit`,`onClear`]))),128))]))),128))]),D(t).error.value?(i(),h(`p`,di,r(D(t).error.value),1)):M(``,!0),m(`div`,fi,[m(`button`,{type:`button`,disabled:!D(t).winnersReady.value||D(t).busy.value,class:c([`min-h-11 min-w-44 px-5 py-1.5 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`,D(t).winnersReady.value&&!D(t).busy.value?`bg-accent text-canvas hover:opacity-90`:`cursor-not-allowed bg-surface text-muted`]),onClick:u[0]||=(...e)=>D(t).downloadWinners&&D(t).downloadWinners(...e)},r(D(t).busy.value?`Working…`:`Download`),11,pi)]),D(s)?(i(),n(p,{key:1,card:D(s),onUpdate:u[1]||=e=>D(t).updateWinnersCard(D(a),e),onReplace:l,onClose:u[2]||=e=>a.value=null},null,8,[`card`])):M(``,!0)])}}},hi={key:0,class:`text-[calc(0.625rem*var(--text-scale))] font-semibold uppercase tracking-[0.14em] text-muted`},gi=[`disabled`],_i={__name:`CardgenMatchupDrawer`,props:{draft:{type:Object,required:!0},teamSize:{type:String,required:!0}},emits:[`file`,`edit`,`clear`,`commit`,`delete`],setup(e,{emit:t}){let a=e,o=t,s=N(()=>{let e=a.teamSize===`duos`?2:1,t=a.draft.cards.length/e;return Array.from({length:t},(t,n)=>Array.from({length:e},(t,r)=>n*e+r))}),l=N(()=>a.draft.cards.every(Boolean)),u=N(()=>a.draft.editing?`Confirm edit`:a.draft.size===`pair`?`Add pair`:`Add trio`);return(t,a)=>{let d=ei;return i(),h(`div`,{class:c([`@container flex flex-col gap-3 rounded-lg border-2 bg-canvas/60 p-3`,e.draft.editing?`border-accent`:`border-line`])},[m(`div`,{class:c([`grid gap-3`,D(s).length===3?`@2xl:grid-cols-3`:`@md:grid-cols-2`])},[(i(!0),h(C,null,A(D(s),(t,a)=>(i(),h(`div`,{key:a,class:`flex min-w-0 flex-col gap-2`},[e.teamSize===`duos`?(i(),h(`p`,hi,` Side `+r(a+1),1)):M(``,!0),(i(!0),h(C,null,A(t,t=>(i(),n(d,{key:t,card:e.draft.cards[t],scope:D(dr),index:t,"ask-owner":``,onFile:e=>o(`file`,t,e),onEdit:e=>o(`edit`,t),onClear:e=>o(`clear`,t)},null,8,[`card`,`scope`,`index`,`onFile`,`onEdit`,`onClear`]))),128))]))),128))],2),m(`button`,{type:`button`,disabled:!D(l),class:c([`min-h-10 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`,D(l)?`bg-accent text-canvas hover:opacity-90`:`cursor-not-allowed bg-surface text-muted`]),onClick:a[0]||=e=>o(`commit`)},r(D(u)),11,gi),m(`button`,{type:`button`,class:`min-h-10 py-1.5 rounded-lg border border-danger bg-danger-soft text-xs font-semibold uppercase tracking-[0.12em] text-danger transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger`,onClick:a[1]||=e=>o(`delete`)},` Delete `)],2)}}},vi={class:`flex flex-col items-center gap-1.5`},yi=[`src`,`title`,`onDragstart`,`onDragover`,`onDragleave`,`onDrop`],bi={class:`flex gap-1.5`},xi={__name:`CardgenMatchupChip`,props:{matchup:{type:Object,required:!0},active:{type:Boolean,default:!1}},emits:[`edit`,`remove`,`download`],setup(e,{emit:t}){let n=e,r=t,a=$();function o(e){return a.pendingAt(n.matchup.id,e)??n.matchup.cards[e]}function s(e){return!!a.pendingAt(n.matchup.id,e)}let l=!1;function u(e,t){l=!0,e.dataTransfer.setData(pr,`${n.matchup.id}:${t}`),e.dataTransfer.effectAllowed=`move`,a.beginDrag(n.matchup.id,t)}function f(){l||n.active||r(`edit`)}function p(e,t){[...e.dataTransfer?.types??[]].includes(`application/x-cardgen-slot`)&&(e.preventDefault(),e.dataTransfer.dropEffect=`move`,a.hoverSlot(n.matchup.id,t))}return(t,n)=>(i(),h(`div`,vi,[m(`div`,{class:c([`flex gap-1.5 rounded-lg border-2 bg-surface p-2 transition-colors`,e.active?`border-accent`:`border-line`])},[(i(!0),h(C,null,A(e.matchup.cards,(t,r)=>(i(),h(`div`,{key:r,class:`relative`},[m(`img`,{src:o(r)?.src,alt:``,draggable:`true`,title:e.active?``:`Click to edit, or drag to swap`,class:c([`h-[5.25rem] w-[3.55rem] cursor-grab rounded-sm object-cover transition-opacity active:cursor-grabbing`,s(r)&&`opacity-50 outline outline-2 outline-dashed outline-accent`]),onPointerdown:n[0]||=e=>b(l)?l.value=!1:l=!1,onClick:f,onDragstart:e=>u(e,r),onDragend:n[1]||=(...e)=>D(a).endDrag&&D(a).endDrag(...e),onDragover:e=>p(e,r),onDragleave:t=>D(a).leaveSlot(e.matchup.id,r),onDrop:B(t=>D(a).dropOn(e.matchup.id,r),[`prevent`])},null,42,yi),D(a).ownerColor(o(r))?(i(),h(`span`,{key:0,"data-owner-dot":``,class:`pointer-events-none absolute right-1 top-1 size-3 rounded-full border border-white ring-1 ring-black`,style:d({backgroundColor:D(a).ownerColor(o(r))})},null,4)):M(``,!0)]))),128))],2),m(`div`,bi,[m(`button`,{type:`button`,"aria-label":`Edit matchup`,class:c([`grid size-7 place-items-center rounded-md transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent`,e.active?`text-accent`:`text-ink`]),onClick:n[2]||=e=>r(`edit`)},[...n[5]||=[m(`svg`,{viewBox:`0 0 16 16`,class:`size-4`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.6`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[m(`path`,{d:`M11.5 2.5l2 2L6 12l-3 1 1-3z`})],-1)]],2),m(`button`,{type:`button`,"aria-label":`Download this matchup`,class:`grid size-7 place-items-center rounded-md text-ink transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent`,onClick:n[3]||=e=>r(`download`)},[...n[6]||=[m(`svg`,{viewBox:`0 0 16 16`,class:`size-4`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.6`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[m(`path`,{d:`M8 2.5v7.5M4.75 7l3.25 3 3.25-3M3 13h10`})],-1)]]),m(`button`,{type:`button`,"aria-label":`Remove matchup`,class:`grid size-7 place-items-center rounded-md bg-danger-soft text-danger transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-danger`,onClick:n[4]||=e=>r(`remove`)},[...n[7]||=[m(`svg`,{viewBox:`0 0 16 16`,class:`size-4`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`},[m(`path`,{d:`M4 8h8`})],-1)]])])]))}},Si=[`aria-label`],Ci={class:`text-base font-semibold`},wi={class:`flex justify-end gap-2`},Ti={__name:`CardgenConfirmModal`,props:{title:{type:String,required:!0},confirmLabel:{type:String,default:`Confirm`},cancelLabel:{type:String,default:`Cancel`}},emits:[`confirm`,`cancel`],setup(e,{emit:t}){let n=t;function a(e){e.key===`Escape`&&n(`cancel`)}return _(()=>document.addEventListener(`keydown`,a)),g(()=>document.removeEventListener(`keydown`,a)),(t,a)=>(i(),h(`div`,{class:`fixed inset-0 z-50 grid place-items-center bg-canvas/80 p-4`,onPointerdown:a[2]||=B(e=>n(`cancel`),[`self`])},[m(`div`,{role:`alertdialog`,"aria-modal":`true`,"aria-label":e.title,class:`flex w-full max-w-xl flex-col gap-5 rounded-xl bg-surface p-6 text-ink`},[m(`p`,Ci,r(e.title),1),m(`div`,wi,[m(`button`,{type:`button`,class:`min-h-10 py-1.5 rounded-lg bg-accent px-5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`,onClick:a[0]||=e=>n(`cancel`)},r(e.cancelLabel),1),m(`button`,{type:`button`,class:`min-h-10 py-1.5 rounded-lg bg-danger px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger`,onClick:a[1]||=e=>n(`confirm`)},r(e.confirmLabel),1)])],8,Si)],32))}},Ei={class:`grid w-full gap-8 rounded-2xl bg-surface p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:p-8`},Di={key:1,class:`w-full overflow-hidden rounded-xl border border-line bg-canvas/40`,style:{"aspect-ratio":`5 / 3`}},Oi=[`src`],ki={key:0,class:`flex flex-col items-center gap-3`},Ai=[`onClick`],ji={class:`pointer-events-none absolute left-full max-sm:hidden top-1/2 ml-2 w-40 -translate-y-1/2 text-xs leading-tight text-muted/70 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100`},Mi={key:1},Ni={class:`flex flex-col gap-4`},Pi={class:`flex min-h-80 flex-1 flex-col rounded-xl bg-canvas/60 p-4`},Fi={key:0,class:`flex flex-1 flex-wrap content-start items-start gap-5`},Ii={key:1,class:`grid flex-1 place-items-center text-center text-sm text-muted`},Li={key:2,class:`mt-3 text-center text-xs text-muted/70 max-xl:min-h-[2lh]`},Ri={key:0,class:`text-center text-sm text-danger`},zi={class:`flex flex-col items-center gap-2`},Bi={class:`flex flex-wrap items-center justify-center gap-3`},Vi=[`disabled`],Hi=[`disabled`],Ui=[`disabled`],Wi={key:0,class:`text-xs text-muted`},Gi=`Drag around cards to reorder`,Ki={__name:`CardgenVersusStep`,setup(e){let t=$(),a=E(null),o=E(!1),s=E(null),c=E(null),u=E(null),f=N(()=>a.value===null?null:t.draft.value?.cards[a.value]),y=N(()=>{let e=t.draftScene.value?.canvas??{w:5,h:3};return{maxWidth:`calc(var(--preview-max-h) * ${e.w} / ${e.h})`}}),b=[{size:`pair`,label:`Pair`,hint:`Add 2 card matchup`},{size:`trio`,label:`Trio`,hint:`Add 3 card matchup`},{size:`multi`,label:`Multi`,hint:`Add multiple matchups (4+ cards)`}],x=E(``);function S(e){return{mouseenter:()=>{x.value=e},mouseleave:()=>{x.value=``},focus:()=>{x.value=e},blur:()=>{x.value=``}}}function w(e){e===`multi`?s.value?.click():t.startDraft(e)}async function O(e){a.value!==null&&await t.setDraftCard(a.value,e)}function k(){let e=t.draft.value?.id;e&&t.removeMatchup(e),t.cancelDraft()}function j(e){let n=[...e.target.files??[]];n.length&&t.addMulti(n),e.target.value=``}function P(e){let n=e.target.files?.[0];n&&t.setBackground(n),e.target.value=``}function F(e){!!e.target.closest?.(`button:not(:disabled)`)==(e.type===`click`)&&t.draft.value&&t.draftReady.value&&(a.value!==null||o.value||u.value?.contains(e.target)||t.commitDraft())}function ee(){o.value=!1,x.value=``,t.clearAll()}return _(()=>{document.addEventListener(`pointerdown`,F),document.addEventListener(`click`,F,!0)}),g(()=>{document.removeEventListener(`pointerdown`,F),document.removeEventListener(`click`,F,!0)}),(e,g)=>{let _=Br,E=_i,N=xi,F=si,I=Ti;return i(),h(`section`,Ei,[m(`div`,{ref_key:`builderBox`,ref:u,class:`flex flex-col gap-5`},[m(`div`,{class:`relative mx-auto w-full`,style:d(D(y))},[D(t).draft.value?(i(),n(_,{key:0,scene:D(t).draftScene.value,scope:D(dr)},null,8,[`scene`,`scope`])):(i(),h(`div`,Di,[D(t).background.value?(i(),h(`img`,{key:0,src:D(t).background.value.src,alt:`The uploaded background`,class:`h-full w-full object-contain`},null,8,Oi)):M(``,!0)])),m(`button`,{type:`button`,"aria-label":`Replace the background`,title:`Replace the background`,class:`absolute bottom-2 left-2 grid size-9 place-items-center rounded-lg border border-line bg-surface/90 text-ink shadow-sm transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`,onClick:g[0]||=e=>D(c)?.click()},[...g[10]||=[m(`svg`,{viewBox:`0 0 16 16`,class:`size-4`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.6`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[m(`path`,{d:`M11.5 2.5l2 2L6 12l-3 1 1-3z`})],-1)]])],4),D(t).draft.value?(i(),h(`div`,Mi,[T(E,{draft:D(t).draft.value,"team-size":D(t).teamSize.value,onFile:g[1]||=(e,n)=>D(t).setDraftCard(e,n),onEdit:g[2]||=e=>a.value=e,onClear:g[3]||=e=>D(t).clearDraftCard(e),onCommit:D(t).commitDraft,onDelete:k},null,8,[`draft`,`team-size`,`onCommit`])])):(i(),h(`div`,ki,[(i(),h(C,null,A(b,e=>m(`div`,{key:e.size,class:`group relative`},[m(`button`,{type:`button`,class:`flex w-36 items-center gap-3 text-base font-semibold text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`,onClick:t=>w(e.size)},[g[11]||=m(`span`,{class:`grid size-8 shrink-0 place-items-center rounded-full border-2 border-current`},[m(`svg`,{viewBox:`0 0 16 16`,class:`size-4`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`},[m(`path`,{d:`M8 3.5v9M3.5 8h9`})])],-1),l(` `+r(e.label),1)],8,Ai),m(`span`,ji,r(e.hint),1)])),64))]))],512),m(`div`,Ni,[m(`div`,Pi,[D(t).matchups.value.length?(i(),h(`div`,Fi,[(i(!0),h(C,null,A(D(t).matchups.value,e=>(i(),n(N,{key:e.id,matchup:e,active:D(t).draft.value?.id===e.id,onEdit:n=>D(t).editMatchup(e.id),onRemove:n=>D(t).removeMatchup(e.id),onDownload:n=>D(t).downloadMatchup(e.id)},null,8,[`matchup`,`active`,`onEdit`,`onRemove`,`onDownload`]))),128))])):(i(),h(`p`,Ii,` Matchups you add will collect here. `)),D(t).matchups.value.length?(i(),h(`p`,Li,r(D(x)||Gi),1)):M(``,!0)]),D(t).error.value?(i(),h(`p`,Ri,r(D(t).error.value),1)):M(``,!0),m(`div`,zi,[m(`div`,Bi,[m(`button`,p({type:`button`,disabled:!D(t).versusReady.value,class:[`min-h-11 min-w-28 px-5 py-1.5 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger`,D(t).versusReady.value?`bg-danger text-white hover:opacity-90`:`cursor-not-allowed bg-surface text-muted`]},v(S(`Delete all matchups`),!0),{onClick:g[4]||=e=>o.value=!0}),` Clear `,16,Vi),m(`button`,p({type:`button`,disabled:!D(t).versusReady.value,class:[`min-h-11 min-w-32 px-5 py-1.5 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`,D(t).versusReady.value?`bg-line text-ink hover:opacity-90`:`cursor-not-allowed bg-surface text-muted`]},v(S(`Randomize cards, keeping owners apart`),!0),{onClick:g[5]||=(...e)=>D(t).shuffleMatchups&&D(t).shuffleMatchups(...e)}),` Shuffle `,16,Hi),m(`button`,p({type:`button`,disabled:!D(t).versusReady.value||D(t).busy.value,class:[`min-h-11 min-w-40 px-5 py-1.5 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`,D(t).versusReady.value&&!D(t).busy.value?`bg-accent text-canvas hover:opacity-90`:`cursor-not-allowed bg-surface text-muted`]},v(S(`Download all matchups`),!0),{onClick:g[6]||=(...e)=>D(t).downloadMatchups&&D(t).downloadMatchups(...e)}),r(D(t).busy.value?`Working…`:`Download`),17,Ui)]),D(t).progress.value?(i(),h(`p`,Wi,r(D(t).progress.value),1)):M(``,!0)])]),D(f)?(i(),n(F,{key:0,card:D(f),onUpdate:g[7]||=e=>D(t).updateDraftCard(D(a),e),onReplace:O,onClose:g[8]||=e=>a.value=null},null,8,[`card`])):M(``,!0),D(o)?(i(),n(I,{key:1,title:`Are you sure you want to clear all the matchups?`,"confirm-label":`Clear`,onConfirm:ee,onCancel:g[9]||=e=>o.value=!1})):M(``,!0),m(`input`,{ref_key:`multiInput`,ref:s,type:`file`,accept:`image/*`,multiple:``,class:`sr-only`,onChange:j},null,544),m(`input`,{ref_key:`bgInput`,ref:c,type:`file`,accept:`image/*`,class:`sr-only`,onChange:P},null,544)])}}},qi={class:`pointer-events-none fixed right-4 top-20 z-50 flex justify-end md:right-6`,role:`alert`},Ji={key:0,class:`pointer-events-auto flex max-w-xl items-start gap-2.5 rounded-lg border-2 border-danger bg-danger-soft px-3.5 py-2.5 text-sm leading-snug text-ink shadow-lg`},Yi={class:`min-w-0`},Xi=z({__name:`CardgenToast`,setup(e){let t=$();return(e,n)=>(i(),h(`div`,qi,[T(ne,{name:`toast`},{default:j(()=>[D(t).toast.value?(i(),h(`div`,Ji,[n[2]||=m(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"aria-hidden":`true`,class:`mt-0.5 size-4 shrink-0 text-danger`},[m(`circle`,{cx:`12`,cy:`12`,r:`9`}),m(`path`,{d:`M12 7.5v5.5M12 16.5v.01`})],-1),m(`p`,Yi,r(D(t).toast.value),1),m(`button`,{type:`button`,"aria-label":`Dismiss`,class:`-mr-1 -mt-0.5 shrink-0 rounded p-1 text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`,onClick:n[0]||=(...e)=>D(t).dismissToast&&D(t).dismissToast(...e)},[...n[1]||=[m(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"aria-hidden":`true`,class:`size-3.5`},[m(`path`,{d:`M6 6l12 12M18 6L6 18`})],-1)]])])):M(``,!0)]),_:1})]))}},[[`__scopeId`,`data-v-d95259a2`]]),Zi={class:`flex w-full flex-col gap-6`},Qi={class:`flex w-full flex-wrap items-baseline justify-between gap-3`},$i={class:`mt-0.5 text-sm text-muted`},ea={__name:`CardgenApp`,setup(e){let t=$();nt(y().app.baseURL),_(()=>{tr().catch(()=>{})});let a=N(()=>t.step.value===`setup`?`Start with a background`:t.mode.value===`winners`?`Build the podium`:`Build your matchups`);return(e,o)=>{let s=Fr,c=mi,l=Ki,u=Xi;return i(),h(`div`,Zi,[m(`header`,Qi,[m(`div`,null,[o[1]||=m(`h1`,{class:`text-xl font-bold tracking-tight md:text-2xl`},`Card Comp Generator`,-1),m(`p`,$i,r(D(a)),1)]),D(t).step.value===`build`?(i(),h(`button`,{key:0,type:`button`,class:`text-sm font-semibold text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`,onClick:o[0]||=(...e)=>D(t).back&&D(t).back(...e)},` ← Background and mode `)):M(``,!0)]),D(t).step.value===`setup`?(i(),n(s,{key:0})):D(t).mode.value===`winners`?(i(),n(c,{key:1})):(i(),n(l,{key:2})),T(u)])}}};w({name:`ServerPlaceholder`,render(){return h(`div`)}});var ta=Symbol.for(`nuxt:client-only`),na=w({name:`ClientOnly`,inheritAttrs:!1,props:[`fallback`,`placeholder`,`placeholderTag`,`fallbackTag`],setup(e,{slots:t,attrs:n}){let r=S(!1);_(()=>{r.value=!0});let i=s();return i&&(i._nuxtClientOnly=!0),o(ta,!0),()=>{if(r.value){let e=t.default?.();return e&&e.length===1?[x(e[0],n)]:e}let i=t.fallback||t.placeholder;if(i)return u(i);let a=e.fallback||e.placeholder||``,o=I(e.fallbackTag||e.placeholderTag,`span`);return h(o,n,a)}}}),ra=e({default:()=>ia}),ia={__name:`cc-gen`,setup(e){return F({title:`Card Comp Generator — Karuta Stuff`}),(e,t)=>{let r=ea,a=na;return i(),n(a,null,{fallback:j(()=>[...t[0]||=[m(`p`,{class:`p-8 text-sm text-muted`},`Loading the generator…`,-1)]]),default:j(()=>[T(r)]),_:1})}}};export{ia as default,rr as n,J as r,ra as t};