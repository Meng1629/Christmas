(function(){
  var FX=window.FX,SD=window.SD;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  var reduce=SD.reduce;
  var COLS=['#ff5d8f','#ffd45e','#5fe0b7','#7cc8ff','#c9a8ff'];

  /* ---------- confetti (bursts and rain) ---------- */
  var fc=$('#fxcv'),fx=fc.getContext('2d'),FW=0,FH=0,parts=[],running=false,lastT=0;
  function fresize(){var d=Math.min(devicePixelRatio||1,2);FW=fc.clientWidth;FH=fc.clientHeight;fc.width=Math.round(FW*d);fc.height=Math.round(FH*d);fx.setTransform(d,0,0,d,0,0)}
  addEventListener('resize',fresize);fresize();
  function start(){if(running)return;running=true;lastT=performance.now();requestAnimationFrame(step)}
  function step(now){
    var dt=Math.min(.05,(now-lastT)/1000);lastT=now;fx.clearRect(0,0,FW,FH);
    for(var i=parts.length-1;i>=0;i--){
      var p=parts[i];p.vy+=p.g*dt;p.vx*=p.drag;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;p.age+=dt;
      if(p.y>FH+30||p.age>p.life){parts.splice(i,1);continue}
      fx.save();fx.translate(p.x+Math.sin(p.age*3+p.sw)*p.sway,p.y);fx.rotate(p.rot);fx.globalAlpha=clamp((p.life-p.age)*2,0,1);fx.fillStyle=p.c;
      if(p.round){fx.beginPath();fx.arc(0,0,p.s*.5,0,6.2832);fx.fill()}else fx.fillRect(-p.s/2,-p.s*.3,p.s,p.s*.6);
      fx.restore();
    }
    if(parts.length)requestAnimationFrame(step);else{running=false;fx.clearRect(0,0,FW,FH)}
  }
  function mk(x,y,vx,vy,g,life,sway){return {x:x,y:y,vx:vx,vy:vy,g:g,drag:.992,rot:Math.random()*6.28,vr:(Math.random()-.5)*10,s:6+Math.random()*7,c:COLS[Math.floor(Math.random()*5)],round:Math.random()<.25,age:0,life:life,sway:sway||0,sw:Math.random()*6}}
  SD.burst=function(x,y,n){
    if(!FX.party||reduce)return;
    for(var i=0;i<(n||50);i++){var a=-Math.PI/2+(Math.random()-.5)*2.4,sp=260+Math.random()*420;parts.push(mk(x,y,Math.cos(a)*sp,Math.sin(a)*sp,900,1.6+Math.random()*.8,0))}
    start();
  };
  SD.rain=function(n){
    if(!FX.party||reduce)return;
    for(var i=0;i<(n||40);i++){var p=mk(Math.random()*FW,-20-Math.random()*200,(Math.random()-.5)*60,120+Math.random()*180,60,4,14);p.drag=1;parts.push(p)}
    start();
  };

  /* ---------- light garland under the nav ---------- */
  var gar=$('#garland');
  function buildGar(){
    var W=innerWidth,step=W<720?34:46,arc=step*5,n=Math.ceil(W/step)+1,sag=function(x){return 12*Math.sin(Math.PI*((x%arc)/arc))};
    var path='M0 4';for(var x=0;x<=W;x+=8)path+=' L'+x+' '+(4+sag(x)).toFixed(1);
    var h='<svg width="'+W+'" height="36" aria-hidden="true"><path d="'+path+'" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/></svg>';
    for(var i=0;i<n;i++){var bx=i*step;h+='<span class="bulb" style="left:'+bx+'px;top:'+(6+sag(bx)).toFixed(1)+'px;--c:'+COLS[i%5]+';--dl:'+((i*.37)%1.8).toFixed(2)+'s"></span>'}
    gar.innerHTML=h;
  }
  buildGar();var gw=innerWidth;addEventListener('resize',function(){if(Math.abs(innerWidth-gw)>40){gw=innerWidth;buildGar()}});

  /* ---------- scroll wind, bell sound, ornament sway (one loop) ---------- */
  var prevY=scrollY,wind=0,lastJ=scrollY,pt=performance.now();
  (function loop(now){
    requestAnimationFrame(loop);
    var dt=Math.max(.001,(now-pt)/1000);pt=now;
    var v=(scrollY-prevY)/dt;prevY=scrollY;
    wind+=(clamp(v/1400,-1.5,1.5)-wind)*Math.min(1,dt*6);if(Math.abs(wind)<.002)wind=0;
    FX.wind=reduce?0:wind;
    gar.style.setProperty('--spd',(1+Math.min(2.5,Math.abs(wind)*2.5)).toFixed(2));
    gar.style.opacity=FX.garland?1:0;
    if(FX.jingle&&SD.hasAc()&&Math.abs(scrollY-lastJ)>170){lastJ=scrollY;SD.bell()}
  })(performance.now());

  var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;treeScroll()})}},{passive:true});

  /* ---------- scroll tree (lights up as you scroll the page) ---------- */
  var tp=$('#treeprog'),bulbs=$$('.tb',tp),star=$('.tstar',tp),celebrated=false;
  bulbs.forEach(function(b,i){b.style.setProperty('--c',COLS[i%5])});
  function treeScroll(){
    var max=document.documentElement.scrollHeight-innerHeight,p=max>0?clamp(scrollY/max,0,1):0;
    var lit=Math.floor(p*(bulbs.length+.99));
    bulbs.forEach(function(b,i){b.classList.toggle('on',i<lit)});
    var done=p>=.985;star.classList.toggle('on',done);
    if(done&&!celebrated){celebrated=true;SD.toast('You reached the end. Merry Christmas!');if(SD.award)SD.award('finale');SD.rain(70)}
    if(p<.9)celebrated=false;
  }
  tp.addEventListener('click',function(){window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})});
  treeScroll();

  /* ---------- advent calendar ---------- */
  var MSG=[
    'Send a Christmas text to someone you have not talked to in a while.','Make a cup of hot chocolate and drink it slowly.','Write down one thing you are grateful for.','Hang one decoration you made yourself.','Give away one thing you no longer need.',
    'Learn the words to one carol you love.','Bake something, even if it is only cinnamon toast.','Call a grandparent or an old friend.','Go for a walk and look for Christmas lights.','Wrap one gift extra carefully.',
    'Watch a holiday movie with someone.','Leave a kind note for a neighbor.','Draw a snowman, even a bad one.','Play your favorite Christmas song loudly.','Compliment three people today.',
    'Make a card for someone with the card maker above.','Share a favorite holiday memory.','Tidy one corner of your home so it feels cozy.','Try a recipe from another country.','Write a thank-you note to someone who helped you this year.',
    'Turn off screens for an hour and play a game.','Check in on someone who may feel lonely.','Pack a small gift for a friend.','Take a quiet moment and enjoy the lights.','Merry Christmas! Enjoy today with the people you love.'
  ];
  var KEY='snowday-advent',opened=[],preview=false,now=new Date();
  try{opened=JSON.parse(localStorage.getItem(KEY)||'[]')||[]}catch(e){}
  var grid=$('#advGrid'),stat=$('#advStat'),prevBtn=$('#advPrev'),moreBtn=$('#advMore'),doors=[];
  var avail=function(d){return preview||(now.getMonth()===11&&d<=now.getDate())};
  /* previewing all 25 doors at once dumps 25 paragraphs on screen, which reads as noise;
     show only the first few open texts during preview, with "See more days" to reveal the rest */
  var PREVIEW_LIMIT=6,previewExpanded=false;
  function save(){try{localStorage.setItem(KEY,JSON.stringify(opened))}catch(e){}}
  function refresh(){
    var ready=0,open=0;
    doors.forEach(function(o){
      var a=avail(o.d),isOpen=opened.indexOf(o.d)>-1;if(a)ready++;if(isOpen)open++;
      var show=isOpen||(preview&&(previewExpanded||o.d<=PREVIEW_LIMIT));
      o.el.classList.toggle('lock',!a);o.el.classList.toggle('open',show);o.el.querySelectorAll('.face').forEach(function(f){f.style.transitionDelay=preview?((o.d-1)*45)+'ms':'0ms'});
      o.el.classList.toggle('today',now.getMonth()===11&&o.d===now.getDate()&&!preview);
      o.front.setAttribute('aria-label','Door '+o.d+(show?', open':a?', press to open':', locked until December '+o.d));
      o.front.setAttribute('aria-hidden',show?'true':'false');o.front.tabIndex=show?-1:0;
      o.back.setAttribute('aria-hidden',show?'false':'true');
    });
    if(preview){
      stat.textContent=previewExpanded?'Previewing all 25 doors. Press "Close preview" to go back to the real dates.':'Previewing '+PREVIEW_LIMIT+' of 25 doors. Press "See more days" to see them all, or "Close preview" to go back to the real dates.';
    }else{
      stat.textContent=(ready===0?'The calendar starts on December 1. ':'Doors 1 to '+ready+' are ready. ')+open+' of 25 opened.';
    }
    if(moreBtn){
      moreBtn.hidden=!preview||previewExpanded;
      moreBtn.textContent='See more days';
    }
  }
  for(var d=1;d<=25;d++)(function(d){
    var el=document.createElement('div');el.className='door rv';el.style.setProperty('--d',((d-1)%5)*70+'ms');
    el.innerHTML='<button type="button" class="face front"><b>'+d+'</b></button><div class="face back"><small>December '+d+'</small><p></p></div>';
    var front=el.querySelector('.front'),back=el.querySelector('.back');back.querySelector('p').textContent=MSG[d-1];
    front.addEventListener('click',function(){
      if(!avail(d)){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');SD.toast('Door '+d+' opens on December '+d);return}
      if(opened.indexOf(d)<0){opened.push(d);save()}if(SD.award)SD.award('door');
      refresh();var r=el.getBoundingClientRect();SD.burst(r.left+r.width/2,r.top+r.height/2,36);if(FX.chime)FX.chime();
    });
    grid.appendChild(el);doors.push({d:d,el:el,front:front,back:back});
    if(window.SD_IO)window.SD_IO.observe(el);else el.classList.add('in');
  })(d);
  prevBtn.addEventListener('click',function(){
    preview=!preview;previewExpanded=false;
    prevBtn.setAttribute('aria-pressed',preview?'true':'false');prevBtn.textContent=preview?'Close preview':'Preview all doors';
    refresh();if(preview){try{if(FX.chime)FX.chime()}catch(x){}}
  });
  if(moreBtn)moreBtn.addEventListener('click',function(){previewExpanded=true;refresh()});
  refresh();
})();