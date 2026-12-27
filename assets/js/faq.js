// assets/js/faq.js
import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { localized } from "./language.js";

export async function loadFaq(containerId) {
  const mount = document.getElementById(containerId);
  if (!mount) return;
  try {
    const snap = await getDocs(collection(db, "faq"));
    if (snap.empty) return;
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .filter(x => x.status === "published")
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    mount.innerHTML = items.map(x => `
      <details class="card p-5" data-aos="fade-up">
        <summary class="font-bold cursor-pointer text-[#171717]">${escapeHtml(localized(x.question))}</summary>
        <p class="mt-3 text-sm text-[#78716C] leading-relaxed">${escapeHtml(localized(x.answer))}</p>
      </details>
    `).join("");
  } catch (e) { console.warn("[faq] load error:", e); }
}
function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }