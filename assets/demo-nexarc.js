NSD.nexarc=function(o){
  var NS=window.NS,st=o.stage,N=NS.net(st),C=[],n0=['desk-1','desk-2','laptop-3','desk-4','web-01','nas-backup','desk-7','laptop-8'],srv=NSD.tile(NS,st,50,13,'<span class="lg">'+NSD.icons.nexarc+'</span>','hubt sm1');
  srv.setAttribute('data-perch','edge');
  n0.forEach(function(n,i){
    var x=[14,38,62,86][i%4],y=i<4?45:80,b=NSD.tile(NS,st,x,y,'<span class="scr"><i></i></span><b>'+n+'</b>','pc','button');b.setAttribute('data-perch','edge');b.setAttribute('data-spare','');
    var c={b:b,n:n,s:NS.$('.scr',b),st:i===1||i===6||i===3?'off':i===4||i===7?'patch':'ok',e:N.edge(srv,b,{sag:.05,every:0})};C.push(c);b.addEventListener('click',function(){act(c);});paint(c);
  });
  function paint(c){c.b.className='tl pc '+c.st;c.s.firstChild.textContent={off:'asleep',patch:'2 patches',ok:'fine',wake:'…'}[c.st];c.e.every=c.st==='off'?0:3.6;c.e.dash=c.st==='off'?5:0;c.b.setAttribute('aria-label',c.n+': '+c.s.textContent);N.touch();}
  function left(k){return C.filter(function(c){return c.st===k;}).length;}
  function tell(){var a=left('off'),p=left('patch');if(!a&&!p){o.say('Eight machines, all awake, all up to date.');NS.Pompon.feel('laugh',2.2);}else o.say((a?a+' asleep. ':'')+(p?p+' waiting for patches.':''));}
  function act(c,pom){
    if(c.st==='wake')return;
    if(c.st==='ok'){NS.Pompon.come(c.b,true);o.say(c.n+' is awake, protected and up to date.');return;}
    var off=c.st==='off';c.st='wake';paint(c);if(!pom)NS.Pompon.come(c.b,true);
    N.send(c.e,{speed:1.5,r:5,done:function(){
      NS.after(off?500:800,function(){c.st=off&&Math.random()<.35?'patch':'ok';paint(c);var q=N.at(c.b);N.burst(q.x,q.y-10,NS.css('--ac',st),10);NS.Pompon.feel('joy',1);if(off)N.send(c.e,{back:true,speed:1.4});tell();});
    }});
    o.say(off?'Wake-on-LAN sent to '+c.n+'.':'Patching '+c.n+', in its maintenance window.');
  }
  function all(k){var l=C.filter(function(c){return c.st===k;});if(!l.length){tell();return;}l.forEach(function(c,i){NS.after(i*260,function(){act(c,i>0);});});}
  NSD.btn(NS,o.box,'Wake them all',function(){all('off');},true);NSD.btn(NS,o.box,'Patch',function(){all('patch');});NSD.btn(NS,o.box,'Good night',function(){C.forEach(function(c){if(Math.random()<.6)c.st='off';paint(c);});if(!left('off')){C[1].st='off';paint(C[1]);}NS.Pompon.feel('sleep',1);tell();});
  o.say('Three machines are asleep. Click one, or drop Pompon on it.');
  return {tick:N.tick,drop:function(x,y){
    var h=null;C.forEach(function(c){var r=c.b.getBoundingClientRect();if(x>r.left-8&&x<r.right+8&&y+30>r.top-20&&y<r.bottom)h=c;});
    if(!h)return false;NS.Pompon.come(h.b,true);act(h,true);return true;
  }};
};
