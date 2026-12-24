# KAMITE CAF — Site bilingue FR/IT

Site institutionnel premium avec contenu en dur dans le HTML + surcharges Firestore + administration complète.

## Stack
HTML5 · Tailwind CSS (CDN) · JS Vanilla ES Modules · AOS · Lucide · Firebase Auth + Firestore · Cloudinary · YouTube

## Installation

### 1. Variables d'environnement
```bash
cp .env.example .env
# Remplir les valeurs (API Key Firebase, UID admin, etc.)
node scripts/build-env.js
```

### 2. Firebase
1. Console Firebase → **Paramètres → Vos apps → SDK Web** → copier `apiKey`
2. Renseigner `FIREBASE_API_KEY` dans `.env`
3. Créer un utilisateur dans **Authentication → Ajouter un utilisateur**
4. Copier son **UID** → renseigner `ADMIN_UID` dans `.env`
5. Déployer les règles :
```bash
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules
```

### 3. Cloudinary
- Cloud Name : `dctnt4h0e`
- Preset unsigned : `kamite_caf_images` (formats JPG/PNG/WebP/GIF, max 5 Mo, dossier `kamite-caf`)
- Incoming transformation recommandée : `c_limit,w_1600,h_1600,q_auto,f_auto`

### 4. Déploiement
```bash
firebase deploy
```

## Fonctionnement

### Contenu en dur
Tous les contenus (services, événements, calendrier, témoignages, actualités, vidéos) sont écrits en dur dans le HTML. Ils s'affichent instantanément (0 ms).

### Surcharges Firestore
Le propriétaire peut modifier, supprimer ou ajouter des contenus via `/admin/`. Les modifications sont sauvegardées dans Firestore et **prioritaires** sur le HTML en dur.

Au chargement :
1. Le HTML en dur s'affiche immédiatement.
2. En arrière-plan, Firestore est interrogé.
3. Si Firestore contient des documents avec un `htmlId` correspondant, ils remplacent le HTML.
4. Si `status === "deleted"`, le contenu HTML est masqué.
5. Si `htmlId` est nouveau, le contenu est ajouté.

### Bilingue
- Défaut : **FR**
- Bascule : drapeaux 🇫🇷 / 🇮🇹 dans le header
- Persistance : `localStorage.kamite_lang`
- Textes : `translations/{fr,it}.json` + `data-i18n`
- Contenus Firestore : champs `{ fr, it }`

### Administration
- URL : `/admin/login.html`
- Modules : Services, Événements, Calendrier, Témoignages, Articles, Vidéos
- Upload images : Cloudinary (preset unsigned)
- Vidéos : YouTube (URL uniquement)

### Sécurité
- Lecture publique des surcharges : tous les documents
- Écriture : UID admin uniquement
- Validation des champs dans `firestore.rules`
- Aucune clé privée exposée (`.env` ignoré par Git)
- API Key Firebase = publique par nature (sécurité réelle = règles Firestore)

## Placeholders à compléter par le client
- Logo officiel (fichier image)
- Image hero
- Images des 12 services
- Images des 6 événements
- Photos du team
- Logos partenaires (CAF UGL, CAF-PATRONATO, OMEGA)
- Horaires d'ouverture
- Chiffres clés réels (années d'expérience, clients, etc.)
- Témoignages réels (à saisir via `/admin/testimonials.html`)
- Articles réels (à saisir via `/admin/articles.html`)
- Vidéos YouTube réelles (à saisir via `/admin/videos.html`)

## Suppression d'images Cloudinary
Le preset unsigned ne permet pas la suppression distante. Options :
- Suppression manuelle via Cloudinary Console
- Cloud Function Firebase `deleteCloudinaryImage` (recommandée en production)