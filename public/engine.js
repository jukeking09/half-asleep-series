/* ------------------------------------------------------------------ *
 *  Shared engine for a series of wordless puzzle games.
 *  Games: eye.js (Half asleep), plant.js (Thirsty), candle.js (Last match).
 *  Each game registers itself in GAMES with a palette, its levels and a hero.
 *  A level is a function that sets up the hero (E) and returns
 *    { step(dt), back(), draw(), down(p), move(p), up(p) }.
 *  E.t (0..1) is how close the hero is to its goal; win() ends the level.
 *  The stage is 100 x 120 units, scaled to fit any screen.
 *  Jump to a level: add #level-7, #thirsty-7 or #match-7 to the address.
 *  Solutions are in the comment above each level.

 * ------------------------------------------------------------------ */
const $=i=>document.getElementById(i),cv=$('c');let g=cv.getContext('2d');
const {sin,cos,PI,abs,hypot,min,max,atan2,random,sqrt,exp}=Math,TAU=PI*2;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,k)=>a+(b-a)*k,sm=k=>(k=cl(k),k*k*(3-2*k)),norm=a=>atan2(sin(a),cos(a));
const near=(p,x,y,r)=>hypot(p.x-x,p.y-y)<r;
const hex={},rgb=c=>hex[c]||(hex[c]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
const mix=(a,b,k)=>{const p=rgb(a),q=rgb(b);k=cl(k);return'#'+p.map((v,i)=>Math.round(lerp(v,q[i],k)).toString(16).padStart(2,'0')).join('')};
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;


const CREAM='#fff4e2',NIGHT='#221a3d',WATER='#3fa9e0';let picS=0;
/* ---------- screen ---------- */
let W,H,S,ox,oy,dpr,VL,VR,VT,VB,sat=0,sab=0;
function fit(){dpr=min(2.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;
 const cs=getComputedStyle(document.documentElement);sat=parseFloat(cs.getPropertyValue('--sat'))||0;sab=parseFloat(cs.getPropertyValue('--sab'))||0;
 S=min(W/102,(H-98-sat-sab)/120);ox=(W-100*S)/2;oy=54+sat+(H-98-sat-sab-120*S)/2;VL=-ox/S;VR=(W-ox)/S;VT=-oy/S;VB=(H-oy)/S;picS=0}
const stage=()=>g.setTransform(S*dpr,0,0,S*dpr,ox*dpr,oy*dpr);

/* ---------- drawing ---------- */
const disc=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,max(0,r),0,TAU);g.fill()};
const ringAt=(x,y,r,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,max(0,r),0,TAU);g.stroke()};
const line=(x,y,X,Y,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};
const poly=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()};
const box=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const ground=(y,c)=>{g.fillStyle=c;g.fillRect(VL-1,y,VR-VL+2,VB-y+2)};
const dim=(a,f)=>{const o=g.globalAlpha;g.globalAlpha=o*cl(a);f();g.globalAlpha=o};
function zee(x,y,s,c,a){dim(a,()=>{g.strokeStyle=c;g.lineWidth=s*.3;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(x-s*.5,y-s*.5);g.lineTo(x+s*.5,y-s*.5);g.lineTo(x-s*.5,y+s*.5);g.lineTo(x+s*.5,y+s*.5);g.stroke()})}

