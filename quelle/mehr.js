/* ---------- Mehr Inhalt, alte Regeln: neue Gegner, Bosse, Waffen, Runen, Schätze, Formationen, Omen, Schreine, Gegenden ---------- */
/* Gegner: m Moorleiche, f Frosthexer, h Hornbläser, c Sargträger. Bosse: faehr Fährmann, surt Glutfürst */
{const N={f:CH.frosth,m:CH.moor,h:CH.hornb,c:CH.traeger,faehr:CH.faehr,surt:CH.surt};for(const k in N){FRK[k]=await sheet8(N[k]);if(k==='m')FRK[k]=tint8(FRK[k],'#8fd05a',.3);FRWK[k]=tint8(FRK[k],'#ffe9d0',.62);if(k.length<2)FRIK[k]=tint8(FRK[k],'#7fc8ff',.55)}
 const cp=(F,h)=>{const s=F.fr[0][0],c=document.createElement('canvas');c.width=c.height=h;c.getContext('2d').drawImage(toCv(s.c),Math.round(s.w/2-h/2),0,h,h,0,0,h,h);return c.toDataURL()};ART_.sumpf=cp(FRK.m,38);ART_.frosth=cp(FRK.f,40);ART_.hornb=cp(FRK.h,44);ART_.sarg=cp(FRK.c,46);ART_.faehr=cp(FRK.faehr,62);ART_.surt=cp(FRK.surt,72)}
Object.assign(GEG,{m:[13,18,9],f:[11,18,6],h:[22,20,8],c:[34,15,12]});
Object.assign(EN,{m:'einer Moorleiche',f:'einem Frosthexer',h:'einem Hornbläser',c:'einem Sargträger'});
const NEU={
 /* zieht Gift hinter sich her, mitten im Pulk wird es eng */
 m(e,dt){e.tr=(e.tr===undefined?.5:e.tr)-dt;if(e.tr<=0){e.tr=.6;S.hf.push({x:e.x,z:e.z,l:2.6});if(S.hf.length>40)S.hf.shift()}return 1},
 /* lässt Eis in einer Reihe auf dich zulaufen */
 f(e,dt,dx,dz,d,D){e.shotT-=dt;if(e.shotT<=0&&d<200){e.shotT=3+Math.random()*.6;atkA(e,.6);const n=RUN.night>6?8:6;for(let k=1;k<=n;k++)tele(e.x+dx/d*k*25,e.z+dz/d*k*25,13,.8,D*.85,k*.07,'#8fd2f4','eis');sfx('eis')}return d<105?-.8:d>150?1:.1},
 /* bläst zum Angriff: drei Hetzer rasen in gerader Bahn los */
 h(e,dt,dx,dz,d){e.shotT-=dt;if(e.shotT<=0&&d<240){e.shotT=5.2;atkA(e,.8);sfx('horn');const x=dx/d,z=dz/d;for(let k=0;k<10;k++)tele(e.x+x*k*24,e.z+z*k*24,18,.8,0,k*.01,'#ff9a5a','line');later(.75,()=>{if(e.dead||S.en.length>EMAX)return;for(let i=0;i<3+(RUN.night>7?1:0);i++){const o=spawn('r'),q=(i-1)*13;o.x=e.x-z*q;o.z=e.z+x*q;o.mv={x,z,v:165,l:2.2};o.hat=1}})}return d<120?-.8:d>170?1:.1},
 c(){return .92}};
/* der Sarg springt auf */
function totX(e){if(e.k==='c'&&!S.tag&&S.en.length<EMAX+8){summon(RUN.night>6?'r':'d',3+(RUN.night>6?1:0),e.x,e.z,20);puff(e.x,e.z,'staub',5,34);sfx('brett')}
 if(!RUN.sch)return;const h=S.hero;if(rn('Blut'))h.hp=Math.min(ST().hp,h.hp+.22*rn('Blut'));
 if(hasS('grabfrost')&&e.slow>0&&chOK()){chain('FROST','#9fe0ff');const x=e.x,z=e.z;later(.07,()=>{S.fx.push({k:'nova',el:'eis',x,z,r:44,l:.4});for(const o of S.en)if(!o.dead&&!(o.noF>S.t)&&hyp(o.x-x,o.z-z)<46){o.slow=Math.max(o.slow||0,3);curW=null;dmS='grabfrost';chD=9;hurt(o,3*SM('grabfrost'));chD=0}})}
 if(hasS('himmel')&&(S.hiN=(S.hiN||0)+1)>=16){S.hiN=0;himmel(3,6*SM('himmel'),'himmel')}}
