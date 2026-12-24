// assets/js/admin/admin-services.js
import { db } from "../firebase.js";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, getDoc, serverTimestamp, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { t } from "../language.js";
import { attachImageUploader } from "./image-uploader.js";

let editingId = null;

export async function initServicesAdmin() {
  const content = document.getElementById("admin-content");
  content.innerHTML = `
    <div class="flex justify-between items-center mb-6">
      <p class="text-[#78716C] text-sm">Gestion des services (surcharges Firestore).</p>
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
    const q = query(collection(db, "services"), orderBy("updatedAt", "desc"));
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
  let s = { htmlId: "", title: { fr: "", it: "" }, description: { fr: "", it: "" }, icon: "file-text", imageUrl: "", order: 0, status: "published" };
  if (id) {
    const snap = await getDoc(doc(db, "services", id));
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
        <div><label class="form-label">${t("admin.common.descriptionFr")}</label><textarea class="form-input" name="descFr" rows="3">${escapeHtml(s.description?.fr || "")}</textarea></div>
        <div><label class="form-label">${t("admin.common.descriptionIt")}</label><textarea class="form-input" name="descIt" rows="3">${escapeHtml(s.description?.it || "")}</textarea></div>
      </div>
      <div class="grid sm:grid-cols-3 gap-4">
        <div><label class="form-label">${t("admin.common.icon")}</label><input class="form-input" name="icon" value="${escapeAttr(s.icon || "file-text")}"></div>
        <div><label class="form-label">${t("admin.common.order")}</label><input class="form-input" name="order" type="number" value="${s.order ?? 0}"></div>
        <div>
          <label class="form-label">${t("admin.common.status")}</label>
          <select class="form-input" name="status">
            <option value="published" ${s.status === "published" ? "selected" : ""}>${t("admin.common.published")}</option>
            <option value="deleted" ${s.status === "deleted" ? "selected" : ""}>${t("admin.common.deleted")}</option>
          </select>
        </div>
      </div>
      <div>
        <label class="form-label">${t("admin.common.image")}</label>
        <input type="file" accept="image/*" id="image-file" class="form-input">
        <input type="hidden" name="imageUrl" value="${escapeAttr(s.imageUrl || "")}">
        <div id="image-preview" class="mt-2">${s.imageUrl ? `<img src="${escapeAttr(s.imageUrl)}" class="h-24 rounded border border-[#eee7e0]">` : ""}</div>
        <div id="image-progress" class="hidden"></div>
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
    description: { fr: f.descFr.value.trim(), it: f.descIt.value.trim() },
    icon: f.icon.value.trim() || "file-text",
    order: Number(f.order.value) || 0,
    imageUrl: f.imageUrl.value.trim(),
    status: f.status.value,
    updatedAt: serverTimestamp()
  };
  try {
    if (editingId) await updateDoc(doc(db, "services", editingId), data);
    else await addDoc(collection(db, "services"), data);
    document.getElementById("form-panel").classList.add("hidden");
    editingId = null;
    await loadList();
  } catch (err) { console.error(err); alert(t("admin.common.error")); }
}

async function remove(id) {
  if (!confirm(t("admin.common.confirmDelete"))) return;
  try { await deleteDoc(doc(db, "services", id)); await loadList(); }
  catch (e) { console.error(e); alert(t("admin.common.error")); }
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function escapeAttr(s = "") { return escapeHtml(s); }