/* MortaLeague Academy: four clear onboarding steps, no autoplay or polling. */
(() => {
  "use strict";

  const steps = [
    {
      kicker: "01 / PLAYER IDENTITY",
      title: "oyuncu profilini hazırla",
      description: "temsil edeceğin futbolcu için instagram hesabını hazırla. kullanıcı adını, profil fotoğrafını ve bio bölümünü düzenle. bu hesap mortaleague içindeki oyuncu kimliğin olacak.",
      points: [
        "oyuncu adına uygun bir profil oluştur.",
        "bio bölümüne mortaleague kimliğini ekle.",
        "kariyer paylaşımlarında #MortaLeague kullan."
      ]
    },
    {
      kicker: "02 / FIND YOUR CLUB",
      title: "sana uygun kulüple görüş",
      description: "kulüplerin duyurularını ve kadro ihtiyaçlarını takip et. yönetim hesabına instagram dm üzerinden ulaş, kendini tanıt ve gelen teklifi değerlendir.",
      points: [
        "kulüp duyurularını ve kadro ihtiyaçlarını incele.",
        "maaş, rol ve transfer şartlarını konuş.",
        "iki taraf anlaşmadan transfer tamamlanmış sayılmaz."
      ]
    },
    {
      kicker: "03 / CONTRACT & RIGHTS",
      title: "sözleşmeni netleştir",
      description: "gol, asist ve antrenman gibi yükümlülükleri kulübünle kararlaştır. maaşın güncel oyuncu değerinden düşük olamaz ve 5 katını aşamaz. sözleşmede bonus ödemesi yoktur.",
      points: [
        "maaş aralığı: güncel oyuncu değeri ile 5 katı.",
        "bonservisli transferde en az 1 yıllık sözleşme gerekir.",
        "kulüp sözleşmeyi ihlal ederse şikâyet hakkın bulunur."
      ]
    },
    {
      kicker: "04 / MATCHDAY & CONTRIBUTIONS",
      title: "maçını takip et, katkını kaydet",
      description: "karşılaşmalar winner uygulamasında lig yöneticileri tarafından simüle edilir. kulübün antrenman paylaşımında adın yer alırsa oyuncu değerine 100.000€ eklenir.",
      points: [
        "maç sonuçlarını ve lig duyurularını takip et.",
        "takımın toplam golü doğrudan senin gol sayın değildir.",
        "antrenman paylaşımında adın varsa +100.000€ değer katkısı alırsın."
      ]
    }
  ];

  const tabs = [...document.querySelectorAll("[data-academy-step]")];
  const count = document.getElementById("academy-step-count");
  const progress = document.getElementById("academy-progress-fill");
  const kicker = document.getElementById("academy-step-kicker");
  const title = document.getElementById("academy-step-title");
  const description = document.getElementById("academy-step-description");
  const points = document.getElementById("academy-step-points");
  const previous = document.getElementById("academy-step-prev");
  const next = document.getElementById("academy-step-next");
  const fullTour = document.getElementById("academy-open-tour");
  const existingTour = document.getElementById("league-tour-open");
  if (!tabs.length || !count || !progress || !kicker || !title || !description || !points || !previous || !next) return;

  let current = 0;
  let reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  function render(index, focusTab = false) {
    current = Math.max(0, Math.min(steps.length - 1, index));
    const step = steps[current];
    count.textContent = String(current + 1).padStart(2, "0") + " / " + String(steps.length).padStart(2, "0");
    progress.style.width = ((current + 1) / steps.length * 100) + "%";
    kicker.textContent = step.kicker;
    title.textContent = step.title;
    description.textContent = step.description;
    points.replaceChildren(...step.points.map(line => {
      const item = document.createElement("li");
      item.textContent = line;
      return item;
    }));

    tabs.forEach((tab, index) => {
      const active = index === current;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (focusTab && active) tab.focus({ preventScroll: true });
    });

    previous.disabled = current === 0;
    next.innerHTML = current === steps.length - 1
      ? "REHBERİ YENİDEN BAŞLAT <span>↺</span>"
      : "SONRAKİ ADIM <span>↗</span>";

    const panel = document.getElementById("academy-step-panel");
    if (panel && !reduceMotion) {
      panel.classList.remove("academy-step-enter");
      void panel.offsetWidth;
      panel.classList.add("academy-step-enter");
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => render(Number(tab.dataset.academyStep)));
    tab.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "Home") render(0, true);
      else if (event.key === "End") render(steps.length - 1, true);
      else render((current + (event.key === "ArrowRight" ? 1 : -1) + steps.length) % steps.length, true);
    });
  });

  previous.addEventListener("click", () => render(current - 1));
  next.addEventListener("click", () => render(current === steps.length - 1 ? 0 : current + 1));
  fullTour?.addEventListener("click", () => existingTour?.click());
  render(0);
})();