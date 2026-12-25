const place=(e,x,z)=>{const d=hyp(x,z),m=rad(Math.atan2(z,x))+20;if(d>m){x*=m/d;z*=m/d}e.x=x;e.z=z};
/* ---------- Die Nacht: Gesicht je Nacht, Sturmwellen aus einer Richtung, Bosse mit eigenen Angriffen ---------- */
const SURGE=[13,28,43,57],DIRN=['Osten','Südosten','Süden','Südwesten','Westen','Nordwesten','Norden','Nordosten'];
const EMAX=130;
function pickKind(){const T_=TH(),n=RUN.night,u=Math.random();let s=0;for(const k in T_.mix){s+=T_.mix[k];if(u<s)return k==='n'&&S.en.filter(e=>e.k==='n').length>3?'d':k}const v=Math.random();if(n>=2&&v<.07)return'r';if(n>=2&&v<.11)return'i';if(n>=3&&v<.16)return'b';if(n>=4&&v<.2)return'x';if(n>=5&&v<.25)return's';if(n>=5&&v<.29)return'w';if(n>=5&&v<.31)return't';if(n>=6&&v<.325&&S.en.filter(e=>e.k==='n').length<3)return'n';const m=BIO[bio].mix;if(n>=2&&m&&Math.random()<(m==='t'?.04:.08))return m;return'd'}
function nightRate(over){const T_=TH(),om=RUN.omen;return(over?.45:.85+S.t/NIGHT*1.9)*([1.15,1.08,1.12,1.9,2.4,1.95,3.3,4.3,4.2][nm()]||3.6)*(T_.rate||1)*(om==='blut'?1.4:om==='riesen'?.6:1)*(RUN.ruf?1.33:1)*(1+.05*(RUN.wi||0))}
function stepWaves(dt,over){if(S.sw){S.sw.t-=dt;if(S.sw.t<=0){const w=S.sw;S.sw=null;const T_=TH(),n=Math.round((8+nm()*2.7)*(T_.rate>1.4?1.35:1)*(RUN.ruf?1.33:1));S.shake=.18;for(let i=0;i<n&&S.en.length<EMAX+20;i++){const e=spawn(i%5===4?pickKind():Object.keys(T_.mix)[0]&&Math.random()<.35?Object.keys(T_.mix)[0]:'d'),a=w.a+(i%8-3.5)*.085,r=Math.min(275+(i/8|0)*17,4e3);place(e,S.hero.x+Math.cos(a)*r,S.hero.z+Math.sin(a)*r*.85);e.spd*=1.12}}}
 if(!over&&S.su&&S.su.length&&S.t>=S.su[0]){S.su.shift();const a=Math.random()*6.283;S.sw={a,t:2.2,m:2.2};if(!bot){toast('Sturm aus '+DIRN[((Math.round(a/(Math.PI/4))%8)+8)%8]);sfx('horn')}}}
