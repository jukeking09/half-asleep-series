/* THIRSTY: water the plant. From dry sand to a flood.
   Palettes: background, shade, objects, pot, petals. */
const PLANT_PAL=[
 ['#f0b46c','#dc9446','#4a2414','#c2452d','#ff4f79'],['#8cc3e0','#eef8ff','#17324a','#c2523a','#ffd23f'],
 ['#e59a76','#c87650','#43201c','#8e3b46','#ffe16b'],['#a9cf72','#86b04d','#23350f','#c4553a','#ff5f98'],
 ['#79c2bb','#e0b873','#0f3438','#c9502f','#fff0a0'],['#f5c95a','#dfa92f','#47280c','#b5483a','#8a4fd0'],
 ['#f4a6a0','#dc7f7a','#4a1626','#a83a52','#fff3c4'],['#5d9b72','#457c59','#f3ffe0','#d7663f','#ffc4dc'],
 ['#8a5636','#6b3f26','#ffe9cf','#e0703f','#ff8fb1'],['#4f86c4','#2f619b','#eef7ff','#e0703f','#ffd23f'],
 hue(150,40,52,'#c9502f','#ff5f98'),
 hue(28,70,62,'#b5483a','#ff6b6b'),
 hue(200,58,58,'#e0703f','#ff8fb1'),
 hue(12,62,64,'#a83a52','#ffd23f'),
 hue(48,78,62,'#d7663f','#8a4fd0'),
 hue(196,60,72,'#c9502f','#ffc4dc'),
 hue(96,42,50,'#b5483a','#ffe16b'),
 hue(168,38,44,'#e0703f','#fff0a0'),
 hue(38,72,58,'#a83a52','#ffd23f'),
 hue(222,48,46,'#d7663f','#7b4fc9'),
 hue(210,42,40,'#c9502f','#ff5f98'),
 hue(24,38,34,'#b5483a','#ff6b6b'),
 hue(110,40,40,'#e0703f','#ff8fb1'),
 hue(30,44,38,'#a83a52','#ffd23f'),
 hue(186,46,52,'#d7663f','#8a4fd0'),
 hue(190,56,66,'#c9502f','#ffc4dc'),
 hue(206,56,50,'#b5483a','#ffe16b'),
 hue(176,40,36,'#e0703f','#fff0a0'),
 hue(16,46,40,'#a83a52','#ffd23f'),
 hue(88,38,46,'#d7663f','#7b4fc9'),
 hue(230,40,42,'#c9502f','#ff5f98'),
 hue(22,40,30,'#b5483a','#ff6b6b'),
 hue(74,46,48,'#e0703f','#ff8fb1'),
 hue(34,48,36,'#a83a52','#ffd23f'),
 hue(44,74,60,'#d7663f','#8a4fd0'),
 hue(202,64,60,'#c9502f','#ffc4dc'),
 hue(130,34,36,'#b5483a','#ffe16b'),
 hue(268,34,36,'#e0703f','#fff0a0'),
 hue(340,46,62,'#a83a52','#ffd23f'),
 hue(158,44,46,'#d7663f','#7b4fc9')];

/* The potted plant. x,y is the middle of the pot's rim; o: 0 wilted, 1 in bloom */
function plant(e){const{x,y,r=1,o=0,lx=0,ly=0,rot=0,face=1,petal=P.iris,pot=P.acc,core=nextBg(),base=1}=e,u=sm(o),sw=sin(T*1.500+x)*.7*(RM?0:1);g.save();g.translate(x,y);g.scale(r,r);g.rotate(rot);
 const tx=lerp(12,0,u)+sw*u,ty=lerp(-5,-30,u),cx=lerp(5,-3,u),cy=lerp(-27,-15,u),st=mix('#9a8a45','#2f8f55',u*1.300),q=t=>[2*t*(1-t)*cx+t*t*tx,2*t*(1-t)*cy+t*t*ty];
 if(base){g.fillStyle='rgba(40,20,30,.16)';g.beginPath();g.ellipse(1.500,16.300,9,1.800,0,0,TAU);g.fill()}
 g.strokeStyle=st;g.lineWidth=1.900;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(cx,cy,tx,ty);g.stroke();
 [[.38,-1],[.58,1]].forEach(([t,s])=>{const[a,b]=q(t);g.save();g.translate(a,b);g.rotate(s*lerp(2.300,1.050,u)+sw*.05);g.fillStyle=mix(st,s<0?'#ffffff':'#000000',.1);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(4,-5,0,-10.500);g.quadraticCurveTo(-4,-5,0,0);g.fill();g.restore()});
 const pk=sm((o-.35)/.65);g.save();g.translate(tx,ty);g.rotate(lerp(2.500,0,u)+sw*.06);for(let i=0;i<8;i++){const a=i*TAU/8;g.save();g.rotate(a);g.fillStyle=i%2?petal:mix(petal,'#ffffff',.18);g.beginPath();g.ellipse(0,-lerp(1.500,5.300,pk),lerp(1.300,3.100,pk),lerp(2.400,4.700,pk),0,0,TAU);g.fill();g.restore()}
 if(pk>.02){disc(0,0,3.500*pk,mix(petal,'#3a1020',.45));disc(0,0,2.800*pk,core)}g.restore();
 poly([[-8,0],[8,0],[6,16.300],[-6,16.300]],pot);poly([[3.500,0],[8,0],[6,16.300],[2.800,16.300]],'rgba(40,0,20,.13)');box(-9.500,-2.500,19,5,1.500,mix(pot,'#ffffff',.12));poly([[4,-2.500],[8.800,-2.500],[9.500,2],[4,2.500]],'rgba(40,0,20,.10)');
 if(face){const f='#2b1220',bl=sin(T*.9+x)>.985?.15:1;[-2.900,2.900].forEach(s=>{g.fillStyle=f;g.beginPath();g.ellipse(s+lx*.8,7.600+ly*.6,1,1.300*bl,0,0,TAU);g.fill()});g.strokeStyle=f;g.lineWidth=.9;g.beginPath();g.moveTo(-1.900+lx*.5,11.200+(1-u)*.8);g.quadraticCurveTo(lx*.5,11.200+(1-u)*.8+lerp(-2,2.600,u),1.900+lx*.5,11.200+(1-u)*.8);g.stroke()}
 g.restore()}

