(function(){
  var SD=window.SD,FX=window.FX;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  var reduce=SD.reduce;
  var NAMES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
  var mf=function(m){return 440*Math.pow(2,(m-69)/12)};
  var noteName=function(m){return NAMES[m%12]+(Math.floor(m/12)-1)};
  function best(k){try{return +localStorage.getItem('snowday-'+k)||0}catch(e){return 0}}
  function setBest(k,v){try{localStorage.setItem('snowday-'+k,String(v))}catch(e){}}
  function ready(){return SD.ensureAc()&&SD.ctx()}
  function pauseBackground(){if(SD.musicOn&&SD.musicOn())SD.setMusic(false)}
  function visFlag(el,thr){var o={v:false};if('IntersectionObserver' in window)new IntersectionObserver(function(es){o.v=es[0].isIntersecting},{threshold:thr||.1}).observe(el);else o.v=true;return o}
  function typing(e){var t=e.target&&e.target.tagName;return t==='INPUT'||t==='TEXTAREA'||t==='SELECT'}

  /* =============================== PIANO =============================== */
  function pianoTone(m,vel,dur){
    if(!ready())return;
    var ac=SD.ctx(),t=ac.currentTime,f=mf(m),d=dur||1.8;
    var g=ac.createGain(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=Math.min(9000,f*7);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3*vel,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    lp.connect(g);g.connect(SD.master());
    [[1,'triangle',1],[2,'sine',.35],[3,'sine',.12],[.5,'sine',.15]].forEach(function(p){
      var o=ac.createOscillator(),pg=ac.createGain();o.type=p[1];o.frequency.value=f*p[0];pg.gain.value=p[2];o.connect(pg);pg.connect(lp);o.start(t);o.stop(t+d+.1)});
  }
  var KEYMAP={a:60,w:61,s:62,e:63,d:64,f:65,t:66,g:67,y:68,h:69,u:70,j:71,k:72,o:73,l:74,p:75,';':76,"'":77};
  var LABEL={};Object.keys(KEYMAP).forEach(function(k){LABEL[KEYMAP[k]]=k.toUpperCase()});
  var piano=$('#piano'),keyEl={},LOW=60,HIGH=84;
  for(var m=LOW;m<=HIGH;m++){
    var black=[1,3,6,8,10].indexOf(m%12)>-1;if(black)continue;
    var wk=document.createElement('div');wk.className='wk';
    var b=document.createElement('button');b.type='button';b.className='key white';b.dataset.m=m;b.setAttribute('aria-label',noteName(m));
    b.innerHTML='<span class="kl">'+(LABEL[m]||'')+'</span>'+(m%12===0?'<span class="kn">'+noteName(m)+'</span>':'');
    wk.appendChild(b);keyEl[m]=b;
    var nb=m+1;if(nb<=HIGH&&[1,3,6,8,10].indexOf(nb%12)>-1){
      var k=document.createElement('button');k.type='button';k.className='key blk';k.dataset.m=nb;k.setAttribute('aria-label',noteName(nb));
      k.innerHTML='<span class="kl">'+(LABEL[nb]||'')+'</span>';wk.appendChild(k);keyEl[nb]=k}
    piano.appendChild(wk);
  }
  var SONG=[[67,1,'We'],[72,1,'wish'],[72,.5,'you'],[74,.5,'a'],[72,.5,'mer'],[71,.5,'ry'],[69,1,'Christ'],[69,1,'mas'],[69,1,'we'],
    [74,1,'wish'],[74,.5,'you'],[76,.5,'a'],[74,.5,'mer'],[72,.5,'ry'],[71,1,'Christ'],[67,1,'mas'],[67,1,'we'],
    [76,1,'wish'],[76,.5,'you'],[77,.5,'a'],[76,.5,'mer'],[74,.5,'ry'],[72,1,'Christ'],[69,1,'mas'],[67,.5,'and'],[67,.5,'a'],
    [69,1,'hap'],[74,1,'py'],[71,1,'New'],[72,3,'Year']];
  var sheet=$('#pSheet'),chips=[],pMsg=$('#pMsg');
  SONG.forEach(function(n,i){var c=document.createElement('div');c.className='chip2';c.innerHTML='<b>'+noteName(n[0])+'</b><small>'+n[2]+'</small>';sheet.appendChild(c);chips.push(c)});
  var guide={on:false,i:0},timers=[],pianoVis=visFlag($('#pianoCard'),.1);
  function msg(t){pMsg.textContent=t}
  function flash(m,ms){var el=keyEl[m];if(!el)return;el.classList.add('down');setTimeout(function(){el.classList.remove('down')},ms||160)}
  function clearMarks(){$$('.key',piano).forEach(function(k){k.classList.remove('next','wrong','down')});chips.forEach(function(c){c.classList.remove('cur','done')})}
  var pwrap=$('.piano-wrap');
  function revealKey(m){var el=keyEl[m];if(!el||pwrap.scrollWidth<=pwrap.clientWidth+4)return;var r=el.getBoundingClientRect(),w=pwrap.getBoundingClientRect(),x=r.left-w.left+pwrap.scrollLeft;pwrap.scrollTo({left:Math.max(0,x-pwrap.clientWidth/2+r.width/2),behavior:reduce?'auto':'smooth'})}
  function showNext(){
    $$('.key.next',piano).forEach(function(k){k.classList.remove('next')});
    chips.forEach(function(c,i){c.classList.toggle('cur',guide.on&&i===guide.i)});
    if(guide.on&&guide.i<SONG.length){
      keyEl[SONG[guide.i][0]].classList.add('next');
      revealKey(SONG[guide.i][0]);
      var c=chips[guide.i];sheet.scrollTo({left:Math.max(0,c.offsetLeft-sheet.clientWidth/2+c.offsetWidth/2),behavior:reduce?'auto':'smooth'});
    }
  }
  function playKey(m){
    pauseBackground();pianoTone(m,.9);flash(m);
    if(!guide.on)return;
    if(m===SONG[guide.i][0]){
      chips[guide.i].classList.add('done');guide.i++;
      if(guide.i>=SONG.length){guide.on=false;showNext();msg('You played the whole song. Merry Christmas!');SD.toast('You played We Wish You a Merry Christmas!');if(SD.award)SD.award('piano');SD.burst(innerWidth/2,innerHeight*.6,70);SD.rain(50)}
      else{showNext();msg('Nice. Next: '+noteName(SONG[guide.i][0])+' ('+SONG[guide.i][2]+')')}
    }else{var el=keyEl[m];el.classList.add('wrong');setTimeout(function(){el.classList.remove('wrong')},350);msg('Look for the glowing key: '+noteName(SONG[guide.i][0]))}
  }
  piano.addEventListener('pointerdown',function(e){var k=e.target.closest('.key');if(!k)return;playKey(+k.dataset.m)});
  piano.addEventListener('pointerover',function(e){if(e.buttons!==1||e.pointerType==='touch')return;var k=e.target.closest('.key');if(k)playKey(+k.dataset.m)});
  document.addEventListener('keydown',function(e){
    if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||typing(e)||!pianoVis.v)return;
    var m=KEYMAP[e.key.toLowerCase()];if(m!==undefined){e.preventDefault();playKey(m)}
  });
  function stopAll(){timers.forEach(clearTimeout);timers=[];guide.on=false;clearMarks();showNext()}
  var BEAT=.52,BARS=['C','F','G','C','C','F','G','C'];
  function playSong(withGuitar){
    stopAll();if(!ready())return;pauseBackground();
    var t=0;
    SONG.forEach(function(n,i){
      timers.push(setTimeout(function(){pianoTone(n[0],.85,Math.max(1,n[1]*BEAT*2.2));flash(n[0],n[1]*BEAT*900);revealKey(n[0]);chips.forEach(function(c,k){c.classList.toggle('cur',k===i)});
        sheet.scrollTo({left:Math.max(0,chips[i].offsetLeft-sheet.clientWidth/2),behavior:'auto'})},t*BEAT*1000));
      t+=n[1];
    });
    if(withGuitar)bars(1,BEAT,.6);
    timers.push(setTimeout(function(){clearMarks();msg('That was We Wish You a Merry Christmas. Press Follow the lights to play it yourself.')},(t+1)*BEAT*1000));
    msg(withGuitar?'Playing the song with guitar chords...':'Playing the song...');
  }
  $('#pGuide').addEventListener('click',function(){stopAll();pauseBackground();ready();guide.on=true;guide.i=0;showNext();msg('Press the glowing key: '+noteName(SONG[0][0])+' ('+SONG[0][2]+'). Use the mouse, touch or the computer keys.')});
  $('#pAuto').addEventListener('click',function(){playSong(false)});
  $('#pBand').addEventListener('click',function(){playSong(true)});
  $('#pStop').addEventListener('click',function(){stopAll();gStopUi();msg('Stopped. Press a key to play.')});

  /* =============================== GUITAR =============================== */
  var OPEN=[82.41,110,146.83,196,246.94,329.63],SNAME=['E','A','D','G','B','E'];
  var CHORDS={C:[-1,3,2,0,1,0],G:[3,2,0,0,0,3],Am:[-1,0,2,2,1,0],F:[1,3,3,2,1,1],D:[-1,-1,0,2,3,2],Em:[0,2,2,0,0,0]};
  var cur='C',cache={},neck=$('#neck'),strEls=[],chordBtns={},fretLabels=[];
  var THICK=[5,4,3.2,2.4,1.8,1.4];
  SNAME.forEach(function(n,i){
    var s=document.createElement('div');s.className='gstr';s.style.top=((i+.5)*100/6)+'%';
    s.innerHTML='<span class="sl">'+n+'</span><i style="height:'+THICK[i]+'px"></i><span class="sf"></span>';
    neck.appendChild(s);strEls.push(s);fretLabels.push($('.sf',s));
  });
  var chordsEl=$('#chords');
  Object.keys(CHORDS).forEach(function(c){var b=document.createElement('button');b.type='button';b.className='chordb';b.textContent=c;b.setAttribute('aria-pressed',c===cur?'true':'false');
    b.addEventListener('click',function(){setChord(c);strum('down',1)});chordsEl.appendChild(b);chordBtns[c]=b});
  function setChord(c){
    cur=c;Object.keys(chordBtns).forEach(function(k){chordBtns[k].setAttribute('aria-pressed',k===c?'true':'false')});
    CHORDS[c].forEach(function(f,i){fretLabels[i].textContent=f<0?'x':f});
  }
  setChord('C');
  function ksBuffer(freq){
    var ac=SD.ctx(),key=Math.round(freq*10);if(cache[key])return cache[key];
    var sr=ac.sampleRate,len=Math.floor(sr*2.2),buf=ac.createBuffer(1,len,sr),d=buf.getChannelData(0),N=Math.max(2,Math.round(sr/freq)),ring=new Float32Array(N),idx=0,i;
    var prev=0;for(i=0;i<N;i++){var r=Math.random()*2-1;prev=prev*.5+r*.5;ring[i]=prev}
    for(var n=0;n<len;n++){var a=ring[idx],b=ring[(idx+1)%N];ring[idx]=(a+b)*.5*.9968;d[n]=a;idx=(idx+1)%N}
    cache[key]=buf;return buf;
  }
  function pluck(i,vel,delay){
    var f=CHORDS[cur][i];if(f<0)return;
    if(!ready())return;var ac=SD.ctx(),src=ac.createBufferSource(),g=ac.createGain(),lp=ac.createBiquadFilter();
    src.buffer=ksBuffer(OPEN[i]*Math.pow(2,f/12));lp.type='lowpass';lp.frequency.value=4200;g.gain.value=.55*vel;
    src.connect(lp);lp.connect(g);g.connect(SD.master());src.start(ac.currentTime+(delay||0));
    var el=strEls[i];setTimeout(function(){el.classList.remove('vib');void el.offsetWidth;el.classList.add('vib')},(delay||0)*1000);
  }
  function strum(dir,vel){
    pauseBackground();
    for(var k=0;k<6;k++){var i=dir==='down'?k:5-k;pluck(i,vel||.9,k*.028)}
  }
  var tracking=false,lastY=0,lastT=0;
  function localY(e){var r=neck.getBoundingClientRect();return (e.clientY-r.top)/r.height*100}
  neck.addEventListener('pointerdown',function(e){tracking=true;lastY=localY(e);lastT=e.timeStamp;try{neck.setPointerCapture(e.pointerId)}catch(x){}
    var i=clamp(Math.floor(lastY/(100/6)),0,5);pluck(i,.9,0)});
  neck.addEventListener('pointermove',function(e){
    if(!tracking)return;var y=localY(e),dt=Math.max(8,e.timeStamp-lastT),vel=clamp(Math.abs(y-lastY)/dt*14,.4,1);
    for(var i=0;i<6;i++){var cy=(i+.5)*100/6;if((lastY<cy&&y>=cy)||(lastY>cy&&y<=cy))pluck(i,vel,0)}
    lastY=y;lastT=e.timeStamp;
  });
  var endTrack=function(){tracking=false};neck.addEventListener('pointerup',endTrack);neck.addEventListener('pointercancel',endTrack);
  neck.addEventListener('keydown',function(e){
    if(e.key>='1'&&e.key<='6'){e.preventDefault();pluck(+e.key-1,.9,0)}
    else if(e.key==='ArrowDown'){e.preventDefault();strum('down',.9)}
    else if(e.key==='ArrowUp'){e.preventDefault();strum('up',.9)}
  });
  var gTimers=[];
  function bars(startBeat,beat,vel){
    BARS.forEach(function(c,b){for(var k=0;k<3;k++){(function(c,k,b){
      var tm=(startBeat+b*3+k)*beat*1000;
      timers.push(setTimeout(function(){setChord(c);strum(k===0?'down':'up',k===0?vel:vel*.8)},tm));
    })(c,k,b)}});
  }
  function gStopUi(){gTimers.forEach(clearTimeout);gTimers=[]}
  $('#gAuto').addEventListener('click',function(){stopAll();if(!ready())return;pauseBackground();bars(0,BEAT,.8);
    timers.push(setTimeout(function(){setChord('C')},(BARS.length*3+1)*BEAT*1000))});
  $('#gStop').addEventListener('click',function(){stopAll();});

  /* =============================== GAME TABS =============================== */
  var panels={catch:$('#g1'),memory:$('#g2'),simon:$('#g3')},tabs=$$('#gameTabs .chip');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(o){var on=o===t;o.classList.toggle('on',on);o.setAttribute('aria-pressed',on?'true':'false')});
    Object.keys(panels).forEach(function(k){panels[k].hidden=k!==t.dataset.g});
    if(t.dataset.g!=='catch')cgStop();if(t.dataset.g!=='simon')sim.running=false;
  })});

  /* =============================== GAME 1: CATCH THE GIFTS =============================== */
  var cv=$('#cgCv'),cx=cv.getContext('2d'),CW=640,CH=420;
  var cg={running:false,score:0,lives:3,time:45,items:[],px:CW/2,tx:CW/2,pw:104,spawn:0,keys:{},last:0};
  var cgVis=visFlag(cv,.3),cgBest=best('catch'),cgStars=[];
  for(var si=0;si<40;si++)cgStars.push({x:Math.random()*CW,y:Math.random()*CH*.7,r:1+Math.random()*2});
  var hud={score:$('#cgScore'),lives:$('#cgLives'),time:$('#cgTime'),best:$('#cgBest')},overlay=$('#cgOver'),overTitle=$('#cgTitle'),overText=$('#cgText'),cgStart=$('#cgStart');
  hud.best.textContent=cgBest;
  function rrect(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  function star5(c,x,y,r){c.beginPath();for(var i=0;i<10;i++){var a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.5:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath()}
  var GCOL=[['#ff5d8f','#ffd45e'],['#7cc8ff','#ffffff'],['#5fe0b7','#ff5d8f'],['#ffd45e','#c8102e']];
  function cgDraw(){
    var g=cx.createLinearGradient(0,0,0,CH);g.addColorStop(0,'#241f6b');g.addColorStop(1,'#6c4fc2');cx.fillStyle=g;cx.fillRect(0,0,CW,CH);
    cx.fillStyle='rgba(255,255,255,.75)';cgStars.forEach(function(s){cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.2832);cx.fill()});
    cx.fillStyle='#fff';cx.fillRect(0,CH-26,CW,26);for(var x=0;x<=CW;x+=64){cx.beginPath();cx.arc(x,CH-26,20,Math.PI,0);cx.fill()}
    cg.items.forEach(function(it){
      cx.save();cx.translate(it.x,it.y);cx.rotate(it.rot);
      if(it.t==='gift'){rrect(cx,-16,-16,32,32,6);cx.fillStyle=it.c[0];cx.fill();cx.fillStyle=it.c[1];cx.fillRect(-3,-16,6,32);cx.fillRect(-16,-3,32,6);cx.beginPath();cx.arc(-6,-19,6,0,6.2832);cx.arc(6,-19,6,0,6.2832);cx.fill()}
      else if(it.t==='star'){cx.shadowColor='#ffd45e';cx.shadowBlur=16;cx.fillStyle='#ffd45e';cx.strokeStyle='#ffd45e';cx.lineWidth=5;cx.lineJoin='round';star5(cx,0,0,17);cx.fill();cx.stroke()}
      else{cx.fillStyle='#2b2b3a';cx.beginPath();cx.arc(0,0,16,0,6.2832);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(-5,-3,3,0,6.2832);cx.arc(5,-3,3,0,6.2832);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(0,9,5,Math.PI*1.15,Math.PI*1.85);cx.stroke()}
      cx.restore();
    });
    var px=cg.px,py=CH-26;
    rrect(cx,px-cg.pw/2,py-58,cg.pw,58,16);cx.fillStyle='#c8102e';cx.fill();
    rrect(cx,px-cg.pw/2-5,py-66,cg.pw+10,18,9);cx.fillStyle='#fff';cx.fill();
    cx.fillStyle='#2a1f63';cx.beginPath();cx.arc(px-14,py-30,3.2,0,6.2832);cx.arc(px+14,py-30,3.2,0,6.2832);cx.fill();
    cx.strokeStyle='#2a1f63';cx.lineWidth=3;cx.lineCap='round';cx.beginPath();cx.arc(px,py-26,9,.15*Math.PI,.85*Math.PI);cx.stroke();
    cx.fillStyle='rgba(255,255,255,.14)';cx.fillRect(0,0,0,0);
  }
  function cgHud(){hud.score.textContent=cg.score;hud.lives.textContent=cg.lives;hud.time.textContent=Math.max(0,Math.ceil(cg.time))}
  function cgStop(){cg.running=false}
  function cgEnd(){
    cg.running=false;if(cg.score>=10&&SD.award)SD.award('catch');var nb=cg.score>cgBest;if(nb){cgBest=cg.score;setBest('catch',cgBest);hud.best.textContent=cgBest}
    overTitle.textContent=cg.lives<=0?'Too much coal!':'Time is up!';
    overText.textContent='You scored '+cg.score+(nb?'. That is a new best!':'. Best: '+cgBest+'.');
    cgStart.textContent='Play again';overlay.hidden=false;
    if(nb&&cg.score>0)SD.burst(innerWidth/2,innerHeight*.5,60);
  }
  function cgStartGame(){
    pauseBackground();ready();
    cg.running=true;cg.score=0;cg.lives=3;cg.time=45;cg.items=[];cg.spawn=0;cg.px=cg.tx=CW/2;cg.last=performance.now();overlay.hidden=true;cgHud();requestAnimationFrame(cgLoop);
  }
  function cgLoop(now){
    if(!cg.running){cgDraw();return}
    var dt=Math.min(.05,(now-cg.last)/1000);cg.last=now;
    if(!cgVis.v){requestAnimationFrame(cgLoop);return}
    cg.time-=dt;if(cg.time<=0){cg.time=0;cgHud();cgDraw();cgEnd();return}
    if(cg.keys.ArrowLeft)cg.tx-=520*dt;if(cg.keys.ArrowRight)cg.tx+=520*dt;
    cg.tx=clamp(cg.tx,cg.pw/2,CW-cg.pw/2);cg.px+=(cg.tx-cg.px)*Math.min(1,dt*14);
    cg.spawn-=dt;
    if(cg.spawn<=0){cg.spawn=Math.max(.32,.85-(45-cg.time)*.012);var r=Math.random(),t=r<.68?'gift':r<.8?'star':'coal';
      cg.items.push({x:24+Math.random()*(CW-48),y:-24,vy:130+(45-cg.time)*3.2+Math.random()*60,t:t,rot:(Math.random()-.5)*.6,vr:(Math.random()-.5)*2,c:GCOL[Math.floor(Math.random()*GCOL.length)]})}
    for(var i=cg.items.length-1;i>=0;i--){
      var it=cg.items[i];it.y+=it.vy*dt;it.rot+=it.vr*dt;
      if(it.y>=CH-92&&it.y<=CH-30&&Math.abs(it.x-cg.px)<cg.pw/2+8){
        if(it.t==='gift')cg.score+=1;else if(it.t==='star')cg.score+=5;else{cg.lives--;if(SD.hasAc()){var ac=SD.ctx(),o=ac.createOscillator(),gn=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(180,ac.currentTime);o.frequency.exponentialRampToValueAtTime(70,ac.currentTime+.25);gn.gain.setValueAtTime(.12,ac.currentTime);gn.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.28);o.connect(gn);gn.connect(SD.master());o.start();o.stop(ac.currentTime+.3)}}
        if(it.t!=='coal'&&SD.hasAc())SD.bell();
        cg.items.splice(i,1);cgHud();if(cg.lives<=0){cgDraw();cgEnd();return}continue}
      if(it.y>CH+30)cg.items.splice(i,1);
    }
    cgDraw();requestAnimationFrame(cgLoop);
  }
  cgStart.addEventListener('click',cgStartGame);
  function cgPointer(e){var r=cv.getBoundingClientRect();cg.tx=(e.clientX-r.left)/r.width*CW}
  cv.addEventListener('pointermove',cgPointer);cv.addEventListener('pointerdown',cgPointer);
  document.addEventListener('keydown',function(e){if(cg.running&&cgVis.v&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();cg.keys[e.key]=true}});
  document.addEventListener('keyup',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight')cg.keys[e.key]=false});
  cgDraw();

  /* =============================== GAME 2: MEMORY MATCH =============================== */
  var SYM=[['★','Star','#ffd45e'],['✿','Flower','#5fe0b7'],['♥','Heart','#ff5d8f'],['♪','Note','#c9a8ff'],['♦','Diamond','#ff9f5d'],['✻','Snowflake','#7cc8ff']];
  var memGrid=$('#memGrid'),mem={cards:[],first:null,lock:false,moves:0,pairs:0,t0:0,timer:null},memMoves=$('#memMoves'),memTime=$('#memTime'),memBest=$('#memBest'),memMsg=$('#memMsg');
  var memBestV=best('memory');memBest.textContent=memBestV||'-';
  function memNew(){
    clearInterval(mem.timer);mem.first=null;mem.lock=false;mem.moves=0;mem.pairs=0;mem.t0=0;memMoves.textContent='0';memTime.textContent='0';memMsg.textContent='Find all six pairs.';
    var deck=[];SYM.forEach(function(s,i){deck.push(i,i)});
    for(var i=deck.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=deck[i];deck[i]=deck[j];deck[j]=t}
    memGrid.innerHTML='';mem.cards=deck.map(function(d,i){
      var b=document.createElement('button');b.type='button';b.className='mcard';b.setAttribute('aria-label','Card '+(i+1)+', face down');
      b.innerHTML='<span class="mfront"></span><span class="mback" style="color:'+SYM[d][2]+'">'+SYM[d][0]+'</span>';
      b.addEventListener('click',function(){memFlip(i)});memGrid.appendChild(b);return {el:b,d:d,open:false,done:false};
    });
  }
  function memFlip(i){
    var c=mem.cards[i];if(mem.lock||c.open||c.done)return;
    if(!mem.t0){mem.t0=Date.now();mem.timer=setInterval(function(){memTime.textContent=Math.floor((Date.now()-mem.t0)/1000)},500)}
    pauseBackground();c.open=true;c.el.classList.add('on');c.el.setAttribute('aria-label','Card '+(i+1)+', '+SYM[c.d][1]);
    if(SD.hasAc())pianoTone(72+c.d*2,.5,.6);
    if(mem.first===null){mem.first=i;return}
    var a=mem.cards[mem.first];mem.moves++;memMoves.textContent=mem.moves;
    if(a.d===c.d){a.done=c.done=true;a.el.classList.add('ok');c.el.classList.add('ok');mem.first=null;mem.pairs++;
      var r=c.el.getBoundingClientRect();SD.burst(r.left+r.width/2,r.top+r.height/2,22);
      if(mem.pairs===SYM.length){clearInterval(mem.timer);var secs=Math.floor((Date.now()-mem.t0)/1000),nb=!memBestV||mem.moves<memBestV;
        if(nb){memBestV=mem.moves;setBest('memory',memBestV);memBest.textContent=memBestV}
        memMsg.textContent='You won in '+mem.moves+' moves and '+secs+' seconds'+(nb?'. New best!':'.');SD.burst(innerWidth/2,innerHeight*.5,70);if(SD.award)SD.award('memory')}}
    else{mem.lock=true;setTimeout(function(){[a,c].forEach(function(x,k){x.open=false;x.el.classList.remove('on');x.el.setAttribute('aria-label','Card '+((k?i:mem.cards.indexOf(a))+1)+', face down')});mem.first=null;mem.lock=false},800)}
  }
  $('#memNew').addEventListener('click',memNew);memNew();

  /* =============================== GAME 3: LIGHT SEQUENCE =============================== */
  var pads=$$('#simPad .pad'),SF=[262,330,392,523],simMsg=$('#simMsg'),simRound=$('#simRound'),simBestEl=$('#simBest'),simBestV=best('simon');simBestEl.textContent=simBestV;
  var sim={seq:[],idx:0,showing:false,running:false,timers:[]},simVis=visFlag($('#g3'),.2);
  function simTone(i,d){
    if(!ready())return;var ac=SD.ctx(),t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=SF[i];
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+(d||.4));o.connect(g);g.connect(SD.master());o.start(t);o.stop(t+(d||.4)+.05);
  }
  function simLight(i,ms){pads[i].classList.add('lit');simTone(i,ms/1000+.1);setTimeout(function(){pads[i].classList.remove('lit')},ms)}
  function simNext(){
    sim.seq.push(Math.floor(Math.random()*4));sim.idx=0;sim.showing=true;simRound.textContent=sim.seq.length;simMsg.textContent='Watch the lights...';
    var gap=Math.max(320,650-sim.seq.length*22);
    sim.seq.forEach(function(s,k){sim.timers.push(setTimeout(function(){simLight(s,gap*.7)},700+k*gap))});
    sim.timers.push(setTimeout(function(){sim.showing=false;simMsg.textContent='Your turn. Repeat the lights.'},700+sim.seq.length*gap));
  }
  function simPress(i){
    if(!sim.running||sim.showing){return}
    simLight(i,220);
    if(sim.seq[sim.idx]===i){
      sim.idx++;
      if(sim.idx===sim.seq.length){sim.showing=true;simMsg.textContent='Great!';if(sim.seq.length>=5&&SD.award)SD.award('simon');
        if(sim.seq.length>simBestV){simBestV=sim.seq.length;setBest('simon',simBestV);simBestEl.textContent=simBestV}
        sim.timers.push(setTimeout(simNext,800))}
    }else{
      sim.running=false;var n=sim.seq.length-1;simMsg.textContent='Oops. You reached round '+Math.max(1,sim.seq.length)+'. Press Start to try again.';
      if(SD.hasAc()){var ac=SD.ctx(),o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.value=110;g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.5);o.connect(g);g.connect(SD.master());o.start();o.stop(ac.currentTime+.55)}
      if(n>=3)SD.burst(innerWidth/2,innerHeight*.5,40);
    }
  }
  pads.forEach(function(p,i){p.addEventListener('click',function(){simPress(i)})});
  $('#simStart').addEventListener('click',function(){
    sim.timers.forEach(clearTimeout);sim.timers=[];pauseBackground();ready();sim.seq=[];sim.running=true;sim.showing=true;simNext();
  });
  document.addEventListener('keydown',function(e){
    if(e.key>='1'&&e.key<='4'&&simVis.v&&!panels.simon.hidden&&!typing(e)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){simPress(+e.key-1)}
  });
})();