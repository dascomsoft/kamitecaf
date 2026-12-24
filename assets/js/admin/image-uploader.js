// assets/js/admin/image-uploader.js
import { uploadImage } from "../cloudinary.js";
import { t } from "../language.js";

export function attachImageUploader({ fileInput, hiddenInput, previewEl, progressEl }) {
  if (!fileInput || !hiddenInput || !previewEl) return;
  fileInput.addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    const localUrl = URL.createObjectURL(file);
    previewEl.innerHTML = `<img src="${localUrl}" alt="" class="h-24 rounded border border-[#eee7e0]">`;
    if (progressEl) {
      progressEl.classList.remove("hidden");
      progressEl.innerHTML = `
        <div class="w-full bg-[#eee7e0] rounded-full h-2 mt-2 overflow-hidden">
          <div class="bg-[#800020] h-2 transition-all" style="width:0%"></div>
        </div>
        <p class="text-xs text-[#78716C] mt-1">${t("admin.common.uploading")} <span data-percent>0%</span></p>
      `;
    }
    try {
      const result = await uploadImage(file, percent => {
        if (progressEl) {
          const bar = progressEl.querySelector("div > div");
          const label = progressEl.querySelector("[data-percent]");
          if (bar) bar.style.width = `${percent}%`;
          if (label) label.textContent = `${percent}%`;
        }
      });
      hiddenInput.value = result.url;
      previewEl.innerHTML = `
        <img src="${result.url}" alt="" class="h-24 rounded border border-[#eee7e0]">
        <p class="text-xs text-green-700 mt-1">✓ ${t("admin.common.saved")}</p>
      `;
    } catch (err) {
      previewEl.innerHTML = `<p class="text-sm text-red-700">${err.message}</p>`;
      hiddenInput.value = "";
    } finally {
      URL.revokeObjectURL(localUrl);
      if (progressEl) progressEl.classList.add("hidden");
    }
  });
}