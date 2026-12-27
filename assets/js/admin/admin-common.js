// // assets/js/admin/admin-common.js
// import { t, initLanguage, setLanguage } from "../language.js";
// import { guardAdminPage, logoutAdmin } from "./auth-guard.js";

// export async function initAdminPage(active) {
//   await initLanguage();
//   const user = await guardAdminPage();
//   renderShell(active, user);
//   document.querySelectorAll(".lang-btn").forEach(btn => {
//     btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
//   });
//   window.addEventListener("languagechange", () => renderShell(active, user));
// }

// function renderShell(active, user) {
//   const shell = document.getElementById("admin-shell");
//   if (!shell) return;
//   const links = [
//     { id: "dashboard", href: "/admin/dashboard.html", label: t("admin.dashboard.title"), icon: "layout-dashboard" },
//     { id: "appointments", href: "/admin/appointments.html", label: t("admin.dashboard.appointments"), icon: "inbox" },
//     { id: "services", href: "/admin/services.html", label: t("admin.dashboard.services"), icon: "briefcase" },
//     { id: "events", href: "/admin/events.html", label: t("admin.dashboard.events"), icon: "calendar" },
//     { id: "calendar", href: "/admin/calendar.html", label: t("admin.dashboard.calendar"), icon: "calendar-days" },
//     { id: "testimonials", href: "/admin/testimonials.html", label: t("admin.dashboard.testimonials"), icon: "message-square" },
//     { id: "articles", href: "/admin/articles.html", label: t("admin.dashboard.articles"), icon: "file-text" },
//     { id: "videos", href: "/admin/videos.html", label: t("admin.dashboard.videos"), icon: "video" },
//     { id: "account", href: "/admin/account.html", label: t("admin.dashboard.account"), icon: "user" }
//   ];

//   shell.innerHTML = `
//     <div class="min-h-screen flex">
//       <div id="sidebar-overlay" class="fixed inset-0 bg-black/50 z-30 hidden lg:hidden"></div>
//       <aside id="admin-sidebar" class="admin-sidebar w-64 shrink-0 fixed lg:static inset-y-0 left-0 z-40 flex flex-col p-4 transform -translate-x-full lg:translate-x-0 transition-transform duration-200">
//         <div class="flex items-center justify-between mb-8 px-2">
//           <div class="font-editorial text-xl font-bold">KAMITE <span class="text-[#A52A45]">CAF</span></div>
//           <button id="close-sidebar-btn" class="lg:hidden text-white/70 hover:text-white p-1" aria-label="Fermer">
//             <i data-lucide="x"></i>
//           </button>
//         </div>
//         <nav class="space-y-1 flex-1 overflow-y-auto">
//           ${links.map(l => `<a href="${l.href}" class="${l.id === active ? "active" : ""}"><i data-lucide="${l.icon}"></i> ${l.label}</a>`).join("")}
//         </nav>
//         <a href="/index.html" class="btn-outline mt-4 justify-center text-sm"><i data-lucide="globe"></i> ${t("admin.dashboard.backToSite")}</a>
//         <button id="logout-btn" class="btn-outline mt-2 justify-center text-sm"><i data-lucide="log-out"></i> ${t("admin.dashboard.logout")}</button>
//       </aside>

//       <div class="flex-1 min-w-0 flex flex-col">
//         <header class="bg-white border-b border-[#eee7e0] px-4 lg:px-8 h-16 flex items-center justify-between sticky top-0 z-20">
//           <div class="flex items-center gap-2">
//             <button id="open-sidebar-btn" class="lg:hidden p-2 -ml-2" aria-label="Menu">
//               <i data-lucide="menu"></i>
//             </button>
//             <h1 class="font-bold text-lg text-[#800020] truncate">${links.find(l => l.id === active)?.label || t("admin.dashboard.title")}</h1>
//           </div>
//           <div class="flex items-center gap-2 flex-shrink-0">
//             <div class="flex items-center gap-1" role="group" aria-label="Langue">
//               <button class="lang-btn" data-lang="fr">🇫🇷</button>
//               <button class="lang-btn" data-lang="it">🇮🇹</button>
//             </div>
//             <span class="text-xs sm:text-sm text-[#78716C] hidden sm:inline max-w-[120px] truncate">${user.email}</span>
//           </div>
//         </header>
//         <main id="admin-content" class="p-4 lg:p-8 flex-1 overflow-x-hidden"></main>
//       </div>
//     </div>
//   `;

//   // Gestion sidebar mobile
//   const sidebar = document.getElementById("admin-sidebar");
//   const overlay = document.getElementById("sidebar-overlay");
//   const openBtn = document.getElementById("open-sidebar-btn");
//   const closeBtn = document.getElementById("close-sidebar-btn");

//   function openSidebar() {
//     sidebar.classList.remove("-translate-x-full");
//     overlay.classList.remove("hidden");
//     document.body.style.overflow = "hidden";
//   }
//   function closeSidebar() {
//     sidebar.classList.add("-translate-x-full");
//     overlay.classList.add("hidden");
//     document.body.style.overflow = "";
//   }

//   openBtn?.addEventListener("click", openSidebar);
//   closeBtn?.addEventListener("click", closeSidebar);
//   overlay?.addEventListener("click", closeSidebar);

