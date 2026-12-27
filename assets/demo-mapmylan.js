NSD.mapmylan=function(o){
  var NS=window.NS,st=o.stage,N=NS.net(st),bad=null,sel=null,out=false,D0=[
   ['laptop','laptop',17,26,'Known vendor, 2 open ports, talks to 4 sites.'],['phone','phone',14,58,'Known vendor, no open port.'],['printer','printer',13,85,'Known vendor, 3 open ports, stays on the network.'],
   ['camera-7','camera',35,86,'Unknown vendor, 5 open ports.'],['tv','tv',85,46,'Known vendor, talks to 2 sites.'],['nas','nas',38,14,'Known vendor, 6 open ports, stays on the network.'],['bulb','bulb',36,50,'Unknown vendor, no open port.']],T=[];
  var g=NSD.tile(NS,st,60,44,NSD.ic('router')+'<b>gateway</b>','dev core'),w=NSD.tile(NS,st,86,18,NSD.ic('globe')+'<b>internet</b>','dev net1');
  g.setAttribute('data-perch','edge');
  var up=N.edge(g,w,{every:1.6,both:true,sag:.05});
  D0.forEach(function(d,i){
    var b=NSD.tile(NS,st,d[2],d[3],NSD.ic(d[1])+'<b>'+d[0]+'</b>','dev','button');b.setAttribute('data-perch','edge');b.setAttribute('data-spare','');
    var e=N.edge(b,g,{every:2.6,both:true,sag:.06});T.push({d:d,b:b,e:e,i:i,cut:false});
    b.addEventListener('click',function(){pick(T[i]);});
  });
  var card=NS.make('div','sheet');card.hidden=true;st.appendChild(card);
  function start(){
    if(bad){bad.b.classList.remove('sus','cut');bad.e.to=1;bad.e.every=2.6;bad.e.col=null;bad.cut=false;}
    var c=[T[3],T[6],T[4]].filter(function(x){return x!==bad;});bad=c[Math.floor(Math.random()*c.length)];
    out=false;sel=null;card.hidden=true;T.forEach(function(t){t.b.classList.remove('on');});
    o.say(NS.S.calm?'One device, in red, keeps sending data out. Click it.':'One device keeps sending data out. Follow the red packets, then click it.');again.hidden=true;N.touch();
  }
  function pick(t){
    sel=t;T.forEach(function(x){x.b.classList.toggle('on',x===t);});
    var red=t===bad&&!t.cut,dg=red?87:t.cut?0:6+t.i*3;
    card.innerHTML='<b>'+t.d[0]+'</b><p>'+t.d[4]+(red?' Sends data to an unknown address, all day.':'')+'</p><div class="gau"><span>Danger</span><i><u style="width:'+dg+'%" class="'+(red?'r':'')+'"></u></i><em>'+dg+'</em></div>'+(t.cut?'<p><b>Blocked on the router.</b></p>':'<button type="button" class="tb '+(red?'p':'')+'">'+(red?'Block it':'Leave it alone')+'</button>');
    card.hidden=false;var q=NS.$('button',card);
    if(q)q.addEventListener('click',function(){if(red)block(t);else{card.hidden=true;t.b.classList.remove('on');o.say('Right, that one is fine. Look for the red packets.');}});
    if(red)NS.Pompon.feel('oh',1.4);o.say(red?'Found it. The danger score comes with its reasons.':t.cut?'It can no longer talk to anything.':'Nothing wrong with this one.');
  }
  function block(t){
    t.cut=true;out=true;t.b.classList.remove('sus');t.b.classList.add('cut');t.e.to=.42;t.e.every=0;
    var c=N.at(t.b);N.burst(c.x,c.y,'#D9342B',18);pick(t);NS.Pompon.come(t.b,true);NS.Pompon.feel('laugh',2);
    o.say('Blocked, on the router itself. The rest of the network goes on.');again.hidden=false;N.touch();
  }
  var again=NSD.btn(NS,o.box,'Another one',start),nx=0;
  start();
  return {tick:function(dt){
    if(!out&&!NS.S.calm&&(nx-=dt)<0){nx=.42;var b=bad;N.send(b.e,{col:'#E5372C',speed:1.3,r:4.5,done:function(){N.send(up,{col:'#E5372C',speed:1.3,r:4.5});}});}
    if(NS.S.calm&&!out)bad.b.classList.add('sus');
    N.tick(dt);
  }};
};
