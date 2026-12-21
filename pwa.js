(() => {
  "use strict";
  if (!("serviceWorker" in navigator) || location.protocol !== "https:") return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js?v=rulebook-quality-20261221", {
      scope: "/",
      updateViaCache: "none"
    }).catch(error => {
      console.warn("MortaLeague çevrimdışı desteği başlatılamadı:", error);
    });
  }, { once: true });
})();