//   sidebar.querySelectorAll("nav a").forEach(a => {
//     a.addEventListener("click", () => {
//       if (window.innerWidth < 1024) closeSidebar();
//     });
//   });

//   document.getElementById("logout-btn")?.addEventListener("click", logoutAdmin);
//   window.lucide?.createIcons();
// }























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
    { id: "appointments", href: "/admin/appointments.html", label: t("admin.dashboard.appointments"), icon: "inbox" },
    { id: "services", href: "/admin/services.html", label: t("admin.dashboard.services"), icon: "briefcase" },
    { id: "events", href: "/admin/events.html", label: t("admin.dashboard.events"), icon: "calendar" },
    { id: "calendar", href: "/admin/calendar.html", label: t("admin.dashboard.calendar"), icon: "calendar-days" },
    { id: "testimonials", href: "/admin/testimonials.html", label: t("admin.dashboard.testimonials"), icon: "message-square" },
    { id: "articles", href: "/admin/articles.html", label: t("admin.dashboard.articles"), icon: "file-text" },
    { id: "videos", href: "/admin/videos.html", label: t("admin.dashboard.videos"), icon: "video" },
    { id: "faq", href: "/admin/faq.html", label: t("admin.dashboard.faq"), icon: "help-circle" },
    { id: "team", href: "/admin/team.html", label: t("admin.dashboard.team"), icon: "users" },
    { id: "partners", href: "/admin/partners.html", label: t("admin.dashboard.partners"), icon: "handshake" },
    { id: "settings", href: "/admin/settings.html", label: t("admin.dashboard.settings"), icon: "settings" },
    { id: "account", href: "/admin/account.html", label: t("admin.dashboard.account"), icon: "user" }
  ];

  shell.innerHTML = `
    <div class="min-h-screen flex">
      <div id="sidebar-overlay" class="fixed inset-0 bg-black/50 z-30 hidden lg:hidden"></div>
      <aside id="admin-sidebar" class="admin-sidebar w-64 shrink-0 fixed lg:static inset-y-0 left-0 z-40 flex flex-col p-4 transform -translate-x-full lg:translate-x-0 transition-transform duration-200">
        <div class="flex items-center justify-between mb-8 px-2">
          <div class="font-editorial text-xl font-bold">KAMITE <span class="text-[#A52A45]">CAF</span></div>
          <button id="close-sidebar-btn" class="lg:hidden text-white/70 hover:text-white p-1" aria-label="Fermer">
            <i data-lucide="x"></i>
          </button>
        </div>
        <nav class="space-y-1 flex-1 overflow-y-auto">
          ${links.map(l => `<a href="${l.href}" class="${l.id === active ? "active" : ""}"><i data-lucide="${l.icon}"></i> ${l.label}</a>`).join("")}
        </nav>
        <a href="/index.html" class="btn-outline mt-4 justify-center text-sm"><i data-lucide="globe"></i> ${t("admin.dashboard.backToSite")}</a>
        <button id="logout-btn" class="btn-outline mt-2 justify-center text-sm"><i data-lucide="log-out"></i> ${t("admin.dashboard.logout")}</button>
      </aside>

      <div class="flex-1 min-w-0 flex flex-col">
        <header class="bg-white border-b border-[#eee7e0] px-4 lg:px-8 h-16 flex items-center justify-between sticky top-0 z-20">
          <div class="flex items-center gap-2">
            <button id="open-sidebar-btn" class="lg:hidden p-2 -ml-2" aria-label="Menu">
              <i data-lucide="menu"></i>
            </button>
            <h1 class="font-bold text-lg text-[#800020] truncate">${links.find(l => l.id === active)?.label || t("admin.dashboard.title")}</h1>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <div class="flex items-center gap-1" role="group" aria-label="Langue">
              <button class="lang-btn" data-lang="fr">🇫🇷</button>
              <button class="lang-btn" data-lang="it">🇮🇹</button>
            </div>
            <span class="text-xs sm:text-sm text-[#78716C] hidden sm:inline max-w-[120px] truncate">${user.email}</span>
          </div>
        </header>
        <main id="admin-content" class="p-4 lg:p-8 flex-1 overflow-x-hidden"></main>
      </div>
    </div>
  `;

  // Gestion sidebar mobile
  const sidebar = document.getElementById("admin-sidebar");
  const overlay = document.getElementById("sidebar-overlay");
  const openBtn = document.getElementById("open-sidebar-btn");
  const closeBtn = document.getElementById("close-sidebar-btn");

  function openSidebar() {
    sidebar.classList.remove("-translate-x-full");
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function closeSidebar() {
    sidebar.classList.add("-translate-x-full");
    overlay.classList.add("hidden");
    document.body.style.overflow = "";
  }

  openBtn?.addEventListener("click", openSidebar);
  closeBtn?.addEventListener("click", closeSidebar);
  overlay?.addEventListener("click", closeSidebar);

  sidebar.querySelectorAll("nav a").forEach(a => {
    a.addEventListener("click", () => {
      if (window.innerWidth < 1024) closeSidebar();
    });
  });

  document.getElementById("logout-btn")?.addEventListener("click", logoutAdmin);
  window.lucide?.createIcons();
}