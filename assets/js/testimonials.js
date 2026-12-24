// assets/js/testimonials.js
import { loadOverrides } from "./merge.js";
import { localized } from "./language.js";

export async function loadTestimonialsOverrides() {
  const container = document.getElementById("testimonials-container");
  if (!container) return;
  const overrides = await loadOverrides("testimonials");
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
  newItems.forEach(ov => container.appendChild(renderNewTestimonial(ov)));
  window.lucide?.createIcons();
  window.AOS?.refresh();
}

export async function loadHomeTestimonialsOverrides() {
  const container = document.getElementById("home-testimonials");
  if (!container) return;
  const overrides = await loadOverrides("testimonials");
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
  const msg = localized(ov.message);
  const p = card.querySelector("p");
  if (p && msg) p.textContent = msg;
  const footer = card.querySelector("footer");
  if (footer && ov.name) footer.textContent = "— " + ov.name;
}

function renderNewTestimonial(ov) {
  const msg = localized(ov.message);
  const div = document.createElement("blockquote");
  div.className = "card p-6 testimonial-quote";
  div.dataset.htmlId = ov.htmlId;
  div.dataset.aos = "fade-up";
  div.innerHTML = `
    <p class="text-[#171717] mb-4 italic">${escapeHtml(msg)}</p>
    <footer class="text-sm font-bold text-[#78716C]">— ${escapeHtml(ov.name || "")}</footer>
  `;
  return div;
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }