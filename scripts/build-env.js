// scripts/build-env.js
// Génère assets/js/env.js à partir du fichier .env
// Usage : node scripts/build-env.js
const fs = require("fs");
const path = require("path");

const ENV_FILE = path.resolve(__dirname, "..", ".env");
const OUT_FILE = path.resolve(__dirname, "..", "assets", "js", "env.js");

if (!fs.existsSync(ENV_FILE)) {
  console.error("❌ Fichier .env introuvable. Copiez .env.example vers .env.");
  process.exit(1);
}

const env = {};
fs.readFileSync(ENV_FILE, "utf8")
  .split(/\r?\n/)
  .forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const idx = trimmed.indexOf("=");
    if (idx === -1) return;
    const key = trimmed.slice(0, idx).trim();
    let value = trimmed.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    env[key] = value;
  });

const FORBIDDEN = ["CLOUDINARY_API_SECRET", "FIREBASE_SERVICE_ACCOUNT", "FIREBASE_PRIVATE_KEY"];
FORBIDDEN.forEach(k => {
  if (env[k]) {
    console.error(`❌ ${k} ne doit JAMAIS être dans .env (frontend).`);
    process.exit(1);
  }
});

const content = `// ⚠️ Fichier généré automatiquement — NE PAS MODIFIER À LA MAIN
// Source : .env → scripts/build-env.js
export const ENV = ${JSON.stringify(env, null, 2)};
`;

fs.writeFileSync(OUT_FILE, content, "utf8");
console.log(`✅ ${OUT_FILE} généré (${Object.keys(env).length} variables).`);