/* The eye. o: 0 shut, 1 wide open. lx,ly: where it looks, -1..1 */
function eye(e){const{x,y,r,o=0,lx=0,ly=0,rot=0,ps=1,iris=P.iris,pup=nextBg(),lid=P.sh,lash=P.ink,blank=0,bump=0,shadow=1,nl=5,edge=lash}=e;
 g.save();g.translate(x,y);g.rotate(rot);
 if(shadow)disc(r*.07,r*.13,r,'rgba(0,0,0,.16)');
 const yu=lerp(.26,-1.3,o)*r,cu=yu+lerp(.44,-.5,o)*r*2,yd=lerp(.26,1.25,o)*r,cd=yd+lerp(.44,.3,o)*r*2;
 g.save();g.beginPath();g.arc(0,0,r,0,TAU);g.clip();
 g.fillStyle=CREAM;g.fillRect(-r,-r,2*r,2*r);
 g.fillStyle='rgba(60,20,60,.10)';g.beginPath();g.rect(-r,-r,2*r,2*r);g.arc(-r*.06,-r*.1+r*.14,r*.98,0,TAU,true);g.fill();
 if(!blank){const ix=lx*r*.36,iy=ly*r*.36;disc(ix,iy,r*.54,iris);ringAt(ix,iy,r*.5,r*.08,'rgba(0,0,0,.12)');disc(ix,iy,r*.27*ps,pup);disc(ix-r*.17,iy-r*.19,r*.09,'#fff')}
 else{g.setLineDash([r*.13,r*.13]);ringAt(0,0,r*.46,r*.045,'rgba(40,20,50,.35)');g.setLineDash([])}
 g.fillStyle='rgba(30,10,40,.13)';g.beginPath();g.moveTo(-r,-r*2);g.lineTo(r,-r*2);g.lineTo(r,yu+r*.14);g.quadraticCurveTo(0,cu+r*.14,-r,yu+r*.14);g.fill();
 g.fillStyle=lid;g.beginPath();g.moveTo(-r*1.1,-r*2);g.lineTo(r*1.1,-r*2);g.lineTo(r*1.1,yu);g.lineTo(r,yu);g.quadraticCurveTo(0,cu,-r,yu);g.lineTo(-r*1.1,yu);g.fill();
 g.fillStyle=mix(lid,'#000000',.09);g.beginPath();g.moveTo(-r*1.1,r*2);g.lineTo(r*1.1,r*2);g.lineTo(r*1.1,yd);g.lineTo(r,yd);g.quadraticCurveTo(0,cd,-r,yd);g.lineTo(-r*1.1,yd);g.fill();
 if(bump&&o<.4){const a=1-o/.4;dim(a,()=>{disc(lx*r*.42,ly*r*.42-r*.02,r*.36,mix(lid,'#ffffff',.2));disc(lx*r*.5,ly*r*.5-r*.02,r*.13,mix(lid,'#000000',.32))})}
 g.strokeStyle=edge;g.lineWidth=r*.085;g.lineCap='round';g.beginPath();g.moveTo(-r,yu);g.quadraticCurveTo(0,cu,r,yu);g.stroke();
 g.restore();
 for(let i=0;i<nl;i++){const sp=min(.34,.09*nl),t=nl>1?lerp(.5-sp,.5+sp,i/(nl-1)):.5,u=1-t,bx=(-u*u+t*t)*r,by=(u*u+t*t)*yu+2*u*t*cu,yy=max(by,-sqrt(max(0,r*r-bx*bx))),L=r*.24;
  line(bx,yy,bx+(t-.5)*L*1.3,yy+lerp(L,-L*1.05,sm(o)),r*.075,lash)}
 g.restore()}
function sheep(x,y,s,w,air){g.save();g.translate(x,y);g.scale(s,s);const l=air?1.6:0;
 [[-3,-1],[-1.300,1],[1.500,-1],[3.200,1]].forEach(([a,b])=>line(a,-3,a+(air?b*-1.800+a*.3:sin(w)*b*1.100),0+l*.2,1,'#2b1c3a'));
 [[-4,-6,2.700],[-2,-8,3],[1.200,-8.200,3],[3.500,-6.200,2.600],[0,-5,3.400],[-3,-4.500,2.300],[2.800,-4.500,2.300]].forEach(a=>disc(...a,CREAM));
 g.fillStyle='#2b1c3a';g.beginPath();g.ellipse(6.200,-7.600,2.100,2.700,.5,0,TAU);g.fill();g.beginPath();g.ellipse(4.700,-9.300,1.500,.7,-.5,0,TAU);g.fill();disc(6.700,-8.200,.5,CREAM);g.restore()}
