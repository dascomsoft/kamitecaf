// scripts/seed-all.js
// Initialise Firestore avec tous les contenus HTML en dur.
// Usage : node scripts/seed-all.js
// Prérequis : serviceAccountKey.json à la racine (Firebase Console → Comptes de service)

const admin = require("firebase-admin");
const path = require("path");

const serviceAccount = require(path.resolve(__dirname, "..", "serviceAccountKey.json"));
admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const db = admin.firestore();

const now = admin.firestore.FieldValue.serverTimestamp();

// ============================================================
// SERVICES (12)
// ============================================================
const services = [
  { htmlId: "isee-ordinario", title: { fr: "ISEE Ordinaire", it: "ISEE Ordinario" }, description: { fr: "Attestation ISEE pour l'accès aux prestations sociales et familiales.", it: "Attestazione ISEE per l'accesso alle prestazioni sociali e familiari." }, icon: "file-text", order: 1, status: "published" },
  { htmlId: "isee-universitario", title: { fr: "ISEE Universitaire", it: "ISEE Universitario" }, description: { fr: "Attestation ISEE pour les bourses et les services universitaires.", it: "Attestazione ISEE per borse di studio e servizi universitari." }, icon: "graduation-cap", order: 2, status: "published" },
  { htmlId: "730", title: { fr: "Modèle 730", it: "Modello 730" }, description: { fr: "Déclaration des revenus simplifiée pour les salariés et les retraités.", it: "Dichiarazione dei redditi semplificata per lavoratori dipendenti e pensionati." }, icon: "receipt", order: 3, status: "published" },
  { htmlId: "naspi", title: { fr: "NASPI", it: "NASPI" }, description: { fr: "Demande d'allocation de chômage auprès de l'INPS.", it: "Domanda di indennità di disoccupazione presso l'INPS." }, icon: "briefcase", order: 4, status: "published" },
  { htmlId: "consulenza", title: { fr: "Service Conseil", it: "Servizio Consulenza" }, description: { fr: "Conseil personnalisé pour vos démarches fiscales et administratives.", it: "Consulenza personalizzata per le tue pratiche fiscali e amministrative." }, icon: "message-square", order: 5, status: "published" },
  { htmlId: "cittadinanza", title: { fr: "Citoyenneté italienne", it: "Cittadinanza Italiana" }, description: { fr: "Accompagnement pour la demande de citoyenneté par résidence ou mariage.", it: "Accompagnamento per la domanda di cittadinanza per residenza o matrimonio." }, icon: "award", order: 6, status: "published" },
  { htmlId: "partita-iva", title: { fr: "Gestion Partita Iva", it: "Gestione Partita Iva" }, description: { fr: "Ouverture, gestion et fermeture de votre numéro de TVA.", it: "Apertura, gestione e chiusura della tua Partita Iva." }, icon: "building", order: 7, status: "published" },
  { htmlId: "unico-piva", title: { fr: "Modèle Unique P.Iva", it: "Modello Unico P.Iva" }, description: { fr: "Déclaration des revenus pour les titulaires de Partita Iva.", it: "Dichiarazione dei redditi per titolari di Partita Iva." }, icon: "calculator", order: 8, status: "published" },
  { htmlId: "maternita", title: { fr: "Allocation de maternité", it: "Assegno di Maternità" }, description: { fr: "Demande d'allocation de maternité auprès de l'INPS.", it: "Domanda di assegno di maternità presso l'INPS." }, icon: "baby", order: 9, status: "published" },
  { htmlId: "assegno-unico", title: { fr: "Allocation unique", it: "Assegno Unico" }, description: { fr: "Demande d'allocation unique pour les enfants à charge.", it: "Domanda di assegno unico per figli a carico." }, icon: "users", order: 10, status: "published" },
  { htmlId: "carta-acquisti", title: { fr: "Carte d'achat", it: "Carta Acquisti" }, description: { fr: "Demande de la Carta Acquisti pour les personnes âgées ou familles.", it: "Domanda della Carta Acquisti per anziani o famiglie." }, icon: "shopping-cart", order: 11, status: "published" },
  { htmlId: "permesso", title: { fr: "Titre de séjour", it: "Permesso di Soggiorno" }, description: { fr: "Accompagnement pour la demande et le renouvellement du titre de séjour.", it: "Accompagnamento per domanda e rinnovo del permesso di soggiorno." }, icon: "id-card", order: 12, status: "published" }
];

