// // assets/js/main.js
// import { initLanguage, setLanguage, t, getLanguage } from "./language.js";
// import { ENV } from "./env.js";

// const WHATSAPP_NUMBER = ENV.WHATSAPP_NUMBER;
// const WHATSAPP_MESSAGE_FR = ENV.WHATSAPP_MESSAGE_FR;
// const WHATSAPP_MESSAGE_IT = ENV.WHATSAPP_MESSAGE_IT;

// export async function initSite() {
//   await initLanguage();
//   renderTopbar();
//   renderHeader();
//   renderFooter();
//   renderWhatsappFloat();
//   initMobileMenu();
//   initAOS();
//   initLucide();
//   window.addEventListener("languagechange", () => {
//     renderTopbar();
//     renderHeader();
//     renderFooter();
//     renderWhatsappFloat();
//     initMobileMenu();
//     initLucide();
//   });
// }

// function renderTopbar() {
//   const mount = document.getElementById("site-topbar");
//   if (!mount) return;
//   mount.innerHTML = `
//     <div class="bg-[#171717] text-white text-xs sm:text-sm">
//       <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
//         <span class="font-bold tracking-wider uppercase text-[#A52A45]">CENTRO AUTORIZZATO CAF UGL</span>
//         <a href="tel:+${WHATSAPP_NUMBER}" class="border border-white/40 rounded-md px-3 py-1.5 hover:bg-white hover:text-[#171717] transition font-semibold">${t("topbar.call")}</a>
//       </div>
//     </div>
//   `;
// }

// function renderHeader() {
//   const mount = document.getElementById("site-header");
//   if (!mount) return;
//   const links = [
//     { href: "/a-propos.html", key: "nav.about" },
//     { href: "/services.html", key: "nav.services" },
//     { href: "/calendrier.html", key: "nav.calendar" },
//     { href: "/eventi.html", key: "nav.events" },
//     { href: "/actualites.html", key: "nav.news" },
//     { href: "/contact.html", key: "nav.contact" }
//   ];
//   const current = window.location.pathname;
//   const lang = getLanguage();
//   mount.innerHTML = `
//     <header class="site-header">
//       <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div class="flex items-center justify-between h-16 lg:h-20">
//           <a href="/index.html" class="flex items-center gap-2.5" aria-label="KAMITE CAF">
//             <img src="/assets/images/kamitelogo.png" alt="KAMITE CAF" class="h-10 lg:h-12 w-auto">
//             <span class="font-editorial text-lg lg:text-xl font-bold text-[#171717]">KAMITE CAF</span>
//           </a>
//           <nav class="hidden lg:flex items-center gap-5" aria-label="Navigation principale">
//             ${links.map(l => {
//               const active = current === l.href || current.endsWith(l.href.replace("/", ""));
//               return `<a href="${l.href}" class="nav-link ${active ? "active" : ""}">${t(l.key)}</a>`;
//             }).join("")}
//           </nav>
//           <div class="hidden lg:flex items-center gap-3">
//             <div class="flex items-center gap-1" role="group" aria-label="${t("header.langLabel")}">
//               <button class="lang-btn ${lang === "fr" ? "active" : ""}" data-lang="fr" aria-pressed="${lang === "fr"}">🇫🇷</button>
//               <button class="lang-btn ${lang === "it" ? "active" : ""}" data-lang="it" aria-pressed="${lang === "it"}">🇮🇹</button>
//             </div>
//             <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-4 py-2 rounded-lg hover:bg-[#1ebe5a] transition text-sm">
//               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="18" height="18" fill="currentColor"><path d="M16.004 2.667C8.641 2.667 2.671 8.637 2.671 16c0 2.348.612 4.641 1.777 6.663L2.667 29.333l6.857-1.757A13.27 13.27 0 0 0 16.004 29.333C23.367 29.333 29.337 23.363 29.337 16S23.367 2.667 16.004 2.667z"/></svg>
//               <span class="hidden xl:inline">${t("header.whatsapp")}</span>
//             </a>
//             <a href="/contact.html" class="btn-primary text-sm">${t("header.cta")}</a>
//           </div>
//           <button id="mobile-menu-btn" class="lg:hidden p-2" aria-label="${t("header.menu")}" aria-expanded="false"><i data-lucide="menu"></i></button>
//         </div>
//         <div id="mobile-menu" class="lg:hidden hidden pb-4">
//           <nav class="flex flex-col gap-1">
//             ${links.map(l => {
//               const active = current === l.href || current.endsWith(l.href.replace("/", ""));
//               return `<a href="${l.href}" class="nav-link ${active ? "active" : ""} block px-2 py-2">${t(l.key)}</a>`;
//             }).join("")}
//             <div class="flex items-center gap-1 mt-3 px-2">
//               <button class="lang-btn ${lang === "fr" ? "active" : ""}" data-lang="fr" aria-pressed="${lang === "fr"}">🇫🇷</button>
//               <button class="lang-btn ${lang === "it" ? "active" : ""}" data-lang="it" aria-pressed="${lang === "it"}">🇮🇹</button>
//             </div>
//             <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-4 py-2 rounded-lg mt-2">${t("header.whatsapp")}</a>
//             <a href="/contact.html" class="btn-primary text-sm mt-2 justify-center">${t("header.cta")}</a>
//             <a href="/admin/login.html" class="text-xs text-[#78716C] mt-3 px-2 hover:text-[#800020]">${t("nav.admin")}</a>
//           </nav>
//         </div>
//       </div>
//     </header>
//   `;
//   mount.querySelectorAll(".lang-btn").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
// }

// function renderFooter() {
//   const mount = document.getElementById("site-footer");
//   if (!mount) return;
//   mount.innerHTML = `
//     <footer class="bg-[#171717] text-white mt-20">
//       <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div class="grid md:grid-cols-4 gap-10">
//           <div>
//             <div class="font-editorial text-2xl font-bold text-white mb-3">KAMITE <span class="text-[#A52A45]">CAF</span></div>
//             <p class="text-sm text-gray-300">${t("footer.tagline")}</p>
//           </div>
//           <div>
//             <h3 class="font-bold mb-3">${t("footer.quickLinks")}</h3>
//             <ul class="space-y-2 text-sm text-gray-300">
//               <li><a href="/a-propos.html" class="hover:text-white">${t("nav.about")}</a></li>
//               <li><a href="/services.html" class="hover:text-white">${t("nav.services")}</a></li>
//               <li><a href="/calendrier.html" class="hover:text-white">${t("nav.calendar")}</a></li>
//               <li><a href="/actualites.html" class="hover:text-white">${t("nav.news")}</a></li>
//               <li><a href="/contact.html" class="hover:text-white">${t("nav.contact")}</a></li>
//             </ul>
//           </div>
//           <div>
//             <h3 class="font-bold mb-3">${t("footer.contact")}</h3>
//             <ul class="space-y-2 text-sm text-gray-300">
//               <li>📞 <a href="tel:+${WHATSAPP_NUMBER}" class="hover:text-white">${WHATSAPP_NUMBER}</a></li>
//               <li>✉️ <a href="mailto:${t("footer.email")}" class="hover:text-white">${t("footer.email")}</a></li>
//               <li>📍 ${t("footer.address")}</li>
//             </ul>
//           </div>
//           <div>
//             <h3 class="font-bold mb-3">${t("nav.admin")}</h3>
//             <a href="/admin/login.html" class="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white border border-gray-600 rounded-lg px-4 py-2 hover:border-white transition">
//               <i data-lucide="lock" class="w-4 h-4"></i> ${t("admin.login.submit")}
//             </a>
//           </div>
//         </div>
//         <div class="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-400">© ${new Date().getFullYear()} KAMITE CAF — ${t("footer.rights")}</div>
//       </div>
//     </footer>
//   `;
// }

// function renderWhatsappFloat() {
//   const existing = document.getElementById("whatsapp-float");
//   if (existing) existing.remove();
//   const msg = getLanguage() === "it" ? WHATSAPP_MESSAGE_IT : WHATSAPP_MESSAGE_FR;
//   const a = document.createElement("a");
//   a.id = "whatsapp-float";
//   a.className = "whatsapp-float";
//   a.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
//   a.target = "_blank";
//   a.rel = "noopener noreferrer";
//   a.setAttribute("aria-label", t("footer.whatsapp"));
//   a.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true"><path d="M16.004 2.667C8.641 2.667 2.671 8.637 2.671 16c0 2.348.612 4.641 1.777 6.663L2.667 29.333l6.857-1.757A13.27 13.27 0 0 0 16.004 29.333C23.367 29.333 29.337 23.363 29.337 16S23.367 2.667 16.004 2.667z"/></svg>`;
//   document.body.appendChild(a);
// }

// function initMobileMenu() {
//   const btn = document.getElementById("mobile-menu-btn");
//   const menu = document.getElementById("mobile-menu");
//   if (!btn || !menu) return;

//   if (btn.dataset.menuBound === "true") return;
//   btn.dataset.menuBound = "true";