/* falling water; hit(d) says whether something caught the drop */
function Drops(hit){const a=[];return{a,add(x,y,vx=0,vy=0,s=1){a.push({x,y,vx,vy,s})},step(dt){for(let i=a.length;i--;){const d=a[i];d.vy+=170*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;if(hit(d)||d.y>VB+4)a.splice(i,1)}},draw(c=WATER){a.forEach(d=>line(d.x,d.y,d.x-d.vx*.022,d.y-d.vy*.022-1,1.500*d.s,c))}}}
const onPot=d=>abs(d.x-E.x)<10*E.r&&d.y>E.y-3*E.r&&d.y<E.y+9*E.r;
let sipT=0;const sip=k=>{E.t=cl(E.t+k);if(T-sipT>.09){sipT=T;plip()}};
const cloudAt=(x,y,s,c)=>{[[-1.150,.15,.75],[-.45,-.35,.95],[.5,-.25,.9],[1.200,.2,.7],[0,.25,.9]].forEach(q=>disc(x+q[0]*s,y+q[1]*s,q[2]*s,c))};
const grab=(I,p,r)=>I.map(i=>[hypot(p.x-i.x,p.y-i.y),i]).filter(a=>a[0]<r).sort((a,b)=>a[0]-b[0]).map(a=>a[1])[0]||null;
const homeStep=(i,dt)=>{i.x+=(i.hx-i.x)*min(1,dt*10);i.y+=(i.hy-i.y)*min(1,dt*10)};
const stone=(x,y,r,c='#7d7488')=>{g.fillStyle='rgba(30,10,30,.18)';g.beginPath();g.ellipse(x+.6,y+r*.72,r*1.050,r*.35,0,0,TAU);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(x,y,r*1.100,r*.86,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.ellipse(x-r*.3,y-r*.32,r*.45,r*.22,-.3,0,TAU);g.fill()};

/* ---------- puzzle types used more than once ---------- */
const pipesLevel=cfg=>()=>{const N=cfg.n,z=85/N,q0=z/17,X=c=>7.5+z/2+c*z,Y=r=>4.5+z/2+r*z,px=X(cfg.e);E.x=px;E.y=97;E.r=.8;const tp=[...cfg.t].map(Number),need=cfg.need,rt=[...cfg.r].map(Number),an=rt.slice(),D4=[[1,0],[0,1],[-1,0],[0,-1]];let wet=[],lk=null,ok=0,em=0;const op=i=>tp[i]?[rt[i]%4,(rt[i]+1)%4]:[rt[i]%2,rt[i]%2+2];
 const flow=()=>{wet=[];lk=null;let c=cfg.s,r=0,from=3;for(let k=0;k<90;k++){if(c==cfg.e&&r==N&&from==3)return true;const i=r*N+c,o=c>=0&&r>=0&&c<N&&r<N?op(i):[];if(!o.includes(from)||wet.includes(i)){lk=[X(c)+D4[from][0]*z/2,Y(r)+D4[from][1]*z/2,from];return false}wet.push(i);const e=o.find(q=>q!=from);c+=D4[e][0];r+=D4[e][1];from=(e+2)%4}return false};let hit=flow();const D=Drops(d=>onPot(d)?(hit&&sip(.03),1):0);
 return{need,rt,tp,step(dt){rt.forEach((v,i)=>an[i]+=(v-an[i])*min(1,dt*15));em-=dt;while(em<0){em+=.03;if(hit)D.add(px+(random()-.5)*2,92,0,20);else if(lk&&random()<.45){const d=D4[(lk[2]+2)%4];D.add(lk[0],lk[1],d[0]*30+(random()-.5)*30,d[1]*30+(random()-.5)*20,.8)}}D.step(dt);if(E.t>.97)win()},
  back(){box(5.500,2.500,89,89,5,mix(P.bg,P.ink,.14));const sx=X(cfg.s);line(sx,VT,sx,1,6*q0,P.ink);box(sx-5*q0,-1,10*q0,4.500,1.500,P.ink);line(px,90,px,92.500,6*q0,P.ink)},
  draw(){tp.forEach((t,i)=>{const x=X(i%N),y=Y(i/N|0),w=wet.includes(i);g.save();g.translate(x,y);g.scale(q0,q0);box(-7.900,-7.900,15.800,15.800,2.500,mix(P.bg,'#ffffff',.18));g.rotate(an[i]*PI/2);[[6.400,P.ink],[3.200,w?WATER:mix(P.ink,P.bg,.35)]].forEach(([q,c])=>{g.strokeStyle=c;g.lineWidth=q;g.lineCap='butt';g.beginPath();if(t){g.moveTo(8,0);g.quadraticCurveTo(0,0,0,8)}else{g.moveTo(-8,0);g.lineTo(8,0)}g.stroke()});g.restore()});D.draw()},
  down(p){const c=Math.floor((p.x-7.500)/z),r=Math.floor((p.y-4.500)/z);if(c<0||r<0||c>=N||r>=N||hit)return;rt[r*N+c]++;tick();hit=flow();if(hit)good(6)}}};
const jugsLevel=(cap,G)=>()=>{E.x=50;E.y=33;E.r=.95;const u=39.200/cap[0],J=cap.map((c,i)=>({c,a:i?0:cap[0],v:i?0:cap[0],x:[19,50,81][i],y:109,hx:[19,50,81][i],hy:109}));let h=null,fed=0,ft=0,okk=0,pour=null;const W=19,D=Drops(d=>onPot(d)?(plip(),1):0);
 return{J,step(dt){J.forEach(j=>{j.v+=(j.a-j.v)*min(1,dt*7);if(j===pour&&ft>1.150){j.x+=(67-j.x)*min(1,dt*12);j.y+=(21+j.c*2.450-j.y)*min(1,dt*12)}else if(j!==h)homeStep(j,dt)});D.step(dt);if(ft>0){ft-=dt;if(ft>1.250&&ft<1.950)for(let k=0;k<2;k++)D.add(E.x+3+random()*3,E.y-15,-8,10);E.t=fed==G?1:fed<G?fed/G*.6:.15;if(fed==G&&ft<1.200)win();else if(ft<=0){fed=0;J.forEach((j,i)=>j.a=i?0:cap[0]);bad()}}else E.t=0},
  back(){box(24,48.500,52,3,1.500,P.ink);line(31,51,31,57,2,P.ink);line(69,51,69,57,2,P.ink);for(let i=0,k=max(G,min(9,fed));i<k;i++){const x=50+(i-(k-1)/2)*7,f=i<fed;drop1(x,59,2.300,f?(i<G?WATER:'#ff5a5f'):null)}ground(110.500,P.sh)},
  draw(){D.draw();J.forEach(j=>{if(j!==h)jug(j,j===pour&&ft>1.150?-.75:0)});if(h)jug(h,0);
   function jug(j,r){const H=j.c*u,x=j.x,y=j.y;g.save();g.translate(x,y);g.rotate(r);dim(.25,()=>box(-W/2,-H,W,H,2,'#fff'));g.fillStyle=WATER;g.beginPath();g.roundRect(-W/2+1,-j.v*u,W-2,j.v*u,[0,0,2,2]);g.fill();for(let k=1;k<j.c;k++)line(-W/2+1,-k*u,-W/2+(k%5?4.500:7),-k*u,.7,P.ink);g.strokeStyle=P.ink;g.lineWidth=1.500;g.lineJoin='round';g.beginPath();g.moveTo(-W/2-1.500,-H-2);g.lineTo(-W/2,-H);g.lineTo(-W/2,0);g.lineTo(W/2,0);g.lineTo(W/2,-H);g.stroke();g.restore()}},
  down(p){if(ft>0)return;h=J.find(j=>abs(p.x-j.x)<13&&p.y>j.y-j.c*u-8&&p.y<j.y+6)||null;if(h){h.dx=h.x-p.x;h.dy=h.y-p.y;tick()}},move(p){if(h){h.x=p.x+h.dx;h.y=p.y+h.dy}},
  up(p){if(!h)return;const j=h,cy=j.y-j.c*u/2;h=null;if(cy<62&&abs(j.x-50)<30){if(j.a){fed=j.a;j.a=0;ft=2;pour=j;note(fed==G?500:240,.4,.12,'sine',0,200)}return}
   const t=J.filter(q=>q!==j&&abs(q.hx-j.x)<17).sort((a,b)=>abs(a.hx-j.x)-abs(b.hx-j.x))[0];if(t&&j.a){const m=min(j.a,t.c-t.a);if(m){j.a-=m;t.a+=m;note(260,.3,.12,'sine',0,520)}}}}};
const rootsLevel=(wl,goal,MX)=>()=>{E.x=50;E.y=16;E.r=.95;const C=9,R=8,z=10.300,X=c=>50+(c-4)*z,Y=r=>39+r*z;let p0=[4],h=false,ok=0,grow=1;const xy=i=>[X(i%C),Y(i/C|0)];seed=5;const sh=wl.map(()=>[rnd(),rnd(),rnd()]);
 return{X,Y,get len(){return p0.length},step(dt){grow=min(1,grow+dt*12);if(ok){ok+=dt;E.t=cl(ok*1.400);if(ok>.9)win()}else E.t=0},
  back(){ground(32,P.sh);line(VL-1,32,VR+1,32,1.200,mix('#7fb35a',P.sh,.1));wl.forEach((i,k)=>{const[x,y]=xy(i),s=sh[k];g.fillStyle=mix('#a58d84','#83706c',s[2]);g.beginPath();g.ellipse(x+s[0]-.5,y+s[1]-.5,4.600+s[0]*.7,3.900+s[1]*.8,s[2]*3,0,TAU);g.fill();dim(.25,()=>{g.fillStyle='#fff';g.beginPath();g.ellipse(x-1.200,y-1.300,1.700,.9,-.4,0,TAU);g.fill()})});
   const[a,b]=xy(goal);disc(a,b,5.600,mix(WATER,P.sh,.45));disc(a,b,4.500+sin(T*2)*.25,WATER);dim(.7,()=>disc(a-1.500,b-1.500,1,'#fff'))},
  draw(){const c=ok?mix('#f5dcb0',WATER,.45):'#f5dcb0';g.strokeStyle=c;g.lineCap=g.lineJoin='round';const q=[[50,31],...p0.map(xy)];for(let i=1;i<q.length;i++){g.lineWidth=lerp(3.400,1.500,i/MX);g.beginPath();g.moveTo(...q[i-1]);const e=i==q.length-1&&!ok?[lerp(q[i-1][0],q[i][0],grow),lerp(q[i-1][1],q[i][1],grow)]:q[i];g.lineTo(...e);g.stroke();if(i%2){const n=[q[i][1]-q[i-1][1],q[i-1][0]-q[i][0]],m=hypot(...n),x=(q[i][0]+q[i-1][0])/2,y=(q[i][1]+q[i-1][1])/2,s=i%4==1?1:-1;line(x,y,x+n[0]/m*2.600*s,y+n[1]/m*2.600*s+1,.6,c)}}
   const[a,b]=xy(p0.at(-1)),lf=1-(p0.length-1)/MX;if(!ok){disc(a,b,1.700,'#fff');g.strokeStyle=lf>0?'#b9e86b':'#ff6b5e';g.lineWidth=1.100;g.beginPath();g.arc(a,b,4.200,-PI/2,-PI/2+TAU*(lf||1));g.stroke()}},
  down(p){if(ok)return;const i=p0.findLastIndex(i=>near(p,...xy(i),6.500));if(i>=0||near(p,50,31,7)){h=true;if(i>=0&&i<p0.length-1)p0=p0.slice(0,i+1);tick()}},
  move(p){if(!h||ok)return;for(let k=0;k<12;k++){const[a,b]=xy(p0.at(-1)),dx=p.x-a,dy=p.y-b;if(max(abs(dx),abs(dy))<z*.62)return;const t=p0.at(-1);const o=[[Math.sign(dx),0,abs(dx)],[0,Math.sign(dy),abs(dy)]].filter(q=>q[2]>z*.5).sort((x,y)=>y[2]-x[2]);let done=false;for(const[x,y]of o){const c=t%C+x,r=(t/C|0)+y,i=r*C+c;if(c<0||r<0||c>=C||r>=R||wl.includes(i))continue;if(p0.at(-2)===i){p0.pop();done=true;break}if(p0.includes(i))continue;if(p0.length-1>=MX)continue;p0.push(i);grow=0;note(240+p0.length*14,.06,.05,'triangle');done=true;if(i==goal){ok=.001;good(5);return}break}if(!done)return}},up(){h=false}}};

/* water bounces down a board of planks; every tap flips one. src: springs, pot and dr:
   columns at the bottom for the plant and the drain (the last spring is then foul) */
const planksLevel=cfg=>()=>{const{rows,src,pot,dr,hot}=cfg,z=77/rows,X=c=>50+(c-3)*14,Y=r=>15+r*z,par=src[0]%2,st={};for(let r=0;r<rows;r++)for(let c=0;c<7;c++)if((r+c-par+8)%2==0&&!hot.includes(r*7+c))st[r*7+c]=(r*5+c*3)%4<2?1:-1;for(const k in cfg.sol)if((k*7)%3)st[k]=-cfg.sol[k];const an={...st};E.x=X(pot);E.y=97;E.r=.75;let S=[];
 const flow=()=>{S=src.map((c0,i)=>{let c=c0,pts=[[X(c),VT-2]],end='';for(let r=0;r<rows;r++){const k=r*7+c;pts.push([X(c),Y(r)-3]);if(hot.includes(k)){end='hot';break}const d=st[k];c+=d;pts.push([X(c)-d*5.500,Y(r)+3.500]);if(c<0||c>6){pts.push([X(c)-d*3,VB+3]);end='out';break}}if(!end){pts.push([X(c),92]);end=c}return{pts,end,bad:dr>=0&&i==src.length-1}})};flow();
 return{own:0,st,cfg,flow,X,Y,step(dt){for(const k in st)an[k]+=(st[k]-an[k])*min(1,dt*16);const poison=S.some(s=>s.bad&&s.end===pot),good0=S.filter(s=>!s.bad).every(s=>s.end===pot),dr0=S.every(s=>!s.bad||s.end===dr);if(poison)E.t-=dt*.8;else if(good0&&dr0)E.t+=dt*.75;else E.t+=cl((S.some(s=>!s.bad&&s.end===pot)?.4:0)-E.t,-dt*.4,dt*.4);if(E.t>.98)win()},
  back(){box(4,VT-2,92,94-VT+1,0,mix(P.bg,P.sh,.35));ground(109,P.sh);if(dr>=0){box(X(dr)-7,93,14,12,2,P.ink);for(let i=0;i<4;i++)line(X(dr)-4.500+i*3,96,X(dr)-4.500+i*3,102,1.300,mix(P.ink,P.bg,.5))}},
  draw(){S.forEach(s=>{const c=s.bad?'#b04fd0':WATER;g.strokeStyle=c;g.lineWidth=2.800;g.lineCap=g.lineJoin='round';g.beginPath();s.pts.forEach(p=>g.lineTo(...p));g.stroke();g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1;g.setLineDash([2.500,6]);g.lineDashOffset=-T*32;g.beginPath();s.pts.forEach(p=>g.lineTo(...p));g.stroke();g.setLineDash([]);g.lineDashOffset=0;if(s.end=='hot'){const p=s.pts.at(-1);for(let i=0;i<3;i++){const k=(T*.8+i/3)%1;dim(sin(k*PI)*.7,()=>disc(p[0]-3+i*3,p[1]-2-k*9,1.500+k*1.500,'#fff'))}}});
   for(const k in st){const x=X(k%7),y=Y(k/7|0);g.save();g.translate(x,y);g.rotate(an[k]*.5);box(-6.200,-1.300,12.400,2.800,1.400,P.ink);g.restore();disc(x,y,1.100,P.acc)}hot.forEach(k=>{const x=X(k%7),y=Y(k/7|0);if(k>=rows*7)return;disc(x,y,4.600,'#3a1a1a');disc(x,y,3.600+sin(T*3+k)*.2,'#ff5a2e');disc(x-1,y-1,1.200,'#ffc05a')})},
  down(p){let b=null,d=7.500;for(const k in st){const q=hypot(p.x-X(k%7),p.y-Y(k/7|0));if(q<d){d=q;b=k}}if(b!==null){st[b]*=-1;tick();flow()}}}};

/* ice slides until something stops it; it has to stop on the hot plate */
const iceLevel=cfg=>()=>{const{n:C,w}=cfg,z=80/C,X=c=>10+z/2+c*z,Y=r=>1+z/2+r*z;let c=cfg.s,x=X(c%C),y=Y(c/C|0),mlt=0,mv=0;const hx=X(cfg.t%C),hy=Y(cfg.t/C|0),D=Drops(d=>d.y>E.y-2?(sip(.03),1):0);E.x=50;E.y=99;E.r=.62;let em=0;
 const go=d=>{if(mv||mlt)return;let a=c%C,b=c/C|0;for(;;){const A=a+D4[d][0],B=b+D4[d][1];if(A<0||B<0||A>=C||B>=C||w.includes(B*C+A))break;a=A;b=B}if(b*C+a==c)return note(140,.07,.1);c=b*C+a;mv=1;did(d);note(500,.2,.05,'sine',0,800)};
 return{...swiper(go),get c(){return c},step(dt){const X1=X(c%C),Y1=Y(c/C|0),d=hypot(X1-x,Y1-y),s=min(d,190*dt);if(d>.01){x+=(X1-x)/d*s;y+=(Y1-y)/d*s}else if(mv){mv=0;tick();if(c==cfg.t)mlt=.01}if(mlt){mlt=min(1,mlt+dt*.8);em-=dt;while(em<0){em+=.03;const t=sqrt(2*(E.y-hy)/170);D.add(hx,hy,(E.x-hx)/t+(random()-.5)*6,0)}}D.step(dt);if(E.t>.97)win()},
  back(){box(7,-2,86,86,5,mix(P.bg,P.ink,.3));box(10,1,80,80,2,mix(P.bg,'#ffffff',.55));dim(.5,()=>{for(let i=0;i<9;i++)line(16+i*8,8+i*37%66,22+i*8,5+i*37%66,.7,'#fff')});ground(109.500,P.sh);w.forEach(k=>stone(X(k%C),Y(k/C|0),z*.42,'#7d86a0'));box(hx-z*.42,hy-z*.42,z*.84,z*.84,1.500,'#3a2430');g.strokeStyle=mix('#ff4f2e','#ffb04a',.5+.5*sin(T*4));g.lineWidth=z*.09;for(let i=1;i<4;i++){g.beginPath();g.arc(hx,hy,z*.1*i,i,i+5);g.stroke()}},
  draw(){const s=z*.8*(1-mlt*.75);dim(1-mlt*.8,()=>{box(x-s/2+.5,y-s/2+1,s,s,s*.2,'rgba(20,40,80,.2)');box(x-s/2,y-s/2,s,s,s*.2,'#8fd4f5');box(x-s*.36,y-s*.36,s*.3,s*.16,s*.06,'#ffffff')});if(mlt)for(let i=0;i<3;i++){const k=(T*.9+i/3)%1;dim(sin(k*PI)*.6,()=>disc(hx-3+i*3,hy-k*10,1.500+k*2,'#fff'))}D.draw()}}};

/* every drop on the leaf slides together and touching drops join */
const dewLevel=cfg=>()=>{const{n:C,w,t}=cfg,z=80/C,X=c=>10+z/2+c*z,Y=r=>1+z/2+r*z;let I=cfg.d.map(c=>({c,x:X(c%C),y:Y(c/C|0),m:1,s:1})),ok=0,em=0;const n0=I.length,D=Drops(d=>d.y>E.y-2?(sip(.03),1):0);E.x=50;E.y=99;E.r=.62;
 const go=d=>{if(ok||I.some(i=>hypot(X(i.c%C)-i.x,Y(i.c/C|0)-i.y)>1.500))return;let mvd=0;I.forEach(i=>{let a=i.c%C,b=i.c/C|0;for(;;){const A=a+D4[d][0],B=b+D4[d][1];if(A<0||B<0||A>=C||B>=C||w.includes(B*C+A))break;a=A;b=B}if(b*C+a!=i.c)mvd=1;i.c=b*C+a});if(mvd)did(d);mvd?note(420,.15,.06,'sine',0,560):note(140,.07,.1)};
 return{...swiper(go),get I(){return I},step(dt){I.forEach(i=>{const X1=X(i.c%C),Y1=Y(i.c/C|0),d=hypot(X1-i.x,Y1-i.y),s=min(d,170*dt);if(d>.01){i.x+=(X1-i.x)/d*s;i.y+=(Y1-i.y)/d*s}i.s+=(1-i.s)*min(1,dt*9)});for(let a=0;a<I.length;a++)for(let b=I.length;--b>a;)if(I[a].c==I[b].c&&hypot(I[a].x-I[b].x,I[a].y-I[b].y)<z*.5){I[a].m+=I[b].m;I[a].s=1.300;I.splice(b,1);good(n0-I.length)}
   if(I.length==1&&I[0].c==t&&hypot(X(t%C)-I[0].x,Y(t/C|0)-I[0].y)<.5)ok=min(1,ok+dt*.9);if(ok){em-=dt;while(em<0){em+=.03;const h=Y(t/C|0),q=sqrt(2*(E.y-h)/170);D.add(X(t%C),h,(50-X(t%C))/q+(random()-.5)*6,0)}}D.step(dt);if(E.t>.97)win()},
  back(){g.fillStyle=mix('#3f9c55',P.bg,.1);g.beginPath();g.moveTo(3,43);g.bezierCurveTo(2,-6,34,-7,60,-5);g.bezierCurveTo(98,-4,98,20,97,42);g.bezierCurveTo(97,86,72,87,44,87);g.bezierCurveTo(8,87,3,74,3,43);g.fill();dim(.35,()=>{line(8,80,92,3,1.200,'#d8f5c0');[[30,60,12,46],[48,43,28,24],[66,27,50,6],[34,56,50,80],[54,38,76,64],[70,23,92,38]].forEach(a=>line(...a,.8,'#d8f5c0'))});ground(109.500,P.sh);
   const x=X(t%C),y=Y(t/C|0);disc(x,y,z*.42,'#2a6b3c');g.setLineDash([1.800,1.500]);ringAt(x,y,z*.42,.8,'#eaffd8');g.setLineDash([]);w.forEach(k=>{const a=X(k%C),b=Y(k/C|0);disc(a+.5,b+1,z*.4,'rgba(0,40,10,.25)');disc(a,b,z*.4,'#d7443e');disc(a,b-z*.02,z*.4,'#e4572e');g.save();g.beginPath();g.arc(a,b,z*.4,0,TAU);g.clip();box(a-z*.4,b-z*.42,z*.8,z*.22,0,'#2b1c2a');line(a,b-z*.4,a,b+z*.4,.7,'#2b1c2a');[[-.18,.02],[.2,.05],[-.14,.24],[.15,.26]].forEach(q=>disc(a+q[0]*z,b+q[1]*z,z*.055,'#2b1c2a'));g.restore()})},
  draw(){I.forEach(i=>{const r=z*(.24+.045*i.m)*i.s*(1-ok*.6);disc(i.x+.4,i.y+.9,r,'rgba(0,40,30,.25)');disc(i.x,i.y,r,'#7fd0ff');disc(i.x-r*.3,i.y-r*.35,r*.28,'#fff')});D.draw()}}};

/* dig: a grid of 40 x 40 grains. 0 air, 1 earth, 2 rock, 3 water, 4 foul water, 5 embers */
const digLevel=(map,sink,need)=>()=>{const N=40,s=2.200,ox0=6,oy0=2,G=new Uint8Array(N*N).fill(1),put=(x,y,w,h,t)=>{for(let b=y;b<y+h;b++)for(let a=x;a<x+w;a++)if(a>=0&&b>=0&&a<N&&b<N)G[b*N+a]=t};map(put);for(let a=0;a<N;a++)G[(N-1)*N+a]=a>=sink&&a<sink+5?0:2;let last0=null,dirty=1,st=null,ps=[],foul=0,tick0=0;E.x=ox0+(sink+2.500)*s;E.y=97;E.r=.72;const dug=(p,q)=>{const n=max(1,Math.ceil(hypot(q.x-p.x,q.y-p.y)/1.500));for(let k=0;k<=n;k++){const cx=(lerp(p.x,q.x,k/n)-ox0)/s-.5,cy=(lerp(p.y,q.y,k/n)-oy0)/s-.5;for(let b=Math.floor(cy-2);b<=cy+2;b++)for(let a=Math.floor(cx-2);a<=cx+2;a++)if(a>=0&&b>=0&&a<N&&b<N&&hypot(a-cx,b-cy)<=1.900&&G[b*N+a]==1){G[b*N+a]=0;dirty=1}}};
 const wet=v=>v==3||v==4,sim=()=>{for(let b=N-1;b>=0;b--){const dir=random()<.5;for(let i=0;i<N;i++){const a=dir?i:N-1-i,k=b*N+a,v=G[k];if(!wet(v))continue;if(b==N-1){G[k]=0;if(v==4){E.t-=.05;foul=1}else E.t+=1/need;if(random()<.4)plip();ps.push([ox0+(a+.5)*s,91,v]);continue}for(const o of[k-1,k+1,k+N,k-N])if(o>=0&&o<N*N){if(G[o]==5&&random()<.5){G[k]=0;if(random()<.5)ps.push([ox0+(a+.5)*s,oy0+b*s,9]);break}if(v==3&&G[o]==4&&random()<.12)G[k]=4}if(!G[k])continue;const L=a>0,R=a<N-1;if(!G[k+N]){G[k+N]=v;G[k]=0}else{const e=random()<.5?-1:1,f=[e,-e].find(e=>(e<0?L:R)&&!G[k+N+e]&&!G[k+e]);if(f){G[k+N+f]=v;G[k]=0}else{const h=[e,-e].find(e=>(e<0?L:R)&&!G[k+e]);if(h){G[k+h]=v;G[k]=0}}}}}};
 return{G,step(dt){tick0+=dt;while(tick0>1/70){tick0-=1/70;sim()}ps.forEach(p=>{p[2]==9?p[1]-=dt*22:p[1]+=dt*70;p[3]=(p[3]||0)+dt});ps=ps.filter(p=>p[3]<(p[2]==9?.7:.09));if(E.t>.985)win()},
  back(){ground(109.500,P.sh);box(ox0-3,oy0-3,N*s+6,N*s+5,4,P.ink);const k=min(14,S*dpr);if(dirty||!st||st.k!=k){st=st||document.createElement('canvas');st.k=k;st.width=st.height=Math.ceil(N*s*k);const q=st.getContext('2d');q.scale(k,k);q.fillStyle=mix(P.sh,'#140812',.42);q.fillRect(0,0,N*s,N*s);const ds=(t,r,c)=>{q.fillStyle=c;q.beginPath();G.forEach((v,i)=>{if(t(v)){const x=(i%N+.5)*s,y=((i/N|0)+.5)*s;q.moveTo(x+r,y);q.arc(x,y,r,0,TAU)}});q.fill()};
    q.fillStyle=mix(P.sh,'#140812',.24);for(let i=0;i<70;i++){q.beginPath();q.arc((i*37.700)%(N*s),(i*61.300)%(N*s),.5+(i%3)*.3,0,TAU);q.fill()}ds(v=>v==0||v>2,1.950,mix(P.bg,'#ffffff',.2));ds(v=>v==2,1.700,'#6f6880');ds(v=>v==2,1.150,'#857d96');dirty=0}g.drawImage(st,ox0,oy0,N*s,N*s);box(ox0+sink*s-.5,oy0+N*s-2.400,5*s+1,6,0,mix(P.bg,'#ffffff',.2))},
  draw(){const ds=(t,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<N*N;i++)if(G[i]==t){const x=ox0+(i%N+.5)*s,y=oy0+((i/N|0)+.5)*s;g.moveTo(x+r,y);g.arc(x,y,r,0,TAU)}g.fill()};ds(3,1.750,WATER);ds(4,1.750,'#a84fd0');ds(5,1.700,'#5a1a1a');ds(5,1.250,mix('#ff4a2a','#ffa53a',.5+.5*sin(T*4)));ps.forEach(p=>p[2]==9?dim(.6-p[3]*.8,()=>disc(p[0],p[1],1.200+p[3]*3,'#fff')):line(p[0],p[1],p[0],p[1]+2,1.700,p[2]==4?'#a84fd0':WATER))},
  down(p){last0=p;dug(p,p)},move(p){if(last0)dug(last0,p);last0=p},up(){last0=null}}};

