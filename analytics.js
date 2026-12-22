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
  let tagState = "idle";
  let pageViewQueued = false;

  function gtag() {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(arguments);
  }

  function sendPageView() {
    if (!allowed || pageViewQueued) return;
    pageViewQueued = true;
    const pageLocation = location.origin + location.pathname;
    gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: pageLocation,
      page_referrer: "",
      send_page_view: false
    });
    gtag("event", "page_view", {
      send_to: measurementId,
      page_location: pageLocation,
      page_referrer: ""
    });
  }

  function startAnalytics() {
    if (tagState === "loaded") {
      sendPageView();
      status.textContent = "此瀏覽器已載入 Google Analytics。";
      return;
    }
    status.textContent = "正在載入 Google Analytics…";
    if (tagState === "loading") return;
    if (tagState === "idle") {
      gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied"
      });
      gtag("js", new Date());
    }
    tagState = "loading";
    const tag = document.createElement("script");
    tag.async = true;
    tag.referrerPolicy = "no-referrer";
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    tag.addEventListener("load", () => {
      tagState = "loaded";
      if (allowed) startAnalytics();
    });
    tag.addEventListener("error", () => {
      tag.remove();
      tagState = "failed";
      if (allowed) status.textContent = "無法載入 Google Analytics。請檢查網絡或內容封鎖設定，再關閉並重新允許分析功能。";
    });
    document.head.append(tag);
  }

  function applyPreference() {
    window[disableKey] = !allowed;
    toggle.textContent = allowed ? "關閉 Google Analytics" : "允許 Google Analytics";
    if (allowed) startAnalytics();
    else status.textContent = "分析功能已關閉。";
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