//   btn.addEventListener("click", () => {
//     const expanded = btn.getAttribute("aria-expanded") === "true";
//     btn.setAttribute("aria-expanded", String(!expanded));
//     menu.classList.toggle("hidden");
//   });
// }

// function initAOS() { if (window.AOS) window.AOS.init({ duration: 600, once: true, offset: 60 }); }
// function initLucide() { if (window.lucide) window.lucide.createIcons(); }











// assets/js/main.js
import { initLanguage, setLanguage, t, getLanguage } from "./language.js";
import { ENV } from "./env.js";
import { loadSettings, getSetting } from "./site-settings.js";

const WHATSAPP_NUMBER = ENV.WHATSAPP_NUMBER;
const WHATSAPP_MESSAGE_FR = ENV.WHATSAPP_MESSAGE_FR;
const WHATSAPP_MESSAGE_IT = ENV.WHATSAPP_MESSAGE_IT;

export async function initSite() {
  await initLanguage();
  await loadSettings();
  renderTopbar();
  renderHeader();
  renderFooter();
  renderWhatsappFloat();
  initMobileMenu();
  initAOS();
  initLucide();
  window.addEventListener("languagechange", () => {
    renderTopbar();
    renderHeader();
    renderFooter();
    renderWhatsappFloat();
    initMobileMenu();
    initLucide();
  });
}

function renderTopbar() {
  const mount = document.getElementById("site-topbar");
  if (!mount) return;
  const authLabel = getSetting("topbar.authLabel", "CENTRO AUTORIZZATO CAF UGL");
  const call = getSetting("topbar.call", "Info : 342 023 4568");
  const phone = getSetting("topbar.phone", WHATSAPP_NUMBER);
  mount.innerHTML = `
    <div class="bg-[#171717] text-white text-xs sm:text-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
        <span class="font-bold tracking-wider uppercase text-[#A52A45]">${escapeHtml(authLabel)}</span>
        <a href="tel:+${phone}" class="border border-white/40 rounded-md px-3 py-1.5 hover:bg-white hover:text-[#171717] transition font-semibold">${escapeHtml(call)}</a>
      </div>
    </div>
  `;
}

function renderHeader() {
  const mount = document.getElementById("site-header");
  if (!mount) return;
  const links = [
    { href: "/a-propos.html", key: "nav.about" },
    { href: "/services.html", key: "nav.services" },
    { href: "/calendrier.html", key: "nav.calendar" },
    { href: "/eventi.html", key: "nav.events" },
    { href: "/actualites.html", key: "nav.news" },
    { href: "/contact.html", key: "nav.contact" }
  ];
  const current = window.location.pathname;
  const lang = getLanguage();
  mount.innerHTML = `
    <header class="site-header">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 lg:h-20">
          <a href="/index.html" class="flex items-center gap-2.5" aria-label="KAMITE CAF">
            <img src="/assets/images/kamitelogo.png" alt="KAMITE CAF" class="h-10 lg:h-12 w-auto">
            <span class="font-editorial text-lg lg:text-xl font-bold text-[#171717]">KAMITE CAF</span>
          </a>
          <nav class="hidden lg:flex items-center gap-5" aria-label="Navigation principale">
            ${links.map(l => {
              const active = current === l.href || current.endsWith(l.href.replace("/", ""));
              return `<a href="${l.href}" class="nav-link ${active ? "active" : ""}">${t(l.key)}</a>`;
            }).join("")}
          </nav>
          <div class="hidden lg:flex items-center gap-3">
            <div class="flex items-center gap-1" role="group" aria-label="${t("header.langLabel")}">
              <button class="lang-btn ${lang === "fr" ? "active" : ""}" data-lang="fr" aria-pressed="${lang === "fr"}">🇫🇷</button>
              <button class="lang-btn ${lang === "it" ? "active" : ""}" data-lang="it" aria-pressed="${lang === "it"}">🇮🇹</button>
            </div>
            <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold px-4 py-2 rounded-lg hover:bg-[#1ebe5a] transition text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="18" height="18" fill="currentColor"><path d="M16.004 2.667C8.641 2.667 2.671 8.637 2.671 16c0 2.348.612 4.641 1.777 6.663L2.667 29.333l6.857-1.757A13.27 13.27 0 0 0 16.004 29.333C23.367 29.333 29.337 23.363 29.337 16S23.367 2.667 16.004 2.667z"/></svg>
              <span class="hidden xl:inline">${t("header.whatsapp")}</span>
            </a>
            <a href="/contact.html" class="btn-primary text-sm">${t("header.cta")}</a>
          </div>
          <button id="mobile-menu-btn" class="lg:hidden p-2" aria-label="${t("header.menu")}" aria-expanded="false"><i data-lucide="menu"></i></button>
        </div>
        <div id="mobile-menu" class="lg:hidden hidden pb-4">
          <nav class="flex flex-col gap-1">
            ${links.map(l => {
              const active = current === l.href || current.endsWith(l.href.replace("/", ""));
              return `<a href="${l.href}" class="nav-link ${active ? "active" : ""} block px-2 py-2">${t(l.key)}</a>`;
            }).join("")}
            <div class="flex items-center gap-1 mt-3 px-2">
              <button class="lang-btn ${lang === "fr" ? "active" : ""}" data-lang="fr" aria-pressed="${lang === "fr"}">🇫🇷</button>
              <button class="lang-btn ${lang === "it" ? "active" : ""}" data-lang="it" aria-pressed="${lang === "it"}">🇮🇹</button>
            </div>
            <a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-4 py-2 rounded-lg mt-2">${t("header.whatsapp")}</a>
            <a href="/contact.html" class="btn-primary text-sm mt-2 justify-center">${t("header.cta")}</a>
            <a href="/admin/login.html" class="text-xs text-[#78716C] mt-3 px-2 hover:text-[#800020]">${t("nav.admin")}</a>
          </nav>
        </div>
      </div>
    </header>
  `;
  mount.querySelectorAll(".lang-btn").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
}

function renderFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;
  const tagline = getSetting("footer.tagline", t("footer.tagline"));
  const address = getSetting("footer.address", t("footer.address"));
  const phone = getSetting("footer.phone", t("footer.phone"));
  const email = getSetting("footer.email", t("footer.email"));
  const phoneWA = getSetting("topbar.phone", WHATSAPP_NUMBER);
  mount.innerHTML = `
    <footer class="bg-[#171717] text-white mt-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid md:grid-cols-4 gap-10">
          <div>
            <div class="font-editorial text-2xl font-bold text-white mb-3">KAMITE <span class="text-[#A52A45]">CAF</span></div>
            <p class="text-sm text-gray-300">${escapeHtml(tagline)}</p>
          </div>
          <div>
            <h3 class="font-bold mb-3">${t("footer.quickLinks")}</h3>
            <ul class="space-y-2 text-sm text-gray-300">
              <li><a href="/a-propos.html" class="hover:text-white">${t("nav.about")}</a></li>
              <li><a href="/services.html" class="hover:text-white">${t("nav.services")}</a></li>
              <li><a href="/calendrier.html" class="hover:text-white">${t("nav.calendar")}</a></li>
              <li><a href="/actualites.html" class="hover:text-white">${t("nav.news")}</a></li>
              <li><a href="/contact.html" class="hover:text-white">${t("nav.contact")}</a></li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold mb-3">${t("footer.contact")}</h3>
            <ul class="space-y-2 text-sm text-gray-300">
              <li>📞 <a href="tel:+${phoneWA}" class="hover:text-white">${escapeHtml(phone)}</a></li>
              <li>✉️ <a href="mailto:${escapeHtml(email)}" class="hover:text-white">${escapeHtml(email)}</a></li>
              <li>📍 ${escapeHtml(address)}</li>
            </ul>
          </div>
          <div>
            <h3 class="font-bold mb-3">${t("nav.admin")}</h3>
            <a href="/admin/login.html" class="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white border border-gray-600 rounded-lg px-4 py-2 hover:border-white transition">
              <i data-lucide="lock" class="w-4 h-4"></i> ${t("admin.login.submit")}
            </a>
          </div>
        </div>
        <div class="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-400">© ${new Date().getFullYear()} KAMITE CAF — ${t("footer.rights")}</div>
      </div>
    </footer>
  `;
}

function renderWhatsappFloat() {
  const existing = document.getElementById("whatsapp-float");
  if (existing) existing.remove();
  const msg = getLanguage() === "it" ? WHATSAPP_MESSAGE_IT : WHATSAPP_MESSAGE_FR;
  const a = document.createElement("a");
  a.id = "whatsapp-float";
  a.className = "whatsapp-float";
  a.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.setAttribute("aria-label", t("footer.whatsapp"));
  a.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="28" height="28" fill="#FFFFFF" aria-hidden="true">
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
    </svg>
  `;
  document.body.appendChild(a);
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;
  if (btn.dataset.menuBound === "true") return;
  btn.dataset.menuBound = "true";
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    menu.classList.toggle("hidden");
  });
}

function initAOS() { if (window.AOS) window.AOS.init({ duration: 600, once: true, offset: 60 }); }
function initLucide() { if (window.lucide) window.lucide.createIcons(); }
function escapeHtml(s = "") { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }















