// assets/js/admin/admin-account.js
import { auth } from "../firebase.js";
import { updatePassword, reauthenticateWithCredential, EmailAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { t, getLanguage } from "../language.js";
import { logoutAdmin } from "./auth-guard.js";

export async function initAccountAdmin() {
  const content = document.getElementById("admin-content");
  const user = auth.currentUser;

  content.innerHTML = `
    <div class="max-w-2xl">
      <div class="card p-6 mb-6">
        <h2 class="font-editorial text-xl font-bold text-[#800020] mb-4">${t("admin.account.title")}</h2>
        <div class="flex items-center gap-3 p-3 bg-[#F8F6F3] rounded-lg">
          <i data-lucide="user" class="w-5 h-5 text-[#800020]"></i>
          <div>
            <div class="text-xs text-[#78716C]">${t("admin.account.email")}</div>
            <div class="font-bold text-[#171717]">${escapeHtml(user?.email || "—")}</div>
          </div>
        </div>
      </div>

      <div class="card p-6">
        <h3 class="font-bold text-lg mb-4 text-[#800020]">${t("admin.account.title")}</h3>
        <form id="password-form" class="space-y-4">
          <div>
            <label class="form-label" for="currentPassword">${t("admin.account.currentPassword")}</label>
            <input class="form-input" id="currentPassword" name="currentPassword" type="password" required autocomplete="current-password">
          </div>
          <div>
            <label class="form-label" for="newPassword">${t("admin.account.newPassword")}</label>
            <input class="form-input" id="newPassword" name="newPassword" type="password" required minlength="6" autocomplete="new-password">
          </div>
          <div>
            <label class="form-label" for="confirmPassword">${t("admin.account.confirmPassword")}</label>
            <input class="form-input" id="confirmPassword" name="confirmPassword" type="password" required minlength="6" autocomplete="new-password">
          </div>
          <p class="text-xs text-[#78716C] italic">${t("admin.account.note")}</p>
          <button type="submit" id="submit-btn" class="btn-primary">${t("admin.account.submit")}</button>
          <p id="form-status" class="text-sm hidden"></p>
        </form>
      </div>
    </div>
  `;

  window.lucide?.createIcons();

  const form = document.getElementById("password-form");
  const status = document.getElementById("form-status");
  const submit = document.getElementById("submit-btn");

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const currentPassword = form.currentPassword.value;
    const newPassword = form.newPassword.value;
    const confirmPassword = form.confirmPassword.value;

    if (!currentPassword || !newPassword || !confirmPassword) {
      showStatus(status, t("admin.account.required"), "error");
      return;
    }
    if (newPassword.length < 6) {
      showStatus(status, t("admin.account.weakPassword"), "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      showStatus(status, t("admin.account.mismatch"), "error");
      return;
    }

    submit.disabled = true;
    submit.textContent = t("admin.account.sending");
    status.classList.add("hidden");

    try {
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);
      showStatus(status, t("admin.account.success"), "success");
      setTimeout(() => logoutAdmin(), 2000);
    } catch (err) {
      console.error(err);
      if (err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        showStatus(status, t("admin.account.wrongPassword"), "error");
      } else if (err.code === "auth/weak-password") {
        showStatus(status, t("admin.account.weakPassword"), "error");
      } else {
        showStatus(status, t("admin.account.error"), "error");
      }
    } finally {
      submit.disabled = false;
      submit.textContent = t("admin.account.submit");
    }
  });
}

function showStatus(el, message, type) {
  el.textContent = message;
  el.className = type === "success"
    ? "text-sm text-green-700 bg-green-50 p-3 rounded-lg"
    : "text-sm text-red-700 bg-red-50 p-3 rounded-lg";
  el.classList.remove("hidden");
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }