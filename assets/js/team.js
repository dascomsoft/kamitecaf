// assets/js/team.js
import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { localized } from "./language.js";

export async function loadTeam(containerId) {
  const mount = document.getElementById(containerId);
  if (!mount) return;
  try {
    const snap = await getDocs(collection(db, "team"));
    if (snap.empty) return;
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .filter(x => x.status === "published")
      .sort((a, b) => (a.order || 0) - (b.order || 0));
    mount.innerHTML = items.map(x => `
      <div class="card p-6 text-center" data-aos="fade-up">
        <div class="w-36 h-36 mx-auto rounded-full overflow-hidden bg-[#800020]/10 mb-4 border-4 border-white shadow-lg">
          ${x.imageUrl ? `<img src="${x.imageUrl}" alt="${escapeHtml(localized(x.role))}" class="w-full h-full object-cover">` : `<div class="w-full h-full flex items-center justify-center"><i data-lucide="user" class="w-12 h-12 text-[#800020]"></i></div>`}
        </div>
        <h3 class="font-editorial font-bold text-[#800020] uppercase text-base">${escapeHtml(localized(x.role))}</h3>
        ${x.name ? `<p class="text-sm text-[#78716C] mt-1">${escapeHtml(x.name)}</p>` : ""}
      </div>
    `).join("");
    window.lucide?.createIcons();
  } catch (e) { console.warn("[team] load error:", e); }
}
function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }