(function(){
  var FX=window.FX||{snow:true,stars:true,lights:true,party:true,pan:true,snowAmt:1,speed:1};
  var cv=document.getElementById('c'),ctx=cv.getContext('2d');
  var track=document.getElementById('top'),prog=document.getElementById('prog'),hint=document.getElementById('hint');
  var caps=[].slice.call(document.querySelectorAll('.cap')),dotsEl=document.getElementById('dots');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W=0,H=0,dpr=1;
  var INK='#2a1f63',COLS=['#ff5d8f','#ffd45e','#5fe0b7','#7cc8ff','#c9a8ff'];
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  var seg=function(p,a,b){return clamp((p-a)/(b-a),0,1)};
  var ease=function(t){return t*t*(3-2*t)};
  var back=function(t){var c1=1.70158,c3=c1+1;t=clamp(t,0,1);return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
  var bounce=function(t){var n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d){t-=1.5/d;return n*t*t+.75}if(t<2.5/d){t-=2.25/d;return n*t*t+.9375}t-=2.625/d;return n*t*t+.984375};
  var seed=11;function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}

  /* ---------- chapters + nav dots ---------- */
  var starts=[0,.2,.45,.68,.88];
  starts.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Go to chapter '+(i+1));b.addEventListener('click',function(){
    var max=track.offsetHeight-innerHeight;window.scrollTo({top:i===0?0:(s+.02)*max,behavior:reduce?'auto':'smooth'})});dotsEl.appendChild(b)});
  var dotBtns=[].slice.call(dotsEl.children);

  /* ---------- finale heading as bouncing letters ---------- */
  var fin=document.getElementById('fin'),txt=fin.textContent;fin.textContent='';fin.setAttribute('aria-label',txt);
  var li=0;
  txt.split(' ').forEach(function(word,wi){
    var w=document.createElement('span');w.className='word';w.setAttribute('aria-hidden','true');
    word.split('').forEach(function(ch){var s=document.createElement('span');s.textContent=ch;s.dataset.c=li%4;s.style.setProperty('--i',li);s.style.transitionDelay=(li*50)+'ms';w.appendChild(s);li++});
    fin.appendChild(w);if(wi===0)fin.appendChild(document.createTextNode(' '));li++;
  });

  /* ---------- scene data ---------- */
  var stars=[];for(var i=0;i<90;i++)stars.push({x:rnd(),y:rnd()*.55,r:2+rnd()*4,ph:rnd()*6.28,sp:.8+rnd()*1.8,c:i%3?'#fff6c9':'#ffd1e4'});
  var clouds=[];for(i=0;i<5;i++)clouds.push({x:rnd(),y:.1+rnd()*.3,s:.6+rnd()*.8,sp:6+rnd()*8,z:.4+rnd()*.8});
  var flakes=[];for(i=0;i<440;i++)flakes.push({x:rnd(),y:rnd(),r:1.5+rnd()*2.8,vy:.04+rnd()*.09,ph:rnd()*6.28,dr:.2+rnd()*.5});
  var baubles=[],lights=[];
  for(i=0;i<12;i++)baubles.push({t:Math.floor(rnd()*3),f:.35+rnd()*.55,u:rnd()*1.5-.75,c:COLS[i%5]});
  for(i=0;i<26;i++)lights.push({t:Math.floor(rnd()*3),f:.25+rnd()*.7,u:rnd()*1.7-.85,c:['#fff6c9','#ffd45e','#ff9fc0','#9be8ff'][i%4],ph:rnd()*6.28});
  var gifts=[{dx:-.38,w:.16,h:.14,c:'#ff5d8f',r:'#ffd45e'},{dx:.34,w:.18,h:.15,c:'#7cc8ff',r:'#ffffff'},{dx:.56,w:.12,h:.11,c:'#ffd45e',r:'#ff5d8f'},{dx:-.6,w:.12,h:.12,c:'#5fe0b7',r:'#ffffff'}];
  var miniTrees=[.06,.17,.3,.8,1.02,1.12];
  var confetti=[];for(i=0;i<130;i++)confetti.push({x:rnd(),dl:rnd()*H,vy:60+rnd()*110,rot:rnd()*6.28,vr:(rnd()-.5)*8,c:COLS[i%5],s:5+rnd()*6,sw:rnd()*6.28,round:i%4===0,y:-30});
  var bursts=[],lastBurst=0;

  function resize(){dpr=Math.min(window.devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}
  addEventListener('resize',resize);resize();

  var target=0,sp=0,last=0;
  function readScroll(){var max=track.offsetHeight-innerHeight;target=max>0?clamp(scrollY/max,0,1):0}
  addEventListener('scroll',readScroll,{passive:true});readScroll();sp=target;

  var backY=function(x){return H*.69+Math.sin(x*.005+2)*H*.03+Math.sin(x*.012+.5)*H*.012};
  var midY=function(x){return H*.79+Math.sin(x*.006+.7)*H*.02+Math.sin(x*.013)*H*.008};
  var frontY=function(x){return H*.87+Math.sin(x*.004+1)*H*.018+Math.sin(x*.0095+1.7)*H*.008};

  /* ---------- drawing helpers ---------- */
  function circ(x,y,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,6.2832);ctx.fill()}
  function rr(x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
  function sparkle(x,y,r,rot){ctx.beginPath();for(var i=0;i<8;i++){var a=rot+i*Math.PI/4,rr2=i%2?r*.3:r;ctx.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2)}ctx.closePath()}
  function heart(x,y,s){ctx.beginPath();ctx.moveTo(x,y+s*.35);ctx.bezierCurveTo(x+s*.9,y-s*.2,x+s*.45,y-s*.95,x,y-s*.4);ctx.bezierCurveTo(x-s*.45,y-s*.95,x-s*.9,y-s*.2,x,y+s*.35);ctx.closePath()}
  function star5(x,y,r,rot){ctx.beginPath();for(var i=0;i<10;i++){var a=rot+i*Math.PI/5-Math.PI/2,r2=i%2?r*.5:r;ctx.lineTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2)}ctx.closePath()}
  function face(x,y,r,blink,col){
    col=col||INK;
    ctx.fillStyle=col;ctx.save();ctx.translate(x,y-r*.05);ctx.scale(1,blink);
    ctx.beginPath();ctx.arc(-r*.34,0,r*.09,0,6.2832);ctx.arc(r*.34,0,r*.09,0,6.2832);ctx.fill();ctx.restore();
    circ(x-r*.58,y+r*.2,r*.14,'rgba(255,93,143,.55)');circ(x+r*.58,y+r*.2,r*.14,'rgba(255,93,143,.55)');
    ctx.strokeStyle=col;ctx.lineWidth=Math.max(1.5,r*.07);ctx.lineCap='round';ctx.beginPath();ctx.arc(x,y+r*.08,r*.2,.15*Math.PI,.85*Math.PI);ctx.stroke();
  }
  function ball(cx,cy,r){
    var g=ctx.createRadialGradient(cx-r*.35,cy-r*.4,r*.1,cx,cy,r);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#cfe0ff');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,r,0,6.2832);ctx.fill();
    ctx.strokeStyle='rgba(110,140,220,.45)';ctx.lineWidth=2.5;ctx.stroke();
  }
  function hill(fn,off,c1,c2,y0,cam){cam=cam||0;
    var g=ctx.createLinearGradient(0,y0+off,0,H);g.addColorStop(0,c1);g.addColorStop(1,c2);
    ctx.beginPath();ctx.moveTo(0,H+10);for(var x=0;x<=W+8;x+=8)ctx.lineTo(x,fn(x+cam)+off);ctx.lineTo(W,H+10);ctx.closePath();ctx.fillStyle=g;ctx.fill();
  }
  function miniTree(x,y,s){
    rr(x-s*.1,y-s*.5,s*.2,s*.5,s*.08);ctx.fillStyle='#b0794a';ctx.fill();
    circ(x,y-s*.95,s*.55,'#2fb98a');circ(x,y-s*1.5,s*.4,'#45cf9c');circ(x-s*.1,y-s*1.85,s*.17,'#fff');
  }

  function cottage(x,y,s,lit,time){
    ctx.lineJoin='round';
    rr(x+s*.45,y-s*2.05,s*.34,s*.7,s*.08);ctx.fillStyle='#e7b6a0';ctx.fill();
    for(var k=0;k<3;k++){var pa=((time*.35+k/3)%1);ctx.globalAlpha=(1-pa)*.7*lit;circ(x+s*.62+Math.sin(pa*6+k)*s*.12,y-s*2.15-pa*s*1.2,s*(.1+pa*.22),'#fff')}
    ctx.globalAlpha=1;
    rr(x-s*.95,y-s*1.05,s*1.9,s*1.05,s*.22);ctx.fillStyle='#fff1d6';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();
    ctx.fillStyle='#ff5d8f';ctx.strokeStyle='#ff5d8f';ctx.lineWidth=s*.22;
    ctx.beginPath();ctx.moveTo(x-s*1.1,y-s*1.05);ctx.lineTo(x,y-s*1.9);ctx.lineTo(x+s*1.1,y-s*1.05);ctx.closePath();ctx.fill();ctx.stroke();
    circ(x-s*.55,y-s*1.5,s*.2,'#fff');circ(x-s*.25,y-s*1.68,s*.22,'#fff');circ(x+s*.1,y-s*1.78,s*.22,'#fff');
    ctx.save();if(lit>0){ctx.shadowColor='rgba(255,212,94,'+lit+')';ctx.shadowBlur=22*lit}
    rr(x-s*.7,y-s*.85,s*.55,s*.5,s*.1);ctx.fillStyle=lit>0?'rgba(255,224,130,'+(.25+.75*lit)+')':'#6f5a8a';ctx.fill();ctx.restore();
    ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-s*.425,y-s*.85);ctx.lineTo(x-s*.425,y-s*.35);ctx.moveTo(x-s*.7,y-s*.6);ctx.lineTo(x-s*.15,y-s*.6);ctx.stroke();
    rr(x+s*.2,y-s*.7,s*.5,s*.7,s*.22);ctx.fillStyle='#7cc8ff';ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2;ctx.stroke();circ(x+s*.55,y-s*.34,s*.04,INK);
  }

  /* ---------- snowman ---------- */
  function snowman(x,baseY,S,p,time){
    var s1=back(seg(p,.2,.29)),s2=back(seg(p,.27,.35)),s3=back(seg(p,.33,.41)),a=back(seg(p,.39,.47));
    if(s1<=0)return;
    var r1=S*.55,r2=S*.42,r3=S*.33,c1y=baseY-r1,c2y=c1y-(r1+r2)*.8,c3y=c2y-(r2+r3)*.8;
    var ph=time%3.6,blink=ph>3.45?.15:1,bob=1+.014*Math.sin(time*3);
    ctx.save();ctx.translate(x,baseY);ctx.scale(1,bob);ctx.translate(-x,-baseY);
    ctx.save();ctx.translate(x,baseY);ctx.scale(s1,s1);ctx.translate(-x,-baseY);ball(x,c1y,r1);ctx.restore();
    if(s2>0){ctx.save();ctx.translate(x,c2y);ctx.scale(s2,s2);ctx.translate(-x,-c2y);ball(x,c2y,r2);
      circ(x,c2y-r2*.32,S*.04,'#ff5d8f');circ(x,c2y+r2*.02,S*.04,'#ffd45e');circ(x,c2y+r2*.36,S*.04,'#5fe0b7');ctx.restore()}
    if(a>0){
      var sw=Math.sin(time*4)*.35,len=r2*1.15;
      ctx.strokeStyle='#8a5a3b';ctx.lineWidth=S*.05;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(x-r2*.9,c2y-r2*.1);ctx.lineTo(x-r2*.9-len*.9*a,c2y-r2*.1-len*.5*a);ctx.stroke();
      var ang=-.95+sw,ex=x+r2*.9+Math.cos(ang)*len*a,ey=c2y-r2*.1+Math.sin(ang)*len*a;
      ctx.beginPath();ctx.moveTo(x+r2*.9,c2y-r2*.1);ctx.lineTo(ex,ey);ctx.stroke();
      ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(ex+Math.cos(ang-.6)*len*.3,ey+Math.sin(ang-.6)*len*.3);ctx.moveTo(ex,ey);ctx.lineTo(ex+Math.cos(ang+.6)*len*.3,ey+Math.sin(ang+.6)*len*.3);ctx.lineWidth=S*.03;ctx.stroke();
    }
    if(s3>0){
      var dy=-(1-Math.min(s3,1))*S*1.2;ctx.save();ctx.translate(0,dy);
      ball(x,c3y,r3*Math.min(s3,1.1));
      face(x,c3y,r3,blink);
      if(a>0){
        ctx.fillStyle='#ff9a3c';ctx.beginPath();ctx.moveTo(x-r3*.06,c3y+r3*.1);ctx.lineTo(x+r3*.7,c3y+r3*.24);ctx.lineTo(x-r3*.06,c3y+r3*.34);ctx.closePath();ctx.fill();
      }
      ctx.restore();
    }
    if(a>0){
      var hy=c3y-r3*.68-(1-Math.min(a,1))*S*1.1;
      ctx.save();ctx.translate(x,hy);ctx.rotate(-.12);ctx.translate(-x,-hy);
      ctx.fillStyle='#ff5d8f';ctx.strokeStyle='#ff5d8f';ctx.lineWidth=8;ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(x-r3*.8,hy);ctx.lineTo(x+r3*.8,hy);ctx.lineTo(x+r3*.25,hy-r3*1.35);ctx.closePath();ctx.fill();ctx.stroke();
      rr(x-r3*1,hy-r3*.14,r3*2,r3*.34,r3*.17);ctx.fillStyle='#fff';ctx.fill();
      circ(x+r3*.28,hy-r3*1.42,r3*.2,'#fff');ctx.restore();
      var scy=c3y+r3*.88-(1-Math.min(a,1))*S;
      rr(x-r3*.95,scy-r3*.18,r3*1.9,r3*.4,r3*.2);ctx.fillStyle='#5fe0b7';ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.55)';[-.5,0,.5].forEach(function(o){rr(x+o*r3-r3*.07,scy-r3*.18,r3*.14,r3*.4,3);ctx.fill()});
      rr(x+r3*.35,scy+r3*.1,r3*.4,r3*1.0+Math.sin(time*3)*r3*.04,r3*.16);ctx.fillStyle='#5fe0b7';ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- reindeer + sleigh ---------- */
  function reindeer(ox,j,ph){
    ctx.strokeStyle='#8a5a2b';ctx.lineWidth=4;ctx.lineCap='round';
    for(var l=0;l<4;l++){var lx=ox+(l%2?11:-11)+(l>1?4:-4),sw=Math.sin(ph+l*1.6+j)*7;ctx.beginPath();ctx.moveTo(lx,-6);ctx.lineTo(lx+sw,7);ctx.stroke()}
    ctx.beginPath();ctx.ellipse(ox,-11,17,10,0,0,6.2832);ctx.fillStyle='#c98a56';ctx.fill();
    ctx.beginPath();ctx.ellipse(ox,-7,11,5,0,0,6.2832);ctx.fillStyle='#f2c7a0';ctx.fill();
    circ(ox-17,-14,4,'#fff');
    circ(ox+18,-22,8.5,'#c98a56');circ(ox+14,-30,3.5,'#c98a56');circ(ox+23,-29,3.5,'#c98a56');
    ctx.strokeStyle='#8a5a2b';ctx.lineWidth=2.4;
    ctx.beginPath();ctx.moveTo(ox+15,-29);ctx.lineTo(ox+11,-40);ctx.moveTo(ox+13,-35);ctx.lineTo(ox+8,-37);ctx.moveTo(ox+21,-29);ctx.lineTo(ox+25,-40);ctx.moveTo(ox+23,-35);ctx.lineTo(ox+28,-37);ctx.stroke();
    circ(ox+21,-24,1.8,INK);circ(ox+17,-20,2,'rgba(255,93,143,.6)');
    ctx.save();if(j===1){ctx.shadowColor='#ff3b3b';ctx.shadowBlur=14}circ(ox+26.5,-19.5,3.6,'#ff4040');ctx.restore();
  }
  function sleigh(time,sc){
    var ph=time*9,lead=[72,116];
    ctx.strokeStyle='#ffe08a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(40,-12);ctx.lineTo(lead[0],-10);ctx.lineTo(lead[1],-10);ctx.stroke();
    lead.forEach(function(ox,j){reindeer(ox,j,ph)});
    rr(-38,-26,78,28,12);ctx.fillStyle='#ff4d6d';ctx.fill();
    rr(-38,-12,78,8,4);ctx.fillStyle='#fff';ctx.fill();
    ctx.strokeStyle='#ffd45e';ctx.lineWidth=4.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-40,9);ctx.lineTo(30,9);ctx.quadraticCurveTo(46,9,46,-8);ctx.stroke();
    ctx.beginPath();ctx.moveTo(-22,2);ctx.lineTo(-22,9);ctx.moveTo(18,2);ctx.lineTo(18,9);ctx.stroke();
    circ(-26,-34,11,'#ff9fc0');circ(-26,-46,3,'#fff');
    circ(-4,-34,10,'#ff4d6d');
    circ(-4,-46,8,'#ffd9b8');
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-4,-44,8,0,Math.PI);ctx.fill();
    circ(-7,-48,1.4,INK);circ(-1,-48,1.4,INK);
    ctx.fillStyle='#ff4d6d';ctx.beginPath();ctx.moveTo(-12,-50);ctx.lineTo(-4,-63);ctx.lineTo(4,-50);ctx.closePath();ctx.fill();
    circ(-4,-64,3.2,'#fff');
  }

  /* ---------- main draw ---------- */
  var camK=1;
  function draw(p,time,dt){
    ctx.clearRect(0,0,W,H);
    /* camera: the whole world pans as you scroll, each layer at its own speed */
    camK+=((FX.pan?1:0)-camK)*Math.min(1,dt*5);
    var D=W<720?W*.12:W*.3,po=(FX.parallax===false?0:(FX.px||0))*(W<720?9:24),cam=seg(p,.08,1)*D*camK+po,camM=cam*.6,camB=cam*.3;
    var sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#241f6b');sky.addColorStop(.55,'#6c4fc2');sky.addColorStop(1,'#ff9fc0');
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);

    /* twinkly sparkles */
    var sa=ease(seg(p,0,.1))*(FX.stars?1:0);
    for(var i=0;i<stars.length;i++){var s=stars[i],tw=.5+.5*Math.sin(time*s.sp+s.ph);
      ctx.globalAlpha=sa*(.35+.65*tw);ctx.fillStyle=s.c;sparkle(((s.x*W-cam*.05)%W+W)%W,s.y*H,s.r*(.7+.5*tw),time*.3+s.ph);ctx.fill()}
    ctx.globalAlpha=1;

    /* clouds drift and parallax with scroll */
    for(i=0;i<clouds.length;i++){var c=clouds[i],cx=((c.x*W+(reduce?0:time*c.sp)-p*W*.35*c.z)%(W+240)+(W+240))%(W+240)-120,cy=c.y*H,cr=22*c.s*Math.min(1.4,W/700+.5);
      ctx.fillStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.arc(cx,cy,cr,0,6.2832);ctx.arc(cx+cr*1.1,cy+cr*.2,cr*.85,0,6.2832);ctx.arc(cx-cr*1.1,cy+cr*.25,cr*.75,0,6.2832);ctx.fill()}

    /* smiling moon */
    var mp=ease(seg(p,0,.3)),mx=W*(W<720?.78:.84)-cam*.1,my=H*(.36-.17*mp),mr=Math.min(W,H)*.08;
    var mg=ctx.createRadialGradient(mx,my,mr*.6,mx,my,mr*3);mg.addColorStop(0,'rgba(255,243,196,.45)');mg.addColorStop(1,'rgba(255,243,196,0)');
    ctx.fillStyle=mg;ctx.fillRect(mx-mr*3,my-mr*3,mr*6,mr*6);
    circ(mx,my,mr,'#fff3c4');face(mx,my+mr*.05,mr,(time%4>3.88)?.15:1,'#b58a3c');

    /* hills */
    var off=(1-back(seg(p,.04,.24)))*H*.42;
    hill(backY,off,'#a28cf0','#6a55c8',H*.6,camB);
    hill(midY,off,'#7ff0cb','#3fbf98',H*.72,camM);
    for(i=0;i<miniTrees.length;i++){var tx=miniTrees[i];if(W<720&&tx>.7&&tx<.8)continue;
      var tsx=tx*W-camM;if(tsx<-80||tsx>W+80)continue;
      var ts=back(seg(p,.1+(i%5)*.015,.22+(i%5)*.015));if(ts>0){var tsz=Math.min(H,W)*.07*ts;miniTree(tsx,midY(tx*W)+off+4,tsz)}}
    var cwx=W*.93,csx=cwx-camM,cs=back(seg(p,.1,.22));
    if(cs>0&&csx>-120&&csx<W+120)cottage(csx,midY(cwx)+off+4,Math.min(H,W)*.075*cs,ease(seg(p,.3,.42)),time);
    hill(frontY,off,'#ffffff','#d6e4ff',H*.82,cam);

    /* snowman */
    var S=Math.min(H*.17,W*.2),swx=W<720?W*.15:W*.3,sx=swx-cam;
    if(sx>-S*2)snowman(sx,frontY(swx)+6,S,p,time);

    /* tree */
    var twx=W<720?W*.52:W*.6,tcx=twx-cam,Ht=Math.min(H*.46,W*.8),base=frontY(twx)+6,grow=seg(p,.2,.45),i2;
    var g0=back(seg(grow,0,.3));
    rr(tcx-Ht*.06,base-Ht*.2*g0,Ht*.12,Ht*.24*g0,Ht*.03);ctx.fillStyle='#b0794a';ctx.fill();
    var tiers=[];
    for(i2=0;i2<3;i2++){
      var bt=base-Ht*.12-i2*Ht*.27,h=Ht*.42,hw=Ht*.34*(1-i2*.24);tiers.push({b:bt,h:h,hw:hw});
      var g=back(seg(grow,.1+i2*.2,.4+i2*.2));if(g<=0)continue;
      ctx.save();ctx.translate(tcx,bt);ctx.scale(g,g);
      var col=i2%2?'#39c58f':'#2fb57e';ctx.fillStyle=col;ctx.strokeStyle=col;ctx.lineWidth=Ht*.07;ctx.lineJoin='round';
      ctx.beginPath();ctx.moveTo(0,-h);ctx.lineTo(hw,0);ctx.lineTo(-hw,0);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.fillStyle='#fff';var n=5;for(var k=0;k<n;k++){var fx=-hw+(k+.5)*(2*hw/n);ctx.beginPath();ctx.arc(fx,Ht*.012,hw*.16,0,6.2832);ctx.fill()}
      ctx.restore();
    }
    /* baubles */
    var bp=seg(p,.45,.58);
    for(i2=0;i2<baubles.length;i2++){
      var B=baubles[i2],bs=back(clamp(bp*(baubles.length+3)-i2,0,1));if(bs<=0)continue;
      var T=tiers[B.t],by=T.b-T.h*(1-B.f)-Ht*.01,bx=tcx+B.u*T.hw*B.f*.8,br=Ht*.034*bs;
      circ(bx,by,br,B.c);circ(bx-br*.3,by-br*.35,br*.28,'rgba(255,255,255,.75)');
      ctx.strokeStyle='rgba(42,31,99,.5)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(bx,by-br);ctx.lineTo(bx,by-br-Ht*.012);ctx.stroke();
    }
    /* string lights */
    var lp=seg(p,.55,.7);
    if(lp>0&&FX.lights){
      ctx.save();
      for(i2=0;i2<lights.length;i2++){
        var L=lights[i2],on=clamp(lp*(lights.length+4)-i2,0,1);if(on<=0)continue;
        var T2=tiers[L.t],ly=T2.b-T2.h*(1-L.f),lx=tcx+L.u*T2.hw*L.f*.85,fl=.7+.3*Math.sin(time*3.2+L.ph);
        ctx.shadowColor=L.c;ctx.shadowBlur=16*on*fl;ctx.globalAlpha=on*fl;circ(lx,ly,Math.max(2.8,Ht*.012),L.c);
      }
      ctx.restore();
    }
    /* smiling star */
    var st=back(seg(p,.62,.72));
    if(st>0){
      var top=tiers[2].b-tiers[2].h,sr=Ht*.085*st,wob=Math.sin(time*2)*.12;
      ctx.save();ctx.shadowColor='#ffd45e';ctx.shadowBlur=26*st;ctx.fillStyle='#ffd45e';ctx.strokeStyle='#ffd45e';ctx.lineWidth=sr*.3;ctx.lineJoin='round';
      star5(tcx,top-sr*.3,sr*.85,wob);ctx.fill();ctx.stroke();ctx.restore();
      if(sr>8)face(tcx,top-sr*.25,sr*.7,1);
    }

    /* gifts with faces */
    for(i2=0;i2<gifts.length;i2++){
      var G=gifts[i2],t=seg(p,.66+i2*.035,.76+i2*.035);if(t<=0)continue;
      var gx=tcx+G.dx*Ht,gw=G.w*Ht*1.7,gh=G.h*Ht*1.7,gy=frontY(gx+cam)+5-(1-bounce(t))*H*.7;
      rr(gx-gw/2,gy-gh,gw,gh,gw*.14);ctx.fillStyle=G.c;ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=2.5;ctx.stroke();
      rr(gx-gw/2,gy-gh,gw,gh*.22,gw*.1);ctx.fillStyle=G.r;ctx.fill();
      circ(gx-gw*.14,gy-gh-gh*.08,gw*.14,G.r);circ(gx+gw*.14,gy-gh-gh*.08,gw*.14,G.r);circ(gx,gy-gh,gw*.07,INK);
      face(gx,gy-gh*.42,Math.min(gw,gh)*.5,(time%3.3>3.2)?.15:1);
    }

    /* sleigh with rainbow trail */
    var q=seg(p,.7,.93);
    if(q>0&&q<1){
      var sc=clamp(W/900,.7,1.25),sx2=-280*sc+q*(W+560*sc),sy=H*.32-Math.sin(q*Math.PI)*H*.13,slope=-Math.cos(q*Math.PI)*H*.13*Math.PI/(W+560*sc);
      for(var m=0;m<18;m++){
        var tx2=sx2-(34+m*14)*sc,ty2=sy+Math.sin(m*.7+time*6)*7*sc+m*1.4,sz=(9-m*.36)*sc;
        ctx.globalAlpha=(1-m/18)*.95;ctx.fillStyle=COLS[m%5];
        if(m%3===0){heart(tx2,ty2,sz)}else if(m%3===1){sparkle(tx2,ty2,sz,time*2+m)}else{ctx.beginPath();ctx.arc(tx2,ty2,sz*.45,0,6.2832)}
        ctx.fill();
      }
      ctx.globalAlpha=1;
      ctx.save();ctx.translate(sx2,sy);ctx.rotate(Math.atan(slope));ctx.scale(sc,sc);sleigh(time,sc);ctx.restore();
    }

    /* snow */
    var active=FX.snow?Math.min(flakes.length,Math.floor((60+160*p)*FX.snowAmt)):0,spd=reduce?0:FX.speed;
    ctx.fillStyle='#fff';ctx.strokeStyle='#fff';
    for(i2=0;i2<active;i2++){
      var F=flakes[i2];var wd=FX.wind||0;F.y+=F.vy*dt*spd*(1+p*.7+Math.abs(wd)*.8);F.x+=Math.sin(time*F.dr+F.ph)*.02*dt*spd+wd*.3*dt*spd;
      if(F.y>1.02){F.y=-.02;F.x=Math.random()}
      var fx2=((F.x%1)+1)%1*W,fy2=F.y*H;ctx.globalAlpha=.7;
      if(i2%7===0&&F.r>2.2){ctx.lineWidth=1.6;ctx.lineCap='round';ctx.beginPath();for(var a=0;a<3;a++){var an=a*Math.PI/3+time*.4*F.dr;ctx.moveTo(fx2-Math.cos(an)*F.r*2,fy2-Math.sin(an)*F.r*2);ctx.lineTo(fx2+Math.cos(an)*F.r*2,fy2+Math.sin(an)*F.r*2)}ctx.stroke()}
      else{ctx.beginPath();ctx.arc(fx2,fy2,F.r,0,6.2832);ctx.fill()}
    }
    ctx.globalAlpha=1;

    /* confetti + fireworks for the finale */
    var cf=p>.88&&!reduce&&FX.party;
    for(i2=0;i2<confetti.length;i2++){
      var C=confetti[i2];
      if(!cf){C.y=-30-C.dl;continue}
      C.y+=C.vy*dt;C.rot+=C.vr*dt;if(C.y>H+20)C.y=-20-Math.random()*60;
      if(C.y<-10)continue;
      var cxp=C.x*W+Math.sin(time*1.6+C.sw)*18;ctx.save();ctx.translate(cxp,C.y);ctx.rotate(C.rot);ctx.fillStyle=C.c;
      if(C.round){ctx.beginPath();ctx.arc(0,0,C.s*.5,0,6.2832);ctx.fill()}else{ctx.fillRect(-C.s/2,-C.s*.3,C.s,C.s*.6)}ctx.restore();
    }
    if(!reduce&&FX.party&&p>.88&&time-lastBurst>.9&&bursts.length<7){
      lastBurst=time;var bx2=W*(.12+Math.random()*.76),by2=H*(.12+Math.random()*.3),col2=COLS[Math.floor(Math.random()*COLS.length)],ps=[];
      for(i2=0;i2<40;i2++){var an2=i2/40*6.2832,sp2=60+Math.random()*110;ps.push({x:bx2,y:by2,vx:Math.cos(an2)*sp2,vy:Math.sin(an2)*sp2})}
      bursts.push({ps:ps,col:col2,age:0});
    }
    for(var b=bursts.length-1;b>=0;b--){
      var BU=bursts[b];BU.age+=dt;if(BU.age>1.6){bursts.splice(b,1);continue}
      ctx.fillStyle=BU.col;ctx.globalAlpha=clamp(1-BU.age/1.6,0,1);
      for(i2=0;i2<BU.ps.length;i2++){var P=BU.ps[i2];P.vy+=60*dt;P.vx*=.985;P.x+=P.vx*dt;P.y+=P.vy*dt;
        if(i2%8===0){heart(P.x,P.y,5)}else{ctx.beginPath();ctx.arc(P.x,P.y,2.4,0,6.2832)}ctx.fill()}
    }
    ctx.globalAlpha=1;
  }

  /* ---------- ui + loop ---------- */
  var curChap=-1;
  function ui(p){
    prog.style.width=(p*100)+'%';
    hint.style.opacity=p>.03?0:1;
    var c=0;for(var i=0;i<starts.length;i++)if(p>=starts[i])c=i;
    if(c!==curChap){
      if(curChap!==-1&&window.FX&&FX.chime)FX.chime();
      curChap=c;
      caps.forEach(function(el,i){el.classList.toggle('on',i===c)});
      dotBtns.forEach(function(el,i){el.classList.toggle('on',i===c);if(i===c)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current')});
    }
  }
  function frame(ts){
    var time=ts/1000,dt=Math.min(.05,time-last||.016);last=time;
    if(scrollY>track.offsetHeight+80){requestAnimationFrame(frame);return}
    sp+=(target-sp)*Math.min(1,dt*6);if(Math.abs(target-sp)<.0002)sp=target;
    draw(sp,time,dt);ui(sp);requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();