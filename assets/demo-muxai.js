NSD.muxai=function(o){
  var NS=window.NS,st=o.stage,N=NS.net(st),J=null,open=true,A=[['Claude Code','your laptop'],['Codex','your server'],['Ollama','at home']],T=[],Q='Tidy up my backup script',R=['Reading backup.sh','Found two copies of the same step','Merged them and ran it once'];
  var win=NS.make('div','chatw','<header><i></i><i></i><i></i><span>muxai</span></header><div class="msgs"></div>');st.appendChild(win);
  var srv=NSD.tile(NS,st,65,50,'<span class="lg">'+NSD.icons.muxai+'</span><b>your server</b>','hubt mid');srv.setAttribute('data-perch','edge');
  var e0=N.edge(win,srv,{sag:.05}),ms=NS.$('.msgs',win);
  A.forEach(function(a,i){var b=NSD.tile(NS,st,87,[17,50,83][i],'<b>'+a[0]+'</b><i>'+a[1]+'</i>','ag','button');b.setAttribute('data-perch','edge');b.setAttribute('data-spare','');T.push({b:b,e:N.edge(srv,b,{sag:.05})});b.addEventListener('click',function(){ask(i);});});
  function draw(){
    ms.innerHTML=J?'<p class="me">'+Q+'</p>'+R.slice(0,J.n).map(function(r){return '<p class="ai">'+r+'</p>';}).join('')+(J.n>=3?'<p class="ai fin">'+NSD.ic('check')+'Done by '+A[J.i][0]+'</p>':'<p class="ai w8">'+A[J.i][0]+' is working…</p>'):'<p class="emp">Choose who does it.</p>';
  }
  function ask(i){
    if(J&&J.n<3){o.say('It is still working. Close the tab if you like.');return;}
    J={i:i,n:0};T.forEach(function(t,j){t.b.classList.toggle('on',j===i);t.e.hotTo=j===i?1:0;});draw();NS.Pompon.come(srv,true);
    o.say('Sent to '+A[i][0]+'. Now close the tab.');
    N.send(e0,{speed:1.6,r:5,done:function(){N.send(T[i].e,{speed:1.6,r:5,done:step});}});
    var me=J;function step(){if(me!==J)return;NS.after(1700,function(){if(me!==J)return;J.n++;N.send(T[i].e,{back:true,speed:1.6,done:function(){NS.dip(srv,3);if(open)N.send(e0,{back:true,speed:1.6,done:draw});else if(J.n>=3)o.say('The tab is closed, and the work is done. Come back to it.');}});if(NS.S.calm)draw();if(J.n<3)step();else{T[i].e.hotTo=0;NS.Pompon.feel('laugh',1.8);if(open)o.say('Done. Next time, close the tab while it works.');N.touch();}});}
  }
  var c=NSD.btn(NS,o.box,'Close the tab',function(){
    open=!open;win.classList.toggle('shut',!open);c.textContent=open?'Close the tab':'Open it again';e0.dash=open?0:6;N.touch();
    if(open){draw();o.say(!J?'Choose who does it.':J.n>=3?'The answer was waiting for you.':'Still going, right where it was.');NS.Pompon.feel('joy',1.2);}
    else o.say(J&&J.n<3?'Gone. The agent keeps working on your server.':'The server stays on. Give it a task before you close.');
  },true);
  draw();o.say('Ask: “'+Q+'”. Choose an agent on the right.');
  return {tick:N.tick};
};
