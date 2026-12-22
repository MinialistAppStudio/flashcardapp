(() => {
  "use strict";
  const measurementId = document.currentScript.dataset.measurementId.trim();
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return;

  const preferenceKey = `flashcardapp-analytics-${measurementId}`;
  const disableKey = `ga-disable-${measurementId}`;
  const settings = document.querySelector("#analyticsSettings");
  const toggle = document.querySelector("#analyticsToggle");
  const status = document.querySelector("#analyticsStatus");
  let allowed = false;
  let tagAdded = false;

  function startAnalytics() {
    if (tagAdded) return;
    tagAdded = true;

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    gtag("js", new Date());
    gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: "",
      send_page_view: false
    });

    const tag = document.createElement("script");
    tag.async = true;
    tag.referrerPolicy = "no-referrer";
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    tag.addEventListener("load", () => {
      if (!allowed) return;
      gtag("event", "page_view", { send_to: measurementId });
    });
    tag.addEventListener("error", () => {
      if (allowed) status.textContent = "Analytics is allowed, but Google Analytics could not load.";
    });
    document.head.append(tag);
  }

  function applyPreference() {
    window[disableKey] = !allowed;
    toggle.textContent = allowed ? "Turn off Google Analytics" : "Allow Google Analytics";
    status.textContent = allowed ? "Analytics is allowed on this browser." : "Analytics is off.";
    if (allowed) startAnalytics();
  }

  settings.classList.remove("hidden");
  try {
    allowed = localStorage.getItem(preferenceKey) === "allowed";
  } catch {
    applyPreference();
    status.textContent = "Analytics is off. Browser storage is unavailable.";
    toggle.disabled = true;
    return;
  }
  applyPreference();

  toggle.addEventListener("click", () => {
    if (allowed) {
      allowed = false;
      applyPreference();
      try {
        localStorage.removeItem(preferenceKey);
      } catch {
        status.textContent = "Analytics is off on this page. Clear this site's browser data to remove the saved choice.";
      }
      return;
    }

    try {
      localStorage.setItem(preferenceKey, "allowed");
    } catch {
      status.textContent = "Analytics is off. The browser could not save your choice.";
      return;
    }
    allowed = true;
    applyPreference();
  });

  window.addEventListener("storage", (event) => {
    if (allowed && event.storageArea === localStorage &&
        (event.key === preferenceKey || event.key === null) && event.newValue !== "allowed") {
      allowed = false;
      applyPreference();
    }
  });
})();
