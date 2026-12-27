NSD.relay=function(o){
  var NS=window.NS,st=o.stage,N=NS.net(st),K=[['photos','photo','192.0.2.20:2283','Your photos'],['films','film','192.0.2.21:8096','Your films'],['notes','book','192.0.2.22:3000','Your notes']],cur=0,names=['photos','films','notes'],down=[0,0,0],T=[];
  var br=NS.make('form','brow','<div class="ad">'+NSD.ic('lock')+'<label class="sr" for="r-n">Name of the service</label><span>https://</span><input id="r-n" maxlength="14" autocomplete="off" spellcheck="false" value="photos"><span>.home.arpa</span><button class="tb p">Go</button></div><div class="pg1"></div>');st.appendChild(br);
  var rl=NSD.tile(NS,st,50,57,'<span class="lg">'+NSD.icons.relay+'</span>','hubt mid');rl.setAttribute('data-perch','edge');
  var e0=N.edge(NS.$('.ad',br),rl,{sag:0}),pg=NS.$('.pg1',br),inp=NS.$('#r-n');
  K.forEach(function(k,i){
    var b=NSD.tile(NS,st,[18,50,82][i],87,NSD.ic(k[1])+'<b class="nn">'+names[i]+'</b><i>'+k[2]+'</i>','dev tg','button');b.setAttribute('data-perch','edge');b.setAttribute('data-spare','');
    T.push({b:b,e:N.edge(rl,b,{sag:.04,every:4})});b.addEventListener('click',function(){flip(i);});
  });
  var al=NS.make('div','tgm','');al.hidden=true;st.appendChild(al);
  function page(h,c){pg.className='pg1 '+(c||'');pg.innerHTML=h;}
  function look(){var v=inp.value.trim().toLowerCase(),i=names.indexOf(v);T.forEach(function(t,j){t.b.classList.toggle('on',i===j);t.e.hotTo=i===j?1:0;});N.touch();return i;}
  function go(){
    var i=look();
    if(i<0){page('<p>No route for <b>'+inp.value.replace(/[<&]/g,'')+'</b> yet. Where does it lead?</p><div class="mk">'+K.map(function(k,j){return '<button type="button" class="tb" data-i="'+j+'">port '+k[2].split(':')[1]+'</button>';}).join('')+'</div>');o.say('A new name. Choose the service behind it.');return;}
    page('<p class="w8">Loading…</p>');
    N.send(e0,{speed:2.2,r:5,done:function(){NS.dip(rl,4);N.send(T[i].e,{speed:2,r:5,done:function(){
      if(down[i]){page('<p><b>'+names[i]+'</b> does not answer.</p>','bad');o.say('The service is down. Relay noticed before you did.');return;}
      NS.dip(T[i].b,5);N.send(T[i].e,{back:true,speed:2,done:function(){N.send(e0,{back:true,speed:2.2,done:function(){page(NSD.ic(K[i][1])+'<b>'+K[i][3]+'</b>','ok');NS.Pompon.feel('joy',1.4);o.say('Served over HTTPS, from '+K[i][2]+'. You only typed a name.');}});}});
    }});}});
  }
  function flip(i){
    down[i]=!down[i];T[i].b.classList.toggle('dead',!!down[i]);T[i].e.every=down[i]?0:4;T[i].e.dash=down[i]?6:0;N.touch();NS.Pompon.come(T[i].b,true);NS.Pompon.feel(down[i]?'oh':'joy',1.4);
    al.innerHTML='<b>Telegram</b>'+names[i]+(down[i]?' is down':' is back');al.className='tgm '+(down[i]?'bad':'ok');al.hidden=false;clearTimeout(al.t);al.t=setTimeout(function(){al.hidden=true;},3800);
    o.say(down[i]?'You stopped '+names[i]+'. An alert left at once.':names[i]+' is running again.');
  }
  br.addEventListener('submit',function(e){e.preventDefault();go();});inp.addEventListener('input',look);
  pg.addEventListener('click',function(e){var j=e.target.getAttribute&&e.target.getAttribute('data-i');if(j===null||j===undefined)return;names[j]=inp.value.trim().toLowerCase()||'home';NS.$('.nn',T[j].b).textContent=names[j];go();});
  look();page('<p>Type a name, then Go.</p>');o.say('Open photos, invent a name, or click a service below to stop it.');
  return {tick:N.tick};
};
