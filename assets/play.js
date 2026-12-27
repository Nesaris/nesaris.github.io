/* ---------- /play/ : Pompon carries packets from tool to tool ---------- */
(function(){'use strict';
var D=document,W=window,box=D.querySelector('.game');if(!box||!W.NS)return;
var NS=W.NS,S=NS.S,cv=box.querySelector('canvas'),cx=cv.getContext('2d'),msg=box.querySelector('.gm'),go=box.querySelector('.gb'),sc=box.querySelector('.gs'),bs=box.querySelector('.gt');
var w=0,h=0,dpr=1,IM={},IC=[],best=0,st='idle',t=0,sp=0,dist=0,n=0,P={y:0,v:0,on:true,q:0,qv:0,rot:0,mood:'idle',mt:0},O=[],K=[],B=[],nextO=0,nextK=0,hold=0,shake=0,lastS=-1;
try{best=+localStorage.getItem('best')||0;}catch(e){}
Object.keys(NS.POM).forEach(function(k){IM[k]=new Image();IM[k].src=NS.POM[k];});
W.NSD.order.forEach(function(id){var i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(W.NSD.icons[id].replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" color="#fff"').replace(/currentColor/g,'#fff'));IC.push({id:id,im:i,c:W.NSD.col[id]});});
function size(){var r=cv.getBoundingClientRect();dpr=Math.min(2,W.devicePixelRatio||1);w=r.width;h=r.height;cv.width=w*dpr;cv.height=h*dpr;}
W.addEventListener('resize',function(){size();if(st!=='run')draw(0);});
var R=34;
function ground(){return h-92;}
function px(){return Math.min(w*.2,190);}
function mood(m,s){P.mood=m;P.mt=s;}
function reset(){O=[];K=[];B=[];dist=0;sp=310;n=0;nextO=1.4;nextK=.5;P.y=0;P.v=0;P.on=true;P.rot=0;IC.at=0;mood('joy',1);}
function start(){reset();st='run';box.classList.add('run');msg.textContent='';go.blur();cv.focus({preventScroll:true});}
function over(){
  st='over';shake=1;mood('dizzy',99);P.v=-420;P.on=false;box.classList.remove('run');
  var rec=n>best;if(rec){best=n;try{localStorage.setItem('best',best);}catch(e){}}
  msg.textContent=(n===1?'1 packet delivered.':n+' packets delivered.')+(rec&&n?' Your best so far.':'');go.textContent='Again';bs.textContent=best?'Best '+best:'';
}
function jump(){if(st!=='run'){start();return;}if(P.on){P.v=-690;P.on=false;P.qv=-5;hold=.2;}else if(P.air2){P.v=-560;P.air2=false;P.qv=-4;burst(px(),ground()+P.y,NS.css('--dot'),6);}}
function burst(x,y,c,k){for(var i=0;i<k;i++){var a=Math.random()*6.28,v=50+Math.random()*160;B.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,l:.6,c:c});}}
var keys={};
W.addEventListener('keydown',function(e){if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;if(e.key===' '||e.key==='ArrowUp'){if(e.target.closest&&e.target.closest('a,button')&&e.key===' ')return;e.preventDefault();if(!e.repeat&&(st!=='over'||t>overT+.4))jump();keys.up=true;}});
W.addEventListener('keyup',function(e){if(e.key===' '||e.key==='ArrowUp')keys.up=false;});
cv.addEventListener('pointerdown',function(e){e.preventDefault();if(st!=='over'||t>overT+.4)jump();keys.up=true;});
W.addEventListener('pointerup',function(){keys.up=false;});W.addEventListener('blur',function(){keys.up=false;});
go.addEventListener('click',start);
var overT=0;
function rr(x,y,a,b,r){cx.beginPath();if(cx.roundRect)cx.roundRect(x,y,a,b,r);else cx.rect(x,y,a,b);cx.fill();}
function step(dt){
  t+=dt;P.mt-=dt;if(P.mt<0&&st==='run')P.mood='idle';
  P.qv+=(-P.q*190-P.qv*13)*dt;P.q+=P.qv*dt;shake=Math.max(0,shake-dt*3);
  B=B.filter(function(b){b.l-=dt;b.vy+=500*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;return b.l>0;});
  if(st==='over'){P.v+=1900*dt;P.y=Math.min(P.y+P.v*dt,0);if(P.y===0&&P.v>0){P.v=0;}return;}
  if(st!=='run')return;
  sp=Math.min(720,sp+7.5*dt);dist+=sp*dt;
  if(!P.on){if(hold>0&&keys.up){hold-=dt;P.v-=900*dt;}P.v+=1950*dt;P.y+=P.v*dt;if(P.y>=0){P.y=0;P.on=true;P.qv=Math.min(9,P.v/85);P.v=0;}}
  if(P.on)P.air2=true;
  if((nextO-=dt)<0){var k=dist>5200&&Math.random()<.35?2:1,f=dist>3600&&Math.random()<.24;O.push({x:w+40,w:f?34:20+k*20,h:f?26:28+Math.random()*(k===1?26:14),f:f?-(94+Math.random()*34):0,k:k});nextO=(.85+Math.random()*.95)*(330/sp+.42);}
  if((nextK-=dt)<0){var hi=Math.random()<.5,m=2+Math.floor(Math.random()*4);for(var i=0;i<m;i++)K.push({x:w+30+i*42,y:-(hi?112+Math.sin(i/(m-1||1)*3.14)*38:34)});nextK=1+Math.random()*1.5;}
  var X=px(),Y=P.y-R;
  O.forEach(function(o){o.x-=sp*dt;var cxx=Math.max(o.x,Math.min(X,o.x+o.w)),top=o.f?o.f-o.h:-o.h,bot=o.f||0,cy=Math.max(top,Math.min(Y,bot));if(st==='run'&&Math.hypot(X-cxx,Y-cy)<R*.74){burst(X,ground()+Y,'#E5372C',18);overT=t;over();}});
  O=O.filter(function(o){return o.x>-90;});
  K=K.filter(function(k){k.x-=sp*dt;if(Math.hypot(X-k.x,Y-k.y)<R+11){n++;burst(k.x,ground()+k.y,NS.css('--dot'),5);P.qv-=1.4;mood(n%10===0?'laugh':'joy',.7);return false;}return k.x>-20;});
}
function draw(){
  var dark=D.documentElement.getAttribute('data-theme')==='dark',g=ground(),ink=NS.css('--ink'),dot=NS.css('--dot'),X=px();
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h);
  if(shake>0&&!S.calm)cx.translate(Math.sin(t*70)*7*shake,Math.cos(t*61)*5*shake);
  /* the tools go by behind him, joined by their cable */
  var gap=330,off=(dist*.42)%gap,f=Math.floor(dist*.42/gap),q=[];
  for(var i=-1;i<w/gap+2;i++){var ii=((f+i)%IC.length+IC.length)%IC.length,x=i*gap-off+gap*.55,y=g-190-((ii*53)%80);q.push([x,y,IC[ii]]);}
  cx.strokeStyle=NS.css('--wire');cx.lineWidth=2;cx.globalAlpha=.8;
  for(i=0;i<q.length-1;i++){cx.beginPath();cx.moveTo(q[i][0],q[i][1]);cx.quadraticCurveTo((q[i][0]+q[i+1][0])/2,Math.max(q[i][1],q[i+1][1])+60,q[i+1][0],q[i+1][1]);cx.stroke();}
  q.forEach(function(a){cx.globalAlpha=dark?.5:.34;cx.fillStyle=a[2].c;rr(a[0]-32,a[1]-32,64,64,19);cx.globalAlpha=dark?.8:.95;if(a[2].im.complete&&a[2].im.naturalWidth)cx.drawImage(a[2].im,a[0]-17,a[1]-17,34,34);});
  cx.globalAlpha=1;
  /* the cable he runs on */
  cx.strokeStyle=ink;cx.lineWidth=7;cx.lineCap='round';cx.beginPath();for(x=-10;x<=w+10;x+=14){var d=Math.abs(x-X),dip=P.on?Math.max(0,1-d/150)*7:0,yy=g+3+Math.sin((x+dist)*.012)*2+dip;if(x<0)cx.moveTo(x,yy);else cx.lineTo(x,yy);}cx.stroke();
  cx.fillStyle=ink;for(x=-(dist%150);x<w+40;x+=150){cx.globalAlpha=.9;rr(x-5,g-2,10,12,3);}cx.globalAlpha=1;
  cx.fillStyle=dot;K.forEach(function(k){var b=Math.sin(t*6+k.x*.02)*3;rr(k.x-8,g+k.y-8+b,16,16,4.5);});
  O.forEach(function(o){cx.fillStyle='#E5372C';var top=g+(o.f||0)-o.h;if(o.k===2){rr(o.x,top,o.w*.48,o.h,7);rr(o.x+o.w*.52,top+8,o.w*.48,o.h-8,7);}else rr(o.x,top,o.w,o.h,8);
    cx.fillStyle='#fff';var ey=top+Math.min(11,o.h*.4);cx.beginPath();cx.arc(o.x+o.w*.3,ey,3.4,0,7);cx.arc(o.x+o.w*.3+10,ey,3.4,0,7);cx.fill();});
  /* him */
  var im=IM[P.mood]&&IM[P.mood].complete?IM[P.mood]:IM.idle,s=R*3.35,run=st==='run'&&P.on?Math.abs(Math.sin(dist*.028)):0,qq=Math.max(-.32,Math.min(.32,P.q));
  cx.save();cx.translate(X,g+P.y+(P.on?6:0)-run*7);cx.fillStyle='rgba(120,40,60,.22)';cx.beginPath();cx.ellipse(0,-P.y+run*7+1,R*Math.max(.35,1+P.y/300),5,0,0,7);cx.fill();
  cx.rotate(st==='run'?(P.on?Math.sin(dist*.028)*.07:Math.max(-.25,Math.min(.3,P.v/2400))):0);cx.scale(1+qq*.5,1-qq);
  if(im&&im.naturalWidth)cx.drawImage(im,-s/2,-s*.795,s,s);cx.restore();
  B.forEach(function(b){cx.globalAlpha=Math.min(1,b.l*3);cx.fillStyle=b.c;cx.fillRect(b.x-3,b.y-3,6,6);});cx.globalAlpha=1;
  if(n!==lastS){lastS=n;sc.textContent=n;}
}
size();reset();n=0;st='idle';mood('idle',0);bs.textContent=best?'Best '+best:'';
IM.idle.onload=function(){draw();};draw();
NS.live(cv,function(dt){if(D.hidden)return;var k=Math.min(.034,dt);step(k);draw();});
W.__game={s:function(){return {st:st,n:n,sp:sp,O:O.map(function(o){return [o.x,o.w,o.f];}),y:P.y,x:px()};},jump:jump};
})();
