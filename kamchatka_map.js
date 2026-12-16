/* VT Камчатка — автономный клиентский модуль v11.3.
   Загружать как внешний классический JS по прямому HTTPS URL.
   Контейнер: <div id="vt-kamchatka-map"></div>
   Источник контента: https://httt.pro/kamchatka_excursions
   9 локаций, 35 фото, рельеф из Terrain Tiles; код без стороннего фреймворка. */
(function() {
'use strict';
const sourceScript=document.currentScript;
function mountMap() {
  let host=document.getElementById('vt-kamchatka-map');
  if(!host) {
    host=document.createElement('div');host.id='vt-kamchatka-map';
    if(sourceScript && sourceScript.parentElement && sourceScript.parentElement!==document.head)sourceScript.parentElement.insertBefore(host,sourceScript);
    else document.body.appendChild(host);
  }
  if(host.dataset.vtMapReady==='1')return;
  const previous=document.getElementById('vt-route-widget');
  if(previous&&!host.contains(previous)){
    console.warn('VT map: удалите предыдущие T123-блоки карты, чтобы не создавать два виджета.');
    return;
  }
  if(!document.getElementById('vt-kamchatka-map-css')){
    const style=document.createElement('style');style.id='vt-kamchatka-map-css';
    style.textContent="\n@font-face{font-family:\"VT Cygre\";src:url(\"https://db.onlinewebfonts.com/t/3ed1693da2d7d3c28d28b79a8a1a6b0e.woff2\") format(\"woff2\");font-style:normal;font-weight:400;font-display:swap}\n@font-face{font-family:\"VT Cygre\";src:url(\"https://db.onlinewebfonts.com/t/1e49c6ca6f3921df2a72128b76217e48.woff2\") format(\"woff2\");font-style:normal;font-weight:800;font-display:swap}\n\n\n#vt-route-widget{\n  --vt-display:\"VT Cygre\",sans-serif;\n  --vt-text:\"VT Cygre\",sans-serif;\n  --vt-mono:\"JetBrains Mono\",monospace;\n  --vt-black:#0F0B02;\n  --vt-blue:#0C0C92;\n  --vt-green:#D7FF00;\n  --vt-white:#FFFFFF;\n  --vt-line:#D8D2CA;\n  --vt-muted:#6F6860;\n  --vt-soft:#F7F4EF;\n}\n#vt-route-widget,#vt-route-widget *{box-sizing:border-box}\n\n#vt-route-widget{color:var(--vt-black);font-family:var(--vt-text);font-synthesis:none;font-style:normal}\n.vt-route-widget{width:min(1440px,100%);margin:0 auto;background:#fff;padding:56px 64px 52px}\n.vt-route-widget button,.vt-route-widget input{font:inherit}\n.vt-top{display:grid;grid-template-columns:minmax(480px,620px) 1fr;gap:80px;align-items:start;margin-bottom:34px}\n.vt-title{margin:0;font-family:var(--vt-display);font-style:normal;font-size:70px;line-height:.99;letter-spacing:-.035em;font-weight:800;max-width:590px}\n.vt-lead{max-width:460px;font-family:var(--vt-text);font-weight:400;font-style:normal;margin:22px 0 0;font-size:18px;line-height:1.35;letter-spacing:-.025em}\n.vt-top-actions{display:flex;align-items:flex-start;justify-content:flex-end}\n.vt-star{color:var(--vt-blue);font-weight:800;margin-left:8px}\n.vt-btn{height:56px;min-width:320px;border:1px solid var(--vt-blue);background:var(--vt-blue);color:#fff;padding:0 24px;border-radius:0;display:inline-flex;align-items:center;justify-content:center;gap:16px;cursor:pointer;font-family:var(--vt-mono);font-size:13px;line-height:1;font-weight:600;text-transform:uppercase;letter-spacing:.035em;transition:transform .16s ease,filter .16s ease,opacity .16s ease}\n.vt-btn:hover{filter:brightness(.96)}\n.vt-btn:active{transform:translateY(1px)}\n.vt-btn:disabled{opacity:.38;cursor:default;filter:none;transform:none}\n.vt-btn .vt-star{color:var(--vt-green);font-size:23px;margin:0}\n\n/* сначала категории, затем отдельный полноширинный поиск */\n.vt-controls{display:flex;flex-direction:column;gap:18px;margin-bottom:22px}\n.vt-filters{display:flex;flex-wrap:wrap;gap:18px 22px;align-items:center}\n.vt-filter{height:34px;border:0;background:transparent;color:var(--vt-black);padding:0 2px;cursor:pointer;font-family:var(--vt-mono);font-size:11px;line-height:1;text-transform:none;letter-spacing:.055em;font-weight:500;transition:color .16s ease,background .16s ease}\n.vt-filter:hover{color:var(--vt-blue)}\n.vt-filter.is-active{background:var(--vt-black);color:#fff;border-radius:999px;padding:0 20px}\n.vt-search-row{width:100%;display:grid;grid-template-columns:180px 1fr;gap:24px;align-items:end}\n.vt-search-label{font-family:var(--vt-mono);font-size:10px;line-height:1.25;text-transform:uppercase;letter-spacing:.12em;color:var(--vt-muted);padding-bottom:10px}\n.vt-search{font-family:var(--vt-text);font-weight:400;font-style:normal;width:100%;height:40px;border:0;border-bottom:1px solid rgba(15,11,2,.55);padding:0;background:#fff;color:var(--vt-black);font-size:16px;outline:none;letter-spacing:-.02em}\n.vt-search::placeholder{color:#9A928A}\n.vt-search:focus{border-color:var(--vt-blue)}\n\n.vt-cards-wrap{position:relative;margin-bottom:32px}\n.vt-cards{display:grid;grid-auto-flow:column;grid-auto-columns:246px;gap:20px;overflow-x:auto;padding:3px 0 10px;scrollbar-width:thin;scrollbar-color:#bfb7ad transparent;scroll-behavior:smooth;align-items:stretch;overflow-y:hidden;}\n.vt-cards::-webkit-scrollbar{height:7px}.vt-cards::-webkit-scrollbar-track{background:transparent}.vt-cards::-webkit-scrollbar-thumb{background:#c4bbb1}\n.vt-card{height:auto;border:1px solid var(--vt-line);background:#fff;padding:0;display:grid;grid-template-rows:168px auto minmax(min-content,1fr) auto;gap:9px;cursor:pointer;text-align:left;position:relative;transition:border-color .16s ease,transform .16s ease;min-height:350px;min-width:0;}\n.vt-card:hover,.vt-card.is-focus{border-color:var(--vt-black);transform:translateY(-2px)}\n.vt-card.is-selected{border-color:var(--vt-line)}\n.vt-card.is-primary{border-color:var(--vt-blue);box-shadow:inset 0 -4px 0 var(--vt-blue)}\n.vt-check{position:absolute;top:12px;right:12px;width:20px;height:20px;border:1px solid #9b948b;background:#fff;display:grid;place-items:center;color:#fff;font-size:13px;font-weight:800;z-index:2}\n.vt-card.is-selected .vt-check{border-color:var(--vt-blue);background:var(--vt-blue)}\n.vt-media{width:100%;height:168px;border-bottom:1px solid rgba(15,11,2,.08);background:var(--vt-soft);overflow:hidden}\n.vt-media img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(.82) contrast(.96)}\n.vt-card-body{padding:0 14px}\n.vt-card-kicker{font-family:var(--vt-mono);font-size:10px;line-height:1.1;letter-spacing:.12em;text-transform:uppercase;color:var(--vt-muted);margin:0 0 6px;font-weight:500}\n.vt-card-title{margin:0;font-family:var(--vt-display);font-style:normal;font-size:21px;line-height:1;letter-spacing:-.04em;font-weight:800;max-width:190px;min-width:0;overflow-wrap:anywhere;}\n.vt-card-desc{margin:0;font-family:var(--vt-text);font-weight:400;font-style:normal;color:var(--vt-muted);font-size:13px;line-height:1.32;letter-spacing:-.02em;max-width:210px;padding:0 14px;min-width:0;overflow-wrap:anywhere;}\n.vt-card-foot{padding:0 14px 14px}\n.vt-card-meta{font-family:var(--vt-mono);font-size:11px;line-height:1.1;text-transform:uppercase;color:var(--vt-muted);letter-spacing:.055em;font-weight:500}\n.vt-card--preset{\n  height:auto;\n  grid-template-rows:168px auto minmax(min-content,1fr) auto 36px;\n  gap:7px;\n  padding-bottom:12px;\n  border-color:rgba(12,12,146,.34);\n  box-shadow:inset 0 -4px 0 var(--vt-blue);min-height:360px;min-width:0;}\n.vt-card--preset:hover{border-color:var(--vt-blue)}\n.vt-card--preset.is-applied{border-color:var(--vt-blue);box-shadow:inset 0 -4px 0 var(--vt-blue),0 0 0 1px rgba(12,12,146,.12)}\n.vt-card--preset .vt-media{position:relative}\n.vt-card--preset .vt-media::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,11,2,.04),rgba(15,11,2,.18));pointer-events:none}\n.vt-card--preset .vt-card-body{min-height:0}\n.vt-card--preset .vt-card-title{\n  display:-webkit-box;\n  -webkit-line-clamp:2;\n  -webkit-box-orient:vertical;\n  overflow:hidden;\n}\n.vt-card--preset .vt-card-desc{\n  min-height:34px;\n  max-width:none;\n  display:-webkit-box;\n  -webkit-line-clamp:2;\n  -webkit-box-orient:vertical;\n  overflow:hidden;\n}\n.vt-ready-badge{position:absolute;left:12px;top:12px;z-index:3;max-width:calc(100% - 24px);padding:7px 9px;background:var(--vt-black);color:#fff;font-family:var(--vt-mono);font-size:8.5px;line-height:1;text-transform:uppercase;letter-spacing:.08em;font-weight:700}\n.vt-card--preset.is-applied .vt-ready-badge{background:var(--vt-blue)}\n.vt-ready-foot{\n  min-height:16px;\n  padding-bottom:0;\n  display:flex;\n  align-items:center;\n  justify-content:space-between;\n  gap:10px;\n}\n.vt-ready-points{font-family:var(--vt-mono);font-size:9px;line-height:1.1;text-transform:uppercase;color:var(--vt-muted);letter-spacing:.04em}\n.vt-ready-link{\n  height:34px;\n  margin:0 14px;\n  border:1px solid var(--vt-blue);\n  color:var(--vt-blue);\n  background:#fff;\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  padding:0 10px;\n  font-family:var(--vt-mono);\n  font-size:9px;\n  line-height:1;\n  font-weight:600;\n  letter-spacing:.055em;\n  text-transform:uppercase;\n  text-decoration:none;\n  cursor:pointer;\n}\n.vt-ready-link:hover{background:var(--vt-blue);color:#fff}\n\n\n.vt-map-shell{position:relative;height:760px;min-height:760px;border:1px solid var(--vt-line);background:#fff;overflow:hidden;isolation:isolate}\n/* Важно: ограничители pan рассчитываются не по жесткому краю viewport, а с полем, равным ширине формы. */\n/* Архитектура как в исходном рабочем образце: shell -> viewport -> stage -> art/route/markers; форма лежит поверх карты. */\n.vt-map{position:absolute;inset:0;background:#fff;overflow:hidden;cursor:grab;touch-action:none;overscroll-behavior:contain;isolation:isolate}\n.vt-map.is-dragging{cursor:grabbing}\n.vt-map-stage{position:absolute;left:0;top:0;width:880px;height:520px;transform-origin:0 0;will-change:transform}\n.vt-map-art,.vt-route-overlay{position:absolute;left:0;top:0;width:880px;height:520px;display:block;pointer-events:none}\n.vt-map-art{z-index:1}.vt-route-overlay{z-index:2;overflow:visible}\n.vt-map-bg{stroke:#ECE8E2;stroke-width:.7;fill:none}\n.vt-coast{stroke:var(--vt-black);stroke-width:2.1;fill:none;stroke-linejoin:miter;stroke-linecap:square;vector-effect:non-scaling-stroke}\n.vt-map-label{font-family:var(--vt-mono);font-size:13px;text-transform:uppercase;letter-spacing:.22em;fill:#6C655D}\n.vt-scale text{font-family:var(--vt-mono);font-size:11px;fill:#433D37}\n.vt-map-hud{position:absolute;left:14px;top:14px;z-index:30;display:flex;align-items:center;gap:8px;pointer-events:none}\n.vt-map-hint,.vt-map-control{background:rgba(255,255,255,.92);border:1px solid rgba(15,11,2,.15);font-family:var(--vt-mono);font-size:9px;line-height:1;text-transform:uppercase;letter-spacing:.06em;color:var(--vt-muted);height:32px;display:flex;align-items:center;padding:0 10px}\n.vt-map-control{pointer-events:auto;cursor:pointer;color:var(--vt-black);background:#fff;min-width:32px;justify-content:center;padding:0 9px}\n.vt-map-control:hover{border-color:var(--vt-black)}\n.vt-marker{position:absolute;transform:translate(-50%,-50%);width:34px;height:34px;border:0;background:transparent;padding:0;cursor:pointer;z-index:6}\n.vt-marker-shell{position:relative;display:block;width:34px;height:34px;transition:transform .18s ease}\n.vt-marker-dot{position:absolute;inset:7px;border:1.5px solid var(--vt-black);background:#fff;border-radius:999px;transition:background .18s ease,border-color .18s ease,transform .18s ease}\n.vt-marker:hover .vt-marker-shell,.vt-marker.is-focus .vt-marker-shell,.vt-marker.is-touching .vt-marker-shell{transform:scale(1.14)}\n.vt-marker.is-selected .vt-marker-dot{background:var(--vt-blue);border-color:var(--vt-blue)}\n.vt-marker.is-focus .vt-marker-dot{background:var(--vt-blue);border-color:var(--vt-blue);transform:scale(1.08)}\n.vt-marker-order{position:absolute;inset:0;display:none;align-items:center;justify-content:center;color:#fff;font-family:var(--vt-mono);font-size:9px;font-weight:700;line-height:1}\n.vt-marker.is-selected .vt-marker-order{display:flex}\n.vt-marker-label{position:absolute;z-index:4;transform:translate(-50%,0) translate(var(--dx,0px),var(--dy,0px));padding:3px 5px;font-family:var(--vt-mono);font-size:9px;line-height:1.15;white-space:nowrap;color:#777068;background:rgba(255,255,255,.84);border:1px solid transparent;pointer-events:none;max-width:145px;overflow:hidden;text-overflow:ellipsis;text-align:center;transition:color .16s ease,border-color .16s ease,background .16s ease}\n.vt-marker-label.is-focus{z-index:17;color:var(--vt-black);background:#fff;border-color:rgba(15,11,2,.18)}\n\n/* preview расположен вне stage, поэтому не масштабируется вместе с картой */\n.vt-map-card{position:absolute;z-index:40;width:318px;background:#fff;border:1px solid rgba(15,11,2,.22);box-shadow:0 18px 38px rgba(15,11,2,.10);opacity:0;pointer-events:none;transform:translateY(6px);transition:opacity .07s ease,transform .07s ease,border-color .10s ease,box-shadow .10s ease}\n.vt-map-card.is-visible{opacity:1;transform:translateY(0)}\n.vt-map-card.is-locked{pointer-events:auto;border-color:var(--vt-blue);box-shadow:0 18px 38px rgba(15,11,2,.12)}\n.vt-map-card-media{position:relative;height:132px;background:var(--vt-soft);border-bottom:1px solid rgba(15,11,2,.10);overflow:hidden}\n.vt-map-card-slide{position:absolute;inset:0;opacity:0;transition:opacity .75s ease;pointer-events:none;background:#111}\n.vt-map-card-slide.is-active{opacity:1;pointer-events:auto}\n.vt-map-card-slide img,.vt-map-card-slide video,.vt-map-card-slide iframe{width:100%;height:100%;display:block;object-fit:cover;border:0}\n.vt-map-card-slide img{filter:saturate(.82) contrast(.96)}\n.vt-map-card-video-cover{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#26231f,#111);color:#fff;font-family:var(--vt-mono);font-size:9px;text-transform:uppercase;letter-spacing:.08em}\n.vt-map-card-gallery-empty{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:var(--vt-mono);font-size:9px;text-transform:uppercase;letter-spacing:.08em;color:#8a837b}\n.vt-map-card-gallery-nav{position:absolute;top:50%;z-index:3;width:25px;height:25px;margin-top:-12.5px;border:1px solid rgba(15,11,2,.16);border-radius:999px;background:rgba(255,255,255,.88);color:#2b241e;display:flex;align-items:center;justify-content:center;padding:0;font-family:var(--vt-display);font-size:16px;line-height:1;cursor:pointer;opacity:.86;transition:opacity .14s ease,background .14s ease,border-color .14s ease}\n.vt-map-card-gallery-nav:hover{opacity:1;background:#fff;border-color:rgba(15,11,2,.34)}\n.vt-map-card-gallery-nav--prev{left:8px}\n.vt-map-card-gallery-nav--next{right:8px}\n.vt-map-card-gallery-nav[hidden]{display:none!important}\n.vt-map-card-gallery-count{position:absolute;right:8px;bottom:7px;z-index:3;min-width:30px;padding:4px 6px;background:rgba(15,11,2,.68);color:#fff;font-family:var(--vt-mono);font-size:8px;line-height:1;text-align:center;letter-spacing:.03em}\n.vt-map-card-body{padding:15px 16px 16px;display:grid;grid-template-rows:auto auto minmax(48px,auto) auto;align-content:start}\n.vt-map-card-kicker{margin:0 0 8px;font-family:var(--vt-mono);font-size:9px;line-height:1.1;letter-spacing:.16em;text-transform:uppercase;color:#817b72}\n.vt-map-card-title{font-family:var(--vt-display);font-style:normal;margin:0 0 8px;font-size:21px;line-height:1.04;letter-spacing:-.035em;font-weight:800;color:var(--vt-black)}\n.vt-map-card-text{font-family:var(--vt-text);font-weight:400;font-style:normal;margin:0;color:var(--vt-muted);font-size:13px;line-height:1.34;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.vt-map-card-footer{position:relative;margin-top:14px;padding-top:12px;padding-right:34px;border-top:1px solid rgba(15,11,2,.12)}\n.vt-map-card-route-row{display:flex;align-items:center;min-height:18px;margin-bottom:10px}\n.vt-map-card-route-row[hidden]{display:none!important}\n.vt-map-card-action{border:0;background:transparent;color:var(--vt-blue);padding:0;font-family:var(--vt-mono);font-size:10px;line-height:1.2;text-transform:uppercase;letter-spacing:.06em;font-weight:600;cursor:pointer;text-align:left}\n.vt-map-card-links{display:flex;align-items:center;flex-wrap:wrap;gap:8px 18px;margin:0}\n.vt-map-card-link{border:0;background:transparent;padding:0;display:inline-flex;align-items:center;font-family:var(--vt-mono);font-size:10px;line-height:1.2;text-transform:uppercase;letter-spacing:.035em;font-weight:600;text-decoration:none;color:var(--vt-blue);white-space:nowrap}\n\n.vt-map-card-link:hover{text-decoration:underline;text-underline-offset:3px}\n.vt-map-card-close{position:absolute;right:10px;top:10px;z-index:5;width:28px;height:28px;border:1px solid rgba(15,11,2,.18);background:rgba(255,255,255,.94);padding:0;display:inline-flex;align-items:center;justify-content:center;font-family:var(--vt-display);font-size:18px;font-weight:400;line-height:1;cursor:pointer;color:var(--vt-black)}\n.vt-map-card-close:hover{border-color:var(--vt-blue);color:var(--vt-blue)}\n.vt-map-card-ring{position:absolute;right:14px;bottom:14px;z-index:4;width:20px;height:20px;opacity:.42;pointer-events:none}\n.vt-map-card.is-visible .vt-map-card-ring{opacity:1}\n.vt-map-card-ring svg{width:100%;height:100%;display:block;transform:rotate(-90deg)}\n.vt-map-card-ring circle{fill:none;stroke-width:2}\n.vt-ring-track{stroke:rgba(12,12,146,.14)}\n.vt-ring-bar{stroke:var(--vt-blue);stroke-linecap:round;stroke-dasharray:50.27;stroke-dashoffset:50.27}\n.vt-map-card.is-loading .vt-ring-bar{animation:vtRing .38s linear forwards}\n@keyframes vtRing{to{stroke-dashoffset:0}}\n\n.vt-side{position:absolute;right:24px;top:24px;bottom:24px;width:340px;z-index:25;border:1px solid rgba(15,11,2,.16);background:rgba(255,255,255,.96);backdrop-filter:blur(12px);padding:22px 20px 20px;min-height:0;display:flex;flex-direction:column;box-shadow:0 18px 42px rgba(15,11,2,.10)}\n.vt-side-head{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--vt-black);padding-bottom:14px;margin-bottom:12px}\n.vt-side-title{margin:0;font-family:var(--vt-mono);font-size:13px;text-transform:uppercase;letter-spacing:.06em}\n.vt-side-title .vt-star{font-size:20px;margin-left:7px}\n.vt-side-count{font-family:var(--vt-mono);font-size:14px;color:var(--vt-muted);border:1px solid var(--vt-line);padding:6px 8px}\n.vt-route-list{flex:1;min-height:0;overflow:auto;padding:0;margin:0;list-style:none;overscroll-behavior:contain}\n.vt-route-empty{font-family:var(--vt-text);font-weight:400;font-style:normal;font-size:15px;line-height:1.36;color:var(--vt-muted);padding:14px 0}\n.vt-route-item{display:grid;grid-template-columns:30px 1fr 22px;gap:10px;padding:15px 0;border-bottom:1px solid rgba(15,11,2,.14);align-items:start;cursor:pointer}\n.vt-route-item:last-child{border-bottom:0}\n.vt-route-item:hover,.vt-route-item.is-focus{color:var(--vt-blue)}\n.vt-route-num{font-family:var(--vt-mono);color:var(--vt-black);font-size:14px;font-weight:700}\n.vt-route-name{font-family:var(--vt-display);font-style:normal;font-size:17px;line-height:1.15;font-weight:800;letter-spacing:-.03em}\n.vt-route-type{font-family:var(--vt-mono);font-size:11px;line-height:1.25;text-transform:uppercase;color:var(--vt-muted);margin-top:5px}\n.vt-remove{border:0;background:transparent;cursor:pointer;font-size:18px;line-height:1;color:var(--vt-black);padding:0;margin:0}\n.vt-side .vt-btn{margin-top:16px;width:100%;height:54px;min-width:0}\n.vt-note{font-family:var(--vt-text);font-weight:400;font-style:normal;font-size:13px;line-height:1.3;color:var(--vt-muted);margin:12px 0 0}\n\n@media(max-width:1040px){\n  .vt-route-widget{padding:34px 24px}.vt-top{grid-template-columns:1fr;gap:24px}.vt-top-actions{justify-content:flex-start}.vt-title{font-size:58px}.vt-btn{min-width:300px}\n  .vt-map-shell{height:740px;min-height:740px}.vt-side{left:18px;right:18px;top:auto;bottom:18px;width:auto;height:286px;min-height:0}.vt-map-card{max-width:286px}\n}\n@media(max-width:640px){\n  .vt-route-widget{padding:26px 16px 30px}.vt-title{font-size:42px}.vt-lead{font-size:17px}.vt-top-actions{display:grid}.vt-btn{height:50px;min-width:0;width:100%}.vt-filters{gap:12px 14px}.vt-filter{height:31px;font-size:10.5px}.vt-filter.is-active{padding:0 16px}.vt-search-row{grid-template-columns:1fr;gap:7px}.vt-search-label{padding:0}.vt-card{height:auto;grid-template-rows:156px auto minmax(min-content,1fr) auto;min-height:330px;min-width:0;}.vt-media{height:156px}.vt-cards{grid-auto-columns:78vw;align-items:stretch;overflow-y:hidden;padding:3px 0 10px;}.vt-card--preset{height:auto;grid-template-rows:156px auto minmax(min-content,1fr) auto 36px;min-height:350px;min-width:0;}.vt-card--preset .vt-card-desc{min-height:32px}.vt-ready-link{height:34px;font-size:8.5px}\n  .vt-map-shell{height:auto;min-height:0;display:grid;grid-template-rows:minmax(540px,62vh) minmax(390px,auto);overflow:hidden}.vt-map{position:relative;inset:auto;min-height:540px}.vt-side{position:relative;inset:auto;width:auto;height:auto;min-height:390px;border-left:0;border-right:0;border-bottom:0;box-shadow:none;backdrop-filter:none;padding:18px 16px}.vt-map-card{left:12px!important;right:12px!important;top:58px!important;width:auto;max-width:none}.vt-map-hint{display:none}\n}\n\n\n@media (max-width:640px){\n  .vt-map-shell{\n    grid-template-rows:minmax(500px,58vh) auto;\n  }\n\n  .vt-side{\n    min-height:0;\n    padding:20px 18px 22px;\n    border:0;\n    border-top:1px solid var(--vt-line);\n    background:#fff;\n  }\n\n  .vt-side-head{\n    margin-bottom:0;\n    padding-bottom:12px;\n  }\n\n  .vt-side-title{\n    font-size:12px;\n    letter-spacing:.055em;\n  }\n\n  .vt-side-count{\n    padding:5px 7px;\n    font-size:12px;\n  }\n\n  .vt-route-list{\n    flex:none;\n    overflow:visible;\n  }\n\n  .vt-route-item{\n    grid-template-columns:28px minmax(0,1fr) 32px;\n    gap:12px;\n    padding:14px 0;\n    align-items:start;\n  }\n\n  .vt-route-num{\n    padding-top:2px;\n    font-size:13px;\n    line-height:1.2;\n  }\n\n  .vt-route-name{\n    font-size:16px;\n    line-height:1.08;\n    letter-spacing:-.025em;\n  }\n\n  .vt-route-type{\n    margin-top:6px;\n    font-size:9px;\n    line-height:1.2;\n    letter-spacing:.035em;\n  }\n\n  .vt-remove{\n    width:32px;\n    height:32px;\n    margin-top:-5px;\n    display:grid;\n    place-items:center;\n    align-self:start;\n    font-size:18px;\n  }\n\n  .vt-side .vt-btn{\n    height:52px;\n    margin-top:18px;\n    padding:0 16px;\n    justify-content:space-between;\n    gap:12px;\n    white-space:nowrap;\n    font-size:12px;\n    letter-spacing:.03em;\n  }\n\n  .vt-side .vt-btn .vt-star{\n    flex:0 0 auto;\n    font-size:21px;\n  }\n\n  .vt-note{\n    max-width:290px;\n    margin:10px 0 0;\n    font-size:12px;\n    line-height:1.35;\n  }\n}\n\n\n.vt-route-list{margin-bottom:18px}\n.vt-route-item:last-child{border-bottom:0}\n@media(max-width:640px){\n  .vt-route-list{margin-bottom:16px}\n  .vt-route-item:last-child{border-bottom:0}\n  .vt-side .vt-btn{margin-top:0}\n}\n\n\n/* Чистим нижнюю часть карточки и оставляем только две ссылки + аккуратный ring */\n.vt-map-card-body{\n  grid-template-rows:auto auto minmax(40px,auto) auto !important;\n}\n.vt-map-card-route-row{\n  display:none !important;\n}\n.vt-map-card-footer{\n  margin-top:12px !important;\n  padding-top:12px !important;\n  padding-right:34px !important;\n  min-height:32px !important;\n}\n.vt-map-card-links{\n  display:flex !important;\n  align-items:center !important;\n  flex-wrap:wrap !important;\n  gap:8px 18px !important;\n  margin:0 !important;\n  padding-right:0 !important;\n  overflow:visible !important;\n}\n.vt-map-card-link{\n  display:inline-flex !important;\n  align-items:center !important;\n  white-space:nowrap !important;\n  line-height:1.14 !important;\n  vertical-align:middle !important;\n  text-decoration:none !important;\n}\n\n\n/* Крестик строго по центру своего квадрата */\n.vt-map-card-close{\n  display:flex !important;\n  align-items:center !important;\n  justify-content:center !important;\n  width:28px !important;\n  height:28px !important;\n  padding:0 !important;\n  right:10px !important;\n  top:10px !important;\n  line-height:1 !important;\n  font-size:18px !important;\n  box-sizing:border-box !important;\n  text-align:center !important;\n}\n\n/* Уменьшаем и стабилизируем ring, чтобы он не перекашивал композицию */\n.vt-map-card-ring{\n  width:18px !important;\n  height:18px !important;\n  right:12px !important;\n  bottom:12px !important;\n  opacity:.9 !important;\n}\n.vt-map-card-ring circle{\n  stroke-width:1.8 !important;\n}\n\n@media (max-width: 640px){\n  .vt-map-card-footer{\n    padding-right:30px !important;\n    min-height:30px !important;\n  }\n  .vt-map-card-links{\n    gap:6px 16px !important;\n  }\n  .vt-map-card-link{\n    line-height:1.12 !important;\n  }\n  \n  .vt-map-card-close{\n    width:26px !important;\n    height:26px !important;\n    font-size:17px !important;\n  }\n  .vt-map-card-ring{\n    width:17px !important;\n    height:17px !important;\n    right:10px !important;\n    bottom:10px !important;\n  }\n}\n\n\n/*\n  Теги должны выглядеть тем же техническим шрифтом, что и подсказка\n  «Перетаскивайте карту», но сохранять обычный регистр.\n  Более специфичный селектор нужен, потому что правило\n  .vt-route-widget button { font: inherit } перетирало font-family кнопок.\n*/\n.vt-route-widget .vt-filter{\n  font-family:var(--vt-mono);\n  font-size:10px;\n  font-weight:500;\n  line-height:1;\n  letter-spacing:.06em;\n  text-transform:none;\n}\n\n/* Возвращаем постоянно видимые плашки подписей у точек. */\n.vt-marker-label{\n  z-index:5;\n  padding:5px 8px;\n  color:var(--vt-black);\n  background:#fff;\n  border:1px solid rgba(15,11,2,.20);\n  box-shadow:0 3px 10px rgba(15,11,2,.06);\n  font-family:var(--vt-mono);\n  font-size:9px;\n  line-height:1.15;\n}\n\n.vt-marker-label.is-focus{\n  z-index:17;\n  color:var(--vt-blue);\n  background:#fff;\n  border-color:var(--vt-blue);\n  box-shadow:0 5px 14px rgba(12,12,146,.10);\n}\n\n@media(max-width:640px){\n  .vt-route-widget .vt-filter{\n    font-size:10px;\n    letter-spacing:.045em;\n  }\n\n  .vt-marker-label{\n    padding:4px 6px;\n    font-size:8px;\n  }\n}\n\n\n.vt-route-widget .vt-filter{\n  font-family:var(--vt-mono) !important;\n  font-size:10.8px !important;\n  font-weight:500 !important;\n  line-height:1 !important;\n  letter-spacing:.06em !important;\n  text-transform:uppercase !important;\n}\n\n/* Карточка появляется и анимируется поверх карты при наведении на точку. */\n.vt-map-card{\n  display:block !important;\n}\n.vt-map-card.is-visible{\n  opacity:1 !important;\n  transform:translateY(0) !important;\n}\n.vt-map-card.is-loading .vt-ring-bar{\n  animation:vtRing .38s linear forwards !important;\n}\n.vt-map-card.is-locked{\n  pointer-events:auto !important;\n}\n\n@media(max-width:640px){\n  .vt-route-widget .vt-filter{\n    font-size:10px !important;\n    letter-spacing:.045em !important;\n  }\n}\n\n\n/* Выравниваем стрелки у нижних ссылок карточки и убираем визуальное обрезание */\n.vt-map-card-links{\n  display:flex !important;\n  align-items:center !important;\n  gap:14px !important;\n  flex-wrap:wrap !important;\n}\n\n.vt-map-card-links a{\n  display:inline-flex !important;\n  align-items:center !important;\n  line-height:1.2 !important;\n  white-space:nowrap !important;\n  vertical-align:middle !important;\n}\n\n\n\n@media (max-width: 640px){\n  .vt-map-card-links{\n    gap:10px !important;\n  }\n  .vt-map-card-links a{\n    font-size:11px !important;\n    letter-spacing:.04em !important;\n  }\n  \n}\n\n\n.vt-map-card-link,\n.vt-map-card-links a{\n  display:inline-flex !important;\n  align-items:center !important;\n  gap:7px !important;\n  line-height:1.15 !important;\n  overflow:visible !important;\n  vertical-align:middle !important;\n}\n\n.vt-map-card-link::after,\n.vt-map-card-links a::after{\n  content:\"\" !important;\n  display:block !important;\n  flex:0 0 13px !important;\n  width:13px !important;\n  height:9px !important;\n  margin:0 !important;\n  position:static !important;\n  top:auto !important;\n  transform:none !important;\n  overflow:visible !important;\n  background-repeat:no-repeat !important;\n  background-position:center !important;\n  background-size:13px 9px !important;\n  background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='13' height='9' viewBox='0 0 13 9'%3E%3Cpath d='M1 4.5h10M7.8 1.2 11.2 4.5 7.8 7.8' fill='none' stroke='%230C0C92' stroke-width='1.25' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") !important;\n}\n\n@media(max-width:640px){\n  .vt-map-card-link,\n  .vt-map-card-links a{\n    gap:6px !important;\n  }\n\n  .vt-map-card-link::after,\n  .vt-map-card-links a::after{\n    flex-basis:12px !important;\n    width:12px !important;\n    height:8px !important;\n    background-size:12px 8px !important;\n  }\n}\n\n\n/* Original v22 marker buttons remain in the scaled stage and retain all events. */\n.vt-route-widget .vt-marker-shell{opacity:0!important}\n.vt-route-widget .vt-marker-label{display:none!important}\n.vt-route-widget .vt-route-overlay{opacity:0!important}\n\n/* All visible cartography is drawn in screen pixels, not inside the scaled map. */\n.vt-route-widget .vt-map-visual{\n  position:absolute;\n  inset:0;\n  width:100%;\n  height:100%;\n  z-index:12;\n  overflow:hidden;\n  pointer-events:none;\n  shape-rendering:geometricPrecision;\n  text-rendering:geometricPrecision;\n}\n.vt-route-widget .vt-visual-route{\n  fill:none;\n  stroke:#8a6a48;\n  stroke-width:1.55;\n  stroke-linecap:round;\n  stroke-linejoin:round;\n  stroke-dasharray:1 14;\n  opacity:.88;\n}\n.vt-route-widget .vt-visual-leader{\n  stroke:#6a4f35;\n  stroke-width:.75;\n  opacity:.42;\n}\n.vt-route-widget .vt-visual-point{\n  fill:#fff;\n  stroke:#4b3523;\n  stroke-width:1.9;\n}\n.vt-route-widget .vt-visual-point-hit,\n.vt-route-widget .vt-visual-thumb{\n  pointer-events:all;\n  cursor:pointer;\n}\n.vt-route-widget .vt-visual-point,\n.vt-route-widget .vt-visual-core,\n.vt-route-widget .vt-visual-point-selection,\n.vt-route-widget .vt-visual-thumb-selection{\n  pointer-events:none;\n}\n\n.vt-route-widget .vt-visual-core{\n  fill:#8a6a48;\n}\n.vt-route-widget .vt-visual-thumb-frame{\n  fill:#fff;\n  stroke:rgba(75,53,35,.22);\n  stroke-width:1;\n}\n.vt-route-widget .vt-visual-label{\n  font-family:var(--vt-mono);\n  font-size:10px;\n  line-height:1.16;\n  font-weight:500;\n  letter-spacing:.65px;\n  text-transform:uppercase;\n  fill:#3b2b1d;\n  paint-order:normal;\n  stroke:none;\n  -webkit-font-smoothing:antialiased;\n  -moz-osx-font-smoothing:grayscale;\n}\n.vt-route-widget .vt-visual-location.is-focus .vt-visual-point{\n  stroke:#2f2117;\n}\n.vt-route-widget .vt-visual-location.is-focus .vt-visual-core{\n  fill:#6e5034;\n}\n.vt-route-widget .vt-visual-location.is-focus .vt-visual-thumb-frame{\n  stroke:rgba(75,53,35,.48);\n}\n.vt-route-widget .vt-visual-location.is-focus .vt-visual-label{\n  fill:#21170f;\n}\n@media(max-width:640px){\n  .vt-route-widget .vt-visual-label{font-size:9px;letter-spacing:.45px}\n}\n\n\n.vt-route-widget .vt-route-footer{\n  margin-top:auto;\n  flex:0 0 auto;\n  background:#fff;\n}\n.vt-route-widget .vt-route-submit{\n  width:100%;\n  min-width:0;\n  height:auto;\n  min-height:72px;\n  padding:15px 18px;\n  white-space:normal;\n  text-align:left;\n  line-height:1.28;\n  justify-content:space-between;\n  text-decoration:none;\n  text-transform:none;\n  font-family:var(--vt-text);font-synthesis:none;font-style:normal;\n  font-size:14px;\n  font-weight:600;\n  letter-spacing:-.01em;\n}\n.vt-route-widget .vt-route-submit .vt-route-submit-text{\n  display:block;\n  max-width:250px;\n}\n.vt-route-widget .vt-visual-location.is-route-selected .vt-visual-point{\n  stroke:var(--vt-blue);\n  stroke-width:2.35;\n}\n.vt-route-widget .vt-visual-location.is-route-selected .vt-visual-thumb-frame{\n  stroke:var(--vt-blue);\n  stroke-width:2.4;\n}\n@media(max-width:640px){\n  .vt-route-widget .vt-map-shell{\n    height:auto!important;\n    min-height:0!important;\n    overflow:visible!important;\n    grid-template-rows:minmax(500px,58vh) auto!important;\n  }\n  .vt-route-widget .vt-map{\n    overflow:hidden!important;\n  }\n  .vt-route-widget .vt-side{\n    min-height:0!important;\n    overflow:visible!important;\n  }\n  .vt-route-widget .vt-route-list{\n    max-height:min(48vh,390px);\n    overflow:auto;\n    overscroll-behavior:contain;\n    padding-right:4px;\n  }\n  .vt-route-widget .vt-route-footer{\n    position:sticky;\n    bottom:0;\n    z-index:6;\n    margin:0 -2px -2px;\n    padding:12px 2px 2px;\n    border-top:1px solid rgba(15,11,2,.08);\n    box-shadow:0 -12px 22px rgba(255,255,255,.94);\n  }\n  .vt-route-widget .vt-route-submit{\n    display:flex!important;\n    min-height:82px;\n    margin-top:0!important;\n    padding:15px 16px!important;\n    white-space:normal!important;\n    font-size:12px!important;\n    line-height:1.3!important;\n    letter-spacing:.02em!important;\n  }\n  .vt-route-widget .vt-route-submit .vt-route-submit-text{\n    max-width:calc(100% - 38px);\n  }\n  .vt-route-widget .vt-visual-leader{\n    opacity:.32;\n  }\n}\n\n\n.vt-route-widget .vt-map-shell{--vt-map-height:620px;height:var(--vt-map-height);min-height:0}\n.vt-route-widget .vt-visual-route{stroke:#8a6a48;stroke-width:1.55;stroke-dasharray:1 14;opacity:0.88}\n.vt-route-widget .vt-visual-leader{stroke:#6a4f35;stroke-width:0.75;opacity:0.42}\n.vt-route-widget .vt-visual-point{fill:#ffffff;stroke:#4b3523;stroke-width:1.9}\n.vt-route-widget .vt-visual-core{fill:#8a6a48}\n.vt-route-widget .vt-visual-label{font-size:10px;font-weight:500;letter-spacing:0.65px}\n.vt-route-widget .vt-visual-thumb-frame{rx:8;ry:8}\n@media(max-width:640px){.vt-route-widget .vt-map-shell{height:auto!important;min-height:0!important}.vt-route-widget .vt-visual-label{font-size:7.5px}}\n\n\n.vt-route-widget .vt-card.is-selected{\n  border-color:var(--vt-blue)!important;\n  box-shadow:\n    inset 0 0 0 2px var(--vt-blue),\n    inset 0 -6px 0 var(--vt-blue),\n    0 8px 20px rgba(12,12,146,.10)!important;\n}\n.vt-route-widget .vt-card.is-selected .vt-check{\n  width:24px;\n  height:24px;\n  top:10px;\n  right:10px;\n  border-color:var(--vt-blue);\n  background:var(--vt-blue);\n  box-shadow:0 0 0 3px rgba(255,255,255,.88);\n  font-size:15px;\n}\n.vt-route-widget .vt-card.is-selected .vt-media img{\n  filter:saturate(.96) contrast(1);\n}\n.vt-route-widget .vt-card.is-selected .vt-card-title{\n  color:var(--vt-black);\n}\n\n.vt-route-widget .vt-card--preset.is-applied{\n  border-color:var(--vt-blue)!important;\n  background:rgba(12,12,146,.025);\n  box-shadow:\n    inset 0 0 0 3px var(--vt-blue),\n    inset 0 -7px 0 var(--vt-blue),\n    0 10px 24px rgba(12,12,146,.14)!important;\n}\n.vt-card--preset.is-applied .vt-ready-badge{\n  background:var(--vt-blue);\n}\n\n/* Explicit vector selection rings on the map. */\n.vt-route-widget .vt-visual-point-selection,\n.vt-route-widget .vt-visual-thumb-selection{\n  fill:none;\n  stroke:transparent;\n  pointer-events:none;\n}\n.vt-route-widget .vt-visual-location.is-route-selected .vt-visual-point-selection{\n  stroke:rgba(12,12,146,.24);\n  stroke-width:5;\n}\n.vt-route-widget .vt-visual-location.is-route-selected .vt-visual-point{\n  stroke:var(--vt-blue);\n  stroke-width:2.6;\n}\n.vt-route-widget .vt-visual-location.is-route-selected .vt-visual-core{\n  fill:#8a6a48;\n}\n.vt-route-widget .vt-visual-location.is-route-selected .vt-visual-thumb-selection{\n  stroke:rgba(12,12,146,.22);\n  stroke-width:5;\n}\n.vt-route-widget .vt-visual-location.is-route-selected .vt-visual-thumb-frame{\n  stroke:var(--vt-blue);\n  stroke-width:2.6;\n}\n.vt-route-widget .vt-visual-location.is-route-selected .vt-visual-leader{\n  stroke:var(--vt-blue);\n  stroke-width:1;\n  opacity:.62;\n}\n.vt-route-widget .vt-visual-location.is-route-selected .vt-visual-label{\n  fill:#3b2b1d;\n}\n\n\n.vt-route-widget{\n  padding-top:28px;\n}\n\n.vt-route-widget .vt-hero{\n  position:relative;\n  margin-bottom:34px;\n  padding:76px 32px 42px;\n  background:#fff;\n  color:var(--vt-black);\n  border:0;\n  text-align:center;\n}\n\n.vt-route-widget .vt-hero::after{\n  content:none;\n}\n\n.vt-route-widget .vt-hero .vt-top{\n  display:flex;\n  flex-direction:column;\n  align-items:center;\n  justify-content:center;\n  margin:0 0 42px;\n}\n\n.vt-route-widget .vt-hero-copy{\n  width:100%;\n  display:flex;\n  flex-direction:column;\n  align-items:center;\n}\n\n.vt-route-widget .vt-hero .vt-title{\n  max-width:900px;\n  text-transform:uppercase;\n  margin:0;\n  color:var(--vt-black);\n  text-align:center;\n  font-family:var(--vt-display);\n  font-synthesis:none;\n  font-style:normal;\n  font-size:clamp(46px,4.5vw,66px);\n  line-height:.96;\n  letter-spacing:-.042em;\n  font-weight:400;\n}\n\n.vt-route-widget .vt-hero .vt-lead{\n  max-width:720px;\n  margin:24px auto 0;\n  color:#6f6860;\n  text-align:center;\n  font-family:var(--vt-text);font-synthesis:none;font-style:normal;\n  font-size:18px;\n  line-height:1.42;\n  letter-spacing:-.018em;\n  font-weight:400;\n}\n\n.vt-route-widget .vt-hero .vt-controls{\n  width:100%;\n  display:flex;\n  flex-direction:column;\n  align-items:center;\n  gap:30px;\n  margin:0;\n  padding:0;\n  border:0;\n}\n\n.vt-route-widget .vt-hero .vt-filters{\n  max-width:1040px;\n  display:flex;\n  flex-wrap:wrap;\n  align-items:center;\n  justify-content:center;\n  gap:11px 13px;\n  margin:0 auto;\n}\n\n.vt-route-widget .vt-hero .vt-filter{\n  min-height:42px;\n  height:auto;\n  padding:11px 19px !important;\n  border:1px solid rgba(15,11,2,.22);\n  border-radius:999px;\n  background:#fff;\n  color:var(--vt-black);\n  font-family:var(--vt-mono) !important;\n  font-size:11px !important;\n  font-weight:500 !important;\n  line-height:1 !important;\n  letter-spacing:.065em !important;\n  text-transform:uppercase !important;\n  transition:background .16s ease,border-color .16s ease,color .16s ease;\n}\n\n.vt-route-widget .vt-hero .vt-filter:hover{\n  border-color:var(--vt-black);\n  color:var(--vt-black);\n}\n\n.vt-route-widget .vt-hero .vt-filter.is-active{\n  border-color:var(--vt-black);\n  background:var(--vt-black);\n  color:#fff;\n}\n\n.vt-route-widget .vt-hero .vt-search-action{\n  width:min(100%,760px);\n  display:flex;\n  flex-direction:column;\n  align-items:stretch;\n  gap:9px;\n}\n\n.vt-route-widget .vt-hero .vt-search-label{\n  padding:0 2px;\n  color:#736b63;\n  font-family:var(--vt-mono);\n  font-size:9px;\n  line-height:1;\n  font-weight:500;\n  letter-spacing:.11em;\n  text-align:left;\n  text-transform:uppercase;\n}\n\n.vt-route-widget .vt-hero .vt-search-combo{\n  width:100%;\n  display:grid;\n  grid-template-columns:minmax(0,1fr) minmax(250px,310px);\n  align-items:stretch;\n  gap:0;\n  border-bottom:1px solid rgba(15,11,2,.34);\n  background:#fff;\n  transition:border-color .16s ease;\n}\n\n.vt-route-widget .vt-hero .vt-search-combo:focus-within{\n  border-color:var(--vt-blue);\n}\n\n.vt-route-widget .vt-hero .vt-search-field{\n  position:relative;\n  min-width:0;\n  height:60px;\n}\n\n.vt-route-widget .vt-hero .vt-search{\n  width:100%;\n  height:60px;\n  padding:0 48px 0 0;\n  border:0;\n  background:transparent;\n  color:var(--vt-black);\n  text-align:left;\n  font-family:var(--vt-text);font-synthesis:none;font-style:normal;\n  font-size:17px;\n  line-height:1;\n  letter-spacing:-.015em;\n  outline:none;\n  box-shadow:none;\n}\n\n.vt-route-widget .vt-hero .vt-search::placeholder{\n  color:rgba(15,11,2,.44);\n}\n\n.vt-route-widget .vt-hero .vt-search-clear{\n  position:absolute;\n  right:7px;\n  top:50%;\n  width:34px;\n  height:34px;\n  margin-top:-17px;\n  padding:0;\n  border:0;\n  border-radius:999px;\n  background:transparent;\n  cursor:pointer;\n  opacity:0;\n  visibility:hidden;\n  transform:scale(.82);\n  transition:opacity .14s ease,transform .14s ease,background .14s ease;\n}\n\n.vt-route-widget .vt-hero .vt-search-clear.is-visible{\n  opacity:1;\n  visibility:visible;\n  transform:scale(1);\n}\n\n.vt-route-widget .vt-hero .vt-search-clear:hover{\n  background:rgba(15,11,2,.06);\n}\n\n.vt-route-widget .vt-hero .vt-search-clear::before,\n.vt-route-widget .vt-hero .vt-search-clear::after{\n  content:\"\";\n  position:absolute;\n  left:10px;\n  top:16px;\n  width:14px;\n  height:1px;\n  background:var(--vt-black);\n}\n\n.vt-route-widget .vt-hero .vt-search-clear::before{\n  transform:rotate(45deg);\n}\n\n.vt-route-widget .vt-hero .vt-search-clear::after{\n  transform:rotate(-45deg);\n}\n\n.vt-route-widget .vt-hero .vt-btn{\n  width:100%;\n  min-width:0;\n  min-height:60px;\n  height:60px;\n  padding:0 21px;\n  border:0;\n  background:var(--vt-blue);\n  color:#fff;\n  display:flex;\n  align-items:center;\n  justify-content:center;\n  gap:13px;\n  text-align:center;\n  font-family:var(--vt-text);font-synthesis:none;font-style:normal;\n  font-size:13px;\n  line-height:1.15;\n  font-weight:600;\n  letter-spacing:.018em;\n  text-transform:uppercase;\n}\n\n.vt-route-widget .vt-hero .vt-btn:hover{\n  filter:none;\n  background:var(--vt-blue);\n}\n\n.vt-route-widget .vt-hero .vt-btn .vt-star{\n  flex:0 0 auto;\n  color:var(--vt-green);\n  font-size:24px;\n}\n\n@media(max-width:1040px){\n  .vt-route-widget .vt-hero{\n    padding:64px 28px 38px;\n  }\n\n  .vt-route-widget .vt-hero .vt-title{\n    max-width:760px;\n  }\n\n  .vt-route-widget .vt-hero .vt-search-action{\n    width:min(100%,700px);\n  }\n}\n\n@media(max-width:720px){\n  .vt-route-widget{\n    padding-top:12px;\n  }\n\n  .vt-route-widget .vt-hero{\n    margin-left:-16px;\n    margin-right:-16px;\n    margin-bottom:25px;\n    padding:48px 20px 30px;\n  }\n\n  .vt-route-widget .vt-hero .vt-top{\n    margin-bottom:32px;\n  }\n\n  .vt-route-widget .vt-hero .vt-title{\n    max-width:94%;\n    font-size:clamp(40px,12vw,48px);\n    line-height:.98;\n  }\n\n  .vt-route-widget .vt-hero .vt-lead{\n    max-width:94%;\n    margin-top:18px;\n    font-size:16px;\n    line-height:1.42;\n  }\n\n  .vt-route-widget .vt-hero .vt-controls{\n    gap:22px;\n  }\n\n  .vt-route-widget .vt-hero .vt-filters{\n    gap:8px;\n  }\n\n  .vt-route-widget .vt-hero .vt-filter{\n    min-height:37px;\n    padding:10px 14px !important;\n    font-size:10.2px !important;\n  }\n\n  .vt-route-widget .vt-hero .vt-search-action{\n    width:100%;\n  }\n\n  .vt-route-widget .vt-hero .vt-search-combo{\n    grid-template-columns:1fr;\n    border-bottom:0;\n  }\n\n  .vt-route-widget .vt-hero .vt-search-field{\n    height:56px;\n  }\n\n  .vt-route-widget .vt-hero .vt-search{\n    height:56px;\n    padding:0 45px 0 4px;\n    border-bottom:1px solid rgba(15,11,2,.34);\n    font-size:16px;\n    text-align:center;\n  }\n\n  .vt-route-widget .vt-hero .vt-search:focus{\n    border-color:var(--vt-blue);\n  }\n\n  .vt-route-widget .vt-hero .vt-btn{\n    height:56px;\n    min-height:56px;\n    margin-top:10px;\n    font-size:12px;\n  }\n\n  .vt-route-widget .vt-hero .vt-search-label{\n    text-align:center;\n  }\n}\n\n\n.vt-route-widget .vt-card--preset{\n  height:auto;\n  grid-template-rows:168px auto minmax(min-content,1fr) auto 36px;\n  gap:8px;\n  padding-bottom:14px;min-height:384px;min-width:0;}\n\n.vt-route-widget .vt-card--preset .vt-card-body{\n  min-height:50px;\n}\n\n.vt-route-widget .vt-card--preset .vt-card-title{\n  max-width:210px;\n  line-height:1.02;\n}\n\n.vt-route-widget .vt-card--preset .vt-card-desc{\n  min-height:42px;\n  max-height:42px;\n  margin:0;\n  padding:0 14px;\n  overflow:hidden;\n  display:-webkit-box;\n  -webkit-line-clamp:2;\n  -webkit-box-orient:vertical;\n  font-size:13px;\n  line-height:1.36;\n}\n\n.vt-route-widget .vt-card--preset .vt-ready-foot{\n  min-height:18px;\n  height:18px;\n  padding:0 14px;\n  align-self:center;\n}\n\n.vt-route-widget .vt-card--preset .vt-ready-link{\n  height:36px;\n  margin:0 14px;\n  align-self:end;\n}\n\n@media(max-width:720px){\n  .vt-route-widget .vt-card--preset{\n    height:auto;\n    grid-template-rows:156px auto minmax(min-content,1fr) auto 36px;min-height:374px;min-width:0;}\n}\n\n\n@media(max-width:680px){\n  .vt-route-widget .vt-hero .vt-title{\n    width:100%;\n    max-width:100%;\n    font-size:clamp(35px,10.8vw,45px);\n    line-height:.96;\n    letter-spacing:-.055em;\n    overflow-wrap:normal;\n    word-break:normal;\n    hyphens:none;\n  }\n\n  .vt-route-widget .vt-route-list{\n    max-height:none!important;\n    overflow:visible!important;\n    overscroll-behavior:auto!important;\n    padding-right:0!important;\n  }\n\n  .vt-route-widget .vt-route-footer{\n    position:static!important;\n    bottom:auto!important;\n    z-index:auto!important;\n    margin:18px 0 0!important;\n    padding:0!important;\n    border-top:0!important;\n    box-shadow:none!important;\n    background:#fff!important;\n  }\n\n  .vt-route-widget .vt-route-submit{\n    position:static!important;\n    margin:0!important;\n  }\n}\n\n\n.vt-route-widget{\n  font-kerning: normal;\n  text-rendering: optimizeLegibility;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n\n.vt-filter {\n  font-size: 12px;\n  letter-spacing: .035em;\n}\n\n.vt-search-label {\n  font-size: 11px;\n  letter-spacing: .08em;\n}\n\n.vt-card-kicker {\n  font-size: 11px;\n  letter-spacing: .075em;\n}\n\n.vt-card-title {\n  font-size: 22px;\n  line-height: 1.02;min-width:0;overflow-wrap:anywhere;}\n\n.vt-card-desc {\n  font-size: 14px;\n  line-height: 1.4;\n  letter-spacing: 0;min-width:0;overflow-wrap:anywhere;}\n\n.vt-card-meta {\n  font-size: 12px;\n  letter-spacing: .035em;\n}\n\n.vt-ready-badge {\n  font-size: 10px;\n  letter-spacing: .055em;\n}\n\n.vt-ready-points {\n  font-size: 10.5px;\n  letter-spacing: .025em;\n}\n\n.vt-ready-link {\n  font-size: 10.5px;\n  letter-spacing: .035em;\n}\n\n.vt-scale text {\n  font-size: 12px;\n}\n\n.vt-map-hint,\n.vt-map-control {\n  font-size: 10.5px;\n  letter-spacing: .035em;\n}\n\n.vt-marker-order {\n  font-size: 10px;\n}\n\n.vt-marker-label {\n  font-size: 10.5px;\n  line-height: 1.2;\n  letter-spacing: .01em;\n}\n\n.vt-map-card-video-cover,\n.vt-map-card-gallery-empty {\n  font-size: 10px;\n  letter-spacing: .04em;\n}\n\n.vt-map-card-gallery-count {\n  font-size: 9px;\n}\n\n.vt-map-card-kicker {\n  font-size: 10px;\n  letter-spacing: .065em;\n}\n\n.vt-map-card-action,\n.vt-map-card-link,\n.vt-map-card-links a {\n  font-size: 11px;\n  letter-spacing: .035em;\n}\n\n.vt-route-type,\n.vt-visual-label {\n  font-size: 11px;\n  letter-spacing: .04em;\n}\n\n@media (max-width: 720px) {\n  .vt-filter {\n    font-size: 11px;\n  }\n\n  .vt-search-label {\n    font-size: 10.5px;\n  }\n\n  .vt-marker-label {\n    font-size: 9.5px;\n  }\n\n  .vt-route-type,\n  .vt-visual-label {\n    font-size: 10px;\n  }\n}\n\n\n.vt-route-widget .vt-card--preset {\n  grid-template-rows:168px auto minmax(min-content,1fr) auto 36px;height:auto;min-width:0;}\n\n.vt-route-widget .vt-card--preset .vt-card-desc {\n  display: -webkit-box;\n  height: 38px;\n  min-height: 38px;\n  max-height: 38px;\n  margin: 0;\n  padding: 0 14px;\n  overflow: hidden;\n  contain: paint;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  font-family: var(--vt-text);\n  font-size: 14px;\n  line-height: 1.35;\n  font-weight: 400;\n  font-style: normal;\n  letter-spacing: 0;\n}\n\n.vt-route-widget .vt-media {\n  background: var(--vt-soft);\n}\n\n.vt-route-widget .vt-media img {\n  color: transparent;\n  font-size: 0;\n}\n\n.vt-route-widget .vt-media.is-image-missing img {\n  display: none;\n}\n\n@media (max-width: 720px) {\n  .vt-route-widget .vt-card--preset {\n    grid-template-rows:156px auto minmax(min-content,1fr) auto 36px;height:auto;min-width:0;}\n}\n\n.has-terrain .vt-map-art,.has-terrain .vt-map-hint{display:none!important}.vt-terrain-layer{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;background:#fff}.vt-terrain-credit{position:absolute;right:9px;bottom:9px;z-index:31;color:#8a938b;font:10px/1.4 Arial,sans-serif;background:#fffffff0;border-radius:5px}.vt-terrain-credit summary{cursor:pointer;list-style:none;padding:3px 6px}.vt-terrain-credit summary::-webkit-details-marker{display:none}.vt-terrain-credit div{position:absolute;bottom:0;right:24px;width:240px;max-width:calc(100vw - 70px);padding:8px;background:white;border:1px solid #e1e8e1;border-radius:7px}.vt-terrain-credit a{color:inherit}.vt-terrain-retry{position:absolute;right:36px;bottom:8px;z-index:31;border:1px solid #ddd;background:white;color:#355d49;border-radius:6px;cursor:pointer}.vt-terrain-retry[hidden]{display:none}\n\n.vt-route-widget .vt-cards{align-items:stretch;overflow-y:hidden;grid-auto-rows:auto}\n.vt-route-widget .vt-card{height:auto;min-width:0;white-space:normal;grid-template-rows:auto auto minmax(min-content,1fr) auto}\n.vt-route-widget .vt-card--preset{height:auto;grid-template-rows:auto auto minmax(min-content,1fr) auto 36px}\n.vt-route-widget .vt-card .vt-card-body{min-width:0}\n.vt-route-widget .vt-card .vt-card-title{display:block;overflow:visible;-webkit-line-clamp:unset;overflow-wrap:anywhere}\n.vt-route-widget .vt-card .vt-card-desc{display:block;height:auto;min-height:0;max-height:none;overflow:visible;contain:none;-webkit-line-clamp:unset;overflow-wrap:anywhere;align-self:start}\n.vt-route-widget .vt-card .vt-card-foot{align-self:end}\n.vt-map-card-link[hidden]{display:none!important}\n\n\n.vt-route-widget .vt-map-shell{display:grid!important;max-width:1120px;margin-inline:auto;min-width:0;gap:0;overflow:hidden}\n.vt-route-widget .vt-map{position:relative!important;inset:auto!important;min-height:0!important;min-width:0;cursor:default;touch-action:auto;overscroll-behavior:auto}\n.vt-route-widget .vt-map-pan-surface{position:absolute;inset:0;z-index:10;touch-action:pan-y;cursor:grab}\n.vt-route-widget .vt-map.is-dragging .vt-map-pan-surface{cursor:grabbing}\n.vt-route-widget .vt-map-hud{left:10px!important;right:10px!important;top:10px!important;display:flex;justify-content:flex-start;align-items:center;gap:5px;flex-wrap:wrap}\n.vt-route-widget .vt-map-control{height:36px;min-width:36px;padding:0 10px;font-size:12px;letter-spacing:0;border-radius:4px}\n.vt-route-widget .vt-map-access-help{flex-basis:100%;width:fit-content;max-width:100%;font:12px/1.3 var(--vt-text);color:var(--vt-black)}\n.vt-route-widget .vt-map-access-help span{display:inline-block;background:rgba(255,255,255,.96);padding:5px 8px;border:1px solid var(--vt-line);border-radius:3px}\n.vt-route-widget .vt-map-card{width:280px;max-width:calc(100% - 24px);max-height:calc(100% - 108px);overflow:auto;overscroll-behavior:auto;touch-action:pan-y;visibility:hidden;scrollbar-width:thin}\n.vt-route-widget .vt-map-card.is-visible{visibility:visible}\n.vt-route-widget .vt-map-card-media{height:112px}\n.vt-route-widget .vt-map-card-body{padding:10px 12px 12px;position:static}\n.vt-route-widget .vt-map-card-title{font-size:19px;line-height:1.15;overflow-wrap:anywhere}\n.vt-route-widget .vt-map-card-text{font-size:13px;line-height:1.35;display:block;-webkit-line-clamp:unset;overflow:visible;overflow-wrap:anywhere}\n.vt-route-widget .vt-map-card-close{width:32px!important;height:32px!important;position:absolute;top:8px!important;right:8px!important;z-index:5}\n.vt-route-widget .vt-map-card-ring{display:none}\n.vt-route-widget .vt-visual-thumb,.vt-route-widget .vt-visual-point-hit,.vt-route-widget .vt-visual-label{cursor:pointer;touch-action:pan-y;pointer-events:all}\n@media(max-width:680px){\n  .vt-route-widget .vt-map-card{left:10px!important;right:10px!important;top:98px!important;width:auto!important;max-width:none!important}\n  .vt-route-widget .vt-map-control{height:38px;min-width:38px}\n  .vt-route-widget .vt-map-card-media{height:96px}\n}\n\n.vt-route-widget .vt-map-shell{grid-template-columns:minmax(0,1fr) minmax(238px,270px);grid-template-rows:minmax(0,1fr);height:var(--vt-map-height,620px);min-height:0!important}\n.vt-route-widget .vt-side{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;min-height:0!important;max-height:100%;padding:18px 16px;box-shadow:none;background:#fff;backdrop-filter:none;border:0;border-left:1px solid var(--vt-line);overflow:auto;overscroll-behavior:auto}\n.vt-route-widget .vt-route-list{min-height:0;overflow:auto;overscroll-behavior:auto}\n.vt-route-widget .vt-route-footer{position:static!important}\n.vt-route-widget .vt-cards-wrap{max-width:1120px;margin:0 auto 34px}\n.vt-route-widget .vt-cards{grid-auto-columns:220px;gap:16px;overscroll-behavior-x:contain;scroll-behavior:auto}\n.vt-route-widget .vt-card{min-height:0!important;gap:8px;grid-template-rows:auto auto minmax(min-content,1fr) auto}\n.vt-route-widget .vt-card--preset{grid-template-rows:auto auto minmax(min-content,1fr) auto auto}\n.vt-route-widget .vt-media{height:132px}\n.vt-route-widget .vt-card .vt-card-title{font-size:19px;max-width:none;line-height:1.14;overflow-wrap:anywhere}\n.vt-route-widget .vt-card .vt-card-desc{font-size:13px;max-width:none;line-height:1.35}\n.vt-route-widget .vt-card-route-action{display:block;width:100%;text-align:left;border:1px solid var(--vt-blue);background:#fff;color:var(--vt-blue);padding:9px 10px;font:600 12px/1.25 var(--vt-text);border-radius:3px;cursor:pointer;margin-bottom:10px}\n.vt-route-widget .vt-cards-toolbar{display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-bottom:8px;color:var(--vt-muted);font:13px/1.3 var(--vt-text)}\n.vt-route-widget .vt-cards-toolbar button{width:34px;height:34px;border:1px solid var(--vt-line);background:#fff;color:var(--vt-black);font-size:18px;cursor:pointer;border-radius:4px}\n.vt-route-widget .vt-cards-toolbar button:disabled{opacity:.35;cursor:default}\n@media(max-width:850px){\n.vt-route-widget .vt-map-shell{grid-template-columns:minmax(0,1fr);grid-template-rows:clamp(410px,56vh,490px) auto!important;height:auto!important;min-height:0!important}\n.vt-route-widget .vt-side{border-left:0;border-top:1px solid var(--vt-line);max-height:none;overflow:visible}\n}\n@media(max-width:680px){.vt-route-widget .vt-cards{grid-auto-columns:min(74vw,220px);gap:12px}.vt-route-widget .vt-map-shell{grid-template-rows:420px auto!important}.vt-route-widget .vt-map-card-body{display:block}.vt-route-widget .vt-map-card-footer{margin-top:8px;padding-top:8px}}\n\n.vt-route-widget .vt-map.is-admin-add .vt-map-pan-surface{cursor:crosshair!important}\n.vt-route-widget .vt-map-card-footer{padding-right:0!important}\n.vt-route-widget .vt-route-list{overscroll-behavior:auto!important}\n\n.vt-route-widget .vt-map-card{cursor:default}\n.vt-route-widget .vt-map-hud::before{content:none}\n@media (pointer:coarse){.vt-route-widget .vt-map-access-help span{font-size:0}.vt-route-widget .vt-map-access-help span::after{content:\"Два пальца — карта · один палец — прокрутка\";font-size:12px}}\n\n@font-face{font-family:\"VT Cygre\";src:local(\"Cygre\"),local(\"Cygre Regular\"),url(\"https://db.onlinewebfonts.com/t/3ed1693da2d7d3c28d28b79a8a1a6b0e.woff2\") format(\"woff2\");font-style:normal;font-weight:400;font-display:swap}\n@font-face{font-family:\"VT Cygre\";src:local(\"Cygre ExtraBold\"),local(\"Cygre Extra Bold\"),url(\"https://db.onlinewebfonts.com/t/1e49c6ca6f3921df2a72128b76217e48.woff2\") format(\"woff2\");font-style:normal;font-weight:800 900;font-display:swap}\n@font-face{font-family:\"VT JetBrains Mono\";src:url(\"https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono@5.2.8/cyrillic-500-normal.woff2\") format(\"woff2\");font-style:normal;font-weight:500;font-display:swap;unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}\n@font-face{font-family:\"VT JetBrains Mono\";src:url(\"https://cdn.jsdelivr.net/fontsource/fonts/jetbrains-mono@5.2.8/latin-500-normal.woff2\") format(\"woff2\");font-style:normal;font-weight:500;font-display:swap;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}.vt-route-widget{font-family:\"VT Cygre\",Arial,sans-serif!important;font-synthesis:none!important}\n\n.vt-route-widget .vt-title{margin-left:auto!important;margin-right:auto!important;max-width:980px!important;font-family:\"VT Cygre\",Arial,sans-serif!important;font-size:clamp(46px,5.15vw,76px)!important;line-height:.96!important;font-weight:400!important;font-style:normal!important;letter-spacing:-.045em!important;font-variation-settings:normal!important;font-synthesis:none!important;text-transform:uppercase!important;text-align:center!important;text-wrap:balance!important}\n@media(max-width:720px){.vt-route-widget .vt-title{margin-left:0!important;margin-right:0!important;font-size:44px!important;text-align:left!important}}\n@media(max-width:390px){.vt-route-widget .vt-title{font-size:40px!important}}\n\n.vt-route-widget .vt-visual-thumb{cursor:pointer;touch-action:pan-y}.vt-route-widget .vt-visual-thumb.is-user-dragging{cursor:grabbing}\n\n.vt-map-card-route-row[hidden] + .vt-map-card-links{margin-top:0}\n\n#vt-route-widget .vt-map,#vt-route-widget .vt-terrain-layer{background:#b1ccd3!important}\n#vt-route-widget .vt-visual-label{paint-order:stroke;stroke:#f8f6e8;stroke-width:3px;stroke-linejoin:round;fill:#253936!important}\n#vt-route-widget .vt-visual-leader{stroke:#3d514b!important;opacity:.65!important;stroke-width:1!important}\n#vt-route-widget .vt-visual-point{stroke:#233e37!important;fill:#f4efe4!important}\n";
    document.head.appendChild(style);
  }
  if(!previous)host.innerHTML="<section class=\"vt-route-widget\" id=\"vt-route-widget\" aria-labelledby=\"vt-route-title\">\n  <header class=\"vt-hero\">\n    <div class=\"vt-top\">\n      <div class=\"vt-hero-copy\">\n        <h1 class=\"vt-title\" id=\"vt-route-title\">Экскурсии на Камчатке</h1>\n        <h2 class=\"vt-lead\">Выберите места, которые хотите посетить. Постройте маршрут и посмотрите его на карте.</h2>\n      </div>\n    </div>\n\n    <div class=\"vt-controls\">\n      <div class=\"vt-search-action\" role=\"search\" aria-label=\"Поиск экскурсий и локаций на Камчатке\">\n        <label class=\"vt-search-label\" for=\"vt-location-search\">Поиск по локациям</label>\n        <div class=\"vt-search-combo\">\n          <div class=\"vt-search-field\">\n            <input class=\"vt-search\" id=\"vt-location-search\" name=\"kamchatka-location-search\" type=\"text\" inputmode=\"search\" autocomplete=\"off\" placeholder=\"Найти вулкан, бухту или источник\" data-search>\n            <button class=\"vt-search-clear\" type=\"button\" aria-label=\"Очистить поиск\" data-search-clear></button>\n          </div>\n          <button class=\"vt-btn\" type=\"button\" data-scroll-map>Посмотреть на карте <span class=\"vt-star\">✱</span></button>\n        </div>\n      </div>\n      <div class=\"vt-filters\" data-filters role=\"group\" aria-label=\"Фильтры экскурсий на Камчатке\"></div>\n    </div>\n  </header>\n\n  <section class=\"vt-cards-wrap\" aria-label=\"Экскурсии, маршруты и достопримечательности Камчатки\">\n    <div class=\"vt-cards-toolbar\"><span>Листайте карточки</span><button type=\"button\" data-cards-prev aria-label=\"Предыдущие карточки\">←</button><button type=\"button\" data-cards-next aria-label=\"Следующие карточки\">→</button></div><div class=\"vt-cards\" data-cards aria-live=\"polite\"></div>\n  </section>\n\n  <div class=\"vt-map-shell\" data-map-zone role=\"region\" aria-label=\"Интерактивная карта экскурсий на Камчатке\">\n    <div class=\"vt-map\" data-map-viewport>\n      <div class=\"vt-map-hud\">\n        <button class=\"vt-map-control\" type=\"button\" data-zoom-out aria-label=\"Уменьшить\">−</button>\n        <button class=\"vt-map-control\" type=\"button\" data-fit-map title=\"Показать всю карту\" aria-label=\"Сбросить вид\">↺</button>\n        <button class=\"vt-map-control\" type=\"button\" data-zoom-in aria-label=\"Увеличить\">+</button><div class=\"vt-map-access-help\" data-map-help aria-live=\"polite\"><span>Тяните фон · колесо — масштаб · вне карты — прокрутка.</span></div>\n      </div>\n\n      <div class=\"vt-map-stage\" data-map-stage>\n        \n        <svg class=\"vt-route-overlay\" data-route-svg width=\"880\" height=\"520\" viewBox=\"0 0 880 520\" xmlns=\"http://www.w3.org/2000/svg\"></svg>\n      </div>\n      <div class=\"vt-map-pan-surface\" data-pan-surface aria-hidden=\"true\"></div><svg class=\"vt-map-visual\" data-map-visual aria-hidden=\"true\"></svg>\n\n      <div class=\"vt-map-card\" data-hover aria-hidden=\"true\">\n        <div class=\"vt-map-card-media\" data-hover-img>Место для фото</div>\n        <div class=\"vt-map-card-body\">\n          <p class=\"vt-map-card-kicker\" data-hover-cat></p>\n          <h3 class=\"vt-map-card-title\" data-hover-title></h3>\n          <p class=\"vt-map-card-text\" data-hover-desc></p>\n          <div class=\"vt-map-card-footer\">\n<button type=\"button\" class=\"vt-card-route-action\" data-hover-route>Добавить в маршрут</button><div class=\"vt-map-card-links\">\n              <a class=\"vt-map-card-link vt-map-card-link--location\" data-hover-article href=\"#\" target=\"_blank\" rel=\"noopener\">О локации</a>\n              <a class=\"vt-map-card-link vt-map-card-link--excursion\" data-hover-excursion href=\"#\" target=\"_blank\" rel=\"noopener\">Посмотреть экскурсию</a>\n            </div>\n          </div>\n          <button class=\"vt-map-card-close\" type=\"button\" data-hover-close aria-label=\"Закрыть карточку\">×</button>\n          <div class=\"vt-map-card-ring\" aria-hidden=\"true\">\n            <svg viewBox=\"0 0 24 24\">\n              <circle class=\"vt-ring-track\" cx=\"12\" cy=\"12\" r=\"8\"></circle>\n              <circle class=\"vt-ring-bar\" cx=\"12\" cy=\"12\" r=\"8\"></circle>\n            </svg>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <aside class=\"vt-side\">\n      <div class=\"vt-side-head\"><h3 class=\"vt-side-title\">Ваш маршрут <span class=\"vt-star\">✱</span></h3><div class=\"vt-side-count\" data-route-count>00</div></div>\n      <ul class=\"vt-route-list\" data-route-list></ul>\n      <div class=\"vt-route-footer\">\n        <a class=\"vt-btn vt-route-submit\" data-route-submit href=\"#popup:messengers\">\n          <span class=\"vt-route-submit-text\">Отправьте свой маршрут и мы рассчитаем стоимость индивидуального тура</span><span class=\"vt-star\">✱</span>\n        </a>\n      </div>\n    </aside>\n  </div>\n</section>";
  if(!document.getElementById('vt-kamchatka-map-schema')){
    const schema=document.createElement('script');schema.type='application/ld+json';schema.id='vt-kamchatka-map-schema';
    schema.textContent="{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"CollectionPage\",\"@id\":\"#kamchatka-excursions\",\"name\":\"Экскурсии на Камчатке\",\"inLanguage\":\"ru-RU\",\"mainEntity\":{\"@id\":\"#kamchatka-excursions-list\"}},{\"@type\":\"ItemList\",\"@id\":\"#kamchatka-excursions-list\",\"numberOfItems\":10,\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"item\":{\"@type\":\"TouristTrip\",\"@id\":\"#kamchatka-route-real-kamchatka\",\"name\":\"Настоящая Камчатка\",\"description\":\"8 дней на краю света: вулканы, океан, термальные источники и главные природные впечатления Камчатки.\",\"image\":\"https://static.tildacdn.com/tild6662-3239-4039-b862-653064396230/eMdx_ZHpYjjjhczlh9H6.jpg\",\"duration\":\"P8D\",\"itinerary\":{\"@type\":\"ItemList\",\"numberOfItems\":4,\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-avacha\",\"name\":\"Авачинский вулкан\"}},{\"@type\":\"ListItem\",\"position\":2,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-halak\",\"name\":\"Халактырский пляж\"}},{\"@type\":\"ListItem\",\"position\":3,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-geyser\",\"name\":\"Долина гейзеров\"}},{\"@type\":\"ListItem\",\"position\":4,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-mayak\",\"name\":\"Мыс Маячный\"}}]}}},{\"@type\":\"ListItem\",\"position\":2,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-geyser\",\"name\":\"Долина гейзеров\",\"description\":\"Гейзеры, горячие источники и грязевые котлы в каньоне реки Гейзерной. Заповедную долину посещают с организованной экскурсией; перелёт зависит от погоды.\",\"image\":\"https://static.tildacdn.com/tila6662-3135-4965-a434-386166623034/01_VIS-01-hero_foto-.jpg\",\"url\":\"https://httt.pro/dolina-geyzerov-kamchatka\",\"keywords\":\"Гейзеры, Интересные места\"}},{\"@type\":\"ListItem\",\"position\":3,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-halak\",\"name\":\"Халактырский пляж\",\"description\":\"Длинная полоса чёрного вулканического песка на берегу Тихого океана. Сюда приезжают гулять у прибоя, смотреть на волны и заниматься серфингом.\",\"image\":\"https://static.tildacdn.com/tila3066-3135-4265-b835-633066646137/01_VIS-HERO-01_pober.jpg\",\"url\":\"https://httt.pro/khalaktyrsky_beach\",\"keywords\":\"Океан, Интересные места\"}},{\"@type\":\"ListItem\",\"position\":4,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-avacha\",\"name\":\"Авачинский вулкан\",\"description\":\"Действующий вулкан рядом с Петропавловском-Камчатским. На пути к вершине — шлак и камни, у кратера — фумаролы; восхождение требует выносливости.\",\"image\":\"https://static.tildacdn.com/tila6164-3839-4661-b235-343966366461/01_VIS-01_zhenschina.jpg\",\"url\":\"https://httt.pro/avachinskiy-vulkan\",\"keywords\":\"Вулканы, Горы\"}},{\"@type\":\"ListItem\",\"position\":5,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-mayak\",\"name\":\"Мыс Маячный\",\"description\":\"Маяк у входа в Авачинскую бухту, скалистое побережье и виды на Тихий океан. По дороге — Лагерные бухты и скалы Три Брата.\",\"image\":\"https://static.tildacdn.com/tila6562-3439-4637-a631-633235623531/01_V-HERO-01_foto-ai.jpg\",\"url\":\"https://httt.pro/mys_mayachnyy\",\"keywords\":\"Океан, Интересные места\"}},{\"@type\":\"ListItem\",\"position\":6,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-opasny\",\"name\":\"Каньон Опасный\",\"description\":\"Разноцветные стены из вулканических пород и водопад реки Вулканной у Мутновского вулкана. Каньон осматривают со смотровых площадок.\",\"image\":\"https://static.tildacdn.com/tila3233-3037-4331-b834-663137383032/01_V01-HERO-CANYON_g.jpg\",\"url\":\"https://httt.pro/opasny\",\"keywords\":\"Интересные места, Горы\"}},{\"@type\":\"ListItem\",\"position\":7,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-gorely\",\"name\":\"Вулкан Горелый\",\"description\":\"Кратерные озёра, застывшие лавовые потоки и каменистые склоны. Пеший подъём к кратерам позволяет рассмотреть вулканический массив с высоты.\",\"image\":\"https://static.tildacdn.com/tila3438-6339-4639-a433-356537323261/01_VIS-01_panoramnyy.jpg\",\"url\":\"https://httt.pro/gorely\",\"keywords\":\"Вулканы, Горы\"}},{\"@type\":\"ListItem\",\"position\":8,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-mishennaya\",\"name\":\"Мишенная сопка\",\"description\":\"Городская смотровая над Петропавловском-Камчатским. С вершины видны Авачинская бухта, порт и вулканы; подняться можно пешком или на машине.\",\"image\":\"https://static.tildacdn.com/tila3937-3739-4035-a637-626430323535/01_VIS-01_foto-ai.jpg\",\"url\":\"https://httt.pro/mishennaya\",\"keywords\":\"Интересные места, Горы\"}},{\"@type\":\"ListItem\",\"position\":9,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-mutnovsky\",\"name\":\"Мутновский вулкан\",\"description\":\"Ледник, серные отложения и парящие фумаролы в кратерной области. Здесь знакомятся с действующим вулканом и его геотермальными проявлениями.\",\"image\":\"https://static.tildacdn.com/tila6262-3635-4030-b030-656663376563/01_VIS-HERO-01_shiro.jpg\",\"url\":\"https://httt.pro/mutnovsky-volcano\",\"keywords\":\"Вулканы, Горы\"}},{\"@type\":\"ListItem\",\"position\":10,\"item\":{\"@type\":\"TouristAttraction\",\"@id\":\"#kamchatka-location-russkaya\",\"name\":\"Бухта Русская\",\"description\":\"Морское путешествие вдоль скалистого побережья к глубокой бухте. По пути наблюдают за птицами и морскими животными; встречи с ними зависят от удачи.\",\"image\":\"https://static.tildacdn.com/tila3464-3061-4461-a232-306131366236/01_VIS-01_morskoy-pe.jpg\",\"url\":\"https://httt.pro/bukhta-russkaya-kamchatka\",\"keywords\":\"Океан, Интересные места\"}}]}]}";
    document.head.appendChild(schema);
  }
  host.dataset.vtMapReady='1';
  // Terrain runtime and widget runtime are executed directly in the same scope.

/* BEGIN TERRAIN */
function vtCreateTerrain(viewport){
  const rawOutline=[[0.933062998,0.308490951],[0.953564194,0.308664704],[0.953645593,0.309039445],[0.953567357,0.309174418],[0.953738017,0.309418079],[0.95385515,0.309766626],[0.953796612,0.310080173],[0.953880134,0.310464008],[0.953558309,0.310748268],[0.953272903,0.310826999],[0.953010955,0.311357311],[0.952840292,0.311458593],[0.952523534,0.311371256],[0.952280338,0.311196279],[0.951711079,0.310349079],[0.951361869,0.310400479],[0.950756859,0.31065602],[0.950339957,0.310948465],[0.950239107,0.311143839],[0.950317081,0.311285634],[0.949903879,0.312163883],[0.949834402,0.31254276],[0.949469188,0.313289039],[0.949358189,0.314360758],[0.949488209,0.31524824],[0.949709086,0.315895749],[0.94993981,0.316100342],[0.950226934,0.316539338],[0.950297238,0.316803888],[0.950518853,0.317007853],[0.950521882,0.317104907],[0.95037589,0.317210068],[0.950474394,0.317497368],[0.949604381,0.31826904],[0.949461233,0.318522378],[0.949152127,0.318787517],[0.948970299,0.318721503],[0.948557111,0.318728631],[0.94802131,0.318880339],[0.947694939,0.318592869],[0.947654146,0.318358536],[0.947203303,0.31836741],[0.946711391,0.318539045],[0.945985214,0.319009176],[0.945129914,0.319919649],[0.944718749,0.320210018],[0.944494149,0.320565645],[0.944506852,0.320697543],[0.944182453,0.321525281],[0.944088027,0.322113259],[0.944161401,0.322614681],[0.944051958,0.322700242],[0.944408003,0.323073838],[0.944379851,0.323549923],[0.944274286,0.323645823],[0.944124212,0.323571814],[0.944082597,0.32374066],[0.94410611,0.323874173],[0.944185735,0.323824773],[0.94433817,0.323974333],[0.944242353,0.324167243],[0.944347043,0.324114713],[0.944463405,0.324256485],[0.944280369,0.324548363],[0.944514737,0.324425998],[0.944617232,0.324517217],[0.944543587,0.324659601],[0.944642001,0.324775753],[0.944618222,0.324933002],[0.944701638,0.325084585],[0.944634214,0.325298119],[0.944522332,0.325392953],[0.944358919,0.325354944],[0.943409922,0.3246428],[0.943288139,0.324663279],[0.9430514,0.324761845],[0.942756202,0.325139488],[0.942535302,0.325066852],[0.941742773,0.325451014],[0.941340774,0.325790233],[0.940926674,0.326328945],[0.940841698,0.326364831],[0.940717163,0.326276494],[0.940689303,0.326383295],[0.940774782,0.326468185],[0.940563184,0.326661018],[0.940454685,0.32687097],[0.940316905,0.326896675],[0.940629344,0.327128676],[0.940601948,0.32729166],[0.94040952,0.327565064],[0.940296965,0.327601139],[0.940226126,0.327552167],[0.940166649,0.327612674],[0.940414433,0.327787539],[0.940436337,0.32791444],[0.940359795,0.328048932],[0.940437673,0.32813303],[0.940326088,0.328267608],[0.940530693,0.328421231],[0.940559701,0.328589903],[0.940420205,0.328717255],[0.940533267,0.32887815],[0.940335625,0.329177571],[0.940251654,0.329171134],[0.940039959,0.329372472],[0.940125082,0.329539846],[0.940021907,0.329729549],[0.939935477,0.329817661],[0.939820102,0.329780241],[0.939799959,0.329864299],[0.939884887,0.330010221],[0.939767997,0.330171831],[0.939736196,0.33048587],[0.939338654,0.330963239],[0.939264957,0.331179448],[0.939024424,0.331321262],[0.938715718,0.33198359],[0.938250239,0.332401976],[0.938077953,0.332391149],[0.937730581,0.332583866],[0.937560195,0.332831894],[0.937512267,0.333176951],[0.937381121,0.333299966],[0.937162056,0.333311575],[0.93684907,0.333843735],[0.936491117,0.334150435],[0.936395974,0.33416656],[0.93593915,0.334670987],[0.935791635,0.334750258],[0.935194578,0.335456348],[0.935070882,0.335300418],[0.935363102,0.334868781],[0.935371991,0.334493053],[0.935197919,0.334375478],[0.935231007,0.333909014],[0.935098884,0.333731575],[0.934982279,0.333721656],[0.934809706,0.333573028],[0.934734819,0.333383301],[0.934712314,0.332923273],[0.93459344,0.332465551],[0.934642364,0.330487586],[0.93454476,0.329688118],[0.934380044,0.328796627],[0.934157879,0.328100974],[0.934156217,0.327868225],[0.934088412,0.327750747],[0.934125591,0.327615096],[0.933993202,0.327471662],[0.933874905,0.32715063],[0.933904432,0.327000652],[0.933773145,0.326899437],[0.933649021,0.326449919],[0.933190587,0.322476843],[0.93276464,0.320241994],[0.932796531,0.320137826],[0.932719459,0.32005325],[0.93251146,0.319047068],[0.932015162,0.315383647],[0.932007726,0.314479523],[0.932235343,0.312958902],[0.93226714,0.311581884],[0.932438446,0.311005215],[0.932540184,0.310884923],[0.932509134,0.310717017],[0.933062998,0.308490951]],top=(1-Math.asinh(Math.tan(56.05*Math.PI/180))/Math.PI)/2,bottom=(1-Math.asinh(Math.tan(50.80*Math.PI/180))/Math.PI)/2;
  function cut(poly,line,above){const result=[];for(let i=0;i<poly.length;i++){const a=poly[(i+poly.length-1)%poly.length],b=poly[i],insideA=above?a[1]>=line:a[1]<=line,insideB=above?b[1]>=line:b[1]<=line;if(insideA!==insideB){const t=(line-a[1])/(b[1]-a[1]);result.push([a[0]+t*(b[0]-a[0]),line])}if(insideB)result.push(b)}return result}
  const outline=cut(cut(rawOutline,top,true),bottom,false);
  const anchorTop=(1-Math.asinh(Math.tan(53.65*Math.PI/180))/Math.PI)/2,units=480/(bottom-anchorTop),ox=(157.8+180)/360-440/units,oy=anchorTop-20/units;
  const bx=outline.map(p=>(p[0]-ox)*units),by=outline.map(p=>(p[1]-oy)*units);
  const bounds={x:Math.min(...bx),y:(top-oy)*units,width:Math.max(...bx)-Math.min(...bx),height:(bottom-top)*units};
  function layout(){const root=viewport.closest('.vt-route-widget,.vt-location-hub'),panel=root?.querySelector('.vt-sector-panel'),side=root?.querySelector('.vt-side'),sideAbsolute=side&&getComputedStyle(side).position==='absolute',left=panel&&getComputedStyle(panel).position==='absolute'?panel.offsetWidth+22:0,right=sideAbsolute&&window.innerWidth>1040?side.offsetWidth+22:0,reserveBottom=sideAbsolute&&window.innerWidth<=1040?side.offsetHeight+12:0;return{left,top:0,width:Math.max(100,viewport.clientWidth-left-right),height:Math.max(160,viewport.clientHeight-reserveBottom),padding:16}}
  function fitView(){const r=layout(),scale=Math.min((r.width-2*r.padding)/bounds.width,(r.height-2*r.padding)/bounds.height);return{scale,x:r.left+r.width/2-(bounds.x+bounds.width/2)*scale,y:r.top+r.padding-bounds.y*scale}}
  function panBounds(scale){const r=layout(),w=bounds.width*scale,h=bounds.height*scale,centerX=r.left+(r.width-w)/2-bounds.x*scale,topY=r.top+r.padding-bounds.y*scale;return{minX:w<=r.width-2*r.padding?centerX:r.left+r.width-r.padding-(bounds.x+bounds.width)*scale,maxX:w<=r.width-2*r.padding?centerX:r.left+r.padding-bounds.x*scale,minY:h<=r.height-2*r.padding?topY:r.top+r.height-r.padding-(bounds.y+bounds.height)*scale,maxY:topY}}
  const layer=document.createElement('canvas');layer.className='vt-terrain-layer';layer.setAttribute('aria-hidden','true');viewport.prepend(layer);viewport.classList.add('has-terrain');
  const credit=document.createElement('details');credit.className='vt-terrain-credit';credit.innerHTML='<summary aria-label="Источники карты">©</summary><div><a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Terrain Tiles</a> · SRTM / USGS · Mapzen<br>Coast: Copernicus WorldDEM-90 © DLR / Airbus, EU / ESA</div>';viewport.append(credit);
  ['pointerdown','mousedown','touchstart','wheel'].forEach(name=>credit.addEventListener(name,e=>e.stopPropagation(),{passive:true}));
  const retry=document.createElement('button');retry.type='button';retry.className='vt-terrain-retry';retry.setAttribute('aria-label','Повторить загрузку карты');retry.textContent='↻';retry.hidden=true;viewport.append(retry);
  const cache=new Map(),levels=new Set();let visibleKeys=new Set();let view=null,raf=0,timer=0,requests=0,errors=0,activeLevel=0;
  function queue(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;paint(false)})}
  function prune(){if(cache.size<=96)return;for(const [key,tile]of cache){if(cache.size<=96)break;if(tile.state!=='loading'&&!visibleKeys.has(key))cache.delete(key)}}
  function request(z,x,y){const key=z+'/'+x+'/'+y;if(cache.has(key))return cache.get(key);const tile={z,x,y,state:'loading',canvas:null};cache.set(key,tile);requests++;viewport.dataset.sourceRequests=String(requests);
    (async()=>{const response=await fetch('https://s3.amazonaws.com/elevation-tiles-prod/terrarium/'+key+'.png',{mode:'cors',credentials:'omit'});if(!response.ok)throw Error('DEM '+response.status);const bitmap=await createImageBitmap(await response.blob());const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(bitmap,0,0);bitmap.close();const rgba=ctx.getImageData(0,0,256,256).data,h=new Float32Array(65536);for(let i=0;i<h.length;i++)h[i]=rgba[i*4]*256+rgba[i*4+1]+rgba[i*4+2]/256-32768;
      const image=ctx.createImageData(256,256),data=image.data,world=256*2**z;const palette=[[0,134,157,120],[400,155,169,130],[900,179,174,132],[1600,180,158,120],[2300,193,184,158],[3000,224,225,216],[4400,249,249,242]];
      function tint(height,shade,fade,data,k){let j=0;while(j<palette.length-2&&height>palette[j+1][0])j++;const a=palette[j],b=palette[j+1],f=Math.min(1,Math.max(0,(height-a[0])/(b[0]-a[0]))),light=1+Math.max(-.37,Math.min(.22,(shade-.70710678)*.64))*fade;for(let ch=0;ch<3;ch++)data[k+ch]=Math.min(255,Math.max(0,(a[ch+1]+(b[ch+1]-a[ch+1])*f)*light));data[k+3]=255}
      for(let row=0;row<256;row++){const latitude=Math.atan(Math.sinh(Math.PI*(1-2*(y*256+row+.5)/world))),lat=latitude*180/Math.PI,metres=40075016.686*Math.cos(latitude)/world,fade=Math.max(0,Math.min(1,(56.05-lat)/.18)),yn=Math.max(0,row-1),ys=Math.min(255,row+1);
        for(let col=0;col<256;col++){const i=row*256+col,k=i*4;if(h[i]<=.5||lat<50.80||lat>56.05){data[k]=177;data[k+1]=204;data[k+2]=211;data[k+3]=255;continue}const xw=Math.max(0,col-1),xe=Math.min(255,col+1),w=h[row*256+xw],e=h[row*256+xe],n=h[yn*256+col],s=h[ys*256+col],dx=(e-w)/((xe-xw)*metres),dy=(s-n)/((ys-yn)*metres),shade=(dx*.5+dy*.5+.70710678)/Math.sqrt(1+dx*dx+dy*dy);tint(h[i],shade,fade,data,k)}
      }
      ctx.putImageData(image,0,0);ctx.save();ctx.globalCompositeOperation='destination-in';ctx.beginPath();outline.forEach((p,i)=>{const px=p[0]*world-x*256,py=p[1]*world-y*256;if(i)ctx.lineTo(px,py);else ctx.moveTo(px,py)});ctx.closePath();ctx.fill();ctx.restore();tile.canvas=canvas;tile.state='ready';levels.add(z);viewport.dataset.loadedLevels=[...levels].sort((a,b)=>a-b).join(',');prune();queue();
    })().catch(()=>{tile.state='error';errors++;viewport.dataset.terrainErrors=String(errors);retry.hidden=false;queue()});return tile;
  }
  function paint(load){if(!view)return;const {scale,x,y,width,height}=view,dpr=Math.min(2,window.devicePixelRatio||1),size=units*scale,z=Math.max(6,Math.min(14,Math.ceil(Math.log2(size/256)))),n=2**z;activeLevel=z;
    if(layer.width!==Math.round(width*dpr)||layer.height!==Math.round(height*dpr)){layer.width=Math.round(width*dpr);layer.height=Math.round(height*dpr)}
    const ctx=layer.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#b1ccd3';ctx.fillRect(0,0,width,height);ctx.beginPath();outline.forEach((p,i)=>{const xx=x+(p[0]-ox)*size,yy=y+(p[1]-oy)*size;if(i)ctx.lineTo(xx,yy);else ctx.moveTo(xx,yy)});ctx.closePath();ctx.fillStyle='#a7b493';ctx.fill();ctx.strokeStyle='rgba(62,95,89,.5)';ctx.lineWidth=1;ctx.stroke();
    const draw=tile=>{if(!tile.canvas)return;const side=size/2**tile.z,px=x+(tile.x/2**tile.z-ox)*size,py=y+(tile.y/2**tile.z-oy)*size;if(px+side<0||py+side<0||px>width||py>height)return;ctx.drawImage(tile.canvas,px,py,side+.5,side+.5)};
    [...cache.values()].filter(t=>t.state==='ready'&&t.z!==z).sort((a,b)=>a.z-b.z).forEach(draw);
    const xmin=Math.max(0,Math.floor((ox-x/size)*n)),xmax=Math.min(n-1,Math.floor((ox+(width-x)/size)*n)),ymin=Math.max(0,Math.floor((oy-y/size)*n)),ymax=Math.min(n-1,Math.floor((oy+(height-y)/size)*n));let missing=0;visibleKeys=new Set();
    const mx0=Math.min(...outline.map(p=>p[0])),mx1=Math.max(...outline.map(p=>p[0]));
    for(let ty=ymin;ty<=ymax;ty++)for(let tx=xmin;tx<=xmax;tx++){if((tx+1)/n<mx0||tx/n>mx1||(ty+1)/n<top||ty/n>bottom)continue;const key=z+'/'+tx+'/'+ty;visibleKeys.add(key);const tile=load?request(z,tx,ty):cache.get(key);if(tile?.state==='ready')draw(tile);else missing++}
    viewport.dataset.terrainReady=String(missing===0);viewport.dataset.terrainLoading=String(missing>0);viewport.dataset.detailLevel=String(z);viewport.dataset.mapScale=scale.toFixed(5);viewport.dataset.mapOffset=x.toFixed(2)+','+y.toFixed(2);viewport.dataset.terrainNorth='56.05';viewport.dataset.terrainTop=(y+bounds.y*scale).toFixed(2);viewport.dataset.terrainBottom=(y+(bounds.y+bounds.height)*scale).toFixed(2);viewport.dataset.terrainWest=(x+bounds.x*scale).toFixed(2);viewport.dataset.terrainEast=(x+(bounds.x+bounds.width)*scale).toFixed(2);
  }
  retry.addEventListener('click',e=>{e.stopPropagation();for(const [key,tile]of cache)if(tile.state==='error')cache.delete(key);errors=0;viewport.dataset.terrainErrors='0';retry.hidden=true;paint(true)});
  return{bounds,fitView,panBounds,maxScale:256*2**14/units,setView(scale,pos,width,height){view={scale,x:pos.x,y:pos.y,width,height};queue();clearTimeout(timer);timer=setTimeout(()=>paint(true),90)}};
}

