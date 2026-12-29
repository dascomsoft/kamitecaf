// scripts/seed-settings.js
const admin = require("firebase-admin");
const path = require("path");

const serviceAccount = require(path.resolve(__dirname, "..", "serviceAccountKey.json"));
admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const db = admin.firestore();
const now = admin.firestore.FieldValue.serverTimestamp();

(async () => {
  // ========== SETTINGS ==========
  await db.collection("settings").doc("main").set({
    topbar: {
      authLabel: "CENTRO AUTORIZZATO CAF UGL",
      call: "Info : 342 023 4568",
      phone: "393420234568"
    },
    hero: {
      authLabel: "CENTRO AUTORIZZATO CAF UGL",
      badge: "Accompagnement fiscal, administratif et social en Italie",
      title: "Vos démarches en Italie, accompagnées avec clarté et humanité",
      subtitle: "KAMITE CAF vous guide pas à pas dans vos démarches fiscales, sociales et administratives.",
      ctaPrimary: "Découvrir nos services",
      ctaSecondary: "Nous contacter"
    },
    stats: {
      isee: "550", iseeLabel: "dossiers ISEE traités",
      m730: "200", m730Label: "dossiers Modello 730 traités",
      languages: "3", languagesLabel: "langues d'assistance",
      since: "2022", sinceLabel: "à vos côtés depuis"
    },
    intro: {
      title: "KAMITE CAF, à vos côtés",
      text: "KAMITE CAF est une structure d'accompagnement dédiée aux particuliers, aux familles, aux travailleurs et aux ressortissants étrangers vivant en Italie."
    },
    events: {
      agendaTitle: "Prochains rendez-vous",
      agendaText: "Les événements sont annoncés périodiquement. Suivez-nous ou contactez-nous pour connaître les prochaines dates.",
      faqTitle: "Questions fréquentes sur les événements",
      faq1q: "Les événements sont-ils gratuits ?",
      faq1a: "Les modalités de participation varient selon l'événement. Contactez-nous pour informations.",
      faq2q: "Faut-il s'inscrire ?",
      faq2a: "Oui, nous vous conseillons de nous contacter pour confirmer votre présence.",
      faq3q: "Où se déroulent-ils ?",
      faq3a: "Les lieux varient : Alessandria, Vallée d'Aoste, Torino et autres locations."
    },
    faq: {
      faq1q: "Dans quelles langues offrez-vous l'assistance ?",
      faq1a: "Nous offrons une assistance en italien et en français, avec une approche multiculturelle.",
      faq2q: "Dois-je prendre rendez-vous ?",
      faq2a: "Nous vous conseillons de nous contacter via WhatsApp ou via le formulaire pour fixer un rendez-vous.",
      faq3q: "Quels documents dois-je apporter ?",
      faq3a: "Cela dépend du service demandé. Nous vous indiquerons exactement quoi préparer après le premier contact."
    },
    footer: {
      tagline: "Accompagnement fiscal, administratif et social en Italie.",
      address: "Via Giovanni Roveda 24, 10135 Torino",
      phone: "011 1864 5222",
      email: "info@kamitecaf.com"
    },
    updatedAt: now
  }, { merge: true });
  console.log("✅ settings/main créé (avec events + faq + nouvelle adresse)");

  // ========== FAQ (collection) ==========
  const faqs = [
    { htmlId: "faq1", question: { fr: "Dans quelles langues offrez-vous l'assistance ?", it: "In quali lingue offrite assistenza?" }, answer: { fr: "Nous offrons une assistance en italien et en français.", it: "Offriamo assistenza in italiano e francese." }, order: 1, status: "published" },
    { htmlId: "faq2", question: { fr: "Dois-je prendre rendez-vous ?", it: "Devo prendere appuntamento?" }, answer: { fr: "Nous vous conseillons de nous contacter via WhatsApp ou le formulaire.", it: "Consigliamo di contattarci via WhatsApp o tramite il modulo." }, order: 2, status: "published" },
    { htmlId: "faq3", question: { fr: "Quels documents dois-je apporter ?", it: "Quali documenti devo portare?" }, answer: { fr: "Cela dépend du service. Nous vous indiquerons après le premier contact.", it: "Dipende dal servizio. Ti indicheremo dopo il primo contatto." }, order: 3, status: "published" }
  ];
  for (const f of faqs) {
    const existing = await db.collection("faq").where("htmlId", "==", f.htmlId).get();
    if (existing.empty) {
      await db.collection("faq").add({ ...f, createdAt: now, updatedAt: now });
      console.log(`✅ faq/${f.htmlId}`);
    }
  }

  // ========== TEAM ==========
  const team = [
    { htmlId: "team1", role: { fr: "Responsable", it: "Responsabile" }, name: "", imageUrl: "/assets/images/responsabile.jpg", order: 1, status: "published" },
    { htmlId: "team2", role: { fr: "Assistant CAF", it: "Assistente CAF" }, name: "", imageUrl: "/assets/images/assistente.png", order: 2, status: "published" },
    { htmlId: "team3", role: { fr: "Social Media Manager", it: "Social Media Manager" }, name: "", imageUrl: "/assets/images/social-media-manager.png", order: 3, status: "published" }
  ];
  for (const m of team) {
    const existing = await db.collection("team").where("htmlId", "==", m.htmlId).get();
    if (existing.empty) {
      await db.collection("team").add({ ...m, createdAt: now, updatedAt: now });
      console.log(`✅ team/${m.htmlId}`);
    }
  }

  // ========== PARTNERS ==========
  const partners = [
    { htmlId: "p1", name: "CAF UGL S.R.L.", imageUrl: "/assets/images/kamitelogo.png", url: "", order: 1, status: "published" },
    { htmlId: "p2", name: "CAF-PATRONATO", imageUrl: "", url: "", order: 2, status: "published" },
    { htmlId: "p3", name: "OMEGA", imageUrl: "", url: "", order: 3, status: "published" }
  ];
  for (const p of partners) {
    const existing = await db.collection("partners").where("htmlId", "==", p.htmlId).get();
    if (existing.empty) {
      await db.collection("partners").add({ ...p, createdAt: now, updatedAt: now });
      console.log(`✅ partners/${p.htmlId}`);
    }
  }

  console.log("✅ Terminé");
  process.exit(0);
})();