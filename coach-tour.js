/* MortaLeague first-visit coach: one spotlight, one explanation, one step at a time. */
(() => {
  "use strict";
  const backdrop = document.getElementById("coach-tour-backdrop");
  const spotlight = document.getElementById("coach-tour-spotlight");
  const titleNode = document.getElementById("coach-tour-title");
  const descriptionNode = document.getElementById("coach-tour-description");
  const noteNode = document.getElementById("coach-tour-note");
  const pointsNode = document.getElementById("coach-tour-points");
  const kickerNode = document.getElementById("coach-tour-kicker");
  const typeNode = document.getElementById("coach-tour-step-type");
  const countNode = document.getElementById("coach-tour-count");
  const progressNode = document.getElementById("coach-tour-progress-fill");
  const previousButton = document.getElementById("coach-tour-prev");
  const nextButton = document.getElementById("coach-tour-next");
  const skipButton = document.getElementById("coach-tour-skip");
  const guideButton = document.getElementById("coach-guide-nav");
  const playerButton = document.getElementById("league-tour-open");
  if (!backdrop || !spotlight || !titleNode || !descriptionNode || !previousButton || !nextButton || !skipButton) return;

  const STORAGE_KEY = "mortaleague-coach-tour-v1";
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector(".site-header");
  const navToggle = document.getElementById("nav-toggle");
  const consentBanner = document.getElementById("privacy-consent-banner");
  const inertNodes = [document.querySelector(".site-header"), document.getElementById("main-content"), document.querySelector(".site-footer")].filter(Boolean);
  let steps = [];
  let current = 0;
  let previousFocus = null;
  let previousOverflow = "";
  let autoObserver = null;

  const baseSteps = [
    { page:"home", selector:null, kicker:"00 / HOŞ GELDİN", type:"WELCOME", title:"hoş geldin, ben mbappé.",
      description:"mortaleague'de yeni bir futbol hikâyesi başlatıyorsun. sana önce ekranı, sonra kulüp ve kariyer araçlarını, ardından 19 resmî sistemi tek tek göstereceğim.",
      note:"her adımda yalnızca anlattığım bölüm aydınlık kalacak. diğer her şey kararacak.",
      points:["ileri ve geri tuşlarıyla kendi hızında ilerle.","istediğin an alttaki “eğitimi atla” düğmesine dokun.","rehberi daha sonra üst menüdeki “rehber” bölümünden yeniden açabilirsin."] },
    { page:"home", selector:"#coach-brand", scroll:false, kicker:"01 / MORTALLEAGUE", type:"MARKA", title:"burası mortaleague'in kimliği.",
      description:"bu arma ve başlık seni her zaman ana merkeze götürür. hangi bölümde olursan ol buradan başlangıca dönebilirsin." },
    { page:"home", selector:() => window.innerWidth <= 700 ? "#nav-toggle" : "#main-navigation", scroll:false, kicker:"02 / ANA MENÜ", type:"GEZİNME",
      title:"bütün bölümler tek menüde.", description:"üst menü, mortaleague'in ana yolları. telefonda menü tuşuna dokunarak açılır; bilgisayarda seçenekler doğrudan görünür.",
      note:"bir sonraki adımda menüdeki her seçeneği ayrı ayrı göstereceğim." },
    { page:"home", selector:'#main-navigation [data-page="home"]', menu:true, scroll:false, kicker:"03 / MERKEZ", type:"MENÜ TUŞU",
      title:"merkez seni ana sayfaya döndürür.", description:"maç merkezini, kulüp özetini ve ana duyuruları görmek için bu seçeneği kullanırsın." },
    { page:"home", selector:"#coach-guide-nav", menu:true, scroll:false, kicker:"04 / REHBER", type:"MENÜ TUŞU",
      title:"rehberi istediğin zaman yeniden aç.", description:"ilk giriş eğitimini atlarsan veya tekrar görmek istersen buraya dokun. mbappé bütün adımları baştan anlatır." },
    { page:"home", selector:'#main-navigation [data-page="systems"]', menu:true, scroll:false, kicker:"05 / ARENA", type:"MENÜ TUŞU",
      title:"arena, 19 sistemin tamamına açılır.", description:"ekonomiden sözleşmelere, transferden sadakat bonusuna kadar tüm resmî kurallar bu bölümde bulunur." },
    { page:"home", selector:'#main-navigation a[href="#league-economy"]', menu:true, scroll:false, kicker:"06 / EKONOMİ", type:"MENÜ TUŞU",
      title:"ekonomi bölümüne tek dokunuşla in.", description:"lig geliri, galibiyet ödülü ve sponsorluk gibi önemli ekonomik özetleri burada görürsün." },
    { page:"home", selector:"#coach-header-rulebook", when:() => window.innerWidth > 700, kicker:"07 / RULEBOOK", type:"HIZLI ERİŞİM",
      title:"kural kitabına kestirme yol.", description:"bu düğme seni doğrudan 19 sistemlik resmî arşive götürür." },
    { page:"home", selector:"#coach-discover", kicker:"08 / LİGİ KEŞFET", type:"ANA EYLEM",
      title:"ligin bütün sistemlerini buradan keşfet.", description:"bu ana düğme seni stadyum arşivine götürür. her tribün ayrı bir resmî sistemi temsil eder." },
    { page:"home", selector:"#league-tour-open", kicker:"09 / OYUNCU OLARAK BAŞLA", type:"ANA EYLEM",
      title:"oyuncu yolculuğuna buradan başlarsın.", description:"bu düğme ilk giriş eğitimini yeniden açar. kulüp bulma, sözleşme, maç katkısı ve kariyer düzenini sırayla öğrenebilirsin." },
    { page:"home", selector:"#coach-match-center", kicker:"10 / MATCH CENTER", type:"MAÇ MERKEZİ",
      title:"maç merkezi bir örnek karşılaşma gösterir.", description:"buradaki skor ve dakika görsel örnektir, canlı maç verisi değildir. saha animasyonu taktik akışını gösterir." },
    { page:"home", selector:"#coach-winner-platform", kicker:"11 / WINNER", type:"PLATFORM",
      title:"maç simülasyonları winner'da yürür.", description:"mortaleague karşılaşmalarının sportif tarafı winner üzerinden simüle edilir. sonuçlar ligdeki ilgili kurallara göre işlenir." },
    { page:"home", selector:"#coach-instagram-platform", kicker:"12 / INSTAGRAM", type:"PLATFORM",
      title:"oyuncu kimliğin instagram'da yaşar.", description:"oyuncu profili, kariyer paylaşımları ve kulüp hikâyesi instagram topluluğunda şekillenir." },
    { page:"home", selector:"#coach-economy-heading", kicker:"13 / EKONOMİ MOTORU", type:"BÖLÜM",
      title:"saha dışındaki kararlar da önemlidir.", description:"ekonomik özetler, lig içindeki gelir mantığını hızlıca anlaman için hazırlanmıştır. ayrıntılı ve bağlayıcı kurallar ilgili sistem kartında yer alır." },
    { page:"home", selector:"#coach-economy-rank", kicker:"14 / SIRALAMA GELİRİ", type:"EKONOMİ KARTI",
      title:"lig sıralaması gelirini belirler.", description:"bu kart birinci sıra için gösterilen örnek ödülü anlatır. diğer sıraların tutarları yayın geliri sistemi kartında yer alır.",
      note:"tam tutar tablosu: arena → 01 / yayın geliri sistemi." },
    { page:"home", selector:"#coach-economy-match", kicker:"15 / MAÇ ÖDÜLÜ", type:"EKONOMİ KARTI",
      title:"galibiyet ve beraberlik gelir getirir.", description:"MortaLeague A maçlarının galibiyet ve beraberlik tutarları yayın geliri sistemi içinde açıklanır.",
      note:"tam tutar tablosu: arena → 01 / yayın geliri sistemi." },
    { page:"home", selector:"#coach-economy-sponsor", kicker:"16 / SPONSOR AĞI", type:"EKONOMİ KARTI",
      title:"sponsorluk kulüp ekonomisini destekler.", description:"sırt, göğüs ve stadyum sponsorlukları farklı sözleşme ve başarı bonuslarına sahiptir.",
      note:"bütün sponsorluk sınırları ve bonusları: arena → 08 / sponsorluk sistemi." },
    { page:"systems", selector:"#systems-title", kicker:"17 / THE MORTA ARENA", type:"19 SİSTEM",
      title:"şimdi stadyumun içine giriyoruz.", description:"karşında 19 ayrı tribün var. her tribün farklı bir sistemi açar. birazdan her birini ayrı ayrı inceleyeceğiz." },
    { page:"systems", selector:"#system-search", kicker:"18 / SİSTEM ARAMASI", type:"ARAMA",
      title:"aradığın kuralı anında bul.", description:"transfer, maaş, sponsor veya başka bir kelime yaz. arama, 19 sistemin başlıklarını ve açıklamalarını birlikte tarar." },
    { page:"systems", selector:"#systems-grid .system-detail-button", targetParent:".system-card", kicker:"19 / DETAYLARI AÇ", type:"SİSTEM TUŞU",
      title:"her tribünün kendi detay penceresi var.", description:"kartın altındaki tribünü aç düğmesi; o sistemin açıklamasını, amacını ve tüm kural maddelerini gösterir." }
  ];

  const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
  const isMobile = () => window.matchMedia ? window.matchMedia("(max-width: 700px)").matches : window.innerWidth <= 700;

  function buildSteps() {
    const systems = Array.isArray(window.MortaLeagueGuideSystems) ? window.MortaLeagueGuideSystems : [];
    const systemSteps = systems.map((system, index) => ({
      page:"systems",
      selector:'#systems-grid [data-system-index="' + index + '"]',
      scroll:true,
      kicker:"SİSTEM " + String(index + 1).padStart(2,"0") + " / " + String(systems.length).padStart(2,"0"),
      type:"RESMÎ SİSTEM",
      title:system.title,
      description:system.intro || system.short,
      note:system.purpose || "",
      points:Array.isArray(system.items) ? system.items : []
    }));
    return baseSteps.filter(step => !step.when || step.when()).concat(systemSteps, [{
      page:"systems", selector:null, kicker:"SON / MORTALLEAGUE", type:"EĞİTİM TAMAMLANDI",
      title:"artık oyunun bütün yollarını biliyorsun.",
      description:"menüyü, maç merkezini, ekonomiyi ve 19 resmî sistemi tanıdın. şimdi kendi kulübünü kurabilir, kuralları inceleyebilir ve futbol hikâyeni başlatabilirsin.",
      note:"rehbere tekrar ihtiyaç duyarsan üst menüdeki rehber düğmesi seni buraya getirir."
    }]);
  }

  function setMenu(open) {
    if (!header || !navToggle) return;
    header.classList.toggle("menu-open", Boolean(open));
    navToggle.setAttribute("aria-expanded", String(Boolean(open)));
    navToggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  }

  function setInert(active) {
    inertNodes.forEach(node => { node.inert = Boolean(active); });
    document.body.classList.toggle("coach-tour-active", Boolean(active));
  }

  function setText(node, value) {
    if (node) node.textContent = value || "";
  }

  function getTarget(step) {
    if (!step || !step.selector) return null;
    const selector = typeof step.selector === "function" ? step.selector() : step.selector;
    let target = document.querySelector(selector);
    if (target && step.targetParent) target = target.closest(step.targetParent) || target;
    return target;
  }

  function updateSpotlight(target) {
    if (!target || !target.getClientRects().length) {
      spotlight.hidden = true;
      backdrop.classList.add("is-intro");
      backdrop.classList.remove("coach-card-top");
      return;
    }
    const rect = target.getBoundingClientRect();
    const pad = target.matches(".stadium-system-card, .economy-card") ? 8 : 9;
    const left = Math.max(7, rect.left - pad);
    const top = Math.max(7, rect.top - pad);
    const right = Math.min(window.innerWidth - 7, rect.right + pad);
    const bottom = Math.min(window.innerHeight - 7, rect.bottom + pad);
    spotlight.style.left = left + "px";
    spotlight.style.top = top + "px";
    spotlight.style.width = Math.max(20, right - left) + "px";
    spotlight.style.height = Math.max(20, bottom - top) + "px";
    spotlight.style.borderRadius = target.matches(".stadium-system-card, .economy-card") ? "13px" : "12px";
    spotlight.hidden = false;
    backdrop.classList.remove("is-intro");
    backdrop.classList.toggle("coach-card-top", rect.top + rect.height / 2 > window.innerHeight * (isMobile() ? .56 : .66));
  }

  async function prepareContext(step) {
    const pageName = step.page || "home";
    const activePage = document.querySelector(".page.active") && document.querySelector(".page.active").id;
    if (pageName === "systems" && activePage !== "page-systems") {
      if (window.mortaLeagueShowPage) window.mortaLeagueShowPage("systems", false);
      await nextFrame();
    } else if (pageName === "home" && activePage !== "page-home") {
      if (window.mortaLeagueShowPage) window.mortaLeagueShowPage("home", false);
      await nextFrame();
    }
    if (step.menu && isMobile()) {
      setMenu(true);
      await nextFrame();
    } else if (!step.menu) {
      setMenu(false);
    }
  }

  async function renderStep(index) {
    current = Math.max(0, Math.min(steps.length - 1, index));
    const step = steps[current];
    await prepareContext(step);

    setText(kickerNode, step.kicker);
    setText(typeNode, step.type);
    setText(titleNode, step.title);
    setText(descriptionNode, step.description);
    setText(noteNode, step.note);
    noteNode.hidden = !step.note;

    const points = Array.isArray(step.points) ? step.points : [];
    if (points.length) {
      pointsNode.replaceChildren(...points.map(point => {
        const item = document.createElement("li");
        item.textContent = point;
        return item;
      }));
      pointsNode.hidden = false;
    } else {
      pointsNode.replaceChildren();
      pointsNode.hidden = true;
    }

    setText(countNode, String(current + 1).padStart(2,"0") + " / " + String(steps.length).padStart(2,"0"));
    progressNode.style.width = (((current + 1) / steps.length) * 100) + "%";
    previousButton.disabled = current === 0;
    nextButton.innerHTML = current === steps.length - 1 ? "TAMAMLA <span>✓</span>" : "DEVAM ET <span>↗</span>";

    let target = getTarget(step);
    if (target && !target.getClientRects().length) target = null;
    if (target && step.scroll !== false) {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block:"center", inline:"nearest" });
      await new Promise(resolve => window.setTimeout(resolve, reduceMotion ? 0 : 250));
      await nextFrame();
    }
    updateSpotlight(target);
  }

  function markCompleted() {
    try { localStorage.setItem(STORAGE_KEY, "1"); } catch (_) {}
  }

  function openTour() {
    if (!backdrop.hidden) return;
    previousFocus = document.activeElement;
    steps = buildSteps();
    if (!steps.length) return;
    current = 0;
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setInert(true);
    setMenu(false);
    backdrop.hidden = false;
    backdrop.classList.add("is-intro");
    spotlight.hidden = true;
    renderStep(0).then(() => nextButton.focus({ preventScroll:true }));
  }

  function closeTour(completed) {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    spotlight.hidden = true;
    backdrop.classList.remove("coach-card-top","is-intro");
    setMenu(false);
    setInert(false);
    document.body.style.overflow = previousOverflow;
    if (completed) markCompleted();
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus({ preventScroll:true });
  }

  function nextStep() {
    if (current >= steps.length - 1) { closeTour(true); return; }
    renderStep(current + 1);
  }
  function previousStep() { if (current > 0) renderStep(current - 1); }

  guideButton && guideButton.addEventListener("click", event => { event.preventDefault(); openTour(); });
  playerButton && playerButton.addEventListener("click", event => { event.preventDefault(); openTour(); });
  previousButton.addEventListener("click", previousStep);
  nextButton.addEventListener("click", nextStep);
  skipButton.addEventListener("click", () => closeTour(true));

  document.addEventListener("keydown", event => {
    if (backdrop.hidden) return;
    if (event.key === "Escape") { event.preventDefault(); closeTour(true); return; }
    if (event.key === "ArrowRight") { event.preventDefault(); nextStep(); return; }
    if (event.key === "ArrowLeft") { event.preventDefault(); previousStep(); return; }
    if (event.key === "Tab") {
      const focusable = [skipButton, previousButton, nextButton].filter(node => !node.disabled && node.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener("resize", () => {
    if (!backdrop.hidden) updateSpotlight(getTarget(steps[current]));
  }, { passive:true });

  function scheduleFirstVisit() {
    let completed = false;
    try { completed = localStorage.getItem(STORAGE_KEY) === "1"; } catch (_) {}
    if (completed) return;
    window.setTimeout(() => {
      if (consentBanner && !consentBanner.hidden) {
        autoObserver = new MutationObserver(() => {
          if (consentBanner.hidden) {
            autoObserver.disconnect();
            window.setTimeout(openTour, 550);
          }
        });
        autoObserver.observe(consentBanner, { attributes:true, attributeFilter:["hidden"] });
        return;
      }
      openTour();
    }, 900);
  }

  scheduleFirstVisit();
})();