/* Bodenzeichen mit Verzögerung: d warten, dann t aufladen */
const tele=(x,z,r,t,dmg,d=0,c='#ff785a',k='')=>S.tele.push({x,z,r,t,m:t,dmg,d,c,k});
const BOSS={jarl:{k:'boss',n:'Der Draugr-Jarl',s:'Herr der Hügelgräber',hp:160,spd:27,dmg:12,pic:'jarl'},hexe:{k:'hexe',n:'Die Völva',s:'Sie kennt deinen Tod',hp:500,spd:30,dmg:9,pic:'hexe'},koenig:{k:'king',n:'Der Winterkönig',s:'Herr über Eis und Tote',hp:1150,spd:24,dmg:14,pic:'koenig'}};
const bossT=()=>BOSS[(RUN.plan||[])[RUN.night-1]]||BOSS.jarl;
function spawnBoss(){const B=bossT(),e=spawn('boss');e.bk=B.k;e.hp=e.max=B.hp*Math.pow(HPG,nm())*(1+.2*(RUN.wi||0));e.spd=B.spd;e.dmg=B.dmg*(1.1+nm()*.2);e.shotT=2;e.ph2=0;e.x=(e.x+S.hero.x)/2;e.z=(e.z+S.hero.z)/2;S.boss=e;S.bT0=S.t;for(const o of S.en){const dx=o.x-e.x,dz=o.z-e.z,d=hyp(dx,dz)||1;if(o!==e&&d<50){o.x+=dx/d*40;o.z+=dz/d*40}}cine('boss',2.5)}
function summon(k,n,x,z,r){for(let i=0;i<n;i++){const e=spawn(k),a=i/n*6.283+Math.random();e.x=x+Math.cos(a)*r;e.z=z+Math.sin(a)*r*.8;e.rise=.7}}
function bossAI(e,dt,dx,dz,d){const h=S.hero,D=14+nm()*2.2,ra=e.hp<e.max*.45;e.shotT-=dt*(ra?1.35:1);if(e.cT>0)e.cT-=dt;
 if(e.bk==='boss'){/* Jarl: Bodenbeben, Sturmlauf in gerader Linie, ruft Tote */
  if(e.run>0){e.run-=dt;e.x+=e.rx*235*dt;e.z+=e.rz*235*dt;if(Math.random()<.6)S.parts.push({x:e.x,y:2,z:e.z,vx:0,vy:30,vz:0,l:.4,c:'#8a7a66',s:3});if(d<24&&!e.rh){e.rh=1;hitHero(D*1.2,e)}if(!e.bh&&hyp(BGX-e.x,BGZ-e.z)<62){e.bh=1;hitBau(1)}return 0}
  if(e.wu>0){e.wu-=dt;if(e.wu<=0){e.run=.62;e.rh=0;e.bh=0;sfx('slam')}return 0}
  if(e.shotT<=0){e.n=(e.n||0)+1;const m=e.n%3;if(m===1){e.shotT=2.7;atkA(e,.6);tele(h.x+h.vx*.35,h.z+h.vz*.35,38,1.0,D);if(ra)tele(h.x,h.z,30,1.0,D,.5)}else if(m===2){e.shotT=3;e.wu=.75;e.rx=dx/d;e.rz=dz/d;for(let k=1;k<9;k++)tele(e.x+e.rx*k*18,e.z+e.rz*k*18,13,.72,0,k*.01,'#ffb45a','line')}else{e.shotT=2.6;atkA(e,.8);summon('d',3+(ra?2:0),e.x,e.z,40);sfx('horn')}}return 1}
 if(e.bk==='hexe'){/* Völva: hält Abstand, verschwindet, Wurzeln unter den Füßen, Kreise aus Seelenkugeln */
  if(e.shotT<=0){e.n=(e.n||0)+1;const m=e.n%4;atkA(e,.8);if(m===1){e.shotT=2.2;for(let k=0;k<(ra?5:3);k++)later(k*.42,()=>{if(S.boss===e&&!e.dead)tele(S.hero.x+S.hero.vx*.25,S.hero.z+S.hero.vz*.25,23,.8,D*.8,0,'#8fe07a','root')})}
   else if(m===2){e.shotT=2;const n=ra?16:11,o=Math.random();for(let i=0;i<n;i++){const a=(i+o)/n*6.283;S.arrows.push({x:e.x,z:e.z,vx:Math.cos(a)*54,vz:Math.sin(a)*54,l:4,dmg:D*.45,k:'seele'})}sfx('eis')}
   else if(m===3){e.shotT=1.5;for(let i=0;i<20;i++)S.parts.push({x:e.x+(Math.random()-.5)*20,y:Math.random()*50,z:e.z,vx:(Math.random()-.5)*60,vy:30,vz:0,l:.6,c:i%2?'#6a4a9a':'#8fe07a',s:3});const a=Math.atan2(-dz,-dx)+(Math.random()-.5)*2.2;let nx=h.x+Math.cos(a+3.14)*105,nz=h.z+Math.sin(a+3.14)*105;const r=rad(Math.atan2(nz,nx))-20,q=hyp(nx,nz);if(q>r){nx*=r/q;nz*=r/q}e.x=nx;e.z=nz;S.lights.push({x:nx,z:nz,r:90,l:.3,m:.3});sfx('dash')}
   else{e.shotT=2.6;summon('r',2+(ra?2:0),e.x,e.z,34)}}return d<85?-.7:d>120?1:.15}
 /* Winterkönig: Eislinien, Ringe, friert den Hof ein, zweite Phase mit Schneesturm */
 if(!e.ph2&&e.hp<e.max*.5){e.ph2=1;e.shotT=1.6;S.shake=.5;sfx('horn');sfx('eis');if(!bot)big('Fimbulwinter','Deine Burg erstarrt','bad');S.bfz=6;S.storm=1;summon('s',4,e.x,e.z,44)}
 if(e.shotT<=0){e.n=(e.n||0)+1;const m=e.n%4;atkA(e,.7);if(m===1||m===3&&e.ph2){e.shotT=2.5;const a0=Math.atan2(dz,dx);for(const o of e.ph2?[-.5,0,.5]:[0])for(let k=1;k<11;k++)tele(e.x+Math.cos(a0+o)*k*22,e.z+Math.sin(a0+o)*k*22,14,.7,D,k*.055,'#8fd2f4','eis')}
  else if(m===2){e.shotT=2.8;for(let q=0;q<(e.ph2?3:2);q++){const R=34+q*34,n=6+q*5;for(let i=0;i<n;i++){const a=i/n*6.283;tele(e.x+Math.cos(a)*R,e.z+Math.sin(a)*R,15,.75,D,q*.38,'#8fd2f4','eis')}}}
  else if(m===3){e.shotT=2.4;summon('s',2,e.x,e.z,40)}else{e.shotT=2.6;tele(h.x,h.z,34,.9,D*1.1,0,'#8fd2f4','eis')}}return 1}
