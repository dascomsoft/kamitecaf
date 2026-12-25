// assets/js/admin/admin-articles.js
import { db } from "../firebase.js";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, getDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { t } from "../language.js";
import { attachImageUploader } from "./image-uploader.js";

let editingId = null;

export async function initArticlesAdmin() {
  const content = document.getElementById("admin-content");
  content.innerHTML = `
    <div class="flex justify-between items-center mb-6">
      <p class="text-[#78716C] text-sm">Gestion des articles.</p>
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
    const snap = await getDocs(collection(db, "articles"));
    if (snap.empty) {
      panel.innerHTML = `<p class="state-empty">${t("admin.common.empty")}</p>`;
      return;
    }
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() }));

    panel.innerHTML = `
      <div class="space-y-3">
        ${items.map(a => `
          <div class="flex flex-col sm:flex-row sm:items-center gap-4 p-4 border border-[#eee7e0] rounded-lg">
            <div class="w-16 h-16 rounded-lg bg-[#800020]/10 flex-shrink-0 overflow-hidden flex items-center justify-center">
              ${a.imageUrl ? `<img src="${a.imageUrl}" class="w-full h-full object-cover">` : `<i data-lucide="file-text" class="w-6 h-6 text-[#800020]"></i>`}
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1 flex-wrap">
                <h3 class="font-bold text-[#171717] break-words">${escapeHtml(a.title?.fr || "—")}</h3>
                <span class="text-xs px-2 py-0.5 rounded flex-shrink-0 ${a.status === "deleted" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}">${a.status === "deleted" ? "Masqué" : "Actif"}</span>
              </div>
              <p class="text-sm text-[#78716C] line-clamp-2">${escapeHtml(a.excerpt?.fr || "")}</p>
            </div>
            <div class="flex gap-2 flex-shrink-0">
              <button class="btn-outline text-xs" data-edit="${a.id}">${t("admin.common.edit")}</button>
              <button class="text-red-700 text-xs font-bold px-3 py-2 hover:bg-red-50 rounded" data-delete="${a.id}">${t("admin.common.delete")}</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    panel.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => openForm(b.dataset.edit)));
    panel.querySelectorAll("[data-delete]").forEach(b => b.addEventListener("click", () => remove(b.dataset.delete)));
  } catch (e) {
    console.error("[admin-articles] loadList error:", e);
    panel.innerHTML = `<p class="state-error">${t("admin.common.error")} — ${escapeHtml(e.message || "")}</p>`;
  }
}

async function openForm(id = null) {
  editingId = id;
  const panel = document.getElementById("form-panel");
  let a = { htmlId: "", title: { fr: "", it: "" }, excerpt: { fr: "", it: "" }, content: { fr: "", it: "" }, category: { fr: "", it: "" }, imageUrl: "", videoUrl: "", status: "published" };
  if (id) {
    const snap = await getDoc(doc(db, "articles", id));
    if (snap.exists()) a = { ...a, ...snap.data() };
  }
  panel.classList.remove("hidden");
  panel.innerHTML = `
    <h2 class="font-bold text-lg mb-4">${id ? t("admin.common.edit") : t("admin.common.add")}</h2>
    <form id="entity-form" class="space-y-4">
      <input type="hidden" name="htmlId" value="${escapeAttr(a.htmlId || "")}">
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">${t("admin.common.titleFr")}</label><input class="form-input" name="titleFr" value="${escapeAttr(a.title?.fr || "")}" required></div>
        <div><label class="form-label">${t("admin.common.titleIt")}</label><input class="form-input" name="titleIt" value="${escapeAttr(a.title?.it || "")}" required></div>
      </div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">Extrait FR</label><textarea class="form-input" name="excerptFr" rows="2">${escapeHtml(a.excerpt?.fr || "")}</textarea></div>
        <div><label class="form-label">Extrait IT</label><textarea class="form-input" name="excerptIt" rows="2">${escapeHtml(a.excerpt?.it || "")}</textarea></div>
      </div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">${t("admin.common.category")} FR</label><input class="form-input" name="categoryFr" value="${escapeAttr(a.category?.fr || "")}"></div>
        <div><label class="form-label">${t("admin.common.category")} IT</label><input class="form-input" name="categoryIt" value="${escapeAttr(a.category?.it || "")}"></div>
      </div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">${t("admin.common.contentFr")}</label><textarea class="form-input" name="contentFr" rows="5">${escapeHtml(a.content?.fr || "")}</textarea></div>
        <div><label class="form-label">${t("admin.common.contentIt")}</label><textarea class="form-input" name="contentIt" rows="5">${escapeHtml(a.content?.it || "")}</textarea></div>
      </div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div>
          <label class="form-label">${t("admin.common.image")}</label>
          <input type="file" accept="image/*" id="image-file" class="form-input">
          <input type="hidden" name="imageUrl" value="${escapeAttr(a.imageUrl || "")}">
          <div id="image-preview" class="mt-2">${a.imageUrl ? `<img src="${escapeAttr(a.imageUrl)}" class="h-24 rounded border border-[#eee7e0]">` : ""}</div>
          <div id="image-progress" class="hidden"></div>
        </div>
        <div>
          <label class="form-label">${t("admin.common.youtubeUrl")}</label>
          <input class="form-input" name="videoUrl" value="${escapeAttr(a.videoUrl || "")}" placeholder="https://www.youtube.com/watch?v=...">
        </div>
      </div>
      <div>
        <label class="form-label">${t("admin.common.status")}</label>
        <select class="form-input" name="status">
          <option value="published" ${a.status === "published" ? "selected" : ""}>${t("admin.common.published")}</option>
          <option value="deleted" ${a.status === "deleted" ? "selected" : ""}>${t("admin.common.deleted")}</option>
        </select>
      </div>
      <div class="flex gap-3 flex-wrap">
        <button type="submit" class="btn-primary text-sm">${t("admin.common.save")}</button>
        <button type="button" id="cancel-btn" class="btn-outline text-sm">${t("admin.common.cancel")}</button>
      </div>
    </form>
  `;
  document.getElementById("cancel-btn").addEventListener("click", () => { panel.classList.add("hidden"); editingId = null; });
  attachImageUploader({
    fileInput: document.getElementById("image-file"),
    hiddenInput: panel.querySelector('[name="imageUrl"]'),
    previewEl: document.getElementById("image-preview"),
    progressEl: document.getElementById("image-progress")
  });
  document.getElementById("entity-form").addEventListener("submit", save);
  window.lucide?.createIcons();
}

async function save(e) {
  e.preventDefault();
  const f = e.target;
  const data = {
    title: { fr: f.titleFr.value.trim(), it: f.titleIt.value.trim() },
    excerpt: { fr: f.excerptFr.value.trim(), it: f.excerptIt.value.trim() },
    category: { fr: f.categoryFr.value.trim(), it: f.categoryIt.value.trim() },
    content: { fr: f.contentFr.value.trim(), it: f.contentIt.value.trim() },
    imageUrl: f.imageUrl.value.trim(),
    videoUrl: f.videoUrl.value.trim(),
    status: f.status.value,
    updatedAt: serverTimestamp()
  };
  try {
    if (editingId) {
      await updateDoc(doc(db, "articles", editingId), data);
    } else {
      const slug = (f.titleFr.value.trim().toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")) || "article-" + Date.now();
      data.htmlId = slug;
      data.createdAt = serverTimestamp();
      await addDoc(collection(db, "articles"), data);
    }
    document.getElementById("form-panel").classList.add("hidden");
    editingId = null;
    await loadList();
  } catch (err) { console.error(err); alert(t("admin.common.error") + " " + (err.message || "")); }
}

async function remove(id) {
  if (!confirm(t("admin.common.confirmDelete"))) return;
  try { await deleteDoc(doc(db, "articles", id)); await loadList(); }
  catch (e) { console.error(e); alert(t("admin.common.error")); }
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function escapeAttr(s = "") { return escapeHtml(s); }