const PLANT_LEVELS=[

/* 1. One small cloud can't rain. Push the three together, then hold them over it. */
()=>{E.x=74;E.y=88;const G=104,C=[{x:16,y:30,m:1},{x:52,y:52,m:1},{x:82,y:18,m:1}];let h=null,rt=0;const D=Drops(d=>onPot(d)?(sip(.03),1):d.y>G&&d.y<G+9);const sz=c=>4.600+c.m*2;
 return{C,step(dt){E.t-=dt*.03;D.step(dt);C.forEach(c=>{if(c!==h)c.x+=sin(T*.6+c.y)*dt*.8;if(c.m>2){rt-=dt;while(rt<0){rt+=.035;D.add(c.x+(random()-.5)*20,c.y+6,0,30)}}});if(E.t>.97)win()},
  back(){ground(G,P.sh)},draw(){D.draw();C.forEach(c=>cloudAt(c.x,c.y+sin(T+c.x)*.6*(c===h?0:1),sz(c),mix('#ffffff','#6c7f9e',(c.m-1)/2)))},
  down(p){h=grab(C,p,16);if(h){h.dx=h.x-p.x;h.dy=h.y-p.y;tick()}},
  move(p){if(!h)return;h.x=cl(p.x+h.dx,VL+6,VR-6);h.y=cl(p.y+h.dy,VT+12,74);const o=C.find(c=>c!==h&&hypot(c.x-h.x,c.y-h.y)<sz(c)+sz(h)-3);if(o){h.m+=o.m;C.splice(C.indexOf(o),1);good(h.m*2);if(h.m>2)note(90,.8,.18,'sine',0,50)}},up(){h=null}}},

/* 2. Rub the icicle to warm it until it melts. */
()=>{E.y=91;const G=107;let L=40,ht=0,dr=0,q=null;const D=Drops(d=>onPot(d)?(sip(.085),1):d.y>G);
 return{get ht(){return ht},step(dt){ht=max(0,ht-dt*.22);if(ht>.3&&L>5){L-=ht*2.300*dt;dr-=dt*ht;if(dr<0){dr=.24;D.add(50,18+L)}}E.t-=dt*.012;D.step(dt);if(E.t>.97)win()},
  back(){ground(G,P.sh);disc(20,G+1,7,P.sh);disc(86,G+3,10,P.sh)},
  draw(){const ic=(x,w,l,c)=>{poly([[x-w,17],[x+w,17],[x+w*.35,17+l*.7],[x,17+l],[x-w*.45,17+l*.6]],c);poly([[x-w*.55,17],[x-w*.1,17],[x-w*.15,17+l*.55]],'rgba(255,255,255,.6)')};ic(16,3.500,14,'#cdeaf7');ic(27,2.500,9,'#cdeaf7');ic(76,3,12,'#cdeaf7');ic(88,4,17,'#cdeaf7');ic(50,7.500,L,mix('#cdeaf7','#ff9d86',ht*.75));
   g.fillStyle='#bfdfee';g.fillRect(VL-1,VT-1,VR-VL+2,14-VT);g.fillStyle='#fff';g.beginPath();g.moveTo(VL-2,11);g.lineTo(VR+2,11);for(let x=VR+2,i=0;x>VL-14;x-=12,i++)g.quadraticCurveTo(x-6,20+(i%3)*2,x-12,16);g.fill();if(ht>.15)dim(ht,()=>[-1,1].forEach(s=>{for(let i=0;i<2;i++){const a=(T*1.200+i*.5)%1;zz(50+s*(12+a*5),40-a*14,1-a)}}));D.draw()},
  down(p){q=p},move(p){if(q&&abs(p.x-50)<14&&p.y>12&&p.y<L+26)ht=min(1,ht+hypot(p.x-q.x,p.y-q.y)*.0042);q=p},up(){q=null}}},

/* 3. Raise the water with the three stones. The cork and apple only float; the
      sponge drinks, so take it back out. */
()=>{E.x=64;E.y=85;const G=101,I=[['stone',.16],['sponge',-.14],['cork',0],['stone',.16],['apple',0],['stone',.16]].map(([k,v],i)=>({k,v,x:11+i*15.600,y:111,hx:11+i*15.600,hy:111,in:0}));let lv0=.52,h=null,of=0;const top=54,bot=99,yW=()=>lerp(bot,top,min(1,lv0));
 const D=Drops(d=>onPot(d)?(sip(.022),1):d.y>G);
 return{I,get level(){return lv0},step(dt){const w=.52+I.reduce((a,i)=>a+(i.in?i.v:0),0);lv0+=(w-lv0)*min(1,dt*5);const ov=w>.995&&lv0>.985;if(ov){of-=dt;while(of<0){of+=.028;D.add(46.500,top-.5,38+random()*10,-4)}}E.t-=dt*(ov?0:.05);D.step(dt);
   let s=0,f=0;I.forEach(i=>{if(i===h)return;if(!i.in)return homeStep(i,dt);let X,Y;if(i.k=='stone'){X=[20,37,28][s];Y=[94,94,85][s];s++}else{X=[22,36,29][f];Y=yW()+(i.k=='sponge'?3:-.5)+sin(T*2+f)*.5;f++}i.x+=(X-i.x)*min(1,dt*7);i.y+=(Y-i.y)*min(1,dt*5)});if(E.t>.97)win()},
  back(){ground(G,P.sh)},
  draw(){D.draw();dim(.8,()=>{g.fillStyle=WATER;g.beginPath();g.roundRect(12.500,yW(),32.500,bot-yW(),[1,1,5,5]);g.fill()});I.forEach(i=>{if(i===h||!i.in)return;obj(i)});g.strokeStyle='#ffffff';g.lineWidth=1.600;g.lineJoin='round';g.beginPath();g.moveTo(9.500,top-4);g.quadraticCurveTo(12,top-3,12,top+2);g.lineTo(12,bot-4);g.quadraticCurveTo(12,bot+1,17,bot+1);g.lineTo(41,bot+1);g.quadraticCurveTo(46,bot+1,46,bot-4);g.lineTo(46,top+2);g.quadraticCurveTo(46,top,49,top-1);g.stroke();dim(.4,()=>line(16.500,top+8,16.500,bot-12,1.600,'#fff'));I.forEach(i=>!i.in&&i!==h&&obj(i));if(h)obj(h);
   function obj(i){const{x,y}=i;if(i.k=='stone')stone(x,y,6);else if(i.k=='cork'){box(x-4,y-4.500,8,9,1.500,'#d9a066');[[-1.500,-2],[1.500,1],[-.5,2.500]].forEach(q=>disc(x+q[0],y+q[1],.6,'#a8713c'))}else if(i.k=='sponge'){const c=i.in?'#d79a2a':'#ffd23f';box(x-6,y-4,12,8,2,c);[[-3,-1],[1,1.500],[3,-1.500],[-1,-2],[-2.500,2]].forEach(q=>disc(x+q[0],y+q[1],.9,'rgba(90,40,0,.28)'))}else{disc(x-1.800,y,4,'#d7263d');disc(x+1.800,y,4,'#d7263d');line(x,y-3,x+1,y-6.500,.9,P.ink);disc(x-2.800,y-1.500,1,'rgba(255,255,255,.5)')}}},
  down(p){h=grab(I,p,9);if(h){tick();h.in=0}},move(p){if(h){h.x=p.x;h.y=p.y}},up(){if(h&&h.x>6&&h.x<52&&h.y<101){h.in=1;note(300,.25,.12,'sine',0,120)}h=null}}},

/* 4. Take the stone off the hose, then plug both leaks with the two stones. */
()=>{E.x=76;E.y=90;E.r=.95;const G=105.500,K=[[VL-30,24],[VL-10,24],[24,24],[78,27],[86,42],[52,50],[18,56],[16,72],[42,79],[60,79],[80,79]],L=[];let len=0;for(let i=1;i<K.length-2;i++)for(let k=0;k<24;k++){const t=k/24,f=j=>.5*(2*K[i][j]+(K[i+1][j]-K[i-1][j])*t+(2*K[i-1][j]-5*K[i][j]+4*K[i+1][j]-K[i+2][j])*t*t+(3*K[i][j]-K[i-1][j]-3*K[i+1][j]+K[i+2][j])*t*t*t),q=[f(0),f(1)];if(L.length)len+=hypot(q[0]-L.at(-1)[0],q[1]-L.at(-1)[1]);L.push([...q,len])}
 const at=(x,y)=>{let b=0,d=99;L.forEach((q,i)=>{const e=hypot(q[0]-x,q[1]-y);if(e<d){d=e;b=i}});return[b,d]},H=[at(56,49)[0],at(15,64)[0]].map(i=>({i,x:L[i][0],y:L[i][1]}));
 const I=[{x:58,y:22.500,s:1},{x:32,y:99}];let h=null,run=[],em=0,out=0;const D=Drops(d=>onPot(d)?(sip(.02),1):d.y>G);
 const calc=()=>{const ev=[];I.forEach(i=>{i.plug=null;if(i===h)return;const o=H.find(o=>near(i,o.x,o.y,6.500));if(o)i.plug=o;else{const[b,d]=at(i.x,i.y+1);if(d<5)ev.push([b,'p'])}});H.forEach(o=>I.some(i=>i.plug===o)||ev.push([o.i,'h',o]));ev.sort((a,b)=>a[0]-b[0]);let p=1,e=L.length-1;H.forEach(o=>o.p=0);for(const v of ev){if(v[1]=='p'){p=0;e=v[0];break}v[2].p=p;p*=.4}return[p,e]};
 return{I,H,step(dt){const[p,e]=calc();out=p;run=e;em-=dt;while(em<0){em+=.03;if(random()<p)D.add(60.500,79,34+random()*6,0);H.forEach(o=>random()<o.p&&D.add(o.x,o.y-3,(random()-.5)*26,-46-random()*14,.8))}E.t-=dt*.1;E.t=min(E.t,p>.9?1:p*.9);D.step(dt);
   I.forEach(i=>{if(i===h)return;if(i.plug){i.x+=(i.plug.x-i.x)*min(1,dt*14);i.y+=(i.plug.y-1.500-i.y)*min(1,dt*14)}else if(at(i.x,i.y+1)[1]>=5&&i.y<99)i.y=min(99,i.y+dt*90)});if(E.t>.97)win()},
  back(){ground(G,P.sh)},
  draw(){const pathTo=(a,b)=>{g.beginPath();for(let i=a;i<=b;i++)g.lineTo(L[i][0],L[i][1])};const E1=L.length-1;g.lineCap='round';g.lineJoin='round';g.strokeStyle='rgba(20,40,10,.18)';g.lineWidth=5.500;g.save();g.translate(.8,1.600);pathTo(0,E1);g.stroke();g.restore();g.strokeStyle='#2f7f6a';g.lineWidth=5.500;pathTo(0,E1);g.stroke();
   g.strokeStyle=mix('#2f7f6a',WATER,.75);g.lineWidth=2.200;g.setLineDash([4,3.500]);g.lineDashOffset=-T*24;pathTo(0,min(run,E1));g.stroke();g.setLineDash([]);g.lineDashOffset=0;if(run<E1){const q=L[max(0,run-9)];disc(q[0],q[1],4+.35*sin(T*9),'#2f7f6a')}
   box(58,76,4.500,6,1,P.ink);H.forEach(o=>I.some(i=>i.plug===o)||disc(o.x,o.y-1,1.100,P.ink));D.draw();I.forEach(i=>stone(i.x,i.y,6))},
  down(p){h=grab(I,p,10);if(h)tick()},move(p){if(h){h.x=p.x;h.y=p.y}},up(){if(h){h=null;note(140,.12,.14)}}}},

/* 5. Sun over the sea makes a cloud; move the cloud over the plant; bring the
      snowflake to the cloud. Keep the sun off both. */
()=>{E.x=78;E.y=84;const G=100,A={x:78,y:34,hot:1},B={x:15,y:20},C={x:20,y:48,m:0,cloud:1};let h=null,rt=0;const D=Drops(d=>onPot(d)?(sip(.026),1):d.y>(d.x<46?97:G));
 return{A,B,C,step(dt){const sea=A.x<44&&A.y<96,ds=hypot(A.x-C.x,A.y-C.y),dc=hypot(B.x-C.x,B.y-C.y);if(sea&&C.x<46&&ds>15)C.m=min(1,C.m+dt*.3);else if(ds<19)C.m=max(0,C.m-dt*.5);if(C.m<=0&&C!==h){C.x=20;C.y=48}
   if(dc<21&&C.m>.12){C.m-=dt*.13;rt-=dt;while(rt<0){rt+=.03;D.add(C.x+(random()-.5)*16*C.m,C.y+5,0,30)}}if(hypot(A.x-E.x,A.y-E.y)<62)E.t-=dt*.1;D.step(dt);if(E.t>.97)win()},
  back(){g.fillStyle=WATER;g.fillRect(VL-1,97,48-VL,VB-96);dim(.5,()=>{for(let x=VL-((T*3)%12),i=0;x<44;x+=12,i++)line(x,101+i%2*5,x+5,101+i%2*5,1,'#fff')});g.fillStyle=P.sh;g.beginPath();g.moveTo(43,VB+2);g.lineTo(43,98);g.quadraticCurveTo(50,100,54,G);g.lineTo(VR+2,G);g.lineTo(VR+2,VB+2);g.fill()},
  draw(){if(A.x<44&&A.y<96)for(let i=0;i<6;i++){const k=(T*.45+i/6)%1,x=8+i*6;dim(sin(k*PI)*.7,()=>line(x+sin(k*8+i)*1.500,95-k*34,x+sin(k*8+i+.6)*1.500,91-k*34,1.200,'#fff'))}
   sun(A.x,A.y,8,'#ffb02e');D.draw();if(C.m>.02)dim(.35+C.m,()=>cloudAt(C.x,C.y,3+C.m*7.500,mix('#ffffff','#7a90ad',hypot(B.x-C.x,B.y-C.y)<21?.7:.1)));
   g.save();g.translate(B.x,B.y);g.rotate(T*.2);for(let i=0;i<6;i++){g.rotate(TAU/6);line(0,0,0,-8,1.600,'#fff');line(0,-5,2.400,-7.400,1.200,'#fff');line(0,-5,-2.400,-7.400,1.200,'#fff')}g.restore();dim(.4,()=>ringAt(B.x,B.y,10.500+sin(T*2)*.5,.6,'#fff'))},
  down(p){h=grab([A,B,...(C.m>.2?[C]:[])],p,13);if(h){h.dx=h.x-p.x;h.dy=h.y-p.y;tick()}},move(p){if(h){h.x=cl(p.x+h.dx,VL+8,VR-8);h.y=cl(p.y+h.dy,VT+14,92)}},up(){h=null}}},

/* 6. Turn the pipes to join the tap to the pot. The route uses nineteen pieces. */
pipesLevel({n:5,s:2,e:4,t:'1011101101000101111001010',r:'1111222110032322222012332',need:[0,0,2,-1,-1,1,-1,0,0,1,1,-1,1,-1,1,3,1,3,1,1,-1,3,0,2,1]}),

/* 7. No water here, only an eye. Tap the onion three times to peel it, then hold it
      close: the tears do the watering. The feather and the ball do nothing useful. */
()=>{E.x=34;E.y=89;E.r=.95;const G=104.500,I=[['onion'],['feather'],['ball']].map(([k],i)=>({k,x:[84,62,84][i],y:[94,97,70][i],hx:[84,62,84][i],hy:[94,97,70][i],peel:0}));let h=null,mv=0,em=0,ey={o:.9,x:36,y:40,cry:0,k:0},pl=[];const D=Drops(d=>onPot(d)?(sip(.03),1):d.y>G);
 return{I,step(dt){const O=I[0],d=hypot(O.x-ey.x,O.y-ey.y),c=cl(O.peel/3)*cl(1-(d-24)/22);ey.cry+=(c-ey.cry)*min(1,dt*5);const near2=I.slice(1).find(i=>hypot(i.x-ey.x,i.y-ey.y)<28);let o=.92-ey.cry*.42;if(near2)o=near2.k=='feather'?.25+.2*sin(T*26):.55;ey.o+=(o-ey.o)*min(1,dt*12);
   if(ey.cry>.3){em-=dt*ey.cry;while(em<0){em+=.05;const s=random()<.5?-1:1;D.add(ey.x+s*(5+random()*4)-1.500,ey.y+17,0,4)}}E.t-=dt*.04;if(O.peel<3)E.t=min(E.t,.25+O.peel*.12);D.step(dt);I.forEach(i=>i!==h&&(i.y<60&&near(i,ey.x,ey.y,46)&&i.k=='onion'?0:homeStep(i,dt)));pl.forEach(q=>{q.t+=dt;q.vy+=120*dt;q.x+=q.vx*dt;q.y+=q.vy*dt});pl=pl.filter(q=>q.t<1.200);if(E.t>.97)win()},
  back(){ground(G,P.sh)},
  draw(){eye({x:ey.x,y:ey.y,r:21,o:cl(ey.o),lx:E.lx,ly:E.ly,iris:mix('#4d8dff','#ff5a5f',ey.cry*.3),pup:P.ink,lid:P.sh,lash:P.ink});D.draw();pl.forEach(q=>dim(1-q.t/1.200,()=>{g.strokeStyle=q.c;g.lineWidth=1.600;g.beginPath();g.arc(q.x,q.y,5,q.t*5,q.t*5+2.200);g.stroke()}));[...I].sort((a,b)=>(a===h)-(b===h)).forEach(i=>{const{x,y}=i;if(i.k=='onion'){const c=['#b5703a','#c98bc0','#e3c3e6','#f7f3e4'][i.peel],r=9-i.peel*.9;line(x,y-r*.8,x-1.500,y-r*1.550,1.300,'#7fae5a');line(x,y-r*.8,x+2,y-r*1.500,1.300,'#7fae5a');disc(x,y,r,c);g.strokeStyle='rgba(80,20,60,.25)';g.lineWidth=.7;[-.55,0,.55].forEach(s=>{g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x+s*r*1.900,y,x,y+r);g.stroke()});for(let k=0;k<i.peel;k++){const a=(T*.7+k/3)%1;dim(sin(a*PI)*.8,()=>zz(x-6+k*6,y-r-3-a*10,.8))}}
    else if(i.k=='feather'){g.save();g.translate(x,y);g.rotate(-.7);g.fillStyle='#fff';g.beginPath();g.moveTo(0,8);g.quadraticCurveTo(6,-2,0,-10);g.quadraticCurveTo(-5,-1,0,8);g.fill();line(0,11,0,-7,.7,P.sh);g.restore()}else{disc(x,y,6.500,'#3f9c9c');g.save();g.beginPath();g.arc(x,y,6.500,0,TAU);g.clip();g.fillStyle='#fff';g.fillRect(x-7,y-1.500,14,3);g.restore()}})},
  down(p){h=grab(I,p,11);mv=0;if(h){h.sx=p.x;h.sy=p.y;tick()}},move(p){if(h){mv=max(mv,hypot(p.x-h.sx,p.y-h.sy));if(mv>2.500){h.x=p.x;h.y=p.y}}},
  up(){if(h&&h.k=='onion'&&mv<=2.500&&h.peel<3){pl.push({x:h.x,y:h.y,vx:-20+h.peel*20,vy:-50,t:0,c:['#b5703a','#c98bc0','#e3c3e6'][h.peel]});h.peel++;good(h.peel);E.k=.4}h=null}}},

