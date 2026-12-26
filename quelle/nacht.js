/* ---------- Ablauf der Nacht: Formationen, Hauptleute, Schreine ---------- */
const FORM={trupp:1,ring:1,hatz:2,zange:3,wall:3};
function planNacht(){const n=RUN.night,L=[];if(n===1)L.push([14,'trupp'],[29,'ring'],[47,'trupp']);else{const P=Object.keys(FORM).filter(k=>FORM[k]<=n).sort(()=>Math.random()-.5);if(n===2)L.push([12,'trupp'],[27,'hatz'],[52,'ring']);else for(const[i,t]of[11,25,39,53].entries())L.push([t+Math.random()*3,P[i%P.length]])}if(!isBoss(n))L.push([61,'finale']);S.ev=L;S.eliteAt=n<4?[40]:[21,45];S.elN=S.eliteAt.length;S.sg={dmg:0,cd:0};S.hf=[];S.ob=[];if(!bot)karte()}
const EVS={
 trupp(n){const A=Math.random()*6.283,k0=Object.keys(TH().mix)[0];for(let i=0;i<n;i++){const e=spawn(i%5===4?pickKind():k0&&Math.random()<.35?k0:'d'),a=A+(i%8-3.5)*.085,r=275+(i/8|0)*17;place(e,S.hero.x+Math.cos(a)*r,S.hero.z+Math.sin(a)*r*.85);e.spd*=1.12}},
 /* Umzingelt: Tote brechen rings um dich aus dem Boden */
 ring(n){const h=S.hero,m=Math.round(n*1.25),R=128;S.shake=Math.max(S.shake,.2);for(let i=0;i<m;i++){const a=i/m*6.283,e=spawn(i%7===3?pickKind():'d');place(e,h.x+Math.cos(a)*R,h.z+Math.sin(a)*R);e.rise=1;e.spd*=.85;if(!bot&&i%2)puff(e.x,e.z,'staub',1,8)}},
 /* Hatz: eine Meute jagt in einer Bahn über die Lichtung, wer drin steht, wird überrannt */
 hatz(n){const h=S.hero,a=Math.random()*6.283,dx=Math.cos(a),dz=Math.sin(a),cx=h.x+h.vx*.4,cz=h.z+h.vz*.4;for(let k=-11;k<=11;k++)tele(cx+dx*k*21,cz+dz*k*21,24,1.05,0,Math.abs(k)*.008,'#ff9a5a','line');sfx('horn');later(.8,()=>{for(let i=0;i<n*1.1;i++){const e=spawn(RUN.night<2?'d':'r'),q=(i%4-1.5)*13,r=-285-(i/4|0)*20;e.x=cx+dx*r-dz*q;e.z=cz+dz*r+dx*q;e.mv={x:dx,z:dz,v:172,l:3.3};e.hat=1}})},
 zange(n){const a=Math.random()*3.14;for(const s of[0,3.1416])for(let i=0;i<n*.62;i++){const e=spawn(i%4===3?pickKind():'d'),b=a+s+(i%6-2.5)*.1,r=262+(i/6|0)*16;place(e,S.hero.x+Math.cos(b)*r,S.hero.z+Math.sin(b)*r*.85);e.spd*=1.18}},
 /* Schildwall: eine geschlossene Reihe marschiert quer durch. Durchbrechen oder ausweichen */
 wall(n){const h=S.hero,a=Math.random()*6.283,dx=Math.cos(a),dz=Math.sin(a),m=Math.round(n*1.15);for(let i=0;i<m;i++){const e=spawn(RUN.night>4&&i%2?'s':'d'),q=(i-(m-1)/2)*14;place(e,h.x-dx*215-dz*q,h.z-dz*215+dx*q);e.mv={x:dx,z:dz,v:40,l:9};e.hp*=1.25;e.max=e.hp}sfx('horn')},
 finale(n){S.fin=1;if(!bot){toast('Letzter Ansturm');sfx('horn')}S.shake=.25;EVS.ring(n*.8);later(1.5,()=>EVS.zange(n))}};
