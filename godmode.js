/* MortaLeague King Thor interactions: no fake backend, all shortcuts open real rulebook entries. */
(() => {
  "use strict";

  const root = document.documentElement;
  const header = document.querySelector(".king-header");
  const nav = document.getElementById("main-navigation");
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  // Anchor navigation also switches back to the home page when needed.
  nav?.addEventListener("click", event => {
    const anchor = event.target.closest(".nav-anchor");
    if (!anchor) return;
    event.preventDefault();
    header?.classList.remove("menu-open");
    document.getElementById("nav-toggle")?.setAttribute("aria-expanded", "false");
    const targetId = anchor.getAttribute("href")?.slice(1);
    const home = document.getElementById("page-home");
    const showHome = () => {
      history.replaceState({ page: "home" }, "", "#home");
      document.getElementById(targetId)?.scrollIntoView({ behavior: reducedMotion || document.body.classList.contains("ml-fc-guide-open") ? "auto" : "smooth", block: "start" });
      history.replaceState({ page: "home" }, "", "#" + targetId);
    };
    if (!home?.classList.contains("active")) {
      document.querySelector('[data-page="home"]')?.click();
      window.setTimeout(showHome, 100);
    } else {
      showHome();
    }
  });

  // Feature cards route into the existing searchable archive and open its real detail dialog.
  function openRule(index) {
    if (!Number.isInteger(index) || index < 0) return;
    const pageButton = document.querySelector('[data-page="systems"]');
    if (!pageButton) return;

    const search = document.getElementById("system-search");
    if (search?.value) {
      search.value = "";
      search.dispatchEvent(new Event("input", { bubbles: true }));
    }

    pageButton.click();
    let attempts = 0;
    const openWhenReady = () => {
      const detailButton = document.querySelector('#systems-grid [data-system-detail="' + index + '"]');
      if (detailButton) {
        detailButton.click();
        return;
      }
      if (attempts++ < 12) requestAnimationFrame(openWhenReady);
    };
    requestAnimationFrame(() => requestAnimationFrame(openWhenReady));
  }

  document.addEventListener("click", event => {
    const ruleCard = event.target.closest("[data-open-system]");
    if (ruleCard) {
      event.preventDefault();
      openRule(Number(ruleCard.dataset.openSystem));
    }
    if (event.target.closest("#league-tour-open-secondary")) {
      document.getElementById("league-tour-open")?.click();
    }
  });

  // Reveal once, then unobserve: no permanent scroll handler or polling loop.
  const revealTargets = [...document.querySelectorAll("#page-home [data-reveal]")];
  if (!reducedMotion && "IntersectionObserver" in window && revealTargets.length) {
    root.dataset.revealReady = "true";
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealTargets.forEach((element, index) => {
      element.style.transitionDelay = Math.min(index % 4, 3) * 75 + "ms";
      observer.observe(element);
    });
  } else {
    revealTargets.forEach(element => element.classList.add("is-visible"));
  }

  // Pause the tactical pitch whenever it is off-screen or the tab is backgrounded.
  const matchPanel = document.querySelector(".king-match-panel");
  const pitch = document.querySelector(".king-match-panel .pitch-route svg");
  let pitchIsVisible = true;

  const syncPitchMotion = () => {
    const shouldPause = reducedMotion || document.hidden || !pitchIsVisible;
    matchPanel?.classList.toggle("motion-paused", shouldPause);
    if (!pitch) return;
    try {
      if (shouldPause) pitch.pauseAnimations?.();
      else pitch.unpauseAnimations?.();
    } catch (_) {}
  };

  if (matchPanel && "IntersectionObserver" in window) {
    const pitchVisibilityObserver = new IntersectionObserver(entries => {
      pitchIsVisible = Boolean(entries[0]?.isIntersecting);
      syncPitchMotion();
    }, { threshold: 0.05 });
    pitchVisibilityObserver.observe(matchPanel);
  }

  document.addEventListener("visibilitychange", syncPitchMotion);
  syncPitchMotion();

  // Avoid accidental jumps caused by empty anchors in the new editorial layout.
  document.querySelectorAll('.king-home a[href="#"]').forEach(anchor => {
    anchor.addEventListener("click", event => event.preventDefault());
  });
})();