(function(){
  var sun=document.getElementById('sun');
  function moveSun(x,y){sun.style.transform='translate('+x+'px,'+y+'px)'}
  window.addEventListener('mousemove',function(e){
    var x=(e.clientX/innerWidth-.5)*-40,y=(e.clientY/innerHeight-.5)*-40;moveSun(x,y+scrollY*.15)});
  window.addEventListener('scroll',function(){sun.style.transform='translate(0,'+(scrollY*.25)+'px) scale('+(1+scrollY/3000)+')'},{passive:true});
  window.addEventListener('deviceorientation',function(e){if(e.gamma==null)return;moveSun(e.gamma*-.8,(e.beta-45)*-.5)});
  // tilt
  document.querySelectorAll('.tilt').forEach(function(el){
    function reset(){el.style.transform=''}
    el.addEventListener('pointermove',function(e){
      var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
      el.style.transform='perspective(700px) rotateY('+px*14+'deg) rotateX('+(-py*14)+'deg) translateY(-4px)'});
    el.addEventListener('pointerleave',reset);el.addEventListener('pointerup',function(e){if(e.pointerType!=='mouse')setTimeout(reset,250)});
  });
  // reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.card,.panel,.slab,h2,.cta.alt').forEach(function(el,i){el.classList.add('reveal');el.style.transitionDelay=(i%4)*80+'ms';io.observe(el)});
})();
