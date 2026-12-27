NSD.hub=function(o){
  var NS=window.NS,st=o.stage,N=NS.net(st),done={},busy=false,I=NSD.icons;
  var hub=NSD.tile(NS,st,50,52,'<span class="lg">'+I.hub+'</span>','hubt'),pl=[['relay','Relay',18,24],['mapmylan','MapMyLAN',17,76],['vigie','Vigie',50,14],['nexarc','NexArc',82,24],['muxai','MuxAI',83,76]],T={};
  hub.setAttribute('data-perch','edge');
  pl.forEach(function(p){
    var b=NSD.tile(NS,st,p[2],p[3],'<span class="lg" style="background:'+NSD.col[p[0]]+'">'+I[p[0]]+'</span><b>'+p[1]+'</b><i class="st">Install</i>','app off','button');
    T[p[0]]=b;b.addEventListener('click',function(){put(p[0],p[1]);});
  });
  var log=NS.make('p','mono term','');st.appendChild(log);
  function line(t){log.textContent=t;}
  line('hub is ready');
  function put(id,name){
    var b=T[id];
    if(done[id]){NS.Pompon.come(NS.$('.lg',b),true);N.send(done[id],{speed:1.2});o.say(name+' is already running.');return;}
    if(busy)return;
    if(id==='vigie'&&!done.mapmylan){o.say('Vigie is built on MapMyLAN. Install that one first.');NS.Pompon.feel('oh',1.4);NS.dip(b,6);NS.dip(T.mapmylan,10);return;}
    busy=true;b.classList.add('go1');NS.Pompon.come(hub,true);
    var e=N.edge(hub,NS.$('.lg',b),{grow:0,every:0,sag:.12}),steps=['cloning Nesaris/'+name,'creating its account and token','starting '+name],i=0;
    (function next(){
      if(i<steps.length){line(steps[i]);NS.$('.st',b).textContent=[25,60,90][i]+' %';b.style.setProperty('--pc',[25,60,90][i]);if(i===1)N.touch();for(var k=0;k<4;k++)setTimeout(function(){N.send(e,{speed:1.5,r:3});},k*110);i++;NS.after(520,next);return;}
      done[id]=e;e.every=2.2;e.both=true;busy=false;b.classList.remove('off','go1');b.classList.add('ok');NS.$('.st',b).textContent='Running';line(name.toLowerCase()+' is running');
      var c=N.at(NS.$('.lg',b));N.burst(c.x,c.y,NSD.col[id],14);NS.$('.lg',b).setAttribute('data-perch','edge');NS.Pompon.come(NS.$('.lg',b),true);NS.Pompon.feel('joy',1.6);
      var n=Object.keys(done).length;
      if(done.mapmylan&&id==='vigie')N.edge(NS.$('.lg',T.vigie),NS.$('.lg',T.mapmylan),{every:3,both:true,sag:-.12});
      o.say(n===5?'All five are running, and wired together. That is the Hub.':name+' is running. '+(5-n)+' to go.');
      if(n===5)NS.Pompon.feel('laugh',2.4);
      N.touch();
    })();
  }
  NSD.btn(NS,o.box,'Start again',function(){Object.keys(done).forEach(function(k){N.drop(done[k]);});N.edges.length=0;done={};busy=false;pl.forEach(function(p){var b=T[p[0]];b.className='tl app off';NS.$('.st',b).textContent='Install';});line('hub is ready');o.say('Click a service to install it.');NS.Pompon.come(hub,true);N.touch();});
  o.say('Click a service to install it.');
  return {tick:N.tick};
};