/* END TERRAIN */
/* BEGIN WIDGET */

document.addEventListener('error', function(event) {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  const media = image.closest('.vt-route-widget .vt-media');
  if (!media) return;
  media.classList.add('is-image-missing');
}, true);

(function(){
const WORLD_W=880, WORLD_H=520;
const VISUAL={"thumbSize":36,"thumbRadius":8,"pointRadius":5.8,"coreRadius":2.3,"mobileThumbSize":26,"mobileNoteScale":0.62,"mobileMaxDistance":70};
const ROUTE_CONFIG={"url":"#popup:messengers","utmSource":"route_map","utmMedium":"interactive_widget","utmCampaign":"individual_tour"};
const LOCATIONS=[{"id":"geyser","title":"Долина гейзеров","mapLabel":"Долина гейзеров","cat":"Гейзеры","tags":["Гейзеры","Интересные места"],"desc":"Гейзеры, горячие источники и грязевые котлы в каньоне реки Гейзерной. Заповедную долину посещают с организованной экскурсией; перелёт зависит от погоды.","days":1,"x":703.52,"y":-150.09,"img":"https://static.tildacdn.com/tila6662-3135-4965-a434-386166623034/01_VIS-01-hero_foto-.jpg","imgAlt":"Долина гейзеров на Камчатке","gallery":["https://static.tildacdn.com/tila6662-3135-4965-a434-386166623034/01_VIS-01-hero_foto-.jpg","https://static.tildacdn.com/tila3265-6361-4638-a165-373037393434/03_VIS-03-geyser-jet.jpg","https://static.tildacdn.com/tila3731-6565-4432-a133-376532626364/05_VIS-05-mineral-co.jpg","https://static.tildacdn.com/tila3233-6337-4139-b739-346335393565/06_VIS-06-canyon-slo.jpg"],"thumb":"https://static.tildacdn.com/tila6662-3135-4965-a434-386166623034/01_VIS-01-hero_foto-.jpg","thumbSize":36,"article":"https://httt.pro/dolina-geyzerov-kamchatka","excursion":"#","noteDx":176.2,"noteDy":35.8},{"id":"halak","title":"Халактырский пляж","mapLabel":"Халактырский пляж","cat":"Океан","tags":["Океан","Интересные места"],"desc":"Длинная полоса чёрного вулканического песка на берегу Тихого океана. Сюда приезжают гулять у прибоя, смотреть на волны и заниматься серфингом.","days":1,"x":545.86,"y":139.07,"img":"https://static.tildacdn.com/tila3066-3135-4265-b835-633066646137/01_VIS-HERO-01_pober.jpg","imgAlt":"Халактырский пляж на Камчатке","gallery":["https://static.tildacdn.com/tila3066-3135-4265-b835-633066646137/01_VIS-HERO-01_pober.jpg","https://static.tildacdn.com/tila6237-6439-4835-a166-326338666565/02_VIS-SAND-01_pribo.jpg","https://static.tildacdn.com/tila3031-3263-4363-b939-643362366334/04_VIS-SAND-03_peyza.jpg","https://static.tildacdn.com/tila3338-3336-4133-b062-306231623939/06_VIS-SURF-01_dvoe-.jpg"],"thumb":"https://static.tildacdn.com/tila3066-3135-4265-b835-633066646137/01_VIS-HERO-01_pober.jpg","thumbSize":36,"article":"https://httt.pro/khalaktyrsky_beach","excursion":"#","noteDx":249.6,"noteDy":-41.6},{"id":"avacha","title":"Авачинский вулкан","mapLabel":"Авачинский вулкан","cat":"Вулкан","tags":["Вулканы","Горы"],"desc":"Действующий вулкан рядом с Петропавловском-Камчатским. На пути к вершине — шлак и камни, у кратера — фумаролы; восхождение требует выносливости.","days":1,"x":533.33,"y":79.96,"img":"https://static.tildacdn.com/tila6164-3839-4661-b235-343966366461/01_VIS-01_zhenschina.jpg","imgAlt":"Авачинский вулкан на Камчатке","gallery":["https://static.tildacdn.com/tila6164-3839-4661-b235-343966366461/01_VIS-01_zhenschina.jpg","https://static.tildacdn.com/tila6366-3532-4437-b933-613462663964/02_VIS-02_gruppa-tur.jpg","https://static.tildacdn.com/tila6233-3830-4362-b363-303935663839/04_VIS-04_turist-sto.jpg","https://static.tildacdn.com/tila3961-6334-4966-a333-346230356334/07_VIS-08_kamenistay.jpg"],"thumb":"https://static.tildacdn.com/tila6164-3839-4661-b235-343966366461/01_VIS-01_zhenschina.jpg","thumbSize":36,"article":"https://httt.pro/avachinskiy-vulkan","excursion":"#","noteDx":92.3,"noteDy":-61.8},{"id":"mayak","title":"Мыс Маячный","mapLabel":"Мыс Маячный","cat":"Океан","tags":["Океан","Интересные места"],"desc":"Маяк у входа в Авачинскую бухту, скалистое побережье и виды на Тихий океан. По дороге — Лагерные бухты и скалы Три Брата.","days":1,"x":532.76,"y":154.29,"img":"https://static.tildacdn.com/tila6562-3439-4637-a631-633235623531/01_V-HERO-01_foto-ai.jpg","imgAlt":"Мыс Маячный на Камчатке","gallery":["https://static.tildacdn.com/tila6562-3439-4637-a631-633235623531/01_V-HERO-01_foto-ai.jpg","https://static.tildacdn.com/tila3366-3665-4661-a132-376239643631/03_V-ROUTE-02_foto-a.jpg","https://static.tildacdn.com/tila3161-3864-4536-b030-353230393933/04_V-ROUTE-03_krupny.jpg"],"thumb":"https://static.tildacdn.com/tila6562-3439-4637-a631-633235623531/01_V-HERO-01_foto-ai.jpg","thumbSize":36,"article":"https://httt.pro/mys_mayachnyy","excursion":"#","noteDx":104.7,"noteDy":12.3},{"id":"opasny","title":"Каньон Опасный","mapLabel":"Каньон Опасный","cat":"Интересные места","tags":["Интересные места","Горы"],"desc":"Разноцветные стены из вулканических пород и водопад реки Вулканной у Мутновского вулкана. Каньон осматривают со смотровых площадок.","days":1,"x":474.66,"y":217.88,"img":"https://static.tildacdn.com/tila3233-3037-4331-b834-663137383032/01_V01-HERO-CANYON_g.jpg","imgAlt":"Каньон Опасный на Камчатке","gallery":["https://static.tildacdn.com/tila3233-3037-4331-b834-663137383032/01_V01-HERO-CANYON_g.jpg","https://static.tildacdn.com/tila6361-6434-4735-b634-383237643066/02_V02-COLOR-LAYERS_.jpg","https://static.tildacdn.com/tila3732-6632-4362-b165-643336303363/03_V03-SLAG-UNDER-LA.jpg","https://static.tildacdn.com/tila3162-3861-4364-b264-643964623837/04_V04-GORGE-FROM-RI.jpg"],"thumb":"https://static.tildacdn.com/tila3233-3037-4331-b834-663137383032/01_V01-HERO-CANYON_g.jpg","thumbSize":36,"article":"https://httt.pro/opasny","excursion":"#","noteDx":-19.5,"noteDy":-117.7},{"id":"gorely","title":"Вулкан Горелый","mapLabel":"Вулкан Горелый","cat":"Вулкан","tags":["Вулканы","Горы"],"desc":"Кратерные озёра, застывшие лавовые потоки и каменистые склоны. Пеший подъём к кратерам позволяет рассмотреть вулканический массив с высоты.","days":1,"x":463.75,"y":207.48,"img":"https://static.tildacdn.com/tila3438-6339-4639-a433-356537323261/01_VIS-01_panoramnyy.jpg","imgAlt":"Вулкан Горелый на Камчатке","gallery":["https://static.tildacdn.com/tila3438-6339-4639-a433-356537323261/01_VIS-01_panoramnyy.jpg","https://static.tildacdn.com/tila6562-6132-4263-b232-383861343336/02_VIS-02_vid-na-kra.jpg","https://static.tildacdn.com/tila6134-3661-4262-b935-373931613062/03_VIS-03_vid-s-kray.jpg","https://static.tildacdn.com/tila6666-3862-4562-b032-356237656465/04_VIS-04_vulkaniche.jpg"],"thumb":"https://static.tildacdn.com/tila3438-6339-4639-a433-356537323261/01_VIS-01_panoramnyy.jpg","thumbSize":36,"article":"https://httt.pro/gorely","excursion":"#","noteDx":-191.8,"noteDy":-92.3},{"id":"mishennaya","title":"Мишенная сопка","mapLabel":"Мишенная сопка","cat":"Интересные места","tags":["Интересные места","Горы"],"desc":"Городская смотровая над Петропавловском-Камчатским. С вершины видны Авачинская бухта, порт и вулканы; подняться можно пешком или на машине.","days":1,"x":524.58,"y":131.45,"img":"https://static.tildacdn.com/tila3937-3739-4035-a637-626430323535/01_VIS-01_foto-ai.jpg","imgAlt":"Мишенная сопка на Камчатке","gallery":["https://static.tildacdn.com/tila3937-3739-4035-a637-626430323535/01_VIS-01_foto-ai.jpg","https://static.tildacdn.com/tila3435-6231-4631-b238-323339653563/02_VIS-02_foto-ai.jpg","https://static.tildacdn.com/tila3066-3530-4536-b434-306339303834/05_VIS-05_foto-ai.jpg","https://static.tildacdn.com/tila3166-3532-4830-b264-333030336335/06_VIS-06_foto-ai.jpg"],"thumb":"https://static.tildacdn.com/tila3937-3739-4035-a637-626430323535/01_VIS-01_foto-ai.jpg","thumbSize":36,"article":"https://httt.pro/mishennaya","excursion":"#","noteDx":164.5,"noteDy":-67},{"id":"mutnovsky","title":"Мутновский вулкан","mapLabel":"Мутновский вулкан","cat":"Вулкан","tags":["Вулканы","Горы"],"desc":"Ледник, серные отложения и парящие фумаролы в кратерной области. Здесь знакомятся с действующим вулканом и его геотермальными проявлениями.","days":1,"x":481.11,"y":226.83,"img":"https://static.tildacdn.com/tila6262-3635-4030-b030-656663376563/01_VIS-HERO-01_shiro.jpg","imgAlt":"Мутновский вулкан на Камчатке","gallery":["https://static.tildacdn.com/tila6262-3635-4030-b030-656663376563/01_VIS-HERO-01_shiro.jpg","https://static.tildacdn.com/tila6666-3439-4162-b239-613966613736/02_VIS-CRATER-WIDE_f.jpg","https://static.tildacdn.com/tila6634-6430-4334-b066-636230343937/04_VIS-CRATER-MUDPOT.jpg","https://static.tildacdn.com/tila3730-3566-4864-b839-356334393437/05_VIS-ICE-HEAT_pano.jpg"],"thumb":"https://static.tildacdn.com/tila6262-3635-4030-b030-656663376563/01_VIS-HERO-01_shiro.jpg","thumbSize":36,"article":"https://httt.pro/mutnovsky-volcano","excursion":"#","noteDx":289.2,"noteDy":33.1},{"id":"russkaya","title":"Бухта Русская","mapLabel":"Бухта Русская","cat":"Океан","tags":["Океан","Интересные места"],"desc":"Морское путешествие вдоль скалистого побережья к глубокой бухте. По пути наблюдают за птицами и морскими животными; встречи с ними зависят от удачи.","days":1,"x":508.18,"y":230.62,"img":"https://static.tildacdn.com/tila3464-3061-4461-a232-306131366236/01_VIS-01_morskoy-pe.jpg","imgAlt":"Бухта Русская на Камчатке","gallery":["https://static.tildacdn.com/tila3464-3061-4461-a232-306131366236/01_VIS-01_morskoy-pe.jpg","https://static.tildacdn.com/tila3036-3031-4338-b335-626162626230/03_VIS-03_turistiche.jpg","https://static.tildacdn.com/tila3737-3031-4834-b964-356631303436/04_VIS-04_kater-na-f.jpg","https://static.tildacdn.com/tila3730-3335-4339-b133-346161616465/05_VIS-05_vid-sverhu.jpg"],"thumb":"https://static.tildacdn.com/tila3464-3061-4461-a232-306131366236/01_VIS-01_morskoy-pe.jpg","thumbSize":36,"article":"https://httt.pro/bukhta-russkaya-kamchatka","excursion":"#","noteDx":137.2,"noteDy":110.5}];
const FILTERS=["Все","Готовые маршруты","Гейзеры","Интересные места","Океан","Вулканы","Горы"];
const PRESET_ROUTES=[{"id":"real-kamchatka","title":"Настоящая Камчатка","badge":"Готовый маршрут","desc":"8 дней на краю света: вулканы, океан, термальные источники и главные природные впечатления Камчатки.","days":8,"img":"https://static.tildacdn.com/tild6662-3239-4039-b862-653064396230/eMdx_ZHpYjjjhczlh9H6.jpg","link":"#","locationIds":["avacha","halak","geyser","mayak"]}];
const root=document.getElementById('vt-route-widget');
const q=s=>root.querySelector(s), qa=s=>Array.from(root.querySelectorAll(s));
const el={
  map:q('[data-map-viewport]'), stage:q('[data-map-stage]'), visual:q('[data-map-visual]'), route:q('[data-route-svg]'),
  cards:q('[data-cards]'), filters:q('[data-filters]'), search:q('[data-search]'), searchClear:q('[data-search-clear]'), list:q('[data-route-list]'), routeSubmit:q('[data-route-submit]'),
  hover:q('[data-hover]'), hoverImg:q('[data-hover-img]'), hoverCat:q('[data-hover-cat]'), hoverTitle:q('[data-hover-title]'), hoverDesc:q('[data-hover-desc]'), hoverArticle:q('[data-hover-article]'), hoverExcursion:q('[data-hover-excursion]'), hoverClose:q('[data-hover-close]')
};
let selected=[];
let filter='Все', searchText='';
let scale=1,minScale=.2,maxScale=3,pos={x:0,y:0},dragging=false,dragStart={x:0,y:0};
let markers=[],labels=[],markerById=new Map(),visualById=new Map(),visualRoute=null;
let previewTimer=null,lockTimer=null,hideTimer=null,hoverGalleryTimer=null,hoverGalleryIndex=0,hoverGallerySources=[],hoverLocked=false,hoverOverCard=false,touchPreviewMarkerId=null,touchStillDown=false,ignoreMouseUntil=0,touchMode=null,startDist=0,startScale=1,panStartWorld={x:0,y:0},suppressClickUntil=0;

const byId=id=>LOCATIONS.find(x=>x.id===id);
const isSelected=id=>selected.includes(id);
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const vtTerrain=true?vtCreateTerrain(el.map):null;
const dayLabel=n=>{
  const value=Math.abs(Number(n)||0);
  const mod100=value%100;
  const mod10=value%10;
  if(mod100>=11&&mod100<=14)return value+' дней';
  if(mod10===1)return value+' день';
  if(mod10>=2&&mod10<=4)return value+' дня';
  return value+' дней';
};
function visibleLocations(){
  const s=searchText.trim().toLowerCase();
  if(s)return LOCATIONS.filter(l=>(l.title+' '+l.cat+' '+l.desc+' '+l.tags.join(' ')).toLowerCase().includes(s));
  if(filter==='Готовые маршруты')return [];
  return LOCATIONS.filter(l=>filter==='Все'||l.tags.includes(filter));
}
function visiblePresetRoutes(){
  const s=searchText.trim().toLowerCase();
  if(s)return PRESET_ROUTES.filter(r=>(r.title+' '+(r.badge||'')+' '+(r.desc||'')).toLowerCase().includes(s));
  if(filter!=='Все'&&filter!=='Готовые маршруты')return [];
  return PRESET_ROUTES;
}
function presetIsApplied(route){const ids=(route.locationIds||[]).filter(id=>byId(id));return ids.length===selected.length&&ids.every((id,i)=>selected[i]===id);}
function shortPresetDescription(value){const text=String(value||'').trim();return text.length>96?text.slice(0,93).trimEnd()+'…':text;}
function applyPresetRoute(route){
  const ids=(route.locationIds||[]).filter(id=>byId(id));
  const shouldClear=presetIsApplied(route);
  selected.splice(0,selected.length,...(shouldClear?[]:ids));
  filter='Все';
  buildMarkers();
  drawRoute();
  renderFilters();
  renderCards();
  renderRouteList();
  emitRouteSelection();
}
function formatLabel(s){const t=String(s||'').trim();return t.length>28?t.slice(0,28).trimEnd()+'…':t;}
const SVG_NS='http://www.w3.org/2000/svg';
function makeSvg(name,attrs={}){const node=document.createElementNS(SVG_NS,name);Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,String(v)));return node;}
function crisp(v){const dpr=window.devicePixelRatio||1;return Math.round(v*dpr)/dpr;}
function splitVisualTitle(title){
  const words=String(title||'').trim().toUpperCase().split(/\s+/).filter(Boolean);
  const lines=[];let current='';
  words.forEach(word=>{const next=current?current+' '+word:word;if(next.length<=20||!current)current=next;else{lines.push(current);current=word;}});
  if(current)lines.push(current);
  return lines.slice(0,2);
}
function safeMapRight(){
  const side=q('.vt-side');
  return side&&getComputedStyle(side).position==='absolute'?Math.max(220,side.offsetLeft-12):el.map.clientWidth-12;
}
function visualSide(pointX){
  const right=safeMapRight();
  if(pointX<185)return 'right';
  if(pointX>right-185)return 'left';
  return pointX>right*.54?'left':'right';
}
function bindVisualHoverTarget(target,loc){target.addEventListener('mouseenter',()=>{focusLocation(loc.id,true)});target.addEventListener('mouseleave',()=>{if(el.hover.dataset.id!==loc.id||!el.hover.classList.contains('is-visible'))focusLocation(loc.id,false)})}
function bindVisualRouteToggle(target,loc){target.addEventListener('click',e=>{if(Date.now()<suppressClickUntil)return;e.preventDefault();e.stopPropagation();showDesktopPreview(loc,target);scrollCard(loc.id)})}
function buildVisualOverlay(){
  el.visual.innerHTML='';
  visualById.clear();
  labels=[];

  const defs=makeSvg('defs');
  el.visual.appendChild(defs);
  visualRoute=makeSvg('path',{class:'vt-visual-route'});
  el.visual.appendChild(visualRoute);

  LOCATIONS.forEach((loc,index)=>{
    const size=clamp(Number(loc.thumbSize)||Number(VISUAL.thumbSize)||36,20,80);
    const radius=Math.min(Number(VISUAL.thumbRadius)||8,size/2);
    const clipId='vt-thumb-clip-'+index;
    const clip=makeSvg('clipPath',{id:clipId});
    clip.appendChild(makeSvg('rect',{x:0,y:0,width:size,height:size,rx:radius,ry:radius}));
    defs.appendChild(clip);

    const group=makeSvg('g',{class:'vt-visual-location'+(isSelected(loc.id)?' is-route-selected':''),'data-id':loc.id});
    const leader=makeSvg('line',{class:'vt-visual-leader'});
    const pointHit=makeSvg('circle',{class:'vt-visual-point-hit',r:8,'data-id':loc.id,'data-role':'point'});
    const pointSelection=makeSvg('circle',{class:'vt-visual-point-selection',r:(Number(VISUAL.pointRadius)||5.8)+4.2});
    const point=makeSvg('circle',{class:'vt-visual-point',r:Number(VISUAL.pointRadius)||5.8,'data-id':loc.id,'data-role':'point'});
    const core=makeSvg('circle',{class:'vt-visual-core',r:Number(VISUAL.coreRadius)||2.3,'data-id':loc.id,'data-role':'point'});
    const thumbGroup=makeSvg('g',{class:'vt-visual-thumb','data-id':loc.id,'data-role':'note'});
    thumbGroup.appendChild(makeSvg('rect',{class:'vt-visual-thumb-selection',x:-3,y:-3,width:size+6,height:size+6,rx:radius+3,ry:radius+3}));
    thumbGroup.appendChild(makeSvg('rect',{class:'vt-visual-thumb-frame',x:0,y:0,width:size,height:size,rx:radius,ry:radius}));
    const image=makeSvg('image',{x:0,y:0,width:size,height:size,preserveAspectRatio:'xMidYMid slice','clip-path':`url(#${clipId})`});
    image.setAttribute('href',loc.thumb||loc.thumbnail||loc.img||'');
    thumbGroup.appendChild(image);
    thumbGroup.appendChild(makeSvg('rect',{x:0,y:0,width:size,height:size,rx:radius,ry:radius,fill:'none',stroke:'rgba(255,255,255,.48)','stroke-width':1}));

    [pointHit,thumbGroup].forEach(target=>{bindVisualHoverTarget(target,loc);bindVisualRouteToggle(target,loc);});

    const text=makeSvg('text',{class:'vt-visual-label','data-id':loc.id,'data-role':'note'});
    splitVisualTitle(loc.mapLabel||loc.title).forEach((line,lineIndex)=>{
      const tspan=makeSvg('tspan',{'data-line':lineIndex});
      tspan.textContent=line;
      text.appendChild(tspan);
    });

    bindVisualHoverTarget(text,loc);bindVisualRouteToggle(text,loc);
    group.appendChild(leader);
    group.appendChild(thumbGroup);
    group.appendChild(text);
    group.appendChild(pointHit);
    group.appendChild(pointSelection);
    group.appendChild(point);
    group.appendChild(core);
    el.visual.appendChild(group);
    visualById.set(loc.id,{group,leader,pointHit,pointSelection,point,core,thumbGroup,text,tspans:Array.from(text.querySelectorAll('tspan'))});
    labels.push(group);
  });
  positionVisualOverlay();
}
function positionVisualOverlay(){
  if(!el.visual)return;
  const mapW=el.map.clientWidth,mapH=el.map.clientHeight;
  const mobile=window.innerWidth<=640;
  el.visual.setAttribute('width',mapW);
  el.visual.setAttribute('height',mapH);

  visualById.forEach((parts,id)=>{
    const loc=byId(id);if(!loc)return;
    const x=crisp(pos.x+loc.x*scale),y=crisp(pos.y+loc.y*scale);
    const fallbackSide=visualSide(x);
    const defaultDx=fallbackSide==='right'?58:-58;
    let dx=Number.isFinite(Number(loc.noteDx))?Number(loc.noteDx):defaultDx;
    let dy=Number.isFinite(Number(loc.noteDy))?Number(loc.noteDy):0;
    const baseSize=clamp(Number(loc.thumbSize)||Number(VISUAL.thumbSize)||36,20,80);
    const mobileSize=Math.min(baseSize,Number(VISUAL.mobileThumbSize)||26);
    const size=mobile?mobileSize:baseSize;
    const thumbScale=size/baseSize;

    if(mobile){
      const rawDistance=Math.max(1,Math.hypot(dx,dy));
      const noteScale=clamp(Number(VISUAL.mobileNoteScale)||.62,.35,1);
      const maxDistance=Math.max(50,Number(VISUAL.mobileMaxDistance)||70);
      const targetDistance=clamp(rawDistance*noteScale,38,maxDistance);
      dx=dx/rawDistance*targetDistance;
      dy=dy/rawDistance*targetDistance;
    }

    let thumbCx=x+dx,thumbCy=y+dy;
    {
      thumbCx=clamp(thumbCx,size/2+8,mapW-size/2-8);
      thumbCy=clamp(thumbCy,size/2+8,mapH-size/2-8);
      dx=thumbCx-x;dy=thumbCy-y;
    }
    thumbCx=crisp(thumbCx);thumbCy=crisp(thumbCy);

    let side=dx>=0?'right':'left';
    const labelRoom=mobile?96:160;
    const rightRoom=mapW-(thumbCx+size/2+7);
    const leftRoom=thumbCx-size/2-7;
    if(side==='right'&&rightRoom<labelRoom&&leftRoom>rightRoom)side='left';
    if(side==='left'&&leftRoom<labelRoom&&rightRoom>leftRoom)side='right';

    const distance=Math.max(1,Math.hypot(dx,dy));
    const ux=dx/distance,uy=dy/distance;
    const hidden=x<-24||y<-24||x>mapW+24||y>mapH+24;
    parts.group.style.display=hidden?'none':'';
    if(hidden)return;

    parts.pointSelection.setAttribute('cx',x);parts.pointSelection.setAttribute('cy',y);
    parts.point.setAttribute('cx',x);parts.point.setAttribute('cy',y);
    parts.core.setAttribute('cx',x);parts.core.setAttribute('cy',y);
    parts.pointHit.setAttribute('cx',x);parts.pointHit.setAttribute('cy',y);

    const pointEdge=(Number(VISUAL.pointRadius)||5.8)+2;
    const thumbEdge=Math.max(size*.5+3,18);
    const x1=crisp(x+ux*pointEdge),y1=crisp(y+uy*pointEdge);
    const x2=crisp(thumbCx-ux*thumbEdge),y2=crisp(thumbCy-uy*thumbEdge);
    parts.leader.setAttribute('x1',x1);parts.leader.setAttribute('y1',y1);
    parts.leader.setAttribute('x2',x2);parts.leader.setAttribute('y2',y2);

    parts.thumbGroup.setAttribute('transform',`translate(${crisp(thumbCx-size/2)} ${crisp(thumbCy-size/2)}) scale(${thumbScale})`);

    const labelGap=mobile?5:8;
    const labelX=side==='right'?thumbCx+size/2+labelGap:thumbCx-size/2-labelGap;
    const lineCount=parts.tspans.length;
    const labelY=thumbCy-(lineCount>1?(mobile?4:5):0)+3;
    parts.text.setAttribute('x',crisp(labelX));
    parts.text.setAttribute('y',crisp(labelY));
    parts.text.setAttribute('text-anchor',side==='right'?'start':'end');
    parts.tspans.forEach((tspan,i)=>{
      tspan.setAttribute('x',crisp(labelX));
      tspan.setAttribute('dy',i===0?'0':(mobile?'9':'12'));
    });
  });
  drawRoute();
}
/* Границы перемещения повторяют механику исходной карты.
   На desktop горизонтальное поле равно реальной ширине формы вместе с ее правым отступом:
   край карты может уйти под форму ровно до ее левой границы, но не дальше. */
