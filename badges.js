/* Badges: small rewards for trying the things on the site. Saved on this device. */
(function(){
  var SD=window.SD||{},KEY='snowday-badges';
  var T=function(s){return s};
  var LIST=[
    {id:'door',n:'Door opener',d:'Open an advent door.',g:'▤',c:'#ff5d8f'},
    {id:'card',n:'Card maker',d:'Save a card or copy its link.',g:'✉',c:'#7cc8ff'},
    {id:'wish',n:'Wish sender',d:'Copy a wish from the Wishes section.',g:'♥',c:'#ff8f6b'},
    {id:'piano',n:'Little pianist',d:'Play the whole song on the piano.',g:'♫',c:'#c9a8ff'},
    {id:'catch',n:'Gift catcher',d:'Score 10 or more in Catch the gifts.',g:'✦',c:'#ffd45e'},
    {id:'memory',n:'Sharp memory',d:'Win the memory match.',g:'❀',c:'#5fe0b7'},
    {id:'simon',n:'Light master',d:'Reach round 5 in the light sequence.',g:'●',c:'#7cc8ff'},
    {id:'selfie',n:'Selfie star',d:'Save a Christmas selfie.',g:'\u{1F4F8}',c:'#ffb6d9'},
    {id:'charquiz',n:'Self aware',d:'Find out which Christmas character you are.',g:'\u{1F52E}',c:'#c9a8ff'},
    {id:'stack',n:'Tower builder',d:'Stack 12 boxes or more in Gift stacker.',g:'\u{1F381}',c:'#ffd45e'},
    {id:'dash',n:'Lane master',d:'Score 40 or more in Sleigh dash.',g:'\u{1F6F7}',c:'#7cc8ff'},
    {id:'flap',n:'Sleigh pilot',d:'Score 5 or more in Santa flight.',g:'✈',c:'#7cc8ff'},
    {id:'pop',n:'Snowman popper',d:'Score 15 or more in Snowman pop.',g:'☃',c:'#fff3c4'},
    {id:'quiz',n:'Christmas scholar',d:'Get 7 or more right in the Christmas quiz.',g:'?',c:'#ff8f6b'},
    {id:'tree',n:'Wish keeper',d:'Hang a wish on the tree.',g:'★',c:'#5fe0b7'},
    {id:'globe',n:'Snow shaker',d:'Shake the snow globe.',g:'❄',c:'#9bd6ff'},
    {id:'santa',n:'Gift planner',d:'Draw names for Secret Santa.',g:'♨',c:'#ff5d8f'},
    {id:'star',n:'Star catcher',d:'Catch a shooting star.',g:'☆',c:'#ffd45e'},
    {id:'finale',n:'Journey end',d:'Scroll the Christmas tree all the way down.',g:'✓',c:'#c9a8ff'}
  ];
  var got={};try{got=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){got={}}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(got))}catch(e){}}
  function count(){var n=0;LIST.forEach(function(b){if(got[b.id])n++});return n}

  var btn=document.createElement('button');btn.type='button';btn.className='bdg-btn';btn.id='bdgBtn';
  btn.innerHTML='<span class="bdg-ic" aria-hidden="true">★</span><span class="bdg-n" id="bdgN"></span>';
  var panel=document.createElement('div');panel.className='bdg-panel';panel.id='bdgPanel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','My badges');
  panel.innerHTML='<div class="bdg-head"><h3>My badges</h3><button type="button" class="bdg-x" id="bdgX" aria-label="Close">×</button></div><p class="bdg-sub" id="bdgSub"></p><div class="bdg-grid" id="bdgGrid"></div>';
  document.body.appendChild(btn);document.body.appendChild(panel);
  var grid=panel.querySelector('#bdgGrid'),sub=panel.querySelector('#bdgSub'),num=btn.querySelector('#bdgN');

  function render(){
    grid.innerHTML='';
    LIST.forEach(function(b){
      var on=!!got[b.id],el=document.createElement('div');el.className='bdg'+(on?' on':'');
      el.innerHTML='<span class="bdg-m" style="--c:'+b.c+'" aria-hidden="true">'+(on?b.g:'?')+'</span><b></b><small></small>';
      el.querySelector('b').textContent=b.n;el.querySelector('small').textContent=on?b.d:b.d;
      el.setAttribute('aria-label',b.n+(on?'':' (locked)'));
      grid.appendChild(el);
    });
    var n=count();
    var txt=n+' of '+LIST.length+' badges';
    num.textContent=n+'/'+LIST.length;btn.setAttribute('aria-label',txt);
    sub.textContent=n===LIST.length?'You collected every badge. You are a Christmas champion!':'Collect them all by playing with the site.';
  }
  function open(){panel.hidden=false;btn.classList.remove('new');render()}
  function close(){panel.hidden=true}
  btn.addEventListener('click',function(){panel.hidden?open():close()});
  panel.querySelector('#bdgX').addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden)close()});
  document.addEventListener('pointerdown',function(e){if(!panel.hidden&&!panel.contains(e.target)&&!btn.contains(e.target))close()});

  SD.award=function(id){
    var b=null;LIST.forEach(function(x){if(x.id===id)b=x});
    if(!b||got[id])return;
    got[id]=Date.now();save();render();
    btn.classList.add('new');setTimeout(function(){btn.classList.remove('new')},4000);
    setTimeout(function(){
      try{if(SD.toast)SD.toast('New badge: '+b.n);if(SD.hasAc&&SD.hasAc()&&window.FX&&FX.chime)FX.chime()}catch(e){}
      try{var r=btn.getBoundingClientRect();if(SD.burst)SD.burst(r.left+r.width/2,r.top+r.height/2,26)}catch(e){}
    },300);
    if(count()===LIST.length)setTimeout(function(){try{SD.toast('You collected every badge. You are a Christmas champion!');SD.rain(90)}catch(e){}},2600);
  };
  SD.badgeCount=count;
  window.SD=SD;
  render();
})();