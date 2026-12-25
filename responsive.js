/* Responsive helpers: phone/tablet menu, real viewport height, orientation */
(function(){
  var nav=document.getElementById('nav'),tools=document.querySelector('.tools'),links=document.querySelector('.links');
  if(!nav||!tools||!links)return;
  var btn=document.createElement('button');btn.type='button';btn.id='menuBtn';btn.className='icon menubtn';btn.setAttribute('aria-label','Menu');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','navLinks');
  btn.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path class="m1" d="M4 7h16"/><path class="m2" d="M4 12h16"/><path class="m3" d="M4 17h16"/></svg>';
  links.id='navLinks';tools.appendChild(btn);
  function set(open){nav.classList.toggle('menu-open',open);btn.setAttribute('aria-expanded',open?'true':'false')}
  btn.addEventListener('click',function(e){e.stopPropagation();set(!nav.classList.contains('menu-open'))});
  links.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
  document.addEventListener('pointerdown',function(e){if(nav.classList.contains('menu-open')&&!nav.contains(e.target))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  addEventListener('resize',function(){if(innerWidth>1180)set(false)});

  /* real visible height on phones whose browser bars move */
  function vh(){document.documentElement.style.setProperty('--vh',(innerHeight*.01).toFixed(2)+'px');
    document.documentElement.classList.toggle('short',innerHeight<520);
    document.documentElement.classList.toggle('touch',matchMedia('(hover:none)').matches)}
  vh();addEventListener('resize',vh);addEventListener('orientationchange',function(){setTimeout(vh,250)});
})();