/* ---------- Eigene Zeichenfläche: jeder Bildpunkt wird im Speicher gesetzt, am Ende geht das fertige Bild in einem Stück auf den Schirm.
   Damit kostet ein Bild am Handy gleich viel, egal wie viele kleine Pixel darin gezeichnet werden. Kann genau das, was das Spiel braucht. ---------- */
const SRCM=new WeakMap();
/* Bilddaten einmal lesen; je Zeile merken, wo etwas zu sehen ist */
function srcOf(c){if(c.d)return c;let s=SRCM.get(c);if(s)return s;const w=c.width,h=c.height,I=c.getContext('2d').getImageData(0,0,w,h);s=spanOf({w,h,d:new Uint32Array(I.data.buffer)});SRCM.set(c,s);return s}
function spanOf(s){const{w,h,d}=s,a=s.a||(s.a=new Int16Array(h)),b=s.b||(s.b=new Int16Array(h));let full=1;for(let y=0,o=0;y<h;y++,o+=w){let i=0,j=w-1;while(i<w&&d[o+i]>>>24===0)i++;while(j>i&&d[o+j]>>>24===0)j--;a[y]=i;b[y]=i<w?j+1:i;if(full)for(let k=0;k<w;k++)if(d[o+k]>>>24!==255){full=0;break}}s.full=full;return s}
const COLC=new Map();function colOf(s){let c=COLC.get(s);if(c)return c;let r=0,g=0,b=0,a=1;if(s[0]==='#'){let q=s.slice(1);if(q.length<5)q=[...q].map(x=>x+x).join('');r=parseInt(q.slice(0,2),16);g=parseInt(q.slice(2,4),16);b=parseInt(q.slice(4,6),16);if(q.length>6)a=parseInt(q.slice(6,8),16)/255}else{const m=s.match(/[\d.]+/g).map(Number);r=m[0];g=m[1];b=m[2];a=m.length>3?m[3]:1}c={v:(b<<16|g<<8|r)>>>0,r,g,b,a};if(COLC.size>4000)COLC.clear();COLC.set(s,c);return c}
class Soft{constructor(cv){this.cv=cv;this.cx=cv.getContext('2d',{alpha:false});this.w=this.h=0;this.st=[];this.reset()}
 reset(){this.globalAlpha=1;this.A=1;this.B=0;this.C=0;this.D=1;this.E=0;this.F=0;this.k0=0;this.k1=0;this.k2=1e9;this.k3=1e9;this.st.length=0;this.ls='#000';this.col=colOf('#000')}
 size(w,h){this.cv.width=w;this.cv.height=h;this.w=w;this.h=h;this.img=this.cx.createImageData(w,h);this.p=new Uint32Array(this.img.data.buffer);this.lw=(w+1)>>1;this.lh=(h+1)>>1;this.lm=new Uint8Array(this.lw*this.lh)}
 set fillStyle(s){if(s!==this.ls){this.ls=s;this.col=colOf(s)}}
 /* Partikel ohne Umweg direkt in die Pixel, Farbe wird je Partikel gemerkt */
 punkte(L,ox,oy,k){const p=this.p,W=this.w,H=this.h;for(const q of L){const v=q.cv||(q.cv=(colOf(q.c).v|0xff000000)>>>0),s=q.s||2,x=Math.round(q.x+ox),y=Math.round(q.z*k+oy-q.y);if(x<0||y<0||x+s>W||y+s>H)continue;for(let j=0,o=y*W+x;j<s;j++,o+=W)for(let i=0;i<s;i++)p[o+i]=v}}
 save(){this.st.push([this.A,this.B,this.C,this.D,this.E,this.F,this.globalAlpha,this.k0,this.k1,this.k2,this.k3])}
 restore(){const s=this.st.pop();if(s)[this.A,this.B,this.C,this.D,this.E,this.F,this.globalAlpha,this.k0,this.k1,this.k2,this.k3]=s}
 transform(a,b,c,d,e,f){const{A,B,C,D,E,F}=this;this.A=A*a+C*b;this.B=B*a+D*b;this.C=A*c+C*d;this.D=B*c+D*d;this.E=A*e+C*f+E;this.F=B*e+D*f+F}
 translate(x,y){this.transform(1,0,0,1,x,y)}scale(x,y){this.transform(x,0,0,y,0,0)}rotate(a){const c=Math.cos(a),s=Math.sin(a);this.transform(c,s,-s,c,0,0)}
 clipTo(x,y,w,h){this.k0=Math.max(this.k0,x);this.k1=Math.max(this.k1,y);this.k2=Math.min(this.k2,x+w);this.k3=Math.min(this.k3,y+h)}
 fillRect(x,y,w,h){if(this.A!==1||this.D!==1||this.E||this.F){x=x*this.A+this.E;y=y*this.D+this.F;w*=this.A;h*=this.D}
  let x0=Math.round(x),y0=Math.round(y),x1=Math.round(x+w),y1=Math.round(y+h);if(x0<0)x0=0;if(y0<0)y0=0;if(x1>this.w)x1=this.w;if(y1>this.h)y1=this.h;if(x0>=x1||y0>=y1)return;const p=this.p,W=this.w,q=this.col.a*this.globalAlpha*256|0,v=this.col.v;
  if(q>=255){const s=(v|0xff000000)>>>0;if(x1-x0>24)for(let j=y0;j<y1;j++)p.fill(s,j*W+x0,j*W+x1);else for(let j=y0;j<y1;j++)for(let i=j*W+x0,e=j*W+x1;i<e;i++)p[i]=s;return}if(q<=0)return;
  const n=256-q,rb=(v&0xff00ff)*q,gg=(v&0xff00)*q;for(let j=y0;j<y1;j++)for(let i=j*W+x0,e=j*W+x1;i<e;i++){const d=p[i];p[i]=((((d&0xff00ff)*n+rb)>>>8&0xff00ff)|(((d&0xff00)*n+gg)>>>8&0xff00)|0xff000000)>>>0}}
 drawImage(c,a1,a2,a3,a4){const s=srcOf(c),ga=this.globalAlpha*256|0;if(ga<=0)return;const sx=a3===undefined?1:a3/s.w,sy=a4===undefined?1:a4/s.h;let{A,B,C,D,E,F}=this;E+=A*a1+C*a2;F+=B*a1+D*a2;A*=sx;B*=sx;C*=sy;D*=sy;const W=this.w,p=this.p,d=s.d,w=s.w,h=s.h,X0=Math.max(0,this.k0),Y0=Math.max(0,this.k1),X1=Math.min(W,this.k2),Y1=Math.min(this.h,this.k3);
  if(D===1&&B===0&&(A===1||A===-1)){/* gerade, gespiegelt oder zur Seite geneigt: Zeile für Zeile */
   const oy=Math.round(F);for(let y=Math.max(0,Y0-oy),ye=Math.min(h,Y1-oy);y<ye;y++){const o=y*w,ox=Math.round(E+C*(y+.5)),r=(y+oy)*W;let i=s.a[y],e=s.b[y];if(A===1){if(ox+i<X0)i=X0-ox;if(ox+e>X1)e=X1-ox;if(i>=e)continue;if(s.full&&ga>=255){p.set(d.subarray(o+i,o+e),r+ox+i);continue}
     if(ga>=255)for(let k=r+ox+i,q=o+i,z=o+e;q<z;q++,k++){const v=d[q],a=v>>>24;if(a===255)p[k]=v;else if(a)this.mix(k,v,a+1)}else for(let k=r+ox+i,q=o+i,z=o+e;q<z;q++,k++){const v=d[q],a=v>>>24;if(a)this.mix(k,v,a*ga>>8)}}
    else{const R=ox-1;if(R-i>=X1)i=R-X1+1;if(R-e+1<X0)e=R-X0+1;for(let q=i;q<e;q++){const v=d[o+q],a=v>>>24;if(a){const k=r+R-q;if(a===255&&ga>=255)p[k]=v;else this.mix(k,v,a*ga>>8)}}}}return}
  const det=A*D-B*C;if(!det)return;const xs=[E,E+A*w,E+C*h,E+A*w+C*h],ys=[F,F+B*w,F+D*h,F+B*w+D*h],x0=Math.max(X0,Math.floor(Math.min(...xs))),x1=Math.min(X1,Math.ceil(Math.max(...xs))),y0=Math.max(Y0,Math.floor(Math.min(...ys))),y1=Math.min(Y1,Math.ceil(Math.max(...ys))),ia=D/det,ib=-B/det,ic=-C/det,id=A/det;
  for(let y=y0;y<y1;y++){let u=(x0+.5-E)*ia+(y+.5-F)*ic,v=(x0+.5-E)*ib+(y+.5-F)*id;for(let x=x0;x<x1;x++,u+=ia,v+=ib){if(u<0||v<0||u>=w||v>=h)continue;const t=d[(v|0)*w+(u|0)],a=t>>>24;if(a){if(a===255&&ga>=255)p[y*W+x]=t;else this.mix(y*W+x,t,a*ga>>8)}}}}
 mix(k,v,q){const n=256-q,d=this.p[k];this.p[k]=((((d&0xff00ff)*n+(v&0xff00ff)*q)>>>8&0xff00ff)|(((d&0xff00)*n+(v&0xff00)*q)>>>8&0xff00)|0xff000000)>>>0}
 /* Zerfall: Bildpunkte verschwinden nach einem Rauschmuster von unten nach oben, an der Kante glüht es. o: e Kantenfarben, t Färbung, y0/y1 Zeilen */
 zerfall(s,X,Y,fl,u,o){const p=this.p,W=this.w,H=this.h,w=s.w,h=s.h,E=o.e&&o.e.map(c=>(colOf(c).v|0xff000000)>>>0),t=o.t?(colOf(o.t).v|0xff000000)>>>0:0;for(let y=o.y0||0,ye=o.y1||h;y<ye;y++){const Y_=Y+y;if(Y_<0||Y_>=H)continue;const hh=(h-y)/h*.34;for(let i=s.a[y];i<s.b[y];i++){let v=s.d[y*w+i];if(!v)continue;const X_=X+(fl?w-1-i:i);if(X_<0||X_>=W)continue;if(u>0){const k=NZT[(y&63)<<6|i&63]*.66+hh-u;if(k<0)continue;if(E&&k<.13)v=E[k<.04?0:k<.085?1:2];else if(t)v=t}else if(t)v=t;p[Y_*W+X_]=v}}}
 /* Schleier der Nacht: erst Lichtinseln sammeln, dann alles auf einmal abdunkeln */
 veil(r,g,b,al,L){const m=this.lm.fill(255),W=this.lw,H=this.lh;for(const[c,x_,y_,w_,h_]of L){const x=x_/2,y=y_/2,w=w_/2,h=h_/2,s=c.la||(c.la=(()=>{const q=srcOf(c),A=new Uint8Array(q.d.length);for(let i=0;i<A.length;i++)A[i]=255-(q.d[i]>>>24);A.w=q.w;A.h=q.h;return A})()),x0=Math.max(0,Math.ceil(x)),x1=Math.min(W,Math.floor(x+w)),y0=Math.max(0,Math.ceil(y)),y1=Math.min(H,Math.floor(y+h)),k=s.w/w;for(let j=y0;j<y1;j++){const o=((j-y)*s.h/h|0)*s.w;for(let i=x0,u=(x0-x)*k;i<x1;i++,u+=k){const a=s[o+(u|0)];if(a!==255)m[j*W+i]=m[j*W+i]*a>>8}}}
  const p=this.p,v=(b&255)<<16|(g&255)<<8|r&255,vr=v&0xff00ff,vg=v&0xff00,K=al*256.99|0,FW=this.w,FH=this.h;for(let y=0,i=0;y<FH;y++){const l=(y>>1)*W;for(let x=0;x<FW;x+=2,i+=2){const q=m[l+(x>>1)]*K>>8;if(!q)continue;const n=256-q,vq=vr*q,gq=vg*q;let d=p[i];p[i]=((((d&0xff00ff)*n+vq)>>>8&0xff00ff)|(((d&0xff00)*n+gq)>>>8&0xff00)|0xff000000)>>>0;if(x+1<FW){d=p[i+1];p[i+1]=((((d&0xff00ff)*n+vq)>>>8&0xff00ff)|(((d&0xff00)*n+gq)>>>8&0xff00)|0xff000000)>>>0}}if(FW&1)i--}}
 /* Farbkurve je Kanal, für das warme Tageslicht */
 curve(R,G,B){const p=this.p;for(let i=0,e=p.length;i<e;i++){const d=p[i];p[i]=(0xff000000|B[d>>>16&255]<<16|G[d>>>8&255]<<8|R[d&255])>>>0}}
 flush(){this.cx.putImageData(this.img,0,0)}}

const NZT=(()=>{const L=Array.from({length:256},Math.random),o=new Float32Array(4096),q=(x,y)=>L[(y&15)<<4|x&15];for(let y=0;y<64;y++)for(let x=0;x<64;x++){const a=x/4,b=y/4,i=a|0,j=b|0,f=a-i,h=b-j;o[y<<6|x]=((q(i,j)*(1-f)+q(i+1,j)*f)*(1-h)+(q(i,j+1)*(1-f)+q(i+1,j+1)*f)*h)*.75+Math.random()*.25}return o})();
