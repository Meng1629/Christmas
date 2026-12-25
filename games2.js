/* More games: Santa flight, Snowman pop, Christmas quiz */
(function(){
  var SD=window.SD||{},FX=window.FX||{},reduce=SD.reduce;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  function best(k){try{return +localStorage.getItem('snowday-'+k)||0}catch(e){return 0}}
  function setBest(k,v){try{localStorage.setItem('snowday-'+k,String(v))}catch(e){}}
  function award(id){if(SD.award)SD.award(id)}
  function L(en){return en}
  var P={flap:$('#g4'),pop:$('#g5'),quiz:$('#g6')};
  if(!P.flap)return;
  var allPanels=['#g1','#g2','#g3','#g4','#g5','#g6'].map(function(q){return $(q)});

  /* ---- tabs: show our panels, stop our games when leaving ---- */
  $$('#gameTabs .chip').forEach(function(t){
    t.addEventListener('click',function(){
      var g=t.dataset.g;
      if(P[g]){allPanels.forEach(function(p){if(p)p.hidden=true});P[g].hidden=false}
      if(g!=='flap')flapStop();if(g!=='pop')popStop();
      if(g==='quiz'&&!qz.started)quizStart();
    });
  });

  /* ================= SANTA FLIGHT ================= */
  var fc=$('#fgCv'),fx=fc.getContext('2d'),FW=640,FH=420,GROUND=26;
  var fOver=$('#fgOver'),fTitle=$('#fgTitle'),fText=$('#fgText'),fStart=$('#fgStart'),fScore=$('#fgScore'),fBestEl=$('#fgBest');
  var fBest=best('flap');fBestEl.textContent=fBest;
  var F={run:false,y:200,vy:0,pipes:[],score:0,t:0,spawn:0,last:0,raf:0,stars:[]};
  for(var i=0;i<40;i++)F.stars.push({x:Math.random()*FW,y:Math.random()*FH*.7,r:1+Math.random()*2});
  var SX=150,SW=58,SHH=32,PW=64,GAP=150;
  function flapStop(){F.run=false;cancelAnimationFrame(F.raf)}
  function flapReset(){F.y=FH/2-20;F.vy=0;F.pipes=[];F.score=0;F.t=0;F.spawn=.6;fScore.textContent='0'}
  function flapBegin(){flapReset();F.run=true;fOver.hidden=true;F.last=performance.now();cancelAnimationFrame(F.raf);F.raf=requestAnimationFrame(flapLoop)}
  function flap(){if(!F.run)return;F.vy=-330;if(SD.hasAc&&SD.hasAc()&&FX.chime&&Math.random()<.15)FX.chime()}
  function flapEnd(){
    F.run=false;var nb=F.score>fBest;if(nb){fBest=F.score;setBest('flap',fBest);fBestEl.textContent=fBest}
    if(F.score>=5)award('flap');
    fTitle.textContent='Crash!';fText.textContent='You scored '+F.score+(nb?'. That is a new best!':'. Best: '+fBest+'.');fStart.textContent='Play again';fOver.hidden=false;
    flapDraw();
  }
  function flapLoop(ts){
    if(!F.run)return;
    var dt=Math.min(.033,(ts-F.last)/1000||.016);F.last=ts;F.t+=dt;
    F.vy+=1050*dt;F.y+=F.vy*dt;
    var speed=150+Math.min(90,F.score*5);
    F.spawn-=dt;if(F.spawn<=0){F.pipes.push({x:FW+10,gy:clamp(90+Math.random()*(FH-GROUND-180),90,FH-GROUND-90),done:false});F.spawn=1.55-Math.min(.35,F.score*.02)}
    for(var i=F.pipes.length-1;i>=0;i--){var p=F.pipes[i];p.x-=speed*dt;
      if(!p.done&&p.x+PW<SX){p.done=true;F.score++;fScore.textContent=F.score;if(SD.hasAc&&SD.hasAc()&&FX.chime)FX.chime()}
      if(p.x<-PW-10)F.pipes.splice(i,1);
      var hit=SX+SW-8>p.x&&SX+8<p.x+PW&&(F.y+4<p.gy-GAP/2||F.y+SHH-4>p.gy+GAP/2);
      if(hit){flapEnd();return}}
    if(F.y+SHH>FH-GROUND||F.y<-20){flapEnd();return}
    flapDraw();F.raf=requestAnimationFrame(flapLoop);
  }
  function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  function flapDraw(){
    var c=fx,g=c.createLinearGradient(0,0,0,FH);g.addColorStop(0,'#241f6b');g.addColorStop(1,'#6c4fc2');c.fillStyle=g;c.fillRect(0,0,FW,FH);
    c.fillStyle='rgba(255,255,255,.75)';F.stars.forEach(function(s){c.beginPath();c.arc(s.x,s.y,s.r,0,6.2832);c.fill()});
    c.fillStyle='#fff3c4';c.beginPath();c.arc(540,70,26,0,6.2832);c.fill();
    F.pipes.forEach(function(p){
      var top=p.gy-GAP/2,bot=p.gy+GAP/2;
      /* top: icy candy-cane pillar */
      rr(c,p.x,-10,PW,top+10,10);c.fillStyle='#bfe6ff';c.fill();c.strokeStyle='#2a1f63';c.lineWidth=3;c.stroke();
      rr(c,p.x-6,top-22,PW+12,24,8);c.fillStyle='#fff';c.fill();c.stroke();
      c.fillStyle='rgba(255,93,143,.55)';for(var y=top-40;y>-20;y-=26){c.fillRect(p.x+4,y,PW-8,10)}
      /* bottom: brick chimney */
      rr(c,p.x,bot+20,PW,FH-GROUND-bot-20+10,8);c.fillStyle='#c1503f';c.fill();c.stroke();
      c.strokeStyle='rgba(42,31,99,.35)';c.lineWidth=2;for(var y2=bot+36;y2<FH-GROUND;y2+=18){c.beginPath();c.moveTo(p.x+3,y2);c.lineTo(p.x+PW-3,y2);c.stroke()}
      c.strokeStyle='#2a1f63';c.lineWidth=3;rr(c,p.x-6,bot,PW+12,24,8);c.fillStyle='#fff';c.fill();c.stroke();
    });
    c.fillStyle='#fff';c.fillRect(0,FH-GROUND,FW,GROUND);for(var x=0;x<=FW;x+=64){c.beginPath();c.arc(x,FH-GROUND,20,Math.PI,0);c.fill()}
    /* sleigh */
    c.save();c.translate(SX+SW/2,F.y+SHH/2);c.rotate(clamp(F.vy/700,-.5,.7));
    c.lineJoin='round';c.lineCap='round';c.strokeStyle='#2a1f63';c.lineWidth=3;
    c.fillStyle='#ff5d8f';c.beginPath();c.moveTo(-26,-6);c.quadraticCurveTo(-26,16,-6,16);c.lineTo(24,16);c.quadraticCurveTo(32,16,28,8);c.quadraticCurveTo(18,4,16,-6);c.closePath();c.fill();c.stroke();
    c.strokeStyle='#ffd45e';c.lineWidth=4;c.beginPath();c.moveTo(-30,22);c.lineTo(28,22);c.quadraticCurveTo(36,22,34,14);c.stroke();c.beginPath();c.moveTo(-14,16);c.lineTo(-14,22);c.moveTo(16,16);c.lineTo(16,22);c.stroke();
    c.fillStyle='#ffd9b8';c.strokeStyle='#2a1f63';c.lineWidth=3;c.beginPath();c.arc(0,-12,10,0,6.2832);c.fill();c.stroke();
    c.fillStyle='#ff3d5e';c.beginPath();c.moveTo(-11,-14);c.quadraticCurveTo(0,-34,11,-14);c.closePath();c.fill();c.stroke();
    c.fillStyle='#fff';c.beginPath();c.arc(12,-20,4,0,6.2832);c.fill();c.fillRect(-12,-16,24,5);
    c.fillStyle='#2a1f63';c.fillRect(-4,-12,2,2);c.fillRect(3,-12,2,2);
    c.restore();
  }
  fStart.addEventListener('click',function(){flapBegin()});
  function flapInput(e){if(!F.run)return;flap()}
  fc.addEventListener('pointerdown',function(e){e.preventDefault();flapInput()});
  fc.style.touchAction='manipulation';
  document.addEventListener('keydown',function(e){
    if(P.flap.hidden)return;var tag=(e.target&&e.target.tagName)||'';if(/INPUT|TEXTAREA|SELECT/.test(tag))return;
    if(e.key===' '||e.key==='ArrowUp'){if(F.run){e.preventDefault();flap()}else if(!fOver.hidden&&e.key===' '&&document.activeElement!==fStart){e.preventDefault();flapBegin()}}
  });
  flapDraw();

  /* ================= SNOWMAN POP ================= */
  var grid=$('#pgGrid'),pOver=$('#pgOver'),pTitle=$('#pgTitle'),pText=$('#pgText'),pStart=$('#pgStart'),pScore=$('#pgScore'),pTime=$('#pgTime'),pBestEl=$('#pgBest');
  var pBest=best('pop');pBestEl.textContent=pBest;
  var SNOW='<svg viewBox="0 0 60 70" aria-hidden="true"><g stroke="#2a1f63" stroke-width="3" stroke-linejoin="round"><circle cx="30" cy="50" r="17" fill="#fff"/><circle cx="30" cy="26" r="13" fill="#fff"/><rect x="18" y="9" width="24" height="5" rx="2" fill="#2a1f63"/><rect x="22" y="-2" width="16" height="13" rx="3" fill="#2a1f63"/><path d="M30 28 L44 31 L30 33Z" fill="#ff9a3c"/></g><circle cx="25" cy="24" r="2" fill="#2a1f63"/><circle cx="35" cy="24" r="2" fill="#2a1f63"/><path d="M14 40 Q30 50 46 40" fill="none" stroke="#ff5d8f" stroke-width="6" stroke-linecap="round"/></svg>';
  var COAL='<svg viewBox="0 0 60 70" aria-hidden="true"><circle cx="30" cy="44" r="22" fill="#2b2b3a" stroke="#2a1f63" stroke-width="3"/><path d="M18 36 l9 4 M42 36 l-9 4" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="23" cy="43" r="3" fill="#fff"/><circle cx="37" cy="43" r="3" fill="#fff"/><path d="M22 56 Q30 49 38 56" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
  var holes=[];
  for(var hI=0;hI<9;hI++)(function(i){
    var b=document.createElement('button');b.type='button';b.className='hole';b.setAttribute('aria-label','Snow hole '+(i+1));
    b.innerHTML='<span class="hbox"><span class="pop"></span></span><span class="hrim"></span>';
    grid.appendChild(b);var o={el:b,pop:b.querySelector('.pop'),kind:null,t:0};holes.push(o);
    b.addEventListener('pointerdown',function(e){e.preventDefault();hit(o)});
    b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();hit(o)}});
  })(hI);
  var PG={run:false,score:0,time:30,tm:null,sp:null,end:0};
  function popStop(){PG.run=false;clearInterval(PG.tm);clearTimeout(PG.sp);holes.forEach(down)}
  function down(o){o.kind=null;clearTimeout(o.t);o.el.classList.remove('up','coal','hit');o.pop.innerHTML=''}
  function up(o,kind,ms){
    o.kind=kind;o.pop.innerHTML=kind==='coal'?COAL:SNOW;o.el.classList.toggle('coal',kind==='coal');o.el.classList.remove('hit');
    void o.el.offsetWidth;o.el.classList.add('up');clearTimeout(o.t);o.t=setTimeout(function(){down(o)},ms);
  }
  function hit(o){
    if(!PG.run||!o.kind)return;
    var k=o.kind;clearTimeout(o.t);o.kind=null;o.el.classList.add('hit');setTimeout(function(){if(!o.kind)down(o)},220);
    if(k==='coal'){PG.score=Math.max(0,PG.score-2);o.el.classList.add('shake');setTimeout(function(){o.el.classList.remove('shake')},350)}
    else{PG.score++;if(SD.hasAc&&SD.hasAc()&&FX.chime&&Math.random()<.4)FX.chime();try{var r=o.el.getBoundingClientRect();if(SD.burst&&Math.random()<.5)SD.burst(r.left+r.width/2,r.top+r.height/3,8)}catch(e){}}
    pScore.textContent=PG.score;
  }
  function spawn(){
    if(!PG.run)return;
    var free=holes.filter(function(h){return !h.kind});
    if(free.length){var o=free[Math.floor(Math.random()*free.length)];up(o,Math.random()<.2?'coal':'snow',650+Math.random()*550-Math.min(250,(30-PG.time)*8))}
    PG.sp=setTimeout(spawn,Math.max(260,620-(30-PG.time)*10)+Math.random()*180);
  }
  function popBegin(){
    popStop();PG.run=true;PG.score=0;PG.time=30;pScore.textContent='0';pTime.textContent='30';pOver.hidden=true;PG.end=Date.now()+30000;
    PG.tm=setInterval(function(){PG.time=Math.max(0,Math.ceil((PG.end-Date.now())/1000));pTime.textContent=PG.time;if(PG.time<=0)popEnd()},200);
    spawn();
  }
  function popEnd(){
    clearInterval(PG.tm);clearTimeout(PG.sp);PG.run=false;holes.forEach(down);
    var nb=PG.score>pBest;if(nb){pBest=PG.score;setBest('pop',pBest);pBestEl.textContent=pBest}
    if(PG.score>=15)award('pop');
    pTitle.textContent='Time is up!';pText.textContent='You scored '+PG.score+(nb?'. That is a new best!':'. Best: '+pBest+'.');pStart.textContent='Play again';pOver.hidden=false;
  }
  pStart.addEventListener('click',popBegin);

  /* ================= CHRISTMAS QUIZ ================= */
  var QS=[
    {q:['Which country started the tradition of decorated Christmas trees?'],o:[['Germany'],['Brazil'],['Japan'],['Egypt']],a:0},
    {q:['In the famous song, which reindeer has a shiny red nose?'],o:[['Rudolph'],['Dasher'],['Comet'],['Prancer']],a:0},
    {q:['On which date is Christmas Day in most countries?'],o:[['24 December'],['25 December'],['1 January'],['31 December']],a:1},
    {q:['Which song was first published as "One Horse Open Sleigh"?'],o:[['Jingle Bells','Jingle Bells'],['Silent Night','Silent Night'],['Deck the Halls','Deck the Halls'],['Joy to the World','Joy to the World']],a:0},
    {q:['Which plant with red berries is a classic Christmas decoration?'],o:[['Holly'],['Bamboo'],['Lotus'],['Cactus']],a:0},
    {q:['What do people hang by the fireplace to receive small gifts?'],o:[['A stocking'],['A basket'],['A hat'],['A lantern']],a:0},
    {q:['What are the usual colours of a candy cane?'],o:[['Red and white'],['Blue and yellow'],['Green and black'],['Purple and orange']],a:0},
    {q:['What is the name for the four weeks before Christmas?'],o:[['Advent'],['Harvest'],['Lent'],['Carnival']],a:0},
    {q:['Which spiced cookie is often baked in the shape of little people and houses?'],o:[['Gingerbread'],['Macaron'],['Shortbread'],['Wafer']],a:0},
    {q:['Which country is famous for starting Christmas celebrations as early as September?'],o:[['The Philippines'],['Iceland'],['Canada'],['Peru']],a:0}
  ];
  var QN=8,qz={started:false,order:[],i:0,score:0,answered:false,done:false,cur:null};
  var qBox=$('#qzBox'),qCount=$('#qzCount'),qScore=$('#qzScore'),qBestEl=$('#qzBest');
  var qBest=best('quiz');qBestEl.textContent=qBest;
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function quizStart(){
    qz.started=true;qz.done=false;qz.i=0;qz.score=0;qz.answered=false;
    qz.order=shuffle(QS.map(function(_,i){return i})).slice(0,QN);qScore.textContent='0';quizRender();
  }
  function quizRender(){
    qBox.innerHTML='';qCount.setAttribute('data-notr','');
    if(qz.done){
      var nb=qz.score>qBest;
      var d=document.createElement('div');d.className='qz-end';
      d.innerHTML='<h3></h3><p></p><button class="btn" type="button"></button>';
      d.querySelector('h3').textContent=qz.score>=QN-1?L('Christmas genius!'):qz.score>=QN/2?L('Well done!'):L('Nice try!');
      d.querySelector('p').textContent=L('You answered '+qz.score+' of '+QN+' correctly.'+(nb?' That is a new best!':''));
      d.querySelector('button').textContent=L('Play again');d.querySelector('button').addEventListener('click',quizStart);
      qBox.appendChild(d);qCount.textContent=L('Finished');return;
    }
    var Q=QS[qz.order[qz.i]];
    var opts=Q.o.map(function(o,i){return {t:o,c:i===Q.a}});
    if(!qz.opts||qz.optsFor!==qz.i){qz.opts=shuffle(opts);qz.optsFor=qz.i}
    qCount.textContent=L('Question '+(qz.i+1)+' of '+QN);
    var h=document.createElement('h3');h.className='qz-q';h.textContent=L(Q.q[0],Q.q[1]);qBox.appendChild(h);
    var ul=document.createElement('div');ul.className='qz-opts';
    qz.opts.forEach(function(o){
      var b=document.createElement('button');b.type='button';b.className='qz-o';b.textContent=L(o.t[0],o.t[1]);b.dataset.c=o.c?'1':'0';
      b.addEventListener('click',function(){answer(b,o.c)});ul.appendChild(b);
    });
    qBox.appendChild(ul);
    var fb=document.createElement('p');fb.className='qz-fb';fb.id='qzFb';qBox.appendChild(fb);
    if(qz.answered){/* language switch after answering: keep it simple, go on */}
  }
  function answer(btn,ok){
    if(qz.answered)return;qz.answered=true;
    $$('.qz-o',qBox).forEach(function(b){b.disabled=true;if(b.dataset.c==='1')b.classList.add('right')});
    var fb=$('#qzFb');
    if(ok){qz.score++;qScore.textContent=qz.score;btn.classList.add('right');fb.textContent=L('Correct!');if(SD.hasAc&&SD.hasAc()&&FX.chime)FX.chime();try{var r=btn.getBoundingClientRect();if(SD.burst)SD.burst(r.left+r.width/2,r.top,14)}catch(e){}}
    else{btn.classList.add('wrong');fb.textContent=L('Not quite. The right answer is highlighted.')}
    var n=document.createElement('button');n.type='button';n.className='btn qz-next';n.textContent=qz.i>=QN-1?L('See my score'):L('Next question');
    n.addEventListener('click',function(){
      qz.answered=false;qz.i++;
      if(qz.i>=QN){qz.done=true;var nb=qz.score>qBest;if(nb){qBest=qz.score;setBest('quiz',qBest);qBestEl.textContent=qBest}if(qz.score>=7)award('quiz')}
      quizRender();
    });
    qBox.appendChild(n);n.focus({preventScroll:true});
  }
  
})();