/* 8. The plant wants exactly four. Pour between the jugs (8, 5 and 3):
      8>5, 5>3, 3>8, 5>3, 8>5, 5>3, then the 5 jug onto the plant. */
jugsLevel([8,5,3],4),

/* 9. Drag the root down to the water. It has just enough length for one route:
      right first, down the right side, back left, down the left side, along the bottom. */
rootsLevel([69,2,52,23,56,44,46,57,18,40,15,67,68,38,3,43,17,11,10,20,47,31,0,37,21,35],66,24),

/* 10. Too much this time. Burn the cloud off on the sun, bail with the sponge (dip
       it, then let go outside to wring it), and pull the plug once it is shallow. */
()=>{E.x=46;E.y=87;E.r=.9;const L=7,R=77,G=102,T0=50,cl0={x:42,y:20,m:1},s={x:89,y:97,hx:89,hy:97,full:0},pg={x:19,p:0,out:0};let w=1,h=null,off=0,rt=0,wr=0;const yW=()=>lerp(G,T0+3,w),D=Drops(d=>d.x>L&&d.x<R?d.y>yW():d.y>G+1);
 return{s,pg,c:cl0,get w(){return w},step(dt){if(cl0.m>0){rt-=dt;while(rt<0){rt+=.022/cl0.m;D.add(cl0.x+(random()-.5)*30*cl0.m,cl0.y+6,0,40)}if(cl0.x>L-8&&cl0.x<R+8)w+=.055*dt*cl0.m;if(near(cl0,86,14,17)){cl0.m-=dt*.55;if(cl0.m<=0){cl0.m=0;if(h===cl0)h=null;good(5)}}else cl0.m=min(1,cl0.m+dt*.2);if(h!==cl0){cl0.x+=cl(42-cl0.x,-dt*16,dt*16);cl0.y+=cl(20-cl0.y,-dt*16,dt*16)}}
   if(pg.out)w-=dt*.3;else if(h!==pg)pg.p*=exp(-dt*9);if(s.full&&h!==s&&wr<=0&&s.x>R)wr=.7;if(wr>0){wr-=dt;if(random()<.6)D.add(s.x+(random()-.5)*8,s.y+3,0,10);if(wr<=0)s.full=0}if(h!==s)homeStep(s,dt);w=cl(w);E.t=1-w;D.step(dt);if(w<=.02&&cl0.m<=0)win()},
  back(){ground(G+1,P.sh);sun(86,14,7.500,'#ffc23d')},
  draw(){D.draw('#cfeaff');if(cl0.m>0)cloudAt(cl0.x,cl0.y,5+7*cl0.m,mix('#ffffff','#5d6f91',.75));const y=yW();dim(.62,()=>{g.fillStyle='#8fd4ff';g.beginPath();g.moveTo(L+1,G);g.lineTo(L+1,y);for(let x=L+1;x<=R-1;x+=3)g.lineTo(x,y+sin(x*.4+T*3)*.6*(w>.03));g.lineTo(R-1,y);g.lineTo(R-1,G);g.fill()});if(w>.45)for(let i=0;i<3;i++){const k=(T*.5+i/3)%1;dim(.7*(1-k),()=>ringAt(50+sin(k*9+i)*2+i,lerp(94,y,k),1+i*.3,.5,'#fff'))}
   const ry=min(y-3,G-16)-pg.p;line(pg.x,pg.out?ry+10:G-2-pg.p*.3,pg.x,ry,.7,P.ink);ringAt(pg.x,ry-2.500,2.800,1.200,P.ink);if(pg.out)box(pg.x-3.500,ry+10,7,3,1,'#e4572e');else box(pg.x-3.500,G-3-pg.p*.3,7,3,1,'#e4572e');pg.y=ry-2;
   g.strokeStyle='#fff';g.lineWidth=1.600;g.lineJoin='round';g.beginPath();g.moveTo(L,T0);g.lineTo(L,G);g.lineTo(R,G);g.lineTo(R,T0);g.stroke();
   const k=s.full?1.150:1,q=wr>0?sin(T*30)*.8:0;box(s.x-7*k+q,s.y-4.500*k,14*k-q*2,9*k,2.500,s.full?'#d79a2a':'#ffd23f');[[-3.500,-1.500],[1,1.500],[4,-1.500],[-1,-2.500],[-3,2]].forEach(v=>disc(s.x+v[0],s.y+v[1],1,'rgba(90,40,0,.28)'))},
  down(p){if(cl0.m>0&&near(p,cl0.x,cl0.y,17))h=cl0;else if(near(p,s.x,s.y,11)&&wr<=0)h=s;else if(!pg.out&&near(p,pg.x,pg.y,10))h=pg;if(h){off=h===pg?p.y+pg.p:0;h.dx=h.x-p.x;h.dy=h.y-p.y;tick()}},
  move(p){if(!h)return;if(h===pg){const q=off-p.y;if(w>.55)pg.p=cl(q*.35,0,3.500);else{pg.p=cl(q,0,16);if(pg.p>11){pg.out=1;good(6);h=null}}return}h.x=p.x+h.dx;h.y=p.y+h.dy;if(h===s&&!s.full&&s.x>L&&s.x<R&&s.y>yW()&&w>.03){s.full=1;w=max(0,w-.125);note(200,.3,.12,'sine',0,420)}},
  up(){if(h===s&&s.full&&s.x<R&&s.x>L&&s.y>T0){s.full=0;w+=.11}h=null}}},
