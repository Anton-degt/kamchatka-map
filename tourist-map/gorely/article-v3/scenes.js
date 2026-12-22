(function(){
 'use strict';
 var js=document.currentScript,root=js.closest('#vt-russkaya-article');
 if(!root||root.dataset.scenes)return;
 root.dataset.scenes='1';
 var master=new URL('.',js.src).href, fallback=js.dataset.alternate, reduce=matchMedia('(prefers-reduced-motion: reduce)'), connection=navigator.connection;
 function lean(){return reduce.matches||(connection&&(connection.saveData||/2g/.test(connection.effectiveType||'')));}
 var scenes=root.querySelectorAll('.gz-film');
 scenes.forEach(function(fig){
  var btn=fig.querySelector('button'),img=fig.querySelector('img'),v=fig.querySelector('video'),cap=fig.querySelector('.gz-note'),active=false,played=false,hold=false,manual=false,attempt=0;
  var key=fig.dataset.key,list=Array.from(fig.querySelectorAll('.gz-cue'));
  var file=key+(matchMedia('(max-width:760px)').matches||lean()?'-m':'')+'.mp4';
  function show(t){
    list.forEach(function(el,i){el.hidden=Number(el.dataset.t)>t||!!(list[i+1]&&Number(list[i+1].dataset.t)<=t);});
  }
  function control(s){
   btn.dataset.state=s;
   btn.setAttribute('aria-label',s==='playing'?'Пауза':(s==='end'?'Повторить':'Смотреть')+' · '+v.getAttribute('aria-label'));
  }
  function run(){
   if(!v.hasAttribute('src'))v.src=(attempt?fallback:master)+file;
   if(v.ended)v.currentTime=0;
   v.muted=true;
   v.play().catch(function(e){if(e.name==='NotAllowedError'){hold=true;control('pause');}});
  }
  function assess(){
    if(!active||document.hidden){if(!v.paused)v.pause();return;}
    if(v.paused&&!hold&&!v.ended&&(manual||!lean()))run();
  }
  btn.hidden=false;control('pause');
  btn.addEventListener('click',function(){
    manual=true;
    if(v.paused||v.ended){hold=false;active=true;run();}
    else{hold=true;v.pause();}
  });
  v.addEventListener('playing',function(){if(!active||document.hidden){v.pause();return;}
   img.hidden=true;played=true;control('playing');show(v.currentTime);
  });
  v.addEventListener('pause',function(){control(v.ended?'end':'pause');});
  v.addEventListener('ended',function(){control('end');show(v.duration);});
  v.addEventListener('timeupdate',function(){if(played)show(v.currentTime);});
  v.addEventListener('error',function(){
   if(!attempt&&fallback){attempt++;v.src=fallback+file;if(active&&!hold)run();return;}
   img.hidden=false;btn.hidden=true;played=false;show(Number(fig.dataset.poster));
  });
  document.addEventListener('visibilitychange',assess);
  if(reduce.addEventListener)reduce.addEventListener('change',function(){if(lean()){manual=false;v.pause();}else assess();});
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){var e=es[0];
     if(e.intersectionRatio>=.45)active=true;else if(e.intersectionRatio<.1)active=false;
     assess();
    },{threshold:[0,.1,.45]}).observe(fig.querySelector('.gz-window'));
  }
 });
})();
