NSD.proxlab=function(o){
  var NS=window.NS,st=o.stage,A=[],snap=null,bad=false,rew=0;
  st.innerHTML='<div class="vm" data-perch="edge" data-fx=".5"><header><b>gateway</b><span class="stt">running</span></header><div class="desk"></div></div><ol class="tl2" aria-label="Snapshots"><li class="now"><i></i>now</li></ol>';
  var vm=NS.$('.vm',st),dk=NS.$('.desk',st),ol=NS.$('.tl2',st),stt=NS.$('.stt',st);
  [['router','routes'],['shield','firewall'],['globe','dns'],['lock','vpn'],['mail','alerts'],['server','logs']].forEach(function(a,i){
    var e=NS.make('div','ap',NSD.ic(a[0])+'<b>'+a[1]+'</b>');dk.appendChild(e);var hx=.18+(i%3)*.32,hy=i<3?.29:.72;A.push({e:e,hx:hx,hy:hy,x:hx,y:hy,vx:0,vy:0,r:0,vr:0});
  });
  function put(){A.forEach(function(a){a.e.style.left=a.x*100+'%';a.e.style.top=a.y*100+'%';a.e.style.transform='translate(-50%,-50%) rotate('+a.r.toFixed(1)+'deg)';});}
  function state(){return A.map(function(a){return [a.x,a.y,a.r];});}
  function take(){
    if(bad){o.say('Too late, it is already broken.');NS.Pompon.feel('oh',1.4);return;}
    snap=state();NS.$$('li:not(.now)',ol).forEach(function(l){l.remove();});var l=NS.make('li','','<i></i>before-update');ol.insertBefore(l,ol.firstChild);NSD.pop(NS,l);
    vm.classList.add('flash');setTimeout(function(){vm.classList.remove('flash');},260);o.say('Snapshot taken. Now you can let him try anything.');back.disabled=false;
  }
  function smash(){
    if(bad){o.say('He has done enough.');return;}
    NS.Pompon.come(vm,true);
    NS.after(620,function(){
      bad=true;rew=0;vm.classList.add('bad');stt.textContent='broken';NS.dip(vm,12);NS.Pompon.feel('dizzy',1.8);
      A.forEach(function(a){if(NS.S.calm){a.x=.12+Math.random()*.76;a.y=.86;a.r=Math.random()*90-45;}else{a.vx=(Math.random()-.5)*1.1;a.vy=-.6-Math.random()*.9;a.vr=(Math.random()-.5)*500;}});if(NS.S.calm)put();
      o.say(snap?'Everything is on the floor. Roll back.':'Everything is on the floor, and there was no snapshot…');back.disabled=false;back.textContent=snap?'Roll back':'Rebuild by hand';
    });
  }
  function undo(){
    if(!bad){o.say('Nothing to undo yet.');return;}
    var had=!!snap;rew=had?1:.18;vm.classList.remove('bad');stt.textContent=had?'rolling back':'rebuilding';
    if(NS.S.calm){A.forEach(function(a){a.x=a.hx;a.y=a.hy;a.r=0;});put();}
    o.say(had?'Back to before-update, as if nothing had happened.':'Slow, isn’t it? Take a snapshot first next time.');
    NS.after(had?900:4200,function(){bad=false;rew=0;A.forEach(function(a){a.x=a.hx;a.y=a.hy;a.r=0;a.vx=a.vy=a.vr=0;});put();stt.textContent='running';NS.Pompon.feel('laugh',1.6);back.textContent='Roll back';});
  }
  NSD.btn(NS,o.box,'Take a snapshot',take,true);NSD.btn(NS,o.box,'Let Pompon jump on it',smash);var back=NSD.btn(NS,o.box,'Roll back',undo);
  put();o.say('This virtual machine works. Pompon would like to help.');
  return {drop:function(x,y){var r=vm.getBoundingClientRect();if(x<r.left||x>r.right||y+40<r.top||y>r.bottom)return false;smash();return true;},
   tick:function(dt){
    if(NS.S.calm||!bad)return;
    A.forEach(function(a){
      if(rew){var k=Math.min(1,dt*7*rew);a.x+=(a.hx-a.x)*k;a.y+=(a.hy-a.y)*k;a.r+=(0-a.r)*k;return;}
      a.vy+=3.6*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.r+=a.vr*dt;
      if(a.y>.86){a.y=.86;if(Math.abs(a.vy)>.25){a.vy*=-.42;a.vx*=.7;a.vr*=.5;}else{a.vy=a.vx=a.vr=0;}}
      if(a.x<.09){a.x=.09;a.vx=Math.abs(a.vx)*.6;}if(a.x>.91){a.x=.91;a.vx=-Math.abs(a.vx)*.6;}
    });put();
  }};
};
