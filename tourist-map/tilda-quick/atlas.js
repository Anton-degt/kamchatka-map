/* The HTML in the Tilda block supplies the headings, links, route notes, photos and alternative text. */
(function(){
'use strict';
const shell=document.getElementById('kam-block');
if(!shell||shell.dataset.mounted||!shell.querySelector('#points'))return;
const scope=shell.querySelector('#kam-atlas'),catalog=scope.querySelector('#points');
const kmUI=JSON.parse(shell.querySelector('#kam-ui').textContent);
const kmMarkup=html=>html.replace(/@@([a-zA-Z0-9_]+)@@/g,(_,key)=>String(kmUI[key]).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'));
const guideBook=catalog,demoRoot=shell.dataset.mediaBase;
const catalogConfig={"geyser":{"id":"geyser","days":1,"thumbSize":36,"noteDx":270.9,"noteDy":54.7},"halak":{"id":"halak","days":1,"thumbSize":36,"noteDx":383.7,"noteDy":-63.7},"avacha":{"id":"avacha","days":1,"thumbSize":36,"noteDx":142.3,"noteDy":-94.9},"mayak":{"id":"mayak","days":1,"thumbSize":36,"noteDx":160.7,"noteDy":19.4},"opasny":{"id":"opasny","days":1,"thumbSize":36,"noteDx":-29.9,"noteDy":-180.9},"gorely":{"id":"gorely","days":1,"thumbSize":36,"noteDx":-295,"noteDy":-142.2},"mishennaya":{"id":"mishennaya","days":1,"thumbSize":36,"noteDx":253,"noteDy":-103},"mutnovsky":{"id":"mutnovsky","days":1,"thumbSize":36,"noteDx":444.5,"noteDy":50.5},"russkaya":{"id":"russkaya","days":1,"thumbSize":36,"noteDx":211.4,"noteDy":169.7},"vach":{"id":"vach","tourDay":2},"tolbachik":{"id":"tolbachik"},"bystraya":{"id":"bystraya","detailAt":0,"tourDay":4},"dacha":{"id":"dacha","detailAt":0,"tourDay":3},"verblud":{"id":"verblud","detailAt":0,"tourDay":7},"airport":{"id":"airport","detailAt":60,"tourDay":1},"monument":{"id":"monument","detailAt":60,"tourDay":1},"tah":{"id":"tah","detailAt":42,"tourDay":2},"vilpass":{"id":"vilpass","detailAt":72,"tourDay":3},"waterfall":{"id":"waterfall","detailAt":72,"tourDay":3},"sokoch":{"id":"sokoch","detailAt":80,"tourDay":4},"malki":{"id":"malki","detailAt":80,"tourDay":4},"asacha":{"id":"asacha","detailAt":69,"tourDay":5},"port":{"id":"port","detailAt":52,"tourDay":6},"brothers":{"id":"brothers","detailAt":56,"tourDay":6},"avapass":{"id":"avapass","detailAt":55,"tourDay":7},"koryak":{"id":"koryak","detailAt":66},"kuril":{"id":"kuril"},"klyuch":{"id":"klyuch"},"sea":{"id":"sea","days":1,"thumbSize":36,"noteDx":211.4,"noteDy":169.7}},positions={"dacha":[[0,0],[0.21,0],[0.5312,0],[1,0]],"geyser":[[0,3],[0.4195,0],[0.7712,1],[1,2]],"vach":[[0,0],[0.2659,1],[0.5504,0],[1,0]],"mutnovsky":[[0,3],[0.34,0],[0.69,3],[1,1]],"opasny":[[0,1],[0.1933,0],[0.6169,3],[1,2]],"mishennaya":[[0,2],[0.4113,1],[0.7574,0],[1,3]],"mayak":[[0,0],[0.2072,0],[0.796,2],[1,1]],"avacha":[[0,0],[0.2751,1],[0.6305,0],[1,2]],"tolbachik":[[0,0],[0.258,0],[0.6617,0],[1,0]],"gorely":[[0,1],[0.4,1],[0.8301,3],[1,0]],"verblud":[[0,0],[0.44,1],[0.7817,0],[1,0]],"koryak":[[0,0],[0.32,0],[0.6294,0],[1,0]],"avapass":[[0,0],[0.24,0],[0.612,1],[1,2]]};
const guidedStops={},stopMedia={},altByUrl=new Map();
const albums=new Map();
const srcOf=im=>im.getAttribute('data-original')||im.getAttribute('src');
// Full-size links live in Tilda. Resize only the network request for a preview.
function resized(url,width){
 if(!url||!/^https:\/\/static\.tildacdn\.com\/til[a-z0-9-]+\/[^/]+$/i.test(url))return url;
 const at=url.lastIndexOf('/')+1;
 return url.slice(0,at)+'-/resize/'+width+'x/'+url.slice(at)
}
const routeWidth=()=>matchMedia('(max-width:720px)').matches?240:480;
const coverElements=new Map();
function compactCover(src,width){
 const im=coverElements.get(src);
 return im?.complete&&im.naturalWidth&&im.currentSrc?im.currentSrc:resized(src,width)
}
function setPreview(im,url,full){
 if(im.getAttribute('src')===url)return;
 im.onerror=url===full?null:()=>{im.onerror=null;im.src=full};
 im.src=url
}
const textOf=(el,tag)=>el.querySelector(tag)?.textContent.trim()||'';
for(const img of scope.querySelectorAll('img[alt]'))altByUrl.set(srcOf(img),img.alt);
for(const [id,points] of Object.entries(positions)){
 const items=[...guideBook.querySelectorAll('#kr-'+id+' ol>li')];
 if(items.length!==points.length)continue;
 guidedStops[id]=items.map((li,i)=>[points[i][0],textOf(li,'h4'),textOf(li,'p'),points[i][1]]);
 stopMedia[id]=items.map(li=>{
 const im=li.querySelector('img'),src=srcOf(im);
 const thumb=src.startsWith(demoRoot+'large/')?src.replace('/large/','/thumb/'):resized(src,routeWidth());
 return {src,thumb,alt:im.alt,im,heading:li.querySelector('h4'),copy:li.querySelector('p')}
 });
}
function make(tag,cl){const e=document.createElement(tag);e.className=cl;return e}
const sheet=make('style','kam-interactive-css');
sheet.textContent="#kam-block #kam-atlas{width:88%;max-width:1160px;padding:18px 0 30px;margin:0 auto}#kam-block #kam-atlas .vt-hero{padding:34px 0 22px}#kam-block #kam-atlas .vt-title{font-size:clamp(30px,4.05vw,56px)}#kam-block #kam-atlas .vt-lead{margin-top:16px}#kam-block #kam-atlas .vt-controls{gap:19px}#kam-block #kam-atlas .vt-filter{padding-inline:15px}#kam-block #kam-atlas .vt-cards:not(.is-expanded){grid-auto-columns:calc((100% - 64px)/5);gap:16px}#kam-block #kam-atlas .vt-card-foot{padding-inline:10px;gap:5px}#kam-block #kam-atlas .vt-card-foot a{white-space:nowrap}#kam-block #kam-atlas .vt-card-meta{letter-spacing:0;text-wrap:balance}#kam-block #kam-atlas .vt-card-title{font-size:19px}#kam-block #kam-atlas .vt-card{grid-template-rows:140px auto minmax(min-content,1fr) auto}#kam-block #kam-atlas .vt-media{height:140px}@media(max-width:1240px){#kam-block #kam-atlas .vt-cards:not(.is-expanded){grid-auto-columns:calc((100% - 48px)/4)}}@media(max-width:1040px){#kam-block #kam-atlas{width:91%}#kam-block #kam-atlas .vt-filter{padding-inline:11px}#kam-block #kam-atlas .vt-cards:not(.is-expanded){grid-auto-columns:calc((100% - 32px)/3)}}@media(max-width:720px){#kam-block #kam-atlas{width:calc(100% - 40px);padding-top:12px}#kam-block #kam-atlas .vt-hero{padding:20px 0}#kam-block #kam-atlas .vt-title{font-size:clamp(24px,7.6vw,35px)}#kam-block #kam-atlas .vt-cards:not(.is-expanded){grid-auto-columns:min(246px,78vw);gap:12px}}@media(max-width:360px){#kam-block #kam-atlas{width:calc(100% - 28px)}}#kam-block #kam-atlas .vt-card{grid-template-rows:140px auto minmax(min-content,1fr) auto 44px;padding-bottom:11px}#kam-block #kam-atlas .vt-card .vt-check,#kam-block #kam-atlas .vt-card .vt-ready-badge{position:static;grid-row:5;align-self:end;width:calc(100% - 20px);height:44px;padding:0 4px;margin:0 10px;display:flex;align-items:center;justify-content:center;gap:6px;font:600 14px/1.1 var(--vt-text,Arial);letter-spacing:-.015em;border-radius:7px;background:#101090;color:white;box-shadow:none;border:0;cursor:pointer;text-transform:none}#kam-block #kam-atlas .vt-card .vt-ready-badge{background:#eeeeff;color:#101090}#kam-block #kam-atlas .vt-card button:hover{background:#2424aa;color:white}#kam-block #kam-atlas .vt-card.is-selected{background:#f8f8ff;box-shadow:inset 0 0 0 1px #101090}#kam-block #kam-atlas .vt-card.is-selected button{background:#d7ff00;color:#101066;justify-content:space-between;padding-inline:10px}#kam-block #kam-atlas .vt-card.is-selected button:after{content:attr(data-remove);text-decoration:underline;text-underline-offset:3px;font-size:12px;font-weight:400}#kam-block #kam-atlas .vt-card button:focus-visible{outline:3px solid #8080ff;outline-offset:2px}#kam-block #kam-atlas .vt-card-tools{min-height:42px;margin-top:1px}#kam-block #kam-atlas .vt-card-tools:has(#tripButton:not([hidden])) #resultCount{display:none}#kam-block #kam-atlas .vt-card-tools #tripButton{display:flex;align-items:center;gap:8px;border:0;cursor:pointer;background:#101090;color:white;border-radius:25px;font:600 14px/1 var(--vt-text,Arial);padding:8px 12px}#kam-block #kam-atlas .vt-card-tools #tripButton:after{content:\"\";display:block;width:6px;height:6px;transform:rotate(45deg);border-right:2px solid;border-bottom:2px solid;margin:-3px 2px 0 0}#kam-block #kam-atlas #tripButton[hidden]{display:none!important}#kam-block #kam-atlas .vt-card-tools #tripButton b{background:#d7ff00;color:#101066}#kam-block #kam-atlas .vt-card-tools:has(#tripButton:not([hidden])){flex-wrap:wrap}#kam-block #kam-atlas .vt-card-tools .vt-card-actions{margin-left:auto}#kam-block #kam-atlas #cardRouteToggle[aria-pressed=true]{background:#d7ff00;color:#101066!important}@media(max-width:600px){#kam-block #kam-atlas .vt-card-tools #tripButton{font-size:13px;padding:8px 10px;gap:6px}#kam-block #kam-atlas .vt-card-tools #tripButton svg{display:none}#kam-block #kam-atlas .vt-card-tools .vt-card-actions{gap:7px}#kam-block #kam-atlas .vt-card-tools{gap:5px}}@media(min-width:1041px) and (max-height:865px){#kam-block #kam-atlas{padding-top:6px}#kam-block #kam-atlas .vt-hero{padding:18px 0 14px}#kam-block #kam-atlas .vt-title{font-size:clamp(36px,3.75vw,50px)}#kam-block #kam-atlas .vt-lead{margin-top:9px;max-width:960px;font-size:16px}#kam-block #kam-atlas .vt-controls{gap:12px}#kam-block #kam-atlas .vt-card{grid-template-rows:125px auto minmax(min-content,1fr) auto 44px;gap:7px}#kam-block #kam-atlas .vt-media{height:125px}}#kam-block #atlas .atlas-caption{width:22px;height:22px}#kam-block #atlas .atlas-caption:before{inset:-9px}#kam-block #atlas .atlas-caption-photo{border-radius:5px;box-shadow:0 1px 3px #231e1933}#kam-block #atlas .atlas-caption-name{font-size:10px;line-height:1.14;top:calc(100% + 2px);padding:2px 3px;border-radius:3px}#kam-block #atlas .atlas-caption[data-stop]::after{height:14px;width:14px;min-width:14px;border-width:1px;background-size:10px;top:-5px;right:-5px;padding:0}#kam-block #atlas .atlas-caption.is-route .atlas-caption-photo{box-shadow:0 0 0 1.5px #101090,0 1px 4px #15143d40}#kam-block #atlas .atlas-caption.is-active .atlas-caption-photo{outline-width:1px}@media(max-width:720px),(pointer:coarse){#kam-block #atlas .atlas-caption{width:17px;height:17px}#kam-block #atlas .atlas-caption:before{inset:-13.5px}#kam-block #atlas .atlas-caption-photo{border-radius:4px}#kam-block #atlas .atlas-caption-name{font-size:9.5px;line-height:1.13;padding:1.5px 3px}#kam-block #atlas .atlas-caption[data-stop]::after{height:12px;width:12px;min-width:12px;background-size:9px;top:-4px;right:-4px}}@media(max-width:720px){#kam-block #kam-atlas .vt-cards:not(.is-expanded){grid-auto-columns:min(216px,74vw);gap:10px}#kam-block #kam-atlas .vt-card{grid-template-rows:112px auto minmax(min-content,1fr) auto 44px;gap:7px;padding-bottom:10px}#kam-block #kam-atlas .vt-media{height:112px}#kam-block #kam-atlas .vt-card-title{font-size:18px}#kam-block #kam-atlas .vt-card-body,#kam-block #kam-atlas .vt-card-desc{padding-inline:11px}#kam-block #kam-atlas .vt-card-kicker{margin-bottom:5px}}@media(max-width:760px),(max-height:520px) and (pointer:coarse){#kam-block #kam-atlas .vt-card-tools:has(#tripButton:not([hidden])){margin-top:16px;row-gap:10px;align-items:center}#kam-block #kam-atlas .vt-card-tools #tripButton,#kam-block #kam-atlas #atlas>#tripButton{box-sizing:border-box;min-height:44px;padding:9px 12px 9px 15px;gap:7px;white-space:nowrap;line-height:1.2;border-radius:24px}#kam-block #kam-atlas #atlas{--trip-top:16px}#kam-block #kam-atlas #atlas:fullscreen{--trip-top:calc(16px + env(safe-area-inset-top,0px))}#kam-block #kam-atlas #atlas>#tripButton{top:var(--trip-top);right:14px}#kam-block #kam-atlas #atlas #routePanel{top:calc(var(--trip-top) + 52px);right:12px;width:calc(100% - 24px);max-height:calc(100% - var(--trip-top) - 64px)}#kam-block #kam-atlas #atlas #card{max-height:min(57%,calc(100% - 82px));scrollbar-width:none}#kam-block #kam-atlas #card .card-body{padding:10px 11px 0}#kam-block #kam-atlas #card .card-footer{position:sticky;bottom:0;z-index:5;display:grid;gap:6px;background:#faf7ef;box-shadow:0 -6px 10px -6px #38281224;margin:6px -11px 0;padding:8px 10px 10px;clear:both}#kam-block #kam-atlas #card.has-article .card-footer{grid-template-columns:minmax(0,.83fr) minmax(0,1.17fr)}#kam-block #kam-atlas #card #cardLink,#kam-block #kam-atlas #card #cardRouteToggle{box-sizing:border-box;justify-content:center;align-items:center;gap:5px;min-height:44px;height:100%;font-size:13px;line-height:1.16;text-align:center;padding:6px 5px;border-radius:8px}#kam-block #kam-atlas #card #cardLink{background:#e7e7f6;color:#101090!important}#kam-block #kam-atlas #card #cardLink:after{width:9px;height:9px;flex:none;filter:brightness(.45)}#kam-block #kam-atlas #card #cardRouteToggle[aria-pressed=false]{background:#101090;color:white!important}#kam-block #kam-atlas #card #cardRouteToggle[aria-pressed=true]{flex-wrap:wrap;gap:2px 6px;background:#d7ff00;color:#101066!important}#kam-block #kam-atlas #card #cardRouteToggle .remove-label{font-size:11px}}@media(max-width:760px),(max-height:520px) and (pointer:coarse){#kam-block #kam-atlas #atlas #card{bottom:var(--visible-edge,8px);max-height:min(57%,var(--visible-room,100%),calc(100% - 82px));overflow-x:hidden;overflow-anchor:none}#kam-block #kam-atlas #atlas #card .card-footer{grid-auto-flow:column;grid-template-rows:auto;align-items:stretch;isolation:isolate}#kam-block #kam-atlas #card .card-links[hidden]{display:none!important}#kam-block #kam-atlas #card .card-links,#kam-block #kam-atlas #card #cardRouteToggle{min-width:0}#kam-block #kam-atlas #card #cardLink{min-width:0;line-height:1.12}#kam-block #kam-atlas #card #cardLink:after{display:none}#kam-block #kam-atlas #atlas:fullscreen #card{bottom:max(var(--visible-edge,8px),env(safe-area-inset-bottom,0px))}}#kam-block #points .vt-card-kicker{display:block}";
document.head.appendChild(sheet);
const stopType=make('style','kam-stop-type');
stopType.textContent='#kam-block .point-card h4{margin:0 0 9px;font:800 23px/1.04 var(--vt-display);letter-spacing:-.035em;overflow-wrap:anywhere}@media(max-width:720px){#kam-block .point-card h4{margin-left:72px;padding-right:25px;font-size:18px;min-height:36px}}';
document.head.appendChild(stopType);
for(const card of catalog.querySelectorAll('article')){
 const id=card.dataset.cardId,tour=card.id==='presetRoute';
 const cover=card.querySelector('img'),cat=card.querySelector('small'),h=card.querySelector('h2'),desc=card.querySelector(':scope > p'),foot=card.querySelector(':scope > div'),meta=foot.querySelector('span'),link=foot.querySelector('a');
 coverElements.set(srcOf(cover),cover);
 if(link){link.target='_blank';link.rel='noopener';link.setAttribute('aria-label',link.textContent.replace(' ↗','')+'. '+h.textContent)}
 if(id&&catalogConfig[id]){
   const more=guideBook.querySelectorAll('#kr-'+(id==='russkaya'?'sea':id)+' > div > img');
   albums.set(id,new Map(Array.from(more,im=>[srcOf(im),im])));
   catalogConfig[id].gallery=[srcOf(cover),...Array.from(more,srcOf)];
 }
 const media=make('div','vt-media'),body=make('div','vt-card-body'),button=make('button',tour?'vt-ready-badge':'vt-check');
 button.type='button';button.textContent=tour?kmUI.addTour:kmUI.addCard;
 button.dataset.remove=kmUI.remove;
 card.className=tour?'vt-card vt-card--preset':'vt-card';card.tabIndex=0;
 if(tour){button.id='presetAdd';card.setAttribute('role','button');card.setAttribute('aria-label',kmUI.chooseTour+h.textContent)}
 cat.className='vt-card-kicker';h.className='vt-card-title';desc.className='vt-card-desc';foot.className='vt-card-foot';meta.className='vt-card-meta';
 card.insertBefore(media,cover);media.append(cover);card.insertBefore(body,cat);body.append(cat,h.closest('details')||h);card.append(button);
}
catalog.className='vt-cards';catalog.setAttribute('aria-live','polite');
if(!scope.querySelector('#searchForm'))scope.querySelector('.vt-hero').insertAdjacentHTML('beforeend',kmMarkup("<div class=\"vt-controls\"><form class=\"vt-search-action\" id=\"searchForm\" role=\"search\"><label class=\"vt-search-label\" for=\"locationSearch\">@@searchLabel@@</label><div class=\"vt-search-combo\"><div class=\"vt-search-field\"><input class=\"vt-search\" id=\"locationSearch\" name=\"q\" type=\"search\" autocomplete=\"off\" placeholder=\"@@searchHint@@\"><button class=\"vt-search-clear\" id=\"searchClear\" type=\"button\" aria-label=\"@@clearSearch@@\" hidden>×</button></div><button class=\"vt-btn\" type=\"submit\">@@showOnMap@@<span class=\"vt-star\" aria-hidden=\"true\">✱</span></button></div></form><div class=\"vt-filters\" id=\"filters\" role=\"group\" aria-label=\"@@filters@@\"></div></div>"));
catalog.insertAdjacentHTML('afterend',kmMarkup("<div class=\"vt-card-tools\"><span id=\"resultCount\" aria-live=\"polite\"></span><div class=\"vt-card-actions\"><button type=\"button\" class=\"vt-expand-cards\" id=\"expandCards\" aria-controls=\"points\" aria-expanded=\"false\">@@allCards@@</button><div class=\"vt-card-arrows\" id=\"cardArrows\"><button type=\"button\" id=\"cardsPrev\" aria-label=\"@@prevCards@@\">‹</button><button type=\"button\" id=\"cardsNext\" aria-label=\"@@nextCards@@\">›</button></div></div></div>"));
scope.querySelector('.caption').insertAdjacentHTML('beforebegin',kmMarkup("<section class=\"vt-map-shell\" id=\"mapZone\" aria-label=\"@@mapSection@@\"><div class=\"atlas\" id=\"atlas\" aria-label=\"@@mapTitle@@\"><div class=\"viewport\" id=\"viewport\" tabindex=\"0\" aria-label=\"@@mapDescription@@\"></div><div class=\"labels\" id=\"labels\"></div><svg id=\"routeOverlay\" class=\"route-overlay\" aria-hidden=\"true\"><path id=\"hikeHalo\" fill=\"none\"/><path id=\"hikeTrack\" fill=\"none\"/><path id=\"hikeProgress\" fill=\"none\"/><path id=\"hikeEnds\" fill=\"none\"/><path id=\"hikeHead\" fill=\"#17168e\" stroke=\"#fff9ee\"/><path id=\"noteLeaderHalo\" fill=\"none\"/><path id=\"noteLeaders\" fill=\"none\"/><path id=\"selectedNoteLeader\" fill=\"none\"/><path id=\"hoverNoteLeader\" fill=\"none\"/></svg><nav class=\"ctl\" aria-label=\"@@controlPanel@@\"><button id=\"weatherToggle\" type=\"button\" aria-pressed=\"true\" aria-label=\"@@stopClouds@@\" title=\"@@stopClouds@@\"><svg viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M7 17h11a4 4 0 0 0 .4-8 6 6 0 0 0-11.2 1.1A3.5 3.5 0 0 0 7 17Z\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></button><button id=\"zoomOut\" aria-label=\"@@zoomOut@@\" title=\"@@zoomOut@@\">−</button><button id=\"reset\" title=\"@@resetMap@@\" aria-label=\"@@resetMap@@\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 11a9 9 0 1 1 3 6.7M3 5v6h6\"/></svg></button><button id=\"zoomIn\" aria-label=\"@@zoomIn@@\" title=\"@@zoomIn@@\" type=\"button\">+</button><button id=\"north\" class=\"compass\" aria-label=\"@@north@@\" title=\"@@north@@\"><svg viewBox=\"0 0 24 24\"><g class=\"compass-needle\" id=\"needle\"><path d=\"M12 2 17 20 12 16 7 20z\" fill=\"#0c0c92\" stroke=\"none\"/><path d=\"M12 2 12 16 7 20z\" fill=\"#d7ff00\" stroke=\"none\"/></g></svg></button><button id=\"tilt\" title=\"@@tilt@@\" aria-label=\"@@tilt@@\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 19h18M4 13l8-8 8 8-8 4zM12 5v12\"/></svg></button><button id=\"overview\" title=\"@@overview@@\" aria-label=\"@@overview@@\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 4h16v16H4zM8 8h8v8H8z\"/></svg></button><button id=\"full\" title=\"@@fullscreen@@\" aria-label=\"@@fullscreen@@\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 3H3v5M16 3h5v5M3 16v5h5m8 0h5v-5\"/></svg></button></nav><div class=\"help\"><svg viewBox=\"0 0 24 24\"><rect x=\"7\" y=\"3\" width=\"10\" height=\"18\" rx=\"5\"/><path d=\"M12 6v5\"/></svg><span class=\"desktophint\">@@mouseHelp@@</span><span class=\"mobilehint\">@@touchHelp@@</span></div><aside class=\"point-card\" id=\"card\" hidden>\n<div class=\"card-media\" id=\"cardMedia\" hidden><img id=\"cardImage\" alt=\"\" decoding=\"async\"><button id=\"cardPrev\" type=\"button\" class=\"gallery-prev\" aria-label=\"@@prevPhoto@@\">‹</button><button id=\"cardNext\" type=\"button\" class=\"gallery-next\" aria-label=\"@@nextPhoto@@\">›</button><span id=\"cardCount\" class=\"gallery-count\"></span></div>\n<button class=\"close\" id=\"closeCard\" aria-label=\"@@closeCard@@\">×</button>\n<div class=\"card-body\"><div class=\"label\" id=\"cardType\"></div><h2 id=\"cardName\"></h2><div id=\"hikeHud\" class=\"trail-info\" hidden><span id=\"hikeDesc\"></span><button type=\"button\" id=\"hikeReplay\" aria-label=\"@@replayTrack@@\"><span id=\"hikeStatus\"></span> ↻</button></div><p id=\"cardDescription\"></p><div class=\"card-footer\"><div class=\"card-links\"><a id=\"cardLink\" class=\"cta\" target=\"_blank\" rel=\"noopener\">@@morePlace@@</a></div><button id=\"cardRouteToggle\" type=\"button\" class=\"vt-map-card-action\">@@addPlace@@</button></div></div></aside><div class=\"loader\" id=\"loader\"><div><p id=\"loaderTitle\">@@loading@@</p><small id=\"loaderText\">@@loadingSurface@@</small><div class=\"loadline\"></div></div></div>\n\n<button type=\"button\" id=\"tripButton\" hidden aria-controls=\"routePanel\" aria-expanded=\"false\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><circle cx=\"5\" cy=\"5\" r=\"2.6\"/><circle cx=\"15\" cy=\"15\" r=\"2.6\"/><path d=\"M8 5h6a2.5 2.5 0 010 5H6a2.5 2.5 0 000 5h6\"/></svg>@@myRoute@@<b id=\"tripCount\">0</b></button><aside class=\"vt-side\" id=\"routePanel\" hidden aria-label=\"@@yourRoute@@\">\n<ul class=\"vt-route-list\" id=\"routeList\"></ul><div class=\"vt-route-footer\"><a class=\"vt-btn vt-route-submit\" id=\"routeSubmit\" href=\"#popup:kamroute\"><span>@@quote@@</span><span class=\"vt-star\" aria-hidden=\"true\">✱</span></a></div></aside></div></section>"));
shell.dataset.mounted='1';
// Source elements stay in the document. While selected, a slot borrows the
// actual heading, paragraph or photograph and returns it to its original place.
function routeSlot(id){
 const normal=shell.querySelector('#'+id);
 let current=normal,home;
 return function mount(node=normal){
  if(current===node)return;
  const prev=current;
  if(node!==normal){
   const marker=document.createComment('route');
   node.replaceWith(marker);
   node.id=id;
   prev.replaceWith(node);
   if(prev!==normal){prev.removeAttribute('id');prev.style.removeProperty('min-height');home.replaceWith(prev)}
   home=marker
  }else{
   prev.replaceWith(normal);prev.removeAttribute('id');prev.style.removeProperty('min-height');
   home.replaceWith(prev);home=null
  }
  current=node
 }
}
const mountHeading=routeSlot('cardName'),mountCopy=routeSlot('cardDescription'),mountAlbum=routeSlot('cardImage');
function setStopText(shot,heights){
 mountHeading(shot.heading);mountCopy(shot.copy);
 if(heights){shot.heading.style.minHeight=heights[0];shot.copy.style.minHeight=heights[1]}
}
function resetStopText(){mountHeading();mountCopy()}
const badVariants=new WeakSet();
function usePhoto(im,small,priority){
 im.decoding='async';im.fetchPriority=priority;
 if(!badVariants.has(im)&&small!==srcOf(im)&&im.getAttribute('srcset')!==small){
  im.onerror=()=>{im.onerror=null;badVariants.add(im);im.removeAttribute('srcset')};
  im.srcset=small
 }
 if(im.loading!=='eager')im.loading='eager'
}


const pauseWork=()=>globalThis.scheduler?.yield?globalThis.scheduler.yield():new Promise(resolve=>setTimeout(resolve,0));
const baseURL=new URL(shell.dataset.host), ASSET=baseURL+'assets/terrain/', ATM=baseURL+'assets/atmosphere/';
const mirror=url=>String(url).replace('cdn.jsdelivr.net','gcore.jsdelivr.net');
async function mapFetch(url,options){
 const spare=mirror(url);
 try{
  const r=await window.fetch(url,options);
  if(r.ok||spare===url)return r;
 }catch(e){if(spare===url)throw e}
 return window.fetch(spare,options);
}
const fetchBin=async url=>{let r=await mapFetch(url+'?v='+(url.includes('/verblud')?'29':'21.1'));if(!r.ok)throw Error(kmUI.heightError);return new Uint16Array(await r.arrayBuffer())};
const loadImg=(url,priority='auto')=>new Promise((res,rej)=>{const im=new Image();im.crossOrigin='anonymous';im.fetchPriority=priority;im.onload=()=>res(im);im.onerror=()=>{const other=mirror(im.src);if(other!==im.src)im.src=other;else rej(Error('Image unavailable'))};im.src=url+'?v='+(url.includes('/verblud')?'29':'21.1');});
const conserveData=!!navigator.connection?.saveData;
const useLite=()=>conserveData||matchMedia('(pointer:coarse)').matches||innerWidth<=760||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4||new URLSearchParams(location.search).get('quality')==='lite';
function warmTerrain(lite){return Promise.all([mapFetch(ASSET+'meta.json?v=31').then(r=>{if(!r.ok)throw Error(kmUI.metaError);return r.json()}),fetchBin(ASSET+'height-low.bin'),loadImg(ASSET+'paper-lite.webp'),loadImg(ATM+'desk.webp'),loadImg(ATM+'paper-rim.webp'),loadImg(ATM+'shadow.png'),loadImg(ATM+'mineral-grain.webp'),loadImg(ATM+'shore.webp'),loadImg(ATM+'ocean'+(lite?'-lite':'')+'.webp'),Promise.resolve(catalogConfig)]);}
async function startAtlas(initial,lite){

'use strict';
const root=document.getElementById('kam-atlas'),$=id=>root.querySelector('#'+id),viewport=$('viewport'),atlas=$('atlas'),labels=$('labels'),loader=$('loader');
$('searchForm').addEventListener('submit',e=>{e.preventDefault();if(!ready)$('mapZone').scrollIntoView({block:'start'})});
const trackStyle=document.createElement('style');trackStyle.textContent="#kam-block #atlas .atlas-caption{width:var(--photo-size);height:var(--photo-size);touch-action:none}\n#kam-block #atlas .map-point{touch-action:none}\n#kam-block #atlas .atlas-caption:before{inset:calc((var(--photo-size) - 40px)/2)}\n#kam-block #atlas .atlas-caption .atlas-caption-photo{border-radius:3px}\n#kam-block #atlas .atlas-caption .atlas-caption-name{top:50%;left:50%;line-height:1.12;max-width:var(--label-width);font-size:10px;font-weight:600;box-sizing:border-box;padding:1px 2px;text-wrap:balance;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n#kam-block #atlas .atlas-caption[data-stop]::after{right:-4px;top:-4px;width:11px;min-width:11px;height:11px;border:1px solid #fff;background-size:8px}\n#kam-block #atlas .map-point i{width:7px;height:7px;border-width:1px}\n#kam-block #atlas .map-point.selected i,#kam-block #atlas .map-point.is-hover i{width:9px;height:9px;border-width:1.5px}\n#kam-block #atlas .route-overlay #noteLeaders{stroke:#3d3628;stroke-width:.8;opacity:.76}\n#kam-block #atlas .route-overlay #noteLeaderHalo{stroke-width:2;opacity:.65}\n#kam-block #atlas .route-overlay #selectedNoteLeader{stroke:#171781;stroke-width:1.2}\n#kam-block #atlas #card .trail-hint{border:0;cursor:pointer;background:#e8e8f7;border-radius:7px;font:600 13px/1.2 var(--vt-text);color:#101090;display:flex;align-items:center;padding:8px 11px;gap:7px;min-height:36px;margin:6px 0 8px;clear:both;width:100%;justify-content:center}\n#kam-block #atlas #card .trail-hint[hidden],#kam-block #atlas #card #hikeHud[hidden]{display:none}\n#kam-block #atlas #card .trail-hint:before{content:'';width:16px;height:16px;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%23101090' stroke-width='1.7'%3E%3Cpath d='M5 16h9a3 3 0 0 0 0-6H6a3 3 0 0 1 0-6h9'/%3E%3Ccircle cx='4' cy='16' r='2.1' fill='white'/%3E%3Ccircle cx='16' cy='4' r='2.1' fill='white'/%3E%3C/svg%3E\") center/contain no-repeat}\n#kam-block #atlas #card #hikeHud{display:flex;clear:both;align-items:center;min-height:32px;gap:5px;flex-wrap:wrap;font-variant-numeric:tabular-nums}\n#kam-block #atlas #card .trail-fit{display:inline-grid;place-content:center;border-radius:6px;min-width:32px;min-height:32px;color:#101090;background:#e7e7f6}\n#kam-block #atlas #card #hikeReplay{margin-left:auto;min-height:32px}\n#kam-block #atlas #card .trail-hint:hover,#kam-block #atlas #card .trail-fit:hover{background:#dadaf3}\n#kam-block #atlas #hikeHalo{stroke:#fffdf6;stroke-width:7;opacity:.96}\n#kam-block #atlas #hikeProgress{stroke:#181595;stroke-width:3.7}\n#kam-block #atlas #hikeEnds{stroke-width:2.1;fill:#fffefa}\n#kam-block #atlas #hikeHead{fill:#15158e;stroke:white;stroke-width:2.2}\n@media(max-width:760px),(pointer:coarse){\n#kam-block #atlas .atlas-caption:before{inset:calc((var(--photo-size) - 44px)/2)}\n#kam-block #atlas .atlas-caption .atlas-caption-name{font-size:9.5px}\n#kam-block #atlas .atlas-caption[data-stop]::after{width:10px;min-width:10px;height:10px;background-size:7px}\n#kam-block #atlas #hikeProgress{stroke-width:3.25}\n#kam-block #atlas #hikeHalo{stroke-width:6.25}\n}\n@media(max-width:720px){\n#kam-block #atlas.hike-focus .ctl{top:9px;left:50%;transform:translateX(-50%);flex-direction:row;width:min(calc(100% - 18px),340px);box-sizing:border-box;justify-content:space-between}\n#kam-block #atlas.hike-focus .ctl button{flex:1;min-width:0;height:35px;border:0;border-right:1px solid #e6decb21}\n#kam-block #atlas.hike-focus .ctl button:last-child{border:0}\n#kam-block #kam-atlas #atlas.hike-focus>#tripButton{top:56px;right:9px}\n#kam-block #kam-atlas #atlas.hike-focus #routePanel{top:105px;max-height:calc(100% - 116px)}\n}\n@media(max-width:720px) and (orientation:portrait){\n#kam-block #kam-atlas #atlas:not(:fullscreen){min-height:min(505px,86svh)}\n#kam-block #kam-atlas #atlas.hike-focus #card #cardName{margin-bottom:5px}\n}\n";trackStyle.textContent+="#kam-block #atlas .walk-layer {position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden}\n#kam-block #atlas .walk-layer[hidden],#kam-block #atlas .walk-layer [hidden]{display:none!important}\n#kam-block #atlas .walk-dot{position:absolute;top:0;left:0;display:grid;place-items:center;box-sizing:border-box;width:21px;height:21px;border-radius:50%;border:1.75px solid #12128e;box-shadow:0 0 0 1.5px #fffdf6,0 1px 5px #20181466;color:#151585;background:#fffef9;font:800 12px/1 var(--vt-text);letter-spacing:0;padding:0;cursor:pointer;pointer-events:auto;touch-action:none;user-select:none;transition:background .16s,color .16s;-webkit-tap-highlight-color:transparent}\n#kam-block #atlas .walk-dot:before{content:'';position:absolute;inset:-9px;border-radius:50%}\n#kam-block #atlas .walk-dot.is-past{background:#12128e;color:white}\n#kam-block #atlas .walk-dot.is-current{background:#d7ff00;color:#101066;z-index:2;border-color:#101080;box-shadow:0 0 0 2px #fff,0 0 0 5px #15158d33}\n#kam-block #atlas .walk-dot:focus-visible,#kam-block #atlas .walk-dot:hover{box-shadow:0 0 0 2px white,0 0 0 4px #101090}\n#kam-block #atlas .walk-tag{position:absolute;left:0;top:0;font:600 12px/1.2 var(--vt-text);letter-spacing:0;color:white;background:#10105aef;border:1px solid #ffffff73;box-shadow:0 2px 6px #16134933;padding:5px 8px;border-radius:7px;white-space:nowrap;pointer-events:none;width:max-content}\n#kam-block #atlas #card.walk-open #cardType{color:#585854;letter-spacing:0;font-size:12px;line-height:1.25;font-weight:500;overflow-wrap:normal}\n#kam-block #atlas #card.walk-open #cardName{margin-bottom:6px;min-height:2.05em;line-height:1.04;font-size:22px;letter-spacing:-.03em}\n#kam-block #atlas #card.walk-open #cardDescription{color:#48473f;margin:6px 0 8px;line-height:1.32;min-height:5.28em;font-size:13px;text-wrap:pretty;clear:both}\n#kam-block #atlas #hikeHead{fill:#15158e;stroke:#fff;stroke-width:2.5;filter:drop-shadow(0 1px 2px #10105a7a)}\n#kam-block #atlas #card.walk-open .card-footer{margin-top:9px}\n@media(max-width:720px){\n #kam-block #atlas .walk-dot{width:19px;height:19px;font-size:11px}\n #kam-block #atlas .walk-tag{font-size:11px;border-radius:6px;padding:4px 7px}\n #kam-block #atlas #card.walk-open #cardType{font-size:11px;padding-right:0;margin-right:29px;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n #kam-block #atlas #card.walk-open #cardName{font-size:18px;min-height:38px;line-height:1.06;padding-right:0;margin-right:29px}\n #kam-block #atlas #card.walk-open #cardDescription{font-size:13px;line-height:1.23;min-height:3.69em;margin:8px 0 2px}\n #kam-block #atlas #card.walk-open .card-footer{margin-top:5px}\n}\n@media(max-width:354px){\n #kam-block #atlas #card.walk-open #cardName{font-size:16px}\n}\n#kam-block #atlas .walk-tag{display:flex;align-items:center;gap:6px;max-width:none;line-height:16px}\n#kam-block #atlas .walk-tag .walk-symbol{color:#e0ff51;display:flex;align-items:center;flex-shrink:0}\n@media(max-width:720px){#kam-block #atlas .walk-tag{padding-block:3px;gap:5px}}\n\n#kam-block #atlas #card .gallery-count:empty{display:none}\n#kam-block #atlas #card.walk-open #hikeHud{display:block;position:absolute;left:10px;top:10px;z-index:5;width:34px;height:34px;min-height:0;margin:0;padding:0;border:0}\n#kam-block #atlas #card.walk-open #hikeHud[hidden]{display:none}\n#kam-block #atlas #card #hikeHud #hikeReplay{width:100%;height:100%;min-height:0;display:grid;place-items:center;cursor:pointer;margin:0;padding:0;border:1px solid #fff9;border-radius:50%;background:#161658d6;color:#fff;box-shadow:0 1px 5px #0002;touch-action:manipulation}\n#kam-block #atlas #card #hikeHud #hikeReplay:hover{background:#12128e}\n#kam-block #atlas #card #hikeHud .walk-glyph,#kam-block #atlas #card #hikeHud svg{display:block}\n#kam-block #atlas #card #hikeHud .walk-sr{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\n#kam-block #atlas #card.walk-open #cardName{min-height:0;margin-bottom:3px}\n#kam-block #atlas #card.walk-open #cardDescription{min-height:0;line-height:1.3}\n#kam-block #atlas .walk-bead{position:absolute;left:0;top:0;width:10px;height:10px;border:2px solid #fff;border-radius:50%;box-sizing:border-box;box-shadow:0 0 0 1px #17175f77,0 1px 3px #20185060;background:#161690;pointer-events:none;z-index:4}\n#kam-block #atlas .walk-bead.cross{background:#e8ff40;box-shadow:0 0 0 1px #17175f}\n#kam-block #atlas #hikeHead{display:none}\n#kam-block #atlas #card.walk-open #cardType{line-height:1.28}\n#kam-block #atlas #card.walk-open .card-footer{margin-top:7px}\n#kam-block #atlas .trail-fit{position:absolute;z-index:6;left:15px;bottom:15px;width:34px;height:34px;display:grid;place-items:center;color:#fff;background:#23231de0;border-radius:6px;cursor:pointer;padding:0}\n#kam-block #atlas .trail-fit[hidden]{display:none!important}\n@media(max-width:720px){\n #kam-block #atlas #card.walk-open #hikeHud{top:39px;left:49px;width:29px;height:29px}\n #kam-block #atlas #card #hikeHud #hikeReplay:after{content:'';position:absolute;inset:-6px}\n #kam-block #atlas #card #hikeHud svg{width:16px;height:16px}\n #kam-block #atlas #card.walk-open #cardName{min-height:38px}\n #kam-block #atlas #card.walk-open #cardDescription{line-height:1.24;min-height:3.72em}\n #kam-block #atlas .trail-fit{left:10px;top:55px;bottom:auto}\n}\n#kam-block #atlas #card.walk-open #cardPrev,#kam-block #atlas #card.walk-open #cardNext,#kam-block #atlas #card.walk-open #cardCount{display:none!important}\n";root.appendChild(trackStyle);
const T=window.THREE;
// The far limit is a regional overview, never a miniature atlas on a table.
const MAX_DESKTOP=440,MAX_PORTRAIT=420,MIN_DISTANCE=24,LOCAL_MIN_DISTANCE=8,DETAIL_FLOOR=92;
const maxDistance=()=>Math.min(w/h<.85?MAX_PORTRAIT:MAX_DESKTOP,Math.round(670/Math.max(1,w/h*0.85)));


let baseMat=null,highBaseLoaded=false,lastGPUTime=0,slowGPUFrames=0,waitingNear=false;
const smallAssets=()=>conserveData||w<760||new URLSearchParams(location.search).get('quality')==='lite';
const detailFailures=new Map();
const renderRatio=()=>Math.min(devicePixelRatio||1,localPatch&&renderer?1.8:lite?1:1.55,Math.sqrt((lite?850000:2100000)/Math.max(1,w*h)));
const assetMode=()=>lite?'lite':'balanced';
const RIM=17,BOARD_TOP=-.36,BOARD_BOTTOM=-2.95,TABLE=-3.42,WATER_Y=-.14,FRAME_Y=BOARD_TOP+.025;
let deskImage,rimImage,shadowImage,grainImage,grainTexture,shoreImage,shoreTexture,oceanImage,oceanTexture,cloudShadowCanvas,cloudShadowCtx,cloudShadowTexture,cloudShadowImages=[],lastShadowDraw=0,objects=null,localData=null,cardData={},galleryIndex=0,galleryTimer=0,cardImages=[],cardHoverTimer=0,markerHoverTimer=0,hoveringCard=false,pointerNoteId=null,hoverCardId=null,cloudImages=[],cloudSprites=[],skirtMeshes=[],cloudMaps=[];
let hikes={},hikeTerrain={},hikeId=null,requestedHike=null,localPatch=null,localMesh=null,hikeStarted=0,hikeProgress=0,hikeLastTick=0,hikeLoadToken=0,hikePending=null,hikeFailed=new Set();
let airTime=0,weatherCanvas=null,weatherCtx=null,sceneVisible=true,hikeInView=true,cloudsReady=false,weatherOn=true,lastMotionFrame=0;
const stillAir=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Original weather fields: broad, perforated cloud canopies rather than
// billboard streaks. The same density mask casts a moving ground/sea shadow.
const mist=[
 {x:-154,z:-179,w:138,h:96,lift:14,im:2,alpha:.96,phase:.48,speed:1.55,angle:.12,wind:.25},
 {x:23,z:-165,w:122,h:93,lift:11,im:1,alpha:.91,phase:.53,speed:1.44,angle:-.27,wind:.35},
 {x:-125,z:-62,w:118,h:84,lift:11,im:0,alpha:.91,phase:.48,speed:1.32,angle:.28,wind:.29},
 {x:-90,z:5,w:95,h:73,lift:10,im:3,alpha:.91,phase:.51,speed:1.28,angle:.17,wind:.32},
 {x:-115,z:112,w:72,h:53,lift:8.5,im:2,alpha:.82,phase:.51,speed:1.30,angle:-.28,wind:.27},
 {x:44,z:115,w:73,h:55,lift:10,im:0,alpha:.93,phase:.48,speed:1.54,angle:-.19,wind:.25},
 {x:97,z:-30,w:109,h:76,lift:13,im:1,alpha:.92,phase:.51,speed:1.56,angle:.32,wind:.31},
 {x:-107,z:161,w:104,h:77,lift:10,im:1,alpha:.94,phase:.51,speed:1.48,angle:-.35,wind:.35},
 {x:26,z:200,w:127,h:96,lift:12,im:3,alpha:.94,phase:.52,speed:1.52,angle:.19,wind:.28},
 {x:-33,z:-28,w:41,h:34,lift:5.5,im:1,alpha:.56,phase:.50,speed:1.1,angle:.47,wind:.26},
 {x:8,z:24,w:34,h:25,lift:5.2,im:3,alpha:.48,phase:.51,speed:1.13,angle:-.28,wind:.30},
 {x:-12,z:154,w:41,h:31,lift:6,im:0,alpha:.57,phase:.49,speed:1.21,angle:.25,wind:.26},
 {x:127,z:142,w:142,h:104,lift:14,im:2,alpha:.93,phase:.48,speed:1.48,angle:.13,wind:.28},
];
// Staggered cloud fields enter the region gradually instead of resetting together.
mist.push(...mist.map((p,i)=>({...p,phase:(p.phase+.5)%1,im:(p.im+1+i%2)%4,alpha:p.alpha*.78,angle:p.angle+.12})));
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v)),lerp=(a,b,t)=>a+(b-a)*t,rad=Math.PI/180;
const placeCopy={};
const order=["geyser","halak","avacha","mayak","opasny","gorely","mishennaya","mutnovsky","sea","russkaya","vach","tolbachik","kuril","klyuch","bystraya","dacha","verblud","airport","monument","tah","vilpass","waterfall","sokoch","malki","asacha","port","brothers","avapass","koryak"];
let meta,low,baseImage,basePixels,renderer,scene,baseTexture,camera,software=false,ctx,canvas,w=1,h=1,dpr=1;
let detailMode=false;let routeIds=[],activeFilter=kmUI.all,searchText="",allowedPoints=new Set(),selected=null,markers=new Map(),chips=new Map(),cells=new Map(),detailCache=new Map(),activeDetails=new Set(),pending=new Map(),moving=false,raf=0,flight=null,idleTimer=0,lastFrame=0,animInput=null,ready=false,anchors=[],needHQ=true,interactionTime=0;
let startedDrawing=false, painted=false, sceneGate=null;
let motionFrame=0;
let state={x:0,z:0,d:400,yaw:36*rad,elev:53*rad},goal={...state};









function markerImage(im,id){
 const src=cardData[id]?.img;
 if(!src)return;
 im.fetchPriority='low';setPreview(im,compactCover(src,96),src)
}



const texFromImg=im=>{const t=new T.Texture(im);t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;t.anisotropy=Math.min(smallAssets()?2:8,renderer.capabilities.getMaxAnisotropy());t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;return t};
function pixels(im){const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const k=c.getContext('2d',{willReadFrequently:true});k.drawImage(im,0,0);return {data:k.getImageData(0,0,c.width,c.height).data,w:c.width,h:c.height,im};}
function sampleGrid(arr,nx,ny,u,v){let x=clamp(u,0,1)*(nx-1),y=clamp(v,0,1)*(ny-1),i=Math.min(nx-2,Math.floor(x)),j=Math.min(ny-2,Math.floor(y)),a=x-i,b=y-j;return lerp(lerp(arr[j*nx+i],arr[j*nx+i+1],a),lerp(arr[(j+1)*nx+i],arr[(j+1)*nx+i+1],a),b)}
function uv(x,z){return [(x/meta.width)+.5,(z/meta.height)+.5]}
function world(u,v){return [(u-.5)*meta.width,(v-.5)*meta.height]}
function rawHeight(x,z,preferDetail=true){const [u,v]=uv(x,z);if(u<0||u>1||v<0||v>1)return 0;if(preferDetail&&localPatch&&withinPatch(localPatch,u,v)){const [a,b,c,d]=localPatch.bounds;return sampleGrid(localPatch.arr,localPatch.n,localPatch.n,(u-a)/(c-a),(v-b)/(d-b));}const i=clamp(Math.floor(u*meta.nx),0,meta.nx-1),j=clamp(Math.floor(v*meta.ny),0,meta.ny-1),k=i+'-'+j,desc=detailCache.get(k);if(preferDetail&&desc&&activeDetails.has(k))return sampleGrid(desc.arr,desc.n,desc.n,u*meta.nx-i,v*meta.ny-j);return sampleGrid(low,meta.gridWidth,meta.gridHeight,u,v)}
function withinPatch(p,u,v){const [a,b,c,d]=p.bounds;return u>=a&&u<=c&&v>=b&&v<=d;}
const terrainScale=()=>lerp(.60,.83,clamp((state.d-35)/240,0,1)); // 2.4× close, 3.3× broad view.
// Compress only the display height above 1350 m. The contour shader uses the original metre values.
function reliefHeight(m){const t=Math.max(m-1350,0);return m-.28*t*t/(t+680)}
const heightAt=(x,z)=>reliefHeight(rawHeight(x,z))*meta.exaggeration*terrainScale()/1000;
function makeGeometry(i,j,n,arr,isDetail,ownTex){
 const pos=new Float32Array(n*n*3),uvs=new Float32Array(n*n*2),idx=new (n*n>65535?Uint32Array:Uint16Array)((n-1)*(n-1)*6);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const p=y*n+x,u=(i+x/(n-1))/meta.nx,v=(j+y/(n-1))/meta.ny;
  pos[p*3]=(u-.5)*meta.width;pos[p*3+1]=(isDetail?arr[p]:low[(j*meta.seg+Math.round(y*meta.seg/(n-1)))*meta.gridWidth+i*meta.seg+Math.round(x*meta.seg/(n-1))])*meta.exaggeration/1000;pos[p*3+2]=(v-.5)*meta.height;
  uvs[p*2]=ownTex?x/(n-1):u;uvs[p*2+1]=ownTex?1-y/(n-1):1-v;
 }
 let at=0;for(let y=0;y<n-1;y++)for(let x=0;x<n-1;x++){const a=y*n+x,b=a+1,c=a+n,d=c+1;idx[at++]=a;idx[at++]=c;idx[at++]=b;idx[at++]=b;idx[at++]=c;idx[at++]=d;}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(uvs,2));g.setIndex(new T.BufferAttribute(idx,1));g.computeBoundingSphere();return g;
}

