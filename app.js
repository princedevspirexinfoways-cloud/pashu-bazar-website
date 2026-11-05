(function(){
  var root=document.documentElement, langBtn=document.getElementById('langBtn');
  function setLang(l){root.setAttribute('data-lang',l);try{localStorage.setItem('pb-lang',l);}catch(e){}}
  if(langBtn){langBtn.addEventListener('click',function(){setLang(root.getAttribute('data-lang')==='gu'?'en':'gu');});}
  var menuBtn=document.getElementById('menuBtn'), navLinks=document.getElementById('navLinks');
  if(menuBtn&&navLinks){
    menuBtn.addEventListener('click',function(){var o=navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o?'true':'false');});
    navLinks.addEventListener('click',function(e){if(e.target.closest('a'))navLinks.classList.remove('open');});
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.14,rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
  }
  document.querySelectorAll('a[href*="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var href=a.getAttribute('href'); var i=href.indexOf('#'); if(i<0) return;
      var hash=href.slice(i+1); if(!hash) return;
      var t=document.getElementById(hash); if(!t) return;  // not on this page -> let it navigate
      e.preventDefault();
      var y=t.getBoundingClientRect().top+window.pageYOffset-74;
      window.scrollTo({top:y<0?0:y,behavior:'smooth'});
      try{history.replaceState(null,'','#'+hash);}catch(_){}
    });
  });
})();
