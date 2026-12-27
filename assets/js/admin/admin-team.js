// assets/js/admin/admin-team.js
import { db } from "../firebase.js";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, getDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { t } from "../language.js";
import { attachImageUploader } from "./image-uploader.js";

let editingId = null;

export async function initTeamAdmin() {
  const content = document.getElementById("admin-content");
  content.innerHTML = `
    <div class="flex justify-between items-center mb-6">
      <p class="text-[#78716C] text-sm">Gestion de l'équipe.</p>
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
    const snap = await getDocs(collection(db, "team"));
    if (snap.empty) { panel.innerHTML = `<p class="state-empty">${t("admin.common.empty")}</p>`; return; }
    const items = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.order || 0) - (b.order || 0));
    panel.innerHTML = `
      <div class="space-y-3">
        ${items.map(x => `
          <div class="flex flex-col sm:flex-row sm:items-center gap-4 p-4 border border-[#eee7e0] rounded-lg">
            <div class="w-16 h-16 rounded-full bg-[#800020]/10 flex-shrink-0 overflow-hidden flex items-center justify-center">
              ${x.imageUrl ? `<img src="${x.imageUrl}" class="w-full h-full object-cover">` : `<i data-lucide="user" class="w-6 h-6 text-[#800020]"></i>`}
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1 flex-wrap">
                <h3 class="font-bold text-[#171717] break-words">${escapeHtml(x.role?.fr || "—")}</h3>
                ${x.name ? `<span class="text-sm text-[#78716C]">${escapeHtml(x.name)}</span>` : ""}
                <span class="text-xs px-2 py-0.5 rounded ${x.status === "deleted" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}">${x.status === "deleted" ? "Masqué" : "Actif"}</span>
              </div>
            </div>
            <div class="flex gap-2 flex-shrink-0">
              <button class="btn-outline text-xs" data-edit="${x.id}">${t("admin.common.edit")}</button>
              <button class="text-red-700 text-xs font-bold px-3 py-2 hover:bg-red-50 rounded" data-delete="${x.id}">${t("admin.common.delete")}</button>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    panel.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => openForm(b.dataset.edit)));
    panel.querySelectorAll("[data-delete]").forEach(b => b.addEventListener("click", () => remove(b.dataset.delete)));
  } catch (e) { console.error(e); panel.innerHTML = `<p class="state-error">${t("admin.common.error")}</p>`; }
}

async function openForm(id = null) {
  editingId = id;
  const panel = document.getElementById("form-panel");
  let x = { role: { fr: "", it: "" }, name: "", imageUrl: "", order: 0, status: "published" };
  if (id) {
    const snap = await getDoc(doc(db, "team", id));
    if (snap.exists()) x = { ...x, ...snap.data() };
  }
  panel.classList.remove("hidden");
  panel.innerHTML = `
    <h2 class="font-bold text-lg mb-4">${id ? t("admin.common.edit") : t("admin.common.add")}</h2>
    <form id="entity-form" class="space-y-4">
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">Rôle FR</label><input class="form-input" name="roleFr" value="${escapeAttr(x.role?.fr || "")}" required></div>
        <div><label class="form-label">Rôle IT</label><input class="form-input" name="roleIt" value="${escapeAttr(x.role?.it || "")}" required></div>
      </div>
      <div><label class="form-label">Nom (optionnel)</label><input class="form-input" name="name" value="${escapeAttr(x.name || "")}"></div>
      <div class="grid sm:grid-cols-2 gap-4">
        <div><label class="form-label">Ordre</label><input class="form-input" name="order" type="number" value="${x.order || 0}"></div>
        <div><label class="form-label">Statut</label><select class="form-input" name="status"><option value="published" ${x.status === "published" ? "selected" : ""}>Actif</option><option value="deleted" ${x.status === "deleted" ? "selected" : ""}>Masqué</option></select></div>
      </div>
      <div>
        <label class="form-label">Photo</label>
        <input type="file" accept="image/*" id="image-file" class="form-input">
        <input type="hidden" name="imageUrl" value="${escapeAttr(x.imageUrl || "")}">
        <div id="image-preview" class="mt-2">${x.imageUrl ? `<img src="${escapeAttr(x.imageUrl)}" class="h-24 rounded-full">` : ""}</div>
        <div id="image-progress" class="hidden"></div>
      </div>
      <div class="flex gap-3"><button type="submit" class="btn-primary text-sm">Enregistrer</button><button type="button" id="cancel-btn" class="btn-outline text-sm">Annuler</button></div>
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
    role: { fr: f.roleFr.value.trim(), it: f.roleIt.value.trim() },
    name: f.name.value.trim(),
    order: Number(f.order.value) || 0,
    imageUrl: f.imageUrl.value.trim(),
    status: f.status.value,
    updatedAt: serverTimestamp()
  };
  try {
    if (editingId) await updateDoc(doc(db, "team", editingId), data);
    else { data.htmlId = "team-" + Date.now(); data.createdAt = serverTimestamp(); await addDoc(collection(db, "team"), data); }
    document.getElementById("form-panel").classList.add("hidden");
    editingId = null;
    await loadList();
  } catch (err) { console.error(err); alert(t("admin.common.error") + " " + (err.message || "")); }
}

async function remove(id) {
  if (!confirm(t("admin.common.confirmDelete"))) return;
  try { await deleteDoc(doc(db, "team", id)); await loadList(); } catch (e) { console.error(e); alert(t("admin.common.error")); }
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function escapeAttr(s = "") { return escapeHtml(s); }