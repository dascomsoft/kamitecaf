// assets/js/services.js
import { loadOverrides } from "./merge.js";
import { localized, t } from "./language.js";

export async function loadServicesOverrides() {
  const container = document.getElementById("services-container");
  if (!container) return;
  const overrides = await loadOverrides("services");
  if (overrides.size === 0) return;
  const htmlCards = [...container.querySelectorAll("[data-html-id]")];
  htmlCards.forEach(card => {
    const htmlId = card.dataset.htmlId;
    const ov = overrides.get(htmlId);
    if (!ov) return;
    if (ov.status === "deleted") { card.remove(); return; }
    applyOverride(card, ov);
  });
  const existingIds = new Set(htmlCards.map(c => c.dataset.htmlId));
  const newItems = [...overrides.values()].filter(ov => ov.status !== "deleted" && !existingIds.has(ov.htmlId));
  newItems.sort((a, b) => (a.order || 0) - (b.order || 0));
  newItems.forEach(ov => container.appendChild(renderNewService(ov)));
  window.lucide?.createIcons();
  window.AOS?.refresh();
}

export async function loadHomeServicesOverrides() {
  const container = document.getElementById("home-services");
  if (!container) return;
  const overrides = await loadOverrides("services");
  if (overrides.size === 0) return;
  const htmlCards = [...container.querySelectorAll("[data-html-id]")];
  htmlCards.forEach(card => {
    const htmlId = card.dataset.htmlId;
    const ov = overrides.get(htmlId);
    if (!ov) return;
    if (ov.status === "deleted") { card.remove(); return; }
    applyOverride(card, ov);
  });
  window.lucide?.createIcons();
}

function applyOverride(card, ov) {
  const title = localized(ov.title);
  const desc = localized(ov.description);
  const h3 = card.querySelector("h3");
  if (h3 && title) h3.textContent = title;
  const p = card.querySelector("p");
  if (p && desc) p.textContent = desc;
  if (ov.icon) {
    const iconEl = card.querySelector("[data-lucide]");
    if (iconEl) iconEl.setAttribute("data-lucide", ov.icon);
  }
  if (ov.imageUrl) {
    const iconBox = card.querySelector(".w-12");
    if (iconBox) iconBox.outerHTML = `<img src="${ov.imageUrl}" alt="${escapeAttr(title)}" loading="lazy" class="w-12 h-12 rounded-lg object-cover mb-4">`;
  }
}

function renderNewService(ov) {
  const title = localized(ov.title);
  const desc = localized(ov.description);
  const div = document.createElement("article");
  div.className = "card p-6 flex flex-col";
  div.dataset.htmlId = ov.htmlId;
  div.dataset.aos = "fade-up";
  div.innerHTML = `
    <div class="w-12 h-12 rounded-lg bg-[#800020]/10 text-[#800020] flex items-center justify-center mb-4">
      <i data-lucide="${ov.icon || "file-text"}"></i>
    </div>
    <h3 class="font-bold text-lg mb-2 text-[#171717]">${escapeHtml(title)}</h3>
    <p class="text-sm text-[#78716C] flex-1">${escapeHtml(desc)}</p>
    <a href="/contact.html?service=${encodeURIComponent(ov.htmlId)}" class="btn-outline text-sm mt-5 justify-center">${t("services.contact")}</a>
  `;
  return div;
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function escapeAttr(s = "") { return escapeHtml(s); }