function mapPanFields(vw,vh){
  const side=q('.vt-side');
  const mobile=window.innerWidth<=640;
  const tablet=window.innerWidth<=1040 && !mobile;
  if(mobile)return{padX:vw*.18,padY:vh*.30};

  if(!tablet&&side){
    const style=getComputedStyle(side);
    const right=parseFloat(style.right)||0;
    return{
      padX:side.offsetWidth+right,
      padY:vh*.18
    };
  }

  /* На планшете форма лежит снизу, поэтому сохраняем исходное горизонтальное поле,
     а вертикальное увеличиваем с учетом нижней панели. */
  const bottomPanel=side?side.offsetHeight:0;
  return{
    padX:Math.min(300,vw*.28),
    padY:Math.max(vh*.18,Math.min(bottomPanel,vh*.38))
  };
}
function mapBounds(sw,sh,vw,vh){if(vtTerrain)return vtTerrain.panBounds(scale);
  const fields=mapPanFields(vw,vh);
  const topLimit=-2;
  return{
    minX:vw-sw-fields.padX,
    maxX:fields.padX,
    minY:Math.min(topLimit,vh-sh-fields.padY),
    maxY:topLimit
  };
}
function updateStage(){
  const vw=el.map.clientWidth,vh=el.map.clientHeight;
  const sw=WORLD_W*scale,sh=WORLD_H*scale;
  const b=mapBounds(sw,sh,vw,vh);
  pos.x=clamp(pos.x,b.minX,b.maxX);
  pos.y=clamp(pos.y,b.minY,b.maxY);
  el.stage.style.transform=`translate(${pos.x}px,${pos.y}px) scale(${scale})`;if(vtTerrain)vtTerrain.setView(scale,pos,vw,vh);
  positionVisualOverlay();
}
function fitMap(){if(vtTerrain){const fit=vtTerrain.fitView();scale=fit.scale;minScale=fit.scale;maxScale=vtTerrain.maxScale;pos.x=fit.x;pos.y=fit.y;updateStage();return}
  const vw=el.map.clientWidth,vh=el.map.clientHeight;
  const cover=Math.max(vw/WORLD_W,vh/WORLD_H);
  minScale=Math.max(.22,cover*.82);
  scale=cover*1.03;
  maxScale=Math.max(cover*3,cover+1.4);
  pos.x=(vw-WORLD_W*scale)/2;
  pos.y=-2;
  updateStage();
}
function zoomAt(cx,cy,factor){const wx=(cx-pos.x)/scale,wy=(cy-pos.y)/scale,next=clamp(scale*factor,minScale,maxScale);pos.x=cx-wx*next;pos.y=cy-wy*next;scale=next;updateStage();}
function clearFocus(){markers.forEach(m=>m.classList.remove('is-focus'));labels.forEach(l=>l.classList.remove('is-focus'));qa('.vt-card').forEach(c=>c.classList.remove('is-focus'));qa('.vt-route-item').forEach(r=>r.classList.remove('is-focus'));}
function focusLocation(id,on=true){const m=markerById.get(id);const l=visualById.get(id)?.group;const c=q(`[data-card-id="${id}"]`);const r=q(`[data-route-id="${id}"]`);if(on){clearFocus();m&&m.classList.add('is-focus');l&&l.classList.add('is-focus');c&&c.classList.add('is-focus');r&&r.classList.add('is-focus');}else{m&&m.classList.remove('is-focus');l&&l.classList.remove('is-focus');c&&c.classList.remove('is-focus');r&&r.classList.remove('is-focus');}}
function restartLoader(){el.hover.classList.remove('is-loading');const bar=el.hover.querySelector('.vt-ring-bar');if(bar&&bar.parentNode){const fresh=bar.cloneNode(true);bar.parentNode.replaceChild(fresh,bar);}void el.hover.offsetWidth;requestAnimationFrame(()=>el.hover.classList.add('is-loading'));}
function clearPreviewTimers(){clearTimeout(previewTimer);clearTimeout(lockTimer);clearTimeout(hideTimer);clearInterval(hoverGalleryTimer);hoverGalleryTimer=null;}
function extractMediaUrl(value){
  const raw=String(value||'').trim();
  const iframeMatch=raw.match(/<iframe[^>]+src=["']([^"']+)["']/i);
  return iframeMatch?iframeMatch[1].trim():raw;
}
function isBoomstreamMedia(value){
  const url=extractMediaUrl(value);
  return /(^|[./-])boomstream([./-]|$)/i.test(url)||/boomstream/i.test(url);
}
function isDirectVideoMedia(value){
  const url=extractMediaUrl(value);
  return /\.(mp4|webm|m4v|mov)(?:[?#]|$)/i.test(url);
}
function mediaDescriptor(value){
  const src=extractMediaUrl(value);
  if(!src)return null;
  if(isDirectVideoMedia(src))return{type:'video',src};
  if(isBoomstreamMedia(src))return{type:'boomstream',src};
  return{type:'image',src};
}
function boomstreamAutoplayUrl(value){
  const src=extractMediaUrl(value);
  try{
    const url=new URL(src,window.location.href);
    url.searchParams.set('autoplay','1');
    url.searchParams.set('muted','1');
    url.searchParams.set('mute','1');
    url.searchParams.set('playsinline','1');
    return url.toString();
  }catch(error){
    const join=src.includes('?')?'&':'?';
    return src+join+'autoplay=1&muted=1&mute=1&playsinline=1';
  }
}
function locationGallery(loc){
  const gallery=Array.isArray(loc.gallery)?loc.gallery.map(value=>String(value||'').trim()).filter(Boolean):[];
  const values=gallery.length?gallery:[loc.img];
  const unique=[...new Set(values.map(value=>String(value||'').trim()).filter(Boolean))];
  return unique.map(mediaDescriptor).filter(Boolean);
}
function stopHoverSlideMedia(){
  Array.from(el.hoverImg.querySelectorAll('.vt-map-card-slide')).forEach(slide=>{
    const video=slide.querySelector('video');
    if(video){try{video.pause()}catch(error){} video.removeAttribute('src');video.load();video.remove();}
    const iframe=slide.querySelector('iframe');
    if(iframe)iframe.remove();
  });
}
function mountHoverSlideMedia(slide,item){
  if(!slide||!item||item.type==='image')return;
  const cover=slide.querySelector('.vt-map-card-video-cover');
  if(item.type==='video'){
    const video=document.createElement('video');
    video.src=item.src;
    video.autoplay=true;
    video.muted=true;
    video.loop=true;
    video.playsInline=true;
    video.controls=true;
    video.preload='auto';
    slide.appendChild(video);
    const playPromise=video.play();
    if(playPromise&&typeof playPromise.catch==='function')playPromise.catch(()=>{});
  }else{
    const iframe=document.createElement('iframe');
    iframe.src=boomstreamAutoplayUrl(item.src);
    iframe.allow='autoplay; fullscreen; picture-in-picture';
    iframe.allowFullscreen=true;
    iframe.referrerPolicy='strict-origin-when-cross-origin';
    slide.appendChild(iframe);
  }
  if(cover)cover.remove();
}
function updateHoverGallery(index,restart=false){
  if(!hoverGallerySources.length)return;
  hoverGalleryIndex=(index+hoverGallerySources.length)%hoverGallerySources.length;
  const slides=Array.from(el.hoverImg.querySelectorAll('.vt-map-card-slide'));
  stopHoverSlideMedia();
  slides.forEach((slide,i)=>slide.classList.toggle('is-active',i===hoverGalleryIndex));
  const activeSlide=slides[hoverGalleryIndex];
  const activeItem=hoverGallerySources[hoverGalleryIndex];
  mountHoverSlideMedia(activeSlide,activeItem);
  const count=el.hoverImg.querySelector('.vt-map-card-gallery-count');
  if(count)count.textContent=(hoverGalleryIndex+1)+' / '+hoverGallerySources.length;
  startHoverGallery();
}
function startHoverGallery(){
  clearInterval(hoverGalleryTimer);
  hoverGalleryTimer=null;
  if(hoverGallerySources.length<2)return;
  const activeItem=hoverGallerySources[hoverGalleryIndex];
  if(activeItem&&activeItem.type!=='image')return;
  hoverGalleryTimer=setInterval(()=>updateHoverGallery(hoverGalleryIndex+1,false),5200);
}
function renderHoverGallery(loc){
  hoverGallerySources=locationGallery(loc);
  hoverGalleryIndex=0;
  el.hoverImg.innerHTML='';
  if(!hoverGallerySources.length){
    const empty=document.createElement('div');
    empty.className='vt-map-card-gallery-empty';
    empty.textContent='Место для фото';
    el.hoverImg.appendChild(empty);
    return;
  }
  hoverGallerySources.forEach((item,index)=>{
    const slide=document.createElement('div');
    slide.className='vt-map-card-slide'+(index===0?' is-active':'');
    slide.dataset.mediaType=item.type;
    if(item.type==='image'){
      const image=document.createElement('img');
      image.src=item.src;
      image.alt=loc.title||'';
      image.loading='eager';
      slide.appendChild(image);
    }else{
      const cover=document.createElement('div');
      cover.className='vt-map-card-video-cover';
      cover.textContent='Видео';
      slide.appendChild(cover);
    }
    el.hoverImg.appendChild(slide);
  });
  if(hoverGallerySources.length>1){
    const prev=document.createElement('button');
    prev.type='button';
    prev.className='vt-map-card-gallery-nav vt-map-card-gallery-nav--prev';
    prev.setAttribute('aria-label','Предыдущий слайд');
    prev.textContent='‹';
    prev.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();updateHoverGallery(hoverGalleryIndex-1,true);});
    const next=document.createElement('button');
    next.type='button';
    next.className='vt-map-card-gallery-nav vt-map-card-gallery-nav--next';
    next.setAttribute('aria-label','Следующий слайд');
    next.textContent='›';
    next.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();updateHoverGallery(hoverGalleryIndex+1,true);});
    const count=document.createElement('div');
    count.className='vt-map-card-gallery-count';
    count.textContent='1 / '+hoverGallerySources.length;
    el.hoverImg.append(prev,next,count);
  }
  updateHoverGallery(0,false);
}
function fillHover(loc){
  const selectedNow=isSelected(loc.id);
  el.hover.dataset.id=loc.id;
  el.hover.classList.toggle('is-route',selectedNow);
  el.hoverCat.textContent=loc.cat;
  el.hoverTitle.textContent=loc.title;
  el.hoverDesc.textContent=loc.desc;
  el.hoverArticle.href=loc.article||'#';
  el.hoverExcursion.href=loc.excursion||'#';el.hoverExcursion.hidden=!loc.excursion||loc.excursion==='#';
  q('[data-hover-route]').textContent=selectedNow?'Убрать из маршрута':'Добавить в маршрут';renderHoverGallery(loc);
}
function localPoint(anchor){const mapRect=el.map.getBoundingClientRect(),rect=anchor.getBoundingClientRect();return{x:rect.left-mapRect.left+rect.width/2,y:rect.top-mapRect.top+rect.height/2};}
function positionHover(anchor){if(window.innerWidth<=680){el.hover.style.left='12px';el.hover.style.top='98px';return;}const p=localPoint(anchor),w=el.hover.offsetWidth||318,h=el.hover.offsetHeight||250,side=q('.vt-side');const safeRight=side&&getComputedStyle(side).position==='absolute'?Math.max(10,side.offsetLeft-12):el.map.clientWidth-10;let left=p.x+16,top=p.y-h/2;if(left+w>safeRight)left=p.x-w-16;if(left<10)left=10;top=Math.max(98,Math.min(top,el.map.clientHeight-h-10));el.hover.style.left=left+'px';el.hover.style.top=top+'px';}
function closeHover(){clearPreviewTimers();stopHoverSlideMedia();hoverGallerySources=[];hoverLocked=false;hoverOverCard=false;touchPreviewMarkerId=null;clearFocus();el.hover.classList.remove('is-loading','is-locked','is-visible');el.hover.setAttribute('aria-hidden','true');}
function showDesktopPreview(loc,anchor){clearPreviewTimers();focusLocation(loc.id,true);fillHover(loc);hoverLocked=true;el.hover.classList.remove('is-loading');el.hover.classList.add('is-visible','is-locked');el.hover.setAttribute('aria-hidden','false');positionHover(anchor)}
q('[data-hover-route]').onclick=()=>{const id=el.hover.dataset.id;if(id)toggle(id)};
function scrollCard(id){
  if(window.innerWidth<=680)return;
  const card=q(`[data-card-id="${id}"]`);
  if(!card||!el.cards)return;
  const cardsRect=el.cards.getBoundingClientRect();
  const cardRect=card.getBoundingClientRect();
  const delta=cardRect.left-cardsRect.left-(cardsRect.width-cardRect.width)/2;
  if(Math.abs(delta)>1)el.cards.scrollBy({left:delta,top:0,behavior:'smooth'});
}

