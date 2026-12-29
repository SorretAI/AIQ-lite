(() => {
  const all = window.MYTAKE_STRINGS || {};
  const lang = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  const strings = all[lang] || all.en || {};
  document.documentElement.lang = lang;
  for (const element of document.querySelectorAll("[data-string]")) {
    const key = element.getAttribute("data-string");
    if (strings[key]) element.textContent = strings[key];
  }
})();