/* ======================= 11-40 ======================= */

/* 11. The pot moves. Catch the blue drops, dodge the purple ones. */
()=>{E.x=50;E.y=88;E.r=.9;const G=103;let nx=.4,off=null,tx=50,k0=0;const I=[];return{I,step(dt){nx-=dt;if(nx<0){nx=.62;k0++;I.push({x:12+random()*76,y:20,v:0,g:0,b:k0%5==2||k0%5==4})}E.x+=(tx-E.x)*min(1,dt*18);E.t-=dt*.01;for(let i=I.length;i--;){const d=I[i];if(d.g<1)d.g+=dt/.5;else{d.v=min(62,d.v+90*dt);d.y+=d.v*dt}if(d.y>E.y-4&&d.y<E.y+8&&abs(d.x-E.x)<11){I.splice(i,1);E.k=1;if(d.b){E.t-=.35;bad()}else{E.t+=.13;good(E.t*7|0)}}else if(d.y>G)I.splice(i,1)}if(E.t>.98)win()},
  back(){ground(G,P.sh);const c=mix(P.bg,'#5d6f91',.6);for(let q=VL-4,i=0;q<VR+12;i++,q+=13)disc(q,10+(i%3)*2.500,12,c);g.fillStyle=c;g.fillRect(VL-1,VT-1,VR-VL+2,10-VT)},draw(){I.forEach(d=>drop1(d.x,d.y,3*sm(d.g),d.b?'#8f3fc0':WATER))},
  down(p){if(abs(p.x-E.x)<18&&p.y>E.y-34)off=p.x-E.x},move(p){if(off!==null)tx=cl(p.x-off,12,88)},up(){off=null}}},

