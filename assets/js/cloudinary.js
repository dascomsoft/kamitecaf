// assets/js/cloudinary.js
import { ENV } from "./env.js";

const CLOUD_NAME = ENV.CLOUDINARY_CLOUD_NAME || "dctnt4h0e";
const UPLOAD_PRESET = ENV.CLOUDINARY_UPLOAD_PRESET || "kamite_caf_images";
const FOLDER = ENV.CLOUDINARY_FOLDER || "kamite-caf";
const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export function uploadImage(file, onProgress) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error("Aucun fichier sélectionné."));
    if (!ALLOWED_TYPES.includes(file.type)) return reject(new Error("Format non supporté. Utilisez JPG, PNG, WebP ou GIF."));
    if (file.size > MAX_SIZE) return reject(new Error("Fichier trop volumineux (5 Mo maximum)."));
    const fd = new FormData();
    fd.append("file", file);
    fd.append("upload_preset", UPLOAD_PRESET);
    fd.append("folder", FOLDER);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`);
    xhr.upload.addEventListener("progress", e => {
      if (e.lengthComputable && typeof onProgress === "function") onProgress(Math.round((e.loaded / e.total) * 100));
    });
    xhr.addEventListener("load", () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) resolve({ url: data.secure_url, publicId: data.public_id });
        else reject(new Error(data.error?.message || "Échec du téléversement."));
      } catch (err) { reject(new Error("Réponse Cloudinary invalide.")); }
    });
    xhr.addEventListener("error", () => reject(new Error("Erreur réseau lors du téléversement.")));
    xhr.addEventListener("abort", () => reject(new Error("Téléversement annulé.")));
    xhr.send(fd);
  });
}

export function extractPublicId(url) {
  if (!url) return null;
  const m = url.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[a-z0-9]+)?$/i);
  return m ? m[1] : null;
}

export function cloudinaryUrl(publicId, opts = {}) {
  const { width, height, crop = "fill", quality = "auto" } = opts;
  const transforms = ["f_auto", `q_${quality}`];
  if (width) transforms.push(`w_${width}`);
  if (height) transforms.push(`h_${height}`);
  if (width || height) transforms.push(`c_${crop}`);
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms.join(",")}/${publicId}`;
}