// assets/js/admin/admin-common.js
import { t, initLanguage, setLanguage } from "../language.js";
import { guardAdminPage, logoutAdmin } from "./auth-guard.js";

export async function initAdminPage(active) {
  await initLanguage();
  const user = await guardAdminPage();
  renderShell(active, user);
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
  window.addEventListener("languagechange", () => renderShell(active, user));
}

function renderShell(active, user) {
  const shell = document.getElementById("admin-shell");
  if (!shell) return;
  const links = [
    { id: "dashboard", href: "/admin/dashboard.html", label: t("admin.dashboard.title"), icon: "layout-dashboard" },
    { id: "services", href: "/admin/services.html", label: t("admin.dashboard.services"), icon: "briefcase" },
    { id: "events", href: "/admin/events.html", label: t("admin.dashboard.events"), icon: "calendar" },
    { id: "calendar", href: "/admin/calendar.html", label: t("admin.dashboard.calendar"), icon: "calendar-days" },
    { id: "testimonials", href: "/admin/testimonials.html", label: t("admin.dashboard.testimonials"), icon: "message-square" },
    { id: "articles", href: "/admin/articles.html", label: t("admin.dashboard.articles"), icon: "file-text" },
    { id: "videos", href: "/admin/videos.html", label: t("admin.dashboard.videos"), icon: "video" }
  ];
  shell.innerHTML = `
    <div class="flex min-h-screen">
      <aside class="admin-sidebar w-64 shrink-0 hidden lg:flex flex-col p-4">
        <div class="font-editorial text-xl font-bold mb-8 px-2">KAMITE <span class="text-[#A52A45]">CAF</span></div>
        <nav class="space-y-1 flex-1">
          ${links.map(l => `<a href="${l.href}" class="${l.id === active ? "active" : ""}"><i data-lucide="${l.icon}"></i> ${l.label}</a>`).join("")}
        </nav>
        <a href="/index.html" class="btn-outline mt-4 justify-center text-sm"><i data-lucide="globe"></i> ${t("admin.dashboard.backToSite")}</a>
        <button id="logout-btn" class="btn-outline mt-2 justify-center text-sm"><i data-lucide="log-out"></i> ${t("admin.dashboard.logout")}</button>
      </aside>
      <div class="flex-1 min-w-0">
        <header class="bg-white border-b border-[#eee7e0] px-4 lg:px-8 h-16 flex items-center justify-between">
          <h1 class="font-bold text-lg text-[#800020]">${links.find(l => l.id === active)?.label || t("admin.dashboard.title")}</h1>
          <div class="flex items-center gap-3">
            <div class="flex items-center gap-1" role="group" aria-label="Langue">
              <button class="lang-btn" data-lang="fr">🇫🇷</button>
              <button class="lang-btn" data-lang="it">🇮🇹</button>
            </div>
            <span class="text-sm text-[#78716C] hidden sm:inline">${user.email}</span>
          </div>
        </header>
        <main id="admin-content" class="p-4 lg:p-8"></main>
      </div>
    </div>
  `;
  document.getElementById("logout-btn")?.addEventListener("click", logoutAdmin);
  window.lucide?.createIcons();
}