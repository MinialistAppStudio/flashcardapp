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
      if (allowed) status.textContent = "已允許分析功能，但無法載入 Google Analytics。";
    });
    document.head.append(tag);
  }

  function applyPreference() {
    window[disableKey] = !allowed;
    toggle.textContent = allowed ? "關閉 Google Analytics" : "允許 Google Analytics";
    status.textContent = allowed ? "此瀏覽器已啟用分析功能。" : "分析功能已關閉。";
    if (allowed) startAnalytics();
  }

  settings.classList.remove("hidden");
  try {
    allowed = localStorage.getItem(preferenceKey) === "allowed";
  } catch {
    applyPreference();
    status.textContent = "分析功能已關閉，無法使用瀏覽器儲存空間。";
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
        status.textContent = "本頁的分析功能已關閉。如要移除已儲存的選擇，請清除此網站的瀏覽資料。";
      }
      return;
    }

    try {
      localStorage.setItem(preferenceKey, "allowed");
    } catch {
      status.textContent = "分析功能已關閉，瀏覽器無法儲存你的選擇。";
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
