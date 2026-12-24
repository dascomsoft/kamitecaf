// assets/js/calendar.js
import { loadOverrides } from "./merge.js";
import { localized } from "./language.js";

export async function loadCalendarOverrides() {
  const container = document.getElementById("calendar-container");
  if (!container) return;
  const overrides = await loadOverrides("calendar");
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
  newItems.forEach(ov => container.appendChild(renderNewEvent(ov)));
  window.lucide?.createIcons();
  window.AOS?.refresh();
}

function applyOverride(card, ov) {
  const title = localized(ov.title);
  const desc = localized(ov.description);
  const h3 = card.querySelector("h3");
  if (h3 && title) h3.textContent = title;
  const p = card.querySelector("p");
  if (p && desc) p.textContent = desc;
}

function renderNewEvent(ov) {
  const title = localized(ov.title);
  const desc = localized(ov.description);
  const div = document.createElement("div");
  div.className = "card p-6 flex flex-col sm:flex-row gap-5";
  div.dataset.htmlId = ov.htmlId;
  div.dataset.aos = "fade-up";
  div.innerHTML = `
    <div class="cal-date-badge shrink-0"><div class="day">—</div><div class="month">—</div></div>
    <div class="flex-1">
      <h3 class="font-bold text-lg mb-1">${escapeHtml(title)}</h3>
      <p class="text-sm text-[#78716C]">${escapeHtml(desc)}</p>
    </div>
  `;
  return div;
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }