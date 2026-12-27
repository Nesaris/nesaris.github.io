NSD.vigie=function(o){
  var NS=window.NS,st=o.stage,N=NS.net(st),A=[],on=false,score=62,hit=0,stop=0,nx=.4,R=0,flash=0,red='#E5372C';
  var h=NSD.tile(NS,st,50,54,NSD.ic('home')+'<b>your network</b>','dev core homey');h.setAttribute('data-perch','edge');
  var hud=NS.make('div','hud','<div><em id="v-s">62</em><span>score</span></div><div><em id="v-h">0</em><span>got through</span></div><div><em id="v-b">0</em><span>blocked</span></div>');st.appendChild(hud);
  function show(){NS.$('#v-s').textContent=Math.round(score);NS.$('#v-h').textContent=hit;NS.$('#v-b').textContent=stop;hud.firstChild.className=score<45?'low':score>80?'good':'';}
  function spawn(){var w=N.w(),H=N.h(),a=Math.random()*6.28,L=Math.max(w,H)*.62,c=N.at(h);A.push({x:c.x+Math.cos(a)*L,y:c.y+Math.sin(a)*L*.85,s:46+Math.random()*50,c:c,t:0,ip:[45,141,185,193,80][Math.floor(Math.random()*5)]+'.x.x.'+(2+Math.floor(Math.random()*250))});}
  function kill(i,by){var a=A[i];N.burst(a.x,a.y,by==='me'?red:NS.css('--ac',st),10);A.splice(i,1);stop++;score=Math.min(100,score+(by==='me'?1.5:.8));show();if(by==='me')o.say('Blocked '+a.ip+' by hand. '+(on?'':'Now let the Shield do it.'));}
  N.extra=function(cx,dt,w,H){
    var c=N.at(h),rw=Math.min(w,H)*.27;R=NS.S.calm?(on?rw:0):R+((on?rw:0)-R)*Math.min(1,dt*6);
    var ac=NS.css('--ac',st);
    if(R>2){cx.beginPath();cx.arc(c.x,c.y,R,0,7);cx.globalAlpha=.1+flash*.12;cx.fillStyle=ac;cx.fill();cx.globalAlpha=.9;cx.lineWidth=2.5;cx.strokeStyle=ac;cx.stroke();cx.globalAlpha=1;}
    flash=Math.max(0,flash-dt*3);
    for(var i=A.length-1;i>=0;i--){
      var a=A[i],dx=c.x-a.x,dy=c.y-a.y,d=Math.hypot(dx,dy)||1;a.t+=dt;a.x+=dx/d*a.s*dt;a.y+=dy/d*a.s*dt;
      cx.strokeStyle=red;cx.globalAlpha=.28;cx.lineWidth=2;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(a.x-dx/d*22,a.y-dy/d*22);cx.stroke();cx.globalAlpha=1;
      cx.fillStyle=red;cx.beginPath();cx.arc(a.x,a.y,7,0,7);cx.fill();
      if(R>20&&d<R+4){flash=1;kill(i,'shield');}
      else if(d<40){A.splice(i,1);hit++;score=Math.max(0,score-6);show();NS.dip(h,6);N.burst(c.x,c.y,red,8);NS.Pompon.feel('oh',.9);if(!on)o.say('One got through. Click the red dots, or turn the Shield on.');}
    }
  };
  st.addEventListener('pointerdown',function(e){
    var r=st.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,b=-1,bd=34;
    A.forEach(function(a,i){var d=Math.hypot(a.x-x,a.y-y);if(d<bd){bd=d;b=i;}});if(b>=0){kill(b,'me');NS.Pompon.feel('joy',.8);}
  });
  var sw=NSD.btn(NS,o.box,'Turn the Shield on',function(){
    on=!on;sw.textContent='Turn the Shield '+(on?'off':'on');sw.classList.toggle('p',!on);NS.Pompon.come(h,true);NS.Pompon.feel(on?'laugh':'oh',1.6);
    o.say(on?'The Shield reads the logs of the gateway and blocks by itself.':'Without the Shield, it is up to you.');if(on&&NS.S.calm){score=92;stop=17;show();}N.touch();
  },true);
  o.say('Attacks come in all day. Click them to block them.');show();
  return {tick:function(dt){if(!NS.S.calm&&(nx-=dt)<0&&A.length<14){nx=on?.5:.95;spawn();}N.tick(dt);}};
};
