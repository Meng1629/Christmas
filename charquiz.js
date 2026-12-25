/* "Which Christmas character are you?" — a short, fun personality quiz.
   Nothing is sent anywhere; only the final result is remembered, on this device. */
(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var box=$('#charBox');if(!box)return;
  var KEY='snowday-charquiz';

  var CHARS={
    santa:{n:'Santa Claus',g:'\u{1F385}',c:'#e0334d',
      blurb:'Warm, generous and always thinking of others. You light up a room just by walking in, and you would give away your last cookie without a second thought.'},
    elf:{n:'An Elf',g:'\u{1F9DD}',c:'#1f8a52',
      blurb:'Clever, creative and always building something. You love a good project, you work best with music on, and you make everything a little more fun.'},
    reindeer:{n:'A Reindeer',g:'\u{1F98C}',c:'#8a4a2b',
      blurb:'Loyal, adventurous and always ready to go. You would rather be outside doing something than sitting still, and your friends can always count on you.'},
    snowman:{n:'A Snowman',g:'\u{2603}\u{FE0F}',c:'#7cc8ff',
      blurb:'Easygoing, funny and happiest keeping things simple. You do not need much to have a good time, and you make everyone around you feel relaxed.'},
    gingerbread:{n:'A Gingerbread Baker',g:'\u{1F36A}',c:'#a9751e',
      blurb:'Sweet, cozy and deeply sentimental. Home, family and a few good traditions mean everything to you, and you are the one who remembers everyone\u2019s favorite treat.'},
    star:{n:'The Christmas Star',g:'\u{2B50}',c:'#ffd45e',
      blurb:'A dreamer who quietly guides the people around you. You notice the small, beautiful moments that others rush past, and you make people feel hopeful.'}
  };
  var ORDER=['santa','elf','reindeer','snowman','gingerbread','star'];

  var Q=[
    {q:'It\u2019s Christmas Eve. What are you doing right now?',o:[
      ['Wrapping one last gift for someone special','santa'],
      ['Building or fixing something with my hands','elf'],
      ['Out for one more walk before the big day','reindeer'],
      ['Relaxing by the window, watching the snow','snowman'],
      ['Baking something that smells amazing','gingerbread'],
      ['Looking up at the sky, making a wish','star']]},
    {q:'Pick a Christmas smell.',o:[
      ['Wrapping paper and ribbon','santa'],
      ['Sawdust and fresh paint','elf'],
      ['Pine trees and cold air','reindeer'],
      ['Hot cocoa by the fire','snowman'],
      ['Cinnamon and fresh cookies','gingerbread'],
      ['Candle wax and clean snow','star']]},
    {q:'A friend is upset. What do you do?',o:[
      ['Show up with a gift or a big hug','santa'],
      ['Make them something to cheer them up','elf'],
      ['Take them out to clear their head','reindeer'],
      ['Sit with them, no pressure to talk','snowman'],
      ['Bring snacks and stay as long as it takes','gingerbread'],
      ['Tell them something to help them see the bright side','star']]},
    {q:'Your ideal Christmas morning starts with...',o:[
      ['Handing out gifts to everyone first','santa'],
      ['Tinkering with a new gadget right away','elf'],
      ['A brisk walk before anyone else is up','reindeer'],
      ['Staying in pajamas as long as possible','snowman'],
      ['The smell of something already in the oven','gingerbread'],
      ['A quiet moment before the day gets busy','star']]},
    {q:'Pick a word that fits you.',o:[
      ['Generous','santa'],['Inventive','elf'],['Loyal','reindeer'],
      ['Easygoing','snowman'],['Sentimental','gingerbread'],['Hopeful','star']]},
    {q:'What is your idea of a perfect gift?',o:[
      ['Exactly what they wished for, no matter the effort','santa'],
      ['Something handmade or one of a kind','elf'],
      ['An experience, not a thing','reindeer'],
      ['Something cozy and low key','snowman'],
      ['A treat that reminds them of home','gingerbread'],
      ['A letter that says what they mean to me','star']]}
  ];

  var i=0,score={},answered=false;
  function reset(){i=0;answered=false;score={};ORDER.forEach(function(k){score[k]=0});}

  function saved(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function save(k){try{localStorage.setItem(KEY,k)}catch(e){}}

  function render(){
    box.innerHTML='';
    var Qi=Q[i];
    var p=document.createElement('p');p.className='char-count';p.textContent='Question '+(i+1)+' of '+Q.length;box.appendChild(p);
    var h=document.createElement('h3');h.className='qz-q';h.textContent=Qi.q;box.appendChild(h);
    var opts=document.createElement('div');opts.className='qz-opts char-opts';
    Qi.o.forEach(function(opt){
      var b=document.createElement('button');b.type='button';b.className='qz-o';b.textContent=opt[0];
      b.addEventListener('click',function(){
        if(answered)return;answered=true;
        score[opt[1]]++;
        i++;
        if(i>=Q.length)showResult();else{answered=false;render()}
      });
      opts.appendChild(b);
    });
    box.appendChild(opts);
  }

  function winner(){
    var best=ORDER[0];
    ORDER.forEach(function(k){if(score[k]>score[best])best=k});
    return best;
  }

  function showResult(key){
    key=key||winner();
    save(key);
    var c=CHARS[key];
    box.innerHTML='';
    var card=document.createElement('div');card.className='char-result';
    card.innerHTML='<div class="char-icon" style="--cc:'+c.c+'">'+c.g+'</div>'+
      '<p class="char-pre">You are\u2026</p>'+
      '<h3 class="char-name">'+c.n+'!</h3>'+
      '<p class="char-blurb"></p>'+
      '<div class="char-btns"><button type="button" class="btn" id="charShare">Share my result</button>'+
      '<button type="button" class="btn ghost" id="charAgain">Take it again</button></div>'+
      '<p class="hintline" id="charMsg" aria-live="polite"></p>';
    card.querySelector('.char-blurb').textContent=c.blurb;
    box.appendChild(card);
    if(window.SD&&SD.award)SD.award('charquiz');
    if(window.SD&&SD.burst){try{var r=card.querySelector('.char-icon').getBoundingClientRect();SD.burst(r.left+r.width/2,r.top+r.height/2,36)}catch(e){}}
    var msg=$('#charMsg');
    $('#charAgain').addEventListener('click',function(){reset();render()});
    $('#charShare').addEventListener('click',async function(){
      var text='I took the "Which Christmas character are you?" quiz and I am '+c.n+'! '+c.blurb;
      try{
        if(navigator.share){await navigator.share({title:'Which Christmas character are you?',text:text});msg.textContent='Shared. You picked where it went.'}
        else{await navigator.clipboard.writeText(text);msg.textContent='Copied to your clipboard. Paste it wherever you like.'}
      }catch(e){
        if(e&&e.name==='AbortError')return;
        msg.textContent='Could not share automatically. Select the text above and copy it by hand.';
      }
    });
  }

  var prev=saved();
  reset();
  if(prev&&CHARS[prev]){
    showResult(prev);
  }else{
    render();
  }
})();