const AFX={glut:{n:'Brennend',c:'#ff7ad0'},frost:{n:'Frostig',c:'#8fd2f4'},sturm:{n:'Gewittrig',c:'#ffe96a'},ruf:{n:'Rufend',c:'#c8a0ff'}};
function hauptmann(){const e=spawn('e');if(RUN.night>1){e.af=eins(Object.keys(AFX));e.afT=2;e.hp=e.max=e.hp*1.15}e.last=--S.elN<=0;if(!bot)sfx('horn')}
function stepNacht(dt,over){const h=S.hero;if(S.tag||S.lab||!S.ev)return;
 for(const f of S.hf){f.l-=dt;if(f.l>0&&hyp(f.x-h.x,f.z-h.z)<11)hitHero(4+nm()*1.7,{k:'glutf'})}S.hf=S.hf.filter(f=>f.l>0);
 if(!over){while(S.ev.length&&S.t>=S.ev[0][0]){const k=S.ev.shift()[1],n=Math.round((8+nm()*2.7)*(TH().rate>1.4?1.2:1)*(RUN.ruf?1.33:1));if(S.en.length<EMAX+10)EVS[k](n)}
  if(bot&&!neu&&S.t>30&&!S.bs&&RUN.night>1){S.bs=1;S.sg.dmg+=.12}}
 for(const e of S.en){if(!e.af||e.dead||e.rise>0)continue;e.afT-=dt;if(e.afT>0)continue;const D=10+nm()*2;
  if(e.af==='glut'){e.afT=.32;S.hf.push({x:e.x,z:e.z,l:3.4});if(S.hf.length>40)S.hf.shift()}else if(e.af==='frost'){e.afT=3.2;for(let i=0;i<7;i++){const a=i/7*6.283;tele(e.x+Math.cos(a)*44,e.z+Math.sin(a)*44,16,.85,D*.8,0,'#8fd2f4','eis')}}else if(e.af==='sturm'){e.afT=2.3;for(let i=0;i<3;i++)tele(h.x+h.vx*.4+(Math.random()-.5)*70*i,h.z+h.vz*.4+(Math.random()-.5)*70*i,17,.8,D*.9,i*.16,'#ffe96a','strahl')}else{e.afT=5;if(S.en.length<EMAX)summon('d',3+(RUN.night>6?1:0),e.x,e.z,30);sfx('horn')}}
 stepOb(dt)}
/* geradeaus marschieren */
function eigenGang(e,dt,dx,dz,d,sp){if(e.mv){const m=e.mv;m.l-=dt;if(m.l<=0)e.mv=null;if(sp>0)sp=m.v*(e.slow>0?.45:1);if(e.hat&&Math.random()<.05&&!bot)puff(e.x,e.z,'staub',1,6);return[m.x,m.z,sp]}return[dx/d,dz/d,sp]}
/* ---------- Dinge auf der Lichtung ---------- */
const OBJ={kraft:{p:'axt',c:'#ff9a5a',t:'+15 % Schaden bis zum Morgen'},tempo:{p:'Tempo',c:'#9fe07a',t:'+15 % Angriffstempo bis zum Morgen'},schutz:{p:'schild',c:'#8fd2f4',t:'Die nächsten vier Treffer prallen ab'}};
const GAB={herz:{p:'zaeh',c:'#ff785a'},magnet:{p:'magnet',c:'#7fe0ff'},bombe:{p:'finale',c:'#ffb03c'}};
function karte(){const n=RUN.night;
 /* ein Schrein, später zwei, immer an einem Ort draußen */
 const K=Object.keys(OBJ).sort(()=>Math.random()-.5),OR=ORTE.slice().sort(()=>Math.random()-.5);for(let i=0;i<Math.min(OR.length,n<2?0:n<5?1:2);i++){const o=OR[i];for(let t=0;t<80;t++){const a=Math.random()*6.283,r=50+Math.random()*50,x=o.x+Math.cos(a)*r,z=o.z+Math.sin(a)*r;if(hyp(x,z)<rad(Math.atan2(z,x))-26&&props.every(p=>!p.solid||hyp(p.x-x,p.z-z)>p.r+22)){S.ob.push({k:'schrein',x,z,a:K[i],q:0,t:0});break}}}}
const gabe=(k,x,z)=>S.ob.push({k:'gabe',a:k,x,z,t:0,l:26});
function stepOb(dt){const h=S.hero;for(const o of S.ob){o.t+=dt;const d=hyp(o.x-h.x,o.z-h.z);
 if(o.k==='gabe'){o.l-=dt;if(o.l<=0)o.x_=1;else if(o.t>.35&&d<16){o.x_=1;nimm(o.a,o)}}
 else if(o.k==='schrein'){if(o.done)continue;if(d<36){o.q+=dt/3;if((o.q*8|0)!==((o.q-dt/3)*8|0))sfx('klick');if(o.q>=1){o.done=1;weihe(o)}}else o.q=Math.max(0,o.q-dt*.12)}}
 S.ob=S.ob.filter(o=>!o.x_);}
