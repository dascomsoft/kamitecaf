// assets/js/admin/admin-appointments.js
import { db } from "../firebase.js";
import { collection, getDocs, updateDoc, deleteDoc, doc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { t } from "../language.js";

let allItems = [];
let currentFilter = "all";

export async function initAppointmentsAdmin() {
  const content = document.getElementById("admin-content");
  if (!content) return;

  content.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
      <div>
        <p class="text-[#78716C] text-sm">${t("admin.appointments.subtitle")}</p>
      </div>
      <div class="flex gap-2 flex-wrap">
        <button class="filter-btn active" data-filter="all">${t("admin.appointments.filterAll")}</button>
        <button class="filter-btn" data-filter="new">${t("admin.appointments.filterNew")}</button>
        <button class="filter-btn" data-filter="processed">${t("admin.appointments.filterProcessed")}</button>
      </div>
    </div>
    <div id="list-panel" class="card p-6"><p class="state-loading">${t("admin.common.loading")}</p></div>
  `;

  content.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      content.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderList();
    });
  });

  await loadList();
  window.lucide?.createIcons();
}

async function loadList() {
  const panel = document.getElementById("list-panel");
  try {
    const snap = await getDocs(collection(db, "appointments"));
    allItems = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      .sort((a, b) => {
        const da = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt || 0);
        const dbb = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt || 0);
        return dbb - da;
      });
    renderList();
  } catch (e) {
    console.error("[admin-appointments] loadList error:", e);
    panel.innerHTML = `<p class="state-error">${t("admin.common.error")} — ${escapeHtml(e.message || "")}</p>`;
  }
}

function renderList() {
  const panel = document.getElementById("list-panel");
  if (!panel) return;
  if (!allItems.length) {
    panel.innerHTML = `<p class="state-empty">${t("admin.appointments.empty")}</p>`;
    return;
  }

  let items = allItems;
  if (currentFilter === "new") items = allItems.filter(x => x.status === "new");
  if (currentFilter === "processed") items = allItems.filter(x => x.status === "processed");

  if (!items.length) {
    panel.innerHTML = `<p class="state-empty">${t("admin.appointments.empty")}</p>`;
    return;
  }

  panel.innerHTML = `
    <div class="space-y-3">
      ${items.map(item => {
        const date = item.createdAt?.toDate ? item.createdAt.toDate() : new Date(item.createdAt || 0);
        const dateStr = date.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
        const timeStr = date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
        const isNew = item.status === "new";
        return `
          <div class="flex flex-col sm:flex-row sm:items-center gap-4 p-4 border border-[#eee7e0] rounded-lg ${isNew ? "bg-[#800020]/5" : ""}">
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1 flex-wrap">
                <h3 class="font-bold text-[#171717] break-words">${escapeHtml(item.name || "")} ${escapeHtml(item.surname || "")}</h3>
                <span class="text-xs px-2 py-0.5 rounded flex-shrink-0 ${isNew ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}">${isNew ? t("admin.appointments.statusNew") : t("admin.appointments.statusProcessed")}</span>
                ${item.reference ? `<span class="text-xs font-mono text-[#78716C]">${escapeHtml(item.reference)}</span>` : ""}
              </div>
              <div class="text-sm text-[#78716C] space-y-1">
                <div>📞 ${escapeHtml(item.phone || "")}</div>
                <div>💼 ${escapeHtml(item.service || "")}${item.otherService ? ` — ${escapeHtml(item.otherService)}` : ""}</div>
                <div class="text-xs">🕐 ${dateStr} ${timeStr}</div>
              </div>
            </div>
            <div class="flex gap-2 flex-shrink-0 flex-wrap">
              ${isNew
                ? `<button class="btn-outline text-xs" data-mark="processed" data-id="${item.id}">${t("admin.appointments.markProcessed")}</button>`
                : `<button class="btn-outline text-xs" data-mark="new" data-id="${item.id}">${t("admin.appointments.markNew")}</button>`}
              <button class="text-red-700 text-xs font-bold px-3 py-2 hover:bg-red-50 rounded" data-delete="${item.id}">${t("admin.appointments.delete")}</button>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  panel.querySelectorAll("[data-mark]").forEach(b => b.addEventListener("click", () => mark(b.dataset.id, b.dataset.mark)));
  panel.querySelectorAll("[data-delete]").forEach(b => b.addEventListener("click", () => remove(b.dataset.delete)));
}

async function mark(id, newStatus) {
  try {
    await updateDoc(doc(db, "appointments", id), { status: newStatus, updatedAt: serverTimestamp() });
    allItems = allItems.map(x => x.id === id ? { ...x, status: newStatus } : x);
    renderList();
  } catch (e) {
    console.error(e);
    alert(t("admin.common.error") + " " + (e.message || ""));
  }
}

async function remove(id) {
  if (!confirm(t("admin.appointments.confirmDelete"))) return;
  try {
    await deleteDoc(doc(db, "appointments", id));
    allItems = allItems.filter(x => x.id !== id);
    renderList();
  } catch (e) {
    console.error(e);
    alert(t("admin.common.error") + " " + (e.message || ""));
  }
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }