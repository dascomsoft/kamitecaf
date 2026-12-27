// assets/js/partners.js
import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export async function loadPartners(containerId) {
  const mount = document.getElementById(containerId);
  if (!mount) return;
  try {
    const snap = await getDocs(collection(db, "partners"));
    if (snap.empty) return;
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .filter(x => x.status === "published")
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    mount.innerHTML = items.map(x => `
      <div class="card p-6 flex items-center justify-center min-h-[140px]" data-aos="fade-up">
        ${x.imageUrl
          ? `<img src="${x.imageUrl}" alt="${escapeHtml(x.name)}" class="max-h-16 object-contain">`
          : `<span class="font-editorial text-xl font-bold text-[#800020] text-center">${escapeHtml(x.name)}</span>`}
      </div>
    `).join("");
  } catch (e) { console.warn("[partners] load error:", e); }
}
function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }