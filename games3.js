/* Two more games: Gift stacker, Sleigh dash.
   Runs after play.js and games2.js, and owns showing/hiding ALL eight game
   panels when a tab is clicked, since the earlier two scripts only know
   about their own panels. */
(function(){
  var SD=window.SD||{},FX=window.FX||{};
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  function best(k){try{return +localStorage.getItem('snowday-'+k)||0}catch(e){return 0}}
  function setBest(k,v){try{localStorage.setItem('snowday-'+k,String(v))}catch(e){}}
  function award(id){if(SD.award)SD.award(id)}
  var skPanel=$('#g7'),dgPanel=$('#g8');
  if(!skPanel||!dgPanel)return;
  var ALL=['#g1','#g2','#g3','#g4','#g5','#g6','#g7','#g8'].map(function(s){return $(s)});

  $$('#gameTabs .chip').forEach(function(t){
    t.addEventListener('click',function(){
      var g=t.dataset.g;
      ALL.forEach(function(p){if(p)p.hidden=true});
      if(g==='stack')skPanel.hidden=false;
      else if(g==='dash')dgPanel.hidden=false;
      else{var m={catch:'#g1',memory:'#g2',simon:'#g3',flap:'#g4',pop:'#g5',quiz:'#g6'}[g];if(m)$(m).hidden=false}
      if(g!=='stack')skStop();
      if(g!=='dash')dgStop();
    });
  });

  function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}

  /* ================= GIFT STACKER ================= */
  var kc=$('#skCv'),kx=kc.getContext('2d'),KW=640,KH=420;
  var kOver=$('#skOver'),kTitle=$('#skTitle'),kText=$('#skText'),kStart=$('#skStart'),kScoreEl=$('#skScore'),kBestEl=$('#skBest');
  var kBest=best('stack');kBestEl.textContent=kBest;
  var COLS=['#ff5d8f','#ffd45e','#5fe0b7','#7cc8ff','#c9a8ff','#ff8f6b'];
  var SK={run:false,stack:[],cur:null,dir:1,speed:0,score:0,cam:0,raf:0,last:0};
  var BASE_W=160,BOX_H=34;
  function skReset(){
    SK.stack=[{x:KW/2-BASE_W/2,w:BASE_W,c:COLS[0]}];
    SK.score=0;SK.cam=0;kScoreEl.textContent='0';
    skNext();
  }
  function skNext(){
    var top=SK.stack[SK.stack.length-1];
    SK.cur={x:0,w:top.w,c:COLS[SK.stack.length%COLS.length],y:SK.stack.length};
    SK.dir=SK.stack.length%2?1:-1;
    SK.cur.x=SK.dir>0?-top.w:KW;
    SK.speed=170+Math.min(260,SK.stack.length*9);
  }
  function skStop(){SK.run=false;cancelAnimationFrame(SK.raf)}
  function skBegin(){skStop();skReset();SK.run=true;kOver.hidden=true;SK.last=performance.now();SK.raf=requestAnimationFrame(skLoop)}
  function skDrop(){
    if(!SK.run)return;
    var top=SK.stack[SK.stack.length-1],cur=SK.cur;
    var left=Math.max(top.x,cur.x),right=Math.min(top.x+top.w,cur.x+cur.w),overlap=right-left;
    if(overlap<14){skEnd();return}
    SK.stack.push({x:left,w:overlap,c:cur.c});
    SK.score++;kScoreEl.textContent=SK.score;
    if(SD.hasAc&&SD.hasAc()&&FX.chime&&SK.score%3===0)FX.chime();
    if(SK.score>0&&SK.score%12===0)award('stack');
    skNext();
  }
  function skEnd(){
    SK.run=false;var nb=SK.score>kBest;if(nb){kBest=SK.score;setBest('stack',kBest);kBestEl.textContent=kBest}
    kTitle.textContent='Tower down!';kText.textContent='You stacked '+SK.score+(nb?'. That is a new best!':'. Best: '+kBest+'.');kStart.textContent='Play again';kOver.hidden=false;
  }
  function skLoop(ts){
    if(!SK.run)return;
    var dt=Math.min(.033,(ts-SK.last)/1000||.016);SK.last=ts;
    SK.cur.x+=SK.dir*SK.speed*dt;
    var top=SK.stack[SK.stack.length-1];
    if(SK.dir>0&&SK.cur.x>KW)SK.cur.x=-SK.cur.w;
    if(SK.dir<0&&SK.cur.x+SK.cur.w<0)SK.cur.x=KW;
    var targetCam=Math.max(0,(SK.stack.length-5)*BOX_H);
    SK.cam+=(targetCam-SK.cam)*Math.min(1,dt*6);
    skDraw();
    SK.raf=requestAnimationFrame(skLoop);
  }
  function skDraw(){
    var c=kx,g=c.createLinearGradient(0,0,0,KH);g.addColorStop(0,'#241f6b');g.addColorStop(1,'#4a3f8a');
    c.fillStyle=g;c.fillRect(0,0,KW,KH);
    c.save();c.translate(0,SK.cam);
    SK.stack.forEach(function(b,i){
      var y=KH-40-(i+1)*BOX_H;
      rr(c,b.x,y,b.w,BOX_H-4,6);c.fillStyle=b.c;c.fill();
      c.strokeStyle='rgba(42,31,99,.6)';c.lineWidth=2;c.stroke();
      c.fillStyle='rgba(255,255,255,.85)';c.fillRect(b.x+b.w/2-4,y,8,BOX_H-4);
      c.fillRect(b.x,y+BOX_H/2-6,b.w,8);
    });
    if(SK.cur){
      var y=KH-40-(SK.cur.y+1)*BOX_H;
      rr(c,SK.cur.x,y,SK.cur.w,BOX_H-4,6);c.fillStyle=SK.cur.c;c.fill();
      c.strokeStyle='rgba(42,31,99,.6)';c.lineWidth=2;c.stroke();
      c.fillStyle='rgba(255,255,255,.85)';c.fillRect(SK.cur.x+SK.cur.w/2-4,y,8,BOX_H-4);
      c.fillRect(SK.cur.x,y+BOX_H/2-6,SK.cur.w,8);
    }
    c.restore();
    c.fillStyle='rgba(255,255,255,.08)';c.fillRect(0,KH-38,KW,38);
  }
  kStart.addEventListener('click',skBegin);
  kc.addEventListener('pointerdown',function(e){e.preventDefault();skDrop()});
  kc.style.touchAction='manipulation';
  document.addEventListener('keydown',function(e){
    if(skPanel.hidden)return;var tag=(e.target&&e.target.tagName)||'';if(/INPUT|TEXTAREA|SELECT/.test(tag))return;
    if(e.key===' '||e.key==='ArrowUp'){if(SK.run){e.preventDefault();skDrop()}else if(!kOver.hidden&&e.key===' '&&document.activeElement!==kStart){e.preventDefault();skBegin()}}
  });
  skReset();skDraw();

  /* ================= SLEIGH DASH ================= */
  var dc=$('#dgCv'),dx=dc.getContext('2d'),DW=640,DH=420,LANES=3,LW=DW/LANES;
  var dOver=$('#dgOver'),dTitle=$('#dgTitle'),dText=$('#dgText'),dStart=$('#dgStart'),dScoreEl=$('#dgScore'),dLivesEl=$('#dgLives'),dBestEl=$('#dgBest');
  var dBest=best('dash');dBestEl.textContent=dBest;
  var DG={run:false,lane:1,targetLane:1,lx:LW*1.5,items:[],lives:3,score:0,t:0,spawn:0,last:0,raf:0,inv:0};
  function dgStop(){DG.run=false;cancelAnimationFrame(DG.raf)}
  function dgReset(){DG.lane=1;DG.targetLane=1;DG.lx=LW*1.5;DG.items=[];DG.lives=3;DG.score=0;DG.t=0;DG.spawn=.9;DG.inv=1;dScoreEl.textContent='0';dLivesEl.textContent='3'}
  function dgBegin(){dgStop();dgReset();DG.run=true;dOver.hidden=true;DG.last=performance.now();DG.raf=requestAnimationFrame(dgLoop)}
  function dgMove(d){if(!DG.run)return;DG.targetLane=clamp(DG.targetLane+d,0,LANES-1)}
  function dgEnd(){
    DG.run=false;var nb=DG.score>dBest;if(nb){dBest=DG.score;setBest('dash',dBest);dBestEl.textContent=dBest}
    if(DG.score>=40)award('dash');
    dTitle.textContent='Oh no!';dText.textContent='You scored '+DG.score+(nb?'. That is a new best!':'. Best: '+dBest+'.');dStart.textContent='Play again';dOver.hidden=false;
  }
  function dgLoop(ts){
    if(!DG.run)return;
    var dt=Math.min(.033,(ts-DG.last)/1000||.016);DG.last=ts;DG.t+=dt;
    if(DG.inv>0)DG.inv-=dt;
    DG.lx+=((DG.targetLane+.5)*LW-DG.lx)*Math.min(1,dt*10);
    var speed=220+Math.min(260,DG.t*7);
    DG.score+=dt*8;dScoreEl.textContent=Math.floor(DG.score);
    DG.spawn-=dt;
    if(DG.spawn<=0){
      var lane=Math.floor(Math.random()*LANES),gift=Math.random()<.4;
      DG.items.push({lane:lane,y:-60,gift:gift,hit:false});
      DG.spawn=Math.max(.38,.95-DG.t*.012);
    }
    for(var i=DG.items.length-1;i>=0;i--){
      var it=DG.items[i];it.y+=speed*dt;
      if(it.y>DH+60){DG.items.splice(i,1);continue}
      var cx=(it.lane+.5)*LW,dxp=Math.abs(cx-DG.lx);
      if(!it.hit&&it.y>DH-96&&it.y<DH-30&&dxp<LW*.38){
        it.hit=true;
        if(it.gift){DG.score+=12;dScoreEl.textContent=Math.floor(DG.score);if(SD.hasAc&&SD.hasAc()&&FX.chime)FX.chime();if(SD.burst)SD.burst(cx,DH-70,10)}
        else if(DG.inv<=0){
          DG.lives--;dLivesEl.textContent=DG.lives;DG.inv=1.4;
          if(DG.lives<=0){dgDraw();dgEnd();return}
        }
      }
    }
    dgDraw();
    DG.raf=requestAnimationFrame(dgLoop);
  }
  function dgDraw(){
    var c=dx,g=c.createLinearGradient(0,0,0,DH);g.addColorStop(0,'#1c1854');g.addColorStop(1,'#4a3f8a');
    c.fillStyle=g;c.fillRect(0,0,DW,DH);
    c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=3;c.setLineDash([18,16]);
    for(var l=1;l<LANES;l++){c.beginPath();c.moveTo(l*LW,0);c.lineTo(l*LW,DH);c.stroke()}
    c.setLineDash([]);
    DG.items.forEach(function(it){
      var cx=(it.lane+.5)*LW,cy=it.y;
      if(it.gift){
        c.save();c.translate(cx,cy);rr(c,-22,-18,44,36,6);c.fillStyle='#ffd45e';c.fill();c.strokeStyle='#2a1f63';c.lineWidth=2;c.stroke();
        c.fillStyle='#ff5d8f';c.fillRect(-4,-18,8,36);c.fillRect(-22,-2,44,8);c.restore();
      }else{
        c.save();c.translate(cx,cy);
        c.fillStyle='#fff';c.beginPath();c.arc(0,10,20,0,6.283);c.fill();c.beginPath();c.arc(0,-16,14,0,6.283);c.fill();
        c.strokeStyle='rgba(42,31,99,.5)';c.lineWidth=2;c.stroke();
        c.fillStyle='#2a1f63';c.beginPath();c.arc(-5,-19,2,0,6.283);c.fill();c.beginPath();c.arc(5,-19,2,0,6.283);c.fill();
        c.fillStyle='#ff9a3c';c.beginPath();c.moveTo(0,-15);c.lineTo(10,-12);c.lineTo(0,-10);c.closePath();c.fill();
        c.restore();
      }
    });
    /* sleigh */
    c.save();c.translate(DG.lx,DH-62);if(DG.inv>0&&Math.floor(DG.inv*10)%2===0)c.globalAlpha=.45;
    c.fillStyle='#ff5d8f';rr(c,-30,-10,60,26,8);c.fill();c.strokeStyle='#2a1f63';c.lineWidth=2;c.stroke();
    c.fillStyle='#ffd45e';c.fillRect(-30,14,60,5);
    c.fillStyle='#ffd9b8';c.beginPath();c.arc(0,-20,11,0,6.283);c.fill();c.strokeStyle='#2a1f63';c.stroke();
    c.fillStyle='#e0334d';c.beginPath();c.moveTo(-10,-24);c.quadraticCurveTo(0,-40,10,-24);c.closePath();c.fill();
    c.restore();
    /* lane tap hints */
    c.fillStyle='rgba(255,255,255,.08)';c.fillRect(0,0,LW*.55,DH);c.fillRect(DW-LW*.55,0,LW*.55,DH);
  }
  dStart.addEventListener('click',dgBegin);
  dc.addEventListener('pointerdown',function(e){
    e.preventDefault();if(!DG.run)return;
    var r=dc.getBoundingClientRect(),px=(e.clientX-r.left)/r.width;
    dgMove(px<.5?-1:1);
  });
  dc.style.touchAction='manipulation';
  document.addEventListener('keydown',function(e){
    if(dgPanel.hidden)return;var tag=(e.target&&e.target.tagName)||'';if(/INPUT|TEXTAREA|SELECT/.test(tag))return;
    if(e.key==='ArrowLeft'){e.preventDefault();dgMove(-1)}
    else if(e.key==='ArrowRight'){e.preventDefault();dgMove(1)}
    else if(e.key===' '&&!DG.run&&!dOver.hidden&&document.activeElement!==dStart){e.preventDefault();dgBegin()}
  });
  dgReset();dgDraw();
})();