function shape(k,x,y,r,c,rot=0,mirror=null){g.save();g.translate(x,y);if(mirror!==null){g.rotate(mirror);g.scale(1,-1);g.rotate(-mirror)}g.rotate(rot);
 const ng=(n,R=r,o=-PI/2)=>[...Array(n)].map((_,i)=>[R*cos(o+i*TAU/n),R*sin(o+i*TAU/n)]);
 g.lineJoin='round';g.fillStyle=g.strokeStyle=c;g.lineWidth=r*.3;g.beginPath();
 if(k=='circle')g.arc(0,0,r,0,TAU);else if(k=='half'){g.arc(0,0,r*1.05,PI/2,-PI/2);g.closePath()}
 else{const p=k=='square'?ng(4,r*1.15,-PI/4):k=='tri'?ng(3,r*1.1):k=='hexa'?ng(6,r*.98):ng(10).map((q,i)=>i%2?[q[0]*.5,q[1]*.5]:[q[0]*1.05,q[1]*1.05]);p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.stroke()}
 g.fill();g.restore()}
const sun=(x,y,r,c)=>{for(let i=0;i<10;i++){const a=i*TAU/10+T*.15;line(x+cos(a)*r*1.35,y+sin(a)*r*1.35,x+cos(a)*r*1.7,y+sin(a)*r*1.7,r*.2,c)}disc(x,y,r,c)};
const moon=(x,y,r,c,bg)=>{disc(x,y,r,c);disc(x+r*.45,y-r*.25,r*.82,bg)};

/* ---------- sound ---------- */
let ac=null,mute=false;
function note(f,d=.25,v=.14,type='sine',at=0,to=f){if(mute||!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to!==f)o.frequency.exponentialRampToValueAtTime(to,t+d);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(v,t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d+.02)}
const scale=i=>196*2**([0,2,4,7,9][((i%5)+5)%5]/12+Math.floor(i/5));
const good=(i=0)=>note(scale(i+4),.4,.15,'triangle'),bad=()=>note(150,.28,.16,'sine',0,70),tick=()=>note(700,.05,.07,'triangle'),chord=()=>[0,2,3,5,7].forEach((i,k)=>note(scale(i+5),.7,.11,'triangle',k*.075)),plip=()=>note(620+random()*260,.09,.045,'sine',0,1100),fizz=()=>note(900,.22,.05,'sawtooth',0,120);

/* ---------- games and saved progress ---------- */
const GAMES=[];let GM,PAL,N,P,save;
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return{}}};
const store=()=>{try{GAMES.forEach(a=>localStorage.setItem(a.key,JSON.stringify({max:a.save.max,cur:a.save.cur,mute,h:a.save.h})));localStorage.setItem('half-asleep-game',GM.id)}catch(e){}};
/* <html data-game="plant"> (or eye, candle) ships that game on its own */
const ONLY=document.documentElement.dataset.game;
function register(a){if(ONLY&&ONLY!==a.id)return;const s=read(a.key);a.save={max:+s.max||0,cur:+s.cur||0,h:s.h&&typeof s.h=='object'?s.h:{}};GAMES.push(a)}
const use=a=>{GM=a;PAL=a.pal;N=PAL.length;save=a.save};
const pal=n=>{const a=PAL[n];return{bg:a[0],sh:a[1],ink:a[2],acc:a[3],iris:a[4]}};

/* ---------- state ---------- */
let n=0,lv={},mode='play',wt=0,fake=false,held=false,paused=false,guide=null,moves=0,lastMove=null,fade=0,T=0,last=0,menuFrom=null;
const E={},ptr={x:50,y:60,d:false,seen:-9};
const nextBg=()=>n<0||n>=N-1?GM.menu.bg:PAL[n+1][0];
function theme(){document.documentElement.style.setProperty('--ink',P.ink);document.body.style.background=P.bg;document.title=GM.title;$('share').hidden=n>=0;$('again').hidden=$('bulb').hidden=n<0}
function load(i){if(guide)guide=guide.n==i?newGuide():null;showGuide();closeSheet();n=i;P=i<0?{...GM.menu}:pal(i);
 for(const k in E)delete E[k];Object.assign(E,{x:50,y:50,r:20,o:0,t:0,k:0,lx:0,ly:0,rot:0,ps:1,blank:0,blink:0},GM.start);
 mode='play';fade=1;wt=0;fake=false;ptr.d=false;lv=i<0?MENU():GM.levels[i]();if(i>=0)save.cur=i;store();theme()}