/* Blitze vom Himmel auf zufällige Gegner in Sicht */
function himmel(n,d,wer,st,w){const h=S.hero,L=S.en.filter(e=>!e.dead&&!(e.rise>0)&&hyp(e.x-h.x,e.z-h.z)<190).sort(()=>Math.random()-.5).slice(0,n);if(L.length&&wer!=='keil')chain('BLITZ','#ffe27a');L.forEach((e,i)=>later(i*.06,()=>{const x=e.x,z=e.z;S.fx.push({k:'strahl',x,z,l:.22,sd:i*77+(S.t*50|0)});S.lights.push({x,z,r:80,l:.18,m:.18});stamp(eins(SPUR.brand),x,z,.4,.8);for(const o of S.en)if(!o.dead&&hyp(o.x-x,o.z-z)<14+(o.big?8:0)){curW=w||null;if(!w)chD=3;bolt=1;dmS=wer;hurt(o,d);bolt=0;chD=0;if(st)o.stun=Math.max(o.stun||0,.8)}curW=null;sfx('blitz')}));return L.length}
function dashX(){const h=S.hero;if(!RUN.sch||S.lab&&!S.en)return;if(hasS('winter')){const R=62*(1+.2*(sl('winter')-1));S.fx.push({k:'nova',el:'eis',x:h.x,z:h.z,r:R,l:.45});for(const e of S.en)if(!(e.noF>S.t)&&hyp(e.x-h.x,e.z-h.z)<R)e.slow=Math.max(e.slow||0,3)}if(hasS('eifer')&&!(S.eiT>S.t)){S.eiT=S.t+3.2-.6*sl('eifer');for(const w of RUN.wep)w.t=0}}
function racheX(){const h=S.hero;if(!hasS('rache')||S.raT>S.t)return;S.raT=S.t+.8;const x=h.x,z=h.z;chain('RACHE','#ff8a4a');S.fx.push({k:'boom',x,z,r:52,l:.3});S.lights.push({x,z,r:130,l:.3,m:.3});stamp(eins(SPUR.brand),x,z,.6,1.6);puff(x,z,'glut',5,70,8);for(const e of S.en){const dx=e.x-x,dz=e.z-z,d=hyp(dx,dz)||1;if(!e.dead&&d<62){e.burn=3+rn('Dauer')*.7;curW=null;chD=9;dmS='rache';hurt(e,6*SM('rache'),dx/d*2.6,dz/d*2.6,null,1);chD=0}}}
/* Bosse: dieselben Zeichen am Boden, neue Folge */
Object.assign(BOSS,{faehr:{k:'faehr',n:'Der Fährmann',s:'Er holt, was ihm gehört',hp:165,spd:28,dmg:11,pic:'faehr'},surt:{k:'surt',n:'Der Glutfürst',s:'Unter ihm brennt der Schnee',hp:330,spd:25,dmg:11,pic:'surt'}});
const BNEU={faehr(e,dt,dx,dz,d,D,ra){const h=S.hero;if(e.shotT<=0){e.n=(e.n||0)+1;const m=e.n%4;atkA(e,.7);
  if(m===1){e.shotT=2.4;const n=ra?14:10,o=Math.random();for(let i=0;i<n;i++){const a=(i+o)/n*6.283;S.arrows.push({x:e.x,z:e.z,vx:Math.cos(a)*56,vz:Math.sin(a)*56,l:4,dmg:D*.5,k:'seele'})}sfx('eis')}
  else if(m===2){/* Flut: drei Bahnen nebeneinander rollen auf dich zu */e.shotT=2.9;const x=dx/d,z=dz/d;for(const q of ra?[-40,0,40]:[-22,22])for(let k=1;k<10;k++)tele(e.x+x*k*23-z*q,e.z+z*k*23+x*q,15,.75,D*.9,k*.07,'#5ae0d0','eis')}
  else if(m===3){e.shotT=2.9;puff(e.x,e.z,'rauch',5,40);const a=Math.random()*6.283;let x=h.x+Math.cos(a)*72,z=h.z+Math.sin(a)*66;const r=rad(Math.atan2(z,x))-20,q=hyp(x,z);if(q>r){x*=r/q;z*=r/q}e.x=x;e.z=z;S.lights.push({x,z,r:90,l:.3,m:.3});sfx('dash')}
  else{e.shotT=2.5;summon('i',3+(ra?2:0),e.x,e.z,44);sfx('horn')}}return 1},
 surt(e,dt,dx,dz,d,D,ra){const h=S.hero;if(e.run>0){e.run-=dt;e.x+=e.rx*240*dt;e.z+=e.rz*240*dt;if((e.tr=(e.tr||0)-dt)<=0){e.tr=.07;S.hf.push({x:e.x,z:e.z,l:3.6});if(S.hf.length>40)S.hf.shift()}if(d<27&&!e.rh){e.rh=1;hitHero(D*1.2,e)}if(!e.bh&&hyp(BGX-e.x,BGZ-e.z)<62){e.bh=1;hitBau(1)}return 0}
  if(e.wu>0){e.wu-=dt;if(e.wu<=0){e.run=.72;e.rh=0;e.bh=0;sfx('slam')}return 0}
  if(e.shotT<=0){e.n=(e.n||0)+1;const m=e.n%4;atkA(e,.7);
   if(m===1){e.shotT=2.5;for(let k=0;k<(ra?5:3);k++)later(k*.36,()=>{if(S.boss===e&&!e.dead)tele(S.hero.x+S.hero.vx*.3,S.hero.z+S.hero.vz*.3,30,.85,D*.9,0,'#ff8a3c','glut')})}
   else if(m===2){e.shotT=3;e.wu=.8;e.rx=dx/d;e.rz=dz/d;for(let k=1;k<10;k++)tele(e.x+e.rx*k*19,e.z+e.rz*k*19,15,.78,0,k*.01,'#ffb45a','line')}
   else if(m===3){e.shotT=2.9;for(const[R,n,q]of ra?[[46,8,0],[88,13,.35],[130,18,.7]]:[[52,9,0],[98,14,.4]])for(let i=0;i<n;i++){const a=i/n*6.283;tele(e.x+Math.cos(a)*R,e.z+Math.sin(a)*R,16,.8,D*.9,q,'#ff8a3c','glut')}}
   else{e.shotT=2.4;summon('x',2+(ra?2:0),e.x,e.z,46);sfx('horn')}}return 1}};
