(() => {
  'use strict';
  const script=document.currentScript, box=script.closest('.g-film');
  if (!box || box.dataset.film) return;
  box.dataset.film="1";
  const video=box.querySelector('video'), button=box.querySelector('button'),
        desc=box.querySelector('.g-step'), dir=new URL('.',script.src),
        still=box.querySelector('.g-cover'), labels=box.querySelector('.g-arrows'),
        outline=box.querySelector('.g-line'), motion=matchMedia('(prefers-reduced-motion: reduce)');
  labels.src=new URL('summits.svg',dir).href;
  outline.src=new URL('outline.svg',dir).href;
  const steps=['Древний вулкан до крупного извержения.','После выброса магмы центральная часть проседает.','Внутри кальдеры растут новые конусы.','Конусы срастаются в хребет с цепочкой кратеров.'];
  const mp4=video.canPlayType('video/mp4; codecs="avc1.64001f"');
  let fmt=mp4?'mp4':'webm',visible=false,manual=false,started=false,paused=false,retried=false;
  function state(t) {
    let stage=t<1.8?0:t<5?1:t<8?2:3;
    if(desc.textContent!==steps[stage]) desc.textContent=steps[stage];
    labels.hidden=stage!==3;
    outline.hidden=stage!==1;
  }
  function play() {
    if (!video.getAttribute('src')) video.src=new URL('caldera.'+fmt,dir).href;
    if(video.ended)video.currentTime=0;
    video.muted=true;
    video.play().catch(err=>{
      if(err.name==='NotAllowedError'){paused=true;button.textContent='Смотреть';}
    });
  }
  function update() {
    if(document.hidden||!visible){video.pause();return;}
    if(!paused&&!video.ended&&(manual||(!motion.matches&&!navigator.connection?.saveData&&!/2g/.test(navigator.connection?.effectiveType||'')))) play();
  }
  button.hidden=false;
  button.addEventListener('click',()=>{
    manual=true;
    if(video.paused||video.ended){paused=false;play();}
    else{paused=true;video.pause();}
  });
  video.addEventListener('playing',()=>{
    started=true;still.hidden=true;state(video.currentTime);button.textContent='Пауза';
    if(!visible||document.hidden)video.pause();
  });
  video.addEventListener('pause',()=>{button.textContent=video.ended?'Повторить':'Продолжить';});
  video.addEventListener('ended',()=>{state(11);button.textContent='Повторить';});
  video.addEventListener('timeupdate',()=>{if(started)state(video.currentTime);});
  video.addEventListener('error',()=>{
    if(!retried){retried=true;fmt=fmt==='mp4'?'webm':'mp4';video.removeAttribute('src');play();return;}
    still.hidden=false;started=false;state(11);button.hidden=true;
  });
  document.addEventListener('visibilitychange',update);
  if(motion.addEventListener)motion.addEventListener('change',()=>{if(motion.matches)video.pause();else update()});
  if('IntersectionObserver' in window){
    new IntersectionObserver(rows=>{
      visible=rows[0].intersectionRatio>=.27;update();
    },{threshold:[0,.27]}).observe(box);
  } else {visible=true;}
})();