/* win(true) plays the win but leads back to the same level */
function win(f=false){if(mode!=='play')return;mode='win';wt=0;fake=f;E.t=1;ptr.d=false;chord();if(!f){save.max=max(save.max,n+1);save.cur=min(n+1,N-1);store();/* a hook for ads or statistics */dispatchEvent(new CustomEvent('level-solved',{detail:{game:GM.id,level:n+1}}))}}

/* ---------- shared pieces ---------- */
function cord(x,y,len,fn){let p=0,held=false,latch=false,off=0;return{hit:q=>near(q,x,y+len+p,10),down(q){held=true;off=q.y-p},
 move(q){if(held){p=cl(q.y-off,0,17);if(p>11&&!latch){latch=true;tick();fn()}}},up(){held=false},get held(){return held},
 step(dt){if(!held)p*=exp(-dt*12);if(p<4)latch=false},draw(){line(x,y,x,y+len+p,.7,P.ink);disc(x,y+len+p,3.2,P.acc);disc(x-.9,y+len+p-1,.8,'rgba(255,255,255,.6)')}}}
function lamp(x,y,s,lit){line(x,VT,x,y,.8,P.ink);disc(x,y+13*s,4.200*s,lit?'#fff3b8':mix(P.ink,P.bg,.55));poly([[x-6*s,y],[x+6*s,y],[x+14*s,y+13*s],[x-14*s,y+13*s]],P.acc);poly([[x+2*s,y],[x+6*s,y],[x+14*s,y+13*s],[x+6*s,y+13*s]],'rgba(0,0,0,.12)')}
function flock(gy,fx,hf,hop){const a=[];for(let p=fx-16;p>VL-14;p-=26)a.push({x:p,y:0,j:0,w:p});const f={stopped:0,
 step(dt){if(!a.length||a[a.length-1].x>VL+14)a.push({x:VL-12,y:0,j:0,w:0});let held=false,st=0;
  a.forEach((s,i)=>{const p=a[i-1];let go=true;
   if(!s.j){if(s.x>=fx-14&&s.x<fx){if(hf()>17){go=false;held=true;s.x=fx-14}else if(go){s.j=1;note(330,.16,.05,'sine',0,520)}}
    if(!s.j&&p&&p.x-s.x<14.500&&p.x<fx+13)go=false}
   if(go){s.x+=17*dt*(s.j?1.5:1);s.w+=dt*9}else if(held)st++;
   if(s.j){const k=(s.x-fx+14)/28;if(k>=1){s.j=0;s.y=0;hop()}else s.y=sin(k*PI)*23}else s.y=go?0:max(0,sin(T*7+i))*1.200});
  while(a.length&&a[0].x>VR+14)a.shift();f.stopped=st},
 draw(){a.forEach(s=>sheep(s.x,gy-s.y,1.050,s.w,s.j))}};return f}
function fence(x,gy,h){const c=P.ink;for(let y=gy-h+3;y<gy-1;y+=6)line(x-7,y,x+7,y,1.800,c);line(x-7,gy,x-7,gy-h,2.600,c);line(x+7,gy,x+7,gy-h,2.600,c);disc(x-7,gy-h-1,2.500,P.acc);disc(x+7,gy-h-1,2.500,P.acc)}


