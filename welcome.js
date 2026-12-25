(function(){
  var SD=window.SD,FX=window.FX,root=document.documentElement;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  var reduce=SD.reduce;
  var COLS=['#ff5d8f','#ffd45e','#5fe0b7','#7cc8ff','#c9a8ff'];
  var fine=window.matchMedia&&matchMedia('(pointer: fine)').matches;

  /* ---------- who is visiting ---------- */
  var name='';
  function fillFrom(){var f=$('#from');if(name&&f&&!f.value){f.value=name;f.dispatchEvent(new Event('input'))}}
  fillFrom();
  function daysToXmas(){var n=new Date(),y=n.getFullYear(),t=new Date(y,11,25),end=new Date(y,11,26),td=new Date(y,n.getMonth(),n.getDate());if(n>=end)t=new Date(y+1,11,25);if(n>=t&&n<end)return 0;return Math.round((t-td)/864e5)}
  var Q=new URLSearchParams(location.search),pTo=(Q.get('to')||'').trim().slice(0,24),pFrom=(Q.get('from')||'').trim().slice(0,24),personal=!!pTo;
  function pMessage(){var m=Q.get('m');if(m==='c')return (Q.get('c')||'').trim().slice(0,150);var P=(window.SD&&window.SD.presets)||[];return P[+m]||P[0]||''}
  var greetEl=$('#greet'),greetT=null;
  function showGreeting(){
    if(personal){greetEl.textContent='Merry Christmas, '+pTo+'!'+(pFrom?' With love from '+pFrom+'.':'');greetEl.classList.add('show');clearTimeout(greetT);greetT=setTimeout(function(){greetEl.classList.remove('show')},8000);return}
    var h=new Date().getHours(),part=h<5?'Good night':h<12?'Good morning':h<18?'Good afternoon':'Good evening',d=daysToXmas();
    greetEl.textContent=part+(name?', '+name:'')+'. '+(d===0?'Merry Christmas today!':d===1?'1 day until Christmas.':d+' days until Christmas.');
    greetEl.classList.add('show');clearTimeout(greetT);greetT=setTimeout(function(){greetEl.classList.remove('show')},7000);
  }

  /* ---------- opening (cinematic) ---------- */
  var intro=$('#intro'),iMsg=$('#iMsg'),iLoad=$('#iLoad'),iBar=$('#iBar'),iPct=$('#iPct'),icv=$('#introCv'),ix=icv.getContext('2d');
  var LINES=[
    'May your days be merry, your nights be bright, and your heart be full.',
    'A quiet moment, a warm light, and the people you love. That is the season.',
    'Wishing you peace, joy and a little bit of magic this Christmas.',
    'Gather close, breathe slowly, and let the season warm you.',
    'Every light on the tree is a small wish made for you.',
    'May the year ahead be as beautiful as the snow tonight.'
  ];
  $('#iYear').textContent="Season's Greetings · "+new Date().getFullYear();
  function letters(el,txt,delay){el.textContent='';(txt.match(/[\s\S][\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]*/g)||[]).forEach(function(ch,i){var s=document.createElement('span');s.textContent=ch===' '?' ':ch;s.style.animationDelay=(delay+i*.045)+'s';el.appendChild(s)})}
  var sparks=[];
  function boom(x,y){var hue=[['255,213,110','255,244,200'],['255,120,160','255,200,215'],['120,230,190','210,255,240'],['140,200,255','220,238,255']][Math.floor(Math.random()*4)],n=70;for(var i=0;i<n;i++){var a=i/n*6.283+Math.random()*.1,s=Math.random()*3.6+1.2;sparks.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:hue[i%2]})}}
  function fireworks(){var k=0;(function next(){if(k>=6||!root.classList.contains('locked'))return;boom(innerWidth*(.15+Math.random()*.7),innerHeight*(.16+Math.random()*.4));k++;setTimeout(next,reduce?0:230)})()}
  var introRun=0,loadT=null,ready=false,icw=0,ich=0,idots=[],iraf=0,ipx=.5,ipy=.5;
  function mkDots(){idots=[];var n=clamp(Math.round(icw*ich/16000),28,90);for(var i=0;i<n;i++)idots.push({x:Math.random()*icw,y:Math.random()*ich,r:Math.random()*1.8+.5,vy:Math.random()*.35+.1,vx:(Math.random()-.5)*.2,a:Math.random()*.6+.25,t:Math.random()*6,gold:Math.random()<.55})}
  function isz(){var d=Math.min(window.devicePixelRatio||1,2);icw=innerWidth;ich=innerHeight;icv.width=icw*d;icv.height=ich*d;ix.setTransform(d,0,0,d,0,0);mkDots()}
  function idraw(){
    if(!root.classList.contains('locked')){iraf=0;return}
    ix.clearRect(0,0,icw,ich);
    var g=ix.createRadialGradient(icw*ipx,ich*ipy,0,icw*ipx,ich*ipy,Math.max(icw,ich)*.45);g.addColorStop(0,'rgba(233,196,106,.16)');g.addColorStop(1,'rgba(233,196,106,0)');ix.fillStyle=g;ix.fillRect(0,0,icw,ich);
    for(var i=0;i<idots.length;i++){var d=idots[i];d.t+=.012;d.y+=d.vy;d.x+=d.vx+Math.sin(d.t)*.15;
      var dx=d.x-icw*ipx,dy=d.y-ich*ipy,dist=Math.sqrt(dx*dx+dy*dy)||1;if(dist<160){var f=(160-dist)/160*1.6;d.x+=dx/dist*f;d.y+=dy/dist*f}
      if(d.y>ich+6){d.y=-6;d.x=Math.random()*icw}if(d.x<-6)d.x=icw+6;if(d.x>icw+6)d.x=-6;
      ix.beginPath();ix.fillStyle=d.gold?'rgba(244,213,141,'+d.a+')':'rgba(255,255,255,'+d.a*.8+')';ix.arc(d.x,d.y,d.r,0,6.283);ix.fill()}
    for(var j=sparks.length-1;j>=0;j--){var q=sparks[j];q.x+=q.vx;q.y+=q.vy;q.vx*=.975;q.vy=q.vy*.975+.055;q.l-=.013;if(q.l<=0){sparks.splice(j,1);continue}ix.beginPath();ix.fillStyle='rgba('+q.c+','+q.l+')';ix.arc(q.x,q.y,1.8*q.l+.4,0,6.283);ix.fill()}
    iraf=requestAnimationFrame(idraw);
  }
  function startIntro(){
    var run=++introRun;ready=false;clearInterval(loadT);
    iMsg.textContent=personal?(pMessage()||LINES[0]):LINES[Math.floor(Math.random()*LINES.length)];
    $('#iFrom').textContent=personal&&pFrom?'With love, '+pFrom:'';
    $('#iYear').textContent=personal?'A Christmas wish for '+pTo:"Season's Greetings \u00b7 "+new Date().getFullYear();
    letters($('#iRow1'),'Merry',.55);letters($('#iRow2'),'Christmas',.8);
    iLoad.classList.remove('done');intro.classList.remove('flash');sparks=[];iBar.style.width='0%';iPct.textContent='0';
    isz();if(!iraf&&!reduce)iraf=requestAnimationFrame(idraw);
    var t0=performance.now(),dur=reduce?300:2600;
    loadT=setInterval(function(){
      var k=clamp((performance.now()-t0)/dur,0,1),e=1-Math.pow(1-k,3);
      iBar.style.width=(e*100)+'%';iPct.textContent=Math.round(e*100);
      if(k>=1){clearInterval(loadT);if(run!==introRun)return;ready=true;
        setTimeout(function(){if(run!==introRun)return;iLoad.classList.add('done');intro.classList.add('flash');if(!reduce)fireworks();
          if(SD.ensureAc&&SD.hasAc&&SD.hasAc()){if(FX.chime)FX.chime();setTimeout(function(){if(SD.bell)SD.bell()},300)}
          setTimeout(function(){if(run===introRun)enter(false)},reduce?400:4800)},reduce?0:250)}
    },30);
  }
  var armed=false;
  function armMusic(){
    if(armed)return;armed=true;
    var go=function(){document.removeEventListener('pointerdown',go,true);document.removeEventListener('keydown',go,true);document.removeEventListener('touchend',go,true);
      if(SD.ensureAc&&SD.ensureAc()){if(!SD.musicOn())SD.setMusic(true);if(FX.chime)FX.chime()}};
    document.addEventListener('pointerdown',go,true);document.addEventListener('keydown',go,true);document.addEventListener('touchend',go,true);
  }
  function enter(tapped){
    clearInterval(loadT);introRun++;
    if(tapped===true){if(SD.ensureAc&&SD.ensureAc()){if(!SD.musicOn())SD.setMusic(true);if(FX.chime)FX.chime();setTimeout(function(){if(SD.bell)SD.bell()},300)}}
    else{if(SD.ensureAc&&SD.hasAc&&SD.hasAc()){if(!SD.musicOn())SD.setMusic(true)}else{armMusic();setTimeout(function(){SD.toast('Tap anywhere to start the Christmas music')},1800)}}
    intro.classList.add('out');intro.setAttribute('aria-hidden','true');
    setTimeout(function(){SD.burst(innerWidth/2,innerHeight*.5,90)},500);setTimeout(function(){SD.rain(40)},900);
    setTimeout(function(){root.classList.remove('locked');intro.classList.remove('out','fast');cancelAnimationFrame(iraf);iraf=0},1250);
    setTimeout(showGreeting,1500);scheduleStar(14000);
  }
  window.__introReady=true;
  intro.addEventListener('pointerdown',function(){if(root.classList.contains('locked')&&!intro.classList.contains('out')){intro.classList.add('fast');enter(true)}});
  document.addEventListener('keydown',function(e){if(camBusy)return;if(root.classList.contains('locked')&&!intro.classList.contains('out')&&(e.key==='Escape'||e.key==='Enter'||e.key===' ')){intro.classList.add('fast');enter(true)}});
  intro.addEventListener('pointermove',function(e){ipx=e.clientX/innerWidth;ipy=e.clientY/innerHeight});
  intro.addEventListener('touchmove',function(e){var t=e.touches[0];if(t){ipx=t.clientX/innerWidth;ipy=t.clientY/innerHeight}},{passive:true});
  window.addEventListener('resize',function(){if(root.classList.contains('locked'))isz()});
  function replay(){
    intro.classList.remove('out');intro.removeAttribute('aria-hidden');
    window.scrollTo({top:0,behavior:'auto'});root.classList.add('locked');runCam(startIntro);
  }
  $('#replay').addEventListener('click',replay);
  /* ---- cinematic camera push-in before the opening ---- */
  var cam=$('#cam'),camBusy=false,camRaf=0,camKey=function(){};
  function runCam(done){
    if(reduce||!cam){done();return}
    camBusy=true;root.classList.add('camon');
    var layers=[].slice.call(cam.querySelectorAll('.cam-l')),win=$('#camWin'),glow=$('#camGlow'),title=$('#camTitle'),black=$('#camBlack'),bt=$('#camBarT'),bb=$('#camBarB');
    var cv=$('#camSnow'),c=cv.getContext('2d');
    cam.classList.remove('gone');cam.classList.add('on');cam.setAttribute('aria-hidden','false');
    black.classList.remove('clear');bt.classList.remove('open');bb.classList.remove('open');title.classList.remove('show');glow.style.opacity=0;
    var dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);
    layers.forEach(function(l){l.style.transform='none'});
    var r=win.getBoundingClientRect(),ox=r.left+r.width/2,oy=r.top+r.height/2,ww=Math.max(r.width,6);
    layers.forEach(function(l){l.style.transformOrigin=ox+'px '+oy+'px'});
    glow.style.setProperty('--gx',ox+'px');glow.style.setProperty('--gy',oy+'px');
    var S=Math.max(W,H)*1.6/ww; /* scale at which the lit window fills the screen */
    var flakes=[];for(var i=0;i<130;i++)flakes.push({x:Math.random()*W,y:Math.random()*H,r:.8+Math.random()*2.4,v:20+Math.random()*50,p:Math.random()*6});
    var DUR=3900,IN=3600,TOT=DUR+IN,t0=performance.now(),off=0,fired=false,last=t0,camIn=$('#camIn'),stage=$('#camStage'),conf=[],cols=['#ff5d8f','#ffd45e','#5fe0b7','#7cc8ff','#fff','#ff8f6b'];
    for(var q=0;q<150;q++)conf.push({x:Math.random()*W,y:-Math.random()*H*.6,w:5+Math.random()*7,h:8+Math.random()*10,v:90+Math.random()*160,r:Math.random()*6,s:(Math.random()-.5)*6,c:cols[q%6]});
    var isv=camIn.querySelector('svg'),port=W/H<.9;
    isv.setAttribute('viewBox',port?'260 110 1040 790':'0 0 1600 900');isv.setAttribute('preserveAspectRatio',port?'xMidYMid meet':'xMidYMid slice');
    camIn.style.background=port?'linear-gradient(#7a3b5b 50%,#5a3320 50%)':'none';
    camIn.style.opacity=0;camIn.style.transform='scale(1.3)';stage.style.display='';title.textContent='A little Christmas, just for you';
    function ease(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2}
    function finish(){
      if(fired)return;fired=true;cancelAnimationFrame(camRaf);
      root.classList.remove('camon');done();
      cam.classList.add('gone');
      setTimeout(function(){cam.classList.remove('on','gone');cam.setAttribute('aria-hidden','true');camBusy=false;layers.forEach(function(l){l.style.transform='none'});camIn.style.opacity=0},900);
    }
    var inShown=false;
    function frame(now){
      var t=now-t0+off,dt=Math.min(.05,(now-last)/1000);last=now;
      var e=t<500?0:Math.pow(ease(Math.min(1,(t-500)/(DUR-500))),1.15);
      var sh=Math.max(0,1-t/2200),dx=Math.sin(t/230)*3*sh,dy=Math.cos(t/310)*2.4*sh;
      if(t<DUR+500)layers.forEach(function(l){var d=+l.dataset.d,s=Math.pow(S,d*e);l.style.transform='translate('+(dx*d)+'px,'+(dy*d)+'px) scale('+s+')'});
      c.clearRect(0,0,W,H);
      if(t<DUR+300){
        c.fillStyle='rgba(255,255,255,.85)';var sp=1+e*5;
        flakes.forEach(function(f){f.y+=f.v*dt*sp;f.x+=Math.sin(f.p+t/700)*.4;if(f.y>H+6){f.y=-6;f.x=Math.random()*W}c.globalAlpha=Math.max(0,1-e*1.2)*.9;c.beginPath();c.arc(f.x,f.y,f.r*(1+e*1.5),0,6.283);c.fill()});c.globalAlpha=1;
      }
      if(t>200&&!black.classList.contains('clear'))black.classList.add('clear');
      if(t>700&&t<2700)title.classList.add('show');else title.classList.remove('show');
      /* window glow, then cut into the room */
      var gIn=Math.max(0,(t-DUR*.68)/(DUR*.32)),gOut=t>DUR?Math.max(0,1-(t-DUR)/700):1;
      glow.style.opacity=Math.min(1,gIn*1.2)*gOut;
      if(t>=DUR-200){
        var u=Math.min(1,(t-(DUR-200))/600);camIn.style.opacity=u;
        var k=Math.max(0,Math.min(1,(t-DUR)/IN)),sc=1.3-.3*(1-Math.pow(1-k,2.2));camIn.style.transform='scale('+sc+')';
        if(!inShown){inShown=true;title.textContent='Merry Christmas!';title.classList.add('big')}
        if(t>DUR+500)stage.style.display='none';
      }
      if(t>DUR+200){
        title.classList.add('show');
        conf.forEach(function(f){f.y+=f.v*dt;f.r+=f.s*dt;f.x+=Math.sin(f.r)*30*dt;if(f.y>H+14){f.y=-14;f.x=Math.random()*W}c.save();c.translate(f.x,f.y);c.rotate(f.r);c.fillStyle=f.c;c.fillRect(-f.w/2,-f.h/2,f.w,f.h);c.restore()});
      }
      if(t>TOT-900){bt.classList.add('open');bb.classList.add('open');title.classList.remove('show')}
      if(t>=TOT){finish();return}
      camRaf=requestAnimationFrame(frame);
    }
    camRaf=requestAnimationFrame(frame);
    function skipNow(){var t=performance.now()-t0+off;if(t<DUR-250)off+=DUR-250-t;else if(t<TOT-1200)off+=TOT-1200-t}
    cam.onpointerdown=function(e){e.preventDefault();skipNow()};
    camKey=function(e){if(camBusy&&(e.key==='Escape'||e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();skipNow()}};
  }
  document.addEventListener('keydown',function(e){camKey(e)},true);
  if(root.classList.contains('locked'))runCam(startIntro);
  else{setTimeout(showGreeting,900);scheduleStar(20000)}

  /* ---------- surprise shooting stars ---------- */
  var starCount=0;try{starCount=+localStorage.getItem('snowday-stars')||0}catch(e){}
  var starTimer=null;
  function scheduleStar(ms){clearTimeout(starTimer);starTimer=setTimeout(spawnStar,ms||(22000+Math.random()*18000))}
  function spawnStar(){
    scheduleStar();
    if(!FX.surprise||reduce||document.hidden||root.classList.contains('locked'))return;
    var b=document.createElement('button');b.type='button';b.className='shoot';b.setAttribute('aria-label','Shooting star. Press to make a wish.');
    b.style.setProperty('--sy',(14+Math.random()*30).toFixed(0)+'vh');
    b.addEventListener('click',function(){
      var r=b.getBoundingClientRect();starCount++;try{localStorage.setItem('snowday-stars',String(starCount))}catch(e){}
      SD.burst(r.left+14,r.top+14,60);if(SD.ensureAc&&SD.hasAc&&SD.hasAc()&&SD.bell){SD.bell();setTimeout(SD.bell,140)}
      SD.toast('Wish made. Shooting stars caught: '+starCount);if(SD.award)SD.award('star');b.remove();
    });
    b.addEventListener('animationend',function(){b.remove()});
    document.body.appendChild(b);
  }

  /* ---------- pointer / touch tracking ---------- */
  var P={x:innerWidth/2,y:innerHeight/2,sx:innerWidth/2,sy:innerHeight/2,on:false,k:0,touchT:null};
  function pdown(e){P.x=P.sx=e.clientX;P.y=P.sy=e.clientY;P.on=true;clearTimeout(P.touchT);ripple(e.clientX,e.clientY)}
  addEventListener('pointermove',function(e){P.x=e.clientX;P.y=e.clientY;P.on=true;clearTimeout(P.touchT);trailMove(e)},{passive:true});
  addEventListener('pointerdown',pdown,{passive:true});
  addEventListener('pointerup',function(e){if(e.pointerType==='touch'){clearTimeout(P.touchT);P.touchT=setTimeout(function(){P.on=false},700)}},{passive:true});
  addEventListener('pointercancel',function(){P.touchT=setTimeout(function(){P.on=false},300)},{passive:true});
  document.documentElement.addEventListener('mouseleave',function(){P.on=false});

  /* ---------- sparkle trail + click ripple (top canvas) ---------- */
  var pc=$('#pointer'),px=pc.getContext('2d'),PW=0,PH=0,trail=[],ripples=[],lastSp={x:-99,y:-99},pClear=true,DPR=1;
  function sparkle(c,x,y,r,rot){c.beginPath();for(var i=0;i<8;i++){var a=rot+i*Math.PI/4,rr=i%2?r*.3:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath()}
  function trailMove(e){
    if(!FX.trail||reduce)return;
    var dx=e.clientX-lastSp.x,dy=e.clientY-lastSp.y;if(dx*dx+dy*dy<18*18)return;
    lastSp.x=e.clientX;lastSp.y=e.clientY;
    for(var n=0;n<(e.pointerType==='touch'?2:1);n++)if(trail.length<110)trail.push({x:e.clientX+(Math.random()-.5)*10,y:e.clientY+(Math.random()-.5)*10,vx:(Math.random()-.5)*50,vy:10+Math.random()*50,age:0,life:.7+Math.random()*.5,s:5+Math.random()*8,c:COLS[Math.floor(Math.random()*5)],rot:Math.random()*3});
  }
  function ripple(x,y){
    if(!FX.trail||reduce)return;
    ripples.push({x:x,y:y,age:0,life:.7});
    for(var i=0;i<10&&trail.length<110;i++){var a=i/10*6.2832,sp=90+Math.random()*90;trail.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,age:0,life:.6+Math.random()*.4,s:5+Math.random()*7,c:COLS[i%5],rot:Math.random()*3})}
  }
  function drawPointer(dt){
    var any=P.k>.01||trail.length||ripples.length;
    if(!any){if(!pClear){px.clearRect(0,0,PW,PH);pClear=true}return}
    pClear=false;px.clearRect(0,0,PW,PH);
    if(FX.trail&&!reduce&&P.k>.01){
      var g=px.createRadialGradient(P.sx,P.sy,0,P.sx,P.sy,190);g.addColorStop(0,'rgba(255,212,94,'+(.2*P.k).toFixed(3)+')');g.addColorStop(.5,'rgba(255,93,143,'+(.07*P.k).toFixed(3)+')');g.addColorStop(1,'rgba(255,93,143,0)');
      px.globalCompositeOperation='lighter';px.fillStyle=g;px.fillRect(P.sx-190,P.sy-190,380,380);px.globalCompositeOperation='source-over';
    }
    for(var i=trail.length-1;i>=0;i--){
      var t=trail[i];t.age+=dt;if(t.age>t.life){trail.splice(i,1);continue}
      t.vx*=.97;t.vy+=40*dt;t.x+=t.vx*dt;t.y+=t.vy*dt;t.rot+=dt*3;
      px.globalAlpha=clamp(1-t.age/t.life,0,1);px.fillStyle=t.c;sparkle(px,t.x,t.y,t.s*(1-t.age/t.life*.4),t.rot);px.fill();
    }
    px.globalAlpha=1;
    for(i=ripples.length-1;i>=0;i--){
      var r=ripples[i];r.age+=dt;if(r.age>r.life){ripples.splice(i,1);continue}
      var k=r.age/r.life;px.strokeStyle='rgba(255,212,94,'+(1-k).toFixed(2)+')';px.lineWidth=3;px.beginPath();px.arc(r.x,r.y,8+k*90,0,6.2832);px.stroke();
    }
  }

  /* ---------- animated background that follows the pointer ---------- */
  var bg=$('#bg'),bx=bg.getContext('2d'),BW=0,BH=0,parts=[],bgClear=true,heroEl=$('#top');
  var BLOBS=[[.15,.2,.55,'255,93,143',.07,.31],[.85,.3,.6,'124,200,255',-.05,.23],[.5,.88,.65,'95,224,183',.04,.19],[.8,.78,.5,'201,168,255',-.08,.27]];
  function mkParticles(){
    var n=BW<720?46:92;parts=[];
    for(var i=0;i<n;i++)parts.push({x:Math.random()*BW,y:Math.random()*BH,vx:(Math.random()-.5)*10,vy:6+Math.random()*14,r:1.2+Math.random()*2.4,ph:Math.random()*6.28,kind:i%5===0?1:0,c:COLS[i%5]});
  }
  function resize(){
    DPR=Math.min(devicePixelRatio||1,1.5);
    BW=innerWidth;BH=innerHeight;
    [bg,pc].forEach(function(c){c.width=Math.round(BW*DPR);c.height=Math.round(BH*DPR)});
    bx.setTransform(DPR,0,0,DPR,0,0);px.setTransform(DPR,0,0,DPR,0,0);PW=BW;PH=BH;
    mkParticles();
  }
  var rw=innerWidth;addEventListener('resize',function(){if(Math.abs(innerWidth-rw)>40||Math.abs(innerHeight-BH)>140){rw=innerWidth;resize()}});
  resize();
  function drawBg(dt,t){
    if(!FX.bg||document.hidden){if(!bgClear){bx.clearRect(0,0,BW,BH);bgClear=true}return}
    var heroEnd=heroEl.offsetHeight-innerHeight;
    if(scrollY<heroEnd-10){if(!bgClear){bx.clearRect(0,0,BW,BH);bgClear=true}return}
    bgClear=false;bx.clearRect(0,0,BW,BH);
    var ts=reduce?0:t/1000,mx=(P.sx-BW/2),my=(P.sy-BH/2),big=Math.max(BW,BH);
    bx.globalCompositeOperation='lighter';
    BLOBS.forEach(function(b){
      var x=b[0]*BW+Math.sin(ts*b[5]+b[0]*9)*BW*.06+mx*b[4],y=b[1]*BH+Math.cos(ts*b[5]*1.3+b[1]*7)*BH*.05+my*b[4],r=big*.5*b[2];
      var g=bx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+b[3]+',.2)');g.addColorStop(1,'rgba('+b[3]+',0)');bx.fillStyle=g;bx.fillRect(x-r,y-r,r*2,r*2);
    });
    if(P.k>.01){var g2=bx.createRadialGradient(P.sx,P.sy,0,P.sx,P.sy,300);g2.addColorStop(0,'rgba(255,212,94,'+(.18*P.k).toFixed(3)+')');g2.addColorStop(1,'rgba(255,212,94,0)');bx.fillStyle=g2;bx.fillRect(P.sx-300,P.sy-300,600,600)}
    bx.globalCompositeOperation='source-over';
    var R=260,near=[];
    for(var i=0;i<parts.length;i++){
      var p=parts[i];
      if(!reduce){
        p.vx+=Math.sin(ts*.6+p.ph)*2*dt;
        var ddx=P.sx-p.x,ddy=P.sy-p.y,d=Math.sqrt(ddx*ddx+ddy*ddy)||1;
        if(P.k>.01&&d<R){
          var f=(1-d/R)*P.k;
          if(d>46){p.vx+=ddx/d*f*260*dt;p.vy+=ddy/d*f*260*dt}else{p.vx-=ddx/d*140*dt;p.vy-=ddy/d*140*dt}
          near.push(p);
        }
        p.vx*=.985;p.vy+=(p.vy<10?4:-4)*dt;
        p.x+=p.vx*dt;p.y+=p.vy*dt;
        if(p.y>BH+10){p.y=-10;p.x=Math.random()*BW}
        if(p.y<-30){p.y=BH+10}
        if(p.x<-10)p.x=BW+10;if(p.x>BW+10)p.x=-10;
      }
      var glow=1;if(P.k>.01){var dx2=P.sx-p.x,dy2=P.sy-p.y,dd=Math.sqrt(dx2*dx2+dy2*dy2);if(dd<R)glow=1+(1-dd/R)*1.8*P.k}
      bx.globalAlpha=Math.min(1,.4*glow);bx.fillStyle=p.kind?p.c:'#fff';
      if(p.kind){sparkle(bx,p.x,p.y,p.r*2.6*Math.min(glow,2),ts*.4+p.ph);bx.fill()}else{bx.beginPath();bx.arc(p.x,p.y,p.r*Math.min(glow,1.8),0,6.2832);bx.fill()}
    }
    bx.globalAlpha=1;
    if(near.length>1){
      bx.lineWidth=1;
      for(i=0;i<near.length;i++)for(var j=i+1;j<near.length;j++){
        var a=near[i],b2=near[j],lx=a.x-b2.x,ly=a.y-b2.y,ld=lx*lx+ly*ly;
        if(ld<120*120){bx.strokeStyle='rgba(255,255,255,'+((1-Math.sqrt(ld)/120)*.35*P.k).toFixed(3)+')';bx.beginPath();bx.moveTo(a.x,a.y);bx.lineTo(b2.x,b2.y);bx.stroke()}
      }
    }
  }

  var last=performance.now();
  (function frame(now){
    requestAnimationFrame(frame);
    var dt=Math.min(.05,(now-last)/1000);last=now;
    P.sx+=(P.x-P.sx)*Math.min(1,dt*9);P.sy+=(P.y-P.sy)*Math.min(1,dt*9);
    P.k+=((P.on?1:0)-P.k)*Math.min(1,dt*3.5);
    var tx=P.on?clamp((P.sx/BW-.5)*2,-1,1):0;FX.px=(FX.px||0)+(tx-(FX.px||0))*Math.min(1,dt*3);
    drawBg(dt,now);drawPointer(dt);
  })(last);

  /* ---------- spotlight on cards + magnetic buttons ---------- */
  if(fine){
    var pend=null;
    document.addEventListener('pointermove',function(e){
      if(pend)return;pend=requestAnimationFrame(function(){
        pend=null;
        var c=e.target.closest&&e.target.closest('.glass,.tile');
        if(c){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}
        if(reduce)return;
        $$('.btn:not(.cta)').forEach(function(b){
          var r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
          var cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,d=Math.sqrt(dx*dx+dy*dy),R=Math.max(r.width,r.height)*.9;
          if(d<R){b.style.setProperty('--tx',clamp(dx*.22,-9,9).toFixed(1)+'px');b.style.setProperty('--ty',clamp(dy*.3,-7,7).toFixed(1)+'px')}
          else if(b.style.getPropertyValue('--tx')){b.style.removeProperty('--tx');b.style.removeProperty('--ty')}
        });
      });
    },{passive:true});
  }
})();