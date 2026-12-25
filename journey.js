/* Christmas journey: scroll-driven animation that runs from the first section to the last.
   - Santa's sleigh flies across the page as you scroll
   - A winter village slides along the bottom of the screen
   - Christmas decorations in every section float, spin and grow as you pass them
   - Light-string dividers draw themselves between sections
   - The background colour drifts as you go down the page, and a candy-cane bar shows progress */
(function(){
  var SD=window.SD||{},FX=window.FX||{},reduce=SD.reduce;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
  var body=document.body,hero=document.getElementById('top');
  function mk(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e}

  /* ---------- artwork ---------- */
  var S='stroke="#2a1f63" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  var ART={
    tree:'<svg viewBox="0 0 100 130"><rect x="43" y="104" width="14" height="20" rx="3" fill="#a86a3c" '+S+'/><path d="M50 36 L82 70 H18Z" fill="#2fb27d" '+S+'/><path d="M50 56 L88 94 H12Z" fill="#35c48a" '+S+'/><path d="M50 78 L94 116 H6Z" fill="#2fb27d" '+S+'/><path d="M50 8 l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffd45e" '+S+'/><circle cx="40" cy="64" r="4.5" fill="#ff5d8f"/><circle cx="60" cy="86" r="4.5" fill="#7cc8ff"/><circle cx="34" cy="98" r="4.5" fill="#ffd45e"/><circle cx="66" cy="104" r="4.5" fill="#ff5d8f"/></svg>',
    snowman:'<svg viewBox="0 0 100 130"><circle cx="50" cy="94" r="30" fill="#fff" '+S+'/><circle cx="50" cy="48" r="22" fill="#fff" '+S+'/><rect x="32" y="16" width="36" height="8" rx="3" fill="#2a1f63"/><rect x="38" y="0" width="24" height="20" rx="4" fill="#2a1f63"/><rect x="38" y="12" width="24" height="5" fill="#ff5d8f"/><circle cx="42" cy="44" r="3" fill="#2a1f63"/><circle cx="58" cy="44" r="3" fill="#2a1f63"/><path d="M50 50 L70 55 L50 58Z" fill="#ff9a3c" '+S+'/><path d="M30 68 Q50 80 70 68" fill="none" stroke="#ff5d8f" stroke-width="9" stroke-linecap="round"/><circle cx="50" cy="90" r="3.5" fill="#2a1f63"/><circle cx="50" cy="104" r="3.5" fill="#2a1f63"/><path d="M22 86 L2 70M78 86 L98 70" stroke="#a86a3c" stroke-width="4" stroke-linecap="round"/></svg>',
    stocking:'<svg viewBox="0 0 100 130"><path d="M26 14 H70 V70 Q70 92 88 100 Q100 106 94 120 Q88 130 70 126 Q28 116 26 74Z" fill="#ff5d8f" '+S+'/><rect x="20" y="6" width="56" height="20" rx="8" fill="#fff" '+S+'/><path d="M34 44 H62M34 58 H62" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></svg>',
    candy:'<svg viewBox="0 0 90 130"><path d="M26 124 V44 Q26 12 52 12 Q76 12 76 38" fill="none" stroke="#2a1f63" stroke-width="22" stroke-linecap="round"/><path d="M26 124 V44 Q26 12 52 12 Q76 12 76 38" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/><path d="M26 124 V44 Q26 12 52 12 Q76 12 76 38" fill="none" stroke="#ff5d8f" stroke-width="15" stroke-dasharray="11 16"/></svg>',
    gift:'<svg viewBox="0 0 110 110"><rect x="12" y="46" width="86" height="58" rx="7" fill="#7cc8ff" '+S+'/><rect x="6" y="32" width="98" height="22" rx="7" fill="#9bd6ff" '+S+'/><rect x="49" y="32" width="12" height="72" fill="#ffd45e" '+S+'/><path d="M55 32 C35 4 14 16 30 30Z M55 32 C75 4 96 16 80 30Z" fill="#ffd45e" '+S+'/></svg>',
    wreath:'<svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="38" fill="none" stroke="#2a1f63" stroke-width="30"/><circle cx="55" cy="55" r="38" fill="none" stroke="#2fb27d" stroke-width="23"/><circle cx="55" cy="55" r="38" fill="none" stroke="#6de8b0" stroke-width="8" stroke-dasharray="3 10" opacity=".8"/><circle cx="30" cy="34" r="5" fill="#ff5d8f"/><circle cx="82" cy="40" r="5" fill="#ff5d8f"/><circle cx="76" cy="82" r="5" fill="#ffd45e"/><path d="M55 90 L38 106 L50 94 L38 82Z M55 90 L72 106 L60 94 L72 82Z" fill="#ff5d8f" '+S+'/><circle cx="55" cy="90" r="6" fill="#ff5d8f" '+S+'/></svg>',
    bell:'<svg viewBox="0 0 100 110"><path d="M50 8 C28 8 24 34 22 56 C20 70 12 78 8 86 H92 C88 78 80 70 78 56 C76 34 72 8 50 8Z" fill="#ffd45e" '+S+'/><circle cx="50" cy="98" r="9" fill="#ffc22e" '+S+'/><path d="M34 28 Q30 44 30 58" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="M44 6 Q50 -2 56 6" fill="none" stroke="#ff5d8f" stroke-width="6" stroke-linecap="round"/></svg>',
    ginger:'<svg viewBox="0 0 100 120"><g fill="#c98a52" '+S+'><circle cx="50" cy="22" r="17"/><rect x="28" y="38" width="44" height="46" rx="14"/><rect x="2" y="42" width="34" height="14" rx="7"/><rect x="64" y="42" width="34" height="14" rx="7"/><rect x="28" y="76" width="18" height="40" rx="8"/><rect x="54" y="76" width="18" height="40" rx="8"/></g><circle cx="44" cy="20" r="2.8" fill="#2a1f63"/><circle cx="56" cy="20" r="2.8" fill="#2a1f63"/><path d="M42 29 Q50 36 58 29" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="54" r="4" fill="#ff5d8f"/><circle cx="50" cy="68" r="4" fill="#5fe0b7"/></svg>',
    star:'<svg viewBox="0 0 110 110"><path d="M55 6 l14 31 34 4-25 23 7 34-30-17-30 17 7-34-25-23 34-4z" fill="#ffd45e" '+S+'/><path d="M55 24 l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" fill="#fff3b8"/></svg>',
    holly:'<svg viewBox="0 0 110 100"><path d="M52 52 C34 20 8 28 8 44 C20 40 20 52 12 58 C26 58 36 66 52 52Z" fill="#2fb27d" '+S+'/><path d="M58 52 C76 20 102 28 102 44 C90 40 90 52 98 58 C84 58 74 66 58 52Z" fill="#35c48a" '+S+'/><circle cx="48" cy="66" r="11" fill="#ff5d8f" '+S+'/><circle cx="64" cy="70" r="11" fill="#ff5d8f" '+S+'/><circle cx="56" cy="82" r="11" fill="#ff5d8f" '+S+'/></svg>',
    ornament:'<svg viewBox="0 0 100 120"><rect x="40" y="6" width="20" height="14" rx="3" fill="#ffd45e" '+S+'/><path d="M50 0 V6" stroke="#2a1f63" stroke-width="3"/><circle cx="50" cy="70" r="40" fill="#ff5d8f" '+S+'/><path d="M14 66 Q50 84 86 66 M16 82 Q50 100 84 82" fill="none" stroke="#fff" stroke-width="5" opacity=".75"/><circle cx="36" cy="52" r="7" fill="#fff" opacity=".45"/></svg>'
  };
  var SLEIGH='<svg viewBox="0 0 330 120" aria-hidden="true">'+
   '<g stroke="#2a1f63" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+
   '<path d="M98 60 H196" fill="none" stroke="#ffd45e" stroke-width="3"/>'+
   '<g class="rd"><ellipse cx="62" cy="62" rx="26" ry="14" fill="#b8763f"/><path d="M42 72 v22M52 76 v20M72 76 v18M82 70 v22" stroke="#8a5530" stroke-width="5" fill="none"/><circle cx="92" cy="44" r="12" fill="#c98a52"/><path d="M90 34 l-6-16 M96 34 l8-14 M84 22 l-9-3 M104 21 l8-2" stroke="#8a5530" stroke-width="3" fill="none"/><circle cx="102" cy="48" r="5" fill="#ff3d5e"/><circle cx="90" cy="42" r="2" fill="#2a1f63"/></g>'+
   '<g class="rd2"><ellipse cx="144" cy="64" rx="26" ry="14" fill="#a56a38"/><path d="M124 74 v22M134 78 v18M154 78 v20M164 72 v22" stroke="#8a5530" stroke-width="5" fill="none"/><circle cx="174" cy="46" r="12" fill="#b8763f"/><path d="M172 36 l-6-16 M178 36 l8-14 M166 24 l-9-3" stroke="#8a5530" stroke-width="3" fill="none"/><circle cx="184" cy="50" r="4" fill="#2a1f63"/><circle cx="172" cy="44" r="2" fill="#2a1f63"/></g>'+
   '<path d="M198 56 H214" stroke="#ffd45e" stroke-width="3" fill="none"/>'+
   '<path d="M214 40 Q214 82 246 84 H318 Q328 84 322 72 Q300 62 296 40Z" fill="#ff5d8f"/>'+
   '<path d="M210 96 H322 Q334 96 332 84" fill="none" stroke="#ffd45e" stroke-width="5"/><path d="M226 84 V96M300 84 V96" stroke="#ffd45e" stroke-width="4"/>'+
   '<rect x="236" y="22" width="40" height="30" rx="10" fill="#3b6cff" stroke="none"/><path d="M232 30 Q256 -2 280 30Z" fill="#ff3d5e"/><circle cx="282" cy="30" r="7" fill="#fff"/><circle cx="256" cy="40" r="15" fill="#ffd9b8"/><path d="M243 44 Q256 62 269 44 Q256 50 243 44Z" fill="#fff"/><circle cx="251" cy="38" r="2" fill="#2a1f63"/><circle cx="261" cy="38" r="2" fill="#2a1f63"/><circle cx="256" cy="42" r="3" fill="#ff8a8a" stroke="none"/><path d="M232 30 H280" stroke="#fff" stroke-width="7"/>'+
   '<rect x="268" y="52" width="28" height="22" rx="4" fill="#5fe0b7"/><path d="M282 52 V74" stroke="#ffd45e" stroke-width="4"/>'+
   '</g></svg>';

  /* ---------- fixed layers ---------- */
  var tint=mk('div','jtint');tint.setAttribute('aria-hidden','true');
  var far=mk('div','jfar'),near=mk('div','jnear');far.setAttribute('aria-hidden','true');near.setAttribute('aria-hidden','true');
  var sleigh=mk('div','jsleigh',SLEIGH);sleigh.setAttribute('aria-hidden','true');
  var tailCv=mk('canvas','jtail');tailCv.setAttribute('aria-hidden','true');body.appendChild(tailCv);
  var jcv=mk('canvas','jcv');jcv.setAttribute('aria-hidden','true');
  var gp=mk('div','gprog');gp.setAttribute('aria-hidden','true');gp.appendChild(mk('i'));
  body.appendChild(tint);body.appendChild(far);body.appendChild(near);body.appendChild(jcv);body.appendChild(sleigh);body.appendChild(gp);

  /* village backgrounds as inline SVG tiles */
  function pines(xs,col,h){return xs.map(function(x){return '<path d="M'+x+' 140 l-'+h*.34+' 0 l'+h*.17+' -'+h*.3+' l-'+h*.14+' 0 l'+h*.2+' -'+h*.3+' l-'+h*.11+' 0 l'+h*.18+' -'+h*.4+' l'+h*.18+' '+h*.4+' l-'+h*.11+' 0 l'+h*.2+' '+h*.3+' l-'+h*.14+' 0 l'+h*.17+' '+h*.3+'z" fill="'+col+'"/>'}).join('')}
  function house(x,w,hh,wall,roof,win){var y=140-hh;return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+hh+'" rx="3" fill="'+wall+'"/><path d="M'+(x-6)+' '+(y+2)+' L'+(x+w/2)+' '+(y-hh*.55)+' L'+(x+w+6)+' '+(y+2)+'Z" fill="'+roof+'"/><path d="M'+(x-6)+' '+(y+2)+' L'+(x+w/2)+' '+(y-hh*.55)+' L'+(x+w+6)+' '+(y+2)+' l-6 6 l-10 -4 l-12 6 l-10 -5 l-10 5 l-12 -6 l-10 4z" fill="#fff" opacity=".92"/><rect x="'+(x+w*.2)+'" y="'+(y+hh*.3)+'" width="'+w*.2+'" height="'+w*.2+'" rx="2" fill="'+win+'"/><rect x="'+(x+w*.6)+'" y="'+(y+hh*.3)+'" width="'+w*.2+'" height="'+w*.2+'" rx="2" fill="'+win+'"/><rect x="'+(x+w*.42)+'" y="'+(y+hh*.62)+'" width="'+w*.16+'" height="'+hh*.38+'" rx="2" fill="#6b3f2b"/>'}
  function uri(svg){return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")'}
  var farSvg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="140" viewBox="0 0 1200 140"><path d="M0 140 V86 Q150 40 300 82 T600 76 T900 84 T1200 86 V140Z" fill="#3b3a8f" opacity=".55"/>'+pines([60,120,330,420,560,700,780,980,1080,1150],'#2c2b78',70)+'</svg>';
  var nearSvg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="140" viewBox="0 0 1200 140"><path d="M0 140 V108 Q200 84 400 106 T800 104 T1200 108 V140Z" fill="#e9f0ff"/>'+pines([40,210,520,690,930,1130],'#1d6e55',92)+pines([90,590,1000],'#27996f',70)+house(130,70,52,'#ff9a8d','#c1456a','#ffd45e')+house(420,86,62,'#7cc8ff','#4a6fd0','#fff3b8')+house(760,64,48,'#ffd45e','#d7584a','#fff3b8')+house(1040,76,56,'#b69cff','#6a4fc2','#ffd45e')+'<circle cx="355" cy="124" r="9" fill="#fff"/><circle cx="355" cy="110" r="6.5" fill="#fff"/><circle cx="353" cy="109" r="1.2" fill="#2a1f63"/><circle cx="357" cy="109" r="1.2" fill="#2a1f63"/><path d="M355 111 l6 1.5 -6 1.5z" fill="#ff9a3c"/></svg>';
  far.style.backgroundImage=uri(farSvg);near.style.backgroundImage=uri(nearSvg);

  /* ---------- section decorations ---------- */
  var PLAN={countdown:[['tree','L',10,'r'],['snowman','R',58,'l']],card:[['gift','R',9,'l'],['candy','L',52,'r']],wishes:[['stocking','L',9,'r'],['bell','R',50,'l']],advent:[['wreath','R',8,'r'],['ginger','L',56,'l']],music:[['star','L',10,'r'],['holly','R',54,'l']],games:[['ornament','R',9,'r'],['snowman','L',58,'l']],facts:[['tree','L',14,'l'],['gift','R',58,'r']]};
  var decos=[];
  Object.keys(PLAN).forEach(function(id){
    var sec=document.getElementById(id);if(!sec)return;
    PLAN[id].forEach(function(d,i){
      var o=mk('div','deco '+(d[1]==='L'?'dl':'dr'),'<div class="di">'+ART[d[0]]+'</div>');
      o.style.top=d[2]+'%';o.style.setProperty('--dd',(i*1.3+Math.random()).toFixed(2)+'s');o.setAttribute('aria-hidden','true');
      sec.appendChild(o);decos.push({el:o,inner:o.firstChild,spin:d[3]==='r'?1:-1,sp:.5+i*.25});
    });
  });

  /* ---------- light-string dividers ---------- */
  var COL=['#ff5d8f','#ffd45e','#5fe0b7','#7cc8ff','#c9a8ff'],divs=[];
  $$('main > .sec, main > .world').forEach(function(sec,idx){
    if(idx===0)return;
    var n=16,w=1600,path='M0 30',bulbs='';
    for(var i=0;i<n;i++){var x0=i*w/n,x1=(i+1)*w/n,cx=(x0+x1)/2;path+=' Q'+cx+' '+(i%2?52:8)+' '+x1+' 30';
      var bx=x1-(w/n)*.5,by=i%2?30+14:30-14;bulbs+='<g class="bb" transform="translate('+(x0+w/n*.5)+' '+(i%2?42:18)+')"><path d="M0 -8 v-6" stroke="#2a1f63" stroke-width="2"/><ellipse rx="6" ry="8.5" fill="'+COL[i%5]+'" stroke="#2a1f63" stroke-width="2"/></g>'}
    var d=mk('div','sdiv','<svg viewBox="0 0 1600 60" width="1600" height="60"><path class="wire" d="'+path+'" fill="none" stroke="#2a1f63" stroke-width="3" stroke-linecap="round"/>'+bulbs+'</svg>');
    d.setAttribute('aria-hidden','true');sec.parentNode.insertBefore(d,sec);
    var wire=d.querySelector('.wire'),len=wire.getTotalLength?wire.getTotalLength():2000;wire.style.strokeDasharray=len;wire.style.strokeDashoffset=len;
    divs.push({el:d,wire:wire,len:len,bulbs:$$('.bb',d)});
  });

  /* ---------- sleigh trail canvas ---------- */
  var cx=jcv.getContext('2d'),W=0,H=0,parts=[];
  function size(){var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;jcv.width=W*d;jcv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
  size();addEventListener('resize',size);


  /* ---------- garland tail that follows the mouse or finger ---------- */
  var tx=tailCv.getContext('2d'),TN=13,tail=[],tAlpha=0,tRot=0;
  function tsize(){var d=Math.min(devicePixelRatio||1,2);tailCv.width=innerWidth*d;tailCv.height=innerHeight*d;tx.setTransform(d,0,0,d,0,0)}
  tsize();addEventListener('resize',tsize);
  function star(c,x,y,r,rot){c.beginPath();for(var i=0;i<10;i++){var a=rot+i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath()}
  function drawTail(){
    var on=!reduce&&FX.trail!==false&&ptr.has&&!document.documentElement.classList.contains('locked');
    var active=on&&(performance.now()-ptr.t)<3500;
    tAlpha+=((active?1:0)-tAlpha)*.08;
    tx.clearRect(0,0,innerWidth,innerHeight);
    if(!on||tAlpha<.02)return;
    if(!tail.length){for(var i=0;i<TN;i++)tail.push({x:ptr.x,y:ptr.y})}
    tail[0].x+=(ptr.x-tail[0].x)*.4;tail[0].y+=(ptr.y-tail[0].y)*.4;
    for(var i=1;i<TN;i++){tail[i].x+=(tail[i-1].x-tail[i].x)*.36;tail[i].y+=(tail[i-1].y-tail[i].y)*.36}
    tx.globalAlpha=tAlpha;
    tx.strokeStyle='rgba(255,255,255,.38)';tx.lineWidth=1.6;tx.beginPath();tx.moveTo(tail[0].x,tail[0].y);for(var i=1;i<TN;i++)tx.lineTo(tail[i].x,tail[i].y);tx.stroke();
    var now=performance.now()/1000;
    for(var i=TN-1;i>=1;i--){
      var p=tail[i],r=7.5-i*.34,tw=.7+.3*Math.sin(now*5+i*1.3);
      tx.save();tx.shadowColor=COL[i%5];tx.shadowBlur=14*tw;tx.fillStyle=COL[i%5];tx.beginPath();tx.arc(p.x,p.y+3,r,0,6.283);tx.fill();tx.restore();
      tx.fillStyle='rgba(255,255,255,.65)';tx.beginPath();tx.arc(p.x-r*.3,p.y+3-r*.3,r*.3,0,6.283);tx.fill();
      tx.fillStyle='#ffd45e';tx.fillRect(p.x-2,p.y+3-r-3,4,3.5);
    }
    tRot+=.04;var h=tail[0];
    tx.save();tx.shadowColor='#ffd45e';tx.shadowBlur=22;tx.fillStyle='#ffd45e';star(tx,h.x,h.y,13,tRot);tx.fill();tx.restore();
    tx.fillStyle='#fff3b8';star(tx,h.x,h.y,6,tRot);tx.fill();
    tx.globalAlpha=1;
  }

  /* ---------- main loop ---------- */
  var heroEnd=0,docH=0,sy=0,lastSy=0,vis=0,smooth=0,PASSES=4;
  function measure(){heroEnd=hero?hero.offsetTop+hero.offsetHeight:innerHeight;docH=document.documentElement.scrollHeight}
  measure();addEventListener('resize',measure);addEventListener('load',function(){measure();setTimeout(measure,600)});
  var sl={x:-400,y:0,dir:1,init:false},ptr={x:0,y:0,t:0,has:false};
  function setPtr(x,y){ptr.x=x;ptr.y=y;ptr.t=performance.now();ptr.has=true}
  addEventListener('pointermove',function(e){setPtr(e.clientX,e.clientY)},{passive:true});
  addEventListener('pointerdown',function(e){setPtr(e.clientX,e.clientY)},{passive:true});
  addEventListener('touchstart',function(e){var t=e.touches[0];if(t)setPtr(t.clientX,t.clientY)},{passive:true});
  addEventListener('touchmove',function(e){var t=e.touches[0];if(t)setPtr(t.clientX,t.clientY)},{passive:true});
  function frame(){
    sy=window.scrollY||0;smooth+=(sy-smooth)*.14;if(Math.abs(sy-smooth)<.3)smooth=sy;
    var vh=innerHeight,after=clamp((smooth-(heroEnd-vh*.9))/(vh*.6),0,1);
    var span=Math.max(1,docH-vh-heroEnd),u=clamp((smooth-heroEnd)/span,0,1);

    /* global progress + colour drift */
    gp.firstChild.style.width=(clamp(sy/Math.max(1,docH-vh),0,1)*100).toFixed(2)+'%';
    tint.style.opacity=(after*.8).toFixed(3);tint.style.filter='hue-rotate('+(u*210).toFixed(1)+'deg)';

    /* village parallax */
    far.style.opacity=near.style.opacity=after.toFixed(3);
    if(after>0){far.style.backgroundPositionX=(-smooth*.12)+'px';near.style.backgroundPositionX=(-smooth*.3)+'px'}

    /* sleigh: flies across the page as you scroll */
    var sw=sleigh.offsetWidth||200;
    if(after>0.02){
      var v=u*PASSES,k=Math.min(PASSES-1,Math.floor(v)),f=v-k,sdir=k%2===0?1:-1;
      var gx=sdir>0?-sw+f*(W+sw*2):W-f*(W+sw*2),gy=vh*(.17+.07*(k%3))+Math.sin(v*5.2)*vh*.06;
      var follow=false;
      var tx2=follow?ptr.x-sw*(sl.dir>0?.62:.38):gx,ty2s=follow?ptr.y-sw*.3:gy;
      if(!sl.init){sl.x=tx2;sl.y=ty2s;sl.init=true}
      var ox=sl.x,oy=sl.y;sl.x+=(tx2-sl.x)*(follow?.09:.12);sl.y+=(ty2s-sl.y)*(follow?.09:.12);
      var vx=sl.x-ox,vy=sl.y-oy;
      if(vx>1.2)sl.dir=1;else if(vx<-1.2)sl.dir=-1;
      var tilt=clamp(vy*1.6,-16,16);
      /* kept semi-transparent so it never fully blocks text it happens to cross while scrolling settles */
      sleigh.style.opacity=(after*.55).toFixed(3);
      sleigh.style.transform='translate3d('+sl.x.toFixed(1)+'px,'+sl.y.toFixed(1)+'px,0) scaleX('+sl.dir+') rotate('+tilt.toFixed(1)+'deg)';
      var spd=Math.abs(vx)+Math.abs(vy);
      if(!reduce&&(spd>1.1||Math.abs(sy-lastSy)>.5)&&Math.random()<.9){
        var px2=sl.x+(sl.dir>0?sw*.1:sw*.9),py2=sl.y+sw*.34;
        parts.push({x:px2,y:py2,vx:-sl.dir*(Math.random()*.7+.2),vy:Math.random()*.8-.2,l:1,r:Math.random()*2.6+1,c:COL[Math.floor(Math.random()*5)]})
      }
    }else sleigh.style.opacity=0;
    lastSy=sy;
    cx.clearRect(0,0,W,H);
    for(var i=parts.length-1;i>=0;i--){var p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.02;p.l-=.014;if(p.l<=0){parts.splice(i,1);continue}
      cx.globalAlpha=p.l;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r*p.l+.4,0,6.283);cx.fill()}
    cx.globalAlpha=1;

    /* decorations: float, spin and grow as they cross the screen */
    for(var j=0;j<decos.length;j++){
      var d=decos[j],r=d.el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)continue;
      var t=(r.top+r.height/2-vh/2)/vh,a=Math.min(1,Math.abs(t)*1.15),pop=1-a;
      var sc=.55+.6*pop,rot=t*-38*d.spin,ty2=t*-90*d.sp;
      d.inner.style.opacity=(.25+.75*pop).toFixed(2);
      d.inner.style.transform=reduce?'none':'translateY('+ty2.toFixed(1)+'px) rotate('+rot.toFixed(1)+'deg) scale('+sc.toFixed(3)+')';
    }
    /* dividers draw themselves */
    for(var m=0;m<divs.length;m++){
      var dv=divs[m],rr=dv.el.getBoundingClientRect();if(rr.bottom<-50||rr.top>vh+50)continue;
      var pr=clamp((vh*.92-rr.top)/(vh*.5),0,1);dv.wire.style.strokeDashoffset=(dv.len*(1-pr)).toFixed(1);
      for(var b=0;b<dv.bulbs.length;b++){var on=clamp(pr*dv.bulbs.length-b,0,1);dv.bulbs[b].style.opacity=on.toFixed(2);dv.bulbs[b].style.transformOrigin='center';dv.bulbs[b].setAttribute('data-on',on>.99?'1':'0')}
    }
    drawTail();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if(FX.jny===false){tint.hidden=far.hidden=near.hidden=sleigh.hidden=true}
})();