NSD.synapse=function(o){
  var NS=window.NS,st=o.stage,N=NS.net(st),Z=[],G=[['Incidents',.24,.3,'#FF8D72'],['Services',.72,.26,'#6FC7FF'],['Decisions',.77,.66,'#B79BFF'],['How-to',.27,.68,'#F2D06B']],lit=null,k=0,t=0;
  var QA=[['Why did the gateway restart?',[0,3],1,'After a power cut at 3:12. It came back by itself.','Incidents'],['Which port does the proxy use?',[1,5],0,'443, and 80 to redirect.','Services'],['Why did we leave the old NAS?',[2,2],2,'Two disks failed in a month. Decided in June.','Decisions'],['Who won the match?',null,4,'I don’t know. Nothing in this memory speaks of it.','']];
  G.forEach(function(g,i){for(var j=0;j<15;j++){var a=j*2.4,r=.02+.135*Math.sqrt(j/15);Z.push({g:i,j:j,x:g[1]+Math.cos(a)*r*.86,y:g[2]+Math.sin(a)*r*1.15,s:1.3+Math.random()*2.1,p:Math.random()*6});}
    var l=NS.make('span','gl',g[0]);l.style.left=g[1]*100+'%';l.style.top=(g[2]-.2)*100+'%';st.appendChild(l);});
  var ans=NS.make('div','ansr');ans.setAttribute('data-perch','edge');ans.setAttribute('data-fx','.88');ans.innerHTML='<ol><li>L0</li><li>L1</li><li>L2</li><li>L3</li></ol><p>Ask something.</p>';st.appendChild(ans);var li=NS.$$('li',ans);
  N.extra=function(cx,dt,w,h){
    t+=dt;var c={x:w*.5,y:h*.47};
    cx.fillStyle='#000';var gr=cx.createRadialGradient(c.x,c.y,14,c.x,c.y,60);gr.addColorStop(0,'rgba(255,190,120,.9)');gr.addColorStop(.35,'rgba(255,150,80,.35)');gr.addColorStop(1,'rgba(255,140,70,0)');cx.save();cx.translate(c.x,c.y);cx.scale(1.9,.5);cx.translate(-c.x,-c.y);cx.fillStyle=gr;cx.beginPath();cx.arc(c.x,c.y,60,0,7);cx.fill();cx.restore();
    cx.fillStyle='#050507';cx.beginPath();cx.arc(c.x,c.y,17,0,7);cx.fill();cx.strokeStyle='rgba(255,226,190,.95)';cx.lineWidth=1.8;cx.stroke();
    Z.forEach(function(z){
      var on=lit&&lit.g===z.g&&lit.j===z.j,x=z.x*w,y=z.y*h,d=lit&&lit.g!==undefined&&!on?.35:1;
      cx.globalAlpha=(on?1:(.55+.4*Math.sin(t*1.3+z.p)))*d;cx.fillStyle=G[z.g][3];cx.beginPath();cx.arc(x,y,on?6:z.s,0,7);cx.fill();
      if(on){k=Math.min(1,k+dt*2.6||1);cx.globalAlpha=.8;cx.strokeStyle=G[z.g][3];cx.lineWidth=1.8;cx.beginPath();cx.moveTo(c.x,c.y);cx.lineTo(c.x+(x-c.x)*k,c.y+(y-c.y)*k);cx.stroke();cx.globalAlpha=.4*(1-(t%1.4)/1.4);cx.beginPath();cx.arc(x,y,6+(t%1.4)*18,0,7);cx.stroke();}
    });cx.globalAlpha=1;
  };
  var run=0;
  function ask(i){
    var q=QA[i],me=++run,s=0;lit=null;k=0;li.forEach(function(l){l.className='';});NS.$('p',ans).textContent='“'+q[0]+'”';NS.Pompon.come(ans,true);N.touch();
    (function go(){
      if(me!==run)return;
      if(s>0)li[s-1].className=s-1===q[2]?'yes':'no';
      if(s-1===q[2]||s>3){
        if(q[1]){lit={g:q[1][0],j:q[1][1]};k=0;}
        NS.$('p',ans).innerHTML=(q[4]?'<small>'+q[4]+'</small>':'')+q[3];NS.Pompon.feel(q[1]?'joy':'idle',1.6);N.touch();
        o.say(q[1]?'Found at level '+q[2]+'. It did not need to look any further.':'Four levels, no answer. It says so instead of making one up.');return;
      }
      li[s].className='try';s++;NS.after(430,go);
    })();
  }
  QA.forEach(function(q,i){NSD.btn(NS,o.box,q[0],function(){ask(i);},i===0);});
  o.say('Ask the memory. One of these has no answer in it.');
  return {tick:N.tick};
};
