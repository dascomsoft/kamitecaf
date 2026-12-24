// assets/js/appointments.js
import { db } from "./firebase.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { t } from "./language.js";

export async function initAppointmentForm() {
  const form = document.getElementById("appointment-form");
  if (!form) return;
  form.addEventListener("submit", onSubmit);
  const params = new URLSearchParams(window.location.search);
  const pre = params.get("service");
  if (pre) {
    const radio = form.querySelector(`input[name="service"][value="${CSS.escape(pre)}"]`);
    if (radio) radio.checked = true;
  }
}

async function onSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById("form-status");
  const submit = form.querySelector('button[type="submit"]');
  const serviceRadio = form.querySelector('input[name="service"]:checked');
  const other = document.getElementById("other-service")?.value?.trim();
  const data = {
    name: form.name.value.trim(),
    surname: form.surname.value.trim(),
    phone: form.phone.value.trim(),
    service: serviceRadio ? serviceRadio.value : "",
    otherService: other || "",
    status: "new",
    createdAt: serverTimestamp()
  };
  if (!data.name || !data.surname || !data.phone || !data.service) {
    status.textContent = t("contact.required");
    status.className = "text-sm text-red-700 bg-red-50 p-3 rounded-lg";
    status.classList.remove("hidden");
    return;
  }
  submit.disabled = true;
  submit.textContent = t("contact.sending");
  status.classList.add("hidden");
  try {
    await addDoc(collection(db, "appointments"), data);
    form.reset();
    status.textContent = t("contact.success");
    status.className = "text-sm text-green-700 bg-green-50 p-3 rounded-lg";
  } catch (err) {
    console.error(err);
    status.textContent = t("contact.error");
    status.className = "text-sm text-red-700 bg-red-50 p-3 rounded-lg";
  } finally {
    status.classList.remove("hidden");
    submit.disabled = false;
    submit.textContent = t("contact.form.submit");
  }
}