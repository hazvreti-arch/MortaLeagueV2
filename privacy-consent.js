/* PostHog is loaded only after explicit opt-in. No click capture or session replay. */
(() => {
  "use strict";

  const key = "mortaleague-analytics-consent";
  const banner = document.getElementById("privacy-consent-banner");
  const accept = document.getElementById("privacy-consent-accept");
  const reject = document.getElementById("privacy-consent-reject");
  const status = document.getElementById("privacy-consent-status");
  const settings = document.getElementById("privacy-settings-open");
  let loading = false;

  if (!banner || !accept || !reject) return;

  const readChoice = () => {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  };
  const saveChoice = value => {
    try { localStorage.setItem(key, value); } catch (_) {}
  };
  const show = () => { banner.hidden = false; };
  const hide = () => { banner.hidden = true; };

  function loadSdk(config) {
    if (loading || window.posthog?.__SV) return;
    loading = true;

    // Official PostHog JavaScript Web SDK HTML loader.
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url get_property getSessionProperty createPersonProfile captureException opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

    window.posthog.init(config.token, {
      api_host: config.host,
      defaults: "2026-08-30",
      autocapture: false,
      capture_pageview: true,
      capture_performance: true,
      disable_session_recording: true,
      disable_surveys: true,
      disable_scroll_properties: true,
      disable_capture_url_hashes: true,
      mask_personal_data_properties: true,
      before_send: event => {
        if (!event || !event.properties) return event;
        const urlKeys = ["$current_url", "$initial_current_url", "$session_entry_url", "$referrer"];
        for (const property of urlKeys) {
          const value = event.properties[property];
          if (typeof value !== "string" || !value) continue;
          try {
            const parsed = new URL(value, window.location.origin);
            event.properties[property] = parsed.origin + parsed.pathname;
          } catch (_) {
            delete event.properties[property];
          }
        }
        return event;
      }
    });
  }

  async function enableAnalytics() {
    if (window.posthog?.__SV) {
      window.posthog.opt_in_capturing?.({ captureEventName: false });
      return;
    }
    if (loading) return;
    loading = true;
    if (status) status.textContent = "ölçüm bağlantısı hazırlanıyor";
    try {
      const response = await fetch("/api/posthog-config", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
        headers: { "Accept": "application/json" }
      });
      if (!response.ok) throw new Error("analytics configuration unavailable");
      const config = await response.json();
      if (!config || config.enabled !== true || typeof config.token !== "string" || typeof config.host !== "string") {
        throw new Error("analytics configuration incomplete");
      }
      loading = false;
      loadSdk(config);
      if (status) status.textContent = "tercihin kaydedildi";
    } catch (_) {
      loading = false;
      if (status) status.textContent = "analitik şu anda kullanılamıyor; site normal çalışmaya devam ediyor";
      show();
    }
  }

  accept.addEventListener("click", () => {
    saveChoice("accepted");
    hide();
    enableAnalytics();
  });

  reject.addEventListener("click", () => {
    saveChoice("rejected");
    if (window.posthog?.opt_out_capturing) window.posthog.opt_out_capturing();
    hide();
  });

  settings?.addEventListener("click", () => {
    const choice = readChoice();
    if (choice === "accepted" && window.posthog?.opt_out_capturing) {
      // Opening settings does not revoke consent; the user can explicitly reject.
    }
    show();
  });

  const choice = readChoice();
  if (choice === "accepted") enableAnalytics();
  else if (choice !== "rejected") show();
})();