/* 12. Turn the crank clockwise, round and round, until the bucket comes up and tips. */
()=>{E.x=87;E.y=80;E.r=.95;const G=95.500,C={x:24,y:52};let t=0,h=false,pa=0,pour=0,em=0,spin=0;const D=Drops(d=>onPot(d)?(sip(.02),1):d.y>G&&d.x>78);
 return{C,get t(){return t},step(dt){if(pour>0){pour-=dt;em-=dt;while(em<0){em+=.03;D.add(71,32,19+random()*5,0)}if(pour<=0)t=4.500}else{if(!h)t=max(0,t-dt*1.300);if(t>=4.900){pour=1;h=false;good(5)}}D.step(dt);if(E.t>.97)win()},
  back(){ground(G,P.sh);box(49,G,24,VB-G+2,0,mix(P.sh,'#000000',.45))},
  draw(){const by=lerp(118,34,min(1,t/4.900));line(61,20,61,by-6,.9,P.ink);line(C.x,C.y-9,61,17.500,.9,P.ink);line(46,G,46,20,3,P.ink);line(44,20,72,20,3,P.ink);disc(61,20,3.500,P.acc);
   g.save();g.beginPath();g.rect(VL,VT,VR-VL,G-VT);g.clip();g.save();g.translate(61,by);g.rotate(pour>0?1.150:0);g.strokeStyle=P.ink;g.lineWidth=1;g.beginPath();g.arc(0,-1,6,PI,0);g.stroke();poly([[-6.500,-1],[6.500,-1],[5,10],[-5,10]],'#b9793f');if(pour<=0)poly([[-6,0],[6,0],[5.700,2.500],[-5.700,2.500]],WATER);line(-6,3,6,3,.9,'#7a4a24');line(-5.500,7.500,5.500,7.500,.9,'#7a4a24');g.restore();g.restore();box(46,G-9,4.500,10,1,'#8b8296');box(72,G-9,4.500,10,1,'#8b8296');D.draw();
   line(C.x,C.y,C.x,G,3.500,P.ink);disc(C.x,C.y,9.500,'#b9793f');ringAt(C.x,C.y,9.500,1.400,P.ink);g.save();g.translate(C.x,C.y);g.rotate(t*TAU);line(0,0,15,0,3,P.ink);disc(15,0,4.200,P.acc);g.restore();disc(C.x,C.y,2.400,P.ink)},
  down(p){const d=hypot(p.x-C.x,p.y-C.y);if(d<25&&pour<=0){h=true;pa=atan2(p.y-C.y,p.x-C.x)}},move(p){if(!h)return;const a=atan2(p.y-C.y,p.x-C.x),k=Math.floor(t*4);t=max(0,t+norm(a-pa)/TAU);pa=a;if(Math.floor(t*4)!=k)tick()},up(){h=false}}},

/* 13. Drag back from the hose to aim it. Go over the wall but under the beam. */
()=>{E.x=80;E.y=88;E.r=.95;const G=103.500,Q={x:12,y:90},A={x:30,y:70},W=[[46,56,6,48],[26,14,46,5]];let h=false,em=0;const sp=()=>{const dx=A.x-Q.x,dy=A.y-Q.y,d=hypot(dx,dy)||1,v=cl(d*4.200,30,190);return[dx/d*v,dy/d*v]},D=Drops(d=>onPot(d)?(sip(.017),1):d.y>G||W.some(w=>d.x>w[0]&&d.x<w[0]+w[2]&&d.y>w[1]&&d.y<w[1]+w[3]));
 return{A,Q,step(dt){em-=dt;const v=sp();while(em<0){em+=.022;D.add(Q.x+v[0]*.05,Q.y+v[1]*.05,v[0]+(random()-.5)*3,v[1]+(random()-.5)*3)}E.t-=dt*.13;D.step(dt);if(E.t>.97)win()},
  back(){ground(G,P.sh)},draw(){D.draw();W.forEach(w=>{box(w[0],w[1],w[2],w[3],1,'#8b7f95');dim(.25,()=>box(w[0],w[1],w[2],1.500,.7,'#fff'))});g.strokeStyle='#2f7f6a';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(VL-3,99);g.quadraticCurveTo(6,101,Q.x,Q.y);g.stroke();const v=sp(),a=atan2(v[1],v[0]);g.save();g.translate(Q.x,Q.y);g.rotate(a);box(-3,-3.200,13,6.400,2,P.ink);g.restore();g.setLineDash([1.800,2.200]);line(Q.x,Q.y,A.x,A.y,.8,mix(P.bg,P.ink,.6));g.setLineDash([]);disc(A.x,A.y,4,P.acc);disc(A.x-1.200,A.y-1.300,1,'rgba(255,255,255,.6)')},
  down(p){if(near(p,A.x,A.y,12)||near(p,Q.x,Q.y,12))h=true},move(p){if(h){A.x=cl(p.x,VL+3,96);A.y=cl(p.y,VT+6,100)}},up(){h=false}}},

/* 14. Tap planks to steer the water past the hot coals. One route works: from the
       spring go left, right, right, right, left, left, left. */
planksLevel({rows:7,src:[2],pot:1,dr:-1,hot:[20,22,46,30,10,12,48],sol:{2:-1,8:1,16:1,24:1,32:-1,38:-1,44:-1}}),

/* 15. More pipes: the route uses 29 of the 36 pieces. */
pipesLevel({n:6,s:4,e:5,t:'101111111111101010111101111111101010',r:'330200032333221112200311012120001102',need:[0,0,1,0,2,-1,3,1,3,2,0,1,-1,1,0,0,2,1,-1,3,2,0,0,2,-1,-1,0,2,0,1,-1,-1,3,0,2,1]}),

/* 16. Swipe to slide the ice; it only stops at walls and stones. It must stop on the
       hot plate: left, down, right, down, left, up. */
iceLevel({n:7,w:[38,45,26,9,39,42,34,19,20],s:5,t:1}),

/* 17. The snail keeps the rain off. Put the lettuce far along the branch and it leaves. */
()=>{E.x=74;E.y=89;const G=105.500,sn={x:74,d:-1},L={x:13,y:98,hx:13,hy:98,on:1,b:0};let h=null,eat=0,rt=0;const D=Drops(d=>(abs(d.x-sn.x)<13&&d.y>31&&d.y<44)||(onPot(d)&&(sip(.012),1))||d.y>G);
 return{sn,L,step(dt){rt-=dt;while(rt<0){rt+=.026;D.add(61+random()*26,20,0,40)}const near1=L.on&&L.y<64&&L.x<82;let tx=74;if(eat>0){eat-=dt;tx=sn.x;if(eat<=0){L.on=0;L.x=L.hx;L.y=VB+8;L.b=0;setTimeout(()=>L.on=1,10)}}else if(near1){tx=L.x;if(abs(L.x-sn.x)<9&&h!==L)eat=2.600}const v=cl(tx-sn.x,-1,1);if(abs(tx-sn.x)>1){sn.x+=v*11*dt;sn.d=v<0?-1:1}if(L!==h&&!eat){if(L.b)L.y+=(45-L.y)*min(1,dt*12);else homeStep(L,dt)}E.t-=dt*.012;D.step(dt);if(E.t>.97)win()},
  back(){ground(G,P.sh);const y=49;g.strokeStyle='#6b4a34';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(VL-3,y+6);g.quadraticCurveTo(20,y,88,y);g.stroke();line(30,y+.500,36,y-8,2,'#6b4a34');[[37,y-10],[8,y+9],[52,y+4]].forEach(([a,b])=>{g.fillStyle='#4f9c5a';g.beginPath();g.ellipse(a,b,4.500,2.300,.5,0,TAU);g.fill()})},
  draw(){D.draw();cloudAt(74,14,12,mix(P.bg,'#5d6f91',.75));g.save();g.translate(sn.x,47);g.scale(sn.d,1);const w=sin(T*5)*.5*(eat>0?0:1);g.fillStyle='#e8c98a';g.beginPath();g.moveTo(-10,0);g.quadraticCurveTo(2,-3,9+w,-2);g.quadraticCurveTo(11+w,-8,14+w,-8.500);g.quadraticCurveTo(17+w,-6,13+w,0);g.closePath();g.fill();line(13+w,-8,12.500+w,-12.500,.8,'#e8c98a');line(14.500+w,-8,16+w,-12,.8,'#e8c98a');disc(12.500+w,-12.800,.9,'#2b1c2a');disc(16+w,-12.300,.9,'#2b1c2a');disc(0,-9,10.500,'#c2603f');[7.500,4.500,1.800].forEach((r,i)=>ringAt(i*.7,-9+i*.4,r,1.300,'#8f3f2c'));g.restore();
   if(L.on){const{x,y}=L;[[-4,1,4],[4,1,4],[0,-3,4.500],[0,2,4.500]].forEach(q=>disc(x+q[0],y+q[1],q[2],'#7cc04f'));disc(x,y,3.200,'#b5e07a');line(x,y+4,x,y-3,.8,'#e2f5c0')}},
  down(p){if(L.on&&!eat&&near(p,L.x,L.y,11)){h=L;L.b=0;tick()}},move(p){if(h){h.x=p.x;h.y=p.y}},up(){if(h){if(h.y<66&&h.x<84){h.b=1}h=null}}}},

/* 18. Jugs of 10, 7 and 3; the plant wants five. Pour 10>7, 7>3, 3>10, 7>3, 3>10,
       7>3, 10>7, 7>3, then the 7 jug. */
jugsLevel([10,7,3],5),

/* 19. Soak the sponge in the pond and carry it across. It dries fast in a sunbeam, so
       cross each beam while it is off. Two or three trips. */
()=>{E.x=85;E.y=88;const G=104,s={x:13,y:80,hx:13,hy:80,w:0},Z=[38,60];let h=null,t=0,em=0;const on=i=>(t+i*1.300)%2.600<1.350,D=Drops(d=>onPot(d)?(sip(.016),1):d.y>G);
 return{s,Z,on,get t(){return t},step(dt){t+=dt;if(s.x<27&&s.y>93)s.w=min(1,s.w+dt*2.600);else{s.w=max(0,s.w-dt*.07);if(random()<s.w*.1)D.add(s.x,s.y+4,0,5,.8)}Z.forEach((z,i)=>{if(on(i)&&abs(s.x-z)<8)s.w=max(0,s.w-dt*3)});if(abs(s.x-E.x)<11&&s.y<E.y&&s.w>0){s.w=max(0,s.w-dt*.9);em-=dt;while(em<0){em+=.03;D.add(s.x+(random()-.5)*8,s.y+4,0,10)}}if(h!==s)homeStep(s,dt);E.t-=dt*.016;D.step(dt);if(E.t>.97)win()},
  back(){Z.forEach((z,i)=>{const a=on(i),q=(t+i*1.300)%2.600;dim(a?.75:q>2.200?.25*(sin(T*30)>0):.07,()=>poly([[z-5,VT],[z+5,VT],[z+8,G],[z-8,G]],'#ffe27a'))});ground(G,P.sh);g.fillStyle=WATER;g.beginPath();g.moveTo(VL-1,G-.5);g.lineTo(27,G-.5);g.quadraticCurveTo(25,VB,VL-1,VB+2);g.fill();dim(.5,()=>line(4,G+4,12,G+4,1,'#fff'))},
  draw(){D.draw();const c=mix('#ffd23f','#c98a2a',s.w),k=1+s.w*.15;box(s.x-6.500*k,s.y-4.200*k,13*k,8.400*k,2.300,c);[[-3,-1.500],[1,1.500],[4,-1],[-1,-2],[-3,2]].forEach(q=>disc(s.x+q[0],s.y+q[1],1,'rgba(90,40,0,.28)'));if(Z.some((z,i)=>on(i)&&abs(s.x-z)<8&&s.w>0))for(let i=0;i<2;i++)zz(s.x-3+i*6,s.y-6-(T*20+i*5)%8,.9)},
  down(p){if(near(p,s.x,s.y,12)){h=s;h.dx=s.x-p.x;h.dy=s.y-p.y;tick()}},move(p){if(h){h.x=p.x+h.dx;h.y=min(G-2,p.y+h.dy)}},up(){h=null}}},