const easeCloud=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
let atmosphereClock=performance.now();
function stepAir(now=performance.now()){
 if(now<=atmosphereClock)return;const dt=clamp((now-atmosphereClock)/1000,0,.15);atmosphereClock=now;
 if(weatherOn&&cloudsReady&&!document.hidden&&sceneVisible){airTime+=dt;viewport.dataset.weatherTime=airTime.toFixed(2);}
}
function cloudPose(p){
 if(p.steam){
  const phase=airTime*.30+(p.x+p.z)*.087;
  return {x:p.x+.28*Math.sin(phase),z:p.z-.15*Math.sin(phase*.82),y:heightAt(p.x,p.z)+p.lift,w:p.w,h:p.h,alpha:(hikeId?easeCloud(1.7,9,state.d):1)*p.alpha*(.75+.15*Math.sin(phase))};
 }
 // Slow, layered wind. Low banks follow valleys more slowly.
 const weatherTime=airTime*(p.lift<7?.54:.86);
 const flow=Math.sin(airTime*.105+p.phase*6+p.z*.016);
 const travel=Math.max(210,p.w*2.7),t=(p.phase+weatherTime*p.speed/travel)%1,along=(t-.5)*travel;
 const x=p.x+along+.44*flow,z=p.z+along*p.wind+.55*flow+Math.sin(weatherTime*.039+p.phase*6)*p.h*.08;
 const base=(xx,zz)=>reliefHeight(rawHeight(xx,zz,false))*meta.exaggeration*terrainScale()/1000;
 const ground=.30*base(x,z)+.20*base(x-13,z-5)+.20*base(x+13,z+5)+.15*base(x,z+14)+.15*base(x,z-14);
 // Clouds do not turn to face the camera. They drift horizontally above the
 // surface, with slight altitude changes and breathing of the weather field.
 const y=ground+p.lift+.34*Math.sin(weatherTime*.048+p.phase*9);
 const fade=easeCloud(0,.15,t)*(1-easeCloud(.85,1,t));
 const zoomFade=lerp(.24,1,easeCloud(32,112,state.d));
 const camClear=easeCloud(Math.max(10,p.w*.68),Math.max(32,p.w*1.36),Math.hypot(camera.position.x-x,camera.position.y-y,camera.position.z-z));
 const width=p.w*(1+.06*Math.sin(airTime*.086+p.phase*8)),depth=p.h*(1+.07*Math.sin(airTime*.069+p.phase*4));
 const opacity=p.alpha*fade*(.91+.09*Math.sin(airTime*.095+p.phase*11));
 return {x,z,y,w:width,h:depth,alpha:opacity*zoomFade*camClear,shadowAlpha:opacity*lerp(.48,1,zoomFade),angle:p.angle+.035*Math.sin(weatherTime*.022+p.phase*5),lift:y-ground};
}
function shadowPose(q){return {x:q.x+q.lift*1.25,z:q.z+q.lift*.51,w:q.w*1.025,h:q.h*1.04,angle:q.angle}}
function initCloudShadows(){
 if(cloudShadowCanvas)return;
 cloudShadowCanvas=document.createElement('canvas');cloudShadowCanvas.width=768;cloudShadowCanvas.height=612;
 cloudShadowCtx=cloudShadowCanvas.getContext('2d');cloudShadowTexture=new T.CanvasTexture(cloudShadowCanvas);
 cloudShadowTexture.colorSpace=T.NoColorSpace;cloudShadowTexture.wrapS=cloudShadowTexture.wrapT=T.ClampToEdgeWrapping;cloudShadowTexture.minFilter=T.LinearFilter;cloudShadowTexture.magFilter=T.LinearFilter;cloudShadowTexture.generateMipmaps=false;
 contourUniforms.shadow.value=cloudShadowTexture;
}
function updateCloudShadows(){
 if(!cloudsReady||!cloudShadowCtx||performance.now()-lastShadowDraw<80)return;lastShadowDraw=performance.now();
 const c=cloudShadowCtx,cw=cloudShadowCanvas.width,ch=cloudShadowCanvas.height;
 c.clearRect(0,0,cw,ch);c.setTransform(cw/meta.width,0,0,ch/meta.height,cw/2,ch/2);
 for(const p of mist){if(p.steam)continue;const q=cloudPose(p),v=shadowPose(q);c.save();c.translate(v.x,v.z);c.rotate(v.angle);c.globalAlpha=q.shadowAlpha;c.drawImage(cloudShadowImages[p.im],-v.w/2,-v.h/2,v.w,v.h);c.restore();}
 c.globalAlpha=1;c.setTransform(1,0,0,1,0,0);cloudShadowTexture.needsUpdate=true;
}
function updateAtmosphere(){
 contourUniforms.time.value=airTime;
 updateCloudShadows();
 for(const {p,sprite} of cloudSprites){
  const q=cloudPose(p);sprite.position.set(q.x,q.y,q.z);sprite.scale.set(q.w,q.h,1);
  if(p.steam){sprite.material.opacity=q.alpha*.52;continue;}
  sprite.rotation.set(-Math.PI/2,0,0);sprite.rotateZ(-q.angle);sprite.material.opacity=q.alpha*.52;sprite.visible=q.alpha>.008;
 }
}
function makeBoardGpu(){
 const deskTex=texFromImg(deskImage);deskTex.wrapS=deskTex.wrapT=T.RepeatWrapping;deskTex.repeat.set(28,28);
 const table=new T.Mesh(new T.PlaneGeometry(5200,5200),new T.MeshBasicMaterial({map:deskTex,fog:false}));table.rotation.x=-Math.PI/2;table.position.y=TABLE;scene.add(table);
 const shadowTex=texFromImg(shadowImage);const shadow=new T.Mesh(new T.PlaneGeometry(meta.width+RIM*2+55,meta.height+RIM*2+55),new T.MeshBasicMaterial({map:shadowTex,transparent:true,opacity:.8,depthWrite:false,fog:false}));shadow.rotation.x=-Math.PI/2;shadow.position.set(6,TABLE+.025,8);scene.add(shadow);
 const rimTex=texFromImg(rimImage);rimTex.wrapS=rimTex.wrapT=T.RepeatWrapping;rimTex.repeat.set(12,10);
 const topMat=new T.MeshBasicMaterial({map:rimTex,color:'#f2e9d7'});
 const sideMat=c=>new T.MeshBasicMaterial({color:c});
 const slab=new T.Mesh(new T.BoxGeometry(meta.width+RIM*2,BOARD_TOP-BOARD_BOTTOM,meta.height+RIM*2),[sideMat('#a59679'),sideMat('#c7b899'),topMat,sideMat('#8f8067'),sideMat('#97866a'),sideMat('#c3b294')]);
 slab.position.y=(BOARD_TOP+BOARD_BOTTOM)/2;scene.add(slab);
 // Layered-paper cut edge: two extremely thin lower bands give the atlas a tangible profile.
 for(const [dy,c] of [[-.67,'#c4b397'],[-1.95,'#93836c']]){
  const layer=new T.Mesh(new T.BoxGeometry(meta.width+RIM*2+.18,.13,meta.height+RIM*2+.18),new T.MeshBasicMaterial({color:c}));layer.position.y=dy;scene.add(layer);
 }
 const water=new T.Mesh(new T.PlaneGeometry(meta.width,meta.height).rotateX(-Math.PI/2),mapMaterial(null,true));water.position.y=WATER_Y;scene.add(water);
 // A fine ink frame & ruled geographical ticks, on the paper margin and not on the terrain.
 let lineCoords=[];const add=(a,b)=>lineCoords.push(...a,...b);
 const rect=(wx,hz,y)=>{const a=[-wx,y,-hz],b=[wx,y,-hz],c=[wx,y,hz],d=[-wx,y,hz];add(a,b);add(b,c);add(c,d);add(d,a)};
 rect(meta.width/2+2,meta.height/2+2,FRAME_Y);rect(meta.width/2+RIM-3.8,meta.height/2+RIM-3.8,FRAME_Y);
 for(let i=0;i<=meta.nx*2;i++){const x=-meta.width/2+i*meta.width/(meta.nx*2),len=i%4===0?5.0:2.5;add([x,FRAME_Y+.001,-meta.height/2-2],[x,FRAME_Y+.001,-meta.height/2-2-len]);add([x,FRAME_Y+.001,meta.height/2+2],[x,FRAME_Y+.001,meta.height/2+2+len]);}
 for(let i=0;i<=meta.ny*2;i++){const z=-meta.height/2+i*meta.height/(meta.ny*2),len=i%4===0?5.0:2.5;add([-meta.width/2-2,FRAME_Y+.001,z],[-meta.width/2-2-len,FRAME_Y+.001,z]);add([meta.width/2+2,FRAME_Y+.001,z],[meta.width/2+2+len,FRAME_Y+.001,z]);}
 const inkG=new T.BufferGeometry();inkG.setAttribute('position',new T.Float32BufferAttribute(lineCoords,3));scene.add(new T.LineSegments(inkG,new T.LineBasicMaterial({color:'#8e8067',transparent:true,opacity:.64})));
 // Vertical actual DEM cross-section at the map perimeter. Peaks at the cropped northern edge are cut into a physical slab instead of disappearing into the ocean.
 for(const side of ['n','e','s','w']){
  const n=side==='n'||side==='s'?meta.gridWidth:meta.gridHeight,ps=[],ix=[];
  for(let k=0;k<n;k++){let i=side==='e'?meta.gridWidth-1:side==='w'?0:k,j=side==='n'?0:side==='s'?meta.gridHeight-1:k;
   const [x,z]=world(i/(meta.gridWidth-1),j/(meta.gridHeight-1));const yy=low[j*meta.gridWidth+i]*meta.exaggeration/1000;ps.push(x,yy,z,x,BOARD_TOP,z);if(k<n-1){const a=k*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(ix);const mesh=new T.Mesh(g,new T.MeshBasicMaterial({color:side==='e'||side==='s'?'#9c8b70':'#b8a98d',side:T.DoubleSide}));scene.add(mesh);skirtMeshes.push(mesh);
 }

}

// Water on a single continuous plane and filtered contours. Terrain texture has transparent open water.
const contourUniforms={localBounds:{value:new T.Vector4(1,1,-1,-1)},step:{value:200},opacity:{value:1},time:{value:0},waves:{value:1},grain:{value:null},material:{value:0},shore:{value:null},worldSize:{value:null},seaDetail:{value:1},ocean:{value:null},shadow:{value:null}};
function contourStep(){if(localPatch&&hikeId&&state.d<7)return state.d<1.10?5:state.d<2.8?10:20;return state.d>300?1000:state.d>180?500:state.d>85?200:state.d>20?100:50;}
const contourOpacity=()=>1-clamp((state.d-145)/180,0,1);
function mapMaterial(texture,ocean=false,local=false){
 const mat=new T.MeshBasicMaterial(texture?{map:texture}:{color:'#8ca5ae'});
 mat.extensions={derivatives:true};
 mat.polygonOffset=true;mat.polygonOffsetFactor=ocean?-1:-2;mat.polygonOffsetUnits=ocean?-1:-2;
 mat.onBeforeCompile=shader=>{
  shader.uniforms.uLocalBounds=contourUniforms.localBounds;shader.uniforms.uContourStep=contourUniforms.step;shader.uniforms.uContourOpacity=contourUniforms.opacity;shader.uniforms.uAtmosTime=contourUniforms.time;shader.uniforms.uWaves=contourUniforms.waves;shader.uniforms.uMaterialTex=contourUniforms.grain;shader.uniforms.uMaterialStrength=contourUniforms.material;shader.uniforms.uShoreTex=contourUniforms.shore;shader.uniforms.uWorldSize=contourUniforms.worldSize;shader.uniforms.uSeaDetail=contourUniforms.seaDetail;shader.uniforms.uOceanTex=contourUniforms.ocean;shader.uniforms.uCloudShadow=contourUniforms.shadow;
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying float vHeightM;varying vec3 vAtlasWorld;').replace('#include <begin_vertex>','#include <begin_vertex>\nvHeightM=position.y*'+(1000/meta.exaggeration).toFixed(4)+';float highPart=max(vHeightM-1350.,0.); transformed.y-=0.28*highPart*highPart/(highPart+680.)*0.004;vAtlasWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float vHeightM;varying vec3 vAtlasWorld;uniform vec4 uLocalBounds;uniform float uContourStep;uniform float uContourOpacity;uniform float uAtmosTime;uniform float uWaves;uniform sampler2D uMaterialTex;uniform float uMaterialStrength;uniform sampler2D uShoreTex;uniform vec2 uWorldSize;uniform float uSeaDetail;uniform sampler2D uOceanTex;uniform sampler2D uCloudShadow;').replace('#include <map_fragment>',`#include <map_fragment>
   // Continuous shelf colour and wind-driven, derivative-filtered sea normals.
   vec2 seaUV=vec2(vAtlasWorld.x/uWorldSize.x+.5,.5-vAtlasWorld.z/uWorldSize.y);
   vec3 waterColor=texture2D(uOceanTex,seaUV).rgb;
   vec2 flow=vec2(vAtlasWorld.x*.041+vAtlasWorld.z*.015,vAtlasWorld.z*.107-vAtlasWorld.x*.027);
   float n1=texture2D(uMaterialTex,flow+vec2(uAtmosTime*.006,-uAtmosTime*.004)).r-.5;
   float n2=texture2D(uMaterialTex,flow.yx*1.74+vec2(.31,uAtmosTime*.003+.79)).r-.5;
   float surface=(n1*.72+n2*.28)*uSeaDetail;
   float shelf=smoothstep(.235,.455,waterColor.g);
   waterColor*=mix(vec3(.68,.81,.79),vec3(.81,.94,.88),shelf);
   waterColor=mix(waterColor,vec3(.38,.39,.39),.46)+surface*.021;
   vec3 eye=normalize(cameraPosition-vAtlasWorld);
   float p1=vAtlasWorld.x*.45+vAtlasWorld.z*1.82+uAtmosTime*.63;
   float p2=vAtlasWorld.x*1.39-vAtlasWorld.z*.65-uAtmosTime*.37;
   float waveA=sin(p1+n1*2.9)*(1.0-smoothstep(.35,1.8,fwidth(p1)));
   float waveB=cos(p2+n2*2.4)*(1.0-smoothstep(.35,1.8,fwidth(p2)));
   vec3 surfN=normalize(vec3((waveA*.017+n1*.11)*uWaves,1.0,(waveB*.022+n2*.12)*uWaves));
   vec3 halfSun=normalize(normalize(vec3(-.73,.61,-.30))+eye);
   float shin=max(0.0,dot(surfN,halfSun));
   float broad=pow(shin,13.0)*.20;
   float shine=pow(shin,88.0)*(.45+.25*n1);
   float fresnel=pow(1.0-max(0.0,eye.y),4.0);
   waterColor=mix(waterColor,vec3(.34,.48,.51),fresnel*.14);
   waterColor+=vec3(.88,.77,.58)*(broad+shine);
   ${ocean?'diffuseColor=vec4(waterColor,1.0);':`
   ${local?'':'if(vAtlasWorld.x>uLocalBounds.x && vAtlasWorld.z>uLocalBounds.y && vAtlasWorld.x<uLocalBounds.z && vAtlasWorld.z<uLocalBounds.w)discard;'}
   float terrainAlpha=diffuseColor.a;
   // The open sea must never share the depth layer with the terrain triangles.
   if(terrainAlpha<0.022)discard;
   // Seamless mineral material, mip-filtered and fading at distance. Flat valleys retain fine grain.
   float grain1=texture2D(uMaterialTex,vAtlasWorld.xz*.072).r-.5;
   float grain2=texture2D(uMaterialTex,vAtlasWorld.xz*.217+vec2(.17,.39)).r-.5;
   vec3 surf=normalize(cross(dFdx(vAtlasWorld),dFdy(vAtlasWorld)));
   float rough=1.0-abs(surf.y);
   float wash=texture2D(uMaterialTex,vAtlasWorld.xz*.013+vec2(.28,.17)).r-.5;
   float fleck=grain1*.66+grain2*.34;
   float altitude=vHeightM+wash*620.+fleck*270.;
   float forest=1.-smoothstep(80.,730.,altitude);
   float meadow=smoothstep(380.,860.,altitude)*(1.-smoothstep(900.,1380.,altitude));
   float snow=smoothstep(1160.,1650.,altitude+wash*370.-rough*300.);
   vec3 col=diffuseColor.rgb;
   float pigment=smoothstep(-.10,.022,col.r-col.b);
   vec3 tint=mix(vec3(.90,.925,.89),vec3(.63,.78,.73),smoothstep(-.16,.19,wash+fleck*.6));
   vec3 mineral=mix(vec3(.98,.97,1.045),vec3(.98,.923,.84),meadow);
   mineral=mix(mineral,tint,forest);
   vec3 painted=col*mineral+vec3(.014,.019,.028);
   painted=mix(painted,vec3(.97,1.,1.035)*(col.g*1.38+.104),snow);
   diffuseColor.rgb=mix(col,painted,pigment)*(1.+(fleck*.26+wash*.08)*uMaterialStrength);
   float level=vHeightM/uContourStep;
   float f=max(fwidth(level),.00003);
   float minor=1.0-smoothstep(f*.22,f*.70,abs(fract(level+.5)-.5));
   float majorLevel=level/5.0;
   float mf=max(fwidth(majorLevel),.00003);
   float major=1.0-smoothstep(mf*.32,mf*.90,abs(fract(majorLevel+.5)-.5));
   float fade=1.0-smoothstep(.09,.27,f);
   float mFade=1.0-smoothstep(.09,.27,mf);
   float ink=clamp((minor*.16*fade+major*.22*mFade)*smoothstep(8.0,35.0,vHeightM)*uContourOpacity,0.0,.34);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.085,.064),ink);
   diffuseColor=vec4(mix(waterColor,diffuseColor.rgb,terrainAlpha),1.0);
   `}
   float cloudShade=texture2D(uCloudShadow,seaUV).a;
   diffuseColor.rgb*=1.0-cloudShade*.22;
  `);
 };
 mat.customProgramCacheKey=()=>ocean?'atlas-ocean-v21':local?'atlas-local-land-v21':'atlas-contour-land-v21';
 return mat;
}
function installCloudsGpu(){
 if(!renderer||!cloudsReady||cloudSprites.length)return;
 cloudMaps=cloudImages.map(texFromImg);
 const geom=new T.PlaneGeometry(1,1);
 for(const p of mist){
  const q=cloudPose(p);
  if(p.steam){const sprite=new T.Sprite(new T.SpriteMaterial({map:cloudMaps[4+p.im],transparent:true,opacity:q.alpha,depthWrite:false,fog:true}));sprite.position.set(q.x,q.y,q.z);sprite.scale.set(q.w,q.h,1);scene.add(sprite);cloudSprites.push({p,sprite});continue;}
  const mat=new T.MeshBasicMaterial({map:cloudMaps[p.im],transparent:true,depthWrite:false,side:T.DoubleSide,opacity:q.alpha,fog:false,alphaTest:.008});
  const sprite=new T.Mesh(geom,mat);sprite.rotation.x=-Math.PI/2;sprite.rotateZ(-p.angle);sprite.position.set(q.x,q.y,q.z);sprite.scale.set(q.w,q.h,1);
  scene.add(sprite);cloudSprites.push({p,sprite});
 }
 updateCloudShadows();
}

async function createGpu(){
 try{
  renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:lite?'low-power':'high-performance',failIfMajorPerformanceCaveat:false});
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor(0x5c564c,1);renderer.setPixelRatio(renderRatio());
  viewport.appendChild(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();switchToCPU();});
  scene=new T.Scene();scene.background=new T.Color('#5b554b');scene.fog=new T.FogExp2('#e6d9c3',.00044);
  baseTexture=texFromImg(baseImage);grainTexture=texFromImg(grainImage);grainTexture.colorSpace=T.NoColorSpace;grainTexture.wrapS=grainTexture.wrapT=T.RepeatWrapping;grainTexture.needsUpdate=true;contourUniforms.grain.value=grainTexture;shoreTexture=texFromImg(shoreImage);shoreTexture.colorSpace=T.NoColorSpace;contourUniforms.shore.value=shoreTexture;contourUniforms.worldSize.value=new T.Vector2(meta.width,meta.height);oceanTexture=texFromImg(oceanImage);contourUniforms.ocean.value=oceanTexture;initCloudShadows();
  baseMat=mapMaterial(baseTexture);
  makeBoardGpu();
  await pauseWork();let slabStart=performance.now();
  for(let j=0;j<meta.ny;j++){ for(let i=0;i<meta.nx;i++){const key=i+'-'+j;let coastal=!!meta.cells[key];if(!coastal){for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(meta.cells[(i+dx)+'-'+(j+dy)])coastal=true;}if(!coastal)continue;const mesh=new T.Mesh(makeGeometry(i,j,meta.seg+1,null,false,false),baseMat);mesh.frustumCulled=true;scene.add(mesh);cells.set(key,{mesh,i,j,detail:null});}
  if(performance.now()-slabStart>=7){await pauseWork();slabStart=performance.now()} }
  objects?.initGpu(scene);return true;
 }catch(e){console.warn('WebGL unavailable:',e.message);try{renderer?.domElement?.remove();renderer?.dispose()}catch{}renderer=null;return false;}
}
function* pigmentRows(img,arr,n,m){
 if(!img||img.colored)return img;
 const c=document.createElement('canvas'),W=c.width=img.width,H=c.height=img.height,k=c.getContext('2d');
 k.drawImage(img,0,0);const buf=k.getImageData(0,0,W,H),p=buf.data;
 const clip=t=>Math.min(1,Math.max(0,t));
 let last=performance.now();for(let y=0;y<H;y++){if(!(y%16)&&performance.now()-last>8){yield;last=performance.now()}
 const gy=y*(m-1)/(H-1),j=Math.min(m-2,gy|0),v=gy-j;
 for(let x=0,i=y*W*4;x<W;x++,i+=4){
 if(!p[i+3])continue;
 if(!arr){let t=clip((p[i+1]-126)/54);p[i]*=.91+.07*t;p[i+1]*=.94+.04*t;p[i+2]*=.90+.04*t;for(let j=i;j<i+3;j++)p[j]=p[j]*.54+76;continue}
 const gx=x*(n-1)/(W-1),l=Math.min(n-2,gx|0),u=gx-l,a=j*n+l;
 let e=(arr[a]*(1-u)+arr[a+1]*u)*(1-v)+(arr[a+n]*(1-u)+arr[a+n+1]*u)*v;
 let g=clip((p[i]-p[i+2]+12)/25),f=clip((730-e)/650)*g,t=clip((e-1160)/490)*g,h=clip(1-Math.abs(e-900)/500)*g;
 let grain=(((x*193+y*743+x*y*37)&255)/255-.5)*6;
 p[i]=p[i]*(1-.13*f-.01*h)+grain+26*t;p[i+1]=p[i+1]*(1-.08*f-.045*h)+grain+47*t;p[i+2]=p[i+2]*(1-.095*f-.059*h)+grain+69*t;
 }}k.putImageData(buf,0,0);c.colored=true;return c;
}
function pigmentMap(...a){const g=pigmentRows(...a);let item;do{item=g.next()}while(!item.done);return item.value}
async function pigmentAsync(...a){const g=pigmentRows(...a);for(;;){const item=g.next();if(item.done)return item.value;await pauseWork()}}

function switchToCPU(){
 baseImage=pigmentMap(baseImage,low,meta.gridWidth,meta.gridHeight);oceanImage=pigmentMap(oceanImage,null,1,1);
 if(software)return;
 renderer?.domElement?.remove();software=true;renderer=null;lite=true;
 canvas=document.createElement('canvas');viewport.append(canvas);ctx=canvas.getContext('2d',{alpha:false,desynchronized:false});weatherCanvas=document.createElement('canvas');weatherCanvas.setAttribute('aria-hidden','true');weatherCanvas.style.cssText='position:absolute;inset:0;pointer-events:none';viewport.append(weatherCanvas);weatherCtx=weatherCanvas.getContext('2d',{alpha:true});basePixels=pixels(baseImage);resize();invalidate(true);
}
function getHome(overview=false){
 const u=((158.75+180)/360-meta.mercator[0])/(meta.mercator[2]-meta.mercator[0]);const my=(1-Math.asinh(Math.tan(53.12*rad))/Math.PI)/2;const v=(my-meta.mercator[1])/(meta.mercator[3]-meta.mercator[1]);const [x,z]=world(u,v);
 return overview?{x:w<600?26:33,z:17,d:Math.min(maxDistance(),420),yaw:8*rad,elev:67*rad}:{x:x-24,z:z+5,d:w/h<.85?206:176,yaw:49*rad,elev:32*rad};
}
function minDistance(s){return Math.min(trailLimit(s),regionalLimit(s))}
function regionalLimit(s){if(!meta)return MIN_DISTANCE;const [u,v]=uv(s.x,s.z);if(['verblud','dacha'].some(id=>hikeTerrain[id]&&withinPatch(hikeTerrain[id],u,v)))return 2.4;return Object.values(hikeTerrain).some(p=>withinPatch(p,u,v))?LOCAL_MIN_DISTANCE:MIN_DISTANCE;}
function clampState(s){
 s.d=clamp(s.d,minDistance(s),maxDistance());
 // Keep the atlas in view rather than flying beyond its tabletop at regional scale.
 const spread=clamp((s.d-140)/300,0,1),mx=8+spread*Math.min(140,90*Math.max(1,w/h)),mz=8+spread*120;
 s.x=clamp(s.x,-meta.width/2+mx,meta.width/2-mx);s.z=clamp(s.z,-meta.height/2+mz,meta.height/2-mz);
 s.elev=clamp(s.elev,lerp(30,57,spread)*rad,82*rad);
}
function updateCamera(){
 contourUniforms.step.value=contourStep();contourUniforms.opacity.value=contourOpacity();contourUniforms.waves.value=(lite?.25:1)*(1-clamp((state.d-105)/155,0,1));contourUniforms.seaDetail.value=.18+.82*(1-clamp((state.d-115)/280,0,1));contourUniforms.material.value=1-clamp((state.d-70)/140,0,1);
 const dock=detailMode&&((hikeId&&selected===hikeId)||['kuril','klyuch'].includes(selected))&&!$('card').hidden;
 if(!trailCamera()){if(dock)camera.setViewOffset(w,h,w>720?143:0,w>720?0:Math.min(h*.18,116),w,h);else if(camera.view?.enabled)camera.clearViewOffset();}
 camera.aspect=w/h;camera.near=Math.max(.025,state.d*.045);camera.far=3000;camera.updateProjectionMatrix();const ground=heightAt(state.x,state.z);let targetY=ground*(['verblud','dacha','avapass'].includes(hikeId)||selected==='klyuch'?1:.86)+(hikeId==='koryak'?1.5:0);
 if(hikeId&&detailMode)targetY=cameraCenterY(ground);
 const radius=state.d*Math.cos(state.elev),px=state.x+Math.sin(state.yaw)*radius,pz=state.z+Math.cos(state.yaw)*radius;
 const py=Math.max(targetY+state.d*Math.sin(state.elev),heightAt(px,pz)+Math.min(3,state.d*.06));
 camera.position.set(px,py,pz);camera.lookAt(state.x,targetY,state.z);camera.updateMatrixWorld(true);
 if(renderer){if(localMesh)localMesh.scale.y=terrainScale();scene.fog.density=state.d<70?.00024:.00040;for(const sk of skirtMeshes)sk.scale.y=terrainScale();updateAtmosphere();for(const c of cells.values()){c.mesh.scale.y=terrainScale();if(c.detail)c.detail.scale.y=terrainScale();}objects?.update();}
}
function pointProject(x,y,z){const v=new T.Vector3(x,y,z).project(camera);return {x:(v.x+1)*w/2,y:(1-v.y)*h/2,z:v.z,visible:v.z>=-1&&v.z<=1}}
function cameraGround(px,py){const ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(px/w*2-1,-py/h*2+1),camera);const o=ray.ray.origin,dir=ray.ray.direction;if(dir.y>-.025)return null;let t=-o.y/dir.y;for(let i=0;i<5;i++){const x=o.x+t*dir.x,z=o.z+t*dir.z;const ty=heightAt(x,z);t=(ty-o.y)/dir.y;}return {x:o.x+t*dir.x,z:o.z+t*dir.z}}
function orientDiff(a,b){return Math.atan2(Math.sin(b-a),Math.cos(b-a))}
function fly(to,duration=720){atlas.classList.add("map-used");clampState(to);flight={from:{...state},to:{...to},start:performance.now(),duration};goal={...to};interactionTime=performance.now();invalidate();}
function closeCard(){detachWalk(false);mountAlbum();lastHit=null;requestedHike=null;if(hikeId)clearHike();detailMode=false;clearInterval(galleryTimer);clearTimeout(cardHoverTimer);clearTimeout(markerHoverTimer);markerHoverTimer=0;hoveringCard=false;hoverCardId=null;selected=null;$('card').classList.remove('card-left','is-preview');$('card').hidden=true;$('cardImage').removeAttribute('src');cardImages=[];syncTrip();for(const b of chips.values())b.classList.remove('is-focus');}
function showGallery(i){if(!cardImages.length){mountAlbum();$('cardMedia').hidden=true;$('cardImage').removeAttribute('src');return;}$('cardMedia').hidden=false;galleryIndex=(i+cardImages.length)%cardImages.length;const source=albums.get(selected)?.get(cardImages[galleryIndex]);
 if(source){usePhoto(source,resized(srcOf(source),routeWidth()),'auto');mountAlbum(source)}
 else{mountAlbum();const img=$('cardImage');img.alt=altByUrl.get(cardImages[galleryIndex])||cardData[selected]?.imgAlt||$('cardName').textContent;const full=new URL(cardImages[galleryIndex],baseURL).href;setPreview(img,compactCover(full,coverElements.has(full)?480:routeWidth()),full)}$('cardPrev').hidden=$('cardNext').hidden=cardImages.length<2;$('cardCount').textContent=cardImages.length>1?kmUI.photo+(galleryIndex+1)+' / '+cardImages.length:'';}
function renderCard(p){resetStopText();clearInterval(galleryTimer);const c=cardData[p.id],cp=placeCopy[p.id]||[kmUI.place,''];const old=c?.source===kmUI.oldSource;$('cardType').textContent=c?.cat||cp[0];$('cardName').textContent=c?.title||p.name;$('cardDescription').textContent=c?.desc||cp[1];const article=c?.article&&c.article!=='#'?c.article:null;
 const a=$('cardLink');a.hidden=!article;a.parentElement.hidden=!article;
 if(article){a.href=article;a.textContent=innerWidth<=760?kmUI.more:kmUI.morePlace}else a.removeAttribute('href');
 $('card').classList.toggle('has-article',!!article);
 $('card').hidden=false;cardImages=[...new Set((c?.gallery?.length?c.gallery:c?.img?[c.img]:[]).filter(Boolean))];showGallery(0);syncRouteCard();if(cardImages.length>1&&!stillAir&&!conserveData)galleryTimer=setInterval(()=>{if(!$('card').hidden&&!document.hidden)showGallery(galleryIndex+1)},5200);}
function selectPoint(p,go=false,preview=false){
 if(p&&!preview)wakeMap();
 if(!p||!Object.hasOwn(cardData,p.id))return;
 clearTimeout(cardHoverTimer);clearTimeout(markerHoverTimer);markerHoverTimer=0;
 if(!$('routePanel').hidden){if(preview)return;panel(false)}
 if(!preview){
  stopFlight();goal={...state};
  if(hikeId&&hikeId!==p.id){requestedHike=null;detachWalk(false);clearHike()}
  detailMode=go||hikeId===p.id;
 }
 const same=selected===p.id&&!$('card').hidden;
 hoverCardId=preview?p.id:null;selected=p.id;
 const card=$('card');$('hikeHud').hidden=hikeId!==p.id;card.classList.toggle('is-preview',preview);
 const marker=markers.get(p.id);
 if(!same){card.classList.toggle('card-left',w>=720&&marker?.anchor?.x>w*.56);renderCard(p);}
 for(const [id,b] of chips)b.classList.toggle('is-focus',id===p.id);
 syncTrip();
 if(!preview&&hikeId===p.id){$('hikeHud').hidden=false;}
 updateHint();
 invalidate();
}
function showFromList(p){
 if(!p)return;
 selectPoint(p,false);
 if(hikes[p.id]){focusPlace(p);return}
 const [x,z]=world(p.u,p.v),v=pointProject(x,heightAt(x,z),z);
 if(!v.visible||v.x<55||v.x>w-48||v.y<58||v.y>h*(w<720?.56:.86))panToPlace(p);
}
// Geographically referenced walking and approach routes. No straight-line itinerary is shown in local mode.
function clearHike(){detachWalk();requestedHike=null;releaseFit();fitShift={x:0,y:0};
 hikeId=null;updateHint();detailMode=false;atlas.classList.remove('hike-focus');resetHikePlayback();hikeLoadToken++;hikePending=null;
 if(localMesh){scene?.remove(localMesh);localMesh.geometry.dispose();localMesh.material.dispose();localMesh.material.map?.dispose();localMesh=null}
 localPatch=null;syncTrailPixels();contourUniforms.localBounds.value.set(1,1,-1,-1);
 $('hikeHud').hidden=true;$('hikeHalo').setAttribute('d','');$('hikeTrack').setAttribute('d','');$('hikeProgress').setAttribute('d','');$('hikeEnds').setAttribute('d','');
}
function prepareHikes(){
 const locations={"vach":[53.072771,157.928403],"opasny":[52.480464,158.127428],"mishennaya":[53.04239,158.638211],"mayak":[52.889008,158.708253],"avacha":[53.25618,158.83647],"tolbachik":[55.817289,160.370309],"gorely":[52.55883,158.037005],"verblud":[53.272193,158.764469],"dacha":[52.530736,158.192206],"koryak":[53.320676,158.712058],"avapass":[53.279964,158.77121],"geyser":[54.43607,160.1365],"tah":[53.08037,157.91539]};
 for(const p of meta.points){
  if(!locations[p.id])continue;
  const [lat,lon]=locations[p.id],[a,b,c,d]=meta.mercator;
  p.lat=lat;p.lng=lon;p.u=((lon+180)/360-a)/(c-a);p.v=((1-Math.asinh(Math.tan(lat*rad))/Math.PI)/2-b)/(d-b);
 }
 
 for(const [id,q] of Object.entries(hikes)){
  q.world=q.coordinates.map(([lat,lon])=>{const [a,b,c,d]=meta.mercator;return world(((lon+180)/360-a)/(c-a),((1-Math.asinh(Math.tan(lat*rad))/Math.PI)/2-b)/(d-b));});
  q.meters=[0];for(let i=1;i<q.world.length;i++)q.meters.push(q.meters[i-1]+Math.hypot(q.world[i][0]-q.world[i-1][0],q.world[i][1]-q.world[i-1][1]));
  const xs=q.world.map(p=>p[0]),zs=q.world.map(p=>p[1]);q.bounds=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)];q.x=(q.bounds[0]+q.bounds[2])/2;q.z=(q.bounds[1]+q.bounds[3])/2;
 }
}
function installLocal(p){
 if(!renderer)return;
 const n=p.n,[a,b,c,d]=p.bounds,pos=new Float32Array(n*n*3),uvs=new Float32Array(n*n*2),idx=new(n*n>65535?Uint32Array:Uint16Array)((n-1)*(n-1)*6);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*n+i,u=i/(n-1),v=j/(n-1),[x,z]=world(lerp(a,c,u),lerp(b,d,v));pos[k*3]=x;pos[k*3+1]=p.arr[k]*meta.exaggeration/1000;pos[k*3+2]=z;uvs[k*2]=u;uvs[k*2+1]=1-v;}
 let at=0;for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const k=j*n+i;idx[at++]=k;idx[at++]=k+n;idx[at++]=k+1;idx[at++]=k+1;idx[at++]=k+n;idx[at++]=k+n+1;}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(uvs,2));g.setIndex(new T.BufferAttribute(idx,1));g.computeBoundingSphere();
 localMesh=new T.Mesh(g,mapMaterial(texFromImg(p.im),false,true));localMesh.scale.y=terrainScale();scene.add(localMesh);
 const [x0,z0]=world(a,b),[x1,z1]=world(c,d);const overlap=Math.min(.32,(x1-x0)*.067,(z1-z0)*.067);contourUniforms.localBounds.value.set(x0+overlap,z0+overlap,x1-overlap,z1-overlap);
}
function bounded(p,ms){let timer;return Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Timeout')),ms)})]).finally(()=>clearTimeout(timer))}
// Load the full grid just for the current hike. Fall back to the light patch on a slow connection.
async function loadLocal(id){
 const cfg=hikeTerrain[id];
 if(!cfg||hikeFailed.has(id)||hikePending===id||localPatch?.id===id)return;
 hikePending=id;const token=++hikeLoadToken;
 try{
  const path=ASSET+'hikes/'+(id==='avapass'?'verblud':id);
  for(const litePatch of [false,true]){
   if(token!==hikeLoadToken||hikeId!==id)return;
   try{
    const base=path+(litePatch?'-lite':''),n=litePatch?cfg.liteN:cfg.n;
    const [arr,im]=await bounded(Promise.all([fetchBin(base+'.bin'),loadImg(base+'.webp','high')]),litePatch?3800:4900);
    if(arr.length!==n*n)throw Error('Local DEM dimensions');
    if(token!==hikeLoadToken||hikeId!==id)return;
    const patch={...cfg,id,n,sourceN:n,arr,im:software?pigmentMap(im,arr,n,n):im};
    if(!litePatch&&n<=257&&hikes[id].km<1)smoothPatch(patch);
    if(!litePatch)patch.im=shadeRelief(patch);
    localPatch=patch;installLocal(patch);syncTrailPixels();
    refitHike();needHQ=true;invalidate(true);return;
   }catch(e){if(litePatch)throw e;}
  }
 }catch(e){if(token===hikeLoadToken){hikeFailed.add(id);console.warn('Local elevation:',e.message);refitHike();invalidate(true);}}
 finally{if(token===hikeLoadToken)hikePending=null;}
}
// Smooth the two shortest walks at high zoom, with bounded cubic interpolation between DEM samples.
function smoothPatch(p){
 const m=p.n,n=m*2-1;
 const a=new Float32Array(m*n),b=new Float32Array(n*n),smoothed=Float32Array.from(p.arr);
 for(let j=1;j<m-1;j++)for(let i=1;i<m-1;i++){
  const k=j*m+i,z=p.arr;
  smoothed[k]=(4*z[k]+2*(z[k-1]+z[k+1]+z[k-m]+z[k+m])+z[k-m-1]+z[k-m+1]+z[k+m-1]+z[k+m+1])/16;
 }
 function row(source,target,offset,out,stride){
  for(let i=0;i<m;i++){
   const k=offset+i*stride,t=out+i*2*stride,l=source[k];
   target[t]=l;if(i===m-1)continue;
   const r=source[k+stride];
   target[t+stride]=clamp((9*(l+r)-source[k-(i?stride:0)]-source[k+(i+2<m?2:1)*stride])/16,Math.min(l,r),Math.max(l,r));
  }
 }
 for(let y=0;y<m;y++)row(smoothed,a,y*m,y*n,1);
 for(let x=0;x<n;x++)row(a,b,x,x,n);
 p.arr=b;p.n=n;
}
// Directional relief from the local DEM. Bake once per selection for both renderers.
function shadeRelief(p){
 const n=p.n,a=p.arr,stepX=(p.bounds[2]-p.bounds[0])*meta.width*1000/(n-1),stepZ=(p.bounds[3]-p.bounds[1])*meta.height*1000/(n-1);
 const light=document.createElement('canvas'),out=document.createElement('canvas');
 light.width=light.height=n;out.width=p.im.width;out.height=p.im.height;
 const ctx=light.getContext('2d'),buf=ctx.createImageData(n,n);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const k=y*n+x,l=Math.min(x,2),r=Math.min(n-1-x,2),t=Math.min(y,2),b=Math.min(n-1-y,2);
  const dx=(a[k+r]-a[k-l])/((r+l)*stepX),dz=(a[k+n*b]-a[k-n*t])/((b+t)*stepZ);
  const lightness=(.76*dx+.64*dz)/Math.sqrt(.13+dx*dx+dz*dz);
  const hue=128+lightness*(p.n>400?88:57),i=k*4;
  buf.data[i]=hue;buf.data[i+1]=hue;buf.data[i+2]=hue;buf.data[i+3]=255;
 }
 ctx.putImageData(buf,0,0);
 const tex=out.getContext('2d');tex.drawImage(p.im,0,0);tex.globalCompositeOperation='soft-light';tex.globalAlpha=.76;tex.imageSmoothingQuality='high';
 tex.drawImage(light,0,0,out.width,out.height);
 tex.globalCompositeOperation='destination-in';tex.globalAlpha=1;tex.drawImage(p.im,0,0);
 return out;
}
function activateHike(id){
 if(!hikes[id]||hikeId===id)return;
 clearHike();hikeId=id;updateHint();detailMode=false;hikeFailed.delete(id);atlas.classList.add('hike-focus');loadLocal(id);
 if((selected!==id||$('card').hidden))selectPoint(pointById(id),false);
 detailMode=true;attachWalk(id);$('hikeHud').hidden=selected!==hikeId;
}
function chooseHike(){
 const target=flight?.to||goal;
 if(target.d>49){if(hikeId)clearHike();return}
 if(!selected||hoverCardId||!hikes[selected]||flight?.panOnly)return;
 const q=hikes[selected],cfg=hikeTerrain[selected],[u,v]=uv(target.x,target.z);
 const [x,z]=world(pointById(selected).u,pointById(selected).v);
 const near=Math.hypot(target.x-x,target.z-z)<target.d*.42||Math.hypot(target.x-q.x,target.z-q.z)<target.d*.42;
 if(near||cfg&&withinPatch(cfg,u,v)){
  if(target.d<=35&&hikeId!==selected){
   if(!moving)focusPlace(pointById(selected));
  }
 }else if(hikeId)clearHike();
}
function clearHikeLines(){
 bead.hidden=true;
 for(const id of ['hikeHalo','hikeTrack','hikeProgress','hikeEnds','hikeHead'])$(id).setAttribute('d','');
}
function resetHikePlayback(){
 hikeStarted=0;hikeProgress=0;hikeLastTick=0;
 $('hikeHud').dataset.progress='0';clearHikeLines();
}
function renderHike(){
 const q=hikes[hikeId];if(!q){$('hikeHud').hidden=true;clearHikeLines();return;}
 if(state.d>52){$('hikeHud').hidden=selected!==hikeId;clearHikeLines();return;}
 $('hikeHud').hidden=selected!==hikeId;
 if(!hikeStarted||hikeProgress<=0){clearHikeLines();return;}
 const traveled=[],ends=[];let prior=null,head=null;const limit=q.meters.at(-1)*hikeProgress;
 for(let i=0;i<q.world.length;i++){
  // Only project the visible prefix, never draw a stationary full-route underlay.
  const [x,z]=q.world[i],v=pointProject(x,heightAt(x,z)+trackLift(state.d),z);
  if(q.meters[i]>limit){
   if(i&&prior&&v.visible&&Number.isFinite(v.x)&&Number.isFinite(v.y)){
    const f=clamp((limit-q.meters[i-1])/(q.meters[i]-q.meters[i-1]||1),0,1);
    head={x:lerp(prior.x,v.x,f),y:lerp(prior.y,v.y,f)};
    traveled.push('L'+head.x.toFixed(2)+' '+head.y.toFixed(2));
   }break;
  }
  if(!v.visible||!Number.isFinite(v.x)||!Number.isFinite(v.y)){prior=null;continue;}
  traveled.push((prior?'L':'M')+v.x.toFixed(2)+' '+v.y.toFixed(2));head=v;
  if(i===0)ends.push('M'+(v.x-4.1).toFixed(2)+' '+v.y.toFixed(2)+'a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0');
  prior=v;
 }
 const path=traveled.join(' ');
 $('hikeHalo').setAttribute('d',path);$('hikeTrack').setAttribute('d','');$('hikeProgress').setAttribute('d',path);$('hikeEnds').setAttribute('d',ends.join(' '));
 bead.hidden=!head||hikeProgress>=1||!walk;
 if(!bead.hidden){
  const gap=Math.min(...walkNodes.filter(n=>!n.button.hidden).map(n=>Math.hypot(n.px-head.x,n.py-head.y)));
  const size=gap<4?0:gap<14?.70:1;
  bead.classList.toggle('cross',hikeProgress>0.01&&gap>15);
  bead.style.transform='translate3d('+head.x.toFixed(2)+'px,'+head.y.toFixed(2)+'px,0) translate(-50%,-50%) scale('+size+')';
 }
}
function cameraBusy(){return moving||!!flight||!waitingNear&&Math.abs(state.d-goal.d)>.12||Math.hypot(state.x-goal.x,state.z-goal.z)>.15||Math.abs(orientDiff(state.yaw,goal.yaw))>.003||Math.abs(state.elev-goal.elev)>.003;}
function schedulePreviewClose(){
 clearTimeout(cardHoverTimer);
 if(!hoverCardId||pointerNoteId||hoveringCard)return;
 cardHoverTimer=setTimeout(()=>{
  if(!hoverCardId||pointerNoteId||hoveringCard)return;
  if(cameraBusy()){schedulePreviewClose();return;}
  closeCard();invalidate();
 },950);
}
function requestMarkerPreview(m){
 if(!$('routePanel').hidden||!ready||hoveringCard||cameraBusy()||selected&&!hoverCardId||markerHoverTimer||hoverCardId===m.p.id)return;
 clearTimeout(cardHoverTimer);
 markerHoverTimer=setTimeout(()=>{
  markerHoverTimer=0;
  if(pointerNoteId!==m.p.id||hoveringCard||cameraBusy()||selected&&!hoverCardId)return;
  if(!m.note.hidden)selectPoint(m.p,false,true);
 },140);
}
// The route builder is a list of places, not a navigation track.
const pointById=id=>meta.points.find(p=>p.id===id);
const cById=id=>cardData[id]||{title:pointById(id)?.name||id,cat:kmUI.places,desc:''};
const tourOrder=['airport','monument','vach','tah','vilpass','dacha','waterfall','sokoch','bystraya','malki','gorely','port','sea','avapass','verblud','halak'];
const stopParent={tah:'vach',vilpass:'dacha',waterfall:'dacha',sokoch:'bystraya',malki:'bystraya',asacha:'gorely',port:'sea',brothers:'sea',avapass:'verblud',koryak:'verblud'};
const filterNames=[kmUI.all,kmUI.readyRoutes,kmUI.tourStops,kmUI.rivers,kmUI.geysers,kmUI.places,kmUI.ocean,kmUI.volcanoes,kmUI.mountains];
const preset={title:textOf($('presetRoute'),'h2'),desc:textOf($('presetRoute'),'p'),days:8};
const norm=x=>String(x||'').toLowerCase().replace(/\u0451/g,'\u0435').trim();
const matches=(c,query)=>norm([c.title,c.cat,c.desc,...(c.tags||[])].join(' ')).includes(norm(query));
function inFilter(c){if(searchText)return matches(c,searchText);if(activeFilter===kmUI.all)return true;if(activeFilter===kmUI.tourStops)return !!c.detailAt;if(activeFilter===kmUI.readyRoutes)return false;if(c.tags?.includes(activeFilter))return true;if(activeFilter===kmUI.volcanoes)return c.cat===kmUI.volcano;if(activeFilter===kmUI.mountains)return [kmUI.volcano,kmUI.mountains,kmUI.lake,kmUI.waterfall].includes(c.cat);if(activeFilter===kmUI.geysers)return [kmUI.geysers,kmUI.hotSprings].includes(c.cat);if(activeFilter===kmUI.ocean)return c.cat===kmUI.ocean;return activeFilter===kmUI.places}
function showPreset(){return searchText?matches(preset,searchText):[kmUI.all,kmUI.readyRoutes].includes(activeFilter);}
const routeApplied=()=>tourOrder.every(id=>routeIds.includes(id));
function makeEl(tag,klass,text){const el=document.createElement(tag);if(klass)el.className=klass;if(text!=null)el.textContent=text;return el}
function makeMedia(c){const media=makeEl('div','vt-media');const src=c.img||c.gallery?.[0];if(src){const img=makeEl('img');setPreview(img,compactCover(src,480),src);img.alt=c.imgAlt||c.title;img.loading='lazy';img.decoding='async';media.append(img)}else media.append(makeEl('span','no-photo',kmUI.noPhoto));return media}
function dayLabel(n){n=Number(n);return n+' '+(n%100>=11&&n%100<=14?kmUI.daysMany:n%10===1?kmUI.day:n%10>=2&&n%10<=4?kmUI.daysFew:kmUI.daysMany)}
function placeCount(n){return n+' '+(n%100>=11&&n%100<=14?kmUI.placesMany:n%10===1?kmUI.placeOne:n%10>=2&&n%10<=4?kmUI.placesFew:kmUI.placesMany)}
function syncTrip(){
 for(const [id,m] of markers){
  const i=routeIds.indexOf(id);
  if(i<0)delete m.note.dataset.stop;else m.note.dataset.stop='yes';
  m.note.setAttribute('aria-label',kmUI.openPlace+m.p.name+(i<0?'':kmUI.inRouteSuffix));
 }
}
function panToPlace(p){
 const [x,z]=world(p.u,p.v);const keep={...state,x,z};
 clampState(keep);flight={from:{...state},to:keep,start:performance.now(),duration:750,panOnly:true};goal={...keep};invalidate(true);
}
function bindReorder(row,handle,id){
 handle.tabIndex=0;handle.title=kmUI.reorder;
 handle.setAttribute('aria-label',kmUI.orderStop+cById(id).title+kmUI.moveKeys);
 const list=$('routeList');
 function move(to){const from=routeIds.indexOf(id);if(from===to||to<0||to>=routeIds.length)return;
 routeIds.splice(from,1);routeIds.splice(to,0,id);refreshRoute();invalidate(true);list.children[to]?.querySelector('.vt-route-num').focus({preventScroll:true});}
 handle.onkeydown=e=>{if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();move(routeIds.indexOf(id)+(e.key==='ArrowUp'?-1:1))}};
 handle.onpointerdown=e=>{
  if(e.button!==0)return;e.preventDefault();handle.setPointerCapture(e.pointerId);
  const start=e.clientY,top=list.scrollTop,from=routeIds.indexOf(id),rows=[...list.children];let to=from;
  row.classList.add('dragging');
  handle.onpointermove=ev=>{
   const rect=list.getBoundingClientRect();
   if(ev.clientY<rect.top+22)list.scrollTop-=10;else if(ev.clientY>rect.bottom-22)list.scrollTop+=10;
   const dy=ev.clientY-start+list.scrollTop-top;
   to=clamp(from+Math.round(dy/row.offsetHeight),0,rows.length-1);
   rows.forEach((r,i)=>r.style.transform='translateY('+(i===from?dy:i>from&&i<=to?-row.offsetHeight:i<from&&i>=to?row.offsetHeight:0)+'px)');
  };
  const end=ev=>{handle.onpointermove=handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=null;row.classList.remove('dragging');rows.forEach(r=>r.style.transform='');if(ev.type==='pointerup')move(to)};
  handle.onpointerup=handle.onpointercancel=handle.onlostpointercapture=end;
 }
}
function panel(on){
 if(on){closeCard();clearHike();requestedHike=null;}
 $('routePanel').hidden=!on;$('tripButton').setAttribute('aria-expanded',String(on));
 atlas.classList.toggle('list-open',on);invalidate(true);
}
$('tripButton').onclick=()=>panel($('routePanel').hidden);
atlas.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!$('routePanel').hidden)panel(false);else closeCard();invalidate()}});
viewport.addEventListener('pointerdown',()=>{if(!$('routePanel').hidden)panel(false)});

function routeToggle(id){const i=routeIds.indexOf(id);if(i<0)routeIds.push(id);else routeIds.splice(i,1);refreshRoute();invalidate(true);}
function syncRouteCard(){
 if(!selected)return;
 const btn=$('cardRouteToggle'),i=routeIds.indexOf(selected),on=i>=0;
 btn.textContent=on?kmUI.inRoute:kmUI.addRoute;
 btn.setAttribute('aria-pressed',String(on));btn.setAttribute('aria-label',on?kmUI.removeItem+cById(selected).title:kmUI.addItem+cById(selected).title);
 if(on)btn.append(makeEl('span','remove-label',kmUI.remove));
}
const trigger=$('routeSubmit'),hook=trigger.getAttribute('href');
const incoming=new URL(location.href).searchParams;
const routeKeys=()=>routeIds.join(',');
const routeNames=()=>routeIds.map(id=>cById(id).title).join(' → ');
const originalContent=incoming.get('utm_content_original')??(incoming.get('kam_route')==='1'?'':incoming.get('utm_content')||'');
let publishedRoute=incoming.get('kam_route')==='1';
function updateAddress(){
 const url=new URL(location.href),sp=url.searchParams;
 for(const key of [...sp.keys()])if(key.startsWith('utm_point_')&&markers.has(key.slice(10)))sp.delete(key);
 if(routeIds.length){
  sp.set('kam_route','1');
  if(originalContent)sp.set('utm_content_original',originalContent);
  sp.set('utm_content',routeKeys());
  for(const id of routeIds)sp.set('utm_point_'+id,'1');
 }else{
  sp.delete('kam_route');sp.delete('utm_content_original');
  if(originalContent)sp.set('utm_content',originalContent);else sp.delete('utm_content');
  if(url.hash===hook)url.hash='';
 }
 try{history.replaceState(history.state,'',url)}catch{}
}
function fillRouteForm(){
 const popup=document.querySelector('[data-tooltip-hook="'+hook+'"]');
 if(!popup)return;
 const fields={kam_route_ids:routeKeys(),kam_route_names:routeNames(),utm_content:routeKeys()};
 if(originalContent)fields.utm_content_original=originalContent;
 for(const id of routeIds)fields['utm_point_'+id]='1';
 for(const form of popup.querySelectorAll('form')){
  for(const old of form.querySelectorAll('[data-kam-field]'))if(!(old.name in fields))old.remove();
  for(const [name,value] of Object.entries(fields)){
   let input=form.querySelector('input[type="hidden"][name="'+name+'"]');
   if(!input){input=document.createElement('input');input.type='hidden';input.name=name;input.dataset.kamField='1';form.append(input)}
   input.value=value;
  }
 }
}
function routePreview(){
 let dlg=$('routePreview');
 if(!dlg){
  dlg=document.createElement('dialog');dlg.id='routePreview';
  dlg.innerHTML=kmMarkup("<form method=\"dialog\"><button aria-label=\"@@close@@\">×</button></form><strong>@@yourRoute@@</strong><p></p><small>@@formPreview@@</small>");
  root.append(dlg);
 }
 dlg.querySelector('p').textContent=routeNames();dlg.showModal();
}
trigger.addEventListener('click',e=>{
 if(!routeIds.length){e.preventDefault();return}
 publishedRoute=true;updateAddress();fillRouteForm();
 if(!document.getElementById('kam-block')&&!document.querySelector('[data-tooltip-hook="'+hook+'"]')){
  e.preventDefault();routePreview();return;
 }
 for(const ms of [0,250,850])setTimeout(fillRouteForm,ms);
},true);
document.addEventListener('submit',e=>{if(e.target.closest('[data-tooltip-hook="'+hook+'"]'))fillRouteForm()},true);

function refreshRoute(){
 for(const [id,b] of chips){
  const i=routeIds.indexOf(id),on=i>=0; b.classList.toggle('is-selected',on);
  const add=b.querySelector('.vt-check');add.setAttribute('aria-pressed',String(on));
  add.setAttribute('aria-label',(on?kmUI.removeItem:kmUI.addItem)+cById(id).title);
  add.textContent=on?kmUI.inRoute:kmUI.addRoute;
 }
 $('tripCount').textContent=routeIds.length;
 $('tripButton').classList.toggle('populated',!!routeIds.length);
 $('presetAdd').textContent=routeApplied()?kmUI.tourInRoute:kmUI.addFullTour;
  $('tripButton').hidden=!routeIds.length;
 if(!routeIds.length&&!$('routePanel').hidden)panel(false);
 $('routeSubmit').hidden=!routeIds.length;
  const presetCard=$('presetRoute');if(presetCard){presetCard.classList.toggle('is-selected',routeApplied());presetCard.setAttribute('aria-pressed',String(routeApplied()));}
 const list=$('routeList');list.replaceChildren();
 routeIds.forEach((id,i)=>{const c=cById(id),p=pointById(id),row=makeEl('li','vt-route-item'),num=makeEl('span','vt-route-num',String(i+1)),focus=makeEl('button','vt-route-focus'),remove=makeEl('button','vt-remove','×');focus.type=remove.type='button';focus.append(makeEl('span','vt-route-name',c.title),makeEl('span','vt-route-type',c.cat));focus.onclick=()=>{if(p){panel(false);showFromList(p);if(innerWidth<=720)$('atlas').scrollIntoView({block:'start',behavior:stillAir?'instant':'smooth'})}};remove.setAttribute('aria-label',kmUI.removeItem+c.title);remove.onclick=()=>routeToggle(id);const pic=makeEl('img','trip-thumb');pic.alt=c.imgAlt||c.title;markerImage(pic,id);
 bindReorder(row,num,id);row.append(num,pic,focus,remove);list.append(row)});
 if(publishedRoute){updateAddress();fillRouteForm()}
 trigger.setAttribute('aria-disabled',String(!routeIds.length));syncRouteCard();syncTrip();
}
function renderFilters(){const el=$('filters');el.replaceChildren();for(const name of filterNames){const b=makeEl('button','vt-filter'+(activeFilter===name?' is-active':''),name);b.type='button';b.setAttribute('aria-pressed',String(activeFilter===name));b.onclick=()=>{if(!$('routePanel').hidden)panel(false);activeFilter=activeFilter===name?kmUI.all:name;searchText='';$('locationSearch').value='';$('searchClear').hidden=true;renderFilters();renderCards()};el.append(b)}}
function renderCards(){
  const container=$('points');container.querySelector('.vt-empty-results')?.remove();chips.clear();const filtered=order.filter(id=>pointById(id)&&inFilter(cById(id)));allowedPoints=new Set(filtered);if(activeFilter===kmUI.readyRoutes&&!searchText||showPreset()&&searchText&&!filtered.length)for(const id of order)allowedPoints.add(id);
 const b=$('presetRoute');b.hidden=!showPreset();
 const apply=()=>{const complete=tourOrder.every(id=>routeIds.includes(id));routeIds=complete?routeIds.filter(id=>!tourOrder.includes(id)):[...new Set([...routeIds,...tourOrder])];if(!$('routePanel').hidden)panel(false);
 if(activeFilter===kmUI.readyRoutes||searchText){
  searchText='';activeFilter=kmUI.all;$('locationSearch').value='';$('searchClear').hidden=true;renderFilters();renderCards();
 }else refreshRoute();
 invalidate(true)};
 b.onclick=e=>{if(!e.target.closest('a'))apply()};b.onkeydown=e=>{if(!e.target.closest('a,button')&&['Enter',' '].includes(e.key)){e.preventDefault();apply()}};
 for(const el of container.querySelectorAll('[data-card-id]')){
  const id=el.dataset.cardId;el.hidden=!filtered.includes(id);if(el.hidden)continue;
  const open=()=>{showFromList(pointById(id));$('mapZone').scrollIntoView({block:'start',behavior:stillAir?'instant':'smooth'})};
  el.removeAttribute('role');el.setAttribute('aria-label',kmUI.openOnMap+cById(id).title);
  const trigger=el.querySelector('summary');
  if(trigger){trigger.tabIndex=-1;trigger.setAttribute('aria-controls','card');trigger.setAttribute('aria-label',kmUI.openOnMap+cById(id).title)}
  const add=el.querySelector('.vt-check');add.onclick=e=>{e.stopPropagation();routeToggle(id)};
  el.onclick=e=>{if(!shell.dataset.loadFailed&&!e.target.closest('a,button,details[open]')){if(e.target.closest('summary'))e.preventDefault();open();if(e.detail===2&&!hikes[id])focusPlace(pointById(id))}};el.onkeydown=e=>{if(!shell.dataset.loadFailed&&!e.target.closest('a,button,details[open]')&&['Enter',' '].includes(e.key)){e.preventDefault();open()}};
  chips.set(id,el)
 }
  if(!filtered.length&&!showPreset())container.append(makeEl('p','vt-empty-results',kmUI.emptySearch));
 $('resultCount').textContent=(filtered.length?placeCount(filtered.length):'')+(showPreset()?(filtered.length?' · ':'')+kmUI.oneTour:filtered.length?'':kmUI.noResults);container.scrollLeft=0;refreshRoute();if(selected&&!allowedPoints.has(selected))closeCard();invalidate(true);requestAnimationFrame(updateCardArrows);
}
function updateCardArrows(){const el=$('points');$('cardsPrev').disabled=el.scrollLeft<2;$('cardsNext').disabled=el.scrollLeft+el.clientWidth>=el.scrollWidth-3;}
// Separate stable photo annotations: no clusters, no camera-dependent show/hide.
let hoveredNoteId=null,labelClock=0;
// A consistent compass fan in screen space, independent of pan, rotation, or detail LOD.
// Directions separate neighboring sites without sorting/reparenting the thumbnails.
const noteDirections={klyuch:[1,-.42],kuril:[1,-.35],bystraya:[-.9,-.6],malki:[1,-.8],sokoch:[.8,.7],dacha:[1,.5],vilpass:[-.8,-1],waterfall:[.8,.6],tah:[1,-.9],avapass:[-.85,-.5],verblud:[1,.8],airport:[.6,.8],monument:[-.8,-.6],port:[-.9,.5],brothers:[1,.5],asacha:[-1,.4],koryak:[-.5,-1],tolbachik:[.5,-1],vach:[-1,-.38],geyser:[.65,-1],avacha:[.27,-1],halak:[1,-.28],mayak:[1,.62],mishennaya:[-1,-.40],gorely:[-1,-.68],opasny:[-.88,.56],mutnovsky:[-.24,1],sea:[1,.45],russkaya:[.95,.75]};
function markerFocus(m,on){if(on){hoveredNoteId=m.p.id;}else if(hoveredNoteId===m.p.id)hoveredNoteId=null;invalidate()}
const hint=makeEl('button','trail-hint',kmUI.showTrack);
hint.type='button';
const fitBtn=makeEl('button','trail-fit');
fitBtn.type='button';fitBtn.title=kmUI.fullTrack;fitBtn.setAttribute('aria-label',fitBtn.title);
fitBtn.innerHTML='<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><path d="M3 7V3h4m6 0h4v4m0 6v4h-4m-6 0H3v-4"/><path d="m6 12 3-4 3 3 2-3"/></svg>';
$('hikeHud').before(hint);
hint.onclick=()=>showHike(selected);
function updateHint(){
 hint.hidden=!hikes[selected]||selected===hikeId;
 if(!hint.hidden)hint.textContent=kmUI.showLength+trailLength(hikes[selected]);
}
function trailLength(q){return q.km<1?Math.round(q.km*1000)+kmUI.meters:q.km.toLocaleString('ru-RU')+kmUI.km}
// These are interpretive stops along the supplied lines. Fractions refer to the
// length of the existing track, not survey coordinates of the objects in view.
// [position, short title, view from this part of the track, gallery photo]
const walkStops=guidedStops;

const walkLayer=makeEl('div','walk-layer'),walkTag=makeEl('div','walk-tag');
walkTag.setAttribute('aria-hidden','true');walkLayer.hidden=true;walkLayer.setAttribute('role','group');walkLayer.setAttribute('aria-label',kmUI.trackStops);labels.after(walkLayer);
const trackPanel=$('hikeHud'),playBtn=$('hikeReplay'),trackStatus=$('hikeStatus');
 const bead=makeEl('span','walk-bead');bead.hidden=true;bead.setAttribute('aria-hidden','true');
 fitBtn.hidden=true;atlas.append(fitBtn);
 const walkIcons={pause:'<path d="M7.5 5.3v13.4m9-13.4v13.4" stroke-width="3.5"/>',play:'<path d="M7 4.7 19 12 7 19.3Z" fill="currentColor"/>',replay:'<path d="M4.6 9a8 8 0 1 1-.1 6M4 3v6h6"/>',back:'<path d="m14.5 6-6 6 6 6"/>',next:'<path d="m9.5 6 6 6-6 6"/>'};
function walkIcon(name){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1" aria-hidden="true">'+walkIcons[name]+'</svg>'}
trackStatus.className='walk-sr';
const playGlyph=makeEl('span','walk-glyph');playBtn.replaceChildren(trackStatus,playGlyph);
trackPanel.replaceChildren(playBtn);
 $('card').append(trackPanel);
 let walk=null,walkPaused=false,walkIndex=-1,walkNodes=[],walkMode='';
 const routePhotos={
 avacha:['verblud'],vach:['tah'],verblud:['avapass'],koryak:['avacha'],avapass:['verblud','koryak']
};
function sizeWalkCard(){
 if(!walk||$('card').hidden)return;
 const shots=stopMedia[walk.id];if(!shots?.[walkIndex])return;
 let h1=0,h2=0;
 for(const shot of shots){
  setStopText(shot);
  shot.heading.style.removeProperty('min-height');shot.copy.style.removeProperty('min-height');
  h1=Math.max(h1,shot.heading.offsetHeight);h2=Math.max(h2,shot.copy.offsetHeight)
 }
 walk.heights=[(h1+0.5)+'px',(h2+0.5)+'px'];
 setStopText(shots[walkIndex],walk.heights);

}
function cancelGesture(){
 if(!pointers.size&&!moving)return;
 pointers.clear();gesture=null;downPos=null;moving=false;fromMarker=false;markerDrag=false;
 hikeLastTick=0;invalidate(true);
}
window.addEventListener('blur',cancelGesture);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelGesture()});
document.fonts.ready.then(sizeWalkCard);

function attachWalk(id){
 detachWalk(false);
 const steps=walkStops[id];
 if(!steps)return;
 const q=hikes[id];walk={id,steps,q,title:cardData[id].title,began:performance.now()};
 walkPaused=false;walkIndex=-1;
 clearInterval(galleryTimer);clearTimeout(markerHoverTimer);clearTimeout(cardHoverTimer);
 const photos=(routePhotos[id]||[]).map(k=>cardData[k]?.img).filter(Boolean);
 cardImages=[...new Set([...cardImages,...photos])];
 $('card').classList.add('walk-open');
 $('cardMedia').title=kmUI.routePhotos;
 walkLayer.replaceChildren();walkLayer.hidden=true;
 walkNodes=steps.map(([f,title,desc,pic],i)=>{
  const button=makeEl('button','walk-dot',String(i+1));
  button.type='button';button.dataset.step=i;button.setAttribute('aria-label',(i+1)+'. '+title);
  button.onclick=e=>{e.preventDefault();e.stopPropagation();goToStop(i)};
  button.onfocus=()=>{if(button.matches(':focus-visible'))positionTag(i)};
  button.onblur=()=>positionTag(walkIndex);
  button.onpointerenter=e=>{if(e.pointerType==='mouse')positionTag(i)};
  button.onpointerleave=()=>positionTag(walkIndex);
  walkLayer.append(button);
  const target=q.meters.at(-1)*f;
  let j=q.meters.findIndex(v=>v>=target);if(j<0)j=q.world.length-1;
  const prior=Math.max(0,j-1),k=clamp((target-q.meters[prior])/(q.meters[j]-q.meters[prior]||1),0,1);
  const [a,b]=q.world[prior],[c,d]=q.world[j];
  return {button,x:lerp(a,c,k),z:lerp(b,d,k),px:0,py:0};
 });
 walkLayer.append(walkTag,bead);bead.hidden=true;walkTag.hidden=true;

 setStop(0);sizeWalkCard();syncWalkUI();
}
function detachWalk(restore=true){
 if(!walk)return;
 fitBtn.hidden=bead.hidden=true;const old=walk.id;walk=null;walkIndex=-1;walkNodes=[];walkPaused=false;
 resetStopText();walkLayer.replaceChildren();walkLayer.hidden=true;$('card').classList.remove('walk-open');$('cardName').style.removeProperty('min-height');$('cardDescription').style.removeProperty('min-height');
 $('cardMedia').removeAttribute('title');$('card').removeAttribute('data-walk-step');
 if(restore&&selected===old&&!$('card').hidden)renderCard(pointById(old));
}
function setStop(i){
 if(!walk||i===walkIndex||!walk.steps[i])return;
 walkIndex=i;const [,title,desc,pic]=walk.steps[i];
 $('card').dataset.walkStep=i+1;$('cardType').textContent=walk.title+'  ·  '+(i+1)+' / '+walk.steps.length;
 const content=stopMedia[walk.id]?.[i];
 if(content)setStopText(content,walk.heights);
 else{resetStopText();$('cardName').textContent=title;$('cardDescription').textContent=desc}

 walkNodes.forEach(({button},j)=>{
  button.classList.toggle('is-current',i===j);button.classList.toggle('is-past',j<i);
  if(i===j)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
 });
 if(!stopMedia[walk.id]?.[i]&&cardImages.length)showGallery(pic<cardImages.length?pic:0);

 if(!walkLayer.hidden)positionTag(i);
}
function syncWalkUI(){
 if(!walk)return;
 const mode=hikeProgress>=1?'replay':walkPaused?'play':'pause';
 if(mode!==walkMode){
  walkMode=mode;const text={play:kmUI.resume,pause:kmUI.pause,replay:kmUI.replay}[mode];
  playBtn.dataset.mode=mode;playBtn.title=text;playBtn.setAttribute('aria-label',text);trackStatus.textContent=text;
  playGlyph.innerHTML=walkIcon(mode);
 }
 const progress=String(Math.floor(hikeProgress*100));
 if(trackPanel.dataset.progress!==progress)trackPanel.dataset.progress=progress;
}
function goToStop(i){
 if(!walk||i<0||i>=walk.steps.length)return;
 const wasPlaying=!walkPaused;
 hikeProgress=walk.steps[i][0];hikeStarted=performance.now();hikeLastTick=0;
 walkPaused=!wasPlaying;
 setStop(i);syncWalkUI();renderHike();
 if(walkNodes[i]?.button.hidden&&!flight)fitWalk();
}
function fitWalk(){
 if(!hikeId)return;
 detailMode=true;fittedId=hikeId;
 fly(routePose(hikeId),stillAir?1:380);flight.direct=true;
}
function playWalk(){
 if(!walk)return;
 if(hikeProgress>=1){
  if(hikeFailed.delete(hikeId))loadLocal(hikeId);
  if(!fittedId)fitWalk();
  resetHikePlayback();setStop(0);walkPaused=false;
 }else{walkPaused=!walkPaused;hikeLastTick=0}
 syncWalkUI();renderHike();
}
fitBtn.onclick=fitWalk;playBtn.onclick=playWalk;
function tickHike(now){
 if(!walk||walkPaused||hikeProgress>=1||!hikeId)return;
 if(!hikeInView||state.d>52||waitingNear||flight||moving||(!localPatch&&!hikeFailed.has(hikeId)&&now-walk.began<650)){
  hikeLastTick=0;return;
 }
 if(!hikeStarted)hikeStarted=now;
 const elapsed=hikeLastTick?clamp(now-hikeLastTick,0,180):16;hikeLastTick=now;
 // Continuous playback. Changing the card must never stop the clock.
 const step=walk.steps[walkIndex][0],next=walk.steps[walkIndex+1]?.[0]??1;
 const portion=next-step,ms=3200+Math.min(.5,portion)*3300;
 hikeProgress=Math.min(next,hikeProgress+elapsed*portion/ms);
 if(hikeProgress>=next){
  if(walkIndex+1<walk.steps.length)setStop(walkIndex+1);
  if(next>=1)hikeProgress=1;
 }
 syncWalkUI();renderHike();
}

// Small spot illustrations use the same coordinates as the stop buttons, with no external requests.
const viewKinds={
 dacha:['hills','steps','river','steam'],geyser:['steps','spring','view','steam'],
 vach:['forest','lake','hills','falls'],mutnovsky:['hills','river','steam','view'],
 opasny:['hills','river','hills','falls'],mishennaya:['town','steps','town','view'],
 mayak:['forest','lake','rocks','view'],avacha:['hills','hills','rocks','steam'],
 tolbachik:['hills','rocks','falls','view'],gorely:['hills','rocks','steam','lake'],
 verblud:['hills','view','rocks','hills'],koryak:['hills','hills','hills','view'],
 avapass:['hills','hills','rocks','view']
};
const viewSymbols={
 steps:'M2 5h5v5h5v5h5v5h5M11 3l10 10M15 3h6v6',
 bridge:'M2 13Q12 1 22 13M4 5v10M20 5v10M3 17q2 2 4.5 0T12 17t4.5 0 4.5 0M3 21q2 2 4.5 0T12 21t4.5 0 4.5 0',
 steam:'M3 16c3 7 15 7 18 0H3M6 12c-4-4 3-5 0-9M12 12c-4-4 3-5 0-10M18 12c-4-4 3-5 0-9',
 spring:'M3 20h18M6 17l3-1h6l3 1M9 13Q8 4 2 8M15 13Q17 4 22 8M12 12C12 5 10 2 8 3M13 7q1-5 4-5',
 view:'M2 12Q12-2 22 12Q12 26 2 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 river:'M2 7q2 2 5 0t5 0 5 0 5 0M2 12q2 2 5 0t5 0 5 0 5 0M2 17q2 2 5 0t5 0 5 0 5 0',
 forest:'M8 3l-5 8h2l-4 6h14l-4-6h2ZM8 17v4M15 8l2-4 4 7h-2l4 6h-5M17 17v4',
 hills:'M1 19 10 4l9 15h-18ZM6 11l4 2 4-2M14 10l2-3 7 12h-2',
 rocks:'M2 18l3-10 3 2 2 8M9 13l3-10 3 2 2 13m0-4 3-4 2 8M2 21h20',
 falls:'M1 5h6c5 0 5 5 5 12M1 9h4c3 0 3 4 3 7M14 5h8M17 5l1 11M5 20q4-3 7 0 3-3 7 0',
 town:'M2 20V9h5v11m0 0V4h8v16m0 0V12h6v8M1 20h22M11 8v1m0 4v1',
 lake:'M2 13l6-9 5 9m-3-5 5-5 7 10M2 16h20M6 20h12'
};
function titleTag(i,icon){
 walkTag.replaceChildren();
 if(icon){
  const symbol=makeEl('span','walk-symbol');
  symbol.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+viewSymbols[viewKinds[walk.id][i]]+'"/></svg>';
  walkTag.appendChild(symbol);
 }
 walkTag.append(document.createTextNode(walk.steps[i][1]));
}

let walkObstacles=[],walkTrace=[];
function walkProjection(x,z){return pointProject(x,heightAt(x,z)+trackLift(state.d),z)}
function layoutStops(){
 fitBtn.hidden=!walk||!!fittedId||!!flight;
 if(!walk||!hikeId||selected!==hikeId||flight&&flight.direct){walkLayer.hidden=true;return}
 const frame=atlas.getBoundingClientRect();
 walkObstacles=[];walkTrace=[];
 for(const node of [atlas.querySelector('.ctl'),$('card'),$('tripButton'),...labels.querySelectorAll('.atlas-caption:not([hidden]),.map-point:not([hidden])')]){
  if(!node||node.hidden||!atlas.contains(node))continue;
  const r=node.getBoundingClientRect();walkObstacles.push([r.left-frame.left,r.top-frame.top,r.right-frame.left,r.bottom-frame.top]);
  if(node.classList.contains('atlas-caption')&&node.lastChild?.style.visibility==='visible'){
   const n=node.lastChild.getBoundingClientRect();walkObstacles.push([n.left-frame.left,n.top-frame.top,n.right-frame.left,n.bottom-frame.top]);
  }
 }
 const points=walk.q.world;
 for(let i=0;i<points.length;i+=Math.max(1,Math.floor(points.length/150))){
  const v=walkProjection(...points[i]),prev=walkTrace.at(-1);
  if(!v.visible)continue;
  if(prev){
   const count=Math.min(35,Math.ceil(Math.hypot(v.x-prev.x,v.y-prev.y)/8));
   for(let j=1;j<count;j++)walkTrace.push({x:lerp(prev.x,v.x,j/count),y:lerp(prev.y,v.y,j/count)});
  }
  walkTrace.push(v);
 }
 walkLayer.hidden=false;
 const occupied=[];
 for(const n of walkNodes){
  const v=walkProjection(n.x,n.z);
  const x=v.x,y=v.y;n.px=x;n.py=y;
  const off=!v.visible||x<11||y<11||x>w-11||y>h-11||!Number.isFinite(x+y);
  n.button.hidden=off;
  if(off)continue;
  n.button.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) translate(-50%,-50%)';
  occupied.push(n);
 }
 // At a distant manual zoom, keep the current point on top and prevent two tap targets occupying the same location.
 const kept=[];
 for(const n of occupied.sort((a,b)=>Number(b===walkNodes[walkIndex])-Number(a===walkNodes[walkIndex]))){
  if(kept.some(m=>Math.hypot(n.px-m.px,n.py-m.py)<25)){n.button.hidden=true;continue}
  kept.push(n);
 }
 positionTag(walkIndex);
}
function positionTag(i,icon=true){
 walkTag.hidden=true;
 if(!walk||walkLayer.hidden)return;
 const n=walkNodes[i];
 if(!n||n.button.hidden)return;
 titleTag(i,icon);walkTag.hidden=false;
 const tw=walkTag.offsetWidth,th=walkTag.offsetHeight;
 const pad=17,X=n.px,Y=n.py;
 let score=Infinity,pos;
 const opts=[[0,-1],[0,1],[1,0],[-1,0]];
 for(const offset of [7,15,24,34])for(const side of [-1,1])for(const y of [0,.28,-.28]){
  opts.push([side*(1+offset/(tw*.5+pad)),y]);
 }
 for(const delta of [0,10,19,28])for(const dx of [-1,-.72,-.34,0,.34,.72,1])for(const dy of [-1,1])opts.push([dx,dy,delta]);
 for(const [dx,dy,delta=0] of opts){
  const x=clamp(X+dx*(tw*.5+pad),6+tw/2,w-6-tw/2),y=Y+dy*(th*.5+pad+delta);
  const l=x-tw/2,t=y-th/2,r=x+tw/2,b=y+th/2;
  if(t<6||b>h-6||walkObstacles.some(o=>o[0]<r+3&&o[2]>l-3&&o[1]<b+3&&o[3]>t-3))continue;
  const overlap=(p,q,margin)=>p>l-margin&&p<r+margin&&q>t-margin&&q<b+margin;
  if(walkNodes.some(o=>!o.button.hidden&&overlap(o.px,o.py,14)))continue;
  if(walkTrace.some(o=>overlap(o.x,o.y,5)))continue;
  const loss=Math.hypot(X-x,Y-y)+(dy===-1?0:4);
  if(loss<score){score=loss;pos=[l,t]}
 }
 if(!pos&&icon)return positionTag(i,false);
 if(!pos)walkTag.hidden=true;
 else walkTag.style.transform='translate3d('+pos[0].toFixed(1)+'px,'+pos[1].toFixed(1)+'px,0)';
}

let lastHit=null;
function hitPlace(p,e){
 const now=performance.now(),twice=e.detail>=2||lastHit?.id===p.id&&now-lastHit.time<420;
 lastHit=twice?null:{id:p.id,time:now};
 selectPoint(p,false);
 if(hikes[p.id]){focusPlace(p);return}
 if(twice)focusPlace(p);
}
// Detail is local to the chosen route. Navigation elsewhere retains the atlas limits.
let fittedId=null, fitShift={x:0,y:0};
function trailLimit(s){
 const p=hikeTerrain[hikeId];
 if(!p||!hikeId||!meta)return Infinity;
 const [u,v]=uv(s.x,s.z);
 if(!withinPatch(p,u,v))return Infinity;
 return clamp(hikes[hikeId].km*.18,.36,1.65);
}
function trailRoom(){
 const r=atlas.getBoundingClientRect(),card=$('card').getBoundingClientRect();
 const tools=atlas.querySelector('.ctl').getBoundingClientRect();
 const bottom=card.width>r.width*.62 || (innerWidth<=720&&card.width>0);
 const trip=$('tripButton'),hasTrip=atlas.contains(trip)&&!trip.hidden;
 const wideTools=tools.width>tools.height;
 const left=wideTools?15:Math.max(16,tools.right-r.left+14),right=Math.min(w-15,card.width&&!bottom?card.left-r.left-22:w);
 const top=Math.max(wideTools?tools.bottom-r.top+11:18,hasTrip?trip.getBoundingClientRect().bottom-r.top+8:0);
 const end=Math.min(h-18,bottom?card.top-r.top-15:h);
 return {cx:(left+right)*.5,cy:(top+end)*.5,width:Math.max(84,right-left),height:Math.max(74,end-top)};
}
function trackLift(distance){return Math.min(.022,distance*.005)}
function routePose(id,angle){
 const q=hikes[id],room=trailRoom();
 const yaw=angle??(id==='koryak'?24:id==='dacha'?-7:id==='geyser'?9:['verblud','avapass'].includes(id)?5:12)*rad;
 const elev=(q.km<1?72:['avapass','verblud'].includes(id)?60:66)*rad;
 // A tall trail can use more of a wide, shallow viewport when viewed diagonally.
 if(angle==null&&room.width>room.height*1.08&&q.km>1&&(q.bounds[3]-q.bounds[1])>(q.bounds[2]-q.bounds[0])*1.15){
  let best=routePose(id,yaw),shift=fitShift;
  for(const a of [-50,-30,37,57]){
   const pose=routePose(id,a*rad);
   if(pose.d<best.d*.89){best=pose;shift=fitShift}
  }
  fitShift=shift;return best;
 }
 const sx=Math.sin(yaw),cx=Math.cos(yaw),se=Math.sin(elev),ce=Math.cos(elev);
 const terrainY=(x,z)=>reliefHeight(rawHeight(x,z))*meta.exaggeration*.60/1000;
 const ox=q.x,oz=q.z,ty=terrainY(ox,oz),focal=h/(2*Math.tan(camera.fov*rad/2));
 // Rotate the actual trail into camera coordinates, including each point's elevation.
 const samples=q.world.map(([x,z])=>{
  const dx=x-ox,dz=z-oz;return [cx*dx-sx*dz,sx*dx+cx*dz,terrainY(x,z)-ty];
 });
 function projectExtent(dist){
  let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity;
  for(const [across,along,dy] of samples){
   const depth=dist-along*ce-dy*se;
   if(depth<=dist*.08)return null;
   const scale=focal/depth,x=across*scale,y=(along*se-dy*ce)*scale;
   xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);
  }
  return {x:(xmin+xmax)*.5,y:(ymin+ymax)*.5,w:xmax-xmin,h:ymax-ymin};
 }
 let lo=trailLimit({x:ox,z:oz}),hi=46;
 if(!Number.isFinite(lo))lo=LOCAL_MIN_DISTANCE;
 for(let k=0;k<16;k++){
  const mid=(hi+lo)/2,b=projectExtent(mid);
  if(!b||b.w>room.width*.88||b.h>room.height*.86)lo=mid;else hi=mid;
 }
 const bbox=projectExtent(hi);
 fitShift={x:bbox?.x||0,y:bbox?.y||0};
 return {x:ox,z:oz,yaw,elev,d:hi};
}
function refitHike(){
 if(!fittedId||fittedId!==hikeId||!ready||moving||$('card').hidden)return;
 const pose=routePose(hikeId);clampState(pose);
 if(flight){flight.to={...pose};goal={...pose};}
 else {state={...pose};goal={...pose};}
 invalidate(true);
}
new ResizeObserver(()=>{if(hikeId)refitHike()}).observe($('card'));
new ResizeObserver(()=>{if(fittedId)refitHike()}).observe($('tripButton'));
function releaseFit(){fittedId=null}
let roomTick=0;
new MutationObserver(()=>{if(fittedId&&!roomTick)roomTick=requestAnimationFrame(()=>{roomTick=0;refitHike()})}).observe($('card'),{attributes:true,attributeFilter:['style']});
function trailCamera(){
 if(detailMode&&hikeId&&hikeId===selected&&!$('card').hidden){
  const room=trailRoom();
  camera.setViewOffset(w,h,w/2-room.cx+fitShift.x,h/2-room.cy+fitShift.y,w,h);
  return true;
 }
 return false;
}
function syncTrailPixels(){if(renderer&&Math.abs(renderer.getPixelRatio()-renderRatio())>.01)renderer.setPixelRatio(renderRatio())}
function cameraCenterY(ground){return ground+trackLift(state.d)}
function showHike(id){
 const p=pointById(id);if(!p||!hikes[id])return;
 if(hoverCardId||selected!==id||$('card').hidden)selectPoint(p,false);
 focusPlace(p);
}
function focusPlace(p){
 const id=p.id,q=hikes[id];
 if(!q){
  const [x,z]=world(p.u,p.v);
  fly({...state,x,z,d:Math.min(30,state.d)},580);return;
 }
 activateHike(id);requestedHike=id;detailMode=true;resetHikePlayback();
 walkPaused=false;setStop(0);syncWalkUI();updateHint();
 $('card').classList.remove('card-left','is-preview');
 fittedId=id;
 fly(routePose(id),stillAir?1:state.d<40?300:490);
 flight.direct=true;
}
function buildMarkers(){
 for(const p of meta.points){
 if(!Object.hasOwn(cardData,p.id))continue;
 const b=makeEl('button','map-point');b.type='button';b.setAttribute('aria-label',p.name);b.title=p.name;const i=makeEl('i');b.append(i);labels.append(b);
 const note=makeEl('button','atlas-caption');note.type='button';note.setAttribute('aria-label',kmUI.openPlace+p.name);
 const photo=makeEl('span','atlas-caption-photo'),img=makeEl('img');img.alt=cById(p.id).imgAlt||p.name;img.decoding='async';img.draggable=false;photo.append(img);
 const name=makeEl('span','atlas-caption-name',cById(p.id).mapLabel||p.name);note.append(photo,name);labels.append(note);note.dataset.place=p.id;if(!cById(p.id).detailAt)markerImage(img,p.id);note.hidden=b.hidden=true;
 const m={p,b,i,note,name,img,photo,anchor:null,offset:null,elevation:null};markers.set(p.id,m);
 b.dataset.place=p.id;
 b.onclick=note.onclick=e=>hitPlace(p,e);
 for(const el of [b,note]){
  el.ondblclick=e=>{e.preventDefault();e.stopPropagation()};
  el.onkeydown=e=>{if(e.key==='Enter'&&e.shiftKey){e.preventDefault();selectPoint(p,false);focusPlace(p)}};
 }
 for(const el of [b,note]){
  el.addEventListener('pointerenter',e=>{
   if(e.pointerType!=='mouse'||e.buttons)return;pointerNoteId=p.id;
   clearTimeout(cardHoverTimer);clearTimeout(markerHoverTimer);markerHoverTimer=0;markerFocus(m,true);
   if(!cameraBusy())requestMarkerPreview(m);
  });
  el.addEventListener('pointermove',e=>{
   if(e.pointerType==='mouse'&&!e.buttons&&pointerNoteId===p.id&&(e.movementX||e.movementY))requestMarkerPreview(m);
  });
  el.addEventListener('pointerleave',e=>{
   if(e.pointerType!=='mouse')return;
   if(e.relatedTarget===b||e.relatedTarget===note||b.contains(e.relatedTarget)||note.contains(e.relatedTarget))return;
   if(pointerNoteId===p.id)pointerNoteId=null;clearTimeout(markerHoverTimer);markerHoverTimer=0;markerFocus(m,false);schedulePreviewClose();
  });
  el.addEventListener('focus',()=>markerFocus(m,true));el.addEventListener('blur',()=>markerFocus(m,false));
 }
 }
 $('locationSearch').onfocus=()=>{if(!$('routePanel').hidden)panel(false)};
 $('locationSearch').oninput=e=>{if(!$('routePanel').hidden)panel(false);searchText=e.target.value.trim();$('searchClear').hidden=!searchText;if(searchText&&activeFilter!==kmUI.all){activeFilter=kmUI.all;renderFilters()}renderCards()};$('searchClear').onclick=()=>{if(!$('routePanel').hidden)panel(false);activeFilter=kmUI.all;renderFilters();$('locationSearch').value='';searchText='';$('searchClear').hidden=true;renderCards();$('locationSearch').focus()};
 $('searchForm').onsubmit=e=>{e.preventDefault();const p=searchText&&[...allowedPoints].filter(id=>inFilter(cById(id))).map(pointById).filter(Boolean).sort((a,b)=>Number(norm(b.name).includes(norm(searchText)))-Number(norm(a.name).includes(norm(searchText))))[0];if(p){showFromList(p)}$('mapZone').scrollIntoView({behavior:stillAir?'instant':'smooth',block:'start'})};
 $('expandCards').onclick=()=>{const el=$('points'),on=el.classList.toggle('is-expanded');$('expandCards').textContent=on?kmUI.collapse:kmUI.allCards;$('expandCards').setAttribute('aria-expanded',String(on));$('cardArrows').hidden=on;updateCardArrows()};
 $('cardsPrev').onclick=()=>$('points').scrollBy({left:-Math.max(240,$('points').clientWidth*.8),behavior:'smooth'});$('cardsNext').onclick=()=>$('points').scrollBy({left:Math.max(240,$('points').clientWidth*.8),behavior:'smooth'});$('points').addEventListener('scroll',updateCardArrows,{passive:true});new ResizeObserver(updateCardArrows).observe($('points'));
 $('cardRouteToggle').onclick=()=>{if(selected){hoverCardId=null;clearTimeout(cardHoverTimer);$('card').classList.remove('is-preview');routeToggle(selected)}};if(publishedRoute)routeIds=[...new Set((incoming.get('utm_content')||'').split(',').filter(id=>pointById(id)&&Object.hasOwn(cardData,id)))];renderFilters();renderCards();
}
function renderRouteOverlay(){if(!hikeId)return;layoutStops();renderHike()}
function showPin(g){
 const m=g.m;m.anchor={x:g.x,y:g.y};m.b.hidden=false;m.b.style.left=g.x+'px';m.b.style.top=g.y+'px';m.b.classList.toggle('is-route',routeIds.includes(g.p.id));m.b.classList.toggle('selected',g.p.id===selected);m.b.classList.toggle('is-hover',g.p.id===hoveredNoteId);m.b.setAttribute('aria-pressed',String(g.p.id===selected));
}
let region=null,roadKey='';
const roadsCanvas=document.createElement('canvas');
roadsCanvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
roadsCanvas.setAttribute('aria-hidden','true');viewport.after(roadsCanvas);
const town=document.createElement('span');town.textContent=kmUI.town;
town.style.cssText='position:absolute;pointer-events:none;font:600 15px Georgia,serif;color:#40382a;text-shadow:0 0 3px #fff8df,0 0 5px #fff8df,0 1px 1px #fff8df;transform:translate(-50%,-115%);white-space:nowrap';
town.hidden=true;roadsCanvas.after(town);
const capital=town.cloneNode(false);capital.textContent=kmUI.capital;capital.style.cssText+=';white-space:pre;text-align:center;font:600 14px/1.04 Georgia,serif;letter-spacing:.01em;color:#383325;text-shadow:0 0 3px #fff3d4,0 1px 2px #fff3d4,0 0 6px #fff3d4';capital.style.transform='translate(9px,-15%)';town.after(capital);
function drawRoads(){
 if(!region)return;
 const key=[selected,hikeId,w,h,state.x,state.z,state.d,state.yaw,state.elev,activeDetails.size,localPatch?.id].join('/');
 if(roadKey===key)return;roadKey=key;
 const r=Math.min(devicePixelRatio||1,lite?1.2:1.75),c=roadsCanvas.getContext('2d');
 if(roadsCanvas.width!==Math.round(w*r)||roadsCanvas.height!==Math.round(h*r)){roadsCanvas.width=Math.round(w*r);roadsCanvas.height=Math.round(h*r)}
 c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,h);c.lineJoin=c.lineCap='round';
 const [tx,tz]=region.city,t=pointProject(tx,heightAt(tx,tz)+.12,tz);
 town.style.fontSize=w<600?'11px':'13px';capital.style.fontSize=w<600?'11px':'13px';town.hidden=!t.visible||t.x<33||t.x>w-33||t.y<28||t.y>h||state.d>335;
 town.style.left=t.x+'px';town.style.top=(t.y-5)+'px';
 const cityPoint=meta.sceneryPoints.find(p=>p.id==='petro'),[cx,cz]=world(cityPoint.u,cityPoint.v),pv=pointProject(cx,heightAt(cx,cz)+.12,cz);
 capital.hidden=!!markers.get('port')?.revealed||!pv.visible||pv.x<4||pv.x>w-4||pv.y<5||pv.y>h-28||state.d>335;
 capital.style.left=pv.x+'px';capital.style.top=pv.y+'px';capital.style.transform=pv.x>w-144?'translate(calc(-100% - 12px),-100%)':'translate(14px,-106%)';
 if(!capital.hidden){c.beginPath();c.arc(pv.x,pv.y,3.8,0,Math.PI*2);c.fillStyle='#59442f';c.fill();c.strokeStyle='#fff7e2';c.lineWidth=1.5;c.stroke()}
 const reach=state.d*(1.55+w/h*.65);
 for(let k=2;k>=0;k--){
  const alpha=[.94,.76*(1-easeCloud(125,245,state.d)),.59*(1-easeCloud(32,86,state.d))][k];
  if(alpha<.02)continue;
  c.beginPath();
  for(const g of region.roads[k]){
   if(Math.abs(g[0][0]-state.x)>reach+20||Math.abs(g[0][1]-state.z)>reach+20)continue;
   let start=true;
   for(const [x,z] of g){
    const v=pointProject(x,heightAt(x,z)+.018,z);
    if(!v.visible){start=true;continue;}
    if(start)c.moveTo(v.x,v.y);else c.lineTo(v.x,v.y);start=false;
   }
  }
  const thick=[1.55,1.05,.68][k]*clamp(1.33-state.d*.0024,.63,1.3);
  c.globalAlpha=alpha*.76;c.strokeStyle='#705137';c.lineWidth=thick+(k===2?.55:1.15);c.stroke();
  c.globalAlpha=alpha;c.strokeStyle=k?'#f8e7c2':'#ffda92';c.lineWidth=thick;c.stroke();
 }
 if(!town.hidden){c.globalAlpha=1;c.beginPath();c.arc(t.x,t.y,3.3,0,Math.PI*2);c.fillStyle='#59442f';c.fill();c.strokeStyle='#fff7e2';c.lineWidth=1.5;c.stroke()}
}
document.fonts.ready.then(()=>{for(const m of markers.values())m.measure=null;if(ready)invalidate()});
function renderLabels(){
 drawRoads();
 const now=performance.now(),dt=labelClock?clamp(now-labelClock,8,90):90;labelClock=now;
 const compact=w<720||matchMedia('(pointer:coarse)').matches,size=compact?13:18,labelW=compact?72:82,labelH=26,smooth=1-Math.exp(-dt/105),visible=[],paths=[],accent=[];
 atlas.style.setProperty('--photo-size',size+'px');atlas.style.setProperty('--label-width',labelW+'px');atlas.style.setProperty('--label-height',labelH+'px');
 let settling=false;
 // Project every location on every camera frame. Only its local separation offset
 // is eased; the projection itself is never delayed or reattached to a rail.
 for(const m of markers.values()){
  const id=m.p.id,enabled=(!searchText&&activeFilter===kmUI.all)||allowedPoints.has(id)||id===selected||(stopParent[id]&&[selected,hikeId].includes(stopParent[id]));
  if(id===hikeId&&walk&&!flight){m.note.hidden=m.b.hidden=true;continue}
  const limit=cById(id).detailAt;
  
  if(limit){
   m.revealed=state.d < limit*(m.revealed?1.12:1);
   if(!m.revealed&&!(selected===id&&!hoverCardId)){m.note.hidden=m.b.hidden=true;m.offset=null;continue;}
  }
  if(!enabled&& !(['avapass','verblud'].includes(hikeId)&&['avapass','verblud'].includes(id))){m.note.hidden=m.b.hidden=true;continue;}
  const [x,z]=world(m.p.u,m.p.v),raw=reliefHeight(rawHeight(x,z))*meta.exaggeration/1000;
  if(m.elevation===null||hikeId===id)m.elevation=raw;else{m.elevation=lerp(m.elevation,raw,smooth);if(Math.abs(m.elevation-raw)>.015)settling=true;else m.elevation=raw;}
  const v=pointProject(x,m.elevation*terrainScale()+(hikeId===id?trackLift(state.d):Math.min(state.d*.026,Math.max(.12,state.d*.0015))),z);
  if(!v.visible||v.x<0||v.x>w||v.y<0||v.y>h||!Number.isFinite(v.x)||!Number.isFinite(v.y)){m.note.hidden=m.b.hidden=true;continue;}
  if(!m.img.hasAttribute('src'))markerImage(m.img,id);
  showPin({...v,p:m.p,m});m.note.hidden=false;
  m.note.classList.toggle('is-active',id===selected||id===hoveredNoteId);
  m.note.classList.toggle('is-route',routeIds.includes(id));m.note.setAttribute('aria-pressed',String(id===selected));
  const [dx,dy]=['verblud','avapass'].includes(id)?noteDirections[id]:hikeId===id?(id==='dacha'?[.2,-1]:[-.82,-1]):noteDirections[id]||[0,-1],len=Math.hypot(dx,dy);
  visible.push({m,id,x:v.x,y:v.y,ux:dx/len,uy:dy/len,tx:0,ty:0});
 }
 // Separate the pictures first. Text can sit above or below without pushing a
 // picture away from its geographic position or pulling it in from off screen.
 const bounds=atlas.getBoundingClientRect(),placed=[],reserved=[],leaders=[];
 function reserve(el,margin=3){
  if(el.hidden)return;
  const r=el.getBoundingClientRect();
  if(r.width&&r.height)reserved.push([r.left-bounds.left-margin,r.top-bounds.top-margin,r.right-bounds.left+margin,r.bottom-bounds.top+margin]);
 }
 reserve(atlas.querySelector('.ctl'),5);
 if(atlas.contains($('tripButton')))reserve($('tripButton'));
 if(region){reserve(town,1);reserve(capital,1)}
 if(!$('card').hidden&&!hoverCardId)reserve($('card'),4);
 const intersect=(x,y,b,pad)=>x>b[0]-pad&&x<b[2]+pad&&y>b[1]-pad&&y<b[3]+pad;
 const trackSamples=[];
 if(hikeId&&state.d<36){
  const pts=hikes[hikeId].world;
  for(let i=0;i<pts.length;i+=Math.max(1,Math.floor(pts.length/120))){
   const [x,z]=pts[i],v=pointProject(x,heightAt(x,z)+trackLift(state.d),z);
   if(v.visible){
    const prev=trackSamples[trackSamples.length-1];
    if(prev){
     const n=Math.min(60,Math.ceil(Math.hypot(v.x-prev.x,v.y-prev.y)/6));
     for(let j=1;j<n;j++)trackSamples.push({x:lerp(prev.x,v.x,j/n),y:lerp(prev.y,v.y,j/n)});
    }
    trackSamples.push(v);
   }
  }
 }
 const margin=size/2+4,reach=compact?33:43,space=compact?35:39;
 for(const g of visible){
  const m=g.m;
  let best=Infinity,tx=0,ty=0;
  const dir=Math.atan2(g.uy,g.ux);
  function tryOffset(dx,dy){
   const x=clamp(g.x+dx,margin,w-margin),y=clamp(g.y+dy,margin,h-margin);
   dx=x-g.x;dy=y-g.y;const len=Math.hypot(dx,dy);if(len>reach+.01)return;
   let score=Math.abs(len-(compact?20:25))*.9+(len-dx*g.ux-dy*g.uy)*.42;
   if(m.offset)score+=.48*Math.hypot(m.offset.x-dx,m.offset.y-dy);
   for(const box of reserved)if(intersect(x,y,box,margin))score+=1200;
   for(const a of placed){
    const l=Math.hypot(x-a.px,y-a.py);
    score+=Math.max(0,space-l)*7+Math.max(0,size+6-l)*150;
   }
   for(const a of visible){
    const l=Math.hypot(x-a.x,y-a.y);
    score+=Math.max(0,margin+6-l)*12;
   }
   for(const v of trackSamples)if(Math.abs(x-v.x)<margin+6&&Math.abs(y-v.y)<margin+6){score+=275;break}
   if(score<best){best=score;tx=dx;ty=dy}
  }
  for(const radius of [compact?20:25,compact?26:34,reach]){
   for(let j=0;j<16;j++){const a=dir+j*Math.PI/8;tryOffset(Math.cos(a)*radius,Math.sin(a)*radius)}
  }
  if(m.offset)tryOffset(m.offset.x,m.offset.y);
  if(best>=270&&g.id===hikeId){for(let j=0;j<20;j++)tryOffset(Math.cos(j*.314159)*reach,Math.sin(j*.314159)*reach)}
  if(!m.offset||Math.hypot(tx-m.offset.x,ty-m.offset.y)>reach*1.6)m.offset={x:tx,y:ty};
  else{m.offset.x=lerp(m.offset.x,tx,smooth);m.offset.y=lerp(m.offset.y,ty,smooth);}
  if(Math.hypot(m.offset.x-tx,m.offset.y-ty)>.25)settling=true;else m.offset={x:tx,y:ty};
  const px=g.px=clamp(g.x+m.offset.x,margin,w-margin),py=g.py=clamp(g.y+m.offset.y,margin,h-margin);
  placed.push(g);
  m.note.style.transform='translate3d('+px.toFixed(2)+'px,'+py.toFixed(2)+'px,0) translate(-50%,-50%)';
  const dx=px-g.x,dy=py-g.y,len=Math.hypot(dx,dy);
  if(len>size*.5+5){
   const ux=dx/len,uy=dy/len,edge=(size/2+1)/Math.max(Math.abs(ux),Math.abs(uy));
   if(len>edge+5){
    const p='M'+(g.x+ux*4.5).toFixed(1)+' '+(g.y+uy*4.5).toFixed(1)+'L'+(px-ux*edge).toFixed(1)+' '+(py-uy*edge).toFixed(1);
    paths.push(p);if(g.id===selected||g.id===hoveredNoteId)accent.push(p);
    for(let d=5;d<len-edge;d+=4)leaders.push([g.x+ux*d,g.y+uy*d]);
   }
  }
 }
 const boxes=reserved.slice();
 for(const g of placed){
  const m=g.m;
  if(!m.measure||m.measure.key!==size||m.measure.text!==m.name.textContent)m.measure={key:size,text:m.name.textContent,width:m.name.offsetWidth,height:m.name.offsetHeight};
  const {width:tw,height:th}=m.measure;
  let choice=null;
  const midX=clamp(g.px,tw/2+3,w-tw/2-3),offY=size/2+th/2+2;
  const below=[midX,g.py+offY],above=[midX,g.py-offY],right=[g.px+size/2+tw/2+4,g.py],left=[g.px-size/2-tw/2-4,g.py];
  const options=g.py<g.y-6?[above,below,right,left]:[below,above,right,left];
  for(const [x,y] of options){
   const rect=[x-tw/2,y-th/2,x+tw/2,y+th/2];
   if(rect[0]<2||rect[2]>w-2||rect[1]<2||rect[3]>h-2)continue;
   if(boxes.some(b=>rect[0]<b[2]+1&&rect[2]>b[0]-1&&rect[1]<b[3]+1&&rect[3]>b[1]-1))continue;
   if(placed.some(a=>(a!==g&&intersect(a.px,a.py,rect,size/2+3))||intersect(a.x,a.y,rect,5)))continue;
   if(trackSamples.some(v=>intersect(v.x,v.y,rect,6))||leaders.some(p=>intersect(p[0],p[1],rect,1)))continue;
   choice={x,y,rect};break;
  }
  if(choice){
   boxes.push(choice.rect);
   m.name.style.transform='translate('+((choice.x-g.px)-tw/2).toFixed(1)+'px,'+((choice.y-g.py)-th/2).toFixed(1)+'px)';
  }
  m.name.style.visibility=choice?'visible':'hidden';
 }
 $('routeOverlay').setAttribute('viewBox','0 0 '+w+' '+h);
 $('noteLeaders').setAttribute('d',paths.join(' '));$('noteLeaderHalo').setAttribute('d',paths.join(' '));$('selectedNoteLeader').setAttribute('d',accent.join(' '));$('hoverNoteLeader').setAttribute('d','');
 renderRouteOverlay();$('needle').style.transform='rotate('+(-state.yaw/rad)+'deg)';$('zoomIn').disabled=state.d<=minDistance(state)+.1;$('zoomOut').disabled=state.d>=maxDistance()-1;
 return settling;
}
async function loadDetail(key){
 if(detailCache.has(key)||pending.has(key)||!meta.cells[key]||pending.size>=(smallAssets()?2:4)||(detailFailures.get(key)||0)>performance.now())return;
 const cfg=meta.cells[key],useLite=smallAssets()&&!!cfg.liteN,n=useLite?cfg.liteN:cfg.n,smallTexture=smallAssets()&&!!cfg.liteTexture;
 const promise=(async()=>{try{const [arr,im]=await bounded(Promise.all([fetchBin(ASSET+key+(useLite?'-lite':'')+'.bin'),cfg.texture?loadImg(ASSET+key+(smallTexture?'-lite':'')+'.webp','high'):Promise.resolve(null)]),6500);
  if(arr.length!==n*n)throw Error(kmUI.gridError);
  const d={arr,n,im:software?pigmentMap(im,arr,n,n):im,tex:null,pixels:null,touched:performance.now()};
  detailFailures.delete(key);detailCache.set(key,d);if(!software&&activeDetails.has(key))installDetail(key);needHQ=true;invalidate(true);
 }catch(e){detailFailures.set(key,performance.now()+3600);console.warn('Detail:',key,e.message);setTimeout(()=>{if(activeDetails.has(key))invalidate(true)},3700);}finally{pending.delete(key);if(ready)invalidate(true);}})();
 pending.set(key,promise);
}
function installDetail(key){
 const c=cells.get(key),d=detailCache.get(key);if(!c||!d||c.detail||!renderer)return;
 if(d.im&&!d.tex)d.tex=texFromImg(d.im);const mat=mapMaterial(d.tex||baseTexture);const g=makeGeometry(c.i,c.j,d.n,d.arr,true,!!d.tex),mesh=new T.Mesh(g,mat);mesh.scale.y=terrainScale();scene.add(mesh);c.detail=mesh;c.mesh.visible=false;
}
function removeDetail(key){const c=cells.get(key);if(c&&c.detail){scene.remove(c.detail);c.detail.geometry.dispose();c.detail.material.dispose();c.detail=null;c.mesh.visible=true;}}
let lastDetailCheck=0;
function nearCandidates(target,radius=18){
 const [u,v]=uv(target.x,target.z),cx=clamp(Math.floor(u*meta.nx),0,meta.nx-1),cy=clamp(Math.floor(v*meta.ny),0,meta.ny-1);
 const list=[],hx=meta.width/meta.nx/2,hz=meta.height/meta.ny/2;
 for(let j=Math.max(0,cy-2);j<=Math.min(meta.ny-1,cy+2);j++)for(let i=Math.max(0,cx-2);i<=Math.min(meta.nx-1,cx+2);i++){
  const k=i+'-'+j;if(!meta.cells[k])continue;
  const [x,z]=world((i+.5)/meta.nx,(j+.5)/meta.ny),dx=Math.max(0,Math.abs(x-target.x)-hx),dz=Math.max(0,Math.abs(z-target.z)-hz);
  const gap=Math.hypot(dx,dz),d=Math.hypot(x-target.x,z-target.z);
  list.push({k,d,gap});
 }
 list.sort((a,b)=>a.gap-b.gap||a.d-b.d);return list;
}
function requiredNear(target){return nearCandidates(target).filter(q=>q.gap<Math.max(9,Math.min(18,target.d*.32))).map(q=>q.k);}
function nearReady(target){return requiredNear(target).every(k=>activeDetails.has(k)&&detailCache.has(k));}
function updateLOD(force=false){
 const now=performance.now();if(!force&&now-lastDetailCheck<180)return;lastDetailCheck=now;
 const target=flight?flight.to:goal;const want=new Set();
 if(target.d<155){
  const list=nearCandidates(target);
  const required=target.d<DETAIL_FLOOR?requiredNear(target):[];
  for(const key of required)want.add(key);
  // Prioritise the region around the camera, keeping adjacent pieces ready for a pan.
  const cap=smallAssets()?(target.d<75?5:3):(target.d<85?8:5);
  for(const q of list){if(want.size>=Math.max(cap,required.length))break;if(q.d<Math.max(64,target.d*.85+26))want.add(q.k);}
 }
 for(const key of activeDetails)if(!want.has(key)&&!software)removeDetail(key);
 activeDetails=want;
 for(const key of want){if(detailCache.has(key)){detailCache.get(key).touched=now;if(!software)installDetail(key);}else loadDetail(key)}
 const maxCache=smallAssets()?8:13;
 if(detailCache.size>maxCache){const candidates=[...detailCache].filter(([key])=>!want.has(key)).sort((a,b)=>a[1].touched-b[1].touched);while(detailCache.size>maxCache&&candidates.length){const [k,d]=candidates.shift();d.tex?.dispose();detailCache.delete(k);}}

}
// Real 3D CPU fallback: perspective projected terrain triangles on Canvas 2D.
// It preserves geographic positions and supports all camera controls, even without WebGL.
function rgbAt(x,z){
 const [u,v]=uv(x,z);if(u<0||v<0||u>1||v>1)return 'rgb(133,158,167)';
 let p=basePixels,uu=u,vv=v;const i=clamp(Math.floor(u*meta.nx),0,meta.nx-1),j=clamp(Math.floor(v*meta.ny),0,meta.ny-1),key=i+'-'+j,d=detailCache.get(key);
 if(d?.im&&activeDetails.has(key)){if(!d.pixels)d.pixels=pixels(d.im);p=d.pixels;uu=u*meta.nx-i;vv=v*meta.ny-j}
 const idx=(clamp(Math.floor(vv*p.h),0,p.h-1)*p.w+clamp(Math.floor(uu*p.w),0,p.w-1))*4;return 'rgb('+p.data[idx]+','+p.data[idx+1]+','+p.data[idx+2]+')';
}
function texTriangle(a,b,c,im,srcW,srcH,uu=0,vv=0,su=1,sv=1){
 // Affine mapping of the texture to a small perspective-projected triangle.
 const ax=(a.u-uu)/su*srcW,ay=(a.v-vv)/sv*srcH,bx=(b.u-uu)/su*srcW,by=(b.v-vv)/sv*srcH,cx=(c.u-uu)/su*srcW,cy=(c.v-vv)/sv*srcH;
 const det=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);if(Math.abs(det)<.01)return;
 const A=((b.x-a.x)*(cy-ay)-(c.x-a.x)*(by-ay))/det,B=((b.y-a.y)*(cy-ay)-(c.y-a.y)*(by-ay))/det,C=((bx-ax)*(c.x-a.x)-(cx-ax)*(b.x-a.x))/det,D=((bx-ax)*(c.y-a.y)-(cx-ax)*(b.y-a.y))/det,E=a.x-A*ax-C*ay,F=a.y-B*ax-D*ay;
 const mx=(a.x+b.x+c.x)/3,my=(a.y+b.y+c.y)/3;const expand=p=>{const dx=p.x-mx,dy=p.y-my,k=.65/Math.max(1,Math.hypot(dx,dy));return [p.x+dx*k,p.y+dy*k]};const aa=expand(a),bb=expand(b),cc=expand(c);ctx.save();ctx.beginPath();ctx.moveTo(...aa);ctx.lineTo(...bb);ctx.lineTo(...cc);ctx.closePath();ctx.clip();ctx.transform(A,B,C,D,E,F);const sx=Math.max(0,Math.floor(Math.min(ax,bx,cx)-1)),sy=Math.max(0,Math.floor(Math.min(ay,by,cy)-1)),sw=Math.min(srcW-sx,Math.ceil(Math.max(ax,bx,cx))-sx+2),sh=Math.min(srcH-sy,Math.ceil(Math.max(ay,by,cy))-sy+2);if(sw>0&&sh>0)ctx.drawImage(im,sx,sy,sw,sh,sx,sy,sw,sh);ctx.restore();
}

function planePoly(verts,fill,stroke=null,width=1){
 const points=verts.map(p=>new T.Vector3(...p).applyMatrix4(camera.matrixWorldInverse)),near=-.5,clipped=[];
 for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length],aa=a.z<=near,bb=b.z<=near;if(aa)clipped.push(a);if(aa!==bb){const t=(near-a.z)/(b.z-a.z);clipped.push(a.clone().lerp(b,t));}}
 if(clipped.length<3)return;ctx.beginPath();
 for(let i=0;i<clipped.length;i++){const q=clipped[i].applyMatrix4(camera.projectionMatrix);const X=clamp((q.x+1)*w/2,-1e5,1e5),Y=clamp((1-q.y)*h/2,-1e5,1e5);if(i===0)ctx.moveTo(X,Y);else ctx.lineTo(X,Y)}
 ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
}
function rectWorld(wx,hz,y,offX=0,offZ=0){return [[-wx+offX,y,-hz+offZ],[wx+offX,y,-hz+offZ],[wx+offX,y,hz+offZ],[-wx+offX,y,hz+offZ]]}
function lineWorld(a,b,stroke,width=.75){
 const A=new T.Vector3(...a).applyMatrix4(camera.matrixWorldInverse),B=new T.Vector3(...b).applyMatrix4(camera.matrixWorldInverse);const near=-.5;if(A.z>near&&B.z>near)return;if(A.z>near)A.lerp(B,(near-A.z)/(B.z-A.z));else if(B.z>near)B.lerp(A,(near-B.z)/(A.z-B.z));
 A.applyMatrix4(camera.projectionMatrix);B.applyMatrix4(camera.projectionMatrix);ctx.beginPath();ctx.moveTo((A.x+1)*w/2,(1-A.y)*h/2);ctx.lineTo((B.x+1)*w/2,(1-B.y)*h/2);ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();
}
function drawBoardCPU(){
 ctx.fillStyle=ctx.createPattern(deskImage,'repeat')||'#565149';ctx.fillRect(0,0,w,h);
 const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,'rgba(249,223,174,.10)');g.addColorStop(1,'rgba(11,10,9,.15)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 const wx=meta.width/2+RIM,hz=meta.height/2+RIM;
 // Layered soft shadow under the raised atlas. A clipped path also works while looking across the map edge.
 if(state.d>150||Math.abs(state.x)>meta.width/2-105||Math.abs(state.z)>meta.height/2-105){
  for(const [a,spread] of [[.055,13],[.075,9],[.10,5],[.13,2]])planePoly(rectWorld(wx+spread,hz+spread,TABLE,5,8),'rgba(16,14,10,'+a+')');
 }
 const top=rectWorld(wx,hz,BOARD_TOP),bottom=rectWorld(wx,hz,BOARD_BOTTOM),sides=[];
 for(let i=0;i<4;i++){const j=(i+1)%4,v=[top[i],top[j],bottom[j],bottom[i]],cx=(top[i][0]+top[j][0])/2,cz=(top[i][2]+top[j][2])/2;sides.push({v,d:Math.hypot(camera.position.x-cx,camera.position.z-cz),color:['#b8aa8a','#a09173','#958467','#c5b697'][i]})}
 sides.sort((a,b)=>b.d-a.d);for(const q of sides)planePoly(q.v,q.color);
 planePoly(top,ctx.createPattern(rimImage,'repeat')||'#d8cbb1');
 const seaGradient=ctx.createLinearGradient(0,0,w*.35,h);seaGradient.addColorStop(0,'#65999f');seaGradient.addColorStop(.52,'#55869a');seaGradient.addColorStop(1,'#48758c');
 planePoly(rectWorld(meta.width/2,meta.height/2,WATER_Y),seaGradient);
 if(oceanImage){
  const n=20,m=16,vs=[];
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/m,[x,z]=world(u,v),p=pointProject(x,WATER_Y,z);vs.push({...p,u,v});}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=vs[j*(n+1)+i],b=vs[j*(n+1)+i+1],c=vs[(j+1)*(n+1)+i],d=vs[(j+1)*(n+1)+i+1];if(![a,b,c,d].every(v=>v.visible))continue;if(Math.max(a.x,b.x,c.x,d.x)<0||Math.min(a.x,b.x,c.x,d.x)>w||Math.max(a.y,b.y,c.y,d.y)<0||Math.min(a.y,b.y,c.y,d.y)>h)continue;texTriangle(a,b,c,oceanImage,oceanImage.width,oceanImage.height);texTriangle(b,d,c,oceanImage,oceanImage.width,oceanImage.height);}
 }
 planePoly(rectWorld(meta.width/2,meta.height/2,WATER_Y),'rgba(0,0,0,0)');
 finishWaterGlint();
 for(const margin of [2,RIM-3.8]){const v=rectWorld(meta.width/2+margin,meta.height/2+margin,FRAME_Y+.001);for(let n=0;n<4;n++)lineWorld(v[n],v[(n+1)%4],'rgba(94,81,62,.62)',.85)}
 for(let i=0;i<=meta.nx*2;i++){const x=-meta.width/2+i*meta.width/(meta.nx*2),len=i%4===0?5:2.5;lineWorld([x,FRAME_Y+.001,-meta.height/2-2],[x,FRAME_Y+.001,-meta.height/2-2-len],'rgba(94,81,62,.52)');lineWorld([x,FRAME_Y+.001,meta.height/2+2],[x,FRAME_Y+.001,meta.height/2+2+len],'rgba(94,81,62,.52)')}
 for(let j=0;j<=meta.ny*2;j++){const z=-meta.height/2+j*meta.height/(meta.ny*2),len=j%4===0?5:2.5;lineWorld([-meta.width/2-2,FRAME_Y+.001,z],[-meta.width/2-2-len,FRAME_Y+.001,z],'rgba(94,81,62,.52)');lineWorld([meta.width/2+2,FRAME_Y+.001,z],[meta.width/2+2+len,FRAME_Y+.001,z],'rgba(94,81,62,.52)')}
 // Geometrically correct vertical side where an actual mountain range reaches the cut edge.
 if(state.d>100||Math.abs(state.x)>meta.width/2-95||Math.abs(state.z)>meta.height/2-95){
  for(const side of ['n','e','s','w']){
   const isNS=side==='n'||side==='s',n=isNS?meta.gridWidth:meta.gridHeight,verts=[];
   for(let k=0;k<n;k+=2){const i=side==='e'?meta.gridWidth-1:side==='w'?0:k,j=side==='n'?0:side==='s'?meta.gridHeight-1:k,[x,z]=world(i/(meta.gridWidth-1),j/(meta.gridHeight-1));verts.push([x,low[j*meta.gridWidth+i]*meta.exaggeration*terrainScale()/1000,z])}
   for(let k=0;k<verts.length-1;k++){const a=verts[k],b=verts[k+1];if(a[1]<.04&&b[1]<.04)continue;planePoly([a,b,[b[0],BOARD_TOP,b[2]],[a[0],BOARD_TOP,a[2]]],side==='e'||side==='s'?'#9d8c72':'#b9aa8d')}
  }
 }
}
// A small projected texture mesh retains perspective without turning the
// cloud into a camera-facing sprite. Its shadow follows terrain elevation.
function projectWeatherCPU(pose,im,opacity,shadow=false){
 if(opacity<.012)return;
 const q=shadow?shadowPose(pose):pose;
 const y=shadow?heightAt(q.x,q.z)+.04:pose.y;
 const c=Math.cos(q.angle),s=Math.sin(q.angle),hw=q.w/2,hz=q.h/2;
 const center=pointProject(q.x,y,q.z);
 const P=(u,v)=>{const xx=q.x+c*u-s*v,zz=q.z+s*u+c*v,yy=shadow?heightAt(xx,zz)+.04:y;return pointProject(xx,yy,zz)};
 const l=P(-hw,0),r=P(hw,0),t=P(0,-hz),b=P(0,hz);
 if(!center.visible||![l,r,t,b].every(a=>a.visible))return;
 const ux=(r.x-l.x)/2,uy=(r.y-l.y)/2,vx=(b.x-t.x)/2,vy=(b.y-t.y)/2;
 const ex=Math.abs(ux)+Math.abs(vx),ey=Math.abs(uy)+Math.abs(vy);
 if(center.x+ex<0||center.x-ex>w||center.y+ey<0||center.y-ey>h)return;
 if(ex>w*1.7||ey>h*1.7)return;
 // Use one affine projection for tiny shapes, subdivide only close or large
 // fields. Shadow vertices sample actual elevation, including the coast.
 ctx.save();ctx.globalAlpha=opacity;
 if(Math.max(ex,ey)<65){
  ctx.transform(2*ux/im.width,2*uy/im.width,2*vx/im.height,2*vy/im.height,center.x-ux-vx,center.y-uy-vy);ctx.drawImage(im,0,0);
 }else{
  const n=w<600?2:3,vs=[];
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n,v=j/n;vs.push({...P((u-.5)*q.w,(v-.5)*q.h),u,v});}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*(n+1)+i,a=vs[k],b=vs[k+1],c=vs[k+n+1],d=vs[k+n+2];
   if([a,b,c].every(x=>x.visible))texTriangle(a,b,c,im,im.width,im.height);
   if([b,c,d].every(x=>x.visible))texTriangle(b,d,c,im,im.width,im.height);
  }
 }
 ctx.restore();
}
function drawCloudsCPU(){
 if(!cloudsReady)return;const list=[];
 for(const p of mist){const pose=cloudPose(p);const v=new T.Vector3(pose.x,pose.y,pose.z).applyMatrix4(camera.matrixWorldInverse);if(v.z>=-.8)continue;list.push({p,pose,z:-v.z});}
 list.sort((a,b)=>b.z-a.z);
 // Restrict shadows to the atlas surface, never the surrounding desk.
 ctx.save();planePoly(rectWorld(meta.width/2,meta.height/2,0));ctx.clip();
 for(const {p,pose} of list)if(!p.steam)projectWeatherCPU(pose,cloudShadowImages[p.im],pose.shadowAlpha*.52,true);
 ctx.restore();
 for(const {p,pose,z} of list){
  if(p.steam){const proj=pointProject(pose.x,pose.y,pose.z),scale=h/(2*Math.tan(camera.fov*rad/2)*z),cw=pose.w*scale,ch=pose.h*scale;ctx.globalAlpha=pose.alpha*.52;ctx.drawImage(cloudImages[4+p.im],proj.x-cw/2,proj.y-ch/2,cw,ch);ctx.globalAlpha=1;}
  else projectWeatherCPU(pose,cloudImages[p.im],pose.alpha*.52);
 }
 ctx.globalAlpha=1;
}
// Vector contours in the Canvas fallback: marching triangles on the DEM mesh itself.
function contourTriangle(a,b,c,step,major){
 const low=Math.min(a.e,b.e,c.e),high=Math.max(a.e,b.e,c.e);
 if(high<step||high-low<.01)return;
 const interval=major?step*5:step;
 const count=Math.floor(high/interval)-Math.ceil(low/interval)+1;
 const screenSize=Math.max(Math.hypot(a.x-b.x,a.y-b.y),Math.hypot(b.x-c.x,b.y-c.y),Math.hypot(c.x-a.x,c.y-a.y));
 if(count>Math.max(1,screenSize/2.5))return;
 for(let k=Math.max(1,Math.ceil(low/interval));k<=Math.floor(high/interval);k++){
  if(!major&&k%5===0)continue;
  const level=k*interval,pts=[];
  for(const [u,v] of [[a,b],[b,c],[c,a]]){
   if((u.e<level&&v.e>=level)||(v.e<level&&u.e>=level)){
    const t=(level-u.e)/(v.e-u.e);
    const uw=1/Math.max(.0000001,1-u.d),vw=1/Math.max(.0000001,1-v.d);
    const f=t*vw/((1-t)*uw+t*vw);
    pts.push([lerp(u.x,v.x,f),lerp(u.y,v.y,f)]);
   }
  }
  if(pts.length===2){ctx.moveTo(pts[0][0],pts[0][1]);ctx.lineTo(pts[1][0],pts[1][1]);}
 }
}
function drawContoursCPU(a,b,c,d,step){
 if(Math.max(a.e,b.e,c.e,d.e)<step)return;
 ctx.lineCap='round';ctx.lineJoin='round';
 for(const major of [false,true]){
  ctx.beginPath();contourTriangle(a,b,c,step,major);contourTriangle(b,d,c,step,major);
  ctx.lineWidth=major?.84:.54;ctx.strokeStyle=major?'rgba(75,63,48,.43)':'rgba(75,63,48,.28)';ctx.stroke();
 }
 ctx.lineWidth=.85;
}

const sunVec=new T.Vector3(-.73,.61,-.30).normalize();
function finishWaterGlint(){
 const cx=camera.position.x+camera.position.y*sunVec.x/sunVec.y,cz=camera.position.z+camera.position.y*sunVec.z/sunVec.y;
 const q=pointProject(cx,0,cz),r=Math.max(w*.60,h*.8);
 if(!q.visible)return;
 ctx.save();ctx.clip();ctx.translate(q.x,q.y);ctx.scale(.70,1);
 const g=ctx.createRadialGradient(0,0,0,0,0,r);
 g.addColorStop(0,'rgba(255,235,202,.49)');g.addColorStop(.25,'rgba(255,235,202,.28)');g.addColorStop(.65,'rgba(255,235,202,.045)');g.addColorStop(1,'rgba(255,230,182,0)');
 ctx.fillStyle=g;ctx.fillRect(-r,-r,r*2,r*2);ctx.restore();
}
function alphaAt(u,v){
 const p=basePixels;if(!p)return 255;
 return p.data[(clamp(Math.floor(v*p.h),0,p.h-1)*p.w+clamp(Math.floor(u*p.w),0,p.w-1))*4+3];
}
const shimmerSeeds=Array.from({length:84},(_,i)=>{const a=Math.sin((i+1)*127.1+51)*43758.5453,b=Math.sin((i+1)*269.5+91)*23421.631;return [a-Math.floor(a),b-Math.floor(b),i*.75487766]});
function drawSeaSparklesCPU(){
 if(state.d>270||stillAir)return;
 const cx=camera.position.x+camera.position.y*sunVec.x/sunVec.y,cz=camera.position.z+camera.position.y*sunVec.z/sunVec.y,extent=state.d*.62;
 ctx.save();ctx.lineCap='round';ctx.strokeStyle='#ffecc7';
 for(const [u,v,seed] of shimmerSeeds){
  const x=cx+(u-.5)*extent*2.7,z=cz+(v-.5)*extent*2.1,[uu,vv]=uv(x,z);
  if(uu<0||uu>1||vv<0||vv>1||rawHeight(x,z)>2||alphaAt(uu,vv)>16)continue;
  const p=pointProject(x,WATER_Y+.01,z);if(!p.visible||p.x<2||p.x>w-2||p.y<2||p.y>h-2)continue;
  const twinkle=Math.pow(Math.max(0,Math.sin(seed+airTime*.85+u*5)),3),envelope=Math.exp(-((u-.5)**2+(v-.5)**2)*7.0);
  ctx.globalAlpha=.16*twinkle*envelope;ctx.lineWidth=.7;const len=1.5+3.1*twinkle;ctx.beginPath();ctx.moveTo(p.x-len/2,p.y);ctx.lineTo(p.x+len/2,p.y+.13);ctx.stroke();
 }
 ctx.restore();
}
function drawAtmosphereCPU(){
 drawSeaSparklesCPU();drawCloudsCPU();
 const haze=ctx.createLinearGradient(0,0,0,h*.84);haze.addColorStop(0,'rgba(246,220,181,.065)');haze.addColorStop(.55,'rgba(239,222,195,.018)');haze.addColorStop(1,'rgba(239,222,195,0)');ctx.fillStyle=haze;ctx.fillRect(0,0,w,h);
}
function renderWeatherCPU(){
 if(!weatherCtx||!camera)return;
 const terrainContext=ctx;ctx=weatherCtx;
 try{ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,weatherCanvas.width,weatherCanvas.height);ctx.setTransform(dpr,0,0,dpr,0,0);drawAtmosphereCPU();}
 finally{ctx=terrainContext;}
}
function drawCPU(high=false){
 if(!ctx)return;
 const cw=canvas.width,ch=canvas.height;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=high?'medium':'low';drawBoardCPU();
 // Clip terrain grid around the actual viewed area for near views, not the whole peninsula.
 let xMin=-meta.width/2,xMax=meta.width/2,zMin=-meta.height/2,zMax=meta.height/2;
 if(state.d<230){const r=localPatch?Math.max(.82,state.d*Math.max(1.6,w/h*1.2)):Math.max(38,state.d*(w/h>1.3?2.45:2.1));xMin=Math.max(xMin,state.x-r);xMax=Math.min(xMax,state.x+r);zMin=Math.max(zMin,state.z-r);zMax=Math.min(zMax,state.z+r)}
 const n=high?(state.d<85?(localPatch?(w<600?108:192):(w<600?82:158)):state.d<200?91:72):w<600?26:34,m=Math.max(30,Math.round(n*(zMax-zMin)/(xMax-xMin))),vs=[],quads=[],v3=new T.Vector3();
 function grid(t,min,max,center){if(state.d>=230)return lerp(min,max,t);const q=t*2-1,k=Math.sign(q)*Math.pow(Math.abs(q),1.42);return k<0?lerp(center,min,-k):lerp(center,max,k)}
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const x=grid(i/n,xMin,xMax,clamp(state.x,xMin,xMax)),z=grid(j/m,zMin,zMax,clamp(state.z,zMin,zMax)),e=rawHeight(x,z),y=reliefHeight(e)*meta.exaggeration*terrainScale()/1000,[u,v]=uv(x,z);v3.set(x,y,z).project(camera);vs.push({e,x:(v3.x+1)*w/2,y:(1-v3.y)*h/2,d:v3.z,wx:x,wz:z,u,v})}
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){let a=vs[j*(n+1)+i],b=vs[j*(n+1)+i+1],c=vs[(j+1)*(n+1)+i],d=vs[(j+1)*(n+1)+i+1];let xs=[a.x,b.x,c.x,d.x],ys=[a.y,b.y,c.y,d.y];if(Math.max(...xs)<-1||Math.min(...xs)>w+1||Math.max(...ys)<-1||Math.min(...ys)>h+1||Math.min(a.d,b.d,c.d,d.d)<-1||Math.max(a.d,b.d,c.d,d.d)>1.01)continue;quads.push({a,b,c,d,depth:(a.d+b.d+c.d+d.d)/4})}
 // Fill the distant terrain outside the fine foreground grid, preserving the actual map perimeter.
 if(state.d<230){
  function farGrid(ax,bx,az,bz){if(bx-ax<.01||bz-az<.01)return;const nn=Math.max(2,Math.ceil((bx-ax)/15)),mm=Math.max(2,Math.ceil((bz-az)/15)),vv=[];
   for(let j=0;j<=mm;j++)for(let i=0;i<=nn;i++){const x=lerp(ax,bx,i/nn),z=lerp(az,bz,j/mm),e=rawHeight(x,z),yy=reliefHeight(e)*meta.exaggeration*terrainScale()/1000,[u,v]=uv(x,z);v3.set(x,yy,z).project(camera);vv.push({e,x:(v3.x+1)*w/2,y:(1-v3.y)*h/2,d:v3.z,wx:x,wz:z,u,v})}
   for(let j=0;j<mm;j++)for(let i=0;i<nn;i++){const a=vv[j*(nn+1)+i],b=vv[j*(nn+1)+i+1],c=vv[(j+1)*(nn+1)+i],d=vv[(j+1)*(nn+1)+i+1];let xs=[a.x,b.x,c.x,d.x],ys=[a.y,b.y,c.y,d.y];if(Math.max(...xs)<-1||Math.min(...xs)>w+1||Math.max(...ys)<-1||Math.min(...ys)>h+1||Math.min(a.d,b.d,c.d,d.d)<-1||Math.max(a.d,b.d,c.d,d.d)>1.01)continue;quads.push({a,b,c,d,depth:(a.d+b.d+c.d+d.d)/4})}
  }
  farGrid(-meta.width/2,meta.width/2,-meta.height/2,zMin);farGrid(-meta.width/2,meta.width/2,zMax,meta.height/2);farGrid(-meta.width/2,xMin,zMin,zMax);farGrid(xMax,meta.width/2,zMin,zMax);
 }
 quads.sort((a,b)=>b.depth-a.depth);
 ctx.lineWidth=.85;ctx.lineJoin='round';
 const lineFade=contourOpacity();
 for(const q of quads){const {a,b,c,d}=q;
  const u=(a.u+d.u)/2,v=(a.v+d.v)/2;
  const maxE=Math.max(a.e,b.e,c.e,d.e),minE=Math.min(a.e,b.e,c.e,d.e);
  // Pure ocean is already rendered, continuously, behind the terrain. No square raster cells.
  if(maxE<3&&alphaAt(u,v)<10&&alphaAt(a.u,a.v)<10&&alphaAt(b.u,b.v)<10&&alphaAt(c.u,c.v)<10&&alphaAt(d.u,d.v)<10)continue;
  if(minE>50){
   const color=rgbAt((a.wx+d.wx)/2,(a.wz+d.wz)/2);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(d.x,d.y);ctx.lineTo(c.x,c.y);ctx.closePath();ctx.fill();
  }
  const i=clamp(Math.floor(u*meta.nx),0,meta.nx-1),j=clamp(Math.floor(v*meta.ny),0,meta.ny-1),k=i+'-'+j,p=detailCache.get(k);let im=baseImage,su=1,sv=1,uu=0,vv=0;
  if(p?.im&&activeDetails.has(k)&&a.u>=i/meta.nx&&d.u<=(i+1)/meta.nx&&a.v>=j/meta.ny&&d.v<=(j+1)/meta.ny){im=p.im;su=1/meta.nx;sv=1/meta.ny;uu=i/meta.nx;vv=j/meta.ny;}
  if(localPatch&&withinPatch(localPatch,a.u,a.v)&&withinPatch(localPatch,d.u,d.v)){const [au,av,bu,bv]=localPatch.bounds;im=localPatch.im;uu=au;vv=av;su=bu-au;sv=bv-av;}
  texTriangle(a,b,c,im,im.width,im.height,uu,vv,su,sv);texTriangle(b,d,c,im,im.width,im.height,uu,vv,su,sv);
  if(high&&lineFade>.05){ctx.globalAlpha=lineFade;drawContoursCPU(a,b,c,d,contourStep());ctx.globalAlpha=1;}
 }
 objects?.draw(ctx,high);renderWeatherCPU();

}
function resize(){sizeWalkCard();w=Math.max(1,viewport.clientWidth);h=Math.max(1,viewport.clientHeight);if(!camera)return;clampState(state);clampState(goal);if(flight)clampState(flight.to);if(fittedId)refitHike();camera.aspect=w/h;camera.updateProjectionMatrix();if(renderer){renderer.setPixelRatio(renderRatio());renderer.setSize(w,h,false);}if(software&&canvas){dpr=renderRatio();canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);weatherCanvas.width=canvas.width;weatherCanvas.height=canvas.height;}needHQ=true;invalidate(true);}
function invalidate(high=false){if(high)needHQ=true;if(painted&&!raf)raf=requestAnimationFrame(frame)}
function frame(now){
 raf=0;if(!ready||!painted)return;if(!sceneVisible&&!moving&&!flight&&!hikeId&&!selected){needHQ=true;return}stepAir(now);
 let active=false;if(flight){const k=clamp((now-flight.start)/flight.duration,0,1),t=k*k*(3-2*k);for(const prop of ['x','z','d','elev'])state[prop]=lerp(flight.from[prop],flight.to[prop],t);if(!flight.panOnly&&!flight.direct)state.d+=Math.min(96,Math.hypot(flight.to.x-flight.from.x,flight.to.z-flight.from.z)*.36)*Math.sin(t*Math.PI);state.yaw=flight.from.yaw+orientDiff(flight.from.yaw,flight.to.yaw)*t;active=k<1;if(!active){state={...flight.to};goal={...state};flight=null;needHQ=true;}}
 else{const delta=Math.min(50,Math.max(10,now-lastFrame)),ease=1-Math.pow(.78,delta/16.7);for(const k of ['x','z','d','elev']){const d=goal[k]-state[k];if(Math.abs(d)>(k==='elev'?.0002:.015)){state[k]+=d*ease;active=true;}else state[k]=goal[k];}const yd=orientDiff(state.yaw,goal.yaw);if(Math.abs(yd)>.0003){state.yaw+=yd*ease;active=true}else state.yaw=goal.yaw;}
 lastFrame=now;clampState(state);chooseHike();updateLOD(!active);
 const gate=!flight?.panOnly&&!hikeId&&!['kuril','klyuch'].includes(selected)&&!cardData[selected]?.detailAt&&!cardData[selected]?.tourDay&&state.d<DETAIL_FLOOR&&!nearReady(state)&&!requiredNear(state).some(k=>detailFailures.has(k));
 if(gate){state.d=DETAIL_FLOOR;waitingNear=true;needHQ=true;

  // If only zoom is being held, sleep until loadDetail invalidates the frame.
  if(!flight&&!moving&&Math.hypot(state.x-goal.x,state.z-goal.z)<.06&&Math.abs(orientDiff(state.yaw,goal.yaw))<.001&&Math.abs(state.elev-goal.elev)<.001)active=false;
 }else waitingNear=false;
 updateCamera();const labelsSettling=renderLabels();
 if(renderer){try{const start=performance.now();renderer.render(scene,camera);const elapsed=performance.now()-start;if(!lite&&active&&elapsed>35){slowGPUFrames++;if(slowGPUFrames>=8){lite=true;renderer.setPixelRatio(renderRatio());renderer.setSize(w,h,false);}}else if(slowGPUFrames>0)slowGPUFrames--;}catch(e){console.warn('Render:',e);switchToCPU();}}else if(software){if(active||moving){drawCPU(false);needHQ=true;}else if(needHQ){drawCPU(true);needHQ=false;}}
 if(active||moving){if(software||lite)setTimeout(()=>invalidate(),software?32:15);else invalidate();}else if(labelsSettling){setTimeout(()=>invalidate(),lite||software?35:16);}else if(software&&needHQ){clearTimeout(idleTimer);idleTimer=setTimeout(()=>invalidate(true),130);}
}
function stopFlight(){releaseFit();if(flight){flight=null;goal={...state};}}
let wheelLock=null;
function zoom(factor,px=w/2,py=h/2){
 if(factor<1&&hoverCardId&&hikes[hoverCardId]&&(px===w/2&&py===h/2||pointerNoteId===hoverCardId))selectPoint(pointById(hoverCardId),false);
 atlas.classList.add("map-used");stopFlight();let before=px===w/2&&py===h/2&&(detailMode||false)?null:cameraGround(px,py);
 if(factor<1&&selected&&hikes[selected]&&!hoverCardId&&!hikeId){
  const m=markers.get(selected),q=hikes[selected];
  if(m&&(wheelLock?.id===selected&&performance.now()-wheelLock.time<1100&&Math.hypot(wheelLock.x-px,wheelLock.y-py)<80||!m.note.hidden&&(pointerNoteId===selected||Math.hypot(px-m.anchor.x,py-m.anchor.y)<105||px===w/2&&py===h/2))){
   wheelLock={id:selected,x:px,y:py,time:performance.now()};
   before={x:q.x,z:q.z};
   const k=Math.pow(factor,1.7);goal.x=lerp(q.x,goal.x,k);goal.z=lerp(q.z,goal.z,k);
  }
 }
 const d=clamp(goal.d*factor,minDistance(goal),maxDistance()),r=d/goal.d;if(Math.abs(d-goal.d)<.001)return;if(before){goal.x=before.x+(goal.x-before.x)*r;goal.z=before.z+(goal.z-before.z)*r;}goal.d=d;const desired=lerp(34,57,clamp((Math.log(d)-Math.log(20))/(Math.log(1100)-Math.log(20)),0,1))*rad;if(!hikeId||!detailMode)goal.elev=lerp(goal.elev,desired,.24);clampState(goal);interactionTime=performance.now();invalidate();}
const pointers=new Map();let mode='pan',gesture=null,downPos=null;
function pos(e){const r=viewport.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function panBy(dx,dy){const scale=2*goal.d*Math.tan(camera.fov*rad/2)/h;const rx=Math.cos(goal.yaw),rz=-Math.sin(goal.yaw),fx=Math.sin(goal.yaw),fz=Math.cos(goal.yaw);goal.x-=dx*scale*rx+dy*scale*fx/Math.max(.45,Math.sin(goal.elev));goal.z-=dx*scale*rz+dy*scale*fz/Math.max(.45,Math.sin(goal.elev));clampState(goal);}
function begin(){if(pointers.size>=2){const [a,b]=[...pointers.values()];gesture={cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,len:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y)),ang:Math.atan2(b.y-a.y,b.x-a.x)};}else if(pointers.size===1){const p=[...pointers.values()][0];gesture={x:p.x,y:p.y};}else gesture=null;}
viewport.addEventListener('contextmenu',e=>e.preventDefault());let markerDrag=false,fromMarker=false;
atlas.addEventListener('click',e=>{if(markerDrag&&e.detail&&e.target.closest?.('.map-point,.atlas-caption,.walk-dot')){e.preventDefault();e.stopImmediatePropagation();markerDrag=false}},true);
atlas.addEventListener('pointerdown',e=>{
 const hit=e.target.closest?.('.map-point,.atlas-caption,.walk-dot');
 if(!hit&&!viewport.contains(e.target))return;
 if(!pointers.size){markerDrag=false;fromMarker=!!hit}
 else markerDrag=true;
 if(!ready||e.pointerType==='mouse'&&e.button>2)return;e.preventDefault();atlas.classList.add("map-used");downPos=pos(e);if(!hit?.classList.contains("walk-dot")||pointers.size)stopFlight();goal={...state};moving=true;mode=e.button===2||e.button===1||e.shiftKey?'orbit':'pan';pointers.set(e.pointerId,pos(e));try{(hit||viewport).setPointerCapture(e.pointerId)}catch{}begin();invalidate()});
atlas.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId)||!gesture)return;if(downPos&&Math.hypot(pos(e).x-downPos.x,pos(e).y-downPos.y)>5)markerDrag=true;if(markerDrag&&fittedId)releaseFit();if(fromMarker&&!markerDrag&&pointers.size===1&&fittedId)return;pointers.set(e.pointerId,pos(e));if(pointers.size===1){const p=[...pointers.values()][0],dx=p.x-gesture.x,dy=p.y-gesture.y;if(mode==='orbit'){goal.yaw-=dx*.006;goal.elev=clamp(goal.elev+dy*.004,30*rad,82*rad)}else panBy(dx,dy);gesture={x:p.x,y:p.y}}else{const [a,b]=[...pointers.values()],g={cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,len:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y)),ang:Math.atan2(b.y-a.y,b.x-a.x)};panBy(g.cx-gesture.cx,g.cy-gesture.cy);if(g.len>gesture.len&&selected&&!hikeId&&hikes[selected]&&!markers.get(selected)?.note.hidden){
 const q=hikes[selected],k=Math.pow(gesture.len/g.len,2.7);
 goal.x=lerp(q.x,goal.x,k);goal.z=lerp(q.z,goal.z,k);
}goal.d=clamp(goal.d*gesture.len/g.len,minDistance(goal),maxDistance());goal.yaw-=orientDiff(gesture.ang,g.ang);gesture=g;}clampState(goal);invalidate()});
function end(e){if(!pointers.has(e.pointerId))return;const p=pos(e);if(!fromMarker&&e.type==='pointerup'&&pointers.size===1&&downPos&&Math.hypot(p.x-downPos.x,p.y-downPos.y)<5){const id=objects?.pick(p.x,p.y);if(id){const q=meta.points.find(v=>v.id===id);if(q)hitPlace(q,e)}else if(hoverCardId)closeCard();}downPos=null;pointers.delete(e.pointerId);moving=pointers.size>0;begin();needHQ=true;invalidate(true)}
atlas.addEventListener('pointerup',end);atlas.addEventListener('pointercancel',end);atlas.addEventListener('lostpointercapture',end);
// Capture across the entire map, including the overlay controls and marker buttons.
atlas.addEventListener('wheel',e=>{
 if(e.cancelable)e.preventDefault();e.stopPropagation();
 const scroll=e.target.closest?.('.point-card,.vt-route-list');if(e.target.closest?.('#routePanel')&&!scroll)return;
 const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?h:1);
 if(scroll&&scroll.scrollHeight>scroll.clientHeight+1){scroll.scrollTop+=delta;return}
 if(!ready||scroll)return;
 const id=e.target.closest?.('.atlas-caption,.map-point')?.dataset.place||pointerNoteId;
 if(delta<0&&wheelLock?.id===selected&&performance.now()-wheelLock.time<1100&&Math.hypot(wheelLock.x-pos(e).x,wheelLock.y-pos(e).y)<80){const p=pos(e);zoom(Math.exp(clamp(delta,-150,150)*.0022),p.x,p.y);return}
 if(delta<0&&id&&hikes[id]&&(selected!==id||hoverCardId))selectPoint(pointById(id),false);
 const p=pos(e);zoom(Math.exp(clamp(delta,-150,150)*.0022),p.x,p.y);
},{capture:true,passive:false});
viewport.addEventListener('keydown',e=>{if(!ready)return;atlas.classList.add('map-used');stopFlight();if(e.key==='+'||e.key==='=')zoom(.75);else if(e.key==='-')zoom(1.33);else if(e.key==='q'||e.key==='Q')goal.yaw-=.25;else if(e.key==='e'||e.key==='E')goal.yaw+=.25;else if(e.key.startsWith('Arrow')){const dx=e.key==='ArrowLeft'?60:e.key==='ArrowRight'?-60:0,dy=e.key==='ArrowUp'?60:e.key==='ArrowDown'?-60:0;panBy(dx,dy)}else return;e.preventDefault();invalidate()});
$('zoomIn').onclick=()=>ready&&zoom(.75);$('zoomOut').onclick=()=>ready&&zoom(1.35);$('north').onclick=()=>ready&&fly({...state,yaw:0,elev:Math.max(state.elev,59*rad)},620);
$('tilt').onclick=()=>{if(ready){const target=state.elev>64*rad?34*rad:state.elev>43*rad?76*rad:53*rad;fly({...state,elev:target},650)}};
$('reset').onclick=()=>{if(ready){panel(false);requestedHike=null;clearHike();closeCard();fly(getHome(),850)}};
$('overview').onclick=()=>{if(ready){panel(false);requestedHike=null;clearHike();closeCard();fly(getHome(true),950)}};
$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else if(atlas.requestFullscreen)atlas.requestFullscreen().catch(()=>{});};$('closeCard').onclick=()=>{closeCard();invalidate(true)};$('cardPrev').onclick=()=>{clearInterval(galleryTimer);showGallery(galleryIndex-1)};$('cardNext').onclick=()=>{clearInterval(galleryTimer);showGallery(galleryIndex+1)};$('card').addEventListener('keydown',e=>{if(e.key==='Escape'){closeCard();invalidate(true)}else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){clearInterval(galleryTimer);showGallery(galleryIndex+(e.key==='ArrowLeft'?-1:1));e.preventDefault()}});$('cardImage').onerror=()=>{if(!$('cardImage').getAttribute('src'))return;$('cardMedia').hidden=true;};$('card').onpointerenter=e=>{if(e.pointerType!=='mouse')return;hoveringCard=true;clearTimeout(cardHoverTimer);clearTimeout(markerHoverTimer);markerHoverTimer=0;};$('card').onpointerleave=e=>{if(e.pointerType!=='mouse')return;hoveringCard=false;schedulePreviewClose();};$('card').addEventListener('pointerdown',e=>{if(hoverCardId&&!e.target.closest('#closeCard')){hoverCardId=null;$('card').classList.remove('is-preview');clearTimeout(cardHoverTimer);}});
new ResizeObserver(resize).observe(viewport);
 new IntersectionObserver(([entry])=>{
  sceneVisible=entry.isIntersecting;hikeInView=entry.intersectionRatio>=.24;
  if(sceneVisible){wakeMap();if(painted){invalidate(true);scheduleMotion()}}
  if(!sceneVisible)atmosphereClock=performance.now();
  if(!hikeInView){hikeLastTick=0;}
 },{threshold:[0,.24,.5,1]}).observe(viewport);
 document.addEventListener('visibilitychange',()=>{atmosphereClock=performance.now();hikeLastTick=0;if(!document.hidden){if(!startedDrawing)nearOnScroll();else if(painted){invalidate(true);scheduleMotion()}}});
 $('weatherToggle').onclick=()=>{
  weatherOn=!weatherOn;atmosphereClock=performance.now();
  $('weatherToggle').setAttribute('aria-pressed',String(weatherOn));
  const title=weatherOn?kmUI.stopClouds:kmUI.startClouds;
  $('weatherToggle').setAttribute('title',title);$('weatherToggle').setAttribute('aria-label',title);
 };
 // Independent lightweight motion loop; CPU fallback redraws ONLY weather
 // canvas and the SVG track, never terrain. Stop when outside viewport.
 function motionLoop(now){
  motionFrame=0;scheduleMotion();
  if(!ready||document.hidden||!sceneVisible){atmosphereClock=now;hikeLastTick=0;return;}
  tickHike(now);
  if(now-lastMotionFrame<(lite||software?66:41))return;
  lastMotionFrame=now;
  if(!cloudsReady||!weatherOn){atmosphereClock=now;return;}
  stepAir(now);
  if(renderer){if(cameraBusy()||raf)return;updateAtmosphere();try{renderer.render(scene,camera)}catch(e){switchToCPU();}}
  else if(software&&!cameraBusy())renderWeatherCPU();
 }
 

try{
 if(!T)throw Error(kmUI.libraryError);
 // Routes: © OpenStreetMap contributors, ODbL. https://www.openstreetmap.org/copyright
 // Avacha: climb ways 1478613041 + 41420426. Pass and Koryak: idilesom.com/kam/places/3492 and /6133.
 // Distances refer to the displayed sections, not round trips or navigation instructions.
 const reviewedHikes={};
 for(const [id,[km,encoded]] of Object.entries({"vach":[4.44,[53083511,157901792,-144,16,-130,130,-129,130,-130,129,-104,141,-96,173,-96,173,-71,166,-71,165,-71,166,-71,165,-82,157,-82,157,-82,157,-82,157,-92,52,-92,52,-43,159,-56,61,-38,118,-8,232,60,187,59,186,60,186,-6,198,-6,198,-6,197,26,209,25,210,92,191,91,191,91,192,37,220,37,219,111,146,111,146,111,145,110,145,66,188,65,187,100,174,100,173,30,196,31,196,-48,192,-49,193,-48,193,-86,163,-87,163,-86,162,44,173,67,179,67,180,-45,204,-46,204,-46,204,-46,204,-45,204,-78,204,-78,204,-78,205,-77,204,-78,205,-78,204,-77,205,-78,204,-78,205,-63,196,-63,197,-64,197,-29,195,-29,196,-29,196,17,226,17,225,-5,102,-41,192,-41,191,-41,191,-41,192,-37,259,-37,260,-37,260,-37,260,6,152,-67,170,-67,170,-67,170,-77,77,-135,55,-135,55,-136,55,-84,82,-80,150,-23,133,-45,118,124,103,96,137,100,86,86,116,34,13,77,-36,59,-63,102,-195,51,-1,107,111,63,120,62,120,112,169,45,19,122,-65,38,46,8,92,-6,98,-50,236,-4,132,30,213,30,213,2,193,2,194,2,193,33,231,33,232,-8,178,26,142,26,143,-1,234,-19,186,-60,117,-59,117,-13,149,-13,149,-35,128,-81,155,-81,156,-95,109,-95,110,-57,135,-57,135,-48,173,-49,173,-34,192,-35,191,-35,191,-35,262,-35,263,-8,188,-9,187,-9,188,23,153,22,153,89,182,-19,191,-20,190,49,110,-47,217,-85,212,-86,212,51,130,51,130,-14,134,-14,135,-41,200,76,151,77,150,11,70,34,40,-42,226,22,132,23,133,116,177,18,185,-25,142,-24,142,26,145,-16,164,42,126,-29,211,-29,211,-29,211,-49,220,-49,220,108,131,107,132,23,104,-23,-104,-107,-132,-108,-131,49,-220,49,-220,29,-211,29,-211,29,-211,-42,-126,16,-164,-26,-145,24,-142,25,-142,-18,-185,-116,-177,-23,-133,-22,-132,42,-226,-34,-40,-11,-70,-77,-150,-76,-151,-124,-126,-124,-126,-124,-127,-124,-126,-151,-77,-150,-78,-151,-77,-150,24,-150,24,-150,24,-150,24,-111,-41,-111,-40,-112,-41,-77,45,-77,45,-99,7,-99,7,-97,88,-97,88,-82,3,-82,2,-77,65,-76,65,-101,148,-103,7,-80,46,-99,104,-100,104,-99,105,-139,70,-138,69,-139,70,-101,20,-83,48,-43,-46,-15,-60,-62,-65,-130,-120,-130,-121,-130,-120,-136,-110,-136,-109,-53,-132,-34,-158,-34,-158,-95,190,-94,191,-95,191,-94,191,-76,170,-76,170,-76,171,-75,170,-47,220,-46,220,-46,220,-47,220,-46,220,-29,165,-28,165,-33,123,-33,124,-72,215,-72,215,-72,215,-62,91,-63,90,-84,66,-85,66,-93,12,-93,12,-66,-26,-64,-107,-105,-90,-109,-53,-109,-52,-135,-9,-149,28,-110,44,-110,44,-109,45,-118,129,-84,43,-94,121,-116,83,-97,13,-82,-63,-44,-106,1,-241,-23,-99,-82,-125,-82,-125,-82,-125,-44,-37,-53,-7,-91,154,-11,124,-42,157,-121,168,-57,174,-61,116,-97,117,-78,219,-78,220,-73,125,-72,125,-84,53,-103,19,-70,-188,46,-200,46,-199,46,-200,46,-200,87,-157,87,-156,87,-156,87,-157,79,-210,78,-211,79,-210,78,-210,78,-211,79,-210,96,-98,2,-165,55,-65,72,-21,8,-158,73,-141,-7,-166,33,-139,96,57,96,56]],"mutnovsky":[1.78,[52480372,158144538,-39,90,-92,101,-92,101,-92,101,-64,216,-64,216,-64,216,-89,161,-88,160,-98,153,-99,153,-98,153,-99,153,-117,135,-116,134,-119,69,-118,69,-122,54,-121,54,-122,54,-114,126,-114,127,-114,126,-114,126,-127,161,-126,161,-127,161,-126,161,-127,162,-91,201,-92,201,-121,165,-122,166,-122,165,-108,182,-108,181,-109,182,-108,182,-108,181,-96,181,-96,181,-96,181,-96,181,-95,181,-96,181,-77,204,-76,205,-61,111,-60,110,-102,84,-60,113,-59,113,-45,238,-46,239,-74,172,-74,173,-74,172,-63,242,-62,243,-66,152,-66,152,-75,112,-75,111,-92,65,-91,64,-148,79,-111,145,-72,199,-72,198,-101,160,-101,159,-127,53,-126,54,-126,53,-81,71,-72,135,-69,211,-99,172,-96,104,-131,42,-77,95,-77,94,-102,61,-102,60,-126,138,-126,138,-126,138,-76,128,-75,128,-76,197,-76,196,-70,230,-96,140,-95,141,-58,116,-111,84,-111,85,-72,181,16,234,15,233,-17,209,-18,209,-39,177,-40,178,-66,168,-65,169,-66,169,-45,148,-44,149,-51,141,-95,120,-99,47,-130,120,-67,37,-73,127,-73,128,-49,110,-50,109,60,178,59,177,59,178,46,187,45,188,46,188]],"opasny":[4.57,[52504828,158117134,-92,136,-93,136,-92,136,-86,100,-86,99,-86,139,-87,140,-86,139,-56,135,-55,136,-49,152,-49,152,-30,138,-29,138,-21,177,-21,177,-21,176,-25,252,-24,252,-25,252,-25,252,-24,252,-25,252,-24,251,-25,252,-24,252,-25,252,0,181,0,181,0,181,-31,246,-32,245,-32,245,-32,246,-32,245,-31,246,-32,245,-32,246,-32,245,-26,127,-26,128,-62,229,-63,230,-63,229,-57,165,-57,165,-56,164,-76,182,-75,181,-76,182,-75,181,-87,182,-88,182,-87,182,-118,171,-118,170,-117,171,-118,171,-118,171,-77,138,-137,2,-104,49,-104,50,-138,85,-138,85,-139,85,-138,85,-139,85,-101,30,-80,-6,-114,-35,-114,-35,-114,-34,-130,24,-130,24,-129,25,-130,24,-144,6,-144,6,-144,6,-116,-25,-116,-26,-116,-25,-112,5,-113,4,-113,5,-115,22,-84,55,-123,105,-123,105,-123,106,-122,105,-160,33,-119,-59,-42,-55,-43,-164,-10,-169,4,-210,4,-210,5,-210,-37,-213,-37,-212,-30,-134,-30,-134,-60,-178,-60,-178,-60,-178,-60,-178,-62,-108,-85,-98,-123,-100,-123,-99,-123,-99,-119,-128,-79,-153,-79,-153,-79,-152,-82,-132,-83,-132,-82,-132,-102,-180,-102,-180,-102,-179,-76,-82,-130,-73,-114,-106,-114,-106,-102,-144,-102,-144,-42,-109,-60,-235,-59,-234,-40,-119,-40,-118,-50,-187,-51,-186,-50,-186,-51,-187,-65,-175,-66,-176,-66,-110,-119,-99,-80,-8,-148,56,-147,56,-90,-7,-90,-8,-105,-83,-88,-148,-87,-148,-88,-148,-88,-148,-71,-56,-88,-18,-89,-18,-88,-53,-88,-53,-145,59,-145,59,-145,60,-146,59,-145,59,-145,59,-145,59,-145,59,-146,59,-145,59,-145,60,-131,36,-130,36,-93,-15,-93,-14,-72,-63,-92,-146,-57,-140,-57,-140,-53,-201,-27,-169,-28,-168,-23,-236,-23,-236,-23,-236,-31,-88,-42,-23,-47,14,-48,60,-45,147,-44,147,-88,182,-88,181,-110,111,-110,111,-110,111,-130,67,-138,-81,-139,-81,-139,-81,-138,-81,-127,-126,-126,-127,-127,-126,-126,-127,-93,94,-45,133,-46,133,-24,133,-24,132,-7,134,-7,134,51,138,51,137,7,118,-20,231,-20,231,-19,231,-40,237,-39,237,-38,179,-39,179,-64,162,-69,95,-50,47,-129,70,-130,70,-92,150,-93,149,-73,222,-72,222,-73,222,-73,222,-34,198,-34,198,-34,198,-83,197,-84,198,-83,198,-75,110,-74,109,-73,188,-72,187,-54,203,-54,204,-53,203,-54,203,-53,203,-52,225,-51,225,-52,225,-72,210,-68,138,-68,139,-67,139,-66,222,-66,221,-66,222,-66,222,-78,183,-78,183,-78,183,-56,97,-57,97,-123,145,-123,145,-97,75,-97,75,-119,36,-120,36,-68,85,-67,85,-81,157,-81,157,-74,74,-74,73,-47,101,-54,175,-54,176,-63,133,-63,134,-47,170,-46,170,-47,170,-97,108,-96,107,-97,108,-158,55,-116,102,-68,81,-69,81,-99,178,-99,178,-52,62,-106,60,-158,22,-128,-20,-73,-102,-73,-102,-87,-88,-88,-88,-52,-153,-52,-153,-5,-210,-5,-210,-5,-210,-36,-185,-36,-185,-49,-171,-48,-172,-24,-251,-24,-252,-24,-251,-24,-252,-24,-252,-24,-251,-50,-240,-50,-239,-50,-239,-50,-240,-50,-239,-50,-240,-50,-239,-51,-239,-50,-240,-67,-189,-68,-190,-68,-189,-68,-190,-78,-136,-78,-137,-78,-136]],"mishennaya":[2.38,[53050949,158643334,103,-187,103,-187,102,-187,103,-187,17,-85,33,-45,-104,-180,-103,-179,-104,-179,-103,-180,-102,-185,-102,-186,-101,-185,-102,-186,-102,-185,-102,-186,-101,-185,-98,-190,-98,-190,-98,-190,-98,-189,-98,-190,-98,-190,-98,-190,-98,-190,-98,-189,-98,-190,-98,-190,-95,-203,-95,-203,-78,-217,-37,-180,-99,204,-100,204,-99,203,-99,204,-99,204,-99,204,-99,204,-83,159,-83,158,-100,161,-100,161,-99,161,-73,239,-73,240,-72,240,-73,240,-79,231,-79,232,-79,231,-80,196,-79,196,-80,196,-80,195,-79,196,-80,196,-80,50,-87,118,-73,186,-72,187,-137,-23,-136,-22,-136,-23,-137,-23,-49,-53,-23,-70,4,-91,27,-75,91,-154,91,-155,91,-155,91,-154,91,-155,10,-104,-43,-94,-51,-41,-70,-5,-146,74,-146,74,-146,74,-146,74,-36,-69,0,-122,31,-94,110,-115,110,-114,110,-114,57,-108,57,-108,52,-180,53,-180,25,-165,26,-166,14,-253,-21,-265,-32,-242,-32,-241,-32,-242,-53,-228,-53,-228,-52,-228,-53,-228,-53,-229,-52,-228,-53,-228,-53,-228,-26,-169,-27,-170,-5,-150,-5,-151,-16,-68,-36,4,-29,100,-35,224,-34,225,-34,224,-35,224,-13,242,-13,242,5,233,4,233,22,185,21,185,-4,71,-17,28,-35,-6,-21,-31,-73,-209,-74,-209,-73,-210,-74,-209,-73,-209,-74,-209,-59,-195,-59,-194,-59,-195,-58,-195,-59,-195,-53,-112,-53,-112,-45,-50,-85,-45,-128,-18,-128,-19,-128,-19,-126,-40,-126,-40,-133,-63,-125,-89,-126,-89,-125,-89,-110,-22,-50,15,-123,101,-88,147,-89,147,-88,148,-75,148,-75,148,-75,148,-8,157,34,135,54,113,54,112,94,125,94,126,53,127,-51,68,-86,61,-86,60,-82,22,-82,23]],"mayak":[10.25,[52950974,158683465,-159,-12,-159,-11,-160,-12,-159,-11,-159,-12,-145,20,-145,20,-145,19,-145,20,-146,20,-129,77,-129,78,-129,77,-130,78,-137,119,-137,119,-137,119,-140,89,-140,90,-141,90,-123,28,-123,28,-133,-44,-132,-45,-133,-45,-113,-10,-112,-11,-134,43,-135,42,-137,118,-137,118,-136,118,-137,118,-137,118,-137,118,-137,118,-152,84,-153,84,-118,18,-118,18,-147,-5,-146,-4,-147,-5,-146,-4,-147,-5,-146,-4,-147,-5,-146,-4,-156,-25,-157,-25,-156,-25,-156,-25,-157,-25,-156,-25,-156,-25,-156,-25,-157,-25,-156,-25,-156,-26,-157,-25,-156,-25,-156,-25,-156,-25,-157,-25,-156,-25,-156,-25,-157,-25,-156,-25,-102,3,-103,3,-150,73,-151,72,-138,116,-137,116,-138,116,-137,115,-138,62,-138,61,-137,61,-138,62,-137,61,-138,61,-131,38,-131,38,-145,-69,-146,-70,-145,-69,-145,-70,-146,-69,-145,-70,-155,-32,-154,-31,-156,-12,-157,-11,-156,-12,-156,-12,-150,94,-151,94,-150,93,-150,94,-150,93,-150,94,-150,93,-150,94,-150,94,-142,108,-141,108,-142,108,-141,109,-142,108,-96,102,-96,102,-104,90,-105,89,-104,89,-142,86,-142,86,-143,86,-142,86,-142,85,-142,86,-143,86,-142,86,-88,33,-88,34,-156,18,-122,-32,-82,14,-82,14,-107,57,-107,57,-108,58,-130,147,-47,168,-35,260,-36,259,-36,260,-4,140,-4,140,7,196,8,197,8,197,-31,178,-30,81,-48,49,-53,35,-144,31,-142,-116,-142,-117,-141,-117,-108,-137,-107,-138,-107,-138,-108,-138,-93,-29,-94,-30,-95,49,-42,141,-42,140,-8,182,-9,182,-8,182,21,256,22,256,22,256,21,257,22,256,22,256,22,256,21,256,22,256,-11,208,-12,208,-11,208,-12,207,-1,222,-2,221,-2,221,-1,221,-17,97,-24,83,-64,109,-102,48,-145,-38,-144,-38,-145,-39,-145,-38,-145,-38,-146,-2,-147,-1,-83,44,-82,44,-107,173,-47,169,-27,251,-7,250,-7,249,-7,250,-7,249,-7,250,-7,249,-7,250,-7,249,-8,250,-7,249,-7,250,-17,122,-44,127,-44,127,-105,103,-153,6,-136,-78,-135,-78,-134,11,-135,10,-88,-11,-89,-11,-80,-55,-81,-56,-100,-160,-100,-161,-99,-160,-100,-161,-100,-161,-86,-181,-87,-181,-87,-181,-107,-178,-108,-179,-108,-179,-107,-178,-75,-224,-74,-224,-75,-224,-74,-224,-104,-112,-105,-112,-104,-112,-103,-67,-103,-67,-103,-67,-119,-40,-120,-42,-120,-40,-120,-42,-107,-75,-108,-75,-66,-72,-82,-182,-83,-182,-83,-182,-82,-183,-83,-182,-87,-161,-87,-161,-87,-162,-87,-161,-87,-161,-106,-126,-111,-52,-112,-52,-111,-53,-87,12,-87,12,-140,64,-141,63,-140,64,-140,64,-111,40,-111,41,-111,40,-92,196,-92,197,-91,196,-54,73,-137,96,-115,-49,-87,-58,-86,-58,-65,-101,-65,-100,-38,-128,-38,-127,-26,-241,1,-198,1,-198,1,-198,-34,-248,-52,-143,-115,-127,-120,-66,-121,-65,-120,-66,-120,-65,-99,-81,-47,-103,-63,-211,-64,-211,-64,-211,-141,-57,-141,-58,-141,-58,-91,-114,-143,-109,-142,-109,-86,-88,-85,-87,-122,31,-122,32,-121,31,-154,1,-155,2,-154,1,-154,1,-155,1,-154,1,-154,1,-97,20,-139,58,-139,59,-138,59,-127,17,-126,17,-106,78,-105,77,-102,2,-102,2,-100,54,-101,54,-85,-3,-126,-60,-127,-60,-126,-60,-138,-34,-138,-33,-138,-34,-137,-34,-138,-34,-80,-64,-103,-31,-104,-30,-111,-51,-112,-52,-111,-51,-69,-73,-68,-73,-94,-141,-94,-142,-59,-190,-60,-190,-59,-190,-105,-28,-106,-27,-108,111,-80,24,-79,24,-77,65,-77,66,-73,187,-73,187,-72,188,-73,187,-72,188,-62,222,-61,221,-64,114,-68,49,-151,24,-152,24,-152,24,-151,23,-152,24,-151,24,-152,24,-152,24,-151,24,-151,35,-151,36,-151,35,-151,35,-151,35,-151,35,-151,35,-151,35,-151,35,-151,35,-150,35,-151,35,-151,36,-151,35,-151,35,-103,123,-103,123,-102,123,-103,185,-33,126,-33,125,-22,153,-22,154,46,238,45,238,45,239,46,238,45,238,76,225,77,224,76,225,9,239,9,239,-11,188,-50,172,-89,97,-138,106,-138,105,-139,106,-138,105,-138,106,-139,106,-138,105,-138,121,-138,121,-138,121,-138,121,-138,121,-138,120,-138,121,-118,111,-118,111,-118,111,-118,111,-118,111,-117,134,-117,134,-117,133,-118,134,-117,134,-117,133,-117,134,-118,134,-69,211,-54,244,-35,223,-34,224,-1,136,-1,136,18,248,53,247,53,248,42,129,43,129,94,209,116,136,115,135,115,135,115,136,116,135,115,135,115,136,41,183,-2,233,-20,248,-20,248,-20,248,-20,248,-20,248,-19,248,-20,248,-51,221,-51,221,-51,220,-51,221,-50,221,-51,221,-51,220,16,266,15,266,16,265,7,221,8,220,7,221,8,220,72,181,71,181,118,152,117,152,135,73,134,73,134,73,134,72,134,73,134,73,140,105,140,105,140,105,89,137,90,137,89,137,-88,206,-87,205,-88,206,-87,205,-87,206,-88,205,-87,206,-88,205,-87,206,-88,205,-87,206,-87,205,-88,206,-96,50,-97,50,-139,6,-149,-41,-121,-122,-121,-122,-122,-121,-121,-122,-121,-121,-121,-122,-118,-132,-118,-132,-118,-131,-118,-132,-118,-132,-118,-132,-118,-131,-158,-39,-158,-39,-158,-39,-106,78,-106,77,-106,78,-63,94,-64,94,-75,147,-74,147,-74,147,-81,195,-81,195,-81,196,-87,149,-87,149,-87,149,-87,150,-119,105,-118,106,-119,106,-118,106,-144,91,-144,92,-144,91,-144,91,-103,108,-102,107,-102,107,-134,100,-133,99,-133,100,-133,99,-133,100,-127,128,-127,127,-84,115,-85,116,-84,115,-116,121,-116,120,-116,120,-116,121,-128,116,-127,116,-128,117,-127,116,-128,116,-134,76,-134,77,-133,76,-134,76,-134,77,-134,76,-151,73,-151,73,-151,74,-139,20,-139,21,-139,20,-138,20,-139,21,-139,20,-130,127,-130,126,-130,126,-129,126,-130,126,-130,127,-130,126,-89,49,-88,50,-116,150,-137,52,-137,52,-138,52,-108,-53,-109,-52,-111,-114,-111,-114,-111,-113,-129,-55,-129,-55,-129,-54,-129,-55,-129,-55,-113,-122,-114,-123,-114,-122,-113,-123,-99,-126,-98,-127,-99,-127,-81,-189,-82,-189,-82,-189,-81,-189,-82,-189,-82,-189,-11,-192,-12,-193,-12,-193,22,-201,22,-201,34,-231,35,-230,34,-231,34,-231,-66,-217,-67,-217,-67,-218,-66,-217,-67,-217,-66,-217,-107,-156,-106,-155,-107,-156,-107,-156,-106,-155,-107,-156,-106,-155,-107,-156,-119,-148,-118,-149,-119,-148,-119,-149,-119,-148,-138,-115,-138,-115,-139,-115,-138,-115,-139,-116,-138,-115,-138,-115,-156,-58,-156,-58,-156,-59,-156,-58,-156,-58,-155,-59,-156,-58,-156,-58,-156,-58,-156,-59,-156,-58,-93,4,-93,4,-109,78,-110,77,-109,77]],"avacha":[7.84,[53259809,158740659,86,163,86,163,86,163,86,163,62,95,142,118,42,81,69,218,57,47,69,223,80,194,79,195,81,146,-4,210,41,117,84,145,111,127,106,76,107,76,55,231,56,232,55,232,1,199,2,199,52,108,52,108,79,75,80,74,1,208,73,116,71,57,105,144,105,145,101,172,105,114,105,113,105,114,-14,70,-91,55,-92,55,24,180,-29,186,-29,186,21,161,-16,49,-132,50,-6,67,54,246,13,269,13,269,32,126,1,241,2,240,1,241,-21,189,26,130,-17,139,-17,140,31,146,46,85,-15,92,-44,45,-33,74,44,58,-46,69,0,84,-28,97,45,184,-5,217,-4,217,-4,217,23,222,0,150,0,151,21,243,21,243,21,243,-23,137,4,137,3,138,-31,202,10,115,-49,111,-50,112,-24,226,-24,227,-57,224,-25,202,-19,30,0,64,-35,185,-35,184,-35,185,-16,219,3,236,3,236,4,236,3,236,11,183,12,182,11,182,44,242,44,241,44,241,9,161,33,233,33,233,34,232,33,233,21,209,21,209,21,208,-18,254,-19,254,-18,254,-81,142,-81,141,-101,79,-6,102,-28,47,42,164,-70,48,38,216,-17,45,-43,38,25,51,27,164,-77,94,16,163,-19,140,26,105,-24,255,24,86,-69,141,-7,194,27,56,-54,177,27,73,-14,55,25,79,-24,27,-27,93,5,157,-24,44,26,39,-15,32,13,50,-49,238,-60,191,-4,169,-21,33,19,66,-26,167,-27,168,26,30,-18,26,8,49,-21,147,-20,146,9,47,-36,70,25,62,-20,67,24,99,-40,45,-4,91,20,49,-20,79,8,119,-14,179,-26,63,-9,225,-15,31,11,83,-17,56,11,253,11,253,-12,75,12,180,12,180,57,232,56,231,57,231,56,232,18,161,18,161,5,141,4,141,32,216,32,216,33,216,8,255,-43,125,23,193,-53,133,4,80,-20,142,19,209,-1,218,-23,98,18,98,-17,60,10,151,-24,101,28,37,-13,108,18,56,-23,50,-26,160,9,47,-29,98,-13,117,-38,154,-38,154,13,51,-26,71,-13,118,-49,94,-15,94,-34,18,-15,53,-23,10,-11,58,-24,30,-6,75,-76,77,-33,105,-25,22,3,52,-32,69,0,78,-32,48,-30,113,-52,124,-51,124,-1,53,-30,51,-40,164,-41,33,-42,119,-41,120,-25,198,-33,48,-30,171,-36,99,1,54,-40,42,17,66,-1,106,-29,22,-54,-7,-24,77,-35,35,-15,92,-36,30,-4,99,-69,37,-78,210,30,120,-43,22,-85,-6,-58,159,-95,91,-13,117,32,181,-3,100,-21,51,-108,126,-39,91,-11,241,-11,240,-29,172,1,129,-36,92,5,113,-15,155,-14,154,-75,159,54,218,-13,51,-44,51,-1,263,-38,176,-5,143,-5,142,-34,180,5,191,5,192,5,191,-70,104,-23,69,-2,206,-2,206,-35,176,-36,175,-20,224,-41,79,-5,104,-30,35,-20,106,-57,73,6,103,-19,65,-14,177,1,211,1,211,-7,221,-8,221,-7,222,-15,146,-15,146,-23,59,-2,126,-47,110,-11,74,20,90,-25,174,-24,173,-48,126,21,120,-84,96,1,138,-19,163,-20,164,-41,146,-42,145,8,73,-29,48,10,117,-47,187,-46,188,14,75,-47,216,-47,217,-47,216,-3,153,-31,152,-31,152,-1,248,40,186,-31,160,19,206,-7,176,-10,58,-34,45,13,68,-41,71,-60,181,-60,181,-38,184,-37,183,-38,184,-24,250,-25,251,11,53,-42,141,-19,158,-17,262,5,210,5,209,4,53,42,73,80,56,65,105,42,116,42,117,54,81,25,101,89,224,90,224,34,160,-14,184,35,108,-1,160,-1,160,17,129,47,175,47,174,29,253,36,165,37,164,29,220,45,151,44,151,33,178,32,177,33,178,47,177,66,209,65,208,66,209,65,209,66,209,78,173,78,172,79,173,78,173,42,42,46,125,73,133,74,134,62,95,62,95,31,20,23,94,57,129,58,129,95,143,96,143,27,120,70,107,58,166,58,167,58,166,36,46,66,162,75,72,88,135,89,135,136,118,137,118,136,118,133,150,134,151,79,59,79,59,97,108,97,108,97,107,34,198,92,183,85,214,84,215,85,215,41,169,41,170,40,224,39,224,39,223,36,68,104,31,2,151,62,146,70,239,26,186,25,185,52,214,53,213,46,83,27,117,48,113,47,114,101,167,102,167,82,182,82,182,95,148,95,148,95,147,85,184,86,183,76,225,76,225,76,224,77,225,76,225,76,225,76,224,77,225,76,225,76,224,81,210,82,210,81,210,82,210,66,210,56,238,57,238,56,239,57,238,35,197,35,196,36,196,30,218,31,217,30,217,30,217,13,189,12,188,25,172,25,171,7,195,6,195,-12,91,64,152,64,153,58,167,59,168,7,252,-10,267,-11,268,-10,267,-16,203,-17,202,-17,202,-44,232,-43,232,-44,232,-44,232,-44,232,-5,221,-6,220,-5,221,12,222,11,222,12,222,12,222,-16,227,-16,228,-16,227,15,184,15,184,-20,227,10,199,10,199,11,198,30,175,30,174,27,235,28,235,-12,198,-41,209,-41,210,5,186,5,186,5,187,-19,181,-74,237,-37,244,-36,244,-80,82,-3,86,-47,140,-80,153,-62,76,-118,49,-96,-30,-107,35,-135,-78,-113,-32,-116,16,-73,88,-61,119,-54,51,-32,124,-83,91,-82,91,-95,164,-72,21,-118,-75,-53,-161,-38,-9,-84,142,-85,142,-84,142,-75,200,-78,146,-77,145,-54,156,-72,34,-46,143,-69,90,-4,87,-29,4,-69,81,-69,81,-106,63,-11,31,-64,37,-19,44,-33,10,-23,68,-60,56,-18,50,-96,24,-29,112,-80,163,-79,163,-46,55,-92,65,-92,66,-100,155,-82,86,-82,85,-87,190,-87,190,-62,101,-40,117,-117,147,-30,138,-30,138,-53,167,-52,166,-85,113,-82,177,-82,176,-82,177,-82,177,-71,22,-56,140,-81,63,-81,63,-19,167,-74,147,-27,124,-83,141,-83,141,-108,19,-107,18,-33,60,-78,54,-44,132,-124,7,-110,66,-19,223,-130,55,-3,134,-82,-37,-17,12,15,148,-79,25,-16,134,-16,133,-19,16,-75,-28,-21,179,-36,43,-4,39,-33,2,-17,66,-19,14,-102,-23,-102,-23,-36,55,-69,-7,-13,153,-40,91,-112,8,-11,102,-63,-16,-6,139,-77,-34,-14,68,-65,-35,-22,153,-70,-38,-1,73,-48,203,-125,-87,-84,-21,-14,150,-46,152,-30,-31,-90,4,-118,-27,-118,-27,-118,-27,-17,138,-16,137,-48,187,-48,187,-50,154,-50,154,-88,214,-87,213,-88,213,-70,41,-47,71,-3,72,58,154,20,110,-4,139,-3,138,-33,175,-33,176,-74,129,-73,130,-48,140,-48,139,-109,157,-59,189,-43,254,-71,166,-71,165,-16,116,-28,72,-123,142,-34,203,-45,102,-110,156,-110,157,-110,157]],"geyser":[0.53,[54436320,160136907,24,55,48,-17,101,-10,110,47,111,48,39,66,0,52,72,48,2,6,9,-8,23,40,20,17,7,28,108,33,107,32,120,163,149,0,125,114,76,20,48,-171,49,-172,101,-166,17,-35,6,-177,7,-177,-7,177,-6,177,-17,35,-101,166,-49,172,-48,171,1,118,66,188,53,241,53,241,53,241,53,241,53,241,49,118,-14,123,-52,179,-52,179,-52,178,-7,163,-6,162,-20,24,-111,-75,-55,45,10,182,9,181,-6,93,-38,78]],"tolbachik":[11.96,[55734930,160314503,-40,82,-125,13,-30,38,-14,244,-14,243,-21,101,-80,212,48,98,9,98,-39,253,-39,254,-5,272,-4,271,-5,272,7,157,26,144,81,211,81,211,80,211,81,211,63,99,62,100,103,129,102,128,103,129,128,101,129,101,128,101,128,101,129,101,128,101,128,101,68,84,69,83,117,183,117,182,117,182,100,192,100,192,100,192,100,191,106,160,106,160,106,159,90,106,90,105,91,85,92,84,113,69,113,69,123,132,122,131,122,132,100,67,99,67,133,6,132,6,154,-40,155,-40,126,-51,125,-50,126,-51,123,-3,122,-3,112,-46,112,-45,62,21,118,94,119,94,82,32,121,-46,121,-47,121,-46,125,21,135,65,143,-3,142,-3,143,-2,143,-3,48,30,36,58,37,161,12,172,-10,166,-10,166,-61,191,-10,99,32,116,53,44,51,-8,77,-89,76,-90,82,-11,82,-12,79,53,88,-16,88,-16,124,-78,78,-76,77,-77,80,-28,81,-28,147,65,147,66,147,65,147,66,147,65,147,66,147,65,145,59,144,59,144,59,145,59,144,59,145,60,130,-27,130,-27,138,5,139,5,152,58,151,57,152,58,151,57,151,58,152,57,151,58,139,22,139,23,139,22,139,23,139,23,136,-16,137,-15,136,-15,137,-16,157,-28,157,-29,157,-28,151,28,151,29,151,28,94,92,93,91,109,209,109,209,78,97,79,96,111,22,112,21,103,-27,102,-26,116,-140,116,-139,116,-140,116,-139,116,-140,135,-98,135,-98,135,-99,134,-98,135,-99,135,-98,117,-105,117,-104,116,-105,139,70,91,219,9,210,9,209,9,209,-31,191,-31,192,-32,191,67,209,142,38,99,112,80,164,80,163,80,163,80,163,91,214,90,215,91,215,91,214,90,215,115,114,115,115,114,114,142,75,142,75,127,-40,127,-40,126,-40,127,-41,121,-107,121,-107,133,-150,132,-151,133,-150,142,-130,142,-131,142,-130,142,-131,142,-131,142,-130,93,-158,94,-159,93,-158,94,-158,65,-193,65,-193,64,-193,65,-194,46,-221,46,-221,46,-221,46,-221,129,-151,78,-156,79,-156,1,-175,92,-151,87,-3,114,38,113,38,57,132,78,1,60,-183,25,-194,41,-31,55,-1,96,78,129,-13,118,147,117,147,80,-23,80,-22,91,99,90,99,48,20,108,-67,101,3,64,136,64,137,77,42,134,-34,135,-35,94,18,95,16,67,-76,120,6,41,51,45,167,45,166,49,59,140,90,124,12,124,12,76,153,75,153,76,153,120,191,121,191,120,191,120,191,91,67,111,-12,111,-12,128,-43,113,35,109,118,63,100,63,101,89,106,115,-7,99,79,59,4,66,-59,52,-110,105,-101,102,-163,54,-114,55,-115,143,-118,67,-132,67,-131,74,-47,115,-21,114,-21,128,-9,129,-10,128,-9,128,-10,135,-40,135,-39,135,-40,135,-39,135,-40,135,-40,132,-64,131,-64,150,-8,150,-7,113,-44,113,-44,113,-44,116,-23,116,-22,116,-22,151,-7,150,-6,151,-7,150,-6,142,23,143,23,142,23,142,23,143,23,142,23,147,8,147,7,148,7,130,-16,130,-15,130,-16,131,-15,133,8,133,8,134,8,133,7,134,8,149,26,150,25,150,25,150,26,150,25,150,26,139,-6,138,-5,139,-6,138,26,138,25,137,26,138,26,138,25,138,26,138,25,135,71,135,71,135,71,131,30,87,-33,87,-33,81,-101,82,-101,80,-21,104,44,104,43,147,80,147,80,147,79,147,80,74,161,138,137,138,138,63,98,63,99,85,92,84,93,96,194,96,194,57,223,85,225,69,101,108,117,107,117,107,116,131,57,120,110,95,123,94,123,96,5,96,5,95,129,94,59,81,16,101,-14,42,-41,92,-7,92,-8,144,-84,132,61,106,125,106,125,105,125,41,21,148,-17,78,51,67,71,59,103,60,103,83,79,120,30,120,30,120,31,113,134,112,134,137,104,138,104,138,104,112,161,112,161,112,162,112,161,112,161,112,162,109,66,108,67,92,99,123,57,143,-69,129,5,128,4,131,62,132,62,131,62,116,-28,95,35,120,96,121,97,121,97,65,27,129,3,129,3,151,51,150,50,79,80,91,140,91,139,90,140,104,213,103,212,61,96,60,96,43,189,82,112,77,145,76,145,104,81,150,46,151,46,115,70,115,70,114,70,136,30,136,30,136,30,136,30,136,30,136,30,96,93,97,93,96,93,138,53,138,54,138,54,138,54,129,135,137,85,138,86,137,85,138,-7,138,-6,138,-7,138,-6,138,-7,138,-6,126,-52,127,-51,126,-51,137,-29,136,-29,137,-28,160,16,160,16,91,112,91,111,91,111,136,112,136,111,100,139,65,150,133,120,87,152,138,129,137,129,100,209,124,149,123,149,119,-23,119,-23,106,111,105,110,106,111,105,111,61,153,62,153,109,131,110,131,110,132,109,131,98,89,98,88,98,89,71,161,70,161,121,68,122,69,122,68,121,69,136,133,137,134,136,134,97,32,119,-17,120,-18,83,50,83,49,138,129,139,129,138,129,138,129,76,109,158,1,98,32,115,62,116,62,115,62,124,144,124,143,86,157,86,157,86,157,22,76,77,96,76,97,97,190,93,68,93,121,94,121,63,14,29,-31,51,-6,97,69,97,70,57,10,116,114,117,114,44,-6,81,71,78,36,79,36,109,20,132,125,132,125,130,148,130,147,130,148,130,147,130,148,130,148,130,167,129,168,129,167,130,168,129,167,145,102,145,102,144,102,106,102,143,94,142,93,152,20,152,20,123,-13,123,-13,123,-13,114,11,114,11,105,136,106,135,60,51,81,32,82,31,136,7,137,6,72,82,137,69,29,64,117,46,118,46,67,82,68,83,53,-45,129,33,129,32,130,33,129,32,67,83,68,83,100,-3,120,128,95,-6,95,-6,44,86,128,31,129,32,128,32,129,31,98,91,97,91,98,91,120,61,119,61,87,138,87,138,54,-63,123,79,122,80,123,79,76,168,75,168,76,168,118,101,146,-28,69,154,92,-34,91,138,92,137,93,14,41,196,40,195,40,196,69,110,68,110,86,56,85,57,39,142,39,143,147,-36,58,128,107,13,84,90,84,90,141,-5,113,145,113,144,113,144,64,163,63,162,44,59,142,91,119,11,119,11,46,30,44,113,88,4,104,106,119,81,120,81,119,81,124,117,124,116,107,39,108,39,107,39,148,111,102,188,118,120,119,120,118,120,118,119,118,120,119,120,90,133,90,134,119,112,118,113,119,113,92,105,93,106,92,105,117,106,116,105,117,106,86,52,86,53,98,93,98,94,94,110,94,110,94,110,120,161,119,161,76,74,75,75,155,72,155,73,155,72,135,97,136,96,136,96,124,66,123,66,124,66,124,66,105,137,81,226,81,227,33,152,10,285,-22,141,42,171,79,120,14,143,89,225,89,225,42,262,-4,177,39,111,30,157,29,158,63,44,35,70,-7,223,21,199,22,199,53,154,54,154,-7,277,55,178,54,178,55,178,66,183,66,182,-6,144,-48,46,-109,189,-94,106,-94,107,-94,106,-87,141,-87,141,-87,141,-101,94,-101,94,-108,-2,-109,-2,-108,-1,-144,11,-144,12,-144,12,-139,85,-139,85,-139,85,-139,86,-139,85,-108,76,-107,76,-107,76,-109,56,-109,56,-109,57,-100,81,-80,45,-80,44,-102,29,-103,29,-47,200,109,120,110,120,109,121,68,92,67,93,34,93,35,45,36,8,19,50,64,35,35,75,50,14,86,87,85,86,85,26,62,130,46,49,15,99,137,63,28,56,13,114,27,17,83,153,39,30,90,3,60,50,92,224,22,251,14,26,80,-44,20,19,22,100,77,107,92,88,92,87,84,-10,106,39,106,38,32,60,76,59,75,60,131,137,130,137,131,137,130,137,131,137,106,53,106,52,107,53,132,3,132,4,67,30,8,150,100,56,101,56,62,76,127,79,127,78,118,15,119,15,120,92,36,70,54,44,121,62,121,62,88,62,88,63,92,95,91,96,117,164,148,79,64,114,66,-29,24,14,93,112,92,25,94,113,93,114,64,-3,51,34,41,111,46,21,56,122,57,123,135,20,140,79,139,78,60,-26,85,-97,57,-23,63,27,109,208,73,197,122,62,23,34,32,214,33,214,68,5,51,119,88,44,74,209,74,209,43,191,92,39,92,39,89,170,80,57,57,94,136,44,136,44,136,44,81,43,72,66,73,65,55,20,90,6,91,6,128,-8,128,-8,128,-8,128,-9]],"gorely":[4.69,[52574066,158090370,-113,-56,-126,-112,-52,-9,-94,9,-115,42,-114,43,-53,-13,-49,-120,-48,-120,-61,-97,-141,-112,-141,-112,-141,-112,-119,-123,-118,-123,-83,-33,-83,-33,-123,7,-123,6,-27,-135,-69,-70,-49,-110,-48,-109,-86,-90,-62,-109,-62,-108,-52,-155,-74,-72,-74,-71,-144,-52,-68,-70,-78,-142,-78,-141,-77,-45,-77,-44,-59,-63,-38,-72,-45,-175,-77,-172,-76,-171,-77,-172,-52,-242,-64,-130,-64,-131,-1,-47,-54,-69,-11,-43,-106,-97,-48,-102,-83,-123,-82,-123,-83,-123,-74,-227,-75,-226,-52,-72,-65,13,-86,-59,-81,-133,-80,-92,-66,-147,-67,-147,-66,-146,-128,-154,-128,-153,-31,-139,-32,-140,4,-55,-19,-58,0,-117,-17,-76,48,-198,-10,-114,-53,-172,-94,-216,-93,-216,-73,-144,-73,-143,-72,-144,-14,-90,-26,-40,-15,-117,-48,-127,-2,-92,-61,-244,-23,-178,-76,-161,-9,-138,-8,-139,-33,-141,-33,-140,-70,-169,-23,-187,-30,-85,-25,-19,-57,-230,-55,-148,-38,-147,-11,-120,-52,-75,-12,-104,-66,-211,-66,-211,-11,-86,-89,-143,-15,-138,-15,-137,0,-210,-25,-160,-40,-81,-21,-145,-12,-233,8,-178,-41,-152,19,-143,-56,-205,-2,-48,45,-205,-4,-169,-64,-112,-20,-149,-85,-208,-86,-208,-78,-156,-77,-156,-78,-157,-99,-141,-98,-142,-99,-141,-99,-142,-54,-147,-54,-146,-128,-152,-25,-255,-50,-119,-51,-120,-55,-222,-68,-186,-68,-185,-109,-154,-68,-180,-112,-83,-82,-156,-82,-156,-60,-54,-56,-148,-106,-115,-94,-130,-94,-131,-22,-168,-23,-168,-44,-93,-34,-37,-115,-50,-58,-108,-59,-108,-71,-91,-71,-91,-49,-108,-65,-63,-35,-86,-124,-150,-124,-150,-124,-150,-89,5,-136,-123,-136,-122,-38,-93,-97,-119,-98,-118,-92,-217,-92,-217,-96,-68,-95,-67,-115,-140,-115,-140,-115,-140,-51,-129,-51,-129,-19,-86,-95,-175,-4,-72,-59,-99,-60,-99,-21,-88,-121,-123,-85,-156,-85,-156,-85,-125,-85,-125,-85,-125,-61,-237,-61,-237,-47,-121,-48,-120,-120,-102,-121,-102,-120,-102,-121,-102,-103,-118,-109,-79,-109,-78,-109,-78,-76,-113,-96,-52,-96,-52,-73,-11,-81,34,-99,-27,-35,-50,-90,-55,-85,-86,-87,-35,-100,-84,-100,-85,-152,-76,-83,-95,-56,-102,-67,-19,-93,-204,-94,-204,-28,-249,-50,-209,-50,-210,-50,-210,-53,-127,-16,-183,-37,-157,-67,-159,-17,-133,-109,-137,3,-108,-34,-64,-15,-93,-40,-57,10,-125,-11,-130,-49,-194,-111,-133,-111,-133,-13,-53,28,-219,-5,-68,58,-167,25,-127,-17,-109,21,-227,21,-228,-16,-169,-17,-170,35,-125,-30,-64,5,-34,43,-59,-48,-62,-2,-113,-23,-109,-76,-199,-25,-187,-31,-110,-47,-72,18,-117,-51,-93,24,-124,-43,-92,17,-123,-23,-60,-29,-211,10,-162,-16,-48,18,-101,-19,-105,33,-64,32,-141,-27,-170,58,-167,59,-167,-17,-125,-59,-178,21,-263,-33,-160,-32,-159,-71,-204,-70,-204,-81,-164,-35,-245,-34,-245,-35,-246,-34,-245,-47,-124,-31,-172,-7,-170,-7,-170,-6,-34,-66,-66,-14,-44,-23,-196,-24,-196,-23,-197,-50,-216,3,-186,3,-186,-31,-132,15,-183,-46,-136,-25,-211,9,-142,-64,-196,-22,-134,-58,-63,-37,-190,-62,-91,-16,-126,-36,-61,-19,-128,-68,-63,-39,-88,-59,-6,-60,-152,-48,-62,-6,-64,-64,-148,-22,-141,-59,-155,-59,-156,-34,-181,-83,-177,-19,-131,-18,-132,15,-59,-19,-66,10,-64,-25,-235,-24,-236,8,-124,37,-167,69,-236,68,-236,8,-139,-16,-136,-45,-166,16,-192,16,-192,15,-192,63,-171,63,-170,72,-167,95,-93,65,-148,102,-62,101,-136,102,-136,101,-136,89,-203,88,-204,64,-241,63,-241,119,-140,120,-140,120,-140,56,-186,56,-186,56,-185,93,-166,93,-165,93,-165,93,-165,93,-165,51,-174,51,-174,50,-174,47,-193,46,-193,47,-194,46,-193,7,-229,6,-229,7,-229,-14,-139,-15,-138,38,-147,15,-190,15,-190,-13,-260,-14,-260,-13,-260,-26,-258,-26,-259,-25,-258,-9,-231,-8,-231,-8,-231,-43,-211,-42,-210,-43,-211]],"verblud":[2.34,[53259809,158740659,86,163,86,163,86,163,86,163,62,95,142,118,42,81,69,218,57,47,69,223,80,194,79,195,81,146,-9,160,14,91,58,111,58,110,111,127,112,88,132,82,132,83,131,82,132,82,132,83,132,82,131,107,132,106,131,107,150,87,150,87,149,88,150,87,149,87,150,87,110,91,109,91,126,165,111,177,111,178,110,178,111,177,110,178,111,178,111,177,110,178,111,178,110,178,79,137,78,138,88,200,89,199,88,200,82,131,82,131,83,84,144,94,144,94,111,111,111,112,111,111,111,112,143,110,143,110,123,164,123,164,59,109,59,110,48,123,48,122,99,183,98,183,98,183,80,203,29,120,2,229,1,229,19,177,69,193,68,192,68,193,68,193,91,165,90,164,88,186,88,187,89,186,114,171,115,171,114,172,115,171,98,170,97,170,98,170,98,170,123,117,124,116,96,163,59,206,59,207,59,206,59,206,58,207,53,230,53,231,52,230,53,231,54,163,54,163,44,259,45,258,44,258,133,34,48,57,120,88,120,87,120,88,119,88,124,113,123,113,123,114,123,114,111,27,111,28,104,59,117,116,118,115,117,116,118,116,117,116,118,115,119,136,119,136,142,-36,70,210,-2,79,38,114,12,105,-52,129,-70,89,-28,98,-34,206,-34,206,-34,206,2,187,1,188,1,188,11,150,19,69,-7,110,44,134,-4,61,24,85,11,135,-22,115,-11,156,-12,156,8,159,8,160,22,126,-79,155,-79,156,-116,161,-5,150,-5,150,15,121,-2,196,-3,195]],"dacha":[0.52,[52532147,158198037,7,-260,8,-171,11,-152,81,-201,137,-124,61,-167,50,-207,-24,-128,-6,-234,-6,-234,-27,-108,-87,-69,-87,-70,-105,-123,-104,-123,-113,-85,-114,-85,-83,-87,-69,-65,-32,-122,-45,-36,-67,47,-79,-21,-22,-65,1,-85,32,-115,4,-175,-25,-224,29,-204,-12,-144,-54,-101,-54,-100,-37,-227,-63,-112,-62,-112,-100,-105,-101,-106,-65,-153,-65,-153,-45,-142,-44,-142,-54,-189,10,-176,9,-176]],"koryak":[8.38,[53262210,158740919,82,173,83,173,83,173,82,173,92,121,92,122,92,121,37,199,38,198,37,199,-14,190,-13,189,-14,190,54,206,54,207,53,207,54,206,94,204,94,204,95,203,94,204,94,204,98,139,98,140,98,140,98,139,110,184,109,185,110,184,109,185,110,184,95,118,95,118,85,181,84,182,85,181,84,182,85,181,92,143,92,143,92,143,141,54,119,102,119,102,136,136,135,135,136,136,135,76,133,150,133,150,73,126,72,126,84,198,83,199,67,94,67,94,62,161,62,161,62,161,93,164,94,163,141,123,123,153,124,153,146,56,146,57,99,11,100,10,149,-34,148,-34,149,-34,153,-77,153,-77,153,-77,154,-77,153,-78,153,-77,153,-77,153,-77,100,-115,99,-115,101,-172,101,-171,101,-172,101,-172,125,-73,125,-72,119,-170,119,-170,119,-170,96,-111,96,-110,96,-111,135,-81,135,-80,77,-70,77,-70,115,-43,116,-42,115,-43,93,-76,93,-75,84,-11,83,-10,103,-53,102,-54,141,-125,142,-126,141,-125,86,-178,86,-178,86,-178,86,-178,86,-178,62,-204,62,-204,62,-204,137,-25,136,-25,137,-25,134,-13,133,-13,134,-12,133,-13,134,-13,145,0,146,0,145,0,111,14,111,15,111,14,118,137,118,137,119,138,118,137,118,137,103,143,102,143,103,143,51,215,52,214,51,215,128,64,128,65,128,64,128,139,129,140,120,64,119,65,120,64,111,0,112,0,111,0,107,93,107,93,107,93,115,54,116,54,109,182,109,182,109,107,109,108,114,-167,115,-168,110,-100,110,-101,124,-136,124,-136,124,-136,129,0,128,0,34,-179,34,-179,34,-179,128,-75,129,-75,115,0,116,0,116,150,115,151,119,59,118,59,118,59,119,59,109,128,109,129,126,56,126,56,125,55,126,56,126,56,122,-32,122,-32,96,-86,96,-86,154,-11,154,-10,32,-140,32,-139,116,-118,115,-118,97,-139,96,-140,88,-102,87,-101,83,-161,84,-160,70,-161,71,-161,122,-172,122,-172,109,-139,109,-140,109,-139,109,-140,96,-182,96,-182,137,-82,137,-83,137,-82,136,-82,137,-83,137,-82,38,-214,39,-215,115,-11,116,-10,154,-43,154,-43,148,-65,147,-64,90,-107,90,-108,90,-172,89,-171,77,-236,129,-118,128,-118,32,-183,32,-182,64,-183,64,-182,84,-97,83,-96,141,-86,141,-85,148,-21,147,-22,97,54,96,53,153,53,154,54,98,115,99,114,98,115,103,42,103,43,135,33,134,32,148,-26,148,-27,148,-26,148,-26,158,-43,159,-43,158,-43,71,-150,70,-150,128,-54,129,-54,115,-64,115,-64,97,0,96,0,90,-54,89,-54,45,-172,45,-171,102,-86,103,-86,116,-21,115,-22,115,-128,116,-129,128,0,129,0,96,-33,96,-32,90,-75,90,-75,124,-157,124,-158,124,-157,96,11,96,11,154,64,52,-107,52,-107,67,-228,67,-228,120,-165,119,-164,120,-165,120,-164,120,-165,119,-164,120,-165,142,-40,143,-41,154,-14,154,-15,154,-14,138,-43,138,-43,137,-42,138,-43,141,43,141,42,120,65,120,64,120,65,109,96,109,97,98,-79,99,-78,98,-79,112,-113,112,-112,112,-113,112,-113,103,-129,103,-128,93,-134,93,-135,92,-134,93,-134,92,-172,93,-171,92,-172,93,-171,92,-172,90,-129,90,-129,102,-96,103,-97,128,-36,129,-35,128,-36,147,-11,148,-11,70,-150,71,-150,137,-71,136,-72,137,-71,51,-172,52,-171,51,-172,96,-172,96,-172,133,-100,132,-100,133,-100,141,43,141,43,137,0,136,0,137,0,120,14,119,15,120,14,140,34,140,34,139,35,140,34,140,34,147,-38,148,-37,154,31,155,30,154,31,155,31,109,-93,110,-92,109,-93,91,-11,91,-11,84,-64,84,-64,68,-104,67,-104,94,-85,94,-84,78,-110,79,-109,51,-118,51,-118,93,-149,93,-148,93,-149,79,-79,79,-80,86,-42,87,-41,97,-171,98,-170,97,-171,55,-190,56,-191,55,-190,56,-125,57,-125,85,-65,85,-65,104,-185,103,-185,104,-184,103,-185,104,-185,58,-138,57,-137,25,-155,25,-155,60,-113,60,-112,86,-52,87,-51,61,-98,61,-98,69,-122,69,-122,71,-171,71,-170,71,-171,68,-109,69,-109,117,-95,116,-95,117,-95,118,-49,119,-50,118,-49,91,-17,91,-17,122,43,121,43,122,43,91,-2,92,-2,90,-24,90,-24,85,-56,85,-56,104,7,104,7,84,-70,84,-70,82,-152,81,-152,91,-45,92,-45,108,-193,86,-104,86,-103,47,-190,46,-190,47,-190,110,-189,110,-190,110,-190,110,-189,50,-209,50,-209,50,-209,96,-69,97,-69,75,-239,74,-239,74,-240,75,-239,101,-58,102,-58,86,-95,86,-94,90,-16,90,-15,142,-129,141,-130,101,-118,101,-118,101,-118,101,-118,95,-52,94,-52,74,-95,74,-95,87,-55,88,-55,103,-165,103,-165,104,-165,103,-165,103,-116,104,-115,103,-116,102,-179,101,-179,102,-180,101,-179,102,-179,82,-186,82,-187,82,-186,42,-197,43,-198,42,-197,67,-192,66,-191,96,-152,96,-151,96,-152,96,-152,56,-120,57,-120,76,-79,77,-79,119,-32,119,-33,51,-167,51,-168,26,-175,26,-175,105,-177,104,-176,105,-177,97,-124,98,-124,97,-124,100,-10,100,-11,88,-137,89,-137,51,-167,51,-168,-1,-161,-2,-160,42,-211,43,-210,42,-211,63,-184,62,-184,63,-184,76,-87,76,-86,125,-56,124,-56,125,-56,127,-116,126,-115,105,-21,73,-94,74,-94,89,-36,88,-36,76,-95,76,-95,86,-46,86,-46,109,-125,110,-126,109,-125,60,-115,60,-115,80,-72,80,-73,69,-97,69,-97,91,-20,91,-20,84,-73,84,-73,89,-36,89,-36,92,186,91,187,92,186,91,186,14,154,14,153,19,-155,18,-155,-30,-150,-30,-150,-84,-61,-83,-61,-81,-93,-82,-92]],"avapass":[3.42,[53259809,158740661,96,180,97,179,96,180,96,180,85,78,86,77,51,145,51,145,32,16,-35,118,122,166,122,165,122,166,122,165,122,166,122,165,122,166,120,180,119,180,119,179,120,180,120,180,119,179,119,180,120,180,130,109,129,110,130,109,129,110,130,109,137,131,137,131,137,132,137,131,137,131,137,131,137,132,137,131,137,131,137,131,137,132,137,131,137,131,137,131,137,132,137,131,137,131,96,168,97,169,96,168,106,137,107,137,106,137,121,143,121,144,121,143,115,100,115,100,116,175,115,175,82,187,81,186,82,187,112,150,112,150,68,230,68,230,-10,160,-10,160,58,250,57,250,19,165,19,165,-39,145,-40,145,3,130,32,262,31,263,32,263,32,262,2,207,3,206,2,207,25,130,25,130,69,185,69,185,69,185,69,185,74,165,74,165,72,0,51,190,51,190,51,190,25,145,25,145,5,205,5,205,-52,215,-52,215,-2,145,-1,145,55,200,54,200,55,200,83,192,82,193,83,193,83,192,-22,255,-23,255,-23,255,-22,255,37,230,50,237,50,236,50,237,56,160,56,160,56,160,108,120,108,120,70,215,70,215,99,200,118,30,76,100,84,230,107,80,72,147,72,146,72,147,35,190,-4,195,-3,195,33,215,33,215,-9,220,-31,145,-32,145,42,195,42,195,41,195,42,195,101,180,101,180,39,203,39,204,39,203,4,210,4,210,106,70,106,70,106,133,106,134,106,133,134,60,97,75,97,75,82,25,82,25,58,110,50,-20,81,15,80,15,134,95,133,95,141,30,29,-50,132,-50,80,70,80,70,94,45,94,45,75,70,76,70,150,-10,145,40,145,40,100,-40,100,-40,112,-7,111,-6,112,-7,107,55,107,55,120,90,120,90,119,90,120,90,120,90,138,40,139,40,62,110,119,80,120,80,77,-130,67,-10,135,100,77,-90,106,-65,105,-65,141,15,142,15,133,118,133,119,133,118,133,118,133,119,133,118,100,180,100,180,121,55,121,55,98,-30,139,85,139,85,91,10,92,10,113,80,114,80,113,80,113,80,117,137,116,136,117,137,103,80,103,80,128,63,128,64,128,63,151,30,151,30,69,125,69,125,124,40,125,40,45,-20]]})){
  const coordinates=[];let y=0,x=0;
  for(let i=0;i<encoded.length;i+=2){y+=encoded[i];x+=encoded[i+1];coordinates.push([y/1e6,x/1e6])}
  reviewedHikes[id]={km,coordinates};
 }
 const trails=Promise.resolve([reviewedHikes,{"vach":{"bounds":[0.42500000000000265,0.5779662106098568,0.43640350877193357,0.5940902117199559],"n":385,"liteN":193,"source":"Mapterhorn DEM z12","spacingM":25},"avacha":{"bounds":[0.5026315789473716,0.5417504286080423,0.518421052631577,0.5601548838655694],"n":385,"liteN":193,"source":"Mapterhorn DEM z12","spacingM":31},"mutnovsky":{"bounds":[0.44473684210526193,0.6805601025395647,0.4600877192982469,0.7055062132662925],"n":385,"liteN":193,"source":"Mapterhorn DEM z12","spacingM":39},"opasny":{"bounds":[0.4451754385964894,0.681465315049417,0.45657894736842386,0.6977415378750037],"n":385,"liteN":193,"source":"Mapterhorn DEM z12","spacingM":26},"mishennaya":{"bounds":[0.4912280701754407,0.5863987753557397,0.49684210526315825,0.5940902117199559],"n":257,"liteN":129,"source":"Mapterhorn DEM z12","spacingM":18},"mayak":{"bounds":[0.49736842105262835,0.611459923928316,0.5041228070175463,0.6245989587055135],"n":257,"liteN":129,"source":"Mapterhorn DEM z12","spacingM":31},"gorely":{"bounds":[0.43833333333333574,0.669689498798247,0.4481578947368458,0.6834564196680674],"n":385,"liteN":193,"source":"Mapterhorn DEM z12","spacingM":22},"tolbachik":{"bounds":[0.6359649122807026,0.05906365645048624,0.6505263157894754,0.08490727651923617],"n":385,"liteN":193,"source":"Mapterhorn DEM z12","spacingM":41},"geyser":{"bounds":[0.6228070175438619,0.3269304632400601,0.6298245614035115,0.337907870974763],"n":257,"liteN":129,"source":"Mapterhorn DEM z12","spacingM":26},"verblud":{"bounds":[0.49956140350877254,0.5421189398309576,0.5098245614035101,0.555557802295366],"n":513,"liteN":257,"source":"Mapterhorn DEM z12","spacingM":16},"koryak":{"bounds":[0.4978070175438628,0.5358518996824083,0.5070175438596496,0.5527982645777759],"n":385,"liteN":193,"source":"Mapterhorn DEM z12","spacingM":27},"dacha":{"bounds":[0.4517543859649115,0.6792926317437681,0.45877192982456455,0.688703305732819],"n":257,"liteN":129,"source":"Mapterhorn DEM z12","spacingM":22}}]);
  [meta,low,baseImage,deskImage,rimImage,shadowImage,grainImage,shoreImage,oceanImage,cardData]=initial;
 for(const el of root.querySelectorAll('[data-card-id]')){
   const c=cardData[el.dataset.cardId];if(!c)continue;
   const cover=el.querySelector('img');
   c.img=srcOf(cover);c.imgAlt=cover.alt;c.cat=el.querySelector('.vt-card-kicker').textContent.trim();
   c.title=el.querySelector('.vt-card-title').textContent.trim();
   c.tags=(el.dataset.groups||'').split(',').filter(Boolean).map(n=>filterNames[+n]).concat((el.dataset.aliases||'').split('|').filter(Boolean));
   c.mapLabel=el.dataset.label||c.title;
   const point=meta.points.find(p=>p.id===c.id);
   if(point)point.name=el.dataset.mapName||c.title;
   c.desc=el.querySelector('.vt-card-desc').textContent.trim();
   c.article=el.querySelector('.vt-card-foot a')?.getAttribute('href')||null;
 }
 [hikes,hikeTerrain]=await trails;hikeTerrain.avapass=hikeTerrain.verblud;prepareHikes();
 if(low.length!==meta.gridWidth*meta.gridHeight)throw Error(kmUI.modelError);
 for(const p of [...meta.points,...(meta.sceneryPoints||[])].filter(p=>p.kind==='steam')){const [x,z]=world(p.u,p.v);mist.push({x,z,w:1.75,h:.72,lift:.30,im:0,alpha:.79,steam:true},{x:x+.37,z:z-.26,w:1.15,h:.54,lift:.43,im:1,alpha:.66,steam:true})}camera=new T.PerspectiveCamera(42,1,.25,3000);objects=window.KamchatkaObjects?.(T,meta,heightAt,()=>state,pointProject,smallAssets);
 buildMarkers();resize();state=getHome();clampState(state);goal={...state};ready=true;needHQ=true;updateCamera();
 root.dataset.palette="kamchatka39";window.kamchatkaAtlas={getState:()=>({...state,software,mode:assetMode(),maxDistance:maxDistance(),detailCount:activeDetails.size,loadedDetails:detailCache.size,fullTexture:highBaseLoaded,waitingNear,minDistance:minDistance(state),activeHike:hikeId,localDetail:localPatch?.id||null,demGrid:localPatch?.arr?Math.round(Math.sqrt(localPatch.arr.length)):0,localSource:localPatch?.sourceN||0,fittedId,hikeProgress,stopIndex:walkIndex,paused:walkPaused,stops:walk?.steps.map(s=>s[1])||[],weatherTime:airTime,near:camera?.near,models:objects?.models||[],buildings:localData?.buildings?.length||0,cards:Object.keys(cardData).length,route:[...routeIds]}),meta,select:id=>{const p=meta.points.find(p=>p.id===id);if(p)selectPoint(p,false)},home:()=>$('reset').click()};
 performance.mark('kam-controls-ready');watchScene();
}catch(e){shell.dataset.loadFailed=1;console.error(e);$('loaderTitle').textContent=kmUI.sceneError;$('loaderText').textContent=kmUI.sceneHint;}
// Controls and the low-resolution source data can be ready before the map
// reaches the viewport. Keep the same projection and artwork for both paths.

function nearOnScroll(){
 const rect=viewport.getBoundingClientRect();
 const pad=Math.min(560,Math.max(260,innerHeight*.65));
 if(rect.top<innerHeight+pad&&rect.bottom>-pad)wakeMap()
}
function wakeMap(){
 if(startedDrawing||!ready||document.hidden)return;
 startedDrawing=true;
 sceneGate?.disconnect();
 for(const event of ['scroll','wheel','touchmove'])window.removeEventListener(event,nearOnScroll,true);
 atlas.removeEventListener('pointerdown',wakeMap,true);
 atlas.removeEventListener('focusin',wakeMap,true);
 startDrawing().catch(error=>{
  console.error(error);
  loader.querySelector('#loaderTitle').textContent=kmUI.sceneError;
  loader.querySelector('#loaderText').textContent=kmUI.sceneHint
 })
}
function watchScene(){
 const rect=viewport.getBoundingClientRect();
 if(!('IntersectionObserver' in window)||(rect.top<innerHeight&&rect.bottom>0)||selected||flight){wakeMap();return}
 sceneGate=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))wakeMap()});
 sceneGate.observe(viewport);
 for(const event of ['scroll','wheel','touchmove'])window.addEventListener(event,nearOnScroll,{capture:true,passive:true});
 atlas.addEventListener('pointerdown',wakeMap,{capture:true,passive:true});
 atlas.addEventListener('focusin',wakeMap,true)
}
function scheduleMotion(){
 if(!motionFrame&&painted&&sceneVisible&&!document.hidden)motionFrame=requestAnimationFrame(motionLoop)
}
async function startDrawing(){
 await pauseWork();
 if(!await createGpu()){
  baseImage=await pigmentAsync(baseImage,low,meta.gridWidth,meta.gridHeight);
  oceanImage=await pigmentAsync(oceanImage,null,1,1);
  switchToCPU()
 }
 if(renderer&&localPatch&&!localMesh)installLocal(localPatch);
 resize();
 await pauseWork();
 updateCamera();renderLabels();
 if(renderer){
  try{renderer.render(scene,camera)}catch(e){switchToCPU();drawCPU(false)}
 }else drawCPU(false);
 painted=true;
 loader.classList.add('hidden');performance.mark('kam-map-ready');
 scheduleMotion();
 invalidate(true);

 const later=fn=>typeof requestIdleCallback==='function'?requestIdleCallback(fn,{timeout:850}):setTimeout(fn,180);
 later(async()=>{try{region=await mapFetch(ASSET+'elizovo.json?v=23').then(r=>r.json());if(localData)objects?.setData({...localData,region});invalidate(true)}catch(e){console.warn('Regional roads:',e.message)}});
 later(async()=>{try{localData=await mapFetch(ASSET+'local-objects.json?v=12').then(r=>r.json());objects?.setData({...localData,region});invalidate(true)}catch(e){console.warn('Local objects:',e.message)}});
 // The desktop texture is loaded independently from atmospheric effects, even if FPS mode is lite.
 if(!smallAssets()&&(!renderer||renderer.capabilities.maxTextureSize>=4096)){
  setTimeout(async()=>{try{const image=await loadImg(ASSET+'paper.webp','low');baseImage=software?await pigmentAsync(image,low,meta.gridWidth,meta.gridHeight):image;highBaseLoaded=true;if(renderer){baseTexture.dispose();baseTexture.image=image;baseTexture.needsUpdate=true;}else{basePixels=pixels(baseImage);}invalidate(true)}catch(e){console.warn('Desktop atlas:',e.message)}},1600);
 }
 setTimeout(async()=>{try{const suffix=(lite||software||smallAssets())?'-lite':'';[cloudImages,cloudShadowImages]=await Promise.all([Promise.all([...Array.from({length:4},(_,i)=>loadImg(ATM+'weatherfield-'+i+suffix+'.webp','low')),...[0,1,2].map(i=>loadImg(ATM+'mist-'+i+suffix+'.webp','low'))]),Promise.all([0,1,2,3].map(i=>loadImg(ATM+'weatherfield-shadow-'+i+'.webp','low')))]);cloudsReady=true;atmosphereClock=performance.now();installCloudsGpu();invalidate(true)}catch(e){console.warn('Cloud textures:',e.message)}},80);

}
}
(function(){
'use strict';

const host=demoRoot,backup=host.replace('raw.githack.com','rawcdn.githack.com');
const defaults=stopMedia;
const style=document.createElement('style');style.textContent="dialog#spot-zoom{position:fixed;inset:0;margin:auto;padding:0;border:0;width:min(910px,94vw);max-width:94vw;max-height:94vh;max-height:94dvh;overscroll-behavior:contain;border-radius:14px;background:#141517;color:#fff;box-shadow:0 12px 70px #0006;overflow:auto;line-height:1.35;font-family:inherit;text-align:left;user-select:text;touch-action:auto}\ndialog#spot-zoom:not([open]){display:none!important}\ndialog#spot-zoom::backdrop{background:rgba(7,10,16,.81)}\ndialog#spot-zoom .sp-shell{display:flex;flex-direction:column;align-items:stretch}\ndialog#spot-zoom .sp-top{display:flex;min-height:48px;align-items:center;justify-content:space-between;gap:8px;padding:2px 6px 2px 18px;color:#f6f5f0}\ndialog#spot-zoom .sp-top span{font-size:14px;font-weight:500;line-height:1.3}\ndialog#spot-zoom .sp-top button{display:grid;place-items:center;flex:none;cursor:pointer;width:44px;height:44px;min-height:44px;padding:0;background:transparent;color:#fff;border:0;border-radius:50%;touch-action:manipulation}\ndialog#spot-zoom .sp-top button:hover{background:#ffffff24}\ndialog#spot-zoom .sp-image{display:block;position:static;align-self:center;cursor:zoom-out;width:auto;max-width:100%;height:auto;max-height:66vh;max-height:min(67dvh,calc(92dvh - 180px));min-height:64px;object-fit:contain;filter:none;background:transparent}\ndialog#spot-zoom .sp-caption{padding:15px 19px 18px}\ndialog#spot-zoom .sp-caption h3{margin:0;color:white;font-size:clamp(18px,3vw,26px);font-weight:700;letter-spacing:-.02em;line-height:1.18}\ndialog#spot-zoom .sp-note{margin:6px 0 0;font-size:14px;line-height:1.35;color:#e5e2d9}\ndialog#spot-zoom [hidden]{display:none!important}\ndialog#spot-zoom .sp-credit{display:flex;flex-wrap:wrap;gap:5px 16px;margin-top:8px;font-size:13px;font-weight:400;line-height:1.5}\ndialog#spot-zoom .sp-credit a{color:#d5dcfe;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}\ndialog#spot-zoom :focus-visible{outline:2px solid #e8ff40;outline-offset:-2px}\nhtml:has(#spot-zoom[open]){overflow:hidden}\n@media(max-height:500px){dialog#spot-zoom .sp-top{min-height:40px}dialog#spot-zoom .sp-caption{padding:8px 14px 12px}dialog#spot-zoom .sp-caption h3{font-size:18px}dialog#spot-zoom .sp-note,dialog#spot-zoom .sp-credit{margin-top:4px;font-size:12px}}\n#kam-block #atlas #card #cardMedia img.spot-preview{display:block;position:absolute;inset:0;object-fit:cover;width:100%;height:100%;filter:none;opacity:1;z-index:1;cursor:zoom-in;pointer-events:auto;touch-action:manipulation}\n#kam-block #atlas #card #cardMedia img.spot-preview[hidden]{display:none!important}\n#kam-block #atlas #card #cardMedia img.spot-preview:focus-visible{outline:2px solid #e8ff40;outline-offset:-3px}\n#kam-block #atlas #card #cardMedia{pointer-events:auto}\n@media(max-width:720px){#kam-block #atlas #card.walk-open #hikeHud #hikeReplay:after{inset:-4px -6px -6px -2px}}\n\ndialog#spot-zoom .sp-image{aspect-ratio:3/2;width:100%;background:#141517}dialog#spot-zoom .sp-image.sp-loading{background:#1b1d1f}#kam-block #cardMedia:has(.spot-preview) #cardImage{visibility:hidden}\n";document.head.appendChild(style);
function createSpotViewer(host,resolveSource){
 const d=document.createElement('dialog');
 d.id='spot-zoom';
 d.setAttribute('aria-labelledby','spot-caption');
 d.innerHTML=kmMarkup("<div class=\"sp-shell\"><div class=\"sp-top\"><span></span><button type=\"button\" aria-label=\"@@closePhoto@@\" autofocus><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" width=\"21\" height=\"21\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button></div><img class=\"sp-image\" alt=\"\" draggable=\"false\"><div class=\"sp-caption\"><h3 id=\"spot-caption\"></h3></div></div>");
 host.append(d);
 const find=q=>d.querySelector(q),img=find('img');
 let restore=null;
 const close=()=>{if(d.open)d.close()};
 find('button').onclick=close;
 d.addEventListener('click',e=>{e.stopPropagation();if(e.target===d||e.target===img)close()});
 for(const type of ['pointerdown','pointermove','pointerup','wheel','dblclick','touchmove'])d.addEventListener(type,e=>e.stopPropagation());
 d.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();close()}});
 d.addEventListener('close',()=>{if(!d.open){img.removeAttribute('src');const fn=restore;restore=null;fn?.()}});
 return {close,dialog:d,show(shot,index,onClose){
  if(d.open||!shot)return;
  restore=onClose;
  find('.sp-top span').textContent=shot.title+'  ·  '+(index+1)+' / 4';
  img.alt=shot.alt;img.classList.add('sp-loading');img.onload=()=>img.classList.remove('sp-loading');img.src=resolveSource(shot.src);
  find('h3').textContent=shot.point;

  d.showModal()
 }};
}

const init=()=>{
 const root=document.getElementById('kam-block');
 if(!root||root.dataset.stopModule)return;
 root.dataset.stopModule='1';
 const $=id=>root.querySelector('#'+id),atlas=$('atlas'),card=$('card'),box=$('cardMedia'),play=$('hikeReplay');
 if(!atlas||!card||!box||!play)return;
 const info=()=>window.kamchatkaAtlas?.getState?.();
 const viewer=createSpotViewer(atlas,s=>s);
 let img=null,origin=null;
 function prepare(shot,n,index){
   if(!shot?.im)return null;
   const im=shot.im;
   usePhoto(im,shot.thumb,n===index?'high':'low');
   return im
 }

 const db=defaults;let previous='',shown=null,serial=0;
 const hide=()=>{
   if(img&&origin){
     img.onload=img.onclick=img.onkeydown=null;
     for(const a of ['data-point','class','aria-label','role','aria-haspopup','tabindex','title','draggable'])img.removeAttribute(a);
     origin.replaceWith(img)
   }
   origin=null;img=null;shown=null;$('cardImage').removeAttribute('aria-hidden')
 };
 const paint=()=>{
   const state=info(),id=state?.activeHike,i=state?.stopIndex;
   if(!id||card.hidden||!card.classList.contains('walk-open')||!(i>=0)){
     previous='';serial++;hide();viewer.close();return
   }
   const key=id+'-'+(i+1);
   
   if(key===previous)return;
   previous=key;hide();const run=++serial;
   const sequence=db[id],shot=sequence?.[i],photo=prepare(shot,i,i);
   if(!photo||!shot)return;
   // At most one stop ahead. A direct jump always requests the selected photo first.
   if(!navigator.connection?.saveData&&sequence[i+1])prepare(sequence[i+1],i+1,i);

   const display=()=>{
     if(serial!==run||!photo.naturalWidth||info()?.activeHike!==id||info()?.stopIndex!==i)return;
     const title=$('cardType').textContent.split('·')[0].trim(),point=$('cardName').textContent;
     shown={...shot,title,point,alt:shot.alt||title+'. '+point};
     photo.onload=null;img=photo;origin=document.createComment('stop');img.replaceWith(origin);
     img.className='spot-preview';img.draggable=false;img.tabIndex=0;
     img.setAttribute('role','button');img.setAttribute('aria-haspopup','dialog');img.title=kmUI.openPicture;
     img.onclick=e=>{e.stopPropagation();inspect()};
     img.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopPropagation();inspect()}};
     img.dataset.point=key;img.setAttribute('aria-label',kmUI.pictureLabel+shown.alt);box.append(img);$('cardImage').setAttribute('aria-hidden','true')
   };
   photo.onload=display;if(photo.complete)display()
 };

 const inspect=()=>{
  const st=info();if(!shown||viewer.dialog.open||!st||!img)return;
  const id=st.activeHike,i=st.stopIndex,wasPlaying=!st.paused&&st.hikeProgress<1;
  if(wasPlaying)play.click();
  const shot=shown;
  viewer.show(shot,i,()=>{
   const cur=info();
   if(wasPlaying&&cur?.activeHike===id&&cur.stopIndex===i&&cur.paused&&cur.hikeProgress<1)play.click()
  });
  const big=viewer.dialog.querySelector('img');
  big.onerror=()=>{if(!viewer.dialog.open)return;
   if(big.src.startsWith(host)&&host!==backup){big.src=shot.src.replace(host,backup);return}
   big.onerror=null;big.src=img?.currentSrc||shot.thumb
  };
 };
 const obs=new MutationObserver(paint);obs.observe(card,{attributes:true,attributeFilter:['class','hidden','data-walk-step']});paint();
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

(function(){var root=document.getElementById('kam-block'),base=root.getAttribute('data-host'),spare=base.replace('cdn.jsdelivr.net','gcore.jsdelivr.net'),start=false;const find=id=>root.querySelector('#'+id),trip=find('tripButton'),panel=find('routePanel'),atlas=find('atlas'),toolsBar=root.querySelector('.vt-card-tools'),count=find('tripCount'),catalog=find('points'),preset=find('presetAdd');const status=document.createElement('span');status.style.cssText='position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden';status.setAttribute('role','status');root.append(status);const pending=new Set(),earlyTour=['airport','monument','vach','tah','vilpass','dacha','waterfall','sokoch','bystraya','malki','gorely','port','sea','avapass','verblud','halak'];const btnFor=id=>catalog.querySelector('[data-card-id="'+id+'"] .vt-check');const ready=()=>typeof btnFor('avacha').onclick==='function';let awaitingOpen=false,initial=true;const detail=find('card'),screenBox=window.visualViewport;const phone=matchMedia('(max-width:760px),(max-height:520px) and (pointer:coarse)');let fitFrame=0,reveal=false;function fitCard(){fitFrame=0;const opening=reveal;reveal=false;if(!phone.matches||detail.hidden||detail.classList.contains('is-preview'))return;const rect=atlas.getBoundingClientRect(),top=screenBox?.offsetTop||0;const margin=20;const edge=top+(screenBox?.height||innerHeight)-margin;const start=Math.max(top+12,rect.top+72);const room=edge-start;if(opening&&room<232&&rect.top>top+12&&!document.fullscreenElement){const shift=Math.min(rect.top-top-12,Math.max(0,rect.bottom-edge));if(shift>1){window.scrollBy({top:Math.ceil(shift),behavior:'instant'});scheduleFit();return}}
const offset=Math.max(8,Math.min(rect.bottom-edge,rect.height-225));detail.style.setProperty('--visible-edge',Math.round(offset)+'px');detail.style.setProperty('--visible-room',Math.max(145,Math.floor(rect.bottom-offset-start))+'px');}
function scheduleFit(open=false){if(open===true)reveal=true;if(!fitFrame)fitFrame=requestAnimationFrame(fitCard);}
new MutationObserver(()=>{if(!detail.hidden&&!detail.classList.contains('is-preview')){detail.scrollTop=0;scheduleFit(true)}}).observe(detail,{attributes:true,attributeFilter:['hidden','class']});new MutationObserver(()=>{detail.scrollTop=0;scheduleFit(true)}).observe(find('cardName'),{childList:true});for(const target of[window,screenBox])if(target){for(const event of['scroll','resize'])target.addEventListener(event,()=>{if(!detail.hidden&&phone.matches)scheduleFit()},{passive:true})}
new MutationObserver(()=>{if(!detail.hidden)scheduleFit(false)}).observe(detail.querySelector('.card-body'),{childList:true});

function placeTrip(){const above=atlas.getBoundingClientRect().top>80&&panel.hidden&&!document.fullscreenElement;if(above&&trip.parentNode!==toolsBar)toolsBar.prepend(trip);if(!above&&trip.parentNode!==atlas)atlas.insertBefore(trip,panel);}
function updateLabels(){const before=!ready();for(const card of catalog.querySelectorAll('article')){const b=card.querySelector('.vt-check,.vt-ready-badge');if(!b)continue;const tour=b===preset,id=card.dataset.cardId;if(before){const on=tour?earlyTour.every(k=>pending.has(k)):pending.has(id);card.classList.toggle('is-selected',on);b.setAttribute('aria-pressed',String(on));}
const active=card.classList.contains('is-selected');const label=active?(tour?kmUI.tourAdded:kmUI.inRoute):(tour?kmUI.addTour:kmUI.addCard);if(b.textContent!==label)b.textContent=label;if(tour){b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',active?kmUI.removeWholeTour:kmUI.addWholeTour)}}
if(before){if(count.textContent!==String(pending.size))count.textContent=pending.size;trip.hidden=!pending.size}
const b=find('cardRouteToggle');if(b.getAttribute('aria-pressed')==='false'&&b.textContent!==kmUI.addPlace)b.textContent=kmUI.addPlace;placeTrip();}
catalog.addEventListener('click',e=>{if(e.target.closest('#presetRoute')&&!e.target.closest('a,button')&&!ready()){e.preventDefault();e.stopPropagation();preset.click();return}
const b=e.target.closest('.vt-check,.vt-ready-badge');if(!b)return;const card=b.closest('article'),ids=b===preset?earlyTour:[card.dataset.cardId],active=card.classList.contains('is-selected');if(!ready()){e.preventDefault();e.stopPropagation();ids.forEach(id=>active?pending.delete(id):pending.add(id));updateLabels();}
status.textContent=card.querySelector('h2').textContent+(active?kmUI.removed:kmUI.added);},true);trip.addEventListener('click',e=>{if(!ready()){e.preventDefault();awaitingOpen=true;status.textContent=kmUI.opensLater;return}
if(trip.parentNode===toolsBar){atlas.insertBefore(trip,panel);requestAnimationFrame(()=>find('mapZone').scrollIntoView({block:'start',behavior:'instant'}));}},true);const obs=new MutationObserver(()=>{if(initial&&ready()){initial=false;for(const id of pending){const b=btnFor(id);if(b&&b.getAttribute('aria-pressed')!=='true')b.click()}
pending.clear();if(awaitingOpen&&!trip.hidden)trip.click();}
updateLabels();});obs.observe(count,{childList:true});obs.observe(find('cardRouteToggle'),{childList:true});obs.observe(panel,{attributes:true,attributeFilter:['hidden']});updateLabels();let frame=0;function position(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;placeTrip()})}
window.addEventListener('scroll',position,{passive:true});window.addEventListener('resize',position);document.addEventListener('fullscreenchange',position);function retry(img){if(img.src.indexOf(base)===0&&base!==spare)img.src=img.src.replace(base,spare)}
root.addEventListener('error',function(e){if(e.target.tagName==='IMG')retry(e.target)},true);root.querySelectorAll('img').forEach(function(im){if(im.complete&&!im.naturalWidth&&im.src)retry(im)});function lib(file,url){return new Promise(function(ok,fail){var s=document.createElement('script');s.fetchPriority='high';s.src=url+'assets/'+file;s.onload=ok;s.onerror=function(){if(url!==spare)lib(file,spare).then(ok,fail);else fail()};document.head.appendChild(s)})}
let watch,waiting;
const mapZone=find('mapZone'),query=find('locationSearch'),form=find('searchForm');
const startFilters=find('filters');
form.removeAttribute('onsubmit');
if(form.dataset.send)waiting='search';
startFilters.addEventListener('click',e=>{if(!ready()&&e.target.closest('button'))run()},true);
query.addEventListener('input',()=>{if(!ready()){delete startFilters.dataset.select;run()}});

function afterLoad(){
 if(!ready())return;
 if(startFilters.dataset.select!=null){
    const index=Number(startFilters.dataset.select);delete startFilters.dataset.select;
    startFilters.querySelectorAll('button')[index]?.click()
 }else if(query.value.trim())query.dispatchEvent(new Event('input',{bubbles:true}));
 const action=waiting;
 waiting=null;
 if(action==='search') form.requestSubmit();
 else if(action)action.click()
}
function run(){
 if(start)return;
 start=true;
 if(watch)watch.disconnect();
const lite=useLite();Promise.all([lib('three.min.js',base),lib('atlas-objects.js',base),warmTerrain(lite)]).then(([, ,data])=>startAtlas(data,lite)).then(afterLoad).catch(function(){shell.dataset.loadFailed=1;root.querySelector('#loaderTitle').textContent=kmUI.loadError;root.querySelector('#loaderText').textContent=kmUI.loadHint})}
// Keep fast taps and keyboard input while WebGL is starting.
function earlyChoice(e){
 if(shell.dataset.loadFailed||ready()||e.target.closest('a,button,details[open]'))return;
 const item=e.target.closest('article[data-card-id]');
 if(!item)return;
 e.preventDefault();waiting=item;run();
 mapZone.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
catalog.addEventListener('click',earlyChoice,true);
catalog.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')earlyChoice(e)},true);
form.addEventListener('submit',e=>{if(!ready()){e.preventDefault();waiting='search';run()}},true);
root.addEventListener('focusin',run,{once:true});
root.addEventListener('pointerdown',run,{once:true,passive:true});
if('IntersectionObserver' in window){
 watch=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting))run()
 },{rootMargin:Math.ceil(window.innerHeight)+'px 0px'});
 watch.observe(mapZone)
}else run()
if(waiting||startFilters.dataset.select!=null||query.value.trim())run();
})();

})();