/* Nächte */
Object.assign(THEME,{sumpf:{n:'Aus dem Moor',t:'Moorleichen ziehen Gift hinter sich her. Lauf nie im Kreis',mix:{m:.32},rate:1,p:'sumpf'},
eisn:{n:'Hexenfrost',t:'Frosthexer schicken Eis in Reihen. Weich zur Seite aus',mix:{f:.17,d:.1},rate:.95,p:'frosth'},
sarg:{n:'Der Leichenzug',t:'Aus jedem gefallenen Sarg steigen neue Tote',mix:{c:.13},rate:.9,p:'sarg'},
hornn:{n:'Kriegsruf',t:'Hornbläser hetzen Rudel auf dich. Jag sie zuerst',mix:{h:.06,r:.16},rate:.9,p:'hornb'},
faehr:{n:'Der Fährmann',t:'Flutbahnen und Seelenkreise. Lauf durch die Lücken',mix:{i:.12,m:.08},rate:.8,p:'faehr'},
surt:{n:'Der Glutfürst',t:'Wo er rennt, brennt der Boden. Lock ihn weg von deiner Burg',mix:{x:.08},rate:.65,p:'surt'}});
Object.assign(OMEN,{gold:['Goldnacht','Drei Goldene Draugr, dafür schlagen alle härter zu'],haupt:['Nacht der Hauptleute','Vier Hauptleute, zwei davon mit Truhe'],asche:['Aschenacht','Viele Glutleichen und mehr Seelenfunken']});
/* Formationen */
Object.assign(FORM,{keil:2,graeber:3,schuetzen:4,glutzug:5,leichenzug:5,leibwache:6});
Object.assign(EVS,{
 /* Keil: eine Pfeilspitze rennt durch dich hindurch */
 keil(n){const h=S.hero,a=Math.random()*6.283,dx=Math.cos(a),dz=Math.sin(a),cx=h.x+h.vx*.4,cz=h.z+h.vz*.4;for(let k=-10;k<=10;k++)tele(cx+dx*k*22,cz+dz*k*22,28,1,0,Math.abs(k)*.008,'#ff9a5a','line');sfx('horn');later(.75,()=>{let i=0;for(let r=0;i<n;r++)for(let q=-r;q<=r&&i<n;q+=2,i++){const e=spawn(r===0?(RUN.night>4?'w':'r'):'d'),b=-240-r*17;e.x=cx+dx*b-dz*q*11;e.z=cz+dz*b+dx*q*11;e.mv={x:dx,z:dz,v:118,l:4};e.hat=1}})},
 /* Überall ringsum brechen Gräber auf */
 graeber(n){const h=S.hero;S.shake=Math.max(S.shake,.2);sfx('slam');for(let i=0;i<n*1.2;i++){const a=Math.random()*6.283,r=60+Math.random()*130;later(i*.07,()=>{const e=spawn(i%6===5?pickKind():'d');place(e,h.x+Math.cos(a)*r,h.z+Math.sin(a)*r);e.rise=1;if(!bot)puff(e.x,e.z,'staub',2,16)})}},
 /* Schützenreihe hinter Schilden */
 schuetzen(n){const h=S.hero,a=Math.random()*6.283,dx=Math.cos(a),dz=Math.sin(a),m=Math.max(5,Math.round(n*.4));for(let i=0;i<m*2;i++){const e=spawn(i<m?'s':'b'),q=(i%m-(m-1)/2)*20,r=i<m?168:196;place(e,h.x-dx*r-dz*q,h.z-dz*r+dx*q)}sfx('horn')},
 glutzug(n){const a=Math.random()*6.283;for(let i=0;i<Math.min(14,n*.6);i++){const e=spawn('x'),b=a+(i%2?.16:-.16);place(e,S.hero.x+Math.cos(b)*(220+i*13),S.hero.z+Math.sin(b)*(200+i*12));e.spd*=1.25}},
 /* Sargträger in der Mitte, Tote drumherum */
 leichenzug(n){const h=S.hero,a=Math.random()*6.283,x=h.x+Math.cos(a)*245,z=h.z+Math.sin(a)*220,m=2+(RUN.night>7?1:0);for(let i=0;i<m;i++)place(spawn('c'),x+(i-1)*26,z);for(let i=0;i<n*.8;i++){const b=i/(n*.8)*6.283;place(spawn('d'),x+Math.cos(b)*62,z+Math.sin(b)*52)}},
 /* Hornbläser hinter einem Ring aus Schilden */
 leibwache(n){const h=S.hero,a=Math.random()*6.283,x=h.x+Math.cos(a)*200,z=h.z+Math.sin(a)*180;place(spawn(RUN.night>7?'n':'h'),x,z);place(spawn('h'),x+16,z+10);for(let i=0;i<n*.6;i++){const b=i/(n*.6)*6.283;place(spawn('s'),x+Math.cos(b)*44,z+Math.sin(b)*38)}}});
