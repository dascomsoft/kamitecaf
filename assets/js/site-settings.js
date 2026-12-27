// assets/js/site-settings.js
import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let cachedSettings = null;

export async function loadSettings() {
  if (cachedSettings) return cachedSettings;
  try {
    const snap = await getDoc(doc(db, "settings", "main"));
    cachedSettings = snap.exists() ? snap.data() : {};
  } catch (e) {
    console.warn("[settings] load error:", e);
    cachedSettings = {};
  }
  return cachedSettings;
}

export function getSetting(path, fallback = "") {
  if (!cachedSettings) return fallback;
  const parts = path.split(".");
  let cur = cachedSettings;
  for (const p of parts) {
    if (cur == null) return fallback;
    cur = cur[p];
  }
  return cur !== undefined && cur !== "" ? cur : fallback;
}