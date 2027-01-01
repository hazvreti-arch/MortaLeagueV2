/* FC Mobile-inspired first-visit onboarding. Real controls and all 19 systems are spotlighted. */
(() => {
"use strict";
const KEY="mortaleague-fcmobile-guide-v1";
const systems=[
["Yayın Geliri Sistemi","lig sıralaması, maç sonuçları ve kupa başarılarından kazanılan gelirleri burada öğrenirsin."],
["Oyuncu Katkı Değerleri","gol, asist, gym ve kupa başarılarının oyuncu değerine nasıl yansıdığını gösterir."],
["Telefon Satın Alma Sistemi","oyuncuların telefon seçeneklerini, fiyatlarını ve değer katkılarını açıklar."],
["Ev Satın Alma Sistemi","ev seviyelerini, satın alma tutarlarını ve oyuncu değerine katkılarını anlatır."],
["Taşıt Alma Sistemi","taşıt seçeneklerini ve her seçeneğin oyuncu değerine etkisini gösterir."],
["Ödül Sistemi","bireysel ve sezonluk başarıların karşılığındaki ödülleri açıklar."],
["UCL / UEL / UECL Oyuncu Katkıları","Avrupa kupaları ve uluslararası turnuvalardaki oyuncu katkı değerlerini gösterir."],
["Sponsorluk Sistemi","sponsor türlerini, takım sınırlarını, sözleşme süresini ve kupa bonuslarını anlatır."],
["Teknik Direktör Olma Sistemi","teknik direktör olarak lige katılma ve kayıt sürecini açıklar."],
["Teknik Direktör Değerleri","teknik direktörlerin maç ve kupa başarılarından kazandığı değerleri gösterir."],
["Maaş ve Sözleşme Sistemi","maaş sınırlarını, sözleşme şartlarını ve bonus kurallarını açıklar."],
["Transfer ve Kiralama Sistemi","bonservis, kiralama, kulüp izni ve kadro sınırlarını anlatır."],
["UCL / UEL / UECL Gelir Sistemi","Avrupa kupalarında maç, tur ve şampiyonluk gelirlerini gösterir."],
["Stadyum Sistemi","beş stadyum seviyesinin maliyetini ve takım gücüne katkısını açıklar."],
["Katkı Sınırı Sistemi","mevkilere göre maç başına gol ve asist sınırlarını gösterir."],
["Yaş Sistemi","oyuncu yaş kategorilerini ve sezon sonundaki değişimleri açıklar."],
["Kulüp Antrenman Paylaşımı","kulüp antrenman gönderilerinin oyuncu değerine katkısını anlatır."],
["Oyuncu Olma Kuralları","oyuncu haklarını, profil şartlarını ve sezonluk sorumlulukları toplar."],
["Sadakat Bonusu Sistemi","aynı kulüpte devam eden sezonların sadakat bonusunu açıklar."]
];
const steps=[
{page:"home",selector:"#home-title",title:"Mortaleague'e hoş geldin",body:"ben mbappé. bu ligde sadece maç oynamazsın; oyuncu olursun, kulüp seçersin, sözleşme yaparsın ve kendi kariyerini kurarsın. şimdi sana her bölümü tek tek göstereceğim.",tag:"BAŞLANGIÇ"},
{page:"home",selector:".king-primary[data-page='systems']",title:"Ligi keşfet",body:"bu butona dokun. arena açıldığında rehber otomatik olarak arama alanına geçecek.",tag:"ANA SAYFA / LİG",advanceTo:16,preventTargetAction:true},
{page:"home",selector:"#ml-tour-player-start",title:"Oyuncu olarak başla",body:"bu düğme oyuncu yolculuğunu başlatır. dokunduğunda seni profil adımlarına götüreceğim.",tag:"ANA SAYFA / OYUNCU",advanceTo:3,preventTargetAction:true},
{page:"home",openMenu:true,selector:"#main-navigation .nav-anchor[href='#league-academy']",title:"Akademi",body:"akademiye dokunduğunda ilk profil adımını birlikte inceleyeceğiz.",tag:"MENÜ / AKADEMİ",advanceTo:4},
{page:"home",selector:"#league-academy .academy-step-tab:nth-child(1)",title:"Profil adımı",body:"bu sekme oyuncu kimliğini hazırlar. sekmeye dokununca sıradaki adımı göstereceğim.",tag:"AKADEMİ / 01",advanceTo:5},
{page:"home",selector:"#league-academy .academy-step-tab:nth-child(2)",title:"Kulüp adımı",body:"kulüp arama, yönetimle görüşme ve teklifleri değerlendirme burada anlatılır.",tag:"AKADEMİ / 02",advanceTo:6},
{page:"home",selector:"#league-academy .academy-step-tab:nth-child(3)",title:"Sözleşme adımı",body:"maaş, sözleşme süresi ve oyuncu hakları bu sekmede. dokunup sıradaki bölüme geçebilirsin.",tag:"AKADEMİ / 03",advanceTo:7},
{page:"home",selector:"#league-academy .academy-step-tab:nth-child(4)",title:"Maç adımı",body:"maç katkıları, paylaşım düzeni ve kariyer takibi bu sekmede anlatılır.",tag:"AKADEMİ / 04",advanceTo:8},
{page:"home",selector:".academy-step-tabs",title:"Adımlar arasında geçiş",body:"bu dört sekmeye dokunarak profil, kulüp, sözleşme ve maç adımları arasında geçiş yapabilirsin.",tag:"AKADEMİ / KONTROL",advanceTo:9},
{page:"home",selector:"#academy-step-next",title:"Sonraki adım düğmesi",body:"bu düğme akademi içindeki bir sonraki adıma geçer. dokun ve rehberin devamını gör.",tag:"AKADEMİ / KONTROL",advanceTo:10},
{page:"home",selector:"#academy-open-tour",title:"Ayrıntılı oyuncu rehberi",body:"bu düğme ayrı bir 10 adımlı oyuncu rehberini açar. önce bu kısa tanıtımı bitirelim; ardından ayrıntılı rehberi buradan açabilirsin.",tag:"AKADEMİ / DETAY",advanceTo:11,preventTargetAction:true},
{page:"home",openMenu:true,selector:"#main-navigation .nav-anchor[href='#league-economy']",title:"Ekonomi",body:"ekonomi bölümüne dokunduğunda gelir ve ödül kartlarını tek tek göstereceğim.",tag:"MENÜ / EKONOMİ",advanceTo:12},
{page:"home",selector:"#league-economy .economy-card:nth-child(1) button",title:"Lig gelirleri",body:"bu kart lig sıralama ve maç gelirlerini açar. bu eğitimde kuralı burada açıklayıp sıradaki karta geçeceğiz.",tag:"EKONOMİ / 01",advanceTo:13,preventTargetAction:true},
{page:"home",selector:"#league-economy .economy-card:nth-child(2) button",title:"Maç ödülleri",body:"galibiyet ve beraberlik gelirlerinin nasıl hesaplandığını bu karttan incelersin. sıradaki karta geçmek için dokun.",tag:"EKONOMİ / 02",advanceTo:14,preventTargetAction:true},
{page:"home",selector:"#league-economy .economy-card:nth-child(3) button",title:"Sponsorluk kuralları",body:"sponsor türleri, bonuslar ve sözleşme şartları bu kartta açıklanır. dokunduğunda arenaya geçeceğiz.",tag:"EKONOMİ / 03",advanceTo:15,preventTargetAction:true},
{page:"home",openMenu:true,selector:"#main-navigation [data-page='systems']",title:"Arena ve sistemler",body:"arena düğmesine dokun. ardından 19 sistemin her birini ayrı ayrı gezeceğiz.",tag:"MENÜ / ARENA",advanceTo:16,preventTargetAction:true},
{page:"systems",selector:"#system-search",title:"Kural kitabında ara",body:"bir kuralı arıyorsan buraya transfer, maaş, sponsor veya istediğin başka bir kelimeyi yaz. sonuçlar anında filtrelenir.",tag:"ARENA / ARAMA"},
...systems.map((item,i)=>({page:"systems",selector:".stadium-system-card:nth-child("+(i+1)+")",title:item[0],body:item[1]+" bu tribüne dokunduğunda sıradaki sistemin açıklamasına geçeceğiz.",tag:"SİSTEM "+String(i+1).padStart(2,"0")+" / 19",system:i,advanceTo:18+i,preventTargetAction:true}))
];
const $=(s,r=document)=>r.querySelector(s);
let current=0,target=null,positionFrame=0,renderVersion=0,previousScrollBehavior="",previousFocus=null;
const root=document.createElement("div");root.id="ml-fc-guide";root.hidden=true;
root.innerHTML='<div class="ml-fc-scrim ml-fc-scrim-top" aria-hidden="true"></div><div class="ml-fc-scrim ml-fc-scrim-right" aria-hidden="true"></div><div class="ml-fc-scrim ml-fc-scrim-bottom" aria-hidden="true"></div><div class="ml-fc-scrim ml-fc-scrim-left" aria-hidden="true"></div><div class="ml-fc-character" aria-hidden="true"><img src="/assets/mbappe-guide-hq.webp" alt="" fetchpriority="high"></div><section class="ml-fc-dialog" role="dialog" aria-modal="true" aria-labelledby="ml-fc-title" aria-describedby="ml-fc-body"><div class="ml-fc-top"><span class="ml-fc-brand"><i>M</i> MORTALLEAGUE <small>MBAPPÉ / REHBER</small></span><span id="ml-fc-count">01 / 36</span></div><div class="ml-fc-progress"><i id="ml-fc-progress"></i></div><span class="ml-fc-tag" id="ml-fc-tag">BAŞLANGIÇ</span><h2 id="ml-fc-title">MortaLeague rehberine hoş geldin</h2><p id="ml-fc-body"></p><div class="ml-fc-foot"><button type="button" id="ml-fc-skip">EĞİTİMİ ATLA</button><div><button type="button" id="ml-fc-prev">GERİ</button><button type="button" class="ml-fc-next" id="ml-fc-next">DEVAM ET <b>↗</b></button></div></div></section>';
document.body.append(root);

const topScrim=$(".ml-fc-scrim-top",root),rightScrim=$(".ml-fc-scrim-right",root),bottomScrim=$(".ml-fc-scrim-bottom",root),leftScrim=$(".ml-fc-scrim-left",root);
const count=$("#ml-fc-count",root),progress=$("#ml-fc-progress",root),tag=$("#ml-fc-tag",root),title=$("#ml-fc-title",root),body=$("#ml-fc-body",root),prev=$("#ml-fc-prev",root),next=$("#ml-fc-next",root),skip=$("#ml-fc-skip",root);
const character=$(".ml-fc-character",root),dialog=$(".ml-fc-dialog",root);
const spotlight=document.createElement("div");
spotlight.className="ml-fc-spotlight";spotlight.setAttribute("aria-hidden","true");spotlight.hidden=true;
document.body.append(spotlight);

const sizeObserver="ResizeObserver" in window?new ResizeObserver(()=>{scheduleSpotlight();placeCoach()}):null;
const clearTarget=()=>{
 document.querySelectorAll(".ml-fc-target").forEach(el=>el.classList.remove("ml-fc-target"));
 sizeObserver?.disconnect();
 target=null;spotlight.hidden=true;
 if(!root.hidden)shadeWholeViewport();
};
const page=name=>{
 const active=$("#page-"+name);
 if(!active?.classList.contains("active"))document.querySelector("[data-page='"+name+"']")?.click();
};
const shadeWholeViewport=()=>{
 const width=document.documentElement.clientWidth||innerWidth;
 const height=document.documentElement.clientHeight||innerHeight;
 topScrim.style.width=width+"px";topScrim.style.height=height+"px";topScrim.style.transform="translate3d(0,0,0)";
 rightScrim.style.width="0px";rightScrim.style.height="0px";
 bottomScrim.style.width="0px";bottomScrim.style.height="0px";
 leftScrim.style.width="0px";leftScrim.style.height="0px";
};
const locate=async(step,version)=>{
 if(version!==renderVersion)return null;
 page(step.page);
 if(step.page==="systems"&&(step.selector==="#system-search"||step.system===0)){
  const search=$("#system-search");
  if(search&&search.value){search.value="";search.dispatchEvent(new Event("input",{bubbles:true}));}
 }
 const header=$(".site-header"),toggle=$("#nav-toggle");
 if(innerWidth<=700&&header?.classList.contains("menu-open")&&!step.openMenu)toggle?.click();
 if(innerWidth<=700&&step.openMenu&&!header?.classList.contains("menu-open"))toggle?.click();
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 if(version!==renderVersion)return null;
 const element=$(step.selector);
 if(!element)return null;
 element.scrollIntoView({behavior:"auto",block:"center",inline:"nearest"});
 await new Promise(resolve=>setTimeout(resolve,matchMedia("(prefers-reduced-motion: reduce)").matches?0:(step.openMenu?420:180)));
 if(version!==renderVersion)return null;
 return element;
};
const updateSpotlight=()=>{
 if(root.hidden)return;
 if(!target){shadeWholeViewport();return;}
 const rect=target.getBoundingClientRect(),pad=8;
 const viewportWidth=document.documentElement.clientWidth||innerWidth;
 const viewportHeight=document.documentElement.clientHeight||innerHeight;
 const left=Math.max(0,Math.min(viewportWidth,rect.left-pad));
 const top=Math.max(0,Math.min(viewportHeight,rect.top-pad));
 const right=Math.max(left,Math.min(viewportWidth,rect.right+pad));
 const bottom=Math.max(top,Math.min(viewportHeight,rect.bottom+pad));
 const width=right-left,height=bottom-top;
 if(width<=0||height<=0){spotlight.hidden=true;shadeWholeViewport();return;}
 spotlight.hidden=false;
 spotlight.style.transform="translate3d("+left+"px,"+top+"px,0)";
 spotlight.style.width=width+"px";spotlight.style.height=height+"px";spotlight.hidden=false;
 topScrim.style.transform="translate3d(0,0,0)";
 topScrim.style.width=viewportWidth+"px";topScrim.style.height=top+"px";
 rightScrim.style.transform="translate3d("+right+"px,"+top+"px,0)";
 rightScrim.style.width=Math.max(0,viewportWidth-right)+"px";rightScrim.style.height=height+"px";
 bottomScrim.style.transform="translate3d(0,"+bottom+"px,0)";
 bottomScrim.style.width=viewportWidth+"px";bottomScrim.style.height=Math.max(0,viewportHeight-bottom)+"px";
 leftScrim.style.transform="translate3d(0,"+top+"px,0)";
 leftScrim.style.width=left+"px";leftScrim.style.height=height+"px";
};
const scheduleSpotlight=()=>{
 if(root.hidden||positionFrame)return;
 positionFrame=requestAnimationFrame(()=>{positionFrame=0;updateSpotlight()});
};
const placeCoach=()=>{
 if(!target||root.hidden)return;
 const rect=target.getBoundingClientRect();
 const mobile=innerWidth<=700;
 const coachWidth=Math.min(mobile?innerWidth*.37:innerWidth*.29,mobile?160:360);
 const coachHeight=Math.min(mobile?innerHeight*.30:innerHeight*.52,mobile?260:520);
 const dialogRect=dialog.getBoundingClientRect(),gap=mobile?12:24;
 const maxY=Math.max(72,Math.min(innerHeight-coachHeight-8,dialogRect.top-coachHeight-gap));
 const yCandidates=[Math.max(64,innerHeight*.10),Math.max(64,(maxY+64)/2),maxY];
 const xCandidates=[8,Math.max(8,innerWidth-coachWidth-8)];
 const area=coachWidth*coachHeight;
 let best=null,bestScore=Infinity;
 for(const x of xCandidates)for(const y0 of yCandidates){
  const y=Math.max(60,Math.min(maxY,y0));
  const intersectionWidth=Math.max(0,Math.min(x+coachWidth,rect.right)-Math.max(x,rect.left));
  const intersectionHeight=Math.max(0,Math.min(y+coachHeight,rect.bottom)-Math.max(y,rect.top));
  const overlap=intersectionWidth*intersectionHeight/area;
  const score=overlap*10+((x>innerWidth/2&&mobile)?0.02:0)+Math.abs(y-(maxY-coachHeight*.5))*.0002;
  if(score<bestScore){bestScore=score;best={x,y};}
 }
 character.style.left=best.x+"px";character.style.top=best.y+"px";
 character.style.width=coachWidth+"px";character.style.height=coachHeight+"px";
};
const attachTargetAction=(step,stepIndex)=>{
 if(!Number.isInteger(step.advanceTo)||!target)return;
 target.addEventListener("click",event=>{
  // Old one-shot handlers must never cancel a later replay or a newer tutorial step.
  if(root.hidden||current!==stepIndex)return;
  if(step.preventTargetAction){event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();}
  const delay=step.preventTargetAction?0:180;
  window.setTimeout(()=>{
   if(root.hidden||current!==stepIndex)return;
   if(step.closeDetail){
    const modal=$("#system-detail-backdrop");
    if(modal&&!modal.hidden)$("#system-detail-close")?.click();
   }
   current=step.advanceTo;
   if(current>=steps.length){finish();return;}
   render();
  },delay);
 },{capture:true,once:true});
};
const render=async()=>{
 const version=++renderVersion;
 const stepIndex=current,step=steps[current];
 clearTarget();
 tag.textContent=step.tag;title.textContent=step.title;body.textContent=step.body;
 count.textContent=String(current+1).padStart(2,"0")+" / "+String(steps.length).padStart(2,"0");
 progress.style.width=((current+1)/steps.length*100)+"%";
 prev.disabled=current===0;
 next.innerHTML=current===steps.length-1?"TAMAMLA <b>✓</b>":"DEVAM ET <b>↗</b>";
 root.classList.toggle("ml-fc-system-step",Number.isInteger(step.system));
 const located=await locate(step,version);
 if(version!==renderVersion||root.hidden)return;
 target=located;
 if(!target){body.textContent+=" (bu bölüm şu anda yüklenemedi; sonraki adıma geçebilirsin.)";shadeWholeViewport();return;}
 target.classList.add("ml-fc-target");
 attachTargetAction(step,stepIndex);
 sizeObserver?.observe(target);sizeObserver?.observe(dialog);
 placeCoach();
 updateSpotlight();
 if(step.selector==="#system-search"){
  target.addEventListener("keydown",event=>{
   if(event.key==="Enter"&&target.value.trim()){event.preventDefault();next.click();}
  },{once:true});
 }
};
const finish=()=>{
 renderVersion++;
 if(positionFrame){cancelAnimationFrame(positionFrame);positionFrame=0;}
 clearTarget();root.hidden=true;spotlight.hidden=true;
 document.body.classList.remove("ml-fc-guide-open");
 document.documentElement.style.scrollBehavior=previousScrollBehavior;
 try{localStorage.setItem(KEY,"done")}catch{}
 if(previousFocus instanceof HTMLElement)previousFocus.focus({preventScroll:true});
};
const open=()=>{
 current=0;previousFocus=document.activeElement;
 previousScrollBehavior=document.documentElement.style.scrollBehavior;
 document.documentElement.style.scrollBehavior="auto";
 root.hidden=false;document.body.classList.add("ml-fc-guide-open");
 render();next.focus({preventScroll:true});
};
prev.addEventListener("click",()=>{if(current>0){current--;render();}});
next.addEventListener("click",()=>{if(current===steps.length-1)finish();else{current++;render();}});
skip.addEventListener("click",finish);
const onViewportChange=()=>{scheduleSpotlight();if(!root.hidden)placeCoach();};
window.addEventListener("resize",onViewportChange,{passive:true});
window.addEventListener("scroll",scheduleSpotlight,{passive:true});
document.addEventListener("scroll",scheduleSpotlight,{passive:true,capture:true});
window.visualViewport?.addEventListener("scroll",scheduleSpotlight,{passive:true});
window.visualViewport?.addEventListener("resize",onViewportChange,{passive:true});
document.addEventListener("keydown",event=>{
 if(root.hidden)return;
 if(event.key==="Escape"){event.preventDefault();finish();return;}
 if((event.key==="ArrowRight"||event.key==="ArrowLeft")&&dialog.contains(document.activeElement)){
  event.preventDefault();(event.key==="ArrowRight"?next:prev).click();return;
 }
 if(event.key==="Tab"){
  const focusable=[skip,prev,next].filter(element=>element&&!element.disabled);
  if(!focusable.length){event.preventDefault();return;}
  const first=focusable[0],last=focusable[focusable.length-1];
  if(!dialog.contains(document.activeElement)){event.preventDefault();(event.shiftKey?last:first).focus();return;}
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
 }
});
document.addEventListener("click",event=>{
 if(event.target.closest("[data-ml-guide-replay]")){event.preventDefault();open();}
});
$("#ml-tour-player-start")?.addEventListener("click",()=>{if(root.hidden)open();});
try{if(new URLSearchParams(location.search).has("mltour")||!localStorage.getItem(KEY))setTimeout(open,450);}
catch{setTimeout(open,700);}
})();