/* 20. Turn the spiral anticlockwise. Its mouth scoops from the pool on each turn and
       the water works its way in to the middle. Clockwise tips it back out. */
()=>{const C={x:50,y:54},TN=3,r=f=>lerp(41,13,f/(TN*TAU));E.x=50;E.y=52;E.r=.42;let rot=.6,h=false,pa=0,B=[],a0=0;E.t=0;
 // groove angle f (from the mouth) sits on screen at rot+f; water rests at the bottom (PI/2)
 return{C,get rot(){return rot},get B(){return B},step(dt){B.forEach(b=>b.t+=dt);if(E.t>.97)win()},
  turn(d){const o=rot;rot+=d;B.forEach(b=>b.f-=d);const k=v=>Math.floor((v-PI/2)/TAU);if(d<0&&k(rot)<k(o)){B.push({f:.01,t:0});note(200,.2,.1,'sine',0,380)}B=B.filter(b=>{if(b.f<0){note(300,.15,.06,'sine',0,150);return false}if(b.f>TN*TAU){E.t+=.26;good(E.t*5|0);return false}return true})},
  back(){ground(94,WATER);dim(.5,()=>{for(let i=0;i<8;i++)line(VL+i*(VR-VL)/8+4,99+i%2*5,VL+i*(VR-VL)/8+10,99+i%2*5,1,'#fff')});line(50,54,42,VB,4,P.ink);line(50,54,58,VB,4,P.ink);disc(C.x+1,C.y+2,45,'rgba(0,0,0,.18)');disc(C.x,C.y,45,P.ink);g.save();g.translate(C.x,C.y);g.rotate(rot);g.strokeStyle=mix(P.bg,'#ffffff',.35);g.lineWidth=6.500;g.lineCap='round';g.beginPath();for(let i=0;i<=150;i++){const f=i/150*TN*TAU;g.lineTo(r(f)*cos(f),r(f)*sin(f))}g.stroke();line(r(0),0,r(0)+5,-1,6.500,mix(P.bg,'#ffffff',.35));g.restore();disc(C.x,C.y,11.500,mix(P.bg,'#ffffff',.35))},
  draw(){B.forEach(b=>{const q=r(b.f);g.strokeStyle=WATER;g.lineWidth=5;g.lineCap='round';g.beginPath();const w=min(.32,9/q);g.arc(C.x,C.y,q,PI/2-w,PI/2+w);g.stroke()})},
  down(p){h=hypot(p.x-C.x,p.y-C.y)<54;pa=atan2(p.y-C.y,p.x-C.x)},move(p){if(!h)return;const a=atan2(p.y-C.y,p.x-C.x),d=norm(a-pa);pa=a;this.turn?.(d)},up(){h=false}}},

/* 21. Two springs, one plant and a drain. The foul water (the spring on the right of the
       pair in purple) must go down the drain. Exactly one setting works. */
planksLevel({rows:7,src:[6,2],pot:5,dr:1,hot:[48,32,10,44,16,34],sol:{2:-1,6:-1,8:-1,12:-1,14:1,18:-1,22:-1,24:-1,28:1,30:1,36:-1,38:1,42:1,46:1}}),

/* 22. Roots again: 26 steps. Go down the right side, back left along the bottom, up through the middle to the left edge, then down to the water. */
rootsLevel([13,53,10,46,0,57,12,22,6,44,11,37,60,40,31,17,43,50,56,24,9,21,66,67],64,26),

/* 23. All the drops slide at once and join when they touch. Leave one drop in the ring:
       left, down, left, up, right. */
dewLevel({n:5,w:[17,9,24,13,16],d:[7,15,19],t:4}),

/* 24. Dig with your finger. Water only runs down: go right past the first shelf, then
       left past the second. */
digLevel(put=>{put(3,3,14,7,3);put(0,15,28,3,2);put(12,26,28,3,2)},4,55),

/* 25. Water finds its own level, and the two hanging tanks share a rope. Lift the left
       one with the valve open to fill the middle one, tap the valve shut, then lift the
       middle tank so it fills the last one to the brim. */
()=>{E.x=89;E.y=88;E.r=.85;const G=102,V=[{x:18,y:73,v:.95},{x:47,y:73,v:.3},{x:72,y:78,v:.7,fix:1}],Hh=26;let op=1,h=null,em=0;const lvl=t=>t.y-t.v*Hh,D=Drops(d=>onPot(d)?(sip(.026),1):d.y>G);
 return{V,get op(){return op},step(dt){const fl=(a,b,one)=>{let d=(lvl(b)-lvl(a))/Hh;if(one)d=max(0,d);d=cl(d*2.200*dt,-.6*dt,.6*dt);if(d>0)d=min(d,a.v,1.020-b.v);else d=-min(-d,b.v,1-a.v);a.v-=d;b.v+=d};if(op)fl(V[0],V[1],0);fl(V[1],V[2],1);if(V[2].v>.97){V[2].v-=dt*.5;em-=dt;while(em<0){em+=.028;D.add(83,V[2].y-Hh+1,9+random()*4,0)}}E.t-=dt*.02;D.step(dt);V.forEach(t=>{if(t.ty)t.y+=(t.ty-t.y)*min(1,dt*14)});if(E.t>.97)win()},
  back(){ground(G,P.sh);line(8,16,60,16,2.600,P.ink);disc(18,16,3,P.acc);disc(47,16,3,P.acc);line(18,16,18,V[0].y-Hh-7,.8,P.ink);line(47,16,47,V[1].y-Hh-7,.8,P.ink);line(72,V[2].y+2,72,G,3,P.ink);
   const tb=(a,b,x1,x2)=>{const y=max(a.y,b.y)+6;[[4.200,P.ink],[2,mix(P.bg,WATER,.6)]].forEach(([w,c])=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(x1,a.y-1);g.bezierCurveTo(x1,y+4,x2,y+4,x2,b.y-1);g.stroke()});return y};const y=tb(V[0],V[1],21,42);V.vy=(V[0].y+V[1].y)/2*.25+(max(V[0].y,V[1].y)+6)*.75;tb(V[1],V[2],51,70);disc(31.500,V.vy,5,P.ink);g.save();g.translate(31.500,V.vy);g.rotate(op?0:PI/2);line(-7.500,0,7.500,0,2.400,op?'#7ee08a':'#ff6b5e');g.restore();const q=(max(V[1].y,V[2].y)+6)*.75+(V[1].y+V[2].y)*.125;poly([[58,q-3],[64,q],[58,q+3]],P.acc)},
  draw(){D.draw();V.forEach((t,i)=>{const w=16;dim(.22,()=>box(t.x-w/2,t.y-Hh,w,Hh,2,'#fff'));const H=min(1,t.v)*Hh;if(H>.3){g.fillStyle=WATER;g.beginPath();g.roundRect(t.x-w/2+.8,t.y-H,w-1.600,H,[0,0,2,2]);g.fill()}g.strokeStyle=P.ink;g.lineWidth=1.600;g.lineJoin='round';g.beginPath();g.moveTo(t.x-w/2,t.y-Hh-2);g.lineTo(t.x-w/2,t.y);g.lineTo(t.x+w/2,t.y);g.lineTo(t.x+w/2,t.y-Hh-(i==2?0:2));if(i==2)g.lineTo(t.x+w/2+4,t.y-Hh+1.500);g.stroke();if(i<2){g.beginPath();g.moveTo(t.x-w/2,t.y-Hh-2);g.quadraticCurveTo(t.x,t.y-Hh-12,t.x+w/2,t.y-Hh-2);g.stroke()}})},
  down(p){if(near(p,31.500,V.vy,8)){op=1-op;tick();return}h=V.find(t=>!t.fix&&abs(p.x-t.x)<11&&p.y>t.y-Hh-12&&p.y<t.y+5)||null;if(h){h.off=h.y-p.y;tick()}},move(p){if(h){h.ty=cl(p.y+h.off,54,92);V[h===V[0]?1:0].ty=146-h.ty}},up(){h=null}}},

/* 26. Ice again: right, up, left, down, left, up, right, up, right. */
iceLevel({n:8,w:[45,59,11,37,7,44,22,47,4,17,34,38],s:26,t:6}),

/* 27. Rock the tank in time with the waves until they spill over the right side. */
()=>{E.x=86;E.y=88;const G=104;let x=40,vx=0,th=0,vt=0,h=null,em=0,px0=40;const D=Drops(d=>onPot(d)?(sip(.022),1):d.y>G),R=27,H=34,base=62;const sy=u=>base+u*th*20;
 return{get x(){return x},get th(){return th},step(dt){const nx=h?cl(ptr.x+h.dx,32,46):x,v=(nx-x)/dt,ac=cl((v-vx)*14,-900,900);x+=(nx-x)*min(1,dt*14);const rv=(x-px0)/dt;const a2=(rv-vx)/dt;px0=x;vx=rv;vt+=(-20*th-.5*vt+cl(a2,-900,900)*.0062)*dt;th=cl(th+vt*dt,-1.250,1.250);const top=52;if(sy(-1)<top||(-th)*20>base-top){}const edge=base-th*20;if(edge<top){em-=dt;while(em<0){em+=.02;D.add(x+R+1,top-1,22+random()*14,-14)}th=min(th,(base-top)/20+.12)}if(base+th*20<top)th=max(th,-(base-top)/20-.12);E.t-=dt*.018;D.step(dt);if(E.t>.97)win()},
  back(){ground(G,P.sh);box(4,86,72,3,1.500,P.ink);line(12,88,12,G,2.400,P.ink);line(68,88,68,G,2.400,P.ink)},
  draw(){D.draw();g.fillStyle=WATER;g.beginPath();g.moveTo(x-R+1,83);for(let u=-1;u<=1.001;u+=.1)g.lineTo(x+u*(R-1),base-u*th*20-sin(u*PI)*th*2);g.lineTo(x+R-1,83);g.fill();dim(.2,()=>box(x-R,50,2*R,33,3,'#fff'));g.strokeStyle='#fff';g.lineWidth=1.900;g.lineJoin='round';g.beginPath();g.moveTo(x-R,46);g.lineTo(x-R,83);g.lineTo(x+R,83);g.lineTo(x+R,52);g.stroke();disc(x-R+6,85,2.600,P.acc);disc(x+R-6,85,2.600,P.acc)},
  down(p){if(abs(p.x-x)<R+8&&p.y>40&&p.y<94){h={dx:x-p.x};tick()}},up(){h=null}}},

/* 28. Jugs of 12, 7 and 5; the plant wants six. 12>7, 7>5, 5>12, 7>5, 12>7, 7>5,
       5>12, 7>5, 12>7, 7>5, then the 7 jug. */
jugsLevel([12,7,5],6),

/* 29. Water dies on the embers. Dig right along the top, down the right wall, left well
       above the second shelf, down the left edge, then right to the plant. */
digLevel(put=>{put(12,2,16,7,3);put(4,14,24,2,5);put(0,14,4,2,2);put(12,25,28,2,2);put(8,25,4,2,5);put(18,31,10,2,5)},15,60),

/* 30. Four drops: down, left, down, left, up, left, down, right. */
dewLevel({n:6,w:[30,11,22,12,16,10,2,17],d:[5,19,21,31],t:9}),

/* 31. Three springs. Two clean ones to the plant, the purple one to the drain. */
planksLevel({rows:8,src:[4,6,0],pot:6,dr:4,hot:[28,48,18,36,32,16],sol:{0:1,4:1,6:-1,8:-1,12:1,14:1,20:-1,22:1,26:1,30:1,34:-1,38:-1,40:-1,44:1,46:1,52:1,54:1}}),

/* 32. The longest root: 27 steps. Go left along the top, down, and right through the long gap. Then up and over to the right edge, down it, and back left along the bottom to the water. */
rootsLevel([13,52,36,27,5,28,12,25,43,16,10,50,31,11,39,45,58,59,48,63,61,67,32,33],51,27),

/* 33. Pulling a weed also flips the squares beside it. Pull 1, 3, 4, 8 and 9 in reading
       order (any order works). */
