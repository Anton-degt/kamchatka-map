(function(){
 'use strict';
 const js=document.currentScript,root=js.closest('#vt-russkaya-article');
 if(!root||root.dataset.scenes)return;
 root.dataset.scenes='4';
 const primary=new URL('.',js.src).href,backup=js.dataset.alternate,reduce=matchMedia('(prefers-reduced-motion: reduce)'),net=navigator.connection;
 const light=()=>reduce.matches||!!(net&&(net.saveData||/2g/.test(net.effectiveType||'')));
 const keyframes={
  blast:[
   [1.4,4.9,'Столб пепла',383,100,703,170],
   [3.7,7.7,'Потоки пепла',580,691,716,499],
   [9.9,13.3,'Край кальдеры',439,106,511,248],
   [13.6,15.85,'Новые жерла',408,160,678,426],
   [17.8,23,'Горелый',498,149,649,377]
  ],
  basin:[
   [0,5.85,'Вес пород',323,305,468,428],
   [0,3.28,'Давление магмы',423,672,473,564],
   [1.68,5.2,'Выход магмы',994,301,727,315],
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
   [10.07,12.52,'Дно кратера',320,185,660,399],
   [13.55,18.45,'Вода вернулась',460,126,643,398]
  ]
 };
 const ns='http://www.w3.org/2000/svg';
 function tag(n,attrs,p){const e=document.createElementNS(ns,n);for(let k in attrs)e.setAttribute(k,attrs[k]);p.appendChild(e);return e}
 root.querySelectorAll('.gz-film').forEach(fig=>{
  const v=fig.querySelector('video'),win=v.parentNode,btn=fig.querySelector('button'),img=fig.querySelector('img'),list=Array.from(fig.querySelectorAll('.gz-cue')),key=fig.dataset.key;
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
   list.forEach((e,i)=>{e.hidden=+e.dataset.t>t||!!(list[i+1]&&+list[i+1].dataset.t<=t)});
   frames.forEach(k=>{k.group.setAttribute('opacity',Math.max(0,Math.min(1,(t-k.a+.09)*8,(k.b-t)*8)))});
   win.style.setProperty('--gz-progress',v.duration?Math.min(1,v.currentTime/v.duration):0);
  }
  function ctl(state){
    btn.dataset.state=state;
    btn.setAttribute('aria-label',state==='playing'?'Пауза':(state==='end'?'Повторить':'Смотреть')+' · '+v.getAttribute('aria-label'));
  }
  function prepare(){
   if(bad||v.hasAttribute('src')||(!manual&&light()))return;
   v.preload='auto';v.defaultMuted=v.muted=true;v.playsInline=true;v.src=(attempt?backup:primary)+file;
  }
  function update(){
   if(!visible||document.hidden||hold||bad||(!manual&&light())){if(!v.paused)v.pause();return}
   if(v.ended)return;
   prepare();
   if(v.paused)v.play().catch(e=>{if(e.name==='NotAllowedError'){hold=true;ctl('pause')}});
  }
  btn.hidden=false;ctl('pause');show(+fig.dataset.poster);
  btn.addEventListener('click',()=>{
   manual=true;
   if(v.ended||v.paused){hold=false;visible=true;if(v.ended)v.currentTime=0;update()}
   else{hold=true;v.pause()}
  });
  v.addEventListener('playing',()=>{if(!visible||document.hidden){v.pause();return}playing=true;img.hidden=true;ctl('playing');show(v.currentTime)});
  v.addEventListener('timeupdate',()=>{if(playing)show(v.currentTime)});
  v.addEventListener('pause',()=>ctl(v.ended?'end':'pause'));
  v.addEventListener('ended',()=>{ctl('end');show(v.duration)});
  v.addEventListener('error',()=>{
    if(!attempt&&backup){attempt=1;v.removeAttribute('src');prepare();update();return}
    bad=true;btn.hidden=true;img.hidden=false;playing=false;show(+fig.dataset.poster);
  });
  document.addEventListener('visibilitychange',update);
  if(reduce.addEventListener)reduce.addEventListener('change',()=>{if(light())manual=false;update()});
  if('IntersectionObserver' in window){
   const pre=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){
    pre.disconnect();
    const warm=()=>setTimeout(()=>{if(!document.hidden&&win.getBoundingClientRect().top<innerHeight*2.2&&win.getBoundingClientRect().bottom>0)prepare()},460);
    if(document.readyState==='complete')warm();else window.addEventListener('load',warm,{once:true});
   }},{rootMargin:'0px 0px '+Math.max(525,Math.min(1050,innerHeight))+'px 0px'});
   pre.observe(win);
   new IntersectionObserver(es=>{const e=es[es.length-1];visible=e.isIntersecting&&e.intersectionRatio>=.015;update()},{threshold:[0,.015]}).observe(win);
  }
 });
})();