function buildMarkers(){markers.forEach(x=>x.remove());markers=[];markerById.clear();LOCATIONS.forEach(loc=>{const m=document.createElement('button');m.type='button';m.className='vt-marker'+(isSelected(loc.id)?' is-selected':'');m.style.left=(loc.x/WORLD_W*100)+'%';m.style.top=(loc.y/WORLD_H*100)+'%';m.innerHTML=`<span class="vt-marker-shell"><span class="vt-marker-dot"></span><span class="vt-marker-order">${isSelected(loc.id)?selected.indexOf(loc.id)+1:''}</span></span>`;m.dataset.id=loc.id;
  m.setAttribute('aria-label',loc.title);m.addEventListener('click',e=>{if(Date.now()<suppressClickUntil)return;e.stopPropagation();showDesktopPreview(loc,visualById.get(loc.id)?.pointHit||m);scrollCard(loc.id)});
  el.stage.appendChild(m);markers.push(m);markerById.set(loc.id,m);
});buildVisualOverlay();}
function drawRoute(){
  el.route.innerHTML='';
  if(!visualRoute)return;
  const pts=selected.map(byId).filter(Boolean);
  if(pts.length<2){visualRoute.setAttribute('d','');return;}
  const screen=pts.map(loc=>({x:crisp(pos.x+loc.x*scale),y:crisp(pos.y+loc.y*scale)}));
  let d=`M ${screen[0].x} ${screen[0].y}`;
  for(let i=1;i<screen.length;i++)d+=` L ${screen[i].x} ${screen[i].y}`;
  visualRoute.setAttribute('d',d);
}
function renderFilters(){el.filters.innerHTML='';FILTERS.forEach(name=>{const b=document.createElement('button');const active=filter===name;b.type='button';b.className='vt-filter'+(active?' is-active':'');b.textContent=name;b.setAttribute('aria-pressed',active?'true':'false');b.onclick=()=>{filter=name;renderCards();renderFilters();};el.filters.appendChild(b);});}
function renderCards(){
  const previousScroll=el.cards.scrollLeft;el.cards.innerHTML='';

  visiblePresetRoutes().forEach(route=>{
    const ids=(route.locationIds||[]).filter(id=>byId(id));
    const card=document.createElement('div');
    card.dataset.presetId=route.id;
    card.className='vt-card vt-card--preset'+(presetIsApplied(route)?' is-applied':'');
    card.setAttribute('role','button');
    card.setAttribute('aria-pressed',presetIsApplied(route)?'true':'false');
    card.setAttribute('aria-label','Выбрать готовый маршрут: '+(route.title||''));
    card.tabIndex=0;

    const pageHref=String(route.link||'#').trim()||'#';
    card.innerHTML=`<span class="vt-ready-badge">${route.badge||'Готовый маршрут'}</span><div class="vt-media"><img src="${route.img||''}" alt="${route.title||''}" width="600" height="410" loading="lazy" decoding="async"></div><div class="vt-card-body"><p class="vt-card-kicker">Готовый тур</p><h3 class="vt-card-title">${route.title||''}</h3></div><p class="vt-card-desc">${route.desc||''}</p><div class="vt-card-foot vt-ready-foot"><div class="vt-card-meta">${dayLabel(+route.days||1)}</div><div class="vt-ready-points">${ids.length} точек</div></div><a class="vt-ready-link" href="${pageHref}" aria-label="Открыть страницу тура ${route.title||''}">Страница тура</a>`;

    card.addEventListener('click',e=>{
      if(e.target.closest('.vt-ready-link'))return;
      applyPresetRoute(route);
    });
    card.addEventListener('keydown',e=>{
      if(e.target.closest('.vt-ready-link'))return;
      if(e.key==='Enter'||e.key===' '){
        e.preventDefault();
        applyPresetRoute(route);
      }
    });
    const pageLink=card.querySelector('.vt-ready-link');
    pageLink.addEventListener('click',e=>e.stopPropagation());

    el.cards.appendChild(card);
  });

  visibleLocations().forEach(loc=>{
    const card=document.createElement('button');
    card.type='button';
    card.dataset.cardId=loc.id;
    card.className='vt-card'+(isSelected(loc.id)?' is-selected':'')+(selected[0]===loc.id?' is-primary':'');
    card.setAttribute('aria-pressed',isSelected(loc.id)?'true':'false');
    card.setAttribute('aria-label',(isSelected(loc.id)?'Убрать из маршрута: ':'Добавить в маршрут: ')+loc.title);
    card.innerHTML=`<span class="vt-check">${isSelected(loc.id)?'✓':''}</span><div class="vt-media"><img src="${loc.img}" alt="${loc.imgAlt||loc.title}" width="600" height="410" loading="lazy" decoding="async"></div><div class="vt-card-body"><p class="vt-card-kicker">${loc.cat}</p><h3 class="vt-card-title">${loc.title}</h3></div><p class="vt-card-desc">${loc.desc}</p><div class="vt-card-foot"><div class="vt-card-meta">${dayLabel(loc.days)}</div></div>`;
    card.addEventListener('click',()=>toggle(loc.id));
    card.addEventListener('mouseenter',()=>{focusLocation(loc.id,true)});
    card.addEventListener('mouseleave',()=>{if(el.hover.dataset.id!==loc.id||!el.hover.classList.contains('is-visible'))focusLocation(loc.id,false)});
    el.cards.appendChild(card);
  });el.cards.scrollLeft=previousScroll;updateCardArrows();
}
function routeParamSlug(value){return String(value||'point').toLowerCase().replace(/[^a-z0-9_-]+/g,'_').replace(/^_+|_+$/g,'')||'point';}
function buildRouteHref(){
  const base=String(ROUTE_CONFIG.url||'#popup:messengers').trim()||'#popup:messengers';
  if(/^(mailto:|tel:|javascript:)/i.test(base))return base;
  const hashIndex=base.indexOf('#');
  const hash=hashIndex>=0?base.slice(hashIndex):'';
  const beforeHash=hashIndex>=0?base.slice(0,hashIndex):base;
  const queryIndex=beforeHash.indexOf('?');
  const path=queryIndex>=0?beforeHash.slice(0,queryIndex):beforeHash;
  const query=queryIndex>=0?beforeHash.slice(queryIndex+1):'';
  const params=new URLSearchParams(query);
  params.set('utm_source',ROUTE_CONFIG.utmSource||'route_map');
  params.set('utm_medium',ROUTE_CONFIG.utmMedium||'interactive_widget');
  params.set('utm_campaign',ROUTE_CONFIG.utmCampaign||'individual_tour');
  params.set('utm_content',selected.length?selected.map(routeParamSlug).join(','):'no_points');
  selected.forEach(id=>params.set('utm_point_'+routeParamSlug(id),'1'));
  return (path||'')+'?'+params.toString()+hash;
}
function updateRouteSubmit(){
  if(!el.routeSubmit)return;
  el.routeSubmit.setAttribute('href',buildRouteHref());
  el.routeSubmit.dataset.selectedPoints=selected.join(',');
}
function renderRouteList(){const arr=selected.map(byId).filter(Boolean);el.list.innerHTML='';if(!arr.length){el.list.innerHTML='<li class="vt-route-empty">Выберите карточки сверху, чтобы собрать маршрут.</li>';}arr.forEach((loc,i)=>{const row=document.createElement('li');row.className='vt-route-item';row.dataset.routeId=loc.id;row.innerHTML=`<div class="vt-route-num">${String(i+1).padStart(2,'0')}</div><div><div class="vt-route-name">${loc.title}</div><div class="vt-route-type">${loc.cat}</div></div><button class="vt-remove" type="button">×</button>`;row.addEventListener('mouseenter',()=>{focusLocation(loc.id,true)});row.addEventListener('mouseleave',()=>{if(el.hover.dataset.id!==loc.id||!el.hover.classList.contains('is-visible'))focusLocation(loc.id,false)});row.addEventListener('click',()=>{const marker=visualById.get(loc.id)?.pointHit||markerById.get(loc.id);if(marker)showDesktopPreview(loc,marker);scrollCard(loc.id)});row.querySelector('button').onclick=e=>{e.stopPropagation();toggle(loc.id);};el.list.appendChild(row);});q('[data-route-count]').textContent=String(arr.length).padStart(2,'0');const topBtn=q('[data-scroll-map]');if(topBtn)topBtn.disabled=false;updateRouteSubmit();}
function emitRouteSelection(){try{if(window.__VT_EDITOR_PREVIEW__&&parent!==window)parent.postMessage({source:'vt-route-admin',type:'route-selection',selected:[...selected]},'*')}catch(e){}}
function toggle(id){const i=selected.indexOf(id);if(i===-1)selected.push(id);else selected.splice(i,1);buildMarkers();drawRoute();renderCards();renderRouteList();const loc=byId(el.hover.dataset.id);if(loc&&el.hover.classList.contains('is-visible'))fillHover(loc);emitRouteSelection();}
function updateCardArrows(){q('[data-cards-prev]').disabled=el.cards.scrollLeft<2;q('[data-cards-next]').disabled=el.cards.scrollLeft+el.cards.clientWidth>=el.cards.scrollWidth-2}q('[data-cards-prev]').onclick=()=>el.cards.scrollBy({left:-el.cards.clientWidth*.8,behavior:'smooth'});q('[data-cards-next]').onclick=()=>el.cards.scrollBy({left:el.cards.clientWidth*.8,behavior:'smooth'});el.cards.addEventListener('scroll',updateCardArrows,{passive:true});window.addEventListener('resize',updateCardArrows);
function renderAll(){renderFilters();buildMarkers();drawRoute();renderCards();renderRouteList();fitMap();}