/* Hauptleute: drei weitere Eigenheiten */
Object.assign(AFX,{seele:{n:'Beseelt',c:'#8fe07a'},wurzel:{n:'Verwurzelt',c:'#c8d05a'},ruf:{n:'Rufend',c:'#c8a0ff'}});
function afNeu(e,D){const h=S.hero;if(e.af==='seele'){e.afT=2.8;const o=Math.random();for(let i=0;i<8;i++){const a=(i+o)/8*6.283;S.arrows.push({x:e.x,z:e.z,vx:Math.cos(a)*55,vz:Math.sin(a)*55,l:3,dmg:D*.6,k:'seele'})}}else if(e.af==='wurzel'){e.afT=2.6;for(let k=0;k<3;k++)tele(h.x+h.vx*(.2+k*.35),h.z+h.vz*(.2+k*.35),22,.8,D*.85,k*.22,'#8fe07a','root')}else{e.afT=5;if(S.en.length<EMAX)summon('d',3+(RUN.night>6?1:0),e.x,e.z,30);sfx('horn')}}
/* Schreine und Fundstücke */
Object.assign(OBJ,{schutz:{p:'schild',c:'#8fd2f4',n:'Schutz',t:'Die nächsten vier Treffer prallen ab'},eile:{p:'lauf',c:'#d8f07a',n:'Rückenwind',t:'+20 % Lauftempo bis zum Morgen'},auge:{p:'Krit',c:'#ff6a9a',n:'Adlerauge',t:'+15 % kritische Treffer bis zum Morgen'}});
Object.assign(GAB,{zorn:{p:'rage',c:'#ff5a4a'}});
/* Waffen: Rabe und Schildstoß kommen dazu, vier sind ganz neu */
Object.assign(WEP,{messer:{n:'Wurfmesser',t:'Drei Messer in deine Laufrichtung',d:1.5,cd:.8,evo:['lauf','Messersturm','Messer in alle Richtungen']},
zapfen:{n:'Eiszapfen',t:'Durchbohrt Gegner und friert sie ein',d:3.1,cd:1.7,evo:['schwung','Eisregen','Fünf Zapfen im Fächer']},
fackel:{n:'Fackel',t:'Feuerkreis um dich, der in Brand setzt',d:1.6,cd:2.1,evo:['wut','Sonnenwende','Viel weiter, der Boden brennt mit']},
keil:{n:'Donnerkeil',t:'Blitze schlagen in ferne Gegner ein',d:2.3,cd:2,evo:['glueck','Götterdämmerung','Doppelt so viele, sie betäuben']}});
WEP.rabe.d=3.2;Object.assign(KL,{messer:'Fern',zapfen:'Magie',fackel:'Magie',keil:'Magie'});KITW.push('rabe','schild','messer','zapfen','fackel','keil');Object.assign(TAGW,{zapfen:'frost',fackel:'brand',keil:'blitz'});
Object.assign(SRC,{frost:'Frostatem, Eiszapfen oder Eisstein',brand:'Feuertopf, Fackel oder Feuerschalen',blitz:'Thors Funke, Donnerkeil oder Thorshammer'});
function feuerNeu(w,st,near,nd,cd,dm,twin){const h=S.hero,sh=(a,v,o)=>S.shots.push({x:h.x,z:h.z,vx:Math.cos(a)*v,vz:Math.sin(a)*v,hit:new Set(),dm,w,...o});
 if(w.id==='messer'){if(nd>190)return;w.t=cd;twin();const a=Math.atan2(h.dz,h.dx),n=w.evo?12:3+(w.lv>3?1:0)+(w.lv>6?1:0);for(let i=0;i<n;i++)sh(w.evo?a+i/n*6.283:a+(i-(n-1)/2)*.17,215,{k:'messer',l:.85,pierce:w.lv>4?1:0})}
 else if(w.id==='zapfen'){if(nd>170)return;w.t=cd;twin();const a=Math.atan2(S.aim[1],S.aim[0]);for(const o of w.evo?[-.36,-.18,0,.18,.36]:[0])sh(a+o,165,{k:'zapfen',l:1.2,pierce:2+(w.lv>>1),eis:2+w.lv*.3});sfx('eis')}
 else if(w.id==='fackel'){const R=(w.evo?82:50)*st.area;if(nd>R)return;w.t=cd;twin();S.fx.push({k:'nova',el:'glut',x:h.x,z:h.z,r:R,l:.4});S.lights.push({x:h.x,z:h.z,r:R*2,l:.25,m:.25});for(const e of S.en){const dx=e.x-h.x,dz=e.z-h.z,d=hyp(dx,dz)||1;if(!e.dead&&d<R){e.burn=Math.max(e.burn||0,2.5+rn('Dauer')*.6);hurt(e,dm,dx/d,dz/d)}}if(w.evo)for(let i=0;i<7;i++){const a=i/7*6.283;S.fires.push({x:h.x+Math.cos(a)*R*.7,z:h.z+Math.sin(a)*R*.7,l:2.6,tk:0,dm:dm*.5})}sfx('feuer')}
 else if(w.id==='keil'){w.t=cd;twin();himmel((2+(w.lv>>1)+Math.floor(rn('Menge')/2))*(w.evo?2:1),dm,'keil',w.evo,w)}}