// ============================================================
// ÉVÉNEMENTS (6)
// ============================================================
const events = [
  { htmlId: "e1", title: { fr: "Workshop Alessandria", it: "Workshop Alessandria" }, description: { fr: "Nous ne nous limitons pas à gérer vos démarches. Nous vous aidons à comprendre le système, connaître vos droits et conquérir votre autonomie.", it: "Non ci limitiamo a gestire le tue pratiche. Ti aiutiamo a comprendere il sistema, conoscere i tuoi diritti e conquistare la tua autonomia." }, order: 1, status: "published" },
  { htmlId: "e2", title: { fr: "Workshop Vallée d'Aoste", it: "Workshop Vallée d'Aosta" }, description: { fr: "Nous ne nous limitons pas à gérer vos démarches. Nous vous aidons à comprendre le système, connaître vos droits et conquérir votre autonomie.", it: "Non ci limitiamo a gestire le tue pratiche. Ti aiutiamo a comprendere il sistema, conoscere i tuoi diritti e conquistare la tua autonomia." }, order: 2, status: "published" },
  { htmlId: "e3", title: { fr: "Webinar Torino", it: "Webinar Torino" }, description: { fr: "Nous ne nous limitons pas à gérer vos démarches. Nous vous aidons à comprendre le système, connaître vos droits et conquérir votre autonomie.", it: "Non ci limitiamo a gestire le tue pratiche. Ti aiutiamo a comprendere il sistema, conoscere i tuoi diritti e conquistare la tua autonomia." }, order: 3, status: "published" },
  { htmlId: "e4", title: { fr: "Sport Event", it: "Sport Event" }, description: { fr: "Nous ne nous limitons pas à gérer vos démarches. Nous vous aidons à comprendre le système, connaître vos droits et conquérir votre autonomie.", it: "Non ci limitiamo a gestire le tue pratiche. Ti aiutiamo a comprendere il sistema, conoscere i tuoi diritti e conquistare la tua autonomia." }, order: 4, status: "published" },
  { htmlId: "e5", title: { fr: "Workshop Casa del Mondo", it: "Workshop Casa del Mondo" }, description: { fr: "Nous ne nous limitons pas à gérer vos démarches. Nous vous aidons à comprendre le système, connaître vos droits et conquérir votre autonomie.", it: "Non ci limitiamo a gestire le tue pratiche. Ti aiutiamo a comprendere il sistema, conoscere i tuoi diritti e conquistare la tua autonomia." }, order: 5, status: "published" },
  { htmlId: "e6", title: { fr: "AECT Coaching", it: "AECT Coaching" }, description: { fr: "Nous ne nous limitons pas à gérer vos démarches. Nous vous aidons à comprendre le système, connaître vos droits et conquérir votre autonomie.", it: "Non ci limitiamo a gestire le tue pratiche. Ti aiutiamo a comprendere il sistema, conoscere i tuoi diritti e conquistare la tua autonomia." }, order: 6, status: "published" }
];

