// assets/js/admin/admin-articles.js
import { db } from "../firebase.js";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, getDoc, serverTimestamp, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { t } from "../language.js";
import { attachImageUploader } from "./image-uploader.js";

let editingId = null;

export async function initArticlesAdmin() {
  const content = document.getElementById("admin-content");
  content.innerHTML = `
    <div class="flex justify-between items-center mb-6">
      <p class="text-[#78716C] text-sm">Gestion des articles (surcharges Firestore).</p>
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
    const q = query(collection(db, "articles"), orderBy("updatedAt", "desc"));
    const snap = await getDocs(q);
    if (snap.empty) { panel.innerHTML = `<p class="state-empty">${t("admin.common.empty")}</p>`; return; }
    panel.innerHTML = `
      <div class="overflow-x-auto"><table class="w-full text-sm">
        <thead class="text-left border-b border-[#eee7e0]"><tr>
          <th class="py-2 pr-4">${t("admin.common.htmlId")}</th>
          <th class="py-2 pr-4">${t("admin.common.titleFr")}</th>
          <th class="py-2 pr-4">${t("admin.common.status")}</th>
          <th class="py-2 pr-4">${t("admin.common.actions")}</th>
        </tr></thead>
        <tbody>${snap.docs.map(d => {
          const s = d.data();
          return `<tr class="border-b border-[#eee7e0]">
            <td class="py-3 pr-4 font-mono text-xs">${escapeHtml(s.htmlId || "—")}</td>
            <td class="py-3 pr-4">${escapeHtml(s.title?.fr || "—")}</td>
            <td class="py-3 pr-4"><span class="text-xs px-2 py-0.5 rounded ${s.status === "deleted" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}">${s.status === "deleted" ? t("admin.common.deleted") : t("admin.common.published")}</span></td>
            <td class="py-3 pr-4 flex gap-2">
              <button class="btn-outline text-xs" data-edit="${d.id}">${t("admin.common.edit")}</button>
              <button class="text-red-700 text-xs font-bold" data-delete="${d.id}">${t("admin.common.delete")}</button>
            </td></tr>`;
        }).join("")}</tbody>
      </table></div>
    `;
    panel.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => openForm(b.dataset.edit)));
    panel.querySelectorAll("[data-delete]").forEach(b => b.addEventListener("click", () => remove(b.dataset.delete)));
  } catch (e) { console.error(e); panel.innerHTML = `<p class="state-error">${t("admin.common.error")}</p>`; }
}

async function openForm(id = null) {
  editingId = id;
  const panel = document.getElementById("form-panel");
  let s = { htmlId: "", title: { fr: "", it: "" }, excerpt: { fr: "", it: "" }, content: { fr: "", it: "" }, category: { fr: "", it: "" }, imageUrl: "", videoUrl: "", status: "published" };
  if (id) {
    const snap = await getDoc(doc(db, "articles", id));
    if (snap.exists()) s = { ...s, ...snap.data() };
  }
  panel.classList.remove("hidden");
  panel.innerHTML = `
    <h2 class="font-bold text-lg mb-4">${id ? t("admin.common.edit") : t("admin.common.add")}</h2>
    <form id="entity-form" class="space-y-4">
      <div>
        <label class="form-label">${t("admin.common.htmlId")}</label>
        <input class="form-input" name="htmlId" value="${escapeAttr(s.htmlId || "")}" required ${id ? "readonly" : ""}>
        <p class="text-xs text-[#78716C] mt-1">${t("admin.common.htmlIdHint")}</p>
      </div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">${t("admin.common.titleFr")}</label><input class="form-input" name="titleFr" value="${escapeAttr(s.title?.fr || "")}" required></div>
        <div><label class="form-label">${t("admin.common.titleIt")}</label><input class="form-input" name="titleIt" value="${escapeAttr(s.title?.it || "")}" required></div>
      </div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">Extrait FR</label><textarea class="form-input" name="excerptFr" rows="2">${escapeHtml(s.excerpt?.fr || "")}</textarea></div>
        <div><label class="form-label">Extrait IT</label><textarea class="form-input" name="excerptIt" rows="2">${escapeHtml(s.excerpt?.it || "")}</textarea></div>
      </div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">${t("admin.common.category")} FR</label><input class="form-input" name="categoryFr" value="${escapeAttr(s.category?.fr || "")}"></div>
        <div><label class="form-label">${t("admin.common.category")} IT</label><input class="form-input" name="categoryIt" value="${escapeAttr(s.category?.it || "")}"></div>
      </div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">${t("admin.common.contentFr")}</label><textarea class="form-input" name="contentFr" rows="5">${escapeHtml(s.content?.fr || "")}</textarea></div>
        <div><label class="form-label">${t("admin.common.contentIt")}</label><textarea class="form-input" name="contentIt" rows="5">${escapeHtml(s.content?.it || "")}</textarea></div>
      </div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div>
          <label class="form-label">${t("admin.common.image")}</label>
          <input type="file" accept="image/*" id="image-file" class="form-input">
          <input type="hidden" name="imageUrl" value="${escapeAttr(s.imageUrl || "")}">
          <div id="image-preview" class="mt-2">${s.imageUrl ? `<img src="${escapeAttr(s.imageUrl)}" class="h-24 rounded border border-[#eee7e0]">` : ""}</div>
          <div id="image-progress" class="hidden"></div>
        </div>
        <div>
          <label class="form-label">${t("admin.common.youtubeUrl")}</label>
          <input class="form-input" name="videoUrl" value="${escapeAttr(s.videoUrl || "")}" placeholder="https://www.youtube.com/watch?v=...">
        </div>
      </div>
      <div>
        <label class="form-label">${t("admin.common.status")}</label>
        <select class="form-input" name="status">
          <option value="published" ${s.status === "published" ? "selected" : ""}>${t("admin.common.published")}</option>
          <option value="deleted" ${s.status === "deleted" ? "selected" : ""}>${t("admin.common.deleted")}</option>
        </select>
      </div>
      <div class="flex gap-3">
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
    htmlId: f.htmlId.value.trim(),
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
    if (editingId) await updateDoc(doc(db, "articles", editingId), data);
    else await addDoc(collection(db, "articles"), data);
    document.getElementById("form-panel").classList.add("hidden");
    editingId = null;
    await loadList();
  } catch (err) { console.error(err); alert(t("admin.common.error")); }
}

async function remove(id) {
  if (!confirm(t("admin.common.confirmDelete"))) return;
  try { await deleteDoc(doc(db, "articles", id)); await loadList(); }
  catch (e) { console.error(e); alert(t("admin.common.error")); }
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function escapeAttr(s = "") { return escapeHtml(s); }