const atkA=(e,t)=>{e.at=e.atm=t};
/* Trifft einen Schild: Hiebe prallen ab, bis er bricht; Blitz, Brand und Schätze gehen hindurch */
function shield(e,d,dk){if(!(e.sh>0)||bolt||e.slow>0||e.stun>0||!curW||dk==='feuer')return d;e.sh-=d;if(e.sh<=0){e.stun=.7;sfx('brett');for(let i=0;i<14;i++)S.parts.push({x:e.x,y:16+Math.random()*10,z:e.z,vx:(Math.random()-.5)*150,vy:40+Math.random()*70,vz:(Math.random()-.5)*90,l:.5,c:['#c8402e','#efe6d2','#9a6a40'][i%3],s:i%2?3:2});return d}
 sfx('klirr');for(let i=0;i<3;i++)S.parts.push({x:e.x,y:16,z:e.z,vx:(Math.random()-.5)*90,vy:50,vz:0,l:.2,c:'#fff3c8'});return d*.15}
/* Gold regnet, die Zeit hält kurz an */
function bossDown(e){S.sl=1.5;S.bd=bot?.1:1.9;S.shake=.6;S.tele=[];S.arrows=[];S.storm=0;S.lights.push({x:e.x,z:e.z,r:220,l:.8,m:.8});for(let i=0;i<70;i++){const a=Math.random()*6.283,v=40+Math.random()*150;S.parts.push({x:e.x,y:20+Math.random()*30,z:e.z,vx:Math.cos(a)*v,vy:90+Math.random()*150,vz:Math.sin(a)*v*.6,l:1+Math.random()*.8,c:['#ffd668','#fff3c8','#e0b050'][i%3],s:i%3?2:3})}for(const o of S.en)if(o!==e&&!o.dead&&!o.node)later(.15+Math.random()*.5,()=>{if(!o.dead){curW=null;chD=9;hurt(o,9999,0,0,null,1);chD=0}});sfx('sieg');const B=bossT();S.bT=S.t-(S.bT0||S.t);if(!bot)big(B.n,'ist gefallen','tag');META.boss=META.boss||{};META.boss[e.bk]=1;tat(e.bk==='king'?'koenig':e.bk==='hexe'?'hexe':'jarl')}
