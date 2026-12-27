NSD.syslens=function(o){
  var NS=window.NS,st=o.stage,L=[
   ['ap-02','Client associated',4,[]],['sw-01','Topology change',22,[['Seen 3 times',6]]],['fw-01','Session allowed',2,[]],['fw-01','Malicious file detected',80,[['Head-end firewall',10]]],['fw-02','VPN sign-in refused',38,[['Public source',12],['Out of hours',10]]],
   ['ap-01','DHCP lease given',3,[]],['fw-02','Outbound link to a bad address',70,[['Head-end firewall',10],['Seen 2 times',4]]],['sw-02','Port down',30,[]],['fw-01','Admin sign-in refused',34,[['Seen 9 times',14],['Public source',12]]],['ap-02','802.1X failure',26,[['Seen 4 times',8]]]],k=0,nx=0,cut=60,rows=[];
  st.innerHTML='<div class="logs" role="list"></div><div class="calc"></div>';
  var box=NS.$('.logs',st),calc=NS.$('.calc',st);calc.setAttribute('data-perch','edge');calc.setAttribute('data-fx','.8');
  function tot(l){return Math.min(100,l[3].reduce(function(a,m){return a+m[1];},l[2]));}
  function tone(n){return n>=75?'r':n>=45?'o':n>=20?'y':'g';}
  function add(quiet){
    var l=L[k++%L.length],n=tot(l),d=new Date(2026,0,1,14,2,k*7),b=NS.make('button','ln '+tone(n),'<time>'+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+':'+('0'+d.getSeconds()).slice(-2)+'</time><span>'+l[0]+'</span><b>'+l[1]+'</b><em>'+n+'</em>');
    b.type='button';b.setAttribute('role','listitem');b.addEventListener('click',function(){why(l,b);});box.insertBefore(b,box.firstChild);rows.unshift({b:b,n:n});
    b.classList.toggle('mute',n<cut);if(!quiet&&!NS.S.calm)b.animate([{height:0,opacity:0},{height:b.offsetHeight+'px',opacity:n<cut?.4:1}],{duration:260,easing:'ease-out'});
    while(rows.length>9){rows.pop().b.remove();}
    if(!quiet&&n>=cut&&n>=75){NS.Pompon.feel('oh',1.1);}
  }
  function why(l,b){
    NS.$$('.ln',box).forEach(function(x){x.classList.toggle('on',x===b);});
    var n=tot(l),s=0;
    calc.innerHTML='<p><b>'+l[1]+'</b><span>'+l[0]+'</span></p><dl><div><dt>In the catalogue</dt><dd>'+l[2]+'</dd></div>'+l[3].map(function(m){return '<div><dt>'+m[0]+'</dt><dd>+'+m[1]+'</dd></div>';}).join('')+'</dl><div class="sum"><i>'+[['b',l[2]]].concat(l[3].map(function(m){return ['m',m[1]];})).map(function(p,i){return '<u class="'+p[0]+'" style="width:'+p[1]+'%;animation-delay:'+i*.16+'s"></u>';}).join('')+'</i><em class="'+tone(n)+'">'+n+'</em></div>';
    o.say(n>=75?'Critical: sent at once, without waiting for an AI.':n>=45?'Serious: an AI may add its opinion. The score does not move.':'Kept, but nobody is woken up for that.');
    NS.Pompon.come(calc,true);if(n>=75)NS.Pompon.feel('oh',1.4);
  }
  var c=NS.$('.ctl',o.box),r=NS.make('label','rng','Alert me from <b>60</b><input type="range" min="0" max="100" value="60">');c.appendChild(r);
  NS.$('input',r).addEventListener('input',function(){cut=+this.value;NS.$('b',r).textContent=cut;var v=0;rows.forEach(function(x){x.b.classList.toggle('mute',x.n<cut);if(x.n>=cut)v++;});o.say(v?v+' of the last '+rows.length+' lines would reach you.':'Total silence. Perhaps a little too much.');});
  for(var i=0;i<7;i++)add(true);
  var f=rows.filter(function(x){return x.n>=75;})[0];if(f)f.b.click();
  o.say('Click a line to see how its score is made.');
  return {tick:function(dt){if(NS.S.calm||box.matches(':hover')||box.contains(document.activeElement))return;if((nx+=dt)>1.7){nx=0;add();}}};
};
