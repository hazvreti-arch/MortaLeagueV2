(() => {
  "use strict";
  if (!("serviceWorker" in navigator) || location.protocol !== "https:") return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js?v=performance-20270102", {
      scope: "/",
      updateViaCache: "none"
    }).catch(error => {
      console.warn("MortaLeague çevrimdışı desteği başlatılamadı:", error);
    });
  }, { once: true });
})();
