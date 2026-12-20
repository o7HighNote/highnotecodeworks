(function(){
  var root=document.documentElement;
  try{var t=localStorage.getItem('hn-theme');if(t==='dark'||t==='light')root.setAttribute('data-theme',t);}catch(e){}
  var tb=document.getElementById('theme');
  if(tb)tb.addEventListener('click',function(){
    var dark=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
    var next=dark?'light':'dark';root.setAttribute('data-theme',next);
    try{localStorage.setItem('hn-theme',next);}catch(e){}
  });
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:.15}):null;
  document.querySelectorAll('.rv').forEach(function(el){if(io)io.observe(el);else el.classList.add('in');});
  var hero=document.getElementById('hero');
  if(hero)hero.addEventListener('pointermove',function(e){
    var r=hero.getBoundingClientRect();
    hero.style.setProperty('--mx',(e.clientX-r.left)+'px');hero.style.setProperty('--my',(e.clientY-r.top)+'px');
  });
  var stage=document.getElementById('stage');
  if(stage&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    stage.addEventListener('pointermove',function(e){
      var r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      stage.querySelectorAll('[data-tilt]').forEach(function(p,i){
        var base=i===0?-4:5,d=i===0?1:-1;
        p.style.transform='rotate('+base+'deg) rotateY('+(x*14*d)+'deg) rotateX('+(-y*10)+'deg)';
      });
    });
    stage.addEventListener('pointerleave',function(){
      stage.querySelectorAll('[data-tilt]').forEach(function(p,i){p.style.transform='rotate('+(i===0?-4:5)+'deg)';});
    });
  }
  var cp=document.getElementById('copy');
  if(cp)cp.addEventListener('click',function(){
    var btn=this,txt=document.getElementById('mail');
    function sel(){var r=document.createRange();r.selectNodeContents(txt);var s=getSelection();s.removeAllRanges();s.addRange(r);}
    function done(){btn.textContent='Copied';setTimeout(function(){btn.textContent='Copy address';},1800);}
    try{navigator.clipboard.writeText(txt.textContent).then(done,sel);}catch(e){sel();}
  });
  document.querySelectorAll('[data-scroll]').forEach(function(b){
    b.addEventListener('click',function(){
      var g=document.getElementById('gal');if(!g)return;
      var d=parseInt(b.getAttribute('data-scroll'),10);
      g.scrollBy({left:d*(g.querySelector('figure').offsetWidth+20),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    });
  });
  var g=document.getElementById('gal');
  if(g)g.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){g.scrollBy({left:290,behavior:'smooth'});e.preventDefault();}
    if(e.key==='ArrowLeft'){g.scrollBy({left:-290,behavior:'smooth'});e.preventDefault();}
  });
})();