function schussBild(s,dot,T2){const v=hyp(s.vx,s.vz)||1,x=s.vx/v,z=s.vz/v;if(s.k==='messer'){for(let q=-3;q<5;q++)dot(s.x+x*q*1.6,s.z+z*q*1.6,13,'#10181c',4);for(let q=-3;q<5;q++)dot(s.x+x*q*1.6,s.z+z*q*1.6,13,q<0?'#9a6a40':q>2?'#ffffff':'#c4d0d8',2)}else{for(let q=-6;q<6;q++)dot(s.x+x*q*2,s.z+z*q*2,13,'#1c4a7a',q>3?3:7-Math.abs(q+1)*.6|0);for(let q=-6;q<6;q++)dot(s.x+x*q*2,s.z+z*q*2,13,q>2?'#ffffff':q>-2?'#bfe8ff':'#6ab8f0',q>3?2:Math.max(2,4-Math.abs(q+1)*.5|0));if(Math.random()<.4)S.parts.push({x:s.x,y:12,z:s.z,vx:0,vy:10,vz:0,l:.3,c:'#bfe8ff',s:2})}}
/* Runen und Schätze */
Object.assign(KITR,{Wucht:'stößt weiter weg, trifft Große härter',Durchschlag:'Geschosse fliegen durch mehr Gegner',Blut:'jeder Besiegte heilt dich etwas'});
Object.assign(SCH,{winter:{n:'Winterhauch',t:'Ausweichen friert Gegner ringsum ein',give:['frost']},
grabfrost:{n:'Grabeskälte',t:'Stirbt ein Gefrorener, gefrieren seine Nachbarn',need:['frost'],give:['frost','kette']},
glutstahl:{n:'Glühender Stahl',t:'Krits setzen in Brand',need:['krit'],give:['brand']},
himmel:{n:'Himmelszorn',t:'Jeder 16. Besiegte: drei Blitze schlagen ein',give:['blitz','kette']},
rache:{n:'Vergeltung',t:'Wer dich trifft, löst eine Explosion aus',give:['brand']},
mut:{n:'Übermut',t:'Je mehr Gegner dich umringen, desto mehr Schaden'},
faden:{n:'Lebensfaden',t:'Ab Kette ×4 heilt dich jeder weitere Schritt',need:['kette']},
eifer:{n:'Kampfeifer',t:'Ausweichen lädt alle Waffen sofort nach'}});
Object.assign(WORD,{grabfrost:'FROST',himmel:'BLITZ',rache:'RACHE'});
Object.assign(TAT,{faehr:['Nicht heute','Besiege den Fährmann','faehr',2],surt:['Ausgebrannt','Besiege den Glutfürsten','surt',4],orte:['Weit gewandert','Weihe drei Schreine in einer Nacht','eile_',2]});
/* Zeichen */
Object.assign(IC,{messer:()=>[['p','steell',[15,1,19,6,18,19,12,19,11,6]],['l','woodd',10,20,20,20,3],['l','wood',15,21,15,29,4],['p','steel',[3,9,7,5,11,14,9,18]],['p','steel',[27,9,23,5,19,14,21,18]]],
zapfen:()=>[['p','ice',[26,2,30,6,22,20,9,29,3,30,3,24,12,10]],['p','icel',[26,2,28,4,18,17,6,27,5,25,13,12]],['l','icel',6,6,12,3,2],['l','icel',27,20,29,27,2]],
fackel:()=>[...FLM(16,14,1.05),['p','iron',[10,18,22,18,20,23,12,23]],['l','wood',16,23,16,31,4]],
keil:()=>[['p','cream',[4,7,8,3,16,2,25,4,28,9,24,13,8,13]],['p','steel',[4,8,28,9,24,13,8,13]],...BLT(16,20,.85)],
winter:()=>[...BOOT(9,12),...FLK(9,9,8)],grabfrost:()=>[['p','iron',[8,30,8,10,12,4,20,4,24,10,24,30]],...FLK(16,15,7.5)],
glutstahl:()=>[...FLM(19,17,1.05),['p','steell',[4,28,20,8,24,6,23,11,8,30]],['l','gold',5,22,12,28,3]],
himmel:()=>[['c','iron',10,9,6.5],['c','iron',19,7,7],['c','steel',25,10,5.5],...BLT(9,22,.6),...BLT(17,22,.68),...BLT(25,22,.6)],
rache:()=>[['c','iron',16,16,12],['o','steel',16,16,12.5,2.4],...FLM(16,19,.95)],
mut:()=>[['p','gold',[4,12,10,18,16,6,22,18,28,12,26,27,6,27]],['c','red',16,22,2.6],['c','gold',4,11,2.4],['c','gold',28,11,2.4],['c','gold',16,5,2.4]],
faden:()=>[['p','red',[16,28,4,15,4,8,9,4,14,5,16,9,18,5,23,4,28,8,28,15]],['l','cream',2,24,12,14,2],['l','cream',12,14,20,18,2],['l','cream',20,18,30,8,2]],
eifer:()=>[...BOOT(3,11),['a','volt',21,10,9,2.6,-2.6,2.2],['p','volt',[12,2,20,4,14,9]]],
Wucht:()=>[...STONE,['l','cream',10,21,16,9,3],['l','cream',22,21,16,9,3],['l','cream',10,26,22,26,2.6]],
Durchschlag:()=>[...STONE,['l','icel',16,7,16,26,2.6],['l','icel',11,13,16,7,2.6],['l','icel',21,13,16,7,2.6]],
Blut:()=>[...STONE,['c','red',16,20,5.4],['p','red',[16,7,21,18,11,18]]],
gold:()=>[['c','gold',12,20,9],['c','firel',12,20,5.5],['c','gold',22,12,8],['c','firel',22,12,4.6]],haupt:()=>[...SKL(16,18,1.05),['p','gold',[5,9,10,12,16,3,22,12,27,9,25,15,7,15]]],asche:()=>[...FLM(10,21,.8),...FLM(23,22,.7),...FLM(16,14,.8)],eile_:()=>IC.lauf()});
/* Gegenden */
Object.assign(BIO,{fjell:{n:'Hochfjell',moss:[[112,126,134],[126,140,146],[142,154,158],[164,174,176]],dirt:[[86,92,100],[98,104,112],[112,118,124],[128,134,138]],dark:[[62,76,90],[72,88,102],[84,100,112],[98,114,124]],tree:.4,mass:.3,rocks:40,veil:[14,24,54],mix:'f',flowers:['#f3ede1','#c4d8f0','#a878e8'],tr:[['kiefer_b',.6],['kiefer_a',.4]],deco:[['fels',.4,20],['fels_s',.45,12],['stamm',.15,11]],dn:1.3},
asche:{n:'Aschefeld',moss:[[72,62,62],[84,72,70],[98,84,80],[118,102,94]],dirt:[[58,40,36],[74,48,40],[96,60,44],[124,78,50]],dark:[[34,28,32],[42,34,38],[52,42,44],[62,50,50]],tree:.6,mass:.16,rocks:30,veil:[36,14,26],mix:'x',flowers:['#ffb45a','#e0562c','#ffd668'],tr:[['totbaum_a',.55],['totbaum_b',.45]],deco:[['fels_s',.45,12],['fels',.25,20],['stamm',.3,11]],dn:1.4}});