()=>{E.x=50;E.y=95;E.r=.75;const I=[...Array(9)].map((_,i)=>({x:26+i%3*24,y:15+(i/3|0)*24,on:i==2?1:0,o:i==2?1:0,k:0}));let ok=0;
 return{I,step(dt){I.forEach(i=>{i.o+=(i.on-i.o)*min(1,dt*10);i.k*=exp(-dt*8)});const c=I.filter(i=>i.on).length;E.t=c?(9-c)/9*.45:E.t+dt;if(!c)ok+=dt;else ok=0;if(ok>.9)win()},
  back(){box(10,-1,80,80,6,mix(P.sh,P.ink,.25));I.forEach(i=>box(i.x-10.500,i.y-10.500,21,21,4,mix(P.sh,P.ink,.08)));ground(107.500,P.sh)},
  draw(){I.forEach(i=>{const s=i.o,sx=sin(T*2+i.x)*.6+sin(T*40)*i.k;g.fillStyle='rgba(30,10,20,.3)';g.beginPath();g.ellipse(i.x,i.y+7,4,1.500,0,0,TAU);g.fill();if(s<.02)return;[-.8,-.3,.3,.8].forEach((a,j)=>{const X=i.x+a*9*s+sx,Y=i.y+7-(j%3?13:9)*s;g.strokeStyle='#5a3f8f';g.lineWidth=1.900;g.lineCap='round';g.beginPath();g.moveTo(i.x,i.y+7);g.quadraticCurveTo(i.x+a*3,i.y,X,Y);g.stroke();shape('star',X,Y,2.300*s,'#b04fd0',a)})})},
  down(p){const i=I.findIndex(q=>abs(p.x-q.x)<12&&abs(p.y-q.y)<12);if(i<0||ok)return;[[0,0],...D4].forEach(([x,y])=>{const c=i%3+x,r=(i/3|0)+y;if(c>=0&&r>=0&&c<3&&r<3){const q=I[r*3+c];q.on=1-q.on;q.k=1}});note(180,.14,.12,'triangle');}}},

/* 34. Neither pool is enough by itself. Bring both down to the plant and leave no water
       behind in a dip. */
digLevel(put=>{put(2,3,9,6,3);put(29,3,9,6,3);put(0,12,14,2,2);put(26,12,14,2,2);put(12,19,16,3,2);put(3,28,12,2,5);put(25,28,12,2,5)},18,78),

/* 35. Forty-nine pipes; the route uses forty of them. */
pipesLevel({n:7,s:1,e:6,t:'1100111111011001001111110100000110101110111000001',r:'2332110121221002333333331002222300201013111111130',need:[0,2,-1,-1,-1,0,1,3,1,-1,-1,0,2,1,-1,3,0,0,2,0,2,0,1,0,0,1,1,-1,1,1,1,0,2,1,-1,1,3,2,3,0,2,-1,3,0,0,0,0,0,1]}),

/* 36. The hardest ice: left, up, right, up, right, down, left, up, left, down, left, up. */
iceLevel({n:9,w:[64,37,49,66,42,76,1,17,78,28,21,2,20,60,36,48],s:75,t:0}),

/* 37. Five drops: left, down, right, up, right, up, left, up, right, down, right. */
dewLevel({n:7,w:[42,23,29,45,13,38,20,43,16,22,47,10,44],d:[6,19,21,31,36],t:41}),

/* 38. The purple pool spoils any water it touches and poisons the plant. Leave it shut
       in: take the blue pool down the right side and round below it. */
digLevel(put=>{put(3,14,14,6,4);put(22,3,14,6,3);put(0,24,22,2,2);put(26,14,2,14,2);put(9,34,9,2,5)},5,52),

/* 39. Fill exactly to the line. Stones raise it by their dots: 4, 6, 2 and 13 make 25. */
()=>{E.x=66;E.y=84;const G=100,k=1.150,I=[7,4,9,11,6,2,13].map((v,i)=>({v,r:3.300+Math.sqrt(v)*.95,x:9+i*13.700,y:111,hx:9+i*13.700,hy:111,in:0}));let lv0=0,h=null,ok=0,of=0,sp=0;const bot=99,base=16,tot=()=>I.reduce((a,i)=>a+(i.in?i.v:0),0),yW=()=>bot-base-lv0*k,LN=bot-base-25*k,D=Drops(d=>onPot(d)?(sip(.02),1):d.y>G);
 return{I,step(dt){const t=tot();lv0+=(min(t,30)-lv0)*min(1,dt*6);if(t>25&&abs(lv0-min(t,30))<.4){sp=1;I.forEach(i=>i.in=0);bad()}sp=max(0,sp-dt*2);if(t==25&&!h&&abs(lv0-25)<.2)ok+=dt;else if(!ok||ok<.4)ok=0;if(ok>.4){ok+=dt;of-=dt;while(of<0){of+=.028;D.add(48.500,LN+1,26+random()*8,-3)}}D.step(dt);let n=0;I.forEach(i=>{if(i===h)return;if(!i.in)return homeStep(i,dt);const X=[17,29,41,22,35,28,40][n],Y=[94,94,94,85,85,77,77][n];n++;i.x+=(X-i.x)*min(1,dt*8);i.y+=(Y-i.y)*min(1,dt*6)});if(E.t>.97)win()},
  back(){ground(G,P.sh)},
  draw(){D.draw();dim(.8,()=>{g.fillStyle=WATER;g.beginPath();g.roundRect(9.500,yW(),38,bot-yW(),[1,1,5,5]);g.fill()});const st=i=>{stone(i.x,i.y,i.r);const c=i.v>8?4:i.v>4?3:2;for(let q=0;q<i.v;q++){const r=q/c|0,m=min(c,i.v-r*c),R=Math.ceil(i.v/c);disc(i.x+(q%c-(m-1)/2)*1.900,i.y+(r-(R-1)/2)*1.700,.62,'#fff')}};I.forEach(i=>i.in&&i!==h&&st(i));g.strokeStyle='#fff';g.lineWidth=1.600;g.lineJoin='round';g.beginPath();g.moveTo(9,50);g.lineTo(9,95);g.quadraticCurveTo(9,100,14,100);g.lineTo(43,100);g.quadraticCurveTo(48,100,48,95);g.lineTo(48,LN+3);g.lineTo(52,LN+3);g.moveTo(52,LN-1);g.lineTo(48,LN-1);g.lineTo(48,50);g.stroke();g.setLineDash([2.500,2]);line(5,LN,52,LN,1.100,abs(lv0-25)<.4?'#fff':P.acc);g.setLineDash([]);I.forEach(i=>!i.in&&i!==h&&st(i));if(h)st(h);if(sp)dim(sp,()=>{for(let i=0;i<8;i++)disc(28+(i-3.500)*7,48-sin((1-sp)*PI)*10,1.500,WATER)})},
  down(p){if(ok>.4)return;h=grab(I,p,8.500);if(h){tick();h.in=0}},move(p){if(h){h.x=p.x;h.y=p.y}},up(){if(h&&h.x>3&&h.x<54&&h.y<102){h.in=1;note(300,.25,.12,'sine',0,120)}h=null}}},

/* 40. Five plants, one watering can. Each dries at its own speed, so water the slow
       ones first and the thirstiest last. Refill in the pond. */
()=>{const G=70,I=[[12,.022],[31,.075],[50,.115],[69,.012],[88,.045]].map(([x,d],i)=>({x,d,w:0,o:0,c:['#ff8fb1','#ffd23f','','#b98cff','#8fe0ff'][i]})),cn={x:26,y:98,hx:26,hy:98,w:0};let h=null,em=0,ok=0;E.x=50;E.y=G-16.300*.8;E.r=.8;const D=Drops(d=>{const i=I.find(i=>abs(d.x-i.x)<8&&d.y>G-15);if(i){i.w=min(1,i.w+.034);if(T-sipT>.09){sipT=T;plip()}return 1}return d.y>G});
 return{I,cn,step(dt){let c=0;I.forEach((i,k)=>{i.w=max(0,i.w-i.d*dt);const b=i.w>.32;c+=b;i.o+=((b?1:i.w*1.200)-i.o)*min(1,dt*6)});E.t=I[2].o;if(cn.y>93&&cn.x>40)cn.w=min(1,cn.w+dt*1.700);const pr=cn.w>0&&cn.y<62&&h;cn.r=lerp(cn.r||0,pr?.55:0,min(1,dt*10));if(pr){cn.w=max(0,cn.w-dt*.26);em-=dt;while(em<0){em+=.03;D.add(cn.x+15+(random()-.5)*4,cn.y+4,2,10)}}if(!h)homeStep(cn,dt);D.step(dt);ok=c==5?ok+dt:0;if(ok>.4){E.o=1;win()}},
  back(){ground(G,P.sh);const y=100;g.fillStyle=WATER;g.beginPath();g.ellipse(68,y+4,34,9,0,0,TAU);g.fill();dim(.5,()=>{line(50,y+3,58,y+3,1,'#fff');line(72,y+7,82,y+7,1,'#fff')})},
  draw(){I.forEach((i,k)=>k==2||plant({x:i.x,y:G-16.300*.8,r:.8,o:mode=='play'?i.o:1,petal:i.c,face:1,core:'#7a3b10'}));D.draw();g.save();g.translate(cn.x,cn.y);g.rotate(cn.r||0);line(5,2,15,-6,2.600,P.acc);poly([[12.500,-9],[18,-5.500],[16.500,-3.500],[12,-6]],P.acc);g.strokeStyle=P.acc;g.lineWidth=1.900;g.beginPath();g.arc(-6,0,5.500,PI/2,-PI/2);g.stroke();box(-7,-6,13.500,13,2,P.acc);box(-5.500,5.500-10*cn.w,10.500,10*cn.w,1,mix(P.acc,WATER,.75));g.restore()},
  down(p){if(near(p,cn.x,cn.y,14)){h=cn;cn.dx=cn.x-p.x;cn.dy=cn.y-p.y;tick()}},move(p){if(h){cn.x=p.x+cn.dx;cn.y=p.y+cn.dy}},up(){h=null}}}

];
/* small helpers for steam and drop outlines */
const zz=(x,y,a)=>dim(cl(a),()=>{g.strokeStyle='#fff';g.lineWidth=1;g.lineCap='round';g.beginPath();g.moveTo(x,y+3);g.quadraticCurveTo(x+2,y+1,x,y-1);g.quadraticCurveTo(x-2,y-3,x,y-5);g.stroke()});
function drop1(x,y,r,c){g.beginPath();g.moveTo(x,y-r*1.900);g.quadraticCurveTo(x+r*1.200,y-r*.3,x+r,y+r*.2);g.arc(x,y,r,.2,PI-.2);g.quadraticCurveTo(x-r*1.200,y-r*.3,x,y-r*1.900);g.closePath();if(c){g.fillStyle=c;g.fill()}else{g.strokeStyle=P.ink;g.lineWidth=.9;g.stroke()}}

register({id:'plant',key:'thirsty',hash:'thirsty',title:'Thirsty',pal:PLANT_PAL,levels:PLANT_LEVELS,start:{r:1,y:88},
 menu:{bg:'#17403a',sh:'#2f6a5d',ink:'#d9f5e4',acc:'#e0703f',iris:'#ff8fb1'},
 hero:plant,core:e=>({x:e.x,y:e.y-30*e.r,r:2.800*e.r}),
 // dunes that turn into green hills
 backdrop(){const c=mix(P.bg,P.sh,.4),k=(n%10)/9;for(let j=0;j<2;j++){g.fillStyle=mix(P.bg,n==1?'#ffffff':P.sh,j?.42:.22);g.beginPath();g.moveTo(VL-2,VB+2);for(let x=VL-2;x<=VR+4;x+=4)g.lineTo(x,lerp(88,74,k)-j*-9+sin(x*.045+j*2.500+n)*7+sin(x*.018+n*2+j)*6);g.lineTo(VR+4,VB+2);g.fill()}},
 icon(x,y,done){plant({x,y:y+1,r:.42,o:done?1:.8,petal:'#ff8fb1',pot:'#e0703f',core:'#ffd23f',base:0})},
 mini(i,x,y,r,o,lit){const p=PLANT_PAL[i];plant({x,y:y+2.500,r:.35,o,petal:p[4],pot:p[3],core:p[0],base:0,lx:(ptr.x-x)/60,ly:(ptr.y-y)/60})}});
