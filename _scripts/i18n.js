(() => {
  const SUPPORTED = ["es", "en"];
  const DEFAULT_LANG = "es";
  const STORAGE_KEY = "portfolio_lang";

  const state = {
    lang: DEFAULT_LANG,
    dict: {},
    listeners: new Set(),
  };

  function getInitialLang() {
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED.includes(urlLang)) return urlLang;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || "").slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : DEFAULT_LANG;
  }

  function resolveKey(obj, path) {
    return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
  }

  function t(key, fallback = "") {
    const val = resolveKey(state.dict, key);
    return val ?? (fallback || key);
  }

  function applyToDOM() {
    document.documentElement.lang = state.lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const val = t(el.dataset.i18nHtml);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const val = t(el.dataset.i18nPlaceholder);
      if (val) el.placeholder = val;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const val = t(el.dataset.i18nAria);
      if (val) el.setAttribute("aria-label", val);
    });

    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      const active = btn.dataset.langSwitch === state.lang;
      btn.setAttribute("aria-pressed", String(active));
      btn.classList.toggle("is-active", active);
    });
  }

  async function setLang(lang, { updateUrl = false } = {}) {
    const target = SUPPORTED.includes(lang) ? lang : DEFAULT_LANG;
    const res = await fetch(`./_locales/${target}.json`);
    state.dict = await res.json();
    state.lang = target;
    localStorage.setItem(STORAGE_KEY, target);

    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", target);
      history.replaceState({}, "", url);
    }

    applyToDOM();

    if (window.Alpine?.store) {
      window.Alpine.store("i18n", { lang: state.lang, t });
    }
    window.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang: state.lang, t } }));
    state.listeners.forEach((fn) => fn(state.lang, t));
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lang-switch]");
    if (btn) setLang(btn.dataset.langSwitch, { updateUrl: true });
  });

  window.i18n = {
    t,
    getLang: () => state.lang,
    setLang,
    onChange: (fn) => state.listeners.add(fn),
  };

  document.addEventListener("DOMContentLoaded", () => {
    if (window.Alpine?.store) {
      window.Alpine.store("i18n", { lang: DEFAULT_LANG, t });
    }
    setLang(getInitialLang());
  });
})();