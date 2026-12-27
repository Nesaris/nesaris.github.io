NSD.nesmail=function(o){
  var NS=window.NS,st=o.stage,K={
   disk:['nas-01','Disk full on nas-01','critical','r','nas@'],back:['backups','Nightly backup failed','high','o','backup@'],cert:['proxy','Certificate renewed','low','g','proxy@']},T={},n=0,mails=0;
  st.innerHTML='<div class="inb"><p>Mailbox <b>0</b></p><div class="pile"></div></div><div class="tix" data-perch="edge" data-fx=".78"><p>Tickets <b>0</b></p><div class="lst"><p class="emp">Nothing to do.</p></div></div>';
  var pile=NS.$('.pile',st),lst=NS.$('.lst',st),bx=NS.$('.tix',st);
  function send(k){
    var d=K[k],m=NS.make('div','ml',NSD.ic('mail')+'<span>'+d[4]+'<b>'+d[1]+'</b></span>');pile.insertBefore(m,pile.firstChild);while(pile.children.length>7)pile.lastChild.remove();
    mails++;NS.$('.inb p b',st).textContent=mails;NSD.pop(NS,m);
    NS.after(420,function(){
      var t=T[k],r=m.getBoundingClientRect(),s=st.getBoundingClientRect(),fresh=!t;
      if(fresh){n++;var e=NS.$('.emp',lst);if(e)e.remove();t=T[k]={c:0,e:NS.make('div','tk '+d[3],'<em>'+d[2]+'</em><b>'+d[1]+'</b><span>'+d[0]+'</span><i></i><button type="button" class="tb">Done</button>')};
        var ord={r:0,o:1,g:2},q=NS.$$('.tk',lst).filter(function(x){return ord[x.className.split(' ')[1]]>ord[d[3]];})[0];lst.insertBefore(t.e,q||null);NSD.pop(NS,t.e);
        NS.$('button',t.e).addEventListener('click',function(){t.e.remove();delete T[k];n--;cnt();if(!n)lst.innerHTML='<p class="emp">Nothing to do.</p>';NS.Pompon.feel('joy',1.2);o.say(n?'Handled.':'All clear.');});}
      t.c++;NS.$('i',t.e).textContent=t.c>1?'×'+t.c:'';m.classList.add('read');
      if(!NS.S.calm){var g=NS.make('div','fly'),z=t.e.getBoundingClientRect();g.style.left=r.right-s.left-14+'px';g.style.top=r.top-s.top+r.height/2-5+'px';st.appendChild(g);g.animate([{transform:'none'},{transform:'translate('+(z.left-r.right+30)+'px,'+(z.top+z.height/2-r.top-r.height/2)+'px)'}],{duration:380,easing:'ease-in'}).onfinish=function(){g.remove();NS.dip(t.e,3);};}
      cnt();NS.Pompon.come(bx);NS.Pompon.feel(d[3]==='r'?'oh':'joy',1.1);
      o.say(fresh?'The address '+d[4]+' says which service. The words say how urgent.':t.c+' emails, still one ticket.');
    });
  }
  function cnt(){NS.$('.tix p b',st).textContent=n;}
  NSD.btn(NS,o.box,'Disk full',function(){send('disk');},true);NSD.btn(NS,o.box,'Backup failed',function(){send('back');});NSD.btn(NS,o.box,'Certificate renewed',function(){send('cert');});
  o.say('Send an alert. Then send the same one again.');
  return {};
};