/* ---------- level select: the three heroes on top, their levels below ---------- */
const MENU=()=>{const cols=8,pos=i=>({x:50+(i%cols-3.5)*12.2,y:38+(i/cols|0)*17.500}),tab=i=>({x:50+(i-(GAMES.length-1)/2)*26,y:9});
 return{own:1,noBack:1,back(){stars(.6);const c=tab(GAMES.indexOf(GM));if(GAMES.length>1)disc(c.x,c.y,11.500,mix(P.bg,P.sh,.75));line(VL+6,24.500,VR-6,24.500,.35,mix(P.bg,P.ink,.25))},
 draw(){GAMES.forEach((a,i)=>{const q=tab(i);dim(a===GM?1:.75,()=>a.icon(q.x,q.y,a.save.max>=a.pal.length))});
  for(let i=0;i<N;i++){const q=pos(i),open=i<save.max,cur=i==save.max;dim(open||cur?1:.32,()=>GM.mini(i,q.x,q.y,5,open?1:cur?.35+.12*sin(T*2):0,open||cur))}},
 down(p){for(let i=0;i<GAMES.length;i++){const q=tab(i);if(near(p,q.x,q.y,12)&&GAMES[i]!==GM){use(GAMES[i]);menuFrom=null;tick();load(-1);return}}
  for(let i=0;i<N;i++){const q=pos(i);if(abs(p.x-q.x)<6.1&&abs(p.y-q.y)<8.700){if(i<=save.max){tick();load(i)}else bad();return}}}}};
