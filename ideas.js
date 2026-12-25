/* Wish tree, snow globe and Secret Santa */
(function(){
  var SD=window.SD||{},FX=window.FX||{},reduce=SD.reduce;
  var $=function(s,c){return (c||document).querySelector(s)};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  function chime(){try{if(SD.hasAc&&SD.hasAc()&&FX.chime)FX.chime()}catch(e){}}
  function burstAt(el,n){try{var r=el.getBoundingClientRect();SD.burst(r.left+r.width/2,r.top+r.height/2,n||24)}catch(e){}}

  /* ================= WISH TREE ================= */
  (function(){
    var stage=$('#wtStage'),orns=$('#wtOrns'),bub=$('#wtBubble'),form=$('#wtForm'),txt=$('#wtText'),cols=$('#wtCols'),count=$('#wtCount');
    if(!stage)return;
    var COLORS=[['#ff5d8f','Pink'],['#ffd45e','Gold'],['#5fe0b7','Mint'],['#7cc8ff','Sky'],['#c9a8ff','Violet']],col=0;
    var SLOTS=[];for(var r=0;r<7;r++){var n=r+2,hw=5+r*5.2,y=26+r*9.6;for(var i=0;i<n;i++)SLOTS.push({x:50-hw+(n===1?0:i*(2*hw/(n-1)))+((r+i)%2?1.2:-1.2),y:y+((i*7+r*3)%5-2)*.9})}
    var MAX=SLOTS.length,KEY='snowday-wishtree';
    var SEED=['Peace and good health for everyone','More time with the people I love','A trip to see snow','Good grades this year','Hot chocolate every evening','A quiet, happy new year'];
    var data=null;try{data=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){data=null}
    if(!data||!Array.isArray(data)){data=SEED.map(function(t,i){return {t:t,c:i%5,s:[3,9,14,20,26,31][i]}})}
    function save(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}}
    COLORS.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.className='wt-col'+(i===0?' on':'');b.style.background=c[0];b.setAttribute('role','radio');b.setAttribute('aria-checked',i===0?'true':'false');b.setAttribute('aria-label',c[1]);
      b.addEventListener('click',function(){col=i;[].forEach.call(cols.children,function(x,j){x.classList.toggle('on',j===i);x.setAttribute('aria-checked',j===i?'true':'false')})});cols.appendChild(b)});
    function mk(o,drop){
      var b=document.createElement('button');b.type='button';b.className='wtorn'+(drop?' drop':'');
      var s=SLOTS[o.s%MAX];b.style.left=s.x+'%';b.style.top=s.y+'%';b.style.setProperty('--c',COLORS[o.c%5][0]);b.style.setProperty('--dl',(Math.random()*2).toFixed(2)+'s');
      b.setAttribute('aria-label','Wish: '+o.t);
      b.addEventListener('click',function(e){e.stopPropagation();show(o,b)});
      orns.appendChild(b);return b;
    }
    function show(o,b){
      bub.hidden=false;bub.textContent=o.t;
      var sr=stage.getBoundingClientRect(),br=b.getBoundingClientRect();
      var x=br.left+br.width/2-sr.left,y=br.top-sr.top;
      bub.style.left=clamp(x,90,sr.width-90)+'px';bub.style.top=Math.max(y-12,40)+'px';
      bub.classList.remove('pop');void bub.offsetWidth;bub.classList.add('pop');
      b.classList.add('twinkle');setTimeout(function(){b.classList.remove('twinkle')},700);chime();burstAt(b,10);
    }
    function render(){orns.innerHTML='';data.forEach(function(o){mk(o,false)});count.textContent=data.length+' of '+MAX+' ornaments on the tree'}
    stage.addEventListener('click',function(){bub.hidden=true});
    form.addEventListener('submit',function(e){
      e.preventDefault();var t=txt.value.trim().slice(0,60);if(!t)return;
      var used={};data.forEach(function(o){used[o.s%MAX]=1});var free=[];for(var i=0;i<MAX;i++)if(!used[i])free.push(i);
      var slot;if(free.length)slot=free[Math.floor(Math.random()*free.length)];else{slot=data[0].s;data.shift()}
      var o={t:t,c:col,s:slot};data.push(o);save();
      orns.innerHTML='';data.forEach(function(x){mk(x,x===o)});count.textContent=data.length+' of '+MAX+' ornaments on the tree';
      txt.value='';chime();if(SD.award)SD.award('tree');setTimeout(function(){var el=orns.lastChild;if(el)burstAt(el,30);if(SD.toast)SD.toast('Your wish is on the tree')},reduce?0:900);
    });
    $('#wtClear').addEventListener('click',function(){data=[];save();bub.hidden=true;render()});
    render();
  })();

  /* ================= SNOW GLOBE ================= */
  (function(){
    var cv=$('#globeCv');if(!cv)return;
    var x=cv.getContext('2d'),CW=cv.width,CH=cv.height,CX=CW/2,CY=215,R=188;
    var d=Math.min(devicePixelRatio||1,2);cv.style.width='min(440px,100%)';cv.style.height='auto';cv.width=CW*d;cv.height=CH*d;x.setTransform(d,0,0,d,0,0);
    function ground(px){return 292+Math.sin(px/52)*7+Math.sin(px/23)*2}
    var N=170,P=[];for(var i=0;i<N;i++)P.push(np(true));
    function np(rest){var a=Math.random()*6.283,r=Math.sqrt(Math.random())*(R-8),px=CX+Math.cos(a)*r,py=CY+Math.sin(a)*r;if(rest){px=CX-R+14+Math.random()*(2*R-28);py=ground(px)+Math.random()*8;var dx=px-CX,dy=py-CY;if(Math.sqrt(dx*dx+dy*dy)>R-10){px=CX+(Math.random()-.5)*160;py=ground(px)+2}}return {x:px,y:py,vx:0,vy:0,r:Math.random()*2+1,t:Math.random()*6,rest:!!rest}}
    function shake(power){power=power||1;P.forEach(function(p){p.rest=false;p.vx+=(Math.random()-.5)*7*power;p.vy-=(Math.random()*6+3)*power});shakeT=22;chime();if(SD.award)SD.award('globe')}
    var shakeT=0,vis=false;
    var last=null;
    function stir(e){
      var r=cv.getBoundingClientRect(),px=(e.clientX-r.left)*CW/r.width,py=(e.clientY-r.top)*CH/r.height;
      if(last){var dx=px-last.x,dy=py-last.y,sp=Math.sqrt(dx*dx+dy*dy);
        if(sp>0.5){P.forEach(function(p){var ex=p.x-px,ey=p.y-py,dd=Math.sqrt(ex*ex+ey*ey);if(dd<95){var f=(1-dd/95);p.rest=false;p.vx+=dx*.12*f+(Math.random()-.5)*.6*f;p.vy+=dy*.12*f-Math.random()*.9*f}})}}
      last={x:px,y:py};
    }
    cv.addEventListener('pointermove',stir);cv.addEventListener('pointerleave',function(){last=null});
    cv.addEventListener('pointerdown',function(e){last=null;if(e.pointerType!=='mouse')stir(e);shake(.8)});
    $('#shakeBtn').addEventListener('click',function(){shake(1.2)});
    var lastM=0;try{window.addEventListener('devicemotion',function(e){var a=e.accelerationIncludingGravity||e.acceleration;if(!a)return;var m=Math.abs(a.x||0)+Math.abs(a.y||0)+Math.abs(a.z||0);if(m>30&&performance.now()-lastM>900&&vis){lastM=performance.now();shake(1.3)}})}catch(err){}
    if('IntersectionObserver' in window)new IntersectionObserver(function(en){vis=en[0].isIntersecting},{threshold:.05}).observe(cv);else vis=true;

    function house(){
      x.fillStyle='#ff9a8d';x.strokeStyle='#2a1f63';x.lineWidth=3;x.lineJoin='round';
      x.beginPath();x.rect(CX-44,ground(CX)-60,88,64);x.fill();x.stroke();
      x.fillStyle='#c1456a';x.beginPath();x.moveTo(CX-56,ground(CX)-58);x.lineTo(CX,ground(CX)-108);x.lineTo(CX+56,ground(CX)-58);x.closePath();x.fill();x.stroke();
      x.fillStyle='#fff';x.beginPath();x.moveTo(CX-56,ground(CX)-58);x.lineTo(CX,ground(CX)-108);x.lineTo(CX+56,ground(CX)-58);x.lineTo(CX+44,ground(CX)-64);x.quadraticCurveTo(CX,ground(CX)-92,CX-44,ground(CX)-64);x.closePath();x.fill();
      x.fillStyle='#ffe58a';x.shadowColor='#ffd45e';x.shadowBlur=14;x.fillRect(CX-32,ground(CX)-42,20,20);x.fillRect(CX+14,ground(CX)-42,20,20);x.shadowBlur=0;
      x.fillStyle='#6b3f2b';x.fillRect(CX-8,ground(CX)-28,16,32);
      x.fillStyle='#ffd45e';x.beginPath();x.arc(CX,ground(CX)-120,0,0,0);x.fill();
    }
    function pine(px,h){var gy=ground(px)+4;x.fillStyle='#1f8a63';x.strokeStyle='#2a1f63';x.lineWidth=3;
      for(var i=0;i<3;i++){var w=h*(.36-i*.07),y0=gy-h*.3*i-h*.12;x.beginPath();x.moveTo(px,y0-h*.4);x.lineTo(px+w,y0);x.lineTo(px-w,y0);x.closePath();x.fill();x.stroke()}
      x.fillStyle='#fff';x.beginPath();x.moveTo(px,gy-h*.12-h*.3*2-h*.4);x.lineTo(px+h*.1,gy-h*.12-h*.3*2-h*.4+h*.14);x.lineTo(px-h*.1,gy-h*.12-h*.3*2-h*.4+h*.14);x.fill()}
    function snowman(px){var gy=ground(px)+2;x.fillStyle='#fff';x.strokeStyle='#2a1f63';x.lineWidth=2.5;x.beginPath();x.arc(px,gy-12,13,0,6.283);x.fill();x.stroke();x.beginPath();x.arc(px,gy-33,9.5,0,6.283);x.fill();x.stroke();x.fillStyle='#ff9a3c';x.beginPath();x.moveTo(px,gy-33);x.lineTo(px+9,gy-31);x.lineTo(px,gy-30);x.fill();x.fillStyle='#2a1f63';x.fillRect(px-7,gy-47,14,5);x.fillRect(px-4,gy-56,8,10);x.fillRect(px-4,gy-34,2,2);x.fillRect(px+2,gy-34,2,2)}
    var t0=0;
    function frame(ts){
      requestAnimationFrame(frame);if(!vis)return;
      var tt=ts/1000;
      x.clearRect(0,0,CW,CH);
      /* base */
      var bg=x.createLinearGradient(0,400,0,CH);bg.addColorStop(0,'#c98a52');bg.addColorStop(1,'#7a4a2a');
      x.fillStyle=bg;x.strokeStyle='#2a1f63';x.lineWidth=4;x.beginPath();x.moveTo(CX-130,392);x.lineTo(CX+130,392);x.lineTo(CX+160,CH-12);x.quadraticCurveTo(CX+160,CH-4,CX+150,CH-4);x.lineTo(CX-150,CH-4);x.quadraticCurveTo(CX-160,CH-4,CX-160,CH-12);x.closePath();x.fill();x.stroke();
      x.fillStyle='#ffd45e';x.font='700 22px Poppins, sans-serif';x.textAlign='center';x.fillText('Merry Christmas',CX,CH-30);
      /* glass interior */
      x.save();x.beginPath();x.arc(CX,CY,R,0,6.283);x.clip();
      var sky=x.createLinearGradient(0,CY-R,0,CY+R);sky.addColorStop(0,'#1c1760');sky.addColorStop(1,'#4b59c0');x.fillStyle=sky;x.fillRect(CX-R,CY-R,2*R,2*R);
      for(var i=0;i<18;i++){var sx=CX-R+((i*97)%(2*R)),sy=CY-R+((i*53)%150)+10;x.fillStyle='rgba(255,255,255,'+(.4+.4*Math.sin(tt*2+i))+')';x.fillRect(sx,sy,2,2)}
      x.fillStyle='#fff3c4';x.shadowColor='#fff3c4';x.shadowBlur=24;x.beginPath();x.arc(CX+90,CY-110,18,0,6.283);x.fill();x.shadowBlur=0;
      x.fillStyle='#e9f0ff';x.beginPath();x.moveTo(CX-R,CH);x.lineTo(CX-R,ground(CX-R));for(var gx=CX-R;gx<=CX+R;gx+=6)x.lineTo(gx,ground(gx));x.lineTo(CX+R,CH);x.closePath();x.fill();
      pine(CX-110,92);pine(CX-70,64);pine(CX+96,100);pine(CX+132,62);snowman(CX+52);house();
      /* snow */
      var calm=true;
      for(var j=0;j<N;j++){var p=P[j];
        if(!p.rest){p.t+=.05;p.vy+=.045;p.vx+=Math.sin(p.t)*.012;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;
          var gy=ground(p.x);if(p.y>=gy&&p.vy>0){p.y=gy+Math.random()*3;if(Math.abs(p.vx)<.4&&p.vy<1.2){p.rest=true;p.vx=p.vy=0}else{p.vy*=-.18;p.vx*=.6}}
          var ex=p.x-CX,ey=p.y-CY,dd=Math.sqrt(ex*ex+ey*ey);if(dd>R-6){var nx=ex/dd,ny=ey/dd,dot=p.vx*nx+p.vy*ny;p.x=CX+nx*(R-7);p.y=CY+ny*(R-7);p.vx-=1.6*dot*nx;p.vy-=1.6*dot*ny}
          calm=false}
        x.fillStyle='rgba(255,255,255,'+(p.rest?.95:.85)+')';x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}
      if(calm&&!reduce&&Math.random()<.02){var q=P[Math.floor(Math.random()*N)];q.rest=false;q.y-=30;q.vy=.2}
      x.restore();
      /* glass shine + rim */
      var gl=x.createRadialGradient(CX-70,CY-90,10,CX,CY,R);gl.addColorStop(0,'rgba(255,255,255,.28)');gl.addColorStop(.35,'rgba(255,255,255,.05)');gl.addColorStop(1,'rgba(255,255,255,.12)');
      x.fillStyle=gl;x.beginPath();x.arc(CX,CY,R,0,6.283);x.fill();
      x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=4;x.beginPath();x.arc(CX,CY,R,0,6.283);x.stroke();
      x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=6;x.lineCap='round';x.beginPath();x.arc(CX,CY,R-18,Math.PI*1.12,Math.PI*1.34);x.stroke();
      if(shakeT>0){shakeT--}
    }
    requestAnimationFrame(frame);
  })();

  /* ================= SECRET SANTA ================= */
  (function(){
    var form=$('#ssForm'),ta=$('#ssNames'),grid=$('#ssGrid'),msg=$('#ssMsg'),again=$('#ssAgain');
    if(!form)return;
    var names=[],pairs=[];
    function parse(){var seen={},out=[];ta.value.split(/\r?\n/).forEach(function(s){s=s.trim().replace(/\s+/g,' ').slice(0,24);if(s&&!seen[s.toLowerCase()]){seen[s.toLowerCase()]=1;out.push(s)}});return out}
    function draw(list){
      var n=list.length,idx=list.map(function(_,i){return i}),ok=false,tries=0;
      while(!ok&&tries<500){tries++;for(var i=n-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=idx[i];idx[i]=idx[j];idx[j]=t}ok=idx.every(function(v,i){return v!==i})}
      return list.map(function(nm,i){return {from:nm,to:list[idx[i]]}});
    }
    function render(){
      grid.innerHTML='';
      pairs.forEach(function(p,i){
        var c=document.createElement('button');c.type='button';c.className='ss-card';c.style.setProperty('--i',i);
        c.innerHTML='<span class="ss-in"><span class="ss-front"><b></b><small>Tap to reveal</small></span><span class="ss-back"><small>You give a gift to</small><b></b></span></span>';
        c.querySelector('.ss-front b').textContent=p.from;c.querySelector('.ss-back b').textContent=p.to;
        c.setAttribute('aria-label',p.from+': tap to reveal your Secret Santa');
        c.addEventListener('click',function(){var open=c.classList.toggle('flip');c.setAttribute('aria-pressed',open?'true':'false');if(open){chime();burstAt(c,16)}
          if(open)setTimeout(function(){c.classList.remove('flip');c.setAttribute('aria-pressed','false')},6000)});
        grid.appendChild(c);
      });
    }
    function run(){
      names=parse();
      if(names.length<3){msg.textContent='Add at least 3 different names, one per line.';if(SD.toast)SD.toast('Add at least 3 names, one per line');ta.focus();return}
      if(names.length>20){msg.textContent='Please keep it to 20 names.';if(SD.toast)SD.toast('Please keep it to 20 names');return}
      msg.textContent='Names drawn. Pass the screen around: each person taps their own card, then it hides itself after 6 seconds.';
      pairs=draw(names);render();chime();if(SD.award)SD.award('santa');if(SD.burst)SD.burst(innerWidth/2,innerHeight*.4,40);
      var g=grid.getBoundingClientRect();if(g.top>innerHeight*.8)window.scrollBy({top:g.top-innerHeight*.5,behavior:reduce?'auto':'smooth'});
    }
    form.addEventListener('submit',function(e){e.preventDefault();run()});
    again.addEventListener('click',function(){if(names.length>=3)run();else run()});
  })();
})();