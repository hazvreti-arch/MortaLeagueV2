/* FC Mobile-inspired first-visit onboarding. Real controls and all 19 systems are spotlighted. */
(() => {
"use strict";
const KEY="mortaleague-fcmobile-guide-v2";
const steps=[
{page:"home",selector:"#home-title",title:"MortaLeague'e hoş geldin",body:"MortaLeague bir futbol kariyeri rol yapma ligi. maçlar lig yöneticileri tarafından Winner'da simüle edilir; oyuncu kimliğin, paylaşımların ve kariyerin Instagram üzerinden takip edilir.",tag:"BAŞLANGIÇ · 1/6"},
{page:"home",selector:".academy-step-tabs",title:"Dört adımda lige katıl",body:"önce oyuncu profilini hazırla. sonra kulüple görüş, sözleşmeni netleştir ve maç katkılarını takip et. bu bölümde dört adımı istediğin sırayla inceleyebilirsin.",tag:"İLK ADIMLAR · 2/6"},
{page:"home",selector:"#league-economy .economy-heading",title:"Başlamadan önce bilmen gerekenler",body:"maaşın oyuncu değerinin 1 ile 5 katı arasında olur. kulübünün izni olmadan transfer olamazsın. takımın attığı goller de otomatik olarak senin istatistiğine yazılmaz.",tag:"TEMEL KURALLAR · 3/6"},
{page:"home",openMenu:true,selector:"#main-navigation [data-page='systems']",title:"Bütün kurallar tek yerde",body:"buradan 19 başlıklı kural kitabını aç. maaş, transfer, gol, sadakat veya merak ettiğin başka bir konuyu aratabilirsin.",tag:"KURAL KİTABI · 4/6",advanceTo:4},
{page:"systems",selector:"#system-search",title:"Aradığın kuralı yaz",body:"arama alanına bir kelime yaz veya altındaki hızlı başlıklardan birini seç. yalnızca eşleşen kurallar görünür; bir karta dokununca ayrıntısı açılır.",tag:"KURAL KİTABI · 5/6",resetSearch:true},
{page:"systems",selector:".stadium-system-card:nth-child(18)",title:"Önce oyuncu olma kurallarını oku",body:"ilk olarak bu başlığı incele. ardından maaş, transfer, katkı ve sadakat kurallarına geçebilirsin. diğer tüm sistemler de bu sayfada duruyor.",tag:"NEREDEN BAŞLAMALI? · 6/6",resetSearch:true}
];
const $=(s,r=document)=>r.querySelector(s);
let current=0,target=null,positionFrame=0,renderVersion=0,previousScrollBehavior="",previousFocus=null;
const root=document.createElement("div");root.id="ml-fc-guide";root.hidden=true;
root.innerHTML='<div class="ml-fc-scrim ml-fc-scrim-top" aria-hidden="true"></div><div class="ml-fc-scrim ml-fc-scrim-right" aria-hidden="true"></div><div class="ml-fc-scrim ml-fc-scrim-bottom" aria-hidden="true"></div><div class="ml-fc-scrim ml-fc-scrim-left" aria-hidden="true"></div><div class="ml-fc-character" aria-hidden="true"><img src="/assets/mbappe-guide-hq.webp" alt="" fetchpriority="high"></div><section class="ml-fc-dialog" role="dialog" aria-modal="true" aria-labelledby="ml-fc-title" aria-describedby="ml-fc-body"><div class="ml-fc-top"><span class="ml-fc-brand"><i>M</i> MORTALLEAGUE <small>MBAPPÉ / REHBER</small></span><span id="ml-fc-count">01 / 06</span></div><div class="ml-fc-progress"><i id="ml-fc-progress"></i></div><span class="ml-fc-tag" id="ml-fc-tag">BAŞLANGIÇ</span><h2 id="ml-fc-title">MortaLeague rehberine hoş geldin</h2><p id="ml-fc-body"></p><div class="ml-fc-foot"><button type="button" id="ml-fc-skip">EĞİTİMİ ATLA</button><div><button type="button" id="ml-fc-prev">GERİ</button><button type="button" class="ml-fc-next" id="ml-fc-next">DEVAM ET <b>↗</b></button></div></div></section>';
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
 if(step.page==="systems"&&(step.resetSearch||step.selector==="#system-search"||step.system===0)){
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
 const coachWidth=Math.min(mobile?innerWidth*.30:innerWidth*.22,mobile?126:260);
 const coachHeight=Math.min(mobile?innerHeight*.22:innerHeight*.36,mobile?180:320);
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
 if(event.key==="Enter"&&target?.id==="system-search"&&event.target===target&&target.value.trim()){event.preventDefault();next.click();return;}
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
try{if(new URLSearchParams(location.search).has("mltour"))setTimeout(open,450);}
catch{}
})();