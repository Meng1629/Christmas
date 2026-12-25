(function(){
  var root=document.documentElement;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  var ease=function(t){return t*t*(3-2*t)};

  /* ---------- toast ---------- */
  var toastEl=$('#toast'),toastT=null;
  function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove('show')},2400)}

  /* ---------- effect settings (remembered on this device) ---------- */
  var DEF={snow:true,stars:true,lights:true,party:true,pan:true,tilt:true,garland:true,jingle:false,bg:true,trail:true,surprise:true,parallax:true,snowAmt:1,speed:1};
  var KEY='snowday-effects',FX=window.FX={},saved={};
  try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
  Object.keys(DEF).forEach(function(k){FX[k]=typeof saved[k]===typeof DEF[k]?saved[k]:DEF[k]});
  function persist(){var o={};Object.keys(DEF).forEach(function(k){o[k]=FX[k]});try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
  function syncPanel(){
    $$('[data-fx]').forEach(function(b){b.setAttribute('aria-checked',FX[b.dataset.fx]?'true':'false')});
    $$('[data-fxr]').forEach(function(r){r.value=FX[r.dataset.fxr];var o=$('output[for="'+r.id+'"]');if(o)o.textContent=(+r.value).toFixed(1)+'x'});
  }
  $$('[data-fx]').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.fx;FX[k]=!FX[k];persist();syncPanel();if(k==='jingle'&&FX.jingle)ensureAc()})});
  $$('[data-fxr]').forEach(function(r){r.addEventListener('input',function(){FX[r.dataset.fxr]=parseFloat(r.value);persist();syncPanel()})});
  $('#fxReset').addEventListener('click',function(){Object.keys(DEF).forEach(function(k){FX[k]=DEF[k]});persist();syncPanel();toast('Effects reset')});
  syncPanel();

  var fxBtn=$('#fxBtn'),fxPanel=$('#fx');
  function openFx(o){fxPanel.classList.toggle('open',o);fxBtn.setAttribute('aria-expanded',o?'true':'false');fxPanel.setAttribute('aria-hidden',o?'false':'true')}
  fxBtn.addEventListener('click',function(){openFx(!fxPanel.classList.contains('open'))});
  $('#fxClose').addEventListener('click',function(){openFx(false);fxBtn.focus()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&fxPanel.classList.contains('open')){openFx(false);fxBtn.focus()}});
  document.addEventListener('click',function(e){if(fxPanel.classList.contains('open')&&!fxPanel.contains(e.target)&&!fxBtn.contains(e.target))openFx(false)});

  /* ---------- audio (starts only after a click) ---------- */
  var ac=null,master=null,musicGain=null,musicOn=false,loopT=null,sndBtn=$('#snd'),musicSw=$('#musicSw');
  var MEL=[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],[62,1],[62,1],[64,1],[62,2],[67,2]];
  function mf(m){return 440*Math.pow(2,(m-69)/12)}
  function ensureAc(){
    try{
      if(!ac){var AC=window.AudioContext||window.webkitAudioContext;ac=new AC();master=ac.createGain();master.gain.value=.5;master.connect(ac.destination);musicGain=ac.createGain();musicGain.connect(master)}
      if(ac.state==='suspended')ac.resume();
      return true;
    }catch(e){ac=null;return false}
  }
  function tone(f,t,d,v,type,dest){var o=ac.createOscillator(),g=ac.createGain();o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(dest||master);o.start(t);o.stop(t+d+.05)}
  function playLoop(){if(!ac||!musicOn)return;var t=ac.currentTime+.05,beat=.34;MEL.forEach(function(n){tone(mf(n[0]),t,n[1]*beat*.95,.16,'triangle',musicGain);tone(mf(n[0]+12),t,n[1]*beat*.8,.04,'sine',musicGain);t+=n[1]*beat});loopT=setTimeout(playLoop,(t-ac.currentTime+.8)*1000)}
  FX.chime=function(){if(!ac)return;[84,88,91].forEach(function(m,i){tone(mf(m),ac.currentTime+i*.09,.5,.1,'sine')})};
  var bells=[84,86,88,91,93];
  window.SD={toast:toast,reduce:reduce,ensureAc:ensureAc,hasAc:function(){return !!ac},ctx:function(){return ac},master:function(){return master},musicOn:function(){return musicOn},setMusic:function(on){if(!!on!==musicOn)toggleMusic()},
    bell:function(){if(!ac)return;var m=bells[Math.floor(Math.random()*bells.length)],t=ac.currentTime;tone(mf(m),t,.35,.05,'sine');tone(mf(m)*2.01,t,.2,.02,'sine')}};
  function musicUi(on){sndBtn.setAttribute('aria-pressed',on?'true':'false');sndBtn.setAttribute('aria-label',on?'Turn music off':'Turn music on');musicSw.setAttribute('aria-checked',on?'true':'false')}
  function toggleMusic(){
    if(!musicOn){if(!ensureAc()){toast('Music is not available in this browser');return}musicOn=true;playLoop();musicUi(true)}
    else{musicOn=false;clearTimeout(loopT);try{musicGain.disconnect();musicGain=ac.createGain();musicGain.connect(master)}catch(e){}musicUi(false)}
  }
  sndBtn.addEventListener('click',toggleMusic);musicSw.addEventListener('click',toggleMusic);

  /* ---------- smooth anchor links ---------- */
  $$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){
    var id=a.getAttribute('href').slice(1),el=id==='top'?null:document.getElementById(id);
    e.preventDefault();window.scrollTo({top:el?el.getBoundingClientRect().top+scrollY-56:0,behavior:reduce?'auto':'smooth'});
  })});

  /* ---------- nav state, page progress, parallax ---------- */
  var nav=$('#nav'),pbar=$('#pbar'),links=$$('.links a'),secs=['top','countdown','card','wishes','advent','music','games','wishtree','globe','secret','charquiz'].map(function(id){return {id:id,el:document.getElementById(id)}});
  var pars=$$('[data-par]'),ticking=false;
  function onScroll(){
    var y=scrollY,max=root.scrollHeight-innerHeight;
    pbar.style.width=(max>0?y/max*100:0)+'%';
    nav.classList.toggle('solid',y>40);
    var cur='top';secs.forEach(function(s){if(s.el.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
    links.forEach(function(a){a.classList.toggle('on',a.dataset.s===cur)});
    if(!reduce)pars.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-300||r.top>innerHeight+300)return;var off=(r.top+r.height/2-innerHeight/2)*parseFloat(el.dataset.par);el.style.transform='translate3d(0,'+(-off).toFixed(1)+'px,0)'});
    ticking=false;
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  addEventListener('resize',onScroll);onScroll();

  /* ---------- reveal on scroll + counters ---------- */
  function countUp(el){
    var to=parseFloat(el.dataset.count),suf=el.dataset.suf||'';
    if(reduce){el.textContent=to+suf;return}
    var t0=performance.now();(function step(now){var k=ease(clamp((now-t0)/1200,0,1));el.textContent=Math.round(to*k)+suf;if(k<1)requestAnimationFrame(step)})(t0);
  }
  var revealed=function(el){el.classList.add('in');if(el.hasAttribute('data-burst')&&window.SD&&SD.rain)SD.rain(34);setTimeout(function(){el.classList.add('done')},1300);$$('[data-count]',el).forEach(countUp);if(el.id==='cdBox')startCd()};
  if('IntersectionObserver' in window){
    var io=window.SD_IO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){revealed(e.target);io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
    $$('.rv').forEach(function(el){io.observe(el)});
  }else{$$('.rv').forEach(revealed)}

  /* ---------- countdown ---------- */
  var cd={d:$('#cdD'),h:$('#cdH'),m:$('#cdM'),s:$('#cdS')},cdMsg=$('#cdMsg'),cdK=reduce?1:0,cdStarted=false;
  var pad=function(n){return n<10?'0'+n:''+n};
  function tick(){
    var now=new Date(),y=now.getFullYear(),t=new Date(y,11,25),end=new Date(y,11,26);
    if(now>=end)t=new Date(y+1,11,25);
    if(now>=t&&now<end){cd.d.textContent='0';cd.h.textContent='00';cd.m.textContent='00';cd.s.textContent='00';cdMsg.textContent="It's Christmas Day. Merry Christmas!";return}
    var s=Math.floor((t-now)/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),sec=s%60;
    cd.d.textContent=Math.round(d*cdK);cd.h.textContent=pad(Math.round(h*cdK));cd.m.textContent=pad(Math.round(m*cdK));cd.s.textContent=pad(Math.round(sec*cdK));
    cdMsg.textContent=(d===1?'1 day':d+' days')+' left until December 25, '+t.getFullYear()+'.';
  }
  function startCd(){}
  var cdTiles=$('.tiles');cdTiles.id='cdBox';
  var cdIo=('IntersectionObserver' in window)?new IntersectionObserver(function(es){if(es[0].isIntersecting&&!cdStarted){cdStarted=true;cdIo.disconnect();
    if(reduce){cdK=1;tick();return}
    var t0=performance.now();(function step(now){cdK=ease(clamp((now-t0)/1100,0,1));tick();if(cdK<1)requestAnimationFrame(step)})(t0)}},{threshold:.2}):null;
  if(cdIo)cdIo.observe(cdTiles);else{cdK=1}
  tick();setInterval(tick,500);

  /* ---------- page snow (falls over the content below the scene) ---------- */
  var sc=$('#snow'),sx=sc.getContext('2d'),SW=0,SH=0,fl=[],heroEl=$('#top');
  for(var i=0;i<200;i++)fl.push({x:Math.random(),y:Math.random(),r:1.2+Math.random()*2.6,vy:.04+Math.random()*.09,ph:Math.random()*6.28,dr:.2+Math.random()*.5});
  function sResize(){var d=Math.min(devicePixelRatio||1,2);SW=sc.clientWidth;SH=sc.clientHeight;sc.width=Math.round(SW*d);sc.height=Math.round(SH*d);sx.setTransform(d,0,0,d,0,0)}
  addEventListener('resize',sResize);sResize();
  var sl=0;
  (function sLoop(ts){
    requestAnimationFrame(sLoop);
    var dt=Math.min(.05,ts/1000-sl||.016);sl=ts/1000;
    var heroEnd=heroEl.offsetHeight-innerHeight,o=clamp((scrollY-heroEnd+innerHeight*.5)/(innerHeight*.5),0,1);
    sc.style.opacity=FX.snow?o:0;
    if(!FX.snow||o<=0)return;
    sx.clearRect(0,0,SW,SH);sx.fillStyle='#fff';
    var n=Math.min(fl.length,Math.floor(120*FX.snowAmt)),spd=reduce?0:FX.speed;
    for(var k=0;k<n;k++){var f=fl[k];f.y+=f.vy*dt*spd*(1+Math.abs(FX.wind||0)*.8);var wd=FX.wind||0;f.x+=Math.sin(ts/1000*f.dr+f.ph)*.02*dt*spd+wd*.3*dt*spd;if(f.y>1.02){f.y=-.02;f.x=Math.random()}
      sx.globalAlpha=.55;sx.beginPath();sx.arc(((f.x%1)+1)%1*SW,f.y*SH,f.r,0,6.2832);sx.fill()}
    sx.globalAlpha=1;
  })(0);

  /* ---------- card maker ---------- */
  var TT=function(x){return x};
  var PRESETS=[
    'May your night be full of snow, soft lights and your favorite people.',
    'Wishing you a Christmas that feels like warm cocoa on a cold day.',
    'Big smiles, good food and a little bit of magic for you this season.',
    'Thank you for being one of the best parts of my year. Merry Christmas!',
    'Hope Santa is generous and the leftovers last until New Year.'
  ];
  if(window.SD)window.SD.presets=PRESETS;
  var THEMES={candy:{a:'#ff5d8f',b:'#6b4fc2',t:'#ffffff',h:'#ffd45e'},mint:{a:'#2fd0a0',b:'#2b63c8',t:'#ffffff',h:'#ffe58a'},gold:{a:'#ffd45e',b:'#ff8f6b',t:'#2a1f63',h:'#ffffff'}};
  var cv=$('#cardCv'),cx=cv.getContext('2d'),toIn=$('#to'),fromIn=$('#from'),sel=$('#msgSel'),custom=$('#msgCustom'),customWrap=$('#customWrap');
  function theme(){var r=$('input[name="theme"]:checked');return r?r.value:'candy'}
  function message(){return sel.value==='c'?(custom.value.trim()||'Write your own message here.'):PRESETS[+sel.value]}
  function tokens(text){var out=[];text.split(/\s+/).forEach(function(w){if(w)out.push({s:w,sp:true})});return out}
  function wrap(text,maxW){var lines=[],line='';tokens(text).forEach(function(k){var t=line+k.s;if(cx.measureText(t.trim()).width>maxW&&line){lines.push(line.trim());line=k.s+(k.sp?' ':'')}else line=t+(k.sp?' ':'')});if(line.trim())lines.push(line.trim());return lines}
  function fitFont(txt,size,fam,maxW){do{cx.font='700 '+size+'px '+fam;size-=6}while(cx.measureText(txt).width>maxW&&size>60)}
  function sparkle(x,y,r,rot){cx.beginPath();for(var i=0;i<8;i++){var a=rot+i*Math.PI/4,rr=i%2?r*.3:r;cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}cx.closePath();cx.fill()}

  /* ---------- optional photo on the card ---------- */
  var photoImg=null,photoInput=$('#cardPhoto'),photoPrev=$('#photoPrev'),photoPrevImg=$('#photoPrevImg'),photoClear=$('#photoClear');
  function drawImageCover(ctx,img,x,y,w,h){
    var iw=img.width,ih=img.height,s=Math.max(w/iw,h/ih),sw=w/s,sh=h/s,sx=(iw-sw)/2,sy=(ih-sh)/2;
    ctx.drawImage(img,sx,sy,sw,sh,x,y,w,h);
  }
  function setPhoto(img,url){
    photoImg=img;photoPrevImg.src=url;photoPrev.hidden=false;drawCard();if(SD.award)SD.award('card');
  }
  function clearPhoto(){
    photoImg=null;photoPrevImg.src='';photoPrev.hidden=true;if(photoInput)photoInput.value='';drawCard();
  }
  if(photoInput)photoInput.addEventListener('change',function(){
    var f=photoInput.files&&photoInput.files[0];if(!f)return;
    if(!/^image\//.test(f.type)){toast('Please choose an image file');photoInput.value='';return}
    var reader=new FileReader();
    reader.onload=function(){
      var img=new Image();
      img.onload=function(){
        /* downscale very large photos so the card stays quick to draw/save */
        var max=1000,iw=img.width,ih=img.height;
        if(Math.max(iw,ih)>max){
          var s=max/Math.max(iw,ih),oc=document.createElement('canvas');
          oc.width=Math.round(iw*s);oc.height=Math.round(ih*s);
          oc.getContext('2d').drawImage(img,0,0,oc.width,oc.height);
          var small=new Image();small.onload=function(){setPhoto(small,oc.toDataURL('image/jpeg',.9))};small.src=oc.toDataURL('image/jpeg',.9);
        }else setPhoto(img,reader.result);
      };
      img.onerror=function(){toast('Could not read that photo')};
      img.src=reader.result;
    };
    reader.onerror=function(){toast('Could not read that photo')};
    reader.readAsDataURL(f);
  });
  if(photoClear)photoClear.addEventListener('click',clearPhoto);

  function drawCard(){
    var th=THEMES[theme()],W=1080,H=1350,seed=5,hasPhoto=!!photoImg;
    function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
    var g=cx.createLinearGradient(0,0,W,H);g.addColorStop(0,th.a);g.addColorStop(1,th.b);cx.fillStyle=g;cx.fillRect(0,0,W,H);
    var rg=cx.createRadialGradient(W*.8,H*.12,10,W*.8,H*.12,460);rg.addColorStop(0,'rgba(255,255,255,.35)');rg.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=rg;cx.fillRect(0,0,W,H);
    cx.fillStyle='rgba(255,255,255,.7)';for(var i=0;i<90;i++){cx.globalAlpha=.3+rnd()*.6;cx.beginPath();cx.arc(rnd()*W,rnd()*H*.9,2+rnd()*6,0,6.2832);cx.fill()}
    cx.globalAlpha=.9;cx.fillStyle=th.h;for(i=0;i<12;i++)sparkle(60+rnd()*(W-120),60+rnd()*H*.75,10+rnd()*16,rnd()*3);
    cx.globalAlpha=1;cx.textAlign='center';cx.textBaseline='alphabetic';
    cx.shadowColor='rgba(42,31,99,.35)';cx.shadowOffsetY=8;cx.shadowBlur=0;
    var titleY1=hasPhoto?185:270,titleY2=hasPhoto?345:450,titleSize=hasPhoto?150:190,titleMaxW=hasPhoto?820:940;
    var t1=TT('Merry'),t2=TT('Christmas');fitFont(t1,titleSize,'Poppins,"Trebuchet MS",sans-serif',titleMaxW);cx.fillStyle=th.t;cx.fillText(t1,W/2,titleY1);fitFont(t2,titleSize,'Poppins,"Trebuchet MS",sans-serif',titleMaxW);cx.fillStyle=th.h;cx.fillText(t2,W/2,titleY2);
    cx.shadowColor='transparent';
    var y;
    if(hasPhoto){
      var pr=145,pcx=W/2,pcy=titleY2+185;
      cx.save();
      cx.shadowColor='rgba(42,31,99,.45)';cx.shadowBlur=26;cx.shadowOffsetY=10;
      cx.beginPath();cx.arc(pcx,pcy,pr+12,0,6.2832);cx.fillStyle='#fff';cx.fill();
      cx.shadowColor='transparent';
      cx.save();cx.beginPath();cx.arc(pcx,pcy,pr,0,6.2832);cx.closePath();cx.clip();
      drawImageCover(cx,photoImg,pcx-pr,pcy-pr,pr*2,pr*2);
      cx.restore();
      cx.lineWidth=6;cx.strokeStyle=th.h;cx.beginPath();cx.arc(pcx,pcy,pr+6,0,6.2832);cx.stroke();
      cx.restore();
      y=pcy+pr+90;
    }else y=560;
    var to=toIn.value.trim(),from=fromIn.value.trim();
    cx.fillStyle=th.t;
    if(to){cx.font='700 '+(hasPhoto?56:66)+'px Poppins,"Trebuchet MS",sans-serif';cx.fillText(TT('For '+to),W/2,y);y+=hasPhoto?90:104}else y+=hasPhoto?20:30;
    cx.font='700 '+(hasPhoto?52:58)+'px Inter,"Segoe UI",sans-serif';
    var lines=wrap(TT(message()),hasPhoto?780:820).slice(0,hasPhoto?4:5);lines.forEach(function(l,k){cx.fillText(l,W/2,y+k*(hasPhoto?70:78))});
    if(from){cx.font='700 58px Poppins,"Trebuchet MS",sans-serif';cx.fillStyle=th.h;cx.fillText(TT('With love, '+from),W/2,1095)}
    cx.fillStyle='#ffffff';cx.beginPath();cx.moveTo(0,H);cx.lineTo(0,1210);cx.bezierCurveTo(260,1150,520,1260,760,1200);cx.bezierCurveTo(900,1165,1000,1190,W,1180);cx.lineTo(W,H);cx.closePath();cx.fill();
    [[150,1215,56],[935,1190,64],[1010,1205,40]].forEach(function(t){
      cx.fillStyle='#b0794a';cx.fillRect(t[0]-6,t[1]-6,12,30);
      cx.fillStyle='#2fb98a';cx.beginPath();cx.arc(t[0],t[1]-t[2]*.45,t[2]*.5,0,6.2832);cx.fill();
      cx.fillStyle='#45cf9c';cx.beginPath();cx.arc(t[0],t[1]-t[2]*.95,t[2]*.36,0,6.2832);cx.fill();
      cx.fillStyle='#fff';cx.beginPath();cx.arc(t[0],t[1]-t[2]*1.25,t[2]*.14,0,6.2832);cx.fill();
    });
    cx.fillStyle='rgba(42,31,99,.55)';cx.font='700 34px Poppins,"Trebuchet MS",sans-serif';cx.fillText('Snow Day',W/2,1315);
  }
  var redraw=function(){drawCard()};
  [toIn,fromIn,custom].forEach(function(el){el.addEventListener('input',redraw)});
  sel.addEventListener('change',function(){customWrap.hidden=sel.value!=='c';redraw()});
  $$('input[name="theme"]').forEach(function(r){r.addEventListener('change',redraw)});
  try{
    var q=new URLSearchParams(location.search);
    if(q.get('to'))toIn.value=q.get('to').slice(0,24);
    if(q.get('from'))fromIn.value=q.get('from').slice(0,24);
    if(THEMES[q.get('t')]){var r=$('input[name="theme"][value="'+q.get('t')+'"]');if(r)r.checked=true}
    if(q.get('m')==='c'&&q.get('c')){sel.value='c';custom.value=q.get('c').slice(0,150);customWrap.hidden=false}
    else if(q.get('m')&&PRESETS[+q.get('m')])sel.value=q.get('m');
  }catch(e){}
  drawCard();
  if(document.fonts&&document.fonts.load){Promise.all([document.fonts.load('700 100px Poppins'),document.fonts.load('700 40px Inter')]).then(drawCard).catch(function(){})}
  $('#dl').addEventListener('click',function(){
    drawCard();
    cv.toBlob(function(b){
      if(!b){toast('Could not save the picture');return}
      var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='christmas-card.png';document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(u)},3000);toast('Saved as christmas-card.png');if(SD.award)SD.award('card');if(SD.burst)SD.burst(innerWidth/2,innerHeight*.6,60);
    },'image/png');
  });
  function makeLink(){
    var u;try{u=new URL(location.href);u.hash='';['to','from','t','m','c','l','nointro'].forEach(function(k){u.searchParams.delete(k)});
      if(toIn.value.trim())u.searchParams.set('to',toIn.value.trim());if(fromIn.value.trim())u.searchParams.set('from',fromIn.value.trim());
      u.searchParams.set('t',theme());u.searchParams.set('m',sel.value);if(sel.value==='c')u.searchParams.set('c',custom.value.trim());
      u=u.toString()}catch(e){u=location.href}
    return u;
  }
  var shNat=$('#shNative');
  function shareText(){var to=toIn.value.trim();return (to?'Merry Christmas, '+to+'! ':'Merry Christmas! ')+'I made you a little Christmas surprise.'}
  if(shNat&&navigator.share){shNat.hidden=false;shNat.addEventListener('click',function(){
    navigator.share({title:'Merry Christmas',text:shareText(),url:makeLink()}).then(function(){if(SD.award)SD.award('card')},function(){});
  })}
  function copy(text,ok){
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(function(){toast(ok)},function(){toast('Copy failed. Select the text and copy it by hand.')})}
    else toast('Copy is not available here. Select the text and copy it by hand.');
  }

  /* ---------- wishes ---------- */
  var WISHES=[
    {t:'family',x:'Merry Christmas to the people who make home feel like home.'},
    {t:'family',x:'Thank you for every dinner, every hug and every ridiculous family photo.'},
    {t:'family',x:'Wishing our family a quiet, cozy and happy Christmas.'},
    {t:'friends',x:'Merry Christmas, friend. Here is to more laughs next year.'},
    {t:'friends',x:'You made this year brighter. Have a wonderful Christmas!'},
    {t:'friends',x:'Sending you snowflakes, hugs and a very merry holiday.'},
    {t:'funny',x:'I am not saying I am on the nice list, but I did share my fries once.'},
    {t:'funny',x:'May your tree stay upright and your lights stay untangled.'},
    {t:'funny',x:'Merry Christmas! Calories do not count until January.'}
  ];
  var grid=$('#wishGrid'),wishMore=$('#wishMore'),WISH_LIMIT=4,wishExpanded=false;
  WISHES.forEach(function(w,i){
    var c=document.createElement('article');c.className='glass wish tilt rv';c.dataset.t=w.t;c.style.setProperty('--d',(i%3)*90+'ms');
    c.innerHTML='<span class="tag"></span><p></p><div class="acts"><button type="button" class="mini cp">Copy</button><button type="button" class="mini us">Use in card</button></div>';
    c.querySelector('.tag').textContent=w.t;c.querySelector('p').textContent=w.x;
    c.querySelector('.cp').addEventListener('click',function(){copy(w.x,'Wish copied');if(SD.award)SD.award('wish')});
    c.querySelector('.us').addEventListener('click',function(){
      sel.value='c';customWrap.hidden=false;custom.value=w.x.slice(0,150);drawCard();
      window.scrollTo({top:$('#card').getBoundingClientRect().top+scrollY-56,behavior:reduce?'auto':'smooth'});toast('Wish added to your card');
    });
    grid.appendChild(c);if(io)io.observe(c);else c.classList.add('in');
  });
  /* show only a few wishes at a time so the section doesn't feel like a wall of text;
     "See more" reveals the rest for the current filter */
  function applyWishView(){
    var onChip=$('#wishChips .chip.on'),f=onChip?onChip.dataset.f:'all',shown=0;
    $$('.wish').forEach(function(w){
      var match=f==='all'||w.dataset.t===f;
      var within=match&&(wishExpanded||shown<WISH_LIMIT);
      if(match&&within)shown++;
      w.hidden=!within;
      if(within)w.classList.add('in');
    });
    var total=$$('.wish').filter(function(w){return f==='all'||w.dataset.t===f}).length;
    if(wishMore){
      var hasMore=total>WISH_LIMIT;
      wishMore.hidden=!hasMore;
      wishMore.textContent=wishExpanded?'Show fewer wishes':'See more wishes';
    }
  }
  $$('#wishChips .chip').forEach(function(ch){ch.addEventListener('click',function(){
    $$('#wishChips .chip').forEach(function(o){var on=o===ch;o.classList.toggle('on',on);o.setAttribute('aria-pressed',on?'true':'false')});
    wishExpanded=false;applyWishView();
  })});
  if(wishMore)wishMore.addEventListener('click',function(){
    wishExpanded=!wishExpanded;applyWishView();
    if(!wishExpanded)window.scrollTo({top:$('#wishes').getBoundingClientRect().top+scrollY-56,behavior:reduce?'auto':'smooth'});
  });
  applyWishView();

  /* ---------- 3D tilt on hover ---------- */
  var fine=window.matchMedia&&matchMedia('(pointer: fine)').matches;
  if(fine&&!reduce){
    document.addEventListener('pointermove',function(e){
      var el=e.target.closest&&e.target.closest('.tilt');
      $$('.tilt.tilted').forEach(function(t){if(t!==el){t.classList.remove('tilted');t.style.transform=''}});
      if(!el||!FX.tilt||!el.classList.contains('in'))return;
      var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
      el.classList.add('tilted');el.style.transform='perspective(700px) rotateX('+(-py*8).toFixed(2)+'deg) rotateY('+(px*10).toFixed(2)+'deg) translateY(-4px)';
    });
    document.addEventListener('pointerleave',function(){$$('.tilt.tilted').forEach(function(t){t.classList.remove('tilted');t.style.transform=''})});
  }
})();