el.hover.addEventListener('mouseenter',()=>{if(window.innerWidth<=680||Date.now()<ignoreMouseUntil)return;hoverOverCard=true;if(hoverLocked&&el.hover.dataset.id)el.hover.classList.add('is-locked','is-visible');});
el.hover.addEventListener('mouseleave',()=>{hoverOverCard=false;if(!hoverLocked)closeHover();});
el.hoverClose.addEventListener('click',closeHover);

const panSurface=q('[data-pan-surface]'),panPointers=new Map();let panMoved=false,zoomFrame=0,zoomGoal=0,zoomAnchor=null;
function stopCameraZoom(){if(zoomFrame)cancelAnimationFrame(zoomFrame);zoomFrame=0;zoomGoal=0;zoomAnchor=null}
function finishPan(){const ids=[...panPointers.keys()];panPointers.clear();for(const id of ids){try{if(panSurface.hasPointerCapture(id))panSurface.releasePointerCapture(id)}catch(_){}}el.map.classList.remove('is-dragging')}
function cameraZoomStep(){zoomFrame=0;if(!zoomAnchor||!zoomGoal)return;const d=Math.log(zoomGoal/scale),a=zoomAnchor;if(Math.abs(d)<.003){zoomAt(a.x,a.y,zoomGoal/scale);zoomGoal=0;zoomAnchor=null;return}zoomAt(a.x,a.y,Math.exp(d*.34));zoomFrame=requestAnimationFrame(cameraZoomStep)}
function queueCameraZoom(x,y,factor){if(!zoomFrame)zoomGoal=scale;zoomGoal=clamp(zoomGoal*factor,minScale,maxScale);zoomAnchor={x,y};if(!zoomFrame)zoomFrame=requestAnimationFrame(cameraZoomStep)}
panSurface.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||el.map.classList.contains('is-admin-add')||e.button>0)return;if(!panPointers.size){panMoved=false;stopCameraZoom()}panPointers.set(e.pointerId,{x:e.clientX,y:e.clientY,type:e.pointerType});if(e.pointerType!=='touch'){try{panSurface.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}});
panSurface.addEventListener('pointermove',e=>{const before=panPointers.get(e.pointerId);if(!before)return;if(e.pointerType==='mouse'&&e.buttons===0){finishPan();return}const old=[...panPointers.values()],dx=e.clientX-before.x,dy=e.clientY-before.y;if(old.length===1&&before.type==='touch'){panPointers.set(e.pointerId,{...before,x:e.clientX,y:e.clientY});return}if(!panMoved&&old.length===1&&Math.hypot(dx,dy)<4)return;panPointers.set(e.pointerId,{...before,x:e.clientX,y:e.clientY});panMoved=true;el.map.classList.add('is-dragging');if(old.length===1){pos.x+=dx;pos.y+=dy;updateStage()}else if(old.length===2){const next=[...panPointers.values()],dist=a=>Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),r=el.map.getBoundingClientRect(),cx=(old[0].x+old[1].x)/2-r.left,cy=(old[0].y+old[1].y)/2-r.top;zoomAt(cx,cy,dist(next)/Math.max(1,dist(old)));pos.x+=(next[0].x+next[1].x-old[0].x-old[1].x)/2;pos.y+=(next[0].y+next[1].y-old[0].y-old[1].y)/2;updateStage()}});
function dropPointer(e){panPointers.delete(e.pointerId);if(!panPointers.size)el.map.classList.remove('is-dragging')}
['pointerup','pointercancel','lostpointercapture'].forEach(n=>panSurface.addEventListener(n,dropPointer));
window.addEventListener('pointerup',dropPointer);window.addEventListener('pointercancel',dropPointer);
window.addEventListener('blur',()=>{finishPan();stopCameraZoom();panMoved=false});window.addEventListener('keydown',e=>{if(e.key==='Escape'){finishPan();stopCameraZoom();closeHover();panMoved=false}});
panSurface.addEventListener('click',e=>{e.stopPropagation();if(!panMoved)closeHover();panMoved=false});
el.map.addEventListener('wheel',e=>{if(e.shiftKey||e.target.closest('.vt-map-card,.vt-map-hud,.vt-terrain-credit,.vt-terrain-retry')||el.map.classList.contains('is-admin-add')||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const target=zoomGoal||scale,delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?el.map.clientHeight:1);if(delta>0&&target<=minScale*1.001||delta<0&&target>=maxScale*.999)return;e.preventDefault();const r=el.map.getBoundingClientRect();queueCameraZoom(e.clientX-r.left,e.clientY-r.top,Math.exp(clamp(-delta*.002,-.5,.5)))},{passive:false});
let touchPair=null;
function touchCamera(e){if(e.touches.length!==2){touchPair=null;return}if(e.target.closest('.vt-map-card,.vt-map-hud,.vt-terrain-credit,.vt-terrain-retry')||el.map.classList.contains('is-admin-add')){touchPair=null;return}e.preventDefault();stopCameraZoom();const a=e.touches[0],b=e.touches[1],next={x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)};if(touchPair){const r=el.map.getBoundingClientRect();zoomAt(touchPair.x-r.left,touchPair.y-r.top,next.d/Math.max(1,touchPair.d));pos.x+=next.x-touchPair.x;pos.y+=next.y-touchPair.y;updateStage()}touchPair=next}
el.map.addEventListener('touchstart',touchCamera,{passive:false});el.map.addEventListener('touchmove',touchCamera,{passive:false});['touchend','touchcancel'].forEach(n=>el.map.addEventListener(n,()=>{touchPair=null},{passive:true}));


