(function(){
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var board=document.getElementById('board'),sq=[];
  for(var i=0;i<64;i++){var s=document.createElement('i');var r=Math.floor(i/8),c=i%8;s.style.background=(r+c)%2?'#1c3246':'#142636';board.appendChild(s);sq.push(s);}
  function light(s){s.classList.add('lit');setTimeout(function(){s.classList.remove('lit');},60);}
  function at(x,y){var e=document.elementFromPoint(x,y);return e&&e.parentNode===board?e:null;}
  board.addEventListener('pointermove',function(e){var s=at(e.clientX,e.clientY);if(s)light(s);});
  board.addEventListener('pointerdown',function(e){var s=at(e.clientX,e.clientY);if(s)light(s);});
  if(!rm)for(var d=0;d<15;d++)(function(d){setTimeout(function(){sq.forEach(function(s,i){if(Math.floor(i/8)+i%8===d)light(s);});},400+d*70);})(d);
  // typing headline
  var words=['Web Developer','React Enthusiast','Problem Solver','Chess Thinker'],t=document.getElementById('type'),w=0,ch=0,del=false;
  function tick(){var cur=words[w];if(rm){t.textContent=cur;return;}
    t.textContent=cur.slice(0,ch);
    if(!del&&ch<cur.length){ch++;setTimeout(tick,90);}
    else if(!del){del=true;setTimeout(tick,1400);}
    else if(ch>0){ch--;setTimeout(tick,45);}
    else{del=false;w=(w+1)%words.length;setTimeout(tick,250);}}
  tick();
  // tech strip
  var items=['HTML','CSS','JavaScript','React.js','Python','Java','Git','GitHub','REST APIs'],h='';
  for(var k=0;k<4;k++)items.forEach(function(x){h+='<span>'+x+'</span>';});
  document.getElementById('track').innerHTML=h;
  // cursor glow
  var hero=document.getElementById('top'),g=document.getElementById('glow');
  hero.addEventListener('pointermove',function(e){var b=hero.getBoundingClientRect();g.style.left=(e.clientX-b.left)+'px';g.style.top=(e.clientY-b.top)+'px';});
  // reveal on scroll
  var els=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{threshold:.12});els.forEach(function(e){io.observe(e);});}
  else els.forEach(function(e){e.classList.add('on');});
  // theme
  var root=document.documentElement;
  document.getElementById('theme').addEventListener('click',function(){
    var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
    root.setAttribute('data-theme',dark?'light':'dark');});
})();