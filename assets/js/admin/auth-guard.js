// assets/js/admin/auth-guard.js
import { auth } from "../firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { ENV } from "../env.js";

export const ADMIN_UID = ENV.ADMIN_UID;

export function guardAdminPage() {
  return new Promise((resolve, reject) => {
    onAuthStateChanged(auth, user => {
      if (!user) { location.replace("/admin/login.html"); reject(); return; }
      if (!ADMIN_UID || user.uid !== ADMIN_UID) {
        signOut(auth).then(() => location.replace("/admin/login.html"));
        reject();
        return;
      }
      resolve(user);
    });
  });
}

export async function logoutAdmin() {
  await signOut(auth);
  location.replace("/admin/login.html");
}