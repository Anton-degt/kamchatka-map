(function(){
'use strict';

const script=document.currentScript;
const host=new URL('.',script.src).href;
const backup=host.replace('cdn.jsdelivr.net','gcore.jsdelivr.net');
const feedUID=(document.getElementById('kam-block')?.dataset.feedUid||'').trim();
const bundled={"dacha":[["Гостиница с зелёной крышей на берегу пруда у Дачных источников","ИИ-иллюстрация. Очертания снежников и детали фасада могут отличаться.","Исходное фото · Visit Kamchatka","https://visitkamchatka.ru/routes/dachnye-istochniki/","",""],["Двое туристов на краю оврага с парящими Дачными источниками","ИИ-иллюстрация. Показан общий вид оврага.","Исходное фото · Моя Планета","https://moya-planeta.ru/reports/view/kamchatka_dachnye_istochniki_ili_malaya_dolina_gejzerov","",""],["Каменистый ручей под снежником у Дачных источников","ИИ-иллюстрация. Место перехода через ручей на иллюстрации не обозначено.","Исходное фото · Едем на вулкан","https://edemnavulkan.ru/Dachnye-goryachie-istochniki","",""],["Столбы пара среди камней на термальной площадке «Активная»","ИИ-иллюстрация. Расположение выходов пара показано приблизительно.","Исходное фото · KamchatkaLand","https://kamchatkaland.com/dachnye","",""]],"geyser":[["Деревянная лестница к смотровой площадке над рекой Гейзерной","ИИ-иллюстрация. Показан участок экотропы в Долине гейзеров.","Исходное фото · 56th Parallel","https://www.56thparallel.com/kamchatka-travel-guide/","",""],["Струя гейзера Большой у подножия зелёного склона в Долине гейзеров","ИИ-иллюстрация.","Исходное фото · В. А. Конышев, 2011 · Атлас А. В. Леонова, фото 211","https://repository.geologyscience.ru/server/api/core/bitstreams/44e185bb-7740-4aab-9cde-490722e8494b/content#page=77","",""],["Пар над цветными склонами «Витража» у излучины реки Гейзерной","ИИ-иллюстрация.","Исходное фото · В. А. Конышев, 2011 · Атлас А. В. Леонова, фото 317","https://repository.geologyscience.ru/server/api/core/bitstreams/44e185bb-7740-4aab-9cde-490722e8494b/content#page=106","",""],["Парящие чаши гейзера Котлы среди красноватых минеральных отложений","ИИ-иллюстрация.","Исходное фото · И. П. Казанский, 2009 · Атлас А. В. Леонова, фото 281","https://repository.geologyscience.ru/server/api/core/bitstreams/44e185bb-7740-4aab-9cde-490722e8494b/content#page=96","",""]],"vach":[["Грязные колеи на лесной дороге к Вачкажцу среди каменных берёз","ИИ-иллюстрация.","Исходное фото · Visit Kamchatka","https://visitkamchatka.ru/routes/gornyy-massiv-vachkazhets/","",""],["Отражение зелёного склона Вачкажца в озере Тахколоч","ИИ-иллюстрация.","Исходное фото · Лена Глазунова, 2024 · Плантариум","https://www.plantarium.ru/page/landscape/id/83365.html","CC BY 4.0","https://creativecommons.org/licenses/by/4.0/"],["Снежники у подножия скал в горном цирке Большая Чаша на Вачкажце","ИИ-иллюстрация.","Исходное фото · ИдиЛесом","https://idilesom.com/kam/places/2565","",""],["Водопад на реке Тахколоч среди зелёных склонов Вачкажца","ИИ-иллюстрация.","Исходное фото · Visit Kamchatka","https://visitkamchatka.ru/routes/gornyy-massiv-vachkazhets/","",""]],"mutnovsky":[["Два внедорожника на грунтовой дороге между снежниками у Мутновского вулкана","ИИ-иллюстрация. Показана дорога к вулкану. Стоянка в кадр не попадает.","Исходное фото · Ольга Растегаева · Orange Traveler","https://orange-traveler.com/en/reportazh/mutnovsky-volcano-on-kamchatka/","",""],["Река Вулканная и клубы пара в ущелье Мутновского вулкана","ИИ-иллюстрация. Показан участок выше по течению, в районе кратера. Маршрут туда не заходит.","Исходное фото · Ольга Растегаева · Orange Traveler","https://orange-traveler.com/en/reportazh/mutnovsky-volcano-on-kamchatka/","",""],["Турист на тропе у скального выступа на подходе к Мутновскому вулкану","ИИ-иллюстрация. Иллюстрация передаёт рельеф на подходе к вулкану.","Исходное фото · KamchatkaLand","https://kamchatkaland.ru/note/vulkan-mutnovskij","",""],["Дорога среди лавовых глыб и снежников у подножия Мутновского вулкана","ИИ-иллюстрация. Вид со стороны дороги. Со смотровой площадки ракурс другой.","Исходное фото · KamchatkaLand","https://kamchatkaland.ru/note/vulkan-mutnovskij","",""]],"opasny":[["Грунтовая дорога через заснеженное плато на пути к каньону Опасному","ИИ-иллюстрация. Показан участок подъездной дороги в районе Мутновского.","Исходное фото · Горы по колено","https://gory-po-koleno.ru/mutnovskiy_opasniy","",""],["Вахтовка на гребне вулканического плато по дороге к каньону Опасному","ИИ-иллюстрация. Сама развилка осталась за кадром.","Исходное фото · anashina.com","https://anashina.com/u-mutnovskogo-vulkana-i-v-kaldere-gorelogo/","",""],["Тёмные стены каньона Опасного за красноватым каменистым склоном","ИИ-иллюстрация. Вид на ущелье сверху. Поворот дороги отсюда не виден.","Исходное фото · Парк «Вулканы Камчатки» · Паспорт маршрута, с. 7","https://www.vulcanikamchatki.ru/files/2023/doc/pasport_3_kan_on_opasnyj.pdf#page=7","",""],["Водопад на реке Вулканной у обрыва каньона Опасного","ИИ-иллюстрация.","Исходное фото · ИдиЛесом","https://www.idilesom.com/kam/places/1521","",""]],"mishennaya":[["Скамейки и берёзы в сквере у ДК КГТУ в Петропавловске-Камчатском","ИИ-иллюстрация.","Исходное фото · Раиса Аркадьевна, 2015 · Я люблю Камчатку","https://www.ilovekamchatka.ru/topic/3589-mishennaya-sopka-petropavlovsk-kamchatskiy/?tab=comments","",""],["Грунтовая дорога среди деревьев на подъёме на Мишенную сопку","ИИ-иллюстрация. Показана дорога на сопку. Точное положение поворота условно.","Исходное фото · Раиса Аркадьевна, 2015 · Я люблю Камчатку","https://www.ilovekamchatka.ru/topic/3589-mishennaya-sopka-petropavlovsk-kamchatskiy/?tab=comments","",""],["Корякский и Авачинский вулканы над кварталами Петропавловска-Камчатского","ИИ-иллюстрация. Вид на домашние вулканы со стороны города.","Исходное фото · kuhnmi · Wikimedia Commons","https://commons.wikimedia.org/wiki/File%3AKamchatka_Petropavlovsk-Kamchatsky_and_its_Volcanoes_%2825022593335%29.jpg","CC BY 2.0","https://creativecommons.org/licenses/by/2.0/"],["Петропавловск-Камчатский и побережье Авачинской бухты с Мишенной сопки","ИИ-иллюстрация.","Исходное фото · Hikeit.ru, 2021 · Travel Russia","https://travelrussia.ru/blog/unikalnye-prirodnye-mesta/mishenka/","",""]],"mayak":[["Лужи на грунтовой дороге через лес по пути к мысу Маячному","ИИ-иллюстрация. Показан участок пути к мысу.","Исходное фото · TrailTrack","https://trailtrack.ru/ru/routes/13289-doroga-na-mayachnyy-tri-brata-i-beregovye-orudiya-u-okeana/","",""],["Отражение сопок в озере Лагерном на полуострове Завойко","ИИ-иллюстрация.","Исходное фото · Борис Большаков, 2016 · Плантариум","https://www.plantarium.ru/page/landscape/id/53349.html","",""],["Скалы Три Брата у входа в Авачинскую бухту со стороны берега","ИИ-иллюстрация.","Исходное фото · GuideGo","https://guidego.ru/excursion/62fbaff6346e204c0845c588/","",""],["Полосатая башня маяка с красным куполом на травянистом склоне мыса Маячного","ИИ-иллюстрация.","Исходное фото · Tripster","https://experience.tripster.ru/experience/36590/","",""]],"avacha":[["Деревянный домик у подножия Авачинского вулкана на фоне снежников","ИИ-иллюстрация. Принадлежность домика кордону не подтверждена.","Исходное фото · Jan van der Crabben, 2003 · Wikimedia Commons","https://commons.wikimedia.org/wiki/File%3AAvachinsky_Volcano.jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0/"],["Туристы на склоне Авачинского вулкана на фоне заснеженного Корякского","ИИ-иллюстрация.","Исходное фото · Your Tour Kamchatka","https://yourtour-kamchatka.ru/avachinskiyvolcano","",""],["Тёмные скальные выступы у заснеженного конуса Авачинского вулкана","ИИ-иллюстрация. Показаны скалы на подходе к конусу. Точное место относительно «Жандармов» неизвестно.","Исходное фото · Камчатка Энерджи Тур","https://kamchatka-energy-tour.ru/vulkan-avachinskij","",""],["Чёрная лавовая пробка и выходы пара в кратере Авачинского вулкана","ИИ-иллюстрация.","Исходное фото · Елена Верещака, 2021 · Wikimedia Commons","https://commons.wikimedia.org/wiki/File%3A%D0%9A%D1%80%D0%B0%D1%82%D0%B5%D1%80_%D0%90%D0%B2%D0%B0%D1%87%D0%B8%D0%BD%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%B2%D1%83%D0%BB%D0%BA%D0%B0%D0%BD%D0%B0.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/"]],"tolbachik":[["Домики кордона «Клешня» среди тёмных лавовых полей Толбачика","ИИ-иллюстрация.","Исходное фото · Парк «Вулканы Камчатки» · Паспорт маршрута, с. 8","https://www.vulcanikamchatki.ru/files/pasporta_2024/2_pasport_voshozhdenie_na_ploskij_tolbachik.pdf#page=8","",""],["Трещины и складки застывшей лавы на Толбачике","ИИ-иллюстрация.","Исходное фото · Парк «Вулканы Камчатки» · Паспорт маршрута, с. 8","https://www.vulcanikamchatki.ru/files/pasporta_2024/2_pasport_voshozhdenie_na_ploskij_tolbachik.pdf#page=8","",""],["Узкий водопад между снежниками на склоне Плоского Толбачика","ИИ-иллюстрация.","Исходное фото · Кирилл Сальников · Калугафото","https://kalugafoto.net/goroda-i-strany/2023-kamchatka/3625-pokhod-vokrug-tolbachikov-voskhozhdenie-na-ploskij-tolbachik","",""],["Лёд в кратере Плоского Толбачика и вершина Острого Толбачика за кромкой","ИИ-иллюстрация.","Исходное фото · Парк «Вулканы Камчатки» · Паспорт маршрута, с. 8","https://www.vulcanikamchatki.ru/files/pasporta_2024/2_pasport_voshozhdenie_na_ploskij_tolbachik.pdf#page=8","",""]],"gorely":[["Туристы поднимаются по каменистой тропе среди снежников в кальдере Горелого","ИИ-иллюстрация. Показан подход к вулкану. Начало трека может находиться в стороне.","Исходное фото · KamchatkaLand","https://kamchatkaland.com/gorely-volcano","",""],["Туристы на застывшей лаве у красного склона вулкана Горелого","ИИ-иллюстрация. Показана вулканическая порода на маршруте. Точное место условно.","Исходное фото · ExtraGuide","https://extraguide.ru/russia/kamchatka/excursion-159898/","",""],["Бирюзовое озеро в кратере вулкана Горелого среди слоистых скал","ИИ-иллюстрация.","Исходное фото · Беартур","https://beartro.ru/magazin/product/dzhip-tur-na-vulkan-gorelyj-1-den","",""],["Группа туристов идёт по узкому каменистому гребню вулкана Горелого","ИИ-иллюстрация.","Исходное фото · Visit Kamchatka","https://tours.visitkamchatka.ru/tours/38624-voskhozhdenie-na-vulkan-gorelyj","",""]],"verblud":[["Палатки и внедорожники на Авачинском перевале у подножия горы Верблюд","ИИ-иллюстрация. Лагерь показан в окрестностях кордона.","Исходное фото · Беартур","https://beartro.ru/magazin/product/dzhip-tur-avachinskij-pereval-ekstruziya-verblyud-1381m-1-den","",""],["Группа туристов с рюкзаками пересекает каменистое плато на пути к горе Верблюд","ИИ-иллюстрация.","Исходное фото · Kamchatka Red Rivers","https://kamchatkaredrivers.com/camel","",""],["Две скалистые вершины и каменистый гребень горы Верблюд","ИИ-иллюстрация.","Исходное фото · Bustravel41","https://bustravel41.ru/10","",""],["Вид с горы Верблюд на лагерь в долине и полосы снега среди камней","ИИ-иллюстрация. Ракурс с гребня показан приблизительно.","Исходное фото · Хорошо Там","https://horosho-tam.ru/rossiya/kamchatka/ekskursiya/avachinskiy-pereval-voshozhdenie-na-ekstruziyu-verblyud","",""]],"koryak":[["Турист в красной куртке на фоне конуса Корякского вулкана","ИИ-иллюстрация. Показан вид на вулкан с подхода. Место старта трека условно.","Исходное фото · Журнал Яндекс Путешествий","https://travel.yandex.ru/journal/koryakskiy-vulkan-kogda-kamchatka-proveryaet-naprochnost/","",""],["Радиальные борозды и полосы снега на склоне Корякского вулкана","ИИ-иллюстрация. Общий вид с соседнего склона.","Исходное фото · Антон Блохин · 35PHOTO","https://35photo.pro/anton328/photo_9737579/","",""],["Туристы на красноватой осыпи по пути к Красному конусу Корякского вулкана","ИИ-иллюстрация.","Исходное фото · Туристский информационный центр Камчатки","https://visitkamchatka.com/news/eshche-odin-konus-koryakskogo-da-otvetim-my/","",""],["Альпинист в красной куртке на заснеженном гребне Корякского вулкана","ИИ-иллюстрация.","Исходное фото · Kamchatka Travel","https://kamchatka-travel.net/karyaksky-volcano-tour","",""]],"avapass":[["Вид сверху на долину Сухой речки и кордон «Авачинский перевал»","ИИ-иллюстрация.","Исходное фото · Борис Большаков, 2010 · Плантариум","https://www.plantarium.ru/page/landscape/id/2226.html","",""],["Туристы на тропе среди шлаковых полей у Авачинского перевала","ИИ-иллюстрация. Показан рельеф на подходе к перевалу. Точное положение развилки условно.","Исходное фото · Volcan Emotions","https://volcanemotions.ru/blog/avachinskij-pereval-gora-verblyud/","",""],["Две вершины горы Верблюд за каменистым полем на Авачинском перевале","ИИ-иллюстрация.","Исходное фото · ИдиЛесом","https://idilesom.com/kam/places/3493","",""],["Заснеженные склоны Корякского вулкана со стороны Авачинского перевала","ИИ-иллюстрация. Показан вид из района перевала. Ракурс с седловины может отличаться.","Исходное фото · Горизонт Камчатка","https://horizontkamchatka.ru/avachinskij-pereval-gora-verblyud","",""]]};
const defaults=Object.create(null);
for(const [id,rows] of Object.entries(bundled)){
 defaults[id]=rows.map(([alt,note,source,page,credit,license],i)=>{
  const file=id+'-'+(i+1)+'.webp';
  return {alt,note,source,page,credit,license,thumb:host+'thumb/'+file,src:host+'large/'+file};
 });
}
const style=document.createElement('style');style.textContent="dialog#spot-zoom{position:fixed;inset:0;margin:auto;padding:0;border:0;width:min(910px,94vw);max-width:94vw;max-height:94vh;max-height:94dvh;overscroll-behavior:contain;border-radius:14px;background:#141517;color:#fff;box-shadow:0 12px 70px #0006;overflow:auto;line-height:1.35;font-family:inherit;text-align:left;user-select:text;touch-action:auto}\ndialog#spot-zoom:not([open]){display:none!important}\ndialog#spot-zoom::backdrop{background:rgba(7,10,16,.81)}\ndialog#spot-zoom .sp-shell{display:flex;flex-direction:column;align-items:stretch}\ndialog#spot-zoom .sp-top{display:flex;min-height:48px;align-items:center;justify-content:space-between;gap:8px;padding:2px 6px 2px 18px;color:#f6f5f0}\ndialog#spot-zoom .sp-top span{font-size:14px;font-weight:500;line-height:1.3}\ndialog#spot-zoom .sp-top button{display:grid;place-items:center;flex:none;cursor:pointer;width:44px;height:44px;min-height:44px;padding:0;background:transparent;color:#fff;border:0;border-radius:50%;touch-action:manipulation}\ndialog#spot-zoom .sp-top button:hover{background:#ffffff24}\ndialog#spot-zoom .sp-image{display:block;position:static;align-self:center;cursor:zoom-out;width:auto;max-width:100%;height:auto;max-height:66vh;max-height:min(67dvh,calc(92dvh - 180px));min-height:64px;object-fit:contain;filter:none;background:transparent}\ndialog#spot-zoom .sp-caption{padding:15px 19px 18px}\ndialog#spot-zoom .sp-caption h3{margin:0;color:white;font-size:clamp(18px,3vw,26px);font-weight:700;letter-spacing:-.02em;line-height:1.18}\ndialog#spot-zoom .sp-note{margin:6px 0 0;font-size:14px;line-height:1.35;color:#e5e2d9}\ndialog#spot-zoom [hidden]{display:none!important}\ndialog#spot-zoom .sp-credit{display:flex;flex-wrap:wrap;gap:5px 16px;margin-top:8px;font-size:13px;font-weight:400;line-height:1.5}\ndialog#spot-zoom .sp-credit a{color:#d5dcfe;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}\ndialog#spot-zoom :focus-visible{outline:2px solid #e8ff40;outline-offset:-2px}\nhtml:has(#spot-zoom[open]){overflow:hidden}\n@media(max-height:500px){dialog#spot-zoom .sp-top{min-height:40px}dialog#spot-zoom .sp-caption{padding:8px 14px 12px}dialog#spot-zoom .sp-caption h3{font-size:18px}dialog#spot-zoom .sp-note,dialog#spot-zoom .sp-credit{margin-top:4px;font-size:12px}}\n#kam-block #atlas #card #cardMedia img.spot-preview{display:block;position:absolute;inset:0;object-fit:cover;width:100%;height:100%;filter:none;opacity:1;z-index:1;cursor:zoom-in;pointer-events:auto;touch-action:manipulation}\n#kam-block #atlas #card #cardMedia img.spot-preview[hidden]{display:none!important}\n#kam-block #atlas #card #cardMedia img.spot-preview:focus-visible{outline:2px solid #e8ff40;outline-offset:-3px}\n#kam-block #atlas #card #cardMedia{pointer-events:auto}\n@media(max-width:720px){#kam-block #atlas #card.walk-open #hikeHud #hikeReplay:after{inset:-4px -6px -6px -2px}}\n\ndialog#spot-zoom .sp-image{aspect-ratio:3/2;width:100%;background:#141517}dialog#spot-zoom .sp-image.sp-loading{background:#1b1d1f}#kam-block #cardMedia:has(.spot-preview) #cardImage{visibility:hidden}\n";document.head.appendChild(style);
function createSpotViewer(host,resolveSource){
 const d=document.createElement('dialog');
 d.id='spot-zoom';
 d.setAttribute('aria-labelledby','spot-caption');
 d.innerHTML='<div class="sp-shell"><div class="sp-top"><span></span><button type="button" aria-label="Закрыть фотографию" autofocus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="21" height="21" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><img class="sp-image" alt="" draggable="false"><div class="sp-caption"><h3 id="spot-caption"></h3><p class="sp-note"></p><div class="sp-credit"><a target="_blank" rel="noopener noreferrer"></a> <a target="_blank" rel="noopener noreferrer"></a></div></div></div>';
 host.append(d);
 const find=q=>d.querySelector(q),img=find('img'),links=d.querySelectorAll('a');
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
  const note=find('.sp-note');note.textContent=shot.note||'';note.hidden=!shot.note;
  links[0].hidden=!shot.page;if(shot.page){links[0].textContent=shot.source+' ↗';links[0].href=shot.page}else links[0].removeAttribute('href');
  links[1].hidden=!shot.license;
  if(shot.license){links[1].textContent=shot.credit+' ↗';links[1].href=shot.license}
  else {links[1].removeAttribute('href');links[1].textContent=''}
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
 let img=null;
 const cache=new Map();
 function prepare(shot,n,index){
   if(!shot?.thumb)return null;
   let im=cache.get(shot.thumb);
   if(!im){
    im=new Image();im.className='spot-preview';im.decoding='async';im.draggable=false;
    im.tabIndex=0;im.setAttribute('role','button');im.setAttribute('aria-haspopup','dialog');
    im.title='Открыть иллюстрацию';im.fetchPriority=n===index?'high':'low';im.onerror=()=>{if(im.src.startsWith(host)&&backup!==host){im.src=shot.thumb.replace(host,backup);return}cache.delete(shot.thumb)};
    im.src=shot.thumb;
    im.onclick=e=>{e.stopPropagation();inspect()};
    im.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopPropagation();inspect()}};
   }
   cache.delete(shot.thumb);cache.set(shot.thumb,im);
   if(cache.size>12)cache.delete(cache.keys().next().value);
   return im
 }
 const remote=(p)=>{
  if(typeof p!=='string'||!p)return '';
  try{const u=new URL(p);return u.protocol==='https:'?u.href:''}catch(e){return ''}
 };
 function mapFeed(json){
   if(!json?.success||!Array.isArray(json.result?.posts))throw Error('Нет опубликованных постов');
   const out=Object.create(null);
   for(const post of json.result.posts){
     const f=post.fields||{},id=String(f.route_id||'').trim();
     if(!/^[a-z0-9_]{1,36}$/.test(id)||out[id]||!Array.isArray(f.previews))continue;
     out[id]=f.previews.slice(0,4).map((sm,i)=>{
       const big=f.photos?.[i],thumb=remote(sm?.url);
       if(!thumb)return null;
       const link=remote(f.source_url?.url||f.source_url);
       return {thumb,src:remote(big?.url)||thumb,alt:sm?.alt||big?.alt||sm?.title||'',page:link,source:f.photo_credit||'Источник'};
     })
   }
   return out
 }
 let db=defaults,pending=null,retryAfter=0,previous='',shown=null,activeId='',frames=[],serial=0;
 const ensureData=async()=>{
   if(!feedUID||db!==defaults||pending||Date.now()<retryAfter)return;
   const ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),4800);
   const endpoint=new URL('https://feeds.tildaapi.com/api/v2/getfeed/');
   endpoint.searchParams.set('feeduid',String(feedUID).trim());
   endpoint.searchParams.set('size','100');
   endpoint.searchParams.set('fields',JSON.stringify(['route_id','previews','photos','source_url','photo_credit']));
   pending=fetch(endpoint.href,{signal:ctl.signal,credentials:'omit'});
   try{
    const r=await pending;if(!r.ok)throw Error('Статус '+r.status);
    const feed=mapFeed(await r.json());db=Object.create(null);
    for(const [id,shots] of Object.entries(defaults))db[id]=shots.map((s,i)=>feed[id]?.[i]||s);
    previous=activeId='';paint()
   }catch(e){retryAfter=Date.now()+15000;console.warn('Фото остановок: '+e.message)}
   finally{clearTimeout(timeout);pending=null}
 };
 const hide=()=>{img?.remove();img=null;shown=null;$('cardImage').removeAttribute('aria-hidden')};
 const paint=()=>{
   const state=info(),id=state?.activeHike,i=state?.stopIndex;
   if(!id||card.hidden||!card.classList.contains('walk-open')||!(i>=0)){
     previous=activeId='';frames=[];serial++;hide();viewer.close();return
   }
   const key=id+'-'+(i+1);
   if(feedUID)ensureData();
   if(key===previous)return;
   previous=key;hide();const run=++serial;
   if(id!==activeId){
     activeId=id;
     frames=(db[id]||[]).map((shot,n)=>prepare(shot,n,i));
   }
   const shot=db[id]?.[i],photo=frames[i];if(!photo||!shot)return;
   const display=()=>{
     if(serial!==run||!photo.naturalWidth||info()?.activeHike!==id||info()?.stopIndex!==i)return;
     const title=$('cardType').textContent.split('·')[0].trim(),point=$('cardName').textContent;
     shown={...shot,title,point,alt:shot.alt||title+'. '+point};
     img=photo;img.alt=shown.alt;img.dataset.point=key;img.setAttribute('aria-label','Открыть иллюстрацию. '+shown.alt);box.append(img);$('cardImage').setAttribute('aria-hidden','true')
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
   big.onerror=null;big.src=img?.src||shot.thumb
  };
 };
 const obs=new MutationObserver(paint);obs.observe(card,{attributes:true,attributeFilter:['class','hidden','data-walk-step']});paint();
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
