(function(){
 'use strict';
 const js=document.currentScript,root=js.closest('#vt-russkaya-article');
 if(!root||root.dataset.scenes)return;
 root.dataset.scenes='5';
 const primary=js.dataset.media||new URL('.',js.src).href,backup=js.dataset.alternate,reduce=matchMedia('(prefers-reduced-motion: reduce)'),net=navigator.connection;
 const light=()=>reduce.matches||!!(net&&(net.saveData||/2g/.test(net.effectiveType||'')));
 const keyframes={
  blast:[
   [3.7,7.7,'Потоки пепла',580,691,716,499],
   [9.9,13.3,'Край кальдеры',439,106,511,248],
   [13.6,15.85,'Новые жерла',408,160,678,426],
  ],
  basin:[
   [0,5.85,'Вес пород',323,305,468,428],
   [0,3.28,'Давление магмы',423,672,473,564],
   [3.32,6.75,'Давление падает',454,674,474,585],
   [6.3,10.6,'Разлом',208,473,308,438],
   [7.7,15.94,'Прежний уровень',977,285,847,395],
   [10.68,16.3,'Тот же слой',317,600,515,532]
  ],
  water:[
   [0,3.15,'Активный',336,117,434,314],
   [0,3.15,'Голубое Озеро',907,675,1002,479],
   [5.85,9.01,'Горячий газ',644,99,895,151],
   [8.9,16.18,'Прежний берег',709,735,842,636],
  ]
 };
 const ns='http://www.w3.org/2000/svg';
 function tag(n,attrs,p){const e=document.createElementNS(ns,n);for(let k in attrs)e.setAttribute(k,attrs[k]);p.appendChild(e);return e}
 root.querySelectorAll('.gz-film').forEach(fig=>{
  const v=fig.querySelector('video'),win=v.parentNode,btn=fig.querySelector('button'),img=fig.querySelector('img'),key=fig.dataset.key;
  let visible=false,manual=false,hold=false,attempt=0,playing=false,bad=false;
  let mobile=matchMedia('(max-width:760px)').matches||light();
  let file=key+(mobile?'-m':'')+'.mp4';
  const overlay=tag('svg',{viewBox:'0 0 1440 810',class:'g4-labels','aria-hidden':'true'},win);
  overlay.style.cssText='pointer-events:none;position:absolute;inset:0;width:100%;height:100%;z-index:2;filter:drop-shadow(0px 1px 3px #000b)';
  const frames=keyframes[key].map(([a,b,str,x,y,px,py])=>{
   const group=tag('g',{opacity:0},overlay);
   const left=px>x;
   const d='M'+(x+(left?21:-21))+' '+y+' L'+(x+(left?76:-76))+' '+y+' L'+px+' '+py;
   tag('path',{d,stroke:'rgba(0,0,0,.55)','stroke-width':6,fill:'none'},group);
   tag('path',{d,stroke:'#fff','stroke-width':3,fill:'none'},group);
   tag('circle',{cx:px,cy:py,r:7,fill:'#fff',stroke:'#131923','stroke-width':2},group);
   const txt=tag('text',{x,y,'dominant-baseline':'central','text-anchor':left?'end':'start',fill:'#fff'},group);
   txt.style.cssText='font:500 '+(mobile?'44':'32')+'px/1 var(--sans);letter-spacing:0;stroke:#0d12189e;stroke-width:4;paint-order:stroke;stroke-linejoin:round';
   txt.textContent=str;
   return {a,b,group}
  });
  function show(t){
   frames.forEach(k=>{k.group.setAttribute('opacity',Math.max(0,Math.min(1,(t-k.a+.09)*8,(k.b-t)*8)))});
   win.style.setProperty('--gz-progress',v.duration?Math.min(1,v.currentTime/v.duration):0);
  }
  function ctl(state){
    btn.dataset.state=state;
    btn.setAttribute('aria-label',state==='playing'?'Пауза':(state==='end'?'Повторить':'Смотреть')+' · '+v.getAttribute('aria-label'));
  }
  let near=false,scrolling=window.scrollY>0;
  if(!scrolling)window.addEventListener('scroll',()=>{
   scrolling=true;
   measure();
  },{passive:true,once:true});
  function prepare(){
   if((!scrolling&&!visible&&!manual)||bad||v.hasAttribute('src')||document.hidden||(!manual&&light()))return;
   v.preload='auto';
   v.defaultMuted=v.muted=true;
   v.playsInline=true;
   v.src=(attempt?backup:primary)+file;
  }
  function allowed(){return visible&&!document.hidden&&!hold&&!bad&&(manual||!light())}
  function update(){
   if(near||visible)prepare();
   if(!allowed()){if(!v.paused)v.pause();return}
   if(v.paused&&!v.ended){
    v.play().catch(e=>{
     if(e.name==='NotAllowedError'&&v.paused){hold=true;ctl('pause')}
    });
   }
  }
  function enter(inView){
   if(inView&&!visible&&!hold&&v.ended&&(manual||!light()))v.currentTime=0;
   visible=inView;
   update();
  }
  btn.hidden=false;ctl('pause');show(+fig.dataset.poster);
  btn.addEventListener('click',()=>{
   if(v.ended||v.paused){
    manual=true;hold=false;
    if(v.ended)v.currentTime=0;
    enter(true);
   }else{hold=true;v.pause()}
  });
  v.addEventListener('playing',()=>{
   if(!allowed()){v.pause();return}
   playing=true;img.hidden=true;ctl('playing');show(v.currentTime);
  });
  v.addEventListener('timeupdate',()=>{if(playing)show(v.currentTime)});
  v.addEventListener('pause',()=>ctl(v.ended?'end':'pause'));
  v.addEventListener('ended',()=>{ctl('end');show(v.duration)});
  v.addEventListener('error',()=>{
    if(!attempt&&backup){attempt=1;v.removeAttribute('src');update();return}
    bad=true;btn.hidden=true;img.hidden=false;playing=false;show(+fig.dataset.poster);
  });
  function measure(){
   const r=win.getBoundingClientRect();
   near=r.top<innerHeight+margin&&r.bottom>-margin;
   enter(r.top<innerHeight&&r.bottom>0&&r.width>0&&r.height>0);
  }
  const margin=Math.max(560,Math.min(1024,Math.round(innerHeight*.95)));
  document.addEventListener('visibilitychange',()=>document.hidden?update():measure());
  window.addEventListener('pagehide',()=>enter(false));
  window.addEventListener('pageshow',measure);
  if(reduce.addEventListener)reduce.addEventListener('change',()=>{if(light())manual=false;update()});
  if('IntersectionObserver' in window){
   new IntersectionObserver(es=>{
    near=es[es.length-1].isIntersecting;
    if(near)prepare()
   },{rootMargin:margin+'px 0px'}).observe(win);
   new IntersectionObserver(es=>enter(es[es.length-1].isIntersecting),{threshold:0}).observe(win);
  }else{
   window.addEventListener('scroll',measure,{passive:true});
   window.addEventListener('resize',measure);
  }
  measure();
 });
})();