// ============================================================
// CALENDRIER (15)
// ============================================================
const calendar = [
  { htmlId: "c1", title: { fr: "Renouvellement ISEE 2027", it: "Rinnovo ISEE 2027" }, description: { fr: "L'attestation ISEE 2026 expire le 31 décembre 2026.", it: "L'attestazione ISEE 2026 scade il 31 dicembre 2026." }, category: "social" },
  { htmlId: "c2", title: { fr: "ISEE pour Allocation Unique", it: "ISEE per Assegno Unico" }, description: { fr: "Avant le 30 juin 2027, récupération des arriérés depuis mars ; au-delà, perception du minimum.", it: "Entro il 30 giugno 2027 si recuperano gli arretrati da marzo; oltre si percepisce il minimo." }, category: "social" },
  { htmlId: "c3", title: { fr: "Modèle RED / ACC.AS-PS", it: "Modello RED / ACC.AS-PS" }, description: { fr: "Déclarations de revenus et de responsabilité INPS relatives à l'année précédente.", it: "Dichiarazioni reddituali e di responsabilità INPS riferite all'anno precedente." }, category: "fiscal" },
  { htmlId: "c4", title: { fr: "Certification Unique (CU)", it: "Certificazione Unica (CU)" }, description: { fr: "Remise au travailleur/pensionné et envoi électronique à l'Agence des Impôts.", it: "Consegna al lavoratore/pensionato e invio telematico all'Agenzia delle Entrate." }, category: "fiscal" },
  { htmlId: "c5", title: { fr: "APE Sociale (fenêtres)", it: "APE Sociale (Finestre)" }, description: { fr: "Fenêtres de dépôt des demandes pour l'anticipation pension.", it: "Finestre di presentazione domande per l'anticipo pensionistico." }, category: "social" },
  { htmlId: "c6", title: { fr: "Précompilée 730 / Revenus", it: "Precompilata 730 / Redditi" }, description: { fr: "Disponibilité en ligne des modèles précompilés sur le portail de l'Agence des Impôts.", it: "Disponibilità online dei modelli precompilati sul portale Agenzia delle Entrate." }, category: "fiscal" },
  { htmlId: "c7", title: { fr: "IMU (Acompte et Solde)", it: "IMU (Acconto e Saldo)" }, description: { fr: "Versement de la première tranche (ou solution unique) et solde selon les délibérations communales.", it: "Versamento prima rata (o soluzione unica) e saldo secondo delibere comunali." }, category: "fiscal" },
  { htmlId: "c8", title: { fr: "Solde et 1er Acompte IRPEF", it: "Saldo e 1° Acconto IRPEF" }, description: { fr: "Prorogeable au 30 juillet 2027 avec majoration de 0,40%.", it: "Prorogabile al 30 luglio 2027 con maggiorazione dello 0,40%." }, category: "fiscal" },
  { htmlId: "c9", title: { fr: "Modèle 730/2027", it: "Modello 730/2027" }, description: { fr: "Date limite d'envoi électronique via CAF, substitut ou précompilée.", it: "Termine ultimo per l'invio telematico tramite CAF, sostituto o precompilata." }, category: "fiscal" },
  { htmlId: "c10", title: { fr: "Modèle Revenus PF (Unique)", it: "Modello Redditi PF (Unico)" }, description: { fr: "Reporté du 31 octobre (dimanche) et 1er novembre (férié).", it: "Slitta dal 31 ottobre (domenica) e 1° novembre (festivo)." }, category: "fiscal" },
  { htmlId: "c11", title: { fr: "2e Acompte IRPEF", it: "2° Acconto IRPEF" }, description: { fr: "Pour les contribuables avec Modèle Revenus PF ou 730 sans substitut d'impôt.", it: "Per contribuenti con Modello Redditi PF o 730 senza sostituto d'imposta." }, category: "fiscal" },
  { htmlId: "c12", title: { fr: "Bonus Nouveaux Nés / Crèche", it: "Bonus Nuovi Nati / Nido" }, description: { fr: "Bonus nouveaux nés dans les 120 jours de l'événement ; Bonus Crèche avant fin d'année.", it: "Bonus nuovi nati entro 120 giorni dall'evento; Bonus Nido entro fine anno." }, category: "social" },
  { htmlId: "c13", title: { fr: "Demande NASpI", it: "Domanda NASpI" }, description: { fr: "Dans les 68 jours suivant la cessation du travail (décorre du 8e jour si envoyée dans les 8 jours).", it: "Entro 68 giorni dalla cessazione del lavoro (decorre dall'8° giorno se inviata entro 8 giorni)." }, category: "social" },
  { htmlId: "c14", title: { fr: "Permis de Séjour", it: "Permesso di Soggiorno" }, description: { fr: "De -60 à +60 jours par rapport à la date d'expiration indiquée sur le titre de séjour.", it: "Da -60 a +60 giorni rispetto alla data di scadenza indicata sul titolo di soggiorno." }, category: "immigration" },
  { htmlId: "c15", title: { fr: "Citoyenneté Italienne", it: "Cittadinanza Italiana" }, description: { fr: "Présentable en ligne dès l'obtention des conditions de résidence ou de mariage.", it: "Presentabile online al raggiungimento dei requisiti di residenza o matrimonio." }, category: "immigration" }
];

