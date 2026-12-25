/* Honest, public visit counter: a plain number, visible to every visitor,
   with no names, photos or per-person tracking. Uses a free public counter
   API (no sign-up). If it cannot be reached, the counter stays hidden and
   nothing else on the page is affected. */
(function(){
  var el=document.getElementById('visitCount');
  if(!el)return;
  var NS='snowday-site-4e44fabc10',KEY='visits',SEEN='snowday-visit-counted';

  function show(n){
    el.textContent=' \u00b7 '+n.toLocaleString()+' visit'+(n===1?'':'s')+' so far';
    el.hidden=false;
  }

  var already=false;
  try{already=sessionStorage.getItem(SEEN)==='1'}catch(e){}

  var url='https://abacus.jasoncameron.dev/'+(already?'get':'hit')+'/'+NS+'/'+KEY;
  fetch(url).then(function(r){return r.ok?r.json():null}).then(function(data){
    if(data&&typeof data.value==='number'){
      show(data.value);
      if(!already)try{sessionStorage.setItem(SEEN,'1')}catch(e){}
    }
  }).catch(function(){ /* offline or the service is down: just stay hidden */ });
})();