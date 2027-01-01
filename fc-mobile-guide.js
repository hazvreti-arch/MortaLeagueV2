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
{page:"home",selector:"#academy-open-tour",title:"Ayrıntılı oyuncu rehberi",body:"bu düğme 10 adımlı ayrıntılı oyuncu rehberini açar. profilinden sezon sonu biyografine kadar süreci anlatır.",tag:"AKADEMİ / DETAY"},
{page:"home",openMenu:true,selector:"#main-navigation .nav-anchor[href='#league-economy']",title:"Ekonomi",body:"ekonomi bölümüne dokunduğunda gelir ve ödül kartlarını tek tek göstereceğim.",tag:"MENÜ / EKONOMİ",advanceTo:12},
{page:"home",selector:"#league-economy .economy-card:nth-child(1) button",title:"Lig gelirleri",body:"bu kart lig sıralama ve maç gelirlerini açıklar. dokunduğunda sıradaki ekonomi başlığına geçeceğiz.",tag:"EKONOMİ / 01",advanceTo:13,closeDetail:true},
{page:"home",selector:"#league-economy .economy-card:nth-child(2) button",title:"Maç ödülleri",body:"galibiyet ve beraberlik gelirlerinin nasıl hesaplandığını buradan incelersin.",tag:"EKONOMİ / 02",advanceTo:14,closeDetail:true},
{page:"home",selector:"#league-economy .economy-card:nth-child(3) button",title:"Sponsorluk kuralları",body:"sponsor türleri, bonuslar ve sözleşme şartları burada açıklanır.",tag:"EKONOMİ / 03",advanceTo:15,closeDetail:true},
{page:"home",openMenu:true,selector:"#main-navigation [data-page='systems']",title:"Arena ve sistemler",body:"arena düğmesine dokun. ardından 19 sistemin her birini ayrı ayrı gezeceğiz.",tag:"MENÜ / ARENA",advanceTo:16,preventTargetAction:true},
{page:"systems",selector:"#system-search",title:"Kural kitabında ara",body:"bir kuralı arıyorsan buraya transfer, maaş, sponsor veya istediğin başka bir kelimeyi yaz. sonuçlar anında filtrelenir.",tag:"ARENA / ARAMA"},
...systems.map((item,i)=>({page:"systems",selector:".stadium-system-card:nth-child("+(i+1)+")",title:item[0],body:item[1]+" bu tribüne dokununca ayrıntısı açılır ve rehber sonraki sisteme geçer.",tag:"SİSTEM "+String(i+1).padStart(2,"0")+" / 19",system:i,advanceTo:18+i,preventTargetAction:true}))
];
const $=(s,r=document)=>r.querySelector(s);
let current=0,target=null,resizeFrame=0,previousScrollBehavior="";
const root=document.createElement("div");root.id="ml-fc-guide";root.hidden=true;
root.innerHTML='<div class="ml-fc-spotlight" aria-hidden="true"></div><div class="ml-fc-character" aria-hidden="true"><img src="/assets/mbappe-guide-hq.webp" alt="" fetchpriority="high"></div><section class="ml-fc-dialog" role="dialog" aria-modal="true" aria-labelledby="ml-fc-title" aria-describedby="ml-fc-body"><div class="ml-fc-top"><span class="ml-fc-brand"><i>M</i> MORTALLEAGUE <small>MBAPPÉ / REHBER</small></span><span id="ml-fc-count">01 / 25</span></div><div class="ml-fc-progress"><i id="ml-fc-progress"></i></div><span class="ml-fc-tag" id="ml-fc-tag">BAŞLANGIÇ</span><h2 id="ml-fc-title">MortaLeague rehberine hoş geldin</h2><p id="ml-fc-body"></p><div class="ml-fc-foot"><button type="button" id="ml-fc-skip">EĞİTİMİ ATLA</button><div><button type="button" id="ml-fc-prev">GERİ</button><button type="button" class="ml-fc-next" id="ml-fc-next">DEVAM ET <b>↗</b></button></div></div></section>';
document.body.append(root);
const spotlight=$(".ml-fc-spotlight",root),count=$("#ml-fc-count",root),progress=$("#ml-fc-progress",root),tag=$("#ml-fc-tag",root),title=$("#ml-fc-title",root),body=$("#ml-fc-body",root),prev=$("#ml-fc-prev",root),next=$("#ml-fc-next",root),skip=$("#ml-fc-skip",root);
const character=$(".ml-fc-character",root),dialog=$(".ml-fc-dialog",root);
const clearTarget=()=>{document.querySelectorAll(".ml-fc-target").forEach(el=>el.classList.remove("ml-fc-target"));target=null};
const page=name=>{const active=$("#page-"+name);if(!active?.classList.contains("active"))document.querySelector("[data-page='"+name+"']")?.click()};
const locate=async step=>{page(step.page);const header=$(".site-header");const toggle=$("#nav-toggle");if(innerWidth<=700&&header?.classList.contains("menu-open")&&!step.openMenu)toggle?.click();if(innerWidth<=700&&step.openMenu&&!header?.classList.contains("menu-open"))toggle?.click();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const el=$(step.selector);if(!el)return null;el.scrollIntoView({behavior:"auto",block:"center",inline:"nearest"});await new Promise(r=>setTimeout(r,matchMedia("(prefers-reduced-motion: reduce)").matches?0:(step.openMenu?420:180)));return el};
const place=()=>{
 if(!target||root.hidden)return;
 const r=target.getBoundingClientRect(),pad=8;
 spotlight.style.left=Math.max(4,r.left-pad)+"px";
 spotlight.style.top=Math.max(4,r.top-pad)+"px";
 spotlight.style.width=Math.max(24,r.width+pad*2)+"px";
 spotlight.style.height=Math.max(24,r.height+pad*2)+"px";

 const mobile=innerWidth<=700;
 const cw=Math.min(mobile?innerWidth*.37:innerWidth*.29,mobile?160:360);
 const ch=Math.min(mobile?innerHeight*.30:innerHeight*.52,mobile?260:520);
 const dr=dialog.getBoundingClientRect(),gap=mobile?12:24;
 const maxY=Math.max(72,Math.min(innerHeight-ch-8,dr.top-ch-gap));
 const ys=[Math.max(64,innerHeight*.10),Math.max(64,(maxY+64)/2),maxY];
 const xs=[8,Math.max(8,innerWidth-cw-8)];
 const area=cw*ch;
 let best=null,bestScore=Infinity;
 for(const x of xs) for(const y0 of ys){
   const y=Math.max(60,Math.min(maxY,y0));
   const ix=Math.max(0,Math.min(x+cw,r.right)-Math.max(x,r.left));
   const iy=Math.max(0,Math.min(y+ch,r.bottom)-Math.max(y,r.top));
   const overlap=ix*iy/area;
   const score=overlap*10+((x>innerWidth/2&&mobile)?0.02:0)+Math.abs(y-(maxY-ch*.5))*.0002;
   if(score<bestScore){bestScore=score;best={x,y};}
 }
 character.style.left=best.x+"px";
 character.style.top=best.y+"px";
 character.style.width=cw+"px";
 character.style.height=ch+"px";
};
const attachTargetAction=(step,stepIndex)=>{
 if(!Number.isInteger(step.advanceTo)||!target)return;
 target.addEventListener("click",event=>{
   if(step.preventTargetAction){event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();}
   const delay=step.preventTargetAction?0:180;
   setTimeout(()=>{
     if(root.hidden||current!==stepIndex)return;
     if(step.closeDetail){
       const backdrop=$("#system-detail-backdrop");
       if(backdrop&&!backdrop.hidden)$("#system-detail-close")?.click();
     }
     current=step.advanceTo;
     if(current>=steps.length){finish();return;}
     render();
   },delay);
 },{capture:true,once:true});
};
const render=async()=>{const stepIndex=current;const step=steps[current];clearTarget();tag.textContent=step.tag;title.textContent=step.title;body.textContent=step.body;count.textContent=String(current+1).padStart(2,"0")+" / "+String(steps.length).padStart(2,"0");progress.style.width=((current+1)/steps.length*100)+"%";prev.disabled=current===0;next.innerHTML=current===steps.length-1?"TAMAMLA <b>✓</b>":"DEVAM ET <b>↗</b>";root.classList.toggle("ml-fc-system-step",Number.isInteger(step.system));target=await locate(step);if(!target){body.textContent+=" (bu bölüm şu anda yüklenemedi; sonraki adıma geçebilirsin.)";spotlight.style.width="0px";return}target.classList.add("ml-fc-target");attachTargetAction(step,stepIndex);place();requestAnimationFrame(()=>requestAnimationFrame(place));setTimeout(place,260)};
const finish=()=>{clearTarget();root.hidden=true;document.body.classList.remove("ml-fc-guide-open");document.documentElement.style.scrollBehavior=previousScrollBehavior;try{localStorage.setItem(KEY,"done")}catch{}};
const open=()=>{current=0;previousScrollBehavior=document.documentElement.style.scrollBehavior;document.documentElement.style.scrollBehavior="auto";root.hidden=false;document.body.classList.add("ml-fc-guide-open");render()};
prev.addEventListener("click",()=>{if(current>0){current--;render()}});
next.addEventListener("click",()=>{if(current===steps.length-1)finish();else{current++;render()}});
skip.addEventListener("click",finish);
window.addEventListener("resize",()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(place)},{passive:true});
window.addEventListener("scroll",()=>{if(!root.hidden)place()},{passive:true});
document.addEventListener("keydown",e=>{if(root.hidden)return;if(e.key==="Escape"){e.preventDefault();finish()}if(e.key==="ArrowRight"){e.preventDefault();next.click()}if(e.key==="ArrowLeft"){e.preventDefault();prev.click()}});
document.addEventListener("click",e=>{if(e.target.closest("[data-ml-guide-replay]")){e.preventDefault();open()}});
$("#ml-tour-player-start")?.addEventListener("click",()=>{if(root.hidden)open()});

try{if(new URLSearchParams(location.search).has("mltour")||!localStorage.getItem(KEY))setTimeout(open,450)}catch{setTimeout(open,700)}
})();