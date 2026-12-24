// scripts/add-favicon.js
// Ajoute le favicon à toutes les pages HTML si absent
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");

const FAVICON_LINES = `  <link rel="icon" type="image/png" href="/assets/images/kamitelogo.png">
  <link rel="apple-touch-icon" href="/assets/images/kamitelogo.png">
`;

const files = [
  "index.html", "a-propos.html", "services.html", "calendrier.html",
  "temoignages.html", "eventi.html", "actualites.html", "contact.html",
  "admin/login.html", "admin/dashboard.html", "admin/services.html",
  "admin/events.html", "admin/calendar.html", "admin/testimonials.html",
  "admin/articles.html", "admin/videos.html"
];

let count = 0;
files.forEach(f => {
  const full = path.join(ROOT, f);
  if (!fs.existsSync(full)) { console.warn(`⚠️  ${f} introuvable`); return; }
  let content = fs.readFileSync(full, "utf8");
  if (content.includes('rel="icon"')) { console.log(`✓ ${f} déjà OK`); return; }
  // Insérer juste avant </head>
  content = content.replace("</head>", `${FAVICON_LINES}</head>`);
  fs.writeFileSync(full, content, "utf8");
  console.log(`✅ ${f} mis à jour`);
  count++;
});

console.log(`\n${count} fichier(s) mis à jour.`);