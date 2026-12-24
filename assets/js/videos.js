// assets/js/videos.js
import { loadOverrides } from "./merge.js";
import { localized } from "./language.js";

export function extractYouTubeId(url) {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

export async function loadVideosOverrides() {
  const container = document.getElementById("videos-container");
  if (!container) return;
  const overrides = await loadOverrides("videos");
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
  newItems.forEach(ov => container.appendChild(renderNewVideo(ov)));
  window.lucide?.createIcons();
  window.AOS?.refresh();
}

function applyOverride(card, ov) {
  const title = localized(ov.title);
  const h3 = card.querySelector("h3");
  if (h3 && title) h3.textContent = title;
  const iframe = card.querySelector("iframe");
  const id = extractYouTubeId(ov.youtubeUrl);
  if (iframe && id) iframe.src = `https://www.youtube.com/embed/${id}`;
}

function renderNewVideo(ov) {
  const title = localized(ov.title);
  const id = extractYouTubeId(ov.youtubeUrl);
  if (!id) return document.createElement("div");
  const div = document.createElement("article");
  div.className = "card overflow-hidden";
  div.dataset.htmlId = ov.htmlId;
  div.dataset.aos = "fade-up";
  div.innerHTML = `
    <div class="video-wrapper">
      <iframe src="https://www.youtube.com/embed/${id}" title="${escapeAttr(title)}" allowfullscreen loading="lazy"></iframe>
    </div>
    <div class="p-5"><h3 class="font-bold text-lg text-[#171717]">${escapeHtml(title)}</h3></div>
  `;
  return div;
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function escapeAttr(s = "") { return escapeHtml(s); }