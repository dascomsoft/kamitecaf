// assets/js/admin/admin-settings.js
import { db } from "../firebase.js";
import { doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { t } from "../language.js";

export async function initSettingsAdmin() {
  const content = document.getElementById("admin-content");
  content.innerHTML = `<p class="state-loading">${t("admin.common.loading")}</p>`;

  let s = {};
  try {
    const snap = await getDoc(doc(db, "settings", "main"));
    if (snap.exists()) s = snap.data();
  } catch (e) { console.error(e); }

  const v = (obj, path) => path.split(".").reduce((o, k) => (o || {})[k], obj) || "";

  content.innerHTML = `
    <form id="settings-form" class="space-y-6 max-w-4xl">

      <!-- TOPBAR -->
      <div class="card p-6">
        <h2 class="font-bold text-lg mb-4 text-[#800020]">Topbar (bandeau noir)</h2>
        <div class="grid sm:grid-cols-2 gap-4">
          <div><label class="form-label">Texte à gauche</label><input class="form-input" name="topbar.authLabel" value="${escapeAttr(v(s, "topbar.authLabel"))}"></div>
          <div><label class="form-label">Texte à droite</label><input class="form-input" name="topbar.call" value="${escapeAttr(v(s, "topbar.call"))}"></div>
          <div><label class="form-label">Numéro de téléphone (sans espaces)</label><input class="form-input" name="topbar.phone" value="${escapeAttr(v(s, "topbar.phone"))}"></div>
        </div>
      </div>

      <!-- HERO -->
      <div class="card p-6">
        <h2 class="font-bold text-lg mb-4 text-[#800020]">Hero (accueil)</h2>
        <div class="space-y-4">
          <div><label class="form-label">Badge autorisation</label><input class="form-input" name="hero.authLabel" value="${escapeAttr(v(s, "hero.authLabel"))}"></div>
          <div><label class="form-label">Badge secondaire</label><input class="form-input" name="hero.badge" value="${escapeAttr(v(s, "hero.badge"))}"></div>
          <div><label class="form-label">Titre principal</label><textarea class="form-input" name="hero.title" rows="2">${escapeHtml(v(s, "hero.title"))}</textarea></div>
          <div><label class="form-label">Sous-titre</label><textarea class="form-input" name="hero.subtitle" rows="2">${escapeHtml(v(s, "hero.subtitle"))}</textarea></div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div><label class="form-label">CTA principal</label><input class="form-input" name="hero.ctaPrimary" value="${escapeAttr(v(s, "hero.ctaPrimary"))}"></div>
            <div><label class="form-label">CTA secondaire</label><input class="form-input" name="hero.ctaSecondary" value="${escapeAttr(v(s, "hero.ctaSecondary"))}"></div>
          </div>
        </div>
      </div>

      <!-- STATS -->
      <div class="card p-6">
        <h2 class="font-bold text-lg mb-4 text-[#800020]">Chiffres clés</h2>
        <div class="grid sm:grid-cols-2 gap-4">
          <div><label class="form-label">ISEE (chiffre)</label><input class="form-input" name="stats.isee" value="${escapeAttr(v(s, "stats.isee"))}"></div>
          <div><label class="form-label">ISEE (label)</label><input class="form-input" name="stats.iseeLabel" value="${escapeAttr(v(s, "stats.iseeLabel"))}"></div>
          <div><label class="form-label">730 (chiffre)</label><input class="form-input" name="stats.m730" value="${escapeAttr(v(s, "stats.m730"))}"></div>
          <div><label class="form-label">730 (label)</label><input class="form-input" name="stats.m730Label" value="${escapeAttr(v(s, "stats.m730Label"))}"></div>
          <div><label class="form-label">Langues (chiffre)</label><input class="form-input" name="stats.languages" value="${escapeAttr(v(s, "stats.languages"))}"></div>
          <div><label class="form-label">Langues (label)</label><input class="form-input" name="stats.languagesLabel" value="${escapeAttr(v(s, "stats.languagesLabel"))}"></div>
          <div><label class="form-label">Depuis (chiffre)</label><input class="form-input" name="stats.since" value="${escapeAttr(v(s, "stats.since"))}"></div>
          <div><label class="form-label">Depuis (label)</label><input class="form-input" name="stats.sinceLabel" value="${escapeAttr(v(s, "stats.sinceLabel"))}"></div>
        </div>
      </div>

      <!-- INTRO -->
      <div class="card p-6">
        <h2 class="font-bold text-lg mb-4 text-[#800020]">Introduction</h2>
        <div class="space-y-4">
          <div><label class="form-label">Titre</label><input class="form-input" name="intro.title" value="${escapeAttr(v(s, "intro.title"))}"></div>
          <div><label class="form-label">Texte</label><textarea class="form-input" name="intro.text" rows="3">${escapeHtml(v(s, "intro.text"))}</textarea></div>
        </div>
      </div>

      <!-- EVENTS — AGENDA -->
      <div class="card p-6">
        <h2 class="font-bold text-lg mb-4 text-[#800020]">Événements — Prochains rendez-vous</h2>
        <div class="space-y-4">
          <div><label class="form-label">Titre</label><input class="form-input" name="events.agendaTitle" value="${escapeAttr(v(s, "events.agendaTitle"))}"></div>
          <div><label class="form-label">Texte</label><textarea class="form-input" name="events.agendaText" rows="3">${escapeHtml(v(s, "events.agendaText"))}</textarea></div>
        </div>
      </div>

      <!-- EVENTS — FAQ -->
      <div class="card p-6">
        <h2 class="font-bold text-lg mb-4 text-[#800020]">Événements — FAQ</h2>
        <div class="space-y-4">
          <div><label class="form-label">Titre de la section</label><input class="form-input" name="events.faqTitle" value="${escapeAttr(v(s, "events.faqTitle"))}"></div>
          <div class="border-t border-[#eee7e0] pt-4">
            <h3 class="font-bold text-sm mb-2">Question 1</h3>
            <div class="grid sm:grid-cols-2 gap-4">
              <div><label class="form-label">Question</label><input class="form-input" name="events.faq1q" value="${escapeAttr(v(s, "events.faq1q"))}"></div>
              <div><label class="form-label">Réponse</label><textarea class="form-input" name="events.faq1a" rows="2">${escapeHtml(v(s, "events.faq1a"))}</textarea></div>
            </div>
          </div>
          <div class="border-t border-[#eee7e0] pt-4">
            <h3 class="font-bold text-sm mb-2">Question 2</h3>
            <div class="grid sm:grid-cols-2 gap-4">
              <div><label class="form-label">Question</label><input class="form-input" name="events.faq2q" value="${escapeAttr(v(s, "events.faq2q"))}"></div>
              <div><label class="form-label">Réponse</label><textarea class="form-input" name="events.faq2a" rows="2">${escapeHtml(v(s, "events.faq2a"))}</textarea></div>
            </div>
          </div>
          <div class="border-t border-[#eee7e0] pt-4">
            <h3 class="font-bold text-sm mb-2">Question 3</h3>
            <div class="grid sm:grid-cols-2 gap-4">
              <div><label class="form-label">Question</label><input class="form-input" name="events.faq3q" value="${escapeAttr(v(s, "events.faq3q"))}"></div>
              <div><label class="form-label">Réponse</label><textarea class="form-input" name="events.faq3a" rows="2">${escapeHtml(v(s, "events.faq3a"))}</textarea></div>
            </div>
          </div>
        </div>
      </div>

      <!-- FAQ ACCUEIL / À PROPOS -->
      <div class="card p-6">
        <h2 class="font-bold text-lg mb-4 text-[#800020]">FAQ (accueil / à propos)</h2>
        <div class="space-y-4">
          <div class="grid sm:grid-cols-2 gap-4">
            <div><label class="form-label">Question 1</label><input class="form-input" name="faq.faq1q" value="${escapeAttr(v(s, "faq.faq1q"))}"></div>
            <div><label class="form-label">Réponse 1</label><textarea class="form-input" name="faq.faq1a" rows="2">${escapeHtml(v(s, "faq.faq1a"))}</textarea></div>
          </div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div><label class="form-label">Question 2</label><input class="form-input" name="faq.faq2q" value="${escapeAttr(v(s, "faq.faq2q"))}"></div>
            <div><label class="form-label">Réponse 2</label><textarea class="form-input" name="faq.faq2a" rows="2">${escapeHtml(v(s, "faq.faq2a"))}</textarea></div>
          </div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div><label class="form-label">Question 3</label><input class="form-input" name="faq.faq3q" value="${escapeAttr(v(s, "faq.faq3q"))}"></div>
            <div><label class="form-label">Réponse 3</label><textarea class="form-input" name="faq.faq3a" rows="2">${escapeHtml(v(s, "faq.faq3a"))}</textarea></div>
          </div>
        </div>
      </div>

      <!-- FOOTER -->
      <div class="card p-6">
        <h2 class="font-bold text-lg mb-4 text-[#800020]">Pied de page</h2>
        <div class="space-y-4">
          <div><label class="form-label">Tagline</label><input class="form-input" name="footer.tagline" value="${escapeAttr(v(s, "footer.tagline"))}"></div>
          <div><label class="form-label">Adresse</label><input class="form-input" name="footer.address" value="${escapeAttr(v(s, "footer.address"))}"></div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div><label class="form-label">Téléphone fixe</label><input class="form-input" name="footer.phone" value="${escapeAttr(v(s, "footer.phone"))}"></div>
            <div><label class="form-label">Email</label><input class="form-input" name="footer.email" value="${escapeAttr(v(s, "footer.email"))}"></div>
          </div>
        </div>
      </div>

      <div class="flex gap-3">
        <button type="submit" class="btn-primary">Enregistrer</button>
      </div>
      <p id="form-status" class="text-sm hidden"></p>
    </form>
  `;

  document.getElementById("settings-form").addEventListener("submit", async e => {
    e.preventDefault();
    const f = e.target;
    const status = document.getElementById("form-status");
    const get = name => f.querySelector(`[name="${name}"]`)?.value?.trim() || "";

    const data = {
      topbar: { authLabel: get("topbar.authLabel"), call: get("topbar.call"), phone: get("topbar.phone") },
      hero: { authLabel: get("hero.authLabel"), badge: get("hero.badge"), title: get("hero.title"), subtitle: get("hero.subtitle"), ctaPrimary: get("hero.ctaPrimary"), ctaSecondary: get("hero.ctaSecondary") },
      stats: { isee: get("stats.isee"), iseeLabel: get("stats.iseeLabel"), m730: get("stats.m730"), m730Label: get("stats.m730Label"), languages: get("stats.languages"), languagesLabel: get("stats.languagesLabel"), since: get("stats.since"), sinceLabel: get("stats.sinceLabel") },
      intro: { title: get("intro.title"), text: get("intro.text") },
      events: {
        agendaTitle: get("events.agendaTitle"),
        agendaText: get("events.agendaText"),
        faqTitle: get("events.faqTitle"),
        faq1q: get("events.faq1q"), faq1a: get("events.faq1a"),
        faq2q: get("events.faq2q"), faq2a: get("events.faq2a"),
        faq3q: get("events.faq3q"), faq3a: get("events.faq3a")
      },
      faq: {
        faq1q: get("faq.faq1q"), faq1a: get("faq.faq1a"),
        faq2q: get("faq.faq2q"), faq2a: get("faq.faq2a"),
        faq3q: get("faq.faq3q"), faq3a: get("faq.faq3a")
      },
      footer: { tagline: get("footer.tagline"), address: get("footer.address"), phone: get("footer.phone"), email: get("footer.email") },
      updatedAt: serverTimestamp()
    };

    try {
      await setDoc(doc(db, "settings", "main"), data, { merge: true });
      status.textContent = "✅ Paramètres enregistrés.";
      status.className = "text-sm text-green-700 bg-green-50 p-3 rounded-lg";
      status.classList.remove("hidden");
    } catch (err) {
      console.error(err);
      status.textContent = "❌ Erreur : " + (err.message || "");
      status.className = "text-sm text-red-700 bg-red-50 p-3 rounded-lg";
      status.classList.remove("hidden");
    }
  });

  window.lucide?.createIcons();
}

function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
function escapeAttr(s = "") { return escapeHtml(s); }