q('[data-fit-map]').onclick=()=>{stopCameraZoom();fitMap()};
q('[data-zoom-in]').onclick=()=>{stopCameraZoom();zoomAt(el.map.clientWidth/2,el.map.clientHeight/2,1.22)};
q('[data-zoom-out]').onclick=()=>{stopCameraZoom();zoomAt(el.map.clientWidth/2,el.map.clientHeight/2,.82)};
function syncSearchClear(){
  if(el.searchClear)el.searchClear.classList.toggle('is-visible',!!searchText.trim());
}
el.search.addEventListener('input',e=>{
  searchText=e.target.value;
  syncSearchClear();
  renderCards();
});
if(el.searchClear)el.searchClear.addEventListener('click',()=>{
  el.search.value='';
  searchText='';
  syncSearchClear();
  renderCards();
  el.search.focus();
});
q('[data-scroll-map]').onclick=()=>{q('[data-map-zone]').scrollIntoView({behavior:'smooth',block:'start'});const first=selected[0],marker=markerById.get(first);if(first&&marker){focusLocation(first,true);showDesktopPreview(byId(first),marker);}};
window.addEventListener('resize',()=>{stopCameraZoom();fitMap()});

renderAll();

let vtND=null,vtNS=0;
function vtNDown(e){if(!vtND)vtNS=0;const h=e.target.closest('.vt-visual-thumb');if(!e.altKey||!h||e.button>0||vtND)return;const g=h.closest('.vt-visual-location'),l=g&&byId(g.dataset.id);if(!l)return;vtND={l,h,id:e.pointerId,x:e.clientX,y:e.clientY,dx:+l.noteDx||0,dy:+l.noteDy||0,m:false};h.setPointerCapture?.(e.pointerId)}
function vtNMove(e){if(!vtND||vtND.id!==e.pointerId)return;const x=e.clientX-vtND.x,y=e.clientY-vtND.y;if(!vtND.m&&Math.hypot(x,y)<5)return;vtND.m=true;vtND.h.classList.add('is-user-dragging');vtND.l.noteDx=vtND.dx+x;vtND.l.noteDy=vtND.dy+y;positionVisualOverlay();e.preventDefault()}
function vtNUp(e){if(!vtND||(e&&e.pointerId!==undefined&&e.pointerId!==vtND.id))return;if(vtND.m)vtNS=Date.now()+450;vtND.h.classList.remove('is-user-dragging');vtND=null}
el.visual.addEventListener('pointerdown',vtNDown,true);window.addEventListener('pointermove',vtNMove,{passive:false});['pointerup','pointercancel','lostpointercapture','blur'].forEach(n=>window.addEventListener(n,vtNUp,true));el.visual.addEventListener('click',e=>{if(Date.now()<vtNS){e.preventDefault();e.stopImmediatePropagation()}},true);


})();

/* END WIDGET */
}
if(document.readyState==='loading'&&!document.getElementById('vt-kamchatka-map'))document.addEventListener('DOMContentLoaded',mountMap,{once:true});else mountMap();
})();
