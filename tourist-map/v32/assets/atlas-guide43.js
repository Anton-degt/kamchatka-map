/* Kamchatka terrain atlas. Actual sampled Mapterhorn elevation surface.
   Original camera controls and paper cartography. The generated artistic concept is not used as terrain. */
(async()=>{
'use strict';
const baseURL=new URL('../',document.currentScript.src),root=document.getElementById('kam-atlas'),$=id=>root.querySelector('#'+id),viewport=$('viewport'),atlas=$('atlas'),labels=$('labels'),loader=$('loader');
$('searchForm').addEventListener('submit',e=>{e.preventDefault();if(!ready)$('mapZone').scrollIntoView({block:'start'})});
const trackStyle=document.createElement('style');trackStyle.textContent="#kam-block #atlas .atlas-caption{width:var(--photo-size);height:var(--photo-size);touch-action:none}\n#kam-block #atlas .map-point{touch-action:none}\n#kam-block #atlas .atlas-caption:before{inset:calc((var(--photo-size) - 40px)/2)}\n#kam-block #atlas .atlas-caption .atlas-caption-photo{border-radius:3px}\n#kam-block #atlas .atlas-caption .atlas-caption-name{top:50%;left:50%;line-height:1.12;max-width:var(--label-width);font-size:10px;font-weight:600;box-sizing:border-box;padding:1px 2px;text-wrap:balance;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n#kam-block #atlas .atlas-caption[data-stop]::after{right:-4px;top:-4px;width:11px;min-width:11px;height:11px;border:1px solid #fff;background-size:8px}\n#kam-block #atlas .map-point i{width:7px;height:7px;border-width:1px}\n#kam-block #atlas .map-point.selected i,#kam-block #atlas .map-point.is-hover i{width:9px;height:9px;border-width:1.5px}\n#kam-block #atlas .route-overlay #noteLeaders{stroke:#3d3628;stroke-width:.8;opacity:.76}\n#kam-block #atlas .route-overlay #noteLeaderHalo{stroke-width:2;opacity:.65}\n#kam-block #atlas .route-overlay #selectedNoteLeader{stroke:#171781;stroke-width:1.2}\n#kam-block #atlas #card .trail-hint{border:0;cursor:pointer;background:#e8e8f7;border-radius:7px;font:600 13px/1.2 var(--vt-text);color:#101090;display:flex;align-items:center;padding:8px 11px;gap:7px;min-height:36px;margin:6px 0 8px;clear:both;width:100%;justify-content:center}\n#kam-block #atlas #card .trail-hint[hidden],#kam-block #atlas #card #hikeHud[hidden]{display:none}\n#kam-block #atlas #card .trail-hint:before{content:'';width:16px;height:16px;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%23101090' stroke-width='1.7'%3E%3Cpath d='M5 16h9a3 3 0 0 0 0-6H6a3 3 0 0 1 0-6h9'/%3E%3Ccircle cx='4' cy='16' r='2.1' fill='white'/%3E%3Ccircle cx='16' cy='4' r='2.1' fill='white'/%3E%3C/svg%3E\") center/contain no-repeat}\n#kam-block #atlas #card #hikeHud{display:flex;clear:both;align-items:center;min-height:32px;gap:5px;flex-wrap:wrap;font-variant-numeric:tabular-nums}\n#kam-block #atlas #card .trail-fit{display:inline-grid;place-content:center;border-radius:6px;min-width:32px;min-height:32px;color:#101090;background:#e7e7f6}\n#kam-block #atlas #card #hikeReplay{margin-left:auto;min-height:32px}\n#kam-block #atlas #card .trail-hint:hover,#kam-block #atlas #card .trail-fit:hover{background:#dadaf3}\n#kam-block #atlas #hikeHalo{stroke:#fffdf6;stroke-width:7;opacity:.96}\n#kam-block #atlas #hikeProgress{stroke:#181595;stroke-width:3.7}\n#kam-block #atlas #hikeEnds{stroke-width:2.1;fill:#fffefa}\n#kam-block #atlas #hikeHead{fill:#15158e;stroke:white;stroke-width:2.2}\n@media(max-width:760px),(pointer:coarse){\n#kam-block #atlas .atlas-caption:before{inset:calc((var(--photo-size) - 44px)/2)}\n#kam-block #atlas .atlas-caption .atlas-caption-name{font-size:9.5px}\n#kam-block #atlas .atlas-caption[data-stop]::after{width:10px;min-width:10px;height:10px;background-size:7px}\n#kam-block #atlas #hikeProgress{stroke-width:3.25}\n#kam-block #atlas #hikeHalo{stroke-width:6.25}\n}\n@media(max-width:720px){\n#kam-block #atlas.hike-focus .ctl{top:9px;left:50%;transform:translateX(-50%);flex-direction:row;width:min(calc(100% - 18px),340px);box-sizing:border-box;justify-content:space-between}\n#kam-block #atlas.hike-focus .ctl button{flex:1;min-width:0;height:35px;border:0;border-right:1px solid #e6decb21}\n#kam-block #atlas.hike-focus .ctl button:last-child{border:0}\n#kam-block #kam-atlas #atlas.hike-focus>#tripButton{top:56px;right:9px}\n#kam-block #kam-atlas #atlas.hike-focus #routePanel{top:105px;max-height:calc(100% - 116px)}\n}\n@media(max-width:720px) and (orientation:portrait){\n#kam-block #kam-atlas #atlas:not(:fullscreen){min-height:min(505px,86svh)}\n#kam-block #kam-atlas #atlas.hike-focus #card #cardName{margin-bottom:5px}\n}\n";trackStyle.textContent+="#kam-block #atlas .walk-layer {position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden}\n#kam-block #atlas .walk-layer[hidden],#kam-block #atlas .walk-layer [hidden]{display:none!important}\n#kam-block #atlas .walk-dot{position:absolute;top:0;left:0;display:grid;place-items:center;box-sizing:border-box;width:21px;height:21px;border-radius:50%;border:1.75px solid #12128e;box-shadow:0 0 0 1.5px #fffdf6,0 1px 5px #20181466;color:#151585;background:#fffef9;font:800 12px/1 var(--vt-text);letter-spacing:0;padding:0;cursor:pointer;pointer-events:auto;touch-action:none;user-select:none;transition:background .16s,color .16s;-webkit-tap-highlight-color:transparent}\n#kam-block #atlas .walk-dot:before{content:'';position:absolute;inset:-9px;border-radius:50%}\n#kam-block #atlas .walk-dot.is-past{background:#12128e;color:white}\n#kam-block #atlas .walk-dot.is-current{background:#d7ff00;color:#101066;z-index:2;border-color:#101080;box-shadow:0 0 0 2px #fff,0 0 0 5px #15158d33}\n#kam-block #atlas .walk-dot:focus-visible,#kam-block #atlas .walk-dot:hover{box-shadow:0 0 0 2px white,0 0 0 4px #101090}\n#kam-block #atlas .walk-tag{position:absolute;left:0;top:0;font:600 12px/1.2 var(--vt-text);letter-spacing:0;color:white;background:#10105aef;border:1px solid #ffffff73;box-shadow:0 2px 6px #16134933;padding:5px 8px;border-radius:7px;white-space:nowrap;pointer-events:none;width:max-content}\n#kam-block #atlas #card.walk-open #cardType{color:#585854;letter-spacing:0;font-size:12px;line-height:1.25;font-weight:500;overflow-wrap:normal}\n#kam-block #atlas #card.walk-open #cardName{margin-bottom:6px;min-height:2.05em;line-height:1.04;font-size:22px;letter-spacing:-.03em}\n#kam-block #atlas #card.walk-open #cardDescription{color:#48473f;margin:6px 0 8px;line-height:1.32;min-height:5.28em;font-size:13px;text-wrap:pretty;clear:both}\n#kam-block #atlas #card.walk-open #hikeHud{display:grid;grid-template-columns:27px 35px 27px minmax(0,1fr) 32px;gap:3px;margin:6px 0 0;padding:1px 0;align-items:center}\n#kam-block #atlas #card #hikeHud[hidden]{display:none}\n#kam-block #atlas #card #hikeHud .walk-skip,#kam-block #atlas #card #hikeHud #hikeReplay{display:grid;place-items:center;width:100%;height:35px;padding:0;border:0;margin:0;color:#131381;background:transparent;border-radius:50%;cursor:pointer;touch-action:manipulation}\n#kam-block #atlas #card #hikeHud .walk-skip:disabled{opacity:.3;cursor:default}\n#kam-block #atlas #card #hikeHud .walk-skip:not(:disabled):hover{background:#ececf6}\n#kam-block #atlas #card #hikeHud #hikeReplay{background:#15158e;color:white}\n#kam-block #atlas #card #hikeHud #hikeReplay:hover{background:#2424b4}\n#kam-block #atlas #card #hikeHud .walk-glyph,#kam-block #atlas #card #hikeHud svg{display:block}\n#kam-block #atlas #card #hikeHud .walk-sr{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\n#kam-block #atlas .walk-timeline{display:flex;flex-direction:column;justify-content:center;min-width:0;padding:0 7px;gap:0;align-items:stretch}\n#kam-block #atlas #card #hikeDesc{text-align:center;font:500 11px/1.16 var(--vt-text);font-variant-numeric:tabular-nums;white-space:nowrap;color:#444436;margin:0}\n#kam-block #atlas #card .walk-seek{appearance:none;-webkit-appearance:none;margin:0;padding:0;border:0;height:22px;width:100%;box-sizing:border-box;border-radius:3px;background:linear-gradient(to right,#12128e var(--along,0%),#cbcbd7 var(--along,0%)) 0 50% / 100% 4px no-repeat;cursor:pointer;touch-action:none}\n#kam-block #atlas .walk-seek::-webkit-slider-thumb{-webkit-appearance:none;background:#15158e;width:13px;height:13px;border:1.5px solid white;box-shadow:0 0 0 1px #15158e33;border-radius:50%}\n#kam-block #atlas .walk-seek::-moz-range-thumb{background:#15158e;width:12px;height:12px;border:1.5px solid white;border-radius:50%}\n#kam-block #atlas #hikeHead{fill:#15158e;stroke:#fff;stroke-width:2.5;filter:drop-shadow(0 1px 2px #10105a7a)}\n#kam-block #atlas #card.walk-open .card-footer{margin-top:9px}\n@media(max-width:720px){\n #kam-block #atlas .walk-dot{width:19px;height:19px;font-size:11px}\n #kam-block #atlas .walk-tag{font-size:11px;border-radius:6px;padding:4px 7px}\n #kam-block #atlas #card.walk-open #cardType{font-size:11px;padding-right:0;margin-right:29px;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n #kam-block #atlas #card.walk-open #cardName{font-size:18px;min-height:38px;line-height:1.06;padding-right:0;margin-right:29px}\n #kam-block #atlas #card.walk-open #cardDescription{font-size:13px;line-height:1.23;min-height:3.69em;margin:8px 0 2px}\n #kam-block #atlas #card.walk-open #hikeHud{margin:4px 0 0;grid-template-columns:32px 36px 32px minmax(0,1fr) 34px;gap:2px}\n #kam-block #atlas #card.walk-open .card-footer{margin-top:5px}\n #kam-block #atlas #card .walk-timeline{padding:0 8px}\n}\n@media(max-width:354px){\n #kam-block #atlas #card.walk-open #hikeHud{grid-template-columns:25px 34px 25px minmax(0,1fr) 30px}\n #kam-block #atlas #card.walk-open #cardName{font-size:16px}\n #kam-block #atlas #card.walk-open #cardDescription{font-size:12.5px}\n #kam-block #atlas #card.walk-open #hikeDesc{font-size:10px}\n}\n#kam-block #atlas .walk-tag{display:flex;align-items:center;gap:6px;max-width:none;line-height:16px}\n#kam-block #atlas .walk-tag .walk-symbol{color:#e0ff51;display:flex;align-items:center;flex-shrink:0}\n@media(max-width:720px){#kam-block #atlas .walk-tag{padding-block:3px;gap:5px}}\n\n#kam-block #atlas #card .gallery-count:empty{display:none}\n";root.appendChild(trackStyle);
const ASSET=baseURL+'assets/terrain/',ATM=baseURL+'assets/atmosphere/',T=window.THREE;
// The far limit is a regional overview, never a miniature atlas on a table.
const MAX_DESKTOP=440,MAX_PORTRAIT=420,MIN_DISTANCE=24,LOCAL_MIN_DISTANCE=8,DETAIL_FLOOR=92;
const maxDistance=()=>Math.min(w/h<.85?MAX_PORTRAIT:MAX_DESKTOP,Math.round(670/Math.max(1,w/h*0.85)));
const conserveData=!!navigator.connection?.saveData;
let lite=conserveData||matchMedia('(pointer:coarse)').matches||innerWidth<=760||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4||new URLSearchParams(location.search).get('quality')==='lite';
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
const placeCopy={
gorely:['Вулкан','Кратеры, лавовые поля и вулканические пейзажи юга Камчатки.','https://httt.pro/gorely'],mutnovsky:['Вулкан','Рельеф вулканического массива, фумаролы и горные долины.'],avacha:['Вулкан','Одна из самых узнаваемых вершин в окрестностях Петропавловска-Камчатского.'],geyser:['Природная достопримечательность','Гейзеры, горячие источники и необычный ландшафт заповедной Камчатки.'],russkaya:['Морская экскурсия','Скалистые берега, океан и морская природа Камчатки.'],halak:['Тихоокеанское побережье','Черный вулканический песок и волны Тихого океана.'],mishennaya:['Смотровая площадка','Панорамный вид на город, бухту и окружающие вулканы.'],mayak:['Побережье','Мыс у входа в Авачинскую бухту.'],opasny:['Каньон','Глубокое ущелье в вулканическом ландшафте юга Камчатки.']};
const order=["geyser","halak","avacha","mayak","opasny","gorely","mishennaya","mutnovsky","sea","russkaya","vach","tolbachik","kuril","klyuch","bystraya","dacha","verblud","airport","monument","tah","vilpass","waterfall","sokoch","malki","asacha","port","brothers","avapass","koryak"];
let meta,low,baseImage,basePixels,renderer,scene,baseTexture,camera,software=false,ctx,canvas,w=1,h=1,dpr=1;
let detailMode=false;let routeIds=[],activeFilter="Все",searchText="",allowedPoints=new Set(),selected=null,markers=new Map(),chips=new Map(),cells=new Map(),detailCache=new Map(),activeDetails=new Set(),pending=new Map(),moving=false,raf=0,flight=null,idleTimer=0,lastFrame=0,animInput=null,ready=false,anchors=[],needHQ=true,interactionTime=0;
let state={x:0,z:0,d:400,yaw:36*rad,elev:53*rad},goal={...state};
const mirror=url=>String(url).replace('cdn.jsdelivr.net','gcore.jsdelivr.net');
async function mapFetch(url,options){
 const spare=mirror(url);
 try{
  const r=await window.fetch(url,options);
  if(r.ok||spare===url)return r;
 }catch(e){if(spare===url)throw e}
 return window.fetch(spare,options);
}
const thumb=id=>cardData[id]?.img||'';


const fetchBin=async url=>{let r=await mapFetch(url+'?v='+(url.includes('/verblud')?'29':'21.1'));if(!r.ok)throw Error('Не удалось получить высоты');return new Uint16Array(await r.arrayBuffer())};
const loadImg=(url,priority='auto')=>new Promise((res,rej)=>{const im=new Image();im.crossOrigin='anonymous';im.fetchPriority=priority;im.onload=()=>res(im);im.onerror=()=>{const other=mirror(im.src);if(other!==im.src)im.src=other;else rej(Error('Image unavailable'))};im.src=url+'?v='+(url.includes('/verblud')?'29':'21.1');});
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

function createGpu(){
 try{
  renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:lite?'low-power':'high-performance',failIfMajorPerformanceCaveat:false});
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.setClearColor(0x5c564c,1);renderer.setPixelRatio(renderRatio());
  viewport.appendChild(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();switchToCPU();});
  scene=new T.Scene();scene.background=new T.Color('#5b554b');scene.fog=new T.FogExp2('#e6d9c3',.00044);
  baseTexture=texFromImg(baseImage);grainTexture=texFromImg(grainImage);grainTexture.colorSpace=T.NoColorSpace;grainTexture.wrapS=grainTexture.wrapT=T.RepeatWrapping;grainTexture.needsUpdate=true;contourUniforms.grain.value=grainTexture;shoreTexture=texFromImg(shoreImage);shoreTexture.colorSpace=T.NoColorSpace;contourUniforms.shore.value=shoreTexture;contourUniforms.worldSize.value=new T.Vector2(meta.width,meta.height);oceanTexture=texFromImg(oceanImage);contourUniforms.ocean.value=oceanTexture;initCloudShadows();
  baseMat=mapMaterial(baseTexture);
  makeBoardGpu();
  for(let j=0;j<meta.ny;j++)for(let i=0;i<meta.nx;i++){const key=i+'-'+j;let coastal=!!meta.cells[key];if(!coastal){for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(meta.cells[(i+dx)+'-'+(j+dy)])coastal=true;}if(!coastal)continue;const mesh=new T.Mesh(makeGeometry(i,j,meta.seg+1,null,false,false),baseMat);mesh.frustumCulled=true;scene.add(mesh);cells.set(key,{mesh,i,j,detail:null});}
  objects?.initGpu(scene);return true;
 }catch(e){console.warn('WebGL unavailable:',e.message);try{renderer?.domElement?.remove();renderer?.dispose()}catch{}renderer=null;return false;}
}
function pigmentMap(img,arr,n,m){
 if(!img||img.colored)return img;
 const c=document.createElement('canvas'),W=c.width=img.width,H=c.height=img.height,k=c.getContext('2d');
 k.drawImage(img,0,0);const buf=k.getImageData(0,0,W,H),p=buf.data;
 const clip=t=>Math.min(1,Math.max(0,t));
 for(let y=0;y<H;y++){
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
function closeCard(){detachWalk(false);lastHit=null;requestedHike=null;if(hikeId)clearHike();detailMode=false;clearInterval(galleryTimer);clearTimeout(cardHoverTimer);clearTimeout(markerHoverTimer);markerHoverTimer=0;hoveringCard=false;hoverCardId=null;selected=null;$('card').classList.remove('card-left','is-preview');$('card').hidden=true;$('cardImage').removeAttribute('src');cardImages=[];syncTrip();for(const b of chips.values())b.classList.remove('is-focus');}
function showGallery(i){if(!cardImages.length){$('cardMedia').hidden=true;$('cardImage').removeAttribute('src');return;}$('cardMedia').hidden=false;galleryIndex=(i+cardImages.length)%cardImages.length;const img=$('cardImage');img.alt=cardData[selected]?.imgAlt||$('cardName').textContent;img.src=new URL(cardImages[galleryIndex],baseURL);$('cardPrev').hidden=$('cardNext').hidden=cardImages.length<2;$('cardCount').textContent=cardImages.length>1?'Фото '+(galleryIndex+1)+' / '+cardImages.length:'';}
function renderCard(p){clearInterval(galleryTimer);const c=cardData[p.id],cp=placeCopy[p.id]||['Место',''];const old=c?.source==='Действующая карта';$('cardType').textContent=c?.cat||cp[0];$('cardName').textContent=c?.title||p.name;$('cardDescription').textContent=c?.desc||cp[1];const article=c?.article&&c.article!=='#'?c.article:null;
 const a=$('cardLink');a.hidden=!article;a.parentElement.hidden=!article;
 if(article){a.href=article;a.textContent=innerWidth<=760?'Подробнее':'Подробнее о месте'}else a.removeAttribute('href');
 $('card').classList.toggle('has-article',!!article);
 $('card').hidden=false;cardImages=[...new Set((c?.gallery?.length?c.gallery:c?.img?[c.img]:[]).filter(Boolean))];showGallery(0);syncRouteCard();if(cardImages.length>1&&!stillAir&&!conserveData)galleryTimer=setInterval(()=>{if(!$('card').hidden&&!document.hidden)showGallery(galleryIndex+1)},5200);}
function selectPoint(p,go=false,preview=false){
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
 $('hikeHead').setAttribute('d',head?'M'+(head.x-4.5).toFixed(2)+' '+head.y.toFixed(2)+'a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0':'');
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
const cById=id=>cardData[id]||{title:pointById(id)?.name||id,cat:'Интересные места',desc:''};
const tourOrder=['airport','monument','vach','tah','vilpass','dacha','waterfall','sokoch','bystraya','malki','gorely','port','sea','avapass','verblud','halak'];
const stopParent={tah:'vach',vilpass:'dacha',waterfall:'dacha',sokoch:'bystraya',malki:'bystraya',asacha:'gorely',port:'sea',brothers:'sea',avapass:'verblud',koryak:'verblud'};
const filterNames=['Все','Готовые маршруты','Остановки тура','Реки и озёра','Гейзеры','Интересные места','Океан','Вулканы','Горы'];
const preset={title:'Настоящая Камчатка',desc:'8 дней на краю света: вулканы, океан, термальные источники и главные природные впечатления Камчатки.',days:8};
const norm=x=>String(x||'').toLowerCase().replace(/ё/g,'е').trim();
const matches=(c,query)=>norm([c.title,c.cat,c.desc,...(c.tags||[])].join(' ')).includes(norm(query));
function inFilter(c){if(searchText)return matches(c,searchText);if(activeFilter==='Все')return true;if(activeFilter==='Остановки тура')return !!c.detailAt;if(activeFilter==='Готовые маршруты')return false;if(c.tags?.includes(activeFilter))return true;if(activeFilter==='Вулканы')return c.cat==='Вулкан';if(activeFilter==='Горы')return ['Вулкан','Горы','Озеро','Водопад'].includes(c.cat);if(activeFilter==='Гейзеры')return ['Гейзеры','Термальные источники'].includes(c.cat);if(activeFilter==='Океан')return c.cat==='Океан';return activeFilter==='Интересные места'}
function showPreset(){return searchText?matches(preset,searchText):['Все','Готовые маршруты'].includes(activeFilter);}
const routeApplied=()=>tourOrder.every(id=>routeIds.includes(id));
function makeEl(tag,klass,text){const el=document.createElement(tag);if(klass)el.className=klass;if(text!=null)el.textContent=text;return el}
function makeMedia(c){const media=makeEl('div','vt-media');const src=c.img||c.gallery?.[0];if(src){const img=makeEl('img');img.src=new URL(src,baseURL);img.alt=c.imgAlt||c.title;img.loading='lazy';img.decoding='async';media.append(img)}else media.append(makeEl('span','no-photo','Без фотографии'));return media}
function dayLabel(n){n=Number(n);return n+' '+(n%100>=11&&n%100<=14?'дней':n%10===1?'день':n%10>=2&&n%10<=4?'дня':'дней')}
function placeCount(n){return n+' '+(n%100>=11&&n%100<=14?'локаций':n%10===1?'локация':n%10>=2&&n%10<=4?'локации':'локаций')}
function syncTrip(){
 for(const [id,m] of markers){
  const i=routeIds.indexOf(id);
  if(i<0)delete m.note.dataset.stop;else m.note.dataset.stop='yes';
  m.note.setAttribute('aria-label','Открыть локацию: '+m.p.name+(i<0?'':', в маршруте'));
 }
}
function panToPlace(p){
 const [x,z]=world(p.u,p.v);const keep={...state,x,z};
 clampState(keep);flight={from:{...state},to:keep,start:performance.now(),duration:750,panOnly:true};goal={...keep};invalidate(true);
}
function bindReorder(row,handle,id){
 handle.tabIndex=0;handle.title='Перетащите, чтобы изменить порядок';
 handle.setAttribute('aria-label','Порядок остановки '+cById(id).title+'. Переместить стрелками вверх и вниз');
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
 btn.textContent=on?'✓ В маршруте':'+ В маршрут';
 btn.setAttribute('aria-pressed',String(on));btn.setAttribute('aria-label',on?'Убрать из маршрута: '+cById(selected).title:'Добавить в маршрут: '+cById(selected).title);
 if(on)btn.append(makeEl('span','remove-label','Убрать'));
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
  dlg.innerHTML='<form method="dialog"><button aria-label="Закрыть">×</button></form><strong>Ваш маршрут</strong><p></p><small>Предпросмотр заявки · отправка отключена</small>';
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
  add.setAttribute('aria-label',(on?'Убрать из маршрута: ':'Добавить в маршрут: ')+cById(id).title);
  add.textContent=on?'✓ В маршруте':'+ В маршрут';
 }
 $('tripCount').textContent=routeIds.length;
 $('tripButton').classList.toggle('populated',!!routeIds.length);
 $('presetAdd').textContent=routeApplied()?'✓ Тур в маршруте':'+ Добавить весь тур';
  $('tripButton').hidden=!routeIds.length;
 if(!routeIds.length&&!$('routePanel').hidden)panel(false);
 $('routeSubmit').hidden=!routeIds.length;
  const presetCard=$('presetRoute');if(presetCard){presetCard.classList.toggle('is-selected',routeApplied());presetCard.setAttribute('aria-pressed',String(routeApplied()));}
 const list=$('routeList');list.replaceChildren();
 routeIds.forEach((id,i)=>{const c=cById(id),p=pointById(id),row=makeEl('li','vt-route-item'),num=makeEl('span','vt-route-num',String(i+1)),focus=makeEl('button','vt-route-focus'),remove=makeEl('button','vt-remove','×');focus.type=remove.type='button';focus.append(makeEl('span','vt-route-name',c.title),makeEl('span','vt-route-type',c.cat));focus.onclick=()=>{if(p){panel(false);showFromList(p);if(innerWidth<=720)$('atlas').scrollIntoView({block:'start',behavior:stillAir?'instant':'smooth'})}};remove.setAttribute('aria-label','Убрать из маршрута: '+c.title);remove.onclick=()=>routeToggle(id);const pic=makeEl('img','trip-thumb');pic.alt='';pic.src=thumb(id);
 bindReorder(row,num,id);row.append(num,pic,focus,remove);list.append(row)});
 if(publishedRoute){updateAddress();fillRouteForm()}
 trigger.setAttribute('aria-disabled',String(!routeIds.length));syncRouteCard();syncTrip();
}
function renderFilters(){const el=$('filters');el.replaceChildren();for(const name of filterNames){const b=makeEl('button','vt-filter'+(activeFilter===name?' is-active':''),name);b.type='button';b.setAttribute('aria-pressed',String(activeFilter===name));b.onclick=()=>{if(!$('routePanel').hidden)panel(false);activeFilter=activeFilter===name?'Все':name;searchText='';$('locationSearch').value='';$('searchClear').hidden=true;renderFilters();renderCards()};el.append(b)}}
function renderCards(){
  const container=$('points');container.querySelector('.vt-empty-results')?.remove();chips.clear();const filtered=order.filter(id=>pointById(id)&&inFilter(cById(id)));allowedPoints=new Set(filtered);if(activeFilter==='Готовые маршруты'&&!searchText||showPreset()&&searchText&&!filtered.length)for(const id of order)allowedPoints.add(id);
 const b=$('presetRoute');b.hidden=!showPreset();
 const apply=()=>{const complete=tourOrder.every(id=>routeIds.includes(id));routeIds=complete?routeIds.filter(id=>!tourOrder.includes(id)):[...new Set([...routeIds,...tourOrder])];if(!$('routePanel').hidden)panel(false);
 if(activeFilter==='Готовые маршруты'||searchText){
  searchText='';activeFilter='Все';$('locationSearch').value='';$('searchClear').hidden=true;renderFilters();renderCards();
 }else refreshRoute();
 invalidate(true)};
 b.onclick=e=>{if(!e.target.closest('a'))apply()};b.onkeydown=e=>{if(!e.target.closest('a,button')&&['Enter',' '].includes(e.key)){e.preventDefault();apply()}};
 for(const el of container.querySelectorAll('[data-card-id]')){
  const id=el.dataset.cardId;el.hidden=!filtered.includes(id);if(el.hidden)continue;
  const open=()=>{showFromList(pointById(id));$('mapZone').scrollIntoView({block:'start',behavior:stillAir?'instant':'smooth'})};
  el.removeAttribute('role');el.setAttribute('aria-label','Открыть на карте: '+cById(id).title);
  const add=el.querySelector('.vt-check');add.onclick=e=>{e.stopPropagation();routeToggle(id)};
  el.onclick=e=>{if(!e.target.closest('a,button')){open();if(e.detail===2&&!hikes[id])focusPlace(pointById(id))}};el.onkeydown=e=>{if(!e.target.closest('a,button')&&['Enter',' '].includes(e.key)){e.preventDefault();open()}};
  chips.set(id,el)
 }
  if(!filtered.length&&!showPreset())container.append(makeEl('p','vt-empty-results','По этому запросу ничего не найдено. Попробуйте другое название.'));
 $('resultCount').textContent=(filtered.length?placeCount(filtered.length):'')+(showPreset()?(filtered.length?' · ':'')+'1 готовый маршрут':filtered.length?'':'Нет совпадений');container.scrollLeft=0;refreshRoute();if(selected&&!allowedPoints.has(selected))closeCard();invalidate(true);requestAnimationFrame(updateCardArrows);
}
function updateCardArrows(){const el=$('points');$('cardsPrev').disabled=el.scrollLeft<2;$('cardsNext').disabled=el.scrollLeft+el.clientWidth>=el.scrollWidth-3;}
// Separate stable photo annotations: no clusters, no camera-dependent show/hide.
let hoveredNoteId=null,labelClock=0;
// A consistent compass fan in screen space, independent of pan, rotation, or detail LOD.
// Directions separate neighboring sites without sorting/reparenting the thumbnails.
const noteDirections={klyuch:[1,-.42],kuril:[1,-.35],bystraya:[-.9,-.6],malki:[1,-.8],sokoch:[.8,.7],dacha:[1,.5],vilpass:[-.8,-1],waterfall:[.8,.6],tah:[1,-.9],avapass:[-.85,-.5],verblud:[1,.8],airport:[.6,.8],monument:[-.8,-.6],port:[-.9,.5],brothers:[1,.5],asacha:[-1,.4],koryak:[-.5,-1],tolbachik:[.5,-1],vach:[-1,-.38],geyser:[.65,-1],avacha:[.27,-1],halak:[1,-.28],mayak:[1,.62],mishennaya:[-1,-.40],gorely:[-1,-.68],opasny:[-.88,.56],mutnovsky:[-.24,1],sea:[1,.45],russkaya:[.95,.75]};
function markerFocus(m,on){if(on){hoveredNoteId=m.p.id;}else if(hoveredNoteId===m.p.id)hoveredNoteId=null;invalidate()}
const hint=makeEl('button','trail-hint','Показать трек');
hint.type='button';
const fitBtn=makeEl('button','trail-fit');
fitBtn.type='button';fitBtn.title='Показать трек целиком';fitBtn.setAttribute('aria-label',fitBtn.title);
fitBtn.innerHTML='<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7" aria-hidden="true"><path d="M3 7V3h4m6 0h4v4m0 6v4h-4m-6 0H3v-4"/><path d="m6 12 3-4 3 3 2-3"/></svg>';
$('hikeHud').before(hint);
hint.onclick=()=>showHike(selected);
function updateHint(){
 hint.hidden=!hikes[selected]||selected===hikeId;
 if(!hint.hidden)hint.textContent='Показать трек · '+trailLength(hikes[selected]);
}
function trailLength(q){return q.km<1?Math.round(q.km*1000)+' м':q.km.toLocaleString('ru-RU')+' км'}
// These are interpretive stops along the supplied lines. Fractions refer to the
// length of the existing track, not survey coordinates of the objects in view.
// [position, short title, view from this part of the track, gallery photo]
const walkStops={
 dacha:[
  [0,'Спуск в овраг','От стоянки тропа уходит вниз. Через овраг уже видно, как из склона поднимается пар.',0],
  [.52,'Ручей и мостки','На дне оврага тропа пересекает ручей. За мостками начинается подъём к горячим источникам.',0],
  [.79,'Выходы пара','На склоне слышно шипение. Так через трещины в породе выходят горячий пар и газы.',0],
  [1,'Площадка «Активная»','В грязевых котлах лопаются пузыри. Рядом из-под земли бьют струи пара и горячей воды.',0]
 ],
 geyser:[
  [0,'Настил над долиной','Сверху видны русло Гейзерной и белые струйки пара. По ним легко найти горячие источники.',3],
  [.32,'Река Гейзерная','Внизу течёт горная река. К ней по склонам сбегают горячие ручьи, оставляя цветные полосы.',0],
  [.61,'Гейзер Большой','В паузах гейзер выглядит как глубокая чаша. Перед выбросом вода в ней начинает бурлить.',2],
  [.94,'Склон «Витраж»','Здесь рядом несколько гейзеров. На склоне видны рыжие и светлые полосы минеральных отложений.',1]
 ],
 vach:[
  [0,'В лесу','Дорожка идёт по лесу. В просветах между деревьями появляются зелёные склоны Вачкажца.',0],
  [.37,'Озеро Тахколоч','В безветренную погоду в воде отражаются горы. За озером тропа начинает подниматься.',1],
  [.68,'Горный цирк','Взгляните на форму долины. Склоны полукругом огибают её, как трибуны амфитеатра.',0],
  [1,'Водопад на Тахколоче','Река собирает воду с горных склонов и падает с каменного уступа. Здесь заканчивается трек.',0]
 ],
 mutnovsky:[
  [0,'У подножия','Впереди Мутновский. На тёмных склонах особенно хорошо видны светлые полосы снежников.',3],
  [.46,'Вулканическая долина','Талая вода прорезает в рыхлой породе узкие русла. С высоты они похожи на разветвлённые жилки.',0],
  [.77,'Склоны Мутновского','На вулкане лёд соседствует с горячими выходами пара. Возле фумарол оседает жёлтая сера.',2],
  [1,'Вид на массив','Здесь заканчивается показанный подход. Кратер и ледник Мутновского находятся дальше.',1]
 ],
 opasny:[
  [0,'Подход к каньону','Дорога поднимается по открытым склонам. Сам каньон отсюда ещё трудно различить.',1],
  [.67,'Верхняя часть пути','За перегибом дорога поворачивает к долине Вулканной. Река прорезала здесь глубокое ущелье.',0],
  [.84,'Стены ущелья','В стенках каньона видны пласты разных оттенков. Так выглядят напластования вулканических пород.',3],
  [1,'Водопад на Вулканной','У края каньона река срывается с уступа. Внизу видна узкая полоса воды между отвесными стенами.',2]
 ],
 mishennaya:[
  [0,'Город у подножия','За последними домами начинается грунтовая дорога. До вершины она несколько раз меняет направление.',2],
  [.41,'Серпантин','На поворотах меняется вид. С одной стороны открываются кварталы Петропавловска, с другой видна бухта.',1],
  [.72,'Город и порт','У воды можно различить причалы и портовые краны, а чуть дальше от берега лежит Култучное озеро.',0],
  [1,'Верхняя смотровая','С высоты видно, как город огибает сопки. В ясную погоду за бухтой виден Вилючинский вулкан.',3]
 ],
 mayak:[
  [0,'Берег бухты','В начале этого участка дорога идёт у воды. На берегу скалистые мысы чередуются с бухтами.',0],
  [.44,'Подъём на мыс','Дорога отходит от берега и набирает высоту. Сверху становится видна изрезанная линия побережья.',0],
  [.78,'Скалы Три Брата','Поищите у входа в бухту три каменных столба. Волны разрушили вокруг них более мягкую породу.',2],
  [1,'Мыс Маячный','Здесь виден проход из Авачинской бухты в Тихий океан. На горизонте можно заметить корабли.',1]
 ],
 avacha:[
  [0,'Авачинский кордон','У подножия хорошо видны оба вулкана. Корякский выше, а на Авачинском заметен молодой конус.',0],
  [.25,'Скала Верблюд','В стороне от тропы виден гребень с двумя вершинами. Из-за их формы скалу назвали Верблюдом.',4],
  [.68,'Шлаковый склон','Под ногами пористые кусочки лавы. Вверх по склону зелени всё меньше, а цвет породы меняется.',1],
  [1,'Кромка кратера','После извержения 1991 года в кратере осталась лавовая пробка. По её краям выходит пар.',2]
 ],
 tolbachik:[
  [0,'Лавовые поля','Здесь хорошо видно, как застывала лава. Гладкие складки сменяются нагромождениями острых глыб.',0],
  [.45,'Вулканический склон','Цвет склона меняется от почти чёрного до рыжего. Между камнями местами сохраняется снег.',0],
  [.78,'Плоский Толбачик','В восточной части массива лежит широкая вершина Плоского Толбачика с несколькими вложенными кальдерами.',0],
  [1,'Острый Толбачик','Западная вершина массива выше и острее соседней. На карте показан рельеф обеих вершин.',0]
 ],
 gorely:[
  [0,'Дно кальдеры','Вокруг видна широкая котловина древнего вулкана. Внутри неё выросли конусы современного Горелого.',1],
  [.42,'Застывшая лава','На подъёме видны обломки пористой породы. В некоторых кусках лавы сохранились следы пузырьков газа.',1],
  [.77,'Гребень кратеров','С гребня видно, как края соседних кратеров накладываются друг на друга. Вокруг отдельных трещин клубится пар.',3],
  [1,'Кратерные озёра','У Горелого несколько кратерных чаш. В ясную погоду особенно заметен бирюзовый цвет воды в Голубом озере.',0]
 ],
 verblud:[
  [0,'Авачинский кордон','Отсюда видны две вершины Верблюда. Издалека они и правда напоминают горбы.',0],
  [.45,'Между вулканами','По одну сторону от тропы поднимается Корякский, по другую виден конус Авачинского вулкана.',1],
  [.77,'Скальный гребень','Верблюд образовался, когда вязкая лава выдавилась на поверхность и застыла у места выхода.',0],
  [1,'Вершина Верблюда','Сверху видна седловина перевала. На склонах соседних вулканов различимы глубокие борозды.',0]
 ],
 koryak:[
  [0,'Подножие Корякского','На общем плане конус выглядит почти ровным. Вблизи заметны рёбра, которые расходятся от вершины.',0],
  [.42,'Борозды на склоне','Глубокие овраги на вулканах называют барранкосами. В затенённых ложбинах подолгу лежит снег.',0],
  [.74,'Верхний конус','С высотой склоны становятся круче. На соседнем Авачинском хорошо виден его более молодой конус.',1],
  [1,'Вершина Корякского','С вершины открывается вид на Авачинскую группу вулканов. Это спортивный маршрут вне программы тура.',0]
 ],
 avapass:[
  [0,'У кордона','Тропа идёт в седловину между Авачинским и Корякским вулканами. Впереди видна двугорбая скала.',0],
  [.46,'У скалы Верблюд','Тропа огибает скальный гребень. С этого участка легко разглядеть две разные по высоте вершины.',1],
  [.77,'Шлаковые поля','На открытом участке среди тёмных шлаковых осыпей местами видны светлые полосы старого снега.',0],
  [1,'Авачинский перевал','С перевала можно сравнить склоны двух вулканов. У Корякского они изрезаны глубокими бороздами.',2]
 ]
};

const walkURL=src=>new URL(src,baseURL).href;
const walkLayer=makeEl('div','walk-layer'),walkTag=makeEl('div','walk-tag');
walkTag.setAttribute('aria-hidden','true');walkLayer.hidden=true;walkLayer.setAttribute('role','group');walkLayer.setAttribute('aria-label','Остановки на треке');labels.after(walkLayer);
const trackPanel=$('hikeHud'),trackSeek=document.createElement('input'),timeReadout=$('hikeDesc'),playBtn=$('hikeReplay'),trackStatus=$('hikeStatus');
const backStep=makeEl('button','walk-skip'),forwardStep=makeEl('button','walk-skip');
const walkIcons={pause:'<path d="M7.5 5.3v13.4m9-13.4v13.4" stroke-width="3.5"/>',play:'<path d="M7 4.7 19 12 7 19.3Z" fill="currentColor"/>',replay:'<path d="M4.6 9a8 8 0 1 1-.1 6M4 3v6h6"/>',back:'<path d="m14.5 6-6 6 6 6"/>',next:'<path d="m9.5 6 6 6-6 6"/>'};
function walkIcon(name){return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1" aria-hidden="true">'+walkIcons[name]+'</svg>'}
for(const [el,label,img] of [[backStep,'Предыдущая остановка','back'],[forwardStep,'Следующая остановка','next']]){
 el.type='button';el.setAttribute('aria-label',label);el.title=label;el.innerHTML=walkIcon(img);
}
trackStatus.className='walk-sr';
const playGlyph=makeEl('span','walk-glyph');playBtn.replaceChildren(trackStatus,playGlyph);
trackSeek.type='range';trackSeek.min='0';trackSeek.max='1000';trackSeek.step='1';trackSeek.setAttribute('aria-label','Позиция на треке');trackSeek.className='walk-seek';
const seekBox=makeEl('div','walk-timeline');seekBox.append(trackSeek,timeReadout);
trackPanel.replaceChildren(backStep,playBtn,forwardStep,seekBox,fitBtn);
$('cardDescription').after(trackPanel);
let walk=null,walkPaused=false,walkIndex=-1,walkWait=0,walkNodes=[],walkPressed=false,walkMode='';
const routePhotos={
 avacha:['verblud'],vach:['tah'],verblud:['avapass'],koryak:['avacha'],avapass:['verblud','koryak']
};
function attachWalk(id){
 detachWalk(false);
 const steps=walkStops[id];
 if(!steps)return;
 const q=hikes[id];walk={id,steps,q,title:cardData[id].title,frames:[],began:performance.now()};
 walkPaused=false;walkIndex=-1;walkWait=0;
 clearInterval(galleryTimer);clearTimeout(markerHoverTimer);clearTimeout(cardHoverTimer);
 const photos=(routePhotos[id]||[]).map(k=>cardData[k]?.img).filter(Boolean);
 cardImages=[...new Set([...cardImages,...photos])];
 $('card').classList.add('walk-open');
 $('cardMedia').title='Фотографии маршрута';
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
 walkLayer.append(walkTag);walkTag.hidden=true;
 walk.frames=cardImages.map((src,i)=>{
  const im=new Image();im.decoding='async';im.fetchPriority=i===steps[0][3]?'high':'auto';im.src=walkURL(src);return im;
 });
 setStop(0);syncWalkUI();
}
function detachWalk(restore=true){
 if(!walk)return;
 const old=walk.id;walk=null;walkIndex=-1;walkNodes=[];walkPaused=false;walkWait=0;walkPressed=false;
 walkLayer.replaceChildren();walkLayer.hidden=true;$('card').classList.remove('walk-open');
 $('cardMedia').removeAttribute('title');$('card').removeAttribute('data-walk-step');
 if(restore&&selected===old&&!$('card').hidden)renderCard(pointById(old));
}
function setStop(i){
 if(!walk||i===walkIndex||!walk.steps[i])return;
 walkIndex=i;const [,title,desc,pic]=walk.steps[i];
 $('card').dataset.walkStep=i+1;$('cardType').textContent=walk.title+'  ·  '+(i+1)+' / '+walk.steps.length;
 // Keep the text node so switching a stop never scrolls the page back to the map.
 const heading=$('cardName');
 if(heading.firstChild?.nodeType===3)heading.firstChild.nodeValue=title;
 else heading.textContent=title;
 $('cardDescription').textContent=desc;
 walkNodes.forEach(({button},j)=>{
  button.classList.toggle('is-current',i===j);button.classList.toggle('is-past',j<i);
  if(i===j)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
 });
 if(cardImages.length){
  const photo=pic<cardImages.length?pic:0;
  const expected=walk;
  const display=()=>{
   if(walk!==expected||walkIndex!==i)return;
   showGallery(photo);$('cardImage').alt='Фото маршрута «'+walk.title+'»';
  };
  if(walk.frames[photo]?.complete&&walk.frames[photo].naturalWidth)display();
  else if(walk.frames[photo])walk.frames[photo].onload=display;
 }
 if(!walkLayer.hidden)positionTag(i);
}
function displayTravel(q,part){
 if(q.km<1)return Math.round(q.km*1000*part)+' / '+Math.round(q.km*1000)+' м';
 const fmt=v=>v.toFixed(2).replace('.',',');
 return fmt(q.km*part)+' / '+fmt(q.km)+' км';
}
function syncWalkUI(){
 if(!walk)return;
 const value=Math.round(hikeProgress*1000),mode=hikeProgress>=1?'replay':walkPaused?'play':'pause';
 if(mode!==walkMode){
  walkMode=mode;const text={play:'Продолжить',pause:'Пауза',replay:'Повторить'}[mode];
  playBtn.dataset.mode=mode;playBtn.title=text;playBtn.setAttribute('aria-label',text);trackStatus.textContent=text;
  playGlyph.innerHTML=walkIcon(mode);
 }
 if(!walkPressed)trackSeek.value=value;
 trackSeek.style.setProperty('--along',(value/10)+'%');
 const label=displayTravel(walk.q,hikeProgress);
 if(timeReadout.textContent!==label){timeReadout.textContent=label;trackSeek.setAttribute('aria-valuetext',label)}
 const progress=String(Math.floor(hikeProgress*100));
 if(trackPanel.dataset.progress!==progress)trackPanel.dataset.progress=progress;
 backStep.disabled=walkIndex===0&&hikeProgress===0;
 forwardStep.disabled=walkIndex===walk.steps.length-1;
}
function goToStop(i){
 if(!walk||i<0||i>=walk.steps.length)return;
 const p=walk.steps[i][0];
 seekWalk(p,true);setStop(i);
 if(walkNodes[i]?.button.hidden&&!flight)fitWalk();
}
function seekWalk(part,pause){
 if(!walk)return;
 walkPaused=pause;walkWait=0;hikeProgress=clamp(part,0,1);hikeStarted=performance.now();hikeLastTick=0;
 let i=0;for(let j=1;j<walk.steps.length;j++)if(hikeProgress>=walk.steps[j][0]-.00001)i=j;
 setStop(i);syncWalkUI();renderHike();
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
  resetHikePlayback();setStop(0);walkPaused=false;walkWait=0;
 }else{walkPaused=!walkPaused;walkWait=0;hikeLastTick=0}
 syncWalkUI();renderHike();
}
backStep.onclick=()=>goToStop(Math.max(0,walkIndex-1));
forwardStep.onclick=()=>goToStop(walkIndex+1);
fitBtn.onclick=fitWalk;playBtn.onclick=playWalk;
trackSeek.onpointerdown=()=>{walkPressed=true;walkPaused=true;syncWalkUI()};
trackSeek.onpointerup=trackSeek.onpointercancel=trackSeek.onlostpointercapture=()=>{walkPressed=false};
trackSeek.oninput=()=>seekWalk(Number(trackSeek.value)/1000,true);
function tickHike(now){
 if(!walk||walkPaused||hikeProgress>=1||!hikeId)return;
 if(!hikeInView||state.d>52||waitingNear||flight||moving||(!localPatch&&!hikeFailed.has(hikeId)&&now-walk.began<800)){
  hikeLastTick=0;return;
 }
 if(!hikeStarted)hikeStarted=now;
 const elapsed=hikeLastTick?clamp(now-hikeLastTick,0,160):16;hikeLastTick=now;
 if(walkWait>0){walkWait-=elapsed;return}
 // Advance in distance, allowing time to read each stop. A user's explicit play
 // request always draws the line, even with reduced camera motion enabled.
 const step=walk.steps[walkIndex][0],next=walk.steps[walkIndex+1]?.[0]??1;
 const portion=next-step,ms=portion<.12?1100:2800+Math.min(.5,portion)*3000;
 hikeProgress=Math.min(next,hikeProgress+elapsed*portion/ms);
 if(hikeProgress>=next){
  if(walkIndex+1<walk.steps.length){setStop(walkIndex+1);walkWait=next<1?950:0}
  if(next>=1)hikeProgress=1;
 }
 syncWalkUI();renderHike();
}

// Small spot illustrations use the same coordinates as the stop buttons, with no external requests.
const viewKinds={
 dacha:['steps','bridge','steam','spring'],geyser:['view','river','spring','steam'],
 vach:['forest','lake','hills','falls'],mutnovsky:['hills','river','steam','view'],
 opasny:['hills','river','hills','falls'],mishennaya:['town','steps','town','view'],
 mayak:['river','hills','rocks','view'],avacha:['hills','rocks','hills','steam'],
 tolbachik:['hills','hills','hills','hills'],gorely:['hills','rocks','steam','lake'],
 verblud:['hills','view','rocks','hills'],koryak:['hills','hills','hills','view'],
 avapass:['hills','rocks','hills','view']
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
 walkPaused=false;walkWait=0;setStop(0);syncWalkUI();updateHint();
 $('card').classList.remove('card-left','is-preview');
 fittedId=id;
 fly(routePose(id),stillAir?1:state.d<40?300:490);
 flight.direct=true;
}
function buildMarkers(){
 for(const p of meta.points){
 if(!Object.hasOwn(cardData,p.id))continue;
 const b=makeEl('button','map-point');b.type='button';b.setAttribute('aria-label',p.name);b.title=p.name;const i=makeEl('i');b.append(i);labels.append(b);
 const note=makeEl('button','atlas-caption');note.type='button';note.setAttribute('aria-label','Открыть локацию: '+p.name);
 const photo=makeEl('span','atlas-caption-photo'),img=makeEl('img');img.alt='';img.decoding='async';img.draggable=false;photo.append(img);
 const name=makeEl('span','atlas-caption-name',cById(p.id).mapLabel||p.name);note.append(photo,name);labels.append(note);note.dataset.place=p.id;if(!cById(p.id).detailAt)img.src=thumb(p.id);note.hidden=b.hidden=true;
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
 $('locationSearch').oninput=e=>{if(!$('routePanel').hidden)panel(false);searchText=e.target.value.trim();$('searchClear').hidden=!searchText;if(searchText&&activeFilter!=='Все'){activeFilter='Все';renderFilters()}renderCards()};$('searchClear').onclick=()=>{if(!$('routePanel').hidden)panel(false);activeFilter='Все';renderFilters();$('locationSearch').value='';searchText='';$('searchClear').hidden=true;renderCards();$('locationSearch').focus()};
 $('searchForm').onsubmit=e=>{e.preventDefault();const p=searchText&&[...allowedPoints].filter(id=>inFilter(cById(id))).map(pointById).filter(Boolean).sort((a,b)=>Number(norm(b.name).includes(norm(searchText)))-Number(norm(a.name).includes(norm(searchText))))[0];if(p){showFromList(p)}$('mapZone').scrollIntoView({behavior:stillAir?'instant':'smooth',block:'start'})};
 $('expandCards').onclick=()=>{const el=$('points'),on=el.classList.toggle('is-expanded');$('expandCards').textContent=on?'Свернуть':'Все карточки';$('expandCards').setAttribute('aria-expanded',String(on));$('cardArrows').hidden=on;updateCardArrows()};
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
const town=document.createElement('span');town.textContent='Елизово';
town.style.cssText='position:absolute;pointer-events:none;font:600 15px Georgia,serif;color:#40382a;text-shadow:0 0 3px #fff8df,0 0 5px #fff8df,0 1px 1px #fff8df;transform:translate(-50%,-115%);white-space:nowrap';
town.hidden=true;roadsCanvas.after(town);
const capital=town.cloneNode(false);capital.textContent='Петропавловск-\nКамчатский';capital.style.cssText+=';white-space:pre;text-align:center;font:600 14px/1.04 Georgia,serif;letter-spacing:.01em;color:#383325;text-shadow:0 0 3px #fff3d4,0 1px 2px #fff3d4,0 0 6px #fff3d4';capital.style.transform='translate(9px,-15%)';town.after(capital);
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
  const id=m.p.id,enabled=(!searchText&&activeFilter==='Все')||allowedPoints.has(id)||id===selected||(stopParent[id]&&[selected,hikeId].includes(stopParent[id]));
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
  if(!m.img.hasAttribute('src'))m.img.src=thumb(id);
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
  if(arr.length!==n*n)throw Error('Неверная сетка высот');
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
function resize(){w=Math.max(1,viewport.clientWidth);h=Math.max(1,viewport.clientHeight);if(!camera)return;clampState(state);clampState(goal);if(flight)clampState(flight.to);if(fittedId)refitHike();camera.aspect=w/h;camera.updateProjectionMatrix();if(renderer){renderer.setPixelRatio(renderRatio());renderer.setSize(w,h,false);}if(software&&canvas){dpr=renderRatio();canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);weatherCanvas.width=canvas.width;weatherCanvas.height=canvas.height;}needHQ=true;invalidate(true);}
function invalidate(high=false){if(high)needHQ=true;if(!raf)raf=requestAnimationFrame(frame)}
function frame(now){
 raf=0;if(!ready)return;stepAir(now);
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
  if(!sceneVisible)atmosphereClock=performance.now();
  if(!hikeInView){hikeLastTick=0;}
 },{threshold:[0,.24,.5,1]}).observe(viewport);
 document.addEventListener('visibilitychange',()=>{atmosphereClock=performance.now();hikeLastTick=0});
 $('weatherToggle').onclick=()=>{
  weatherOn=!weatherOn;atmosphereClock=performance.now();
  $('weatherToggle').setAttribute('aria-pressed',String(weatherOn));
  const title=weatherOn?'Остановить движение облаков':'Запустить движение облаков';
  $('weatherToggle').setAttribute('title',title);$('weatherToggle').setAttribute('aria-label',title);
 };
 // Independent lightweight motion loop; CPU fallback redraws ONLY weather
 // canvas and the SVG track, never terrain. Stop when outside viewport.
 function motionLoop(now){
  requestAnimationFrame(motionLoop);
  if(!ready||document.hidden||!sceneVisible){atmosphereClock=now;hikeLastTick=0;return;}
  tickHike(now);
  if(now-lastMotionFrame<(lite||software?66:41))return;
  lastMotionFrame=now;
  if(!cloudsReady||!weatherOn){atmosphereClock=now;return;}
  stepAir(now);
  if(renderer){if(cameraBusy()||raf)return;updateAtmosphere();try{renderer.render(scene,camera)}catch(e){switchToCPU();}}
  else if(software&&!cameraBusy())renderWeatherCPU();
 }
 requestAnimationFrame(motionLoop);

try{
 if(!T)throw Error('3D-библиотека не загружена');
 const trails=Promise.all([mapFetch(ASSET+'hikes/routes.json?v=29').then(r=>r.json()).catch(()=>mapFetch(ASSET+'hikes/routes.json',{cache:'reload'}).then(r=>r.json())),mapFetch(ASSET+'hikes/terrain.json?v=29').then(r=>r.json()).catch(()=>({}))]).catch(()=>[{},{}]);
 [meta,low,baseImage,deskImage,rimImage,shadowImage,grainImage,shoreImage,oceanImage,cardData]=await Promise.all([mapFetch(ASSET+'meta.json?v=31').then(r=>{if(!r.ok)throw Error('Метафайл недоступен');return r.json()}),fetchBin(ASSET+'height-low.bin'),loadImg(ASSET+'paper-lite.webp'),loadImg(ATM+'desk.webp'),loadImg(ATM+'paper-rim.webp'),loadImg(ATM+'shadow.png'),loadImg(ATM+'mineral-grain.webp'),loadImg(ATM+'shore.webp'),loadImg(ATM+'ocean'+(lite?'-lite':'')+'.webp'),Promise.resolve(JSON.parse($('kam-data').textContent))]);
 for(const el of root.querySelectorAll('[data-card-id]')){
   const c=cardData[el.dataset.cardId];if(!c)continue;
   const cover=el.querySelector('img');
   c.img=cover.getAttribute('src');c.imgAlt=cover.alt;c.cat=el.querySelector('.vt-card-kicker').textContent.trim();
   c.title=el.querySelector('.vt-card-title').textContent.trim();
   c.desc=el.querySelector('.vt-card-desc').textContent.trim();
   c.article=el.querySelector('.vt-card-foot a')?.getAttribute('href')||null;
 }
 [hikes,hikeTerrain]=await trails;hikeTerrain.avapass=hikeTerrain.verblud;prepareHikes();
 if(low.length!==meta.gridWidth*meta.gridHeight)throw Error('Неверный размер модели высот');
 for(const p of [...meta.points,...(meta.sceneryPoints||[])].filter(p=>p.kind==='steam')){const [x,z]=world(p.u,p.v);mist.push({x,z,w:1.75,h:.72,lift:.30,im:0,alpha:.79,steam:true},{x:x+.37,z:z-.26,w:1.15,h:.54,lift:.43,im:1,alpha:.66,steam:true})}camera=new T.PerspectiveCamera(42,1,.25,3000);objects=window.KamchatkaObjects?.(T,meta,heightAt,()=>state,pointProject,smallAssets);if(!createGpu())switchToCPU();
 buildMarkers();resize();state=getHome();clampState(state);goal={...state};ready=true;needHQ=true;updateCamera();renderLabels();if(renderer){try{renderer.render(scene,camera)}catch(e){switchToCPU();drawCPU(false)}}else drawCPU(false);loader.classList.add('hidden');performance.mark('kam-map-ready');
 root.dataset.palette="kamchatka39";window.kamchatkaAtlas={getState:()=>({...state,software,mode:assetMode(),maxDistance:maxDistance(),detailCount:activeDetails.size,loadedDetails:detailCache.size,fullTexture:highBaseLoaded,waitingNear,minDistance:minDistance(state),activeHike:hikeId,localDetail:localPatch?.id||null,demGrid:localPatch?.arr?Math.round(Math.sqrt(localPatch.arr.length)):0,localSource:localPatch?.sourceN||0,fittedId,hikeProgress,stopIndex:walkIndex,paused:walkPaused,stops:walk?.steps.map(s=>s[1])||[],weatherTime:airTime,near:camera?.near,models:objects?.models||[],buildings:localData?.buildings?.length||0,cards:Object.keys(cardData).length,route:[...routeIds]}),meta,select:id=>{const p=meta.points.find(p=>p.id===id);if(p)selectPoint(p,false)},home:()=>$('reset').click()};
 invalidate(true);
 const later=fn=>typeof requestIdleCallback==='function'?requestIdleCallback(fn,{timeout:850}):setTimeout(fn,180);
 later(async()=>{try{region=await mapFetch(ASSET+'elizovo.json?v=23').then(r=>r.json());if(localData)objects?.setData({...localData,region});invalidate(true)}catch(e){console.warn('Regional roads:',e.message)}});
 later(async()=>{try{localData=await mapFetch(ASSET+'local-objects.json?v=12').then(r=>r.json());objects?.setData({...localData,region});invalidate(true)}catch(e){console.warn('Local objects:',e.message)}});
 // The desktop texture is loaded independently from atmospheric effects, even if FPS mode is lite.
 if(!smallAssets()&&(!renderer||renderer.capabilities.maxTextureSize>=4096)){
  setTimeout(async()=>{try{const image=await loadImg(ASSET+'paper.webp','low');baseImage=software?pigmentMap(image,low,meta.gridWidth,meta.gridHeight):image;highBaseLoaded=true;if(renderer){baseTexture.dispose();baseTexture.image=image;baseTexture.needsUpdate=true;}else{basePixels=pixels(baseImage);}invalidate(true)}catch(e){console.warn('Desktop atlas:',e.message)}},1600);
 }
 setTimeout(async()=>{try{const suffix=(lite||software||smallAssets())?'-lite':'';[cloudImages,cloudShadowImages]=await Promise.all([Promise.all([...Array.from({length:4},(_,i)=>loadImg(ATM+'weatherfield-'+i+suffix+'.webp','low')),...[0,1,2].map(i=>loadImg(ATM+'mist-'+i+suffix+'.webp','low'))]),Promise.all([0,1,2,3].map(i=>loadImg(ATM+'weatherfield-shadow-'+i+'.webp','low')))]);cloudsReady=true;atmosphereClock=performance.now();installCloudsGpu();invalidate(true)}catch(e){console.warn('Cloud textures:',e.message)}},80);

}catch(e){console.error(e);$('loaderTitle').textContent='Не удалось загрузить 3D-карту';$('loaderText').textContent='Обновите страницу. Можно открыть упрощённую карту по ссылке ниже.';const a=document.createElement('a');a.textContent='Открыть упрощённую карту';a.href='terrain.html';a.style.cssText='display:block;text-align:center;margin-top:12px;color:#0c0c92;pointer-events:auto';$('loaderText').after(a);}
})();
