// assets/js/articles.js
import { loadOverrides } from "./merge.js";
import { localized, t } from "./language.js";

export async function loadArticlesOverrides() {
  const container = document.getElementById("articles-container");
  if (!container) return;
  const overrides = await loadOverrides("articles");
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
  newItems.forEach(ov => container.appendChild(renderNewArticle(ov)));
  window.lucide?.createIcons();
  window.AOS?.refresh();
}

export async function loadHomeArticlesOverrides() {
  const container = document.getElementById("home-articles");
  if (!container) return;
  const overrides = await loadOverrides("articles");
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
  const excerpt = localized(ov.excerpt);
  const cat = localized(ov.category);
  const h3 = card.querySelector("h3");
  if (h3 && title) h3.textContent = title;
  const p = card.querySelector("p");
  if (p && excerpt) p.textContent = excerpt;
  const span = card.querySelector("span");
  if (span && cat) span.textContent = cat;
  if (ov.imageUrl) {
    const imgBox = card.querySelector(".h-48");
    if (imgBox) imgBox.outerHTML = `<img src="${ov.imageUrl}" alt="${escapeAttr(title)}" loading="lazy" class="w-full h-48 object-cover">`;
  }
}

function renderNewArticle(ov) {
  const title = localized(ov.title);
  const excerpt = localized(ov.excerpt);
  const cat = localized(ov.category);
  const div = document.createElement("article");
  div.className = "card overflow-hidden flex flex-col";
  div.dataset.htmlId = ov.htmlId;
  div.dataset.aos = "fade-up";
  div.innerHTML = `
    ${ov.imageUrl ? `<img src="${ov.imageUrl}" alt="${escapeAttr(title)}" loading="lazy" class="w-full h-48 object-cover">` : `<div class="w-full h-48 bg-[#800020]/5"></div>`}
    <div class="p-6 flex flex-col flex-1">
      ${cat ? `<span class="bg-[#800020]/10 text-[#800020] font-semibold px-2 py-0.5 rounded text-xs self-start mb-2">${escapeHtml(cat)}</span>` : ""}
      <h3 class="font-bold text-lg mb-2">${escapeHtml(title)}</h3>
      <p class="text-sm text-[#78716C] flex-1">${escapeHtml(excerpt)}</p>
    </div>
  `;
  return div;
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function escapeAttr(s = "") { return escapeHtml(s); }