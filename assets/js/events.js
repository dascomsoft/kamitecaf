// assets/js/events.js
import { loadOverrides } from "./merge.js";
import { localized, t } from "./language.js";

export async function loadEventsOverrides() {
  const container = document.getElementById("events-list");
  if (!container) return;
  const overrides = await loadOverrides("events");
  if (overrides.size === 0) return;
  const htmlBlocks = [...container.querySelectorAll("[data-html-id]")];
  htmlBlocks.forEach(block => {
    const htmlId = block.dataset.htmlId;
    const ov = overrides.get(htmlId);
    if (!ov) return;
    if (ov.status === "deleted") { block.remove(); return; }
    applyOverride(block, ov);
  });
  const existingIds = new Set(htmlBlocks.map(b => b.dataset.htmlId));
  const newItems = [...overrides.values()].filter(ov => ov.status !== "deleted" && !existingIds.has(ov.htmlId));
  newItems.sort((a, b) => (a.order || 0) - (b.order || 0));
  newItems.forEach(ov => container.appendChild(renderNewEvent(ov)));
  window.lucide?.createIcons();
  window.AOS?.refresh();
}

function applyOverride(block, ov) {
  const title = localized(ov.title);
  const desc = localized(ov.description);
  const h2 = block.querySelector("h2");
  if (h2 && title) h2.textContent = title;
  const p = block.querySelector("p");
  if (p && desc) p.textContent = desc;
  if (ov.imageUrl) {
    const imgBox = block.querySelector(".aspect-\\[4\\/3\\]");
    if (imgBox) imgBox.innerHTML = `<img src="${ov.imageUrl}" alt="${escapeAttr(title)}" loading="lazy" class="w-full h-full object-cover rounded-lg">`;
  }
}

function renderNewEvent(ov) {
  const title = localized(ov.title);
  const desc = localized(ov.description);
  const div = document.createElement("div");
  div.className = "grid md:grid-cols-2 gap-8 items-center";
  div.dataset.htmlId = ov.htmlId;
  div.dataset.aos = "fade-up";
  div.innerHTML = `
    <div>
      <h2 class="font-editorial text-2xl lg:text-3xl font-bold text-[#800020] uppercase mb-3">${escapeHtml(title)}</h2>
      <p class="text-sm text-[#78716C]">${escapeHtml(desc)}</p>
    </div>
    <div>
      <div class="aspect-[4/3] rounded-lg bg-[#F0EFEC] border-2 border-dashed border-[#c7c1b8] flex items-center justify-center text-[#78716C] text-sm">
        ${ov.imageUrl ? `<img src="${ov.imageUrl}" alt="${escapeAttr(title)}" class="w-full h-full object-cover rounded-lg">` : t("events.imagePlaceholder")}
      </div>
    </div>
  `;
  return div;
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function escapeAttr(s = "") { return escapeHtml(s); }