// ============================================================
// TÉMOIGNAGES (3)
// ============================================================
const testimonials = [
  { htmlId: "t1", name: "— À compléter", message: { fr: "Témoignage à compléter par le propriétaire via l'espace d'administration.", it: "Testimonianza da completare da parte del proprietario tramite l'area di amministrazione." }, status: "published" },
  { htmlId: "t2", name: "— À compléter", message: { fr: "Témoignage à compléter par le propriétaire via l'espace d'administration.", it: "Testimonianza da completare da parte del proprietario tramite l'area di amministrazione." }, status: "published" },
  { htmlId: "t3", name: "— À compléter", message: { fr: "Témoignage à compléter par le propriétaire via l'espace d'administration.", it: "Testimonianza da completare da parte del proprietario tramite l'area di amministrazione." }, status: "published" }
];

// ============================================================
// ARTICLES (3)
// ============================================================
const articles = [
  { htmlId: "a1", title: { fr: "Article à compléter", it: "Articolo da completare" }, excerpt: { fr: "Contenu à compléter par le propriétaire via l'espace d'administration.", it: "Contenuto da completare da parte del proprietario tramite l'area di amministrazione." }, category: { fr: "Fiscalité", it: "Fiscalità" }, content: { fr: "Contenu à compléter par le propriétaire via l'espace d'administration.", it: "Contenuto da completare da parte del proprietario tramite l'area di amministrazione." }, status: "published" },
  { htmlId: "a2", title: { fr: "Article à compléter", it: "Articolo da completare" }, excerpt: { fr: "Contenu à compléter par le propriétaire via l'espace d'administration.", it: "Contenuto da completare da parte del proprietario tramite l'area di amministrazione." }, category: { fr: "Social", it: "Sociale" }, content: { fr: "Contenu à compléter par le propriétaire via l'espace d'administration.", it: "Contenuto da completare da parte del proprietario tramite l'area di amministrazione." }, status: "published" },
  { htmlId: "a3", title: { fr: "Article à compléter", it: "Articolo da completare" }, excerpt: { fr: "Contenu à compléter par le propriétaire via l'espace d'administration.", it: "Contenuto da completare da parte del proprietario tramite l'area di amministrazione." }, category: { fr: "Immigration", it: "Immigrazione" }, content: { fr: "Contenu à compléter par le propriétaire via l'espace d'administration.", it: "Contenuto da completare da parte del proprietario tramite l'area di amministrazione." }, status: "published" }
];

// ============================================================
// VIDÉOS (1)
// ============================================================
const videos = [
  { htmlId: "v1", title: { fr: "Vidéo à compléter", it: "Video da completare" }, youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", status: "published" }
];

// ============================================================
// IMPORT
// ============================================================
async function seedCollection(collectionName, items) {
  const existing = await db.collection(collectionName).get();
  const existingHtmlIds = new Set();
  existing.forEach(doc => {
    if (doc.data().htmlId) existingHtmlIds.add(doc.data().htmlId);
  });

  let created = 0;
  let skipped = 0;

  for (const item of items) {
    if (existingHtmlIds.has(item.htmlId)) {
      console.log(`  ⏭️  ${collectionName}/${item.htmlId} existe déjà`);
      skipped++;
      continue;
    }
    await db.collection(collectionName).add({
      ...item,
      createdAt: now,
      updatedAt: now
    });
    console.log(`  ✅ ${collectionName}/${item.htmlId} créé`);
    created++;
  }
  console.log(`  → ${created} créé(s), ${skipped} ignoré(s)\n`);
}

(async () => {
  console.log("🚀 Initialisation de Firestore...\n");
  console.log("📦 Services :");
  await seedCollection("services", services);
  console.log("📦 Événements :");
  await seedCollection("events", events);
  console.log("📦 Calendrier :");
  await seedCollection("calendar", calendar);
  console.log("📦 Témoignages :");
  await seedCollection("testimonials", testimonials);
  console.log("📦 Articles :");
  await seedCollection("articles", articles);
  console.log("📦 Vidéos :");
  await seedCollection("videos", videos);
  console.log("✅ Terminé.");
  process.exit(0);
})();