function nimm(k,o){const h=S.hero,st=ST();S.lights.push({x:h.x,z:h.z,r:130,l:.4,m:.4});sfx('lvl');if(k==='herz'){h.hp=Math.min(st.hp,h.hp+st.hp*.2);pop('+'+Math.round(st.hp*.2)+' LEBEN','#ff9a8a',0)}else if(k==='magnet'){for(const q of S.gems)q.pull=1;pop('ALLE SEELEN','#7fe0ff',0)}
 else if(k==='bombe'){pop('THORS ZORN','#ffe96a',0);S.shake=.45;const L=S.en.filter(e=>!e.dead&&!(e.rise>0)&&hyp(e.x-h.x,e.z-h.z)<250);L.forEach((e,i)=>later(.02+Math.min(.7,i*.022),()=>{if(e.dead)return;if(i<26)S.fx.push({k:'strahl',x:e.x,z:e.z,l:.22,sd:i*77});curW=null;chD=9;bolt=1;dmS='bombe';hurt(e,(e.big?8:20)*mPow(),0,0,null,1);bolt=0;chD=0;if(i%4===0)sfx('blitz')}))}}
function weihe(o){const A=OBJ[o.a];S.fx.push({k:'nova',el:'seele',x:o.x,z:o.z,r:90,l:.45});S.lights.push({x:o.x,z:o.z,r:180,l:.6,m:.6});S.shake=.2;sfx('sieg');big({kraft:'Kraft',tempo:'Tempo',schutz:'Schutz'}[o.a],A.t,'gut');if(o.a==='kraft')S.sg.dmg+=.15;else if(o.a==='tempo')S.sg.cd+=.15;else S.sz=(S.sz||0)+4}
/* Zeichnen: am Boden der Kreis, darüber das Ding mit seinem Zeichen */
const icoS=id=>{art(id);return ARTC[id]};
function obBoden(ox,oy,T2){for(const f of S.hf||[]){const X=Math.round(f.x+ox),Y=Math.round(f.z*K2+oy);ell(X,Y+1,10,'#7a2a8a',.3)}for(const o of S.ob||[]){const X=o.x+ox,Y=o.z*K2+oy;if(o.k==='schrein'&&!o.done){const c=OBJ[o.a].c;ell(X,Y,36,c,.1);if(o.q>0)ell(X,Y,36*Math.sqrt(Math.min(1,o.q)),c,.36);rand(X,Y,36,'#10181c',4);rand(X,Y,36,c,2,o.q>0?T2:0)}else if(o.k==='gabe'){const c=GAB[o.a].c;ell(X,Y,13+Math.sin(T2*6)*2,c,.4)}}}
function zahl(str,X,Y,s,c){const w=str.length*4*s-s;X=Math.round(X-w/2);Y=Math.round(Y);for(let p=0;p<2;p++){g.fillStyle=p?c:'#0b1218';for(let q=0;q<str.length;q++){const m=DIG[+str[q]];for(let i=0;i<15;i++)if(m[i]==='1'){const x=X+(q*4+i%3)*s,y=Y+(i/3|0)*s;if(p)g.fillRect(x,y,s,s);else g.fillRect(x-1,y-1,s+2,s+2)}}}}
function drawOb(o,blit,ox,oy,T2){const X=Math.round(o.x+ox),Y=Math.round(o.z*K2+oy),ic=(id,y,a=1)=>{const s=icoS(id);g.globalAlpha=a;g.drawImage(s,X-16,Y-y-16);g.globalAlpha=1};if(o.k==='schrein'){blit(WP.m_runen,o.x,o.z,0);if(!o.done)ic(OBJ[o.a].p,76+Math.round(Math.sin(T2*3)*3))}else if(o.k==='gabe'){if(o.l<4&&Math.floor(T2*8)%2)return;const b=Math.round(Math.abs(Math.sin(T2*4))*5+Math.max(0,.35-o.t)*90);ic(GAB[o.a].p,17+b)}}
