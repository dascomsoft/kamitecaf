// // assets/js/appointments.js
// import { db } from "./firebase.js";
// import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
// import { t } from "./language.js";

// export async function initAppointmentForm() {
//   const form = document.getElementById("appointment-form");
//   if (!form) return;
//   form.addEventListener("submit", onSubmit);
//   const params = new URLSearchParams(window.location.search);
//   const pre = params.get("service");
//   if (pre) {
//     const radio = form.querySelector(`input[name="service"][value="${CSS.escape(pre)}"]`);
//     if (radio) radio.checked = true;
//   }
// }

// async function onSubmit(e) {
//   e.preventDefault();
//   const form = e.target;
//   const status = document.getElementById("form-status");
//   const submit = form.querySelector('button[type="submit"]');
//   const serviceRadio = form.querySelector('input[name="service"]:checked');
//   const other = document.getElementById("other-service")?.value?.trim();
//   const data = {
//     name: form.name.value.trim(),
//     surname: form.surname.value.trim(),
//     phone: form.phone.value.trim(),
//     service: serviceRadio ? serviceRadio.value : "",
//     otherService: other || "",
//     status: "new",
//     createdAt: serverTimestamp()
//   };
//   if (!data.name || !data.surname || !data.phone || !data.service) {
//     status.textContent = t("contact.required");
//     status.className = "text-sm text-red-700 bg-red-50 p-3 rounded-lg";
//     status.classList.remove("hidden");
//     return;
//   }
//   submit.disabled = true;
//   submit.textContent = t("contact.sending");
//   status.classList.add("hidden");
//   try {
//     await addDoc(collection(db, "appointments"), data);
//     form.reset();
//     status.textContent = t("contact.success");
//     status.className = "text-sm text-green-700 bg-green-50 p-3 rounded-lg";
//   } catch (err) {
//     console.error(err);
//     status.textContent = t("contact.error");
//     status.className = "text-sm text-red-700 bg-red-50 p-3 rounded-lg";
//   } finally {
//     status.classList.remove("hidden");
//     submit.disabled = false;
//     submit.textContent = t("contact.form.submit");
//   }
// }













// assets/js/appointments.js
import { db } from "./firebase.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { t, getLanguage } from "./language.js";
import { ENV } from "./env.js";

const WHATSAPP_NUMBER = ENV.WHATSAPP_NUMBER;
const SITE_URL = ENV.SITE_URL || "https://kamitecaf.vercel.app";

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

  // Générer une référence unique
  const now = new Date();
  const ref = buildReference(now);

  const data = {
    reference: ref,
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
    // 1. Enregistrer dans Firestore (dashboard)
    await addDoc(collection(db, "appointments"), data);

    // 2. Ouvrir WhatsApp avec le message professionnel
    const message = buildWhatsAppMessage(data, now);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");

    // 3. Confirmation
    status.textContent = t("contact.success");
    status.className = "text-sm text-green-700 bg-green-50 p-3 rounded-lg";
    status.classList.remove("hidden");
    form.reset();
  } catch (err) {
    console.error(err);
    status.textContent = t("contact.error");
    status.className = "text-sm text-red-700 bg-red-50 p-3 rounded-lg";
    status.classList.remove("hidden");
  } finally {
    submit.disabled = false;
    submit.textContent = t("contact.form.submit");
  }
}

function buildReference(date) {
  const pad = n => String(n).padStart(2, "0");
  return `RDV-${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
}

function buildWhatsAppMessage(data, date) {
  const lang = getLanguage() === "it" ? "it" : "fr";
  const pad = n => String(n).padStart(2, "0");
  const dateStr = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
  const timeStr = `${pad(date.getHours())}:${pad(date.getMinutes())}`;

  const L = lang === "it"
    ? {
        brand: "KAMITE CAF",
        subtitle: "Centro Autorizzato CAF UGL",
        title: "RICHIESTA DI APPUNTAMENTO",
        refLabel: "Riferimento",
        dateLabel: "Data",
        at: "alle",
        applicant: "Richiedente",
        firstName: "Nome",
        lastName: "Cognome",
        phone: "Telefono",
        service: "Servizio richiesto",
        other: "Altro",
        footer: "Messaggio inviato dal modulo di contatto del sito"
      }
    : {
        brand: "KAMITE CAF",
        subtitle: "Centro Autorizzato CAF UGL",
        title: "DEMANDE DE RENDEZ-VOUS",
        refLabel: "Référence",
        dateLabel: "Date",
        at: "à",
        applicant: "Demandeur",
        firstName: "Prénom",
        lastName: "Nom",
        phone: "Téléphone",
        service: "Service sollicité",
        other: "Autre",
        footer: "Message envoyé depuis le formulaire de contact du site"
      };

  const line = "━━━━━━━━━━━━━━━━━━━━━";
  let msg = "";
  msg += `*${L.brand}*\n`;
  msg += `_${L.subtitle}_\n\n`;
  msg += `${line}\n`;
  msg += `*${L.title}*\n`;
  msg += `${line}\n\n`;
  msg += `*${L.refLabel} :* ${data.reference}\n`;
  msg += `*${L.dateLabel} :* ${dateStr} ${L.at} ${timeStr}\n\n`;
  msg += `*${L.applicant}*\n`;
  msg += `• ${L.firstName} : ${data.name}\n`;
  msg += `• ${L.lastName} : ${data.surname}\n`;
  msg += `• ${L.phone} : ${data.phone}\n\n`;
  msg += `*${L.service}*\n`;
  msg += `• ${data.service}\n`;
  if (data.otherService) {
    msg += `• ${L.other} : ${data.otherService}\n`;
  }
  msg += `\n_${L.footer} ${SITE_URL}_`;

  return msg;
}