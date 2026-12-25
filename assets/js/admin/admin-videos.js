// assets/js/admin/admin-videos.js
import { db } from "../firebase.js";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, getDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { t } from "../language.js";
import { extractYouTubeId } from "../videos.js";

let editingId = null;

export async function initVideosAdmin() {
  const content = document.getElementById("admin-content");
  content.innerHTML = `
    <div class="flex justify-between items-center mb-6">
      <p class="text-[#78716C] text-sm">Gestion des vidéos YouTube.</p>
      <button id="add-btn" class="btn-primary text-sm"><i data-lucide="plus"></i> ${t("admin.common.add")}</button>
    </div>
    <div id="form-panel" class="card p-6 mb-6 hidden"></div>
    <div id="list-panel" class="card p-6"><p class="state-loading">${t("admin.common.loading")}</p></div>
  `;
  document.getElementById("add-btn").addEventListener("click", () => openForm());
  await loadList();
  window.lucide?.createIcons();
}

async function loadList() {
  const panel = document.getElementById("list-panel");
  try {
    const snap = await getDocs(collection(db, "videos"));
    if (snap.empty) {
      panel.innerHTML = `<p class="state-empty">${t("admin.common.empty")}</p>`;
      return;
    }
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));

    panel.innerHTML = `
      <div class="space-y-3">
        ${items.map(v => `
          <div class="flex flex-col sm:flex-row sm:items-center gap-4 p-4 border border-[#eee7e0] rounded-lg">
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1 flex-wrap">
                <h3 class="font-bold text-[#171717] break-words">${escapeHtml(v.title?.fr || "—")}</h3>
                <span class="text-xs px-2 py-0.5 rounded flex-shrink-0 ${v.status === "deleted" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}">${v.status === "deleted" ? "Masqué" : "Actif"}</span>
              </div>
              <p class="text-sm text-[#78716C] truncate">${escapeHtml(v.youtubeUrl || "")}</p>
            </div>
            <div class="flex gap-2 flex-shrink-0">
              <button class="btn-outline text-xs" data-edit="${v.id}">${t("admin.common.edit")}</button>
              <button class="text-red-700 text-xs font-bold px-3 py-2 hover:bg-red-50 rounded" data-delete="${v.id}">${t("admin.common.delete")}</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    panel.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => openForm(b.dataset.edit)));
    panel.querySelectorAll("[data-delete]").forEach(b => b.addEventListener("click", () => remove(b.dataset.delete)));
  } catch (e) {
    console.error("[admin-videos] loadList error:", e);
    panel.innerHTML = `<p class="state-error">${t("admin.common.error")} — ${escapeHtml(e.message || "")}</p>`;
  }
}

async function openForm(id = null) {
  editingId = id;
  const panel = document.getElementById("form-panel");
  let v = { htmlId: "", title: { fr: "", it: "" }, youtubeUrl: "", status: "published" };
  if (id) {
    const snap = await getDoc(doc(db, "videos", id));
    if (snap.exists()) v = { ...v, ...snap.data() };
  }
  panel.classList.remove("hidden");
  panel.innerHTML = `
    <h2 class="font-bold text-lg mb-4">${id ? t("admin.common.edit") : t("admin.common.add")}</h2>
    <form id="entity-form" class="space-y-4">
      <input type="hidden" name="htmlId" value="${escapeAttr(v.htmlId || "")}">
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">${t("admin.common.titleFr")}</label><input class="form-input" name="titleFr" value="${escapeAttr(v.title?.fr || "")}" required></div>
        <div><label class="form-label">${t("admin.common.titleIt")}</label><input class="form-input" name="titleIt" value="${escapeAttr(v.title?.it || "")}" required></div>
      </div>
      <div>
        <label class="form-label">${t("admin.common.youtubeUrl")}</label>
        <input class="form-input" name="youtubeUrl" value="${escapeAttr(v.youtubeUrl || "")}" placeholder="https://www.youtube.com/watch?v=..." required>
      </div>
      <div>
        <label class="form-label">${t("admin.common.status")}</label>
        <select class="form-input" name="status">
          <option value="published" ${v.status === "published" ? "selected" : ""}>${t("admin.common.published")}</option>
          <option value="deleted" ${v.status === "deleted" ? "selected" : ""}>${t("admin.common.deleted")}</option>
        </select>
      </div>
      <div class="flex gap-3 flex-wrap">
        <button type="submit" class="btn-primary text-sm">${t("admin.common.save")}</button>
        <button type="button" id="cancel-btn" class="btn-outline text-sm">${t("admin.common.cancel")}</button>
      </div>
    </form>
  `;
  document.getElementById("cancel-btn").addEventListener("click", () => { panel.classList.add("hidden"); editingId = null; });
  document.getElementById("entity-form").addEventListener("submit", save);
  window.lucide?.createIcons();
}

async function save(e) {
  e.preventDefault();
  const f = e.target;
  if (!extractYouTubeId(f.youtubeUrl.value.trim())) { alert(t("admin.common.youtubeInvalid")); return; }
  const data = {
    title: { fr: f.titleFr.value.trim(), it: f.titleIt.value.trim() },
    youtubeUrl: f.youtubeUrl.value.trim(),
    status: f.status.value,
    updatedAt: serverTimestamp()
  };
  try {
    if (editingId) {
      await updateDoc(doc(db, "videos", editingId), data);
    } else {
      data.htmlId = "v-" + Date.now();
      data.createdAt = serverTimestamp();
      await addDoc(collection(db, "videos"), data);
    }
    document.getElementById("form-panel").classList.add("hidden");
    editingId = null;
    await loadList();
  } catch (err) { console.error(err); alert(t("admin.common.error") + " " + (err.message || "")); }
}

async function remove(id) {
  if (!confirm(t("admin.common.confirmDelete"))) return;
  try { await deleteDoc(doc(db, "videos", id)); await loadList(); }
  catch (e) { console.error(e); alert(t("admin.common.error")); }
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function escapeAttr(s = "") { return escapeHtml(s); }