// assets/js/language.js
const SUPPORTED = ["fr", "it"];
const DEFAULT = "fr";
let translations = {};
let currentLang = DEFAULT;

function getStoredLang() {
  const stored = localStorage.getItem("kamite_lang");
  return SUPPORTED.includes(stored) ? stored : DEFAULT;
}

export async function initLanguage() {
  currentLang = getStoredLang();
  await loadTranslations(currentLang);
  applyLanguage(currentLang);
  return currentLang;
}

async function loadTranslations(lang) {
  const res = await fetch(`/translations/${lang}.json`);
  if (!res.ok) throw new Error(`Translations ${lang} introuvables`);
  translations = await res.json();
}

export function getLanguage() { return currentLang; }

export function t(key) {
  const parts = String(key).split(".");
  let cur = translations;
  for (const p of parts) {
    if (cur == null) return key;
    cur = cur[p];
  }
  return cur !== undefined ? cur : key;
}

export async function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) return;
  currentLang = lang;
  localStorage.setItem("kamite_lang", lang);
  await loadTranslations(lang);
  applyLanguage(lang);
  window.dispatchEvent(new CustomEvent("languagechange", { detail: { lang } }));
}

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const val = t(el.getAttribute("data-i18n"));
    if (typeof val === "string") el.textContent = val;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const val = t(el.getAttribute("data-i18n-placeholder"));
    if (typeof val === "string") el.placeholder = val;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const val = t(el.getAttribute("data-i18n-aria"));
    if (typeof val === "string") el.setAttribute("aria-label", val);
  });
  document.querySelectorAll(".lang-btn").forEach(btn => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");
  });
}

export function localized(obj) {
  if (!obj) return "";
  if (typeof obj === "string") return obj;
  return obj[currentLang] || obj[DEFAULT] || obj.fr || obj.it || "";
}