/* one step per swipe, or an arrow key */
const swiper=go=>{let o=null;return{down(p){o={...p}},move(p){if(!o)return;const x=p.x-o.x,y=p.y-o.y;if(max(abs(x),abs(y))>7.500){go(abs(x)>abs(y)?(x>0?0:2):(y>0?1:3));o=null}},up(){o=null},key:go}};
const D4=[[1,0],[0,1],[-1,0],[0,-1]];
/* a palette from one hue: background, shade, objects, accent, hero colour */
const hsl=(h,s,l)=>{s/=100;l/=100;const f=n=>{const k=(n+h/30)%12,a=s*min(l,1-l);return Math.round(255*(l-a*max(-1,min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const hue=(h,s,l,acc,iris)=>[hsl(h,s,l),hsl(h,min(100,s+3),l>30?l-10:l+11),l>56?hsl(h,48,15):hsl(h,70,94),acc,iris];
seed=42;const STAR=[...Array(60)].map(()=>[rnd(),rnd(),rnd()]);
function stars(a){STAR.forEach((s,i)=>dim(a*(.25+.55*s[2])*(RM?1:.75+.25*sin(T*(1+s[2])+i)),()=>disc(lerp(VL,VR,s[0]),lerp(VT,VB,s[1]),.25+s[2]*.45,P.ink)))}

/* ---------- level marker row ---------- */
const pipGap=()=>min(17,(W-40)/N);function pipPos(i){return{x:(W/2+(i-(N-1)/2)*pipGap()-ox)/S,y:(H-22-sab-oy)/S}}
function marker(x,y,r){disc(x,y,r,P.iris);disc(x,y,r*.5,nextBg())}
function pips(){for(let i=0;i<N;i++){const q=pipPos(i);if(i==n){if(!lv.hidePip)marker(q.x,q.y,5.200/S)}else dim(i<save.max?.8:.28,()=>disc(q.x,q.y,min(2.400,pipGap()*.24)/S,P.ink))}}

/* ---------- main loop ---------- */
function update(dt){T+=dt;fade=max(0,fade-dt*(RM?9:2.600));if(mode=='play')lv.step&&lv.step(dt);E.t=cl(E.t);
 E.o+=(E.t-E.o)*min(1,dt*(mode=='win'?12:9));E.k*=exp(-dt*8);
 const far=T-ptr.seen>3,tx=far?sin(T*.7)*.6:(ptr.x-E.x)/38,ty=far?sin(T*.5+1)*.3:(ptr.y-E.y)/38,m=max(1,hypot(tx,ty));
 if(mode=='win'&&wt>.55){E.lx*=exp(-dt*11);E.ly*=exp(-dt*11)}else if(!lv.own){E.lx+=(tx/m-E.lx)*min(1,dt*8);E.ly+=(ty/m-E.ly)*min(1,dt*8)}
 if(mode=='win'){wt+=dt;E.blink=wt>.5&&wt<.72?sin((wt-.5)/.22*PI):0;if(wt>(RM?1.100:1.850)&&!held){const next=()=>{held=paused=false;if(fake)load(n);else load(n+1<N?n+1:-1)};
   /* the Android app may show an ad here, between two levels */
   if(!fake&&self.Ads&&Ads.due()){held=paused=true;hush(1);Ads.between().finally(()=>{hush(0);next()})}else next()}}
 if(mode=='sleep'){wt+=dt;if(wt>4.800)load(n+1)}}
const wash=c=>{g.fillStyle=c;g.fillRect(VL-1,VT-1,VR-VL+2,VB-VT+2)};
function draw(){stage();const bg=lv.bg?lv.bg():P.bg;wash(bg);
 if(!lv.noBack)GM.backdrop();lv.back&&lv.back();
 const br=E.o<.25&&!RM?1+.014*sin(T*1.900):1,e={...E,o:cl(E.o)*(1-E.blink*.97*(GM.id=='eye')),r:E.r*br*(1-.09*E.k)};
 if(!lv.own)GM.hero(e);lv.draw&&lv.draw();if(lv.own&&n>=0&&mode!='play'&&!lv.noHero)GM.hero(e);
 if(n>=0&&GM.over)GM.over();
 if(n>=0){if(lv.pips)lv.pips();else pips()}
 if(guide&&mode=='play')drawGuide();
 if(mode=='win'&&wt>1.050&&!RM){const c=GM.core(E),k=cl((wt-1.050)/.75),R=hypot(max(c.x-VL,VR-c.x),max(c.y-VT,VB-c.y))+4;disc(c.x,c.y,lerp(c.r,R,k*k*k),E.pup||nextBg())}
 if(mode=='sleep'&&wt>3.600)dim((wt-3.600)/1.100,()=>wash(nextBg()));
 if(fade>0)dim(fade,()=>wash(bg))}
function frame(t){const dt=min(.05,max(0,(t-last)/1000));last=t;if(!self.HOLD){if(!paused)update(dt);draw()}requestAnimationFrame(frame)}

/* ---------- input ---------- */
let mt=0;const at=e=>{ptr.x=(e.clientX-ox)/S;ptr.y=(e.clientY-oy)/S;ptr.seen=T;return{x:ptr.x,y:ptr.y}};
cv.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;e.preventDefault();try{if(!ac)ac=new(self.AudioContext||self.webkitAudioContext)();if(ac.state=='suspended')ac.resume().catch(()=>{})}catch(_){}
 const p=at(e);ptr.d=true;mt=performance.now();try{cv.setPointerCapture(e.pointerId)}catch(_){}if(mode=='play'){lv.down&&lv.down(p);guide&&guideDown(p)}});
cv.addEventListener('pointermove',e=>{if(!e.isPrimary)return;const p=at(e);if(ptr.d&&mode=='play'&&lv.move){const q=performance.now();lv.move(p,max(.004,(q-mt)/1000));mt=q}});
for(const k of['pointerup','pointercancel'])cv.addEventListener(k,e=>{if(!e.isPrimary)return;const p=at(e);if(ac&&ac.state=='suspended')ac.resume().catch(()=>{});if(ptr.d&&mode=='play'){lv.up&&lv.up(p);guide&&guideUp(p)}ptr.d=false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
const showSound=()=>$('sound').setAttribute('aria-pressed',!mute);
$('sound').onclick=()=>{mute=!mute;store();showSound();tick()};
$('again').onclick=()=>n>=0&&mode=='play'&&load(n);
$('levels').onclick=()=>{if(n>=0){if(mode=='play'){menuFrom=n;load(-1)}}else load(menuFrom??min(save.max,N-1))};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;if(e.key=='r')$('again').click();if(e.key=='m')$('sound').click();if(e.key=='h')$('bulb').click();if(e.key=='Escape')$('sheet').hidden?$('levels').click():closeSheet();
 const d=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(e.key);if(d>=0&&mode=='play'&&lv.key){e.preventDefault();lv.key(d)}});
addEventListener('resize',fit);
const jump=()=>{const m=/^#([a-z]+)-(\d+)$/.exec(location.hash),a=m&&GAMES.find(a=>a.hash==m[1]);if(!a)return false;use(a);const i=cl(m[2]-1,0,N-1);save.max=max(save.max,i);menuFrom=null;load(i);return true};
addEventListener('hashchange',jump);

/* ---------- hints ----------
   HINTS[game][level] = [nudge, solution, guide]. A guide is a list of moves:
     [x,y] tap   [x,y,X,Y] drag   [[x,y],[x,y],...] trace
     'R' 'D' 'L' 'U' swipe   '+' '-' '2' turn the room right, left, half way
   On the web hints are free. In the Android app Ads (ads.js) unlocks them. */
const did=d=>{moves++;lastMove=d},hush=q=>{try{ac&&(q?ac.suspend():ac.resume())}catch(e){}};
const hintOf=()=>(self.HINTS&&HINTS[GM.id]&&HINTS[GM.id][n])||[];
const DIRS={R:0,D:1,L:2,U:3,'+':'r1','2':'r2','-':'r3'};
const newGuide=()=>({n:guide?guide.n:n,s:(guide&&guide.s)||hintOf()[2],i:0,m:moves,t:0,a:false,off:false});
const showGuide=()=>$('again').classList.toggle('pulse',!!(guide&&guide.off));
const nextStep=()=>{if(guide.i<guide.s.length-1){guide.i++;guide.t=0}else if(typeof guide.s.at(-1)[0]!='object')guide.end=true};
function guideDown(p){if(guide.end)return;const s=guide.s[guide.i];guide.a=false;if(typeof s=='string')return;if(typeof s[0]=='number'&&s.length==2){if(near(p,s[0],s[1],10))nextStep();return}const a=typeof s[0]=='number'?s:s[0];guide.a=near(p,a[0],a[1],16)}
function guideUp(p){if(guide.end)return;const s=guide.s[guide.i];if(!guide.a||typeof s=='string')return;guide.a=false;const b=typeof s[0]=='number'?[s[2],s[3]]:s.at(-1);if(near(p,b[0],b[1],15))nextStep()}
function drawGuide(){const G=guide,s=G.s[G.i];if(G.end)return;G.t+=1/60;if(G.m!=moves){G.m=moves;if(!G.off){if(typeof s=='string'&&lastMove===DIRS[s])nextStep();else{G.off=true;showGuide()}}}if(G.off)return;
 const W='#ffffff',K='rgba(20,10,35,.75)',tip=(x,y,a=1)=>dim(a,()=>{disc(x,y,4.600,K);disc(x,y,3.700,W);disc(x,y,1.500,K)}),dash=q=>{g.lineCap=g.lineJoin='round';[[2.200,K],[1.100,W]].forEach(([w,c])=>{g.strokeStyle=c;g.lineWidth=w;g.setLineDash([.1,3.200]);g.beginPath();q.forEach(p=>g.lineTo(p[0],p[1]));g.stroke()});g.setLineDash([])},head=(x,y,a)=>{[[3.600,K],[2,W]].forEach(([w,c])=>{line(x,y,x-cos(a-.7)*6,y-sin(a-.7)*6,w,c);line(x,y,x-cos(a+.7)*6,y-sin(a+.7)*6,w,c)})};
 if(typeof s=='string'){const k=sm(((G.t*.8)%1)*1.250),f=1-sm(((G.t*.8)%1-.8)*5);if('RDLU'.includes(s)){const[x,y]=D4[DIRS[s]];dim(f,()=>{dash([[50-x*20,60-y*20],[50+x*20,60+y*20]]);head(50+x*24,60+y*24,atan2(y,x));tip(lerp(50-x*20,50+x*20,k),lerp(60-y*20,60+y*20,k))})}
   else{const d=s=='-'?-1:1,sp=s=='2'?PI:PI/2,a0=-PI/2-d*sp/2,q=[];for(let i=0;i<=20;i++)q.push([50+42*cos(a0+d*sp*i/20),60+42*sin(a0+d*sp*i/20)]);dim(f,()=>{dash(q);const a=a0+d*sp;head(50+42*cos(a),60+42*sin(a),a+d*PI/2);tip(50+42*cos(a0+d*sp*k),60+42*sin(a0+d*sp*k))})}return}
 if(typeof s[0]=='number'&&s.length==2){const r=8+sin(G.t*6)*1.200;ringAt(s[0],s[1],r,3,K);ringAt(s[0],s[1],r,1.500,W);let c=1;while(G.s[G.i+c]&&G.s[G.i+c][0]===s[0]&&G.s[G.i+c][1]===s[1])c++;for(let i=1;i<c;i++){const x=s[0]+(i-c/2)*4;disc(x,s[1]-r-4,1.700,K);disc(x,s[1]-r-4,1.100,W)}return}
 const q=typeof s[0]=='number'?[[s[0],s[1]],[s[2],s[3]]]:s;let L=0;const D=q.map((p,i)=>i?L+=hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]):0),v=(G.t%(L/38+.7))*38,m=min(v,L),i=max(1,D.findIndex(d=>d>=m)),k=(m-D[i-1])/((D[i]-D[i-1])||1);dash(q);if(!ptr.d)ringAt(q[0][0],q[0][1],7+sin(G.t*6),1.500,W);tip(lerp(q[i-1][0],q[i][0],k),lerp(q[i-1][1],q[i][1],k),.95)}
/* the panel. It pauses the game while it is open. */
let busy=false;
function closeSheet(){if($('sheet').hidden)return;$('sheet').hidden=true;if(!held)paused=false}
function sheet(msg){const h=hintOf(),l=GM.save.h[n]||0,ads=self.Ads,b=$('more');$('hintText').textContent=msg||(l>1?h[1]:l?h[0]:'Stuck on this one?');b.hidden=l>1&&!h[2];b.disabled=busy;
 b.textContent=busy?'Loading the ad…':l>1?'Show me the moves':(ads?'Watch an ad for the ':'Show the ')+(l?'solution':'hint');b.title=l>1?'Starts the level again':'';$('adChoices').hidden=!(ads&&ads.privacy);$('sheet').hidden=false;paused=true}
function unlock(){GM.save.h[n]=min(2,(GM.save.h[n]||0)+1);store()}
$('bulb').onclick=()=>{if(n<0||mode!='play'||held)return;if(!$('sheet').hidden)return closeSheet();if(!self.Ads&&!GM.save.h[n])unlock();sheet();$('more').hidden?$('shut').focus():$('more').focus()};
$('shut').onclick=closeSheet;$('adChoices').onclick=()=>self.Ads&&Ads.choices();
$('more').onclick=async()=>{const at0=n,g0=GM;if((GM.save.h[n]||0)>1){closeSheet();guide=null;guide=newGuide();load(n);return}
 if(!self.Ads){unlock();return sheet()}
 busy=true;sheet();hush(1);const r=await Ads.reward().catch(()=>'none');hush(0);busy=false;if(n!=at0||GM!==g0)return;
 if(r=='skipped')return sheet('The ad was closed early, so this stays locked. You can try again.');unlock();sheet();if(r=='none')$('hintText').textContent+=' (No ad was available, so this one is free.)'};

/* ---------- start (called once every game file has loaded) ---------- */
function boot(){mute=!!read('half-asleep').mute;let id;try{id=localStorage.getItem('half-asleep-game')}catch(e){}
 fit();showSound();
 const start=d=>{use(GAMES.find(a=>a.id==((d&&d.g)||id))||GAMES[0]);if(!jump()){let c=(d&&d.n)??save.cur;if([9,19,29].includes(c)&&save.max==c+1&&c+1<N)c++;load(cl(c,0,N-1))}requestAnimationFrame(t=>{last=t;frame(t)})};
 self.claude?.hot?.snapshot?.(()=>({g:GM.id,n:n<0?save.cur:n}));
 if(self.claude?.hot?.ready)self.claude.hot.ready(start);else start(self.claude?.hot?.data??{})}
