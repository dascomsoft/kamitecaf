// assets/js/merge.js
// Fusion HTML en dur + surcharges Firestore.
// Le HTML s'affiche immédiatement ; Firestore surcharge en arrière-plan.

import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export async function loadOverrides(collectionName) {
  const map = new Map();
  try {
    const snap = await getDocs(collection(db, collectionName));
    snap.forEach(d => {
      const data = d.data();
      if (data.htmlId) map.set(data.htmlId, { id: d.id, ...data });
    });
  } catch (e) {
    console.warn(`[merge] Impossible de charger ${collectionName}:`, e);
  }
  return map;
}