const LOCALES = {
  es: "./_locales/es.json",
  en: "./_locales/en.json",
};

async function setLang(lang, { updateUrl = false } = {}) {
  const target = SUPPORTED.includes(lang) ? lang : DEFAULT_LANG;
  const urlPath = LOCALES[target];

  if (!urlPath) {
    throw new Error(`[i18n] Ruta no definida para el idioma: "${target}"`);
  }

  const res = await fetch(urlPath, { cache: "no-cache" });
  if (!res.ok) {
    throw new Error(`[i18n] Error HTTP ${res.status} al cargar ${urlPath}`);
  }

  const dict = await res.json();
  state.dict = dict;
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