/* Christmas selfie: camera is only ever started by the visitor's own click.
   The photo never leaves the browser unless the visitor clicks "Save to my device",
   which triggers a normal local file download. Nothing is uploaded or sent anywhere. */
(function(){
  var $=function(s){return document.querySelector(s)};
  var card=$('#selfieCard');if(!card)return;
  var idle=$('#selfieIdle'),startBtn=$('#selfieStart'),video=$('#selfieVideo'),cv=$('#selfieCv'),
      actions=$('#selfieActions'),snapBtn=$('#selfieSnap'),stopBtn=$('#selfieStop'),
      done=$('#selfieDone'),saveBtn=$('#selfieSave'),retakeBtn=$('#selfieRetake'),
      shareBtn=$('#selfieShare'),
      shotImg=$('#selfieShot'),msg=$('#selfieMsg'),filterRow=$('#selfieFilters'),
      stream=null,raf=0,filter='hat';

  /* Sharing (optional, visitor-initiated only): uses the device's own share sheet,
     so the visitor picks the app and the recipient themselves. No photo is ever
     sent anywhere by this site on its own. */
  var canShareFiles=!!(navigator.canShare&&(function(){
    try{return navigator.canShare({files:[new File([new Blob(['x'])],'t.png',{type:'image/png'})]})}catch(e){return false}
  })());
  if(shareBtn)shareBtn.hidden=!canShareFiles;

  function say(t){msg.textContent=t}

  /* ---- cute filter overlays, drawn in normal (unmirrored) coordinates ---- */
  function blush(ctx,w,h){
    ctx.fillStyle='rgba(255,130,170,.35)';
    ctx.beginPath();ctx.ellipse(w*.28,h*.56,w*.08,h*.045,0,0,6.283);ctx.fill();
    ctx.beginPath();ctx.ellipse(w*.72,h*.56,w*.08,h*.045,0,0,6.283);ctx.fill();
  }
  function hat(ctx,w,h){
    ctx.save();ctx.translate(w*.5,h*.1);
    ctx.fillStyle='#e0334d';ctx.beginPath();ctx.moveTo(-w*.24,h*.12);ctx.quadraticCurveTo(0,-h*.3,w*.28,h*.03);ctx.lineTo(w*.22,h*.12);ctx.closePath();ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,h*.11,w*.27,h*.05,0,0,6.283);ctx.fill();
    ctx.beginPath();ctx.ellipse(w*.29,h*0,h*.065,h*.065,0,0,6.283);ctx.fill();
    ctx.restore();blush(ctx,w,h);
  }
  function deer(ctx,w,h){
    ctx.save();ctx.strokeStyle='#8a4a2b';ctx.lineWidth=w*.025;ctx.lineCap='round';
    [-1,1].forEach(function(s){
      var x=w*.5+s*w*.17,y=h*.14;
      ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+s*w*.02,y-h*.14,x+s*w*.08,y-h*.18);ctx.stroke();
      ctx.beginPath();ctx.moveTo(x+s*w*.04,y-h*.08);ctx.lineTo(x+s*w*.11,y-h*.1);ctx.stroke();
      ctx.beginPath();ctx.moveTo(x+s*w*.055,y-h*.14);ctx.lineTo(x+s*w*.12,y-h*.17);ctx.stroke();
    });
    ctx.restore();
    ctx.fillStyle='#d8304a';ctx.beginPath();ctx.ellipse(w*.5,h*.5,w*.065,h*.05,0,0,6.283);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(w*.47,h*.485,w*.016,h*.012,0,0,6.283);ctx.fill();
    blush(ctx,w,h);
  }
  function elf(ctx,w,h){
    ctx.save();ctx.translate(w*.5,h*.08);
    ctx.fillStyle='#1f8a52';ctx.beginPath();ctx.moveTo(-w*.24,h*.14);ctx.quadraticCurveTo(w*.05,-h*.32,w*.26,-h*.12);ctx.quadraticCurveTo(w*.1,h*.02,w*.2,h*.14);ctx.closePath();ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,h*.13,w*.26,h*.05,0,0,6.283);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(w*.27,-h*.12,h*.055,0,6.283);ctx.fill();
    ctx.restore();
    [-1,1].forEach(function(s){
      ctx.fillStyle='#ffd9b8';ctx.beginPath();
      ctx.moveTo(w*.5+s*w*.38,h*.46);ctx.quadraticCurveTo(w*.5+s*w*.48,h*.4,w*.5+s*w*.44,h*.3);
      ctx.quadraticCurveTo(w*.5+s*w*.4,h*.42,w*.5+s*w*.32,h*.5);ctx.closePath();ctx.fill();
    });
    blush(ctx,w,h);
  }
  function cat(ctx,w,h){
    ctx.fillStyle='#2a1f63';
    [-1,1].forEach(function(s){
      ctx.beginPath();ctx.moveTo(w*.5+s*w*.22,h*.22);ctx.lineTo(w*.5+s*w*.34,h*-.02);ctx.lineTo(w*.5+s*w*.38,h*.24);ctx.closePath();ctx.fill();
      ctx.fillStyle='#ff9ab8';ctx.beginPath();ctx.moveTo(w*.5+s*w*.25,h*.19);ctx.lineTo(w*.5+s*w*.32,h*.03);ctx.lineTo(w*.5+s*w*.34,h*.2);ctx.closePath();ctx.fill();
      ctx.fillStyle='#2a1f63';
    });
    ctx.strokeStyle='rgba(42,31,99,.75)';ctx.lineWidth=w*.008;ctx.lineCap='round';
    [-1,1].forEach(function(s){
      for(var i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(w*.5+s*w*.1,h*.55+i*h*.025);ctx.lineTo(w*.5+s*w*.26,h*.53+i*h*.03);ctx.stroke();}
    });
    ctx.fillStyle='#e0506e';ctx.beginPath();ctx.moveTo(w*.5-w*.02,h*.52);ctx.lineTo(w*.5+w*.02,h*.52);ctx.lineTo(w*.5,h*.555);ctx.closePath();ctx.fill();
    blush(ctx,w,h);
  }
  function bunny(ctx,w,h){
    ctx.fillStyle='#fff';
    [-1,1].forEach(function(s){
      ctx.beginPath();ctx.ellipse(w*.5+s*w*.14,h*-.02,w*.07,h*.26,s*.12,0,6.283);ctx.fill();
      ctx.fillStyle='#ffc2d6';ctx.beginPath();ctx.ellipse(w*.5+s*w*.14,h*-.01,w*.035,h*.17,s*.12,0,6.283);ctx.fill();
      ctx.fillStyle='#fff';
    });
    ctx.fillStyle='#e0506e';ctx.beginPath();ctx.moveTo(w*.5-w*.02,h*.52);ctx.lineTo(w*.5+w*.02,h*.52);ctx.lineTo(w*.5,h*.555);ctx.closePath();ctx.fill();
    blush(ctx,w,h);
  }
  function sparkle(ctx,w,h,t){
    var pts=[[.14,.2],[.86,.18],[.1,.6],[.9,.55],[.5,.08],[.78,.38],[.22,.42]];
    ctx.fillStyle='#ffe37a';
    pts.forEach(function(p,i){
      var k=.6+.4*Math.sin(t/420+i*1.7),x=w*p[0],y=h*p[1],r=w*.028*k;
      ctx.save();ctx.translate(x,y);ctx.beginPath();
      for(var a=0;a<8;a++){var rr=a%2?r*.35:r;ctx.lineTo(Math.cos(a*Math.PI/4)*rr,Math.sin(a*Math.PI/4)*rr);}
      ctx.closePath();ctx.fill();ctx.restore();
    });
    blush(ctx,w,h);
  }
  function crown(ctx,w,h){
    ctx.save();ctx.translate(w*.5,h*.08);
    ctx.fillStyle='#cfefff';ctx.strokeStyle='#8fcfff';ctx.lineWidth=w*.01;
    var pts=5,base=w*.07;
    ctx.beginPath();ctx.moveTo(-w*.22,h*.1);
    for(var i=0;i<=pts;i++){
      var x=-w*.22+(w*.44)*(i/pts),peak=i%2===0,y=peak?h*.1:-h*.12;
      ctx.lineTo(x,y);
    }
    ctx.lineTo(w*.22,h*.1);ctx.closePath();ctx.fill();ctx.stroke();
    [-1,0,1].forEach(function(s){
      ctx.save();ctx.translate(s*w*.14,-h*.06);ctx.fillStyle='#fff';ctx.beginPath();
      for(var a=0;a<6;a++){var rr=a%2?w*.012:w*.03;ctx.lineTo(Math.cos(a*Math.PI/3)*rr,Math.sin(a*Math.PI/3)*rr);}
      ctx.closePath();ctx.fill();ctx.restore();
    });
    ctx.restore();
    /* a few drifting snowflakes beside the face */
    ctx.fillStyle='rgba(255,255,255,.85)';
    [[.08,.3,5],[.92,.26,4],[.06,.62,4],[.94,.58,5]].forEach(function(p){
      ctx.beginPath();ctx.arc(w*p[0],h*p[1],p[2],0,6.283);ctx.fill();
    });
    blush(ctx,w,h);
  }
  function ginger(ctx,w,h){
    /* white icing swirl across the forehead */
    ctx.strokeStyle='#fff';ctx.lineWidth=w*.03;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(w*.3,h*.22);ctx.quadraticCurveTo(w*.4,h*.14,w*.5,h*.22);ctx.quadraticCurveTo(w*.6,h*.3,w*.7,h*.22);ctx.stroke();
    /* icing dots (freckles) on the cheeks */
    ctx.fillStyle='#fff';
    [[-1,.0],[-1,.06],[-1,-.05],[1,.0],[1,.06],[1,-.05]].forEach(function(p){
      ctx.beginPath();ctx.arc(w*.5+p[0]*w*.26,h*.52+p[1]*h,w*.012,0,6.283);ctx.fill();
    });
    /* candy button nose */
    ctx.fillStyle='#d8304a';ctx.beginPath();ctx.arc(w*.5,h*.5,w*.022,0,6.283);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(w*.5,h*.5,w*.009,0,6.283);ctx.fill();
    blush(ctx,w,h);
  }
  function penguin(ctx,w,h){
    ctx.save();ctx.translate(w*.5,h*.0);
    ctx.fillStyle='#1b1f2b';ctx.beginPath();ctx.ellipse(0,0,w*.34,h*.3,0,Math.PI,Math.PI*2);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,h*.02,w*.2,h*.14,0,0,6.283);ctx.fill();
    ctx.restore();
    ctx.fillStyle='#f0a93b';ctx.beginPath();ctx.moveTo(w*.46,h*.5);ctx.lineTo(w*.54,h*.5);ctx.lineTo(w*.5,h*.57);ctx.closePath();ctx.fill();
    blush(ctx,w,h);
  }
  function santa(ctx,w,h){
    hat(ctx,w,h);
    /* round glasses */
    ctx.strokeStyle='#2a1f63';ctx.lineWidth=w*.012;ctx.fillStyle='rgba(255,255,255,.12)';
    [-1,1].forEach(function(s){ctx.beginPath();ctx.arc(w*.5+s*w*.11,h*.42,w*.065,0,6.283);ctx.fill();ctx.stroke();});
    ctx.beginPath();ctx.moveTo(w*.5-w*.045,h*.42);ctx.lineTo(w*.5+w*.045,h*.42);ctx.stroke();
    /* fluffy white beard */
    ctx.fillStyle='#fff';
    ctx.beginPath();ctx.moveTo(w*.3,h*.5);
    ctx.quadraticCurveTo(w*.28,h*.8,w*.5,h*.86);
    ctx.quadraticCurveTo(w*.72,h*.8,w*.7,h*.5);
    ctx.quadraticCurveTo(w*.5,h*.62,w*.3,h*.5);
    ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.7)';
    for(var i=0;i<6;i++){ctx.beginPath();ctx.arc(w*(.36+i*.056),h*(.58+(i%2)*.1),w*.03,0,6.283);ctx.fill();}
  }
  function drawOverlay(ctx,w,h,f,t){
    if(f==='hat')hat(ctx,w,h);
    else if(f==='deer')deer(ctx,w,h);
    else if(f==='elf')elf(ctx,w,h);
    else if(f==='cat')cat(ctx,w,h);
    else if(f==='bunny')bunny(ctx,w,h);
    else if(f==='sparkle')sparkle(ctx,w,h,t);
    else if(f==='crown')crown(ctx,w,h);
    else if(f==='ginger')ginger(ctx,w,h);
    else if(f==='penguin')penguin(ctx,w,h);
    else if(f==='santa')santa(ctx,w,h);
  }

  function drawFrame(){
    var w=cv.width,h=cv.height,ctx=cv.getContext('2d');
    var vw=video.videoWidth||w,vh=video.videoHeight||h,side=Math.min(vw,vh);
    ctx.save();ctx.translate(w,0);ctx.scale(-1,1); // mirror, like a selfie
    if(vw&&vh)ctx.drawImage(video,(vw-side)/2,(vh-side)/2,side,side,0,0,w,h);
    ctx.restore();
    drawOverlay(ctx,w,h,filter,performance.now());
  }
  function loop(){ if(!stream)return; drawFrame(); raf=requestAnimationFrame(loop); }

  filterRow&&filterRow.addEventListener('click',function(e){
    var b=e.target.closest('.fchip');if(!b)return;
    filter=b.dataset.f;
    [].slice.call(filterRow.querySelectorAll('.fchip')).forEach(function(x){x.classList.toggle('on',x===b)});
  });

  async function startCam(){
    say('Asking your browser for camera permission\u2026');
    try{
      stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});
    }catch(e){
      say('Camera was not turned on. You may have blocked permission, or no camera is available.');
      return;
    }
    video.srcObject=stream;
    idle.hidden=true;actions.hidden=false;done.hidden=true;shotImg.hidden=true;
    cv.hidden=false;
    await video.play().catch(function(){});
    cancelAnimationFrame(raf);loop();
    say('Camera is on. Only you can see this preview until you choose to save a photo.');
  }
  function stopCam(){
    cancelAnimationFrame(raf);
    if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}
    cv.hidden=true;actions.hidden=true;idle.hidden=false;say('');
  }
  function snap(){
    drawFrame();
    shotImg.src=cv.toDataURL('image/png');shotImg.hidden=false;
    cv.hidden=true;actions.hidden=true;done.hidden=false;
    cancelAnimationFrame(raf);
    if(stream){stream.getTracks().forEach(function(t){t.stop()});stream=null}
    say('This photo is only on your screen. Save it to your device, or retake it.');
  }
  function retake(){shotImg.hidden=true;done.hidden=true;startCam();}
  function save(){
    var a=document.createElement('a');a.href=shotImg.src;a.download='christmas-selfie.png';document.body.appendChild(a);a.click();a.remove();
    say('Saved to your device as christmas-selfie.png.');
    if(window.SD&&SD.award)SD.award('selfie');
  }
  async function share(){
    try{
      var res=await fetch(shotImg.src),blob=await res.blob();
      var file=new File([blob],'christmas-selfie.png',{type:'image/png'});
      await navigator.share({files:[file],title:'My Christmas selfie',text:'Merry Christmas!'});
      say('Shared. You picked where it went.');
      if(window.SD&&SD.award)SD.award('selfie');
    }catch(e){
      if(e&&e.name==='AbortError')return; // visitor cancelled the share sheet
      say('Sharing did not work here. You can still save the photo and share it yourself.');
    }
  }
  startBtn.addEventListener('click',startCam);
  stopBtn.addEventListener('click',stopCam);
  snapBtn.addEventListener('click',snap);
  retakeBtn.addEventListener('click',retake);
  saveBtn.addEventListener('click',save);
  if(shareBtn)shareBtn.addEventListener('click',share);
  window.addEventListener('pagehide',function(){if(stream)stream.getTracks().forEach(function(t){t.stop()})});
})();