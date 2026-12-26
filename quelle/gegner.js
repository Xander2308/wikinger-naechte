/* ---------- Neue Gegner: jeder bestraft eine andere schlechte Gewohnheit ----------
   Irrlicht: schwebt durch alles hindurch. Glutleiche: platzt. Berserker: rast in einer Linie. Totenrufer: hält Abstand und holt Tote zurück. */
const GEG={i:[3.2,48,5],x:[13,25,9],w:[17,27,13],n:[16,21,7]};
function gegAI(e,dt,dx,dz,d){const h=S.hero,D=(11+nm()*2.4)*(1+Math.max(0,nm()-3)*.12);if(NEU[e.k])return NEU[e.k](e,dt,dx,dz,d,D);
 if(e.k==='i'){const w=Math.sin(e.ph*3+e.sd)*46;e.x+=-dz/d*w*dt;e.z+=dx/d*w*dt;return 1}
 if(e.k==='x'){if(e.fuse>0){e.fuse-=dt;if(e.fuse<=0){e.fuse=0;e.hp=0;hurt(e,1)}return 0}if(d<26){e.fuse=.75;sfx('feuer')}return 1}
 e.shotT-=dt;
 if(e.k==='w'){if(e.run>0){e.run-=dt;e.x+=e.rx*250*dt;e.z+=e.rz*250*dt;if(Math.random()<.5)S.parts.push({x:e.x,y:2,z:e.z,vx:0,vy:30,vz:0,l:.35,c:'#8a7a66',s:3});if(d<19&&!e.rh){e.rh=1;hitHero(D*1.35,e)}if(e.run<=0)e.stun=Math.max(e.stun||0,.75);return 0}
  if(e.wu>0){e.wu-=dt;if(e.wu<=0){e.run=.62;e.rh=0;sfx('dash')}return 0}
  if(e.shotT<=0&&d<165&&d>34){e.shotT=3.4+Math.random();e.wu=.65;e.rx=dx/d;e.rz=dz/d;for(let k=1;k<9;k++)tele(e.x+e.rx*k*18,e.z+e.rz*k*18,10,.62,0,k*.01,'#ff785a','line')}return 1}
 /* Totenrufer */
 if(e.shotT<=0){e.n=(e.n||0)+1;atkA(e,.6);if(e.n%2){e.shotT=2.4;tele(h.x+h.vx*.3,h.z+h.vz*.3,25,.85,D,0,'#5ae0d0','root')}else{e.shotT=2.6;if(S.en.length<EMAX)summon('d',2+(RUN.night>6?1:0),e.x,e.z,26);S.lights.push({x:e.x,z:e.z,r:80,l:.4,m:.4});sfx('horn')}}
 return d<95?-.9:d>150?1:.1}
/* Glutleiche platzt kurz nach dem Tod und reißt andere mit */
function boomX(e){const x=e.x,z=e.z,D=(13+nm()*2.6)*(1+Math.max(0,nm()-3)*.12);tele(x,z,36,.5,D,0,'#ff8a3c','glut');later(.5,()=>{S.lights.push({x,z,r:120,l:.3,m:.3});S.fires.push({x,z,l:1.8,tk:.3,dm:1});stamp(eins(SPUR.brand),x,z,.7,1.3);puff(x,z,'glut',5,60,8);for(const o of S.en)if(!o.dead&&!o.node&&hyp(o.x-x,o.z-z)<42){const d=hyp(o.x-x,o.z-z)||1;curW=null;dmS='glutl';hurt(o,9*Math.pow(HPG,nm()*.8),(o.x-x)/d*2,(o.z-z)/d*2,null,1)}})}
/* Wer steht, wird gepackt: Hände brechen aus dem Boden */
function stepHand(dt){if(S.tag||S.lab||RUN.night<2||S.dawn)return;const h=S.hero;if(S.ax_===undefined||hyp(h.x-S.ax_,h.z-S.az_)>38){S.ax_=h.x;S.az_=h.z;S.aT=0;return}S.aT+=dt;if(S.aT<3.2)return;S.aT=2.1;tele(h.x,h.z,27,.75,(10+nm()*3.6)*(1+Math.max(0,nm()-3)*.15),0,'#8fe07a','hand');if(!bot&&!S.hT_&&!META.seen.hand){S.hT_=1;META.seen.hand=1;toast('Bleib nicht stehen, die Toten greifen nach dir')}}
function wisp(e,ox,oy,T2){const b=Math.sin(e.ph*5)*3,X=Math.round(e.x+ox),Y=Math.round(e.z*K2+oy)-20+Math.round(b),R=(c,a,d,w,h)=>{g.fillStyle=c;g.fillRect(X+a,Y+d,w,h)},f=e.fl>0;
 for(let k=0;k<5;k++){const y=-6-k*3,w=Math.max(1,6-k)+(Math.sin(T2*12+k+e.sd)>0?1:0),sx=Math.round(Math.sin(T2*9+k*.9+e.sd)*k*.8);R('#10303a',sx-w/2-1|0,y-1,w+2,4);R(f?'#fff':k<2?'#5ae0d0':'#2a9aa8',sx-w/2|0,y,w,3)}
 R('#10303a',-6,-6,12,12);R(f?'#fff':'#5ae0d0',-5,-5,10,10);R(f?'#fff':'#c8fff4',-4,-4,8,7);R('#10303a',-3,-2,2,3);R('#10303a',1,-2,2,3);R('#10303a',-1,2,2,2)}
