/* Motion and reveal controller: pauses off-screen SVG motion and avoids work in hidden tabs. */
(() => {
  const root = document.documentElement;
  const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  const reducedMotion = Boolean(motionQuery?.matches);
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const memory = Number(navigator.deviceMemory || 0);
  const cores = Number(navigator.hardwareConcurrency || 0);
  const balanced = Boolean(connection?.saveData || (memory > 0 && memory <= 4) || (cores > 0 && cores <= 4));

  root.dataset.motion = reducedMotion ? "reduced" : "full";
  root.dataset.performance = balanced ? "balanced" : "full";

  const grid = document.getElementById("systems-grid");
  if (grid) {
    if ("IntersectionObserver" in window && !reducedMotion) {
      grid.classList.add("reveal-ready");
      const revealObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      }, { rootMargin: "0px 0px 72px 0px", threshold: 0.06 });

      const observeCards = () => {
        grid.querySelectorAll(".system-card:not(.is-visible)").forEach(card => revealObserver.observe(card));
      };
      observeCards();
      new MutationObserver(observeCards).observe(grid, { childList: true });
    } else {
      grid.querySelectorAll(".system-card").forEach(card => card.classList.add("is-visible"));
    }
  }

})();
