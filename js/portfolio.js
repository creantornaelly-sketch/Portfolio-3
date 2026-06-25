/* =========================================================================
   Portfolio Naelly Creantor — thème clair/sombre, bilingue FR/EN,
   onglets de projets accessibles (clavier + lecteur d'écran).
   ========================================================================= */
(function () {
  "use strict";

  /* ----------------------------------------------------------------------
     1. DICTIONNAIRE DE TRADUCTION
     ---------------------------------------------------------------------- */
  const I18N = {
    fr: {
      "skip": "Aller au contenu principal",
      "nav.home": "Accueil",
      "nav.projects": "Projets",
      "nav.about": "À propos",
      "nav.contact": "Contact",

      "about.title": "À propos",
      "about.alt": "Portrait de Naelly Creantor",
      "about.text": "CREANTOR Naelly, étudiante en 3ᵉ année de BUT MMI. Design, stratégie digitale, création de contenu : je transforme les idées en visuels qui marquent. Curieuse et rigoureuse, j’apporte une vraie vision créative aux projets sur lesquels j’interviens.",

      "skills.title": "Mes Compétences",
      "skills.design": "🎨 Design Graphique",
      "skills.communication": "📢 Communication",
      "skills.tech": "💻 Technique & Web",
      "skills.identite": "Identité Visuelle",
      "skills.reseaux": "Réseaux Sociaux",
      "skills.contenu": "Création de Contenu",
      "skills.strategie": "Stratégie Digitale",
      "skills.montage": "Montage Vidéo",
      "skills.gestion": "Gestion de Projet",

      "projects.title": "Mes projets",
      "projects.intro": "Découvrez mes réalisations classées par catégorie. Choisissez un onglet pour voir les projets correspondants.",
      "projects.discover": "Découvrir le projet",
      "projects.tablistAria": "Catégories de projets",
      "projects.filterAria": "Filtrer les projets universitaires par UE",

      "tab.uni": "Universitaire",
      "tab.pro": "Professionnel",
      "tab.perso": "Personnel",

      "sub.tous": "Tous",
      "sub.comprendre": "Comprendre",
      "sub.concevoir": "Concevoir",
      "sub.exprimer": "Exprimer",
      "sub.entreprendre": "Entreprendre",
      "sub.developper": "Développer",

      "ue.comprendre": "UE1 – Comprendre",
      "ue.comprendre.desc": "Analyser les écosystèmes, les besoins utilisateurs et les stratégies de communication.",
      "ue.concevoir": "UE2 – Concevoir",
      "ue.concevoir.desc": "Concevoir des dispositifs et des expériences numériques.",
      "ue.exprimer": "UE3 – Exprimer",
      "ue.exprimer.desc": "Produire des contenus visuels, éditoriaux et audiovisuels.",
      "ue.entreprendre": "UE5 – Entreprendre",
      "ue.entreprendre.desc": "Gérer et piloter des projets numériques dans un écosystème professionnel.",
      "ue.developper": "UE4 – Développer",
      "ue.developper.desc": "Développer pour le web et les médias numériques.",
      "ue.empty": "Aucun projet dans cette catégorie pour le moment.",

      "cv.title": "Mon CV",
      "cv.text": "Découvrez mon parcours et mes expériences !",
      "cv.button": "Voir mon CV",
      "cv.download": "Télécharger",

      "contact.title": "Me Contacter",
      "contact.name": "Nom",
      "contact.email": "Email",
      "contact.message": "Message",
      "contact.send": "Envoyer le message",
      "contact.success": "Merci ! Votre message a été envoyé avec succès.",
      "contact.error": "Désolé ! Un problème est survenu lors de l’envoi de votre message. Veuillez réessayer.",

      "footer.rights": "Naelly CREANTOR © 2025 - Tous droits réservés",
      "footer.legal": "Mentions légales",
      "footer.cgu": "CGU",
      "modal.close": "Fermer",

      // textes générés dynamiquement
      "card.hint": "voir le détail",
      "theme.toDark": "Activer le mode sombre",
      "theme.toLight": "Activer le mode clair",
      "lang.switch": "Switch to English",
      "lang.label": "EN"
    },

    en: {
      "skip": "Skip to main content",
      "nav.home": "Home",
      "nav.projects": "Projects",
      "nav.about": "About",
      "nav.contact": "Contact",

      "about.title": "About",
      "about.alt": "Portrait of Naelly Creantor",
      "about.text": "Naelly CREANTOR, third-year student in the MMI degree (Multimedia & Internet). Design, digital strategy, content creation: I turn ideas into striking visuals. Curious and meticulous, I bring a genuine creative vision to the projects I work on.",

      "skills.title": "My Skills",
      "skills.design": "🎨 Graphic Design",
      "skills.communication": "📢 Communication",
      "skills.tech": "💻 Tech & Web",
      "skills.identite": "Visual Identity",
      "skills.reseaux": "Social Media",
      "skills.contenu": "Content Creation",
      "skills.strategie": "Digital Strategy",
      "skills.montage": "Video Editing",
      "skills.gestion": "Project Management",

      "projects.title": "My Projects",
      "projects.intro": "Discover my work organised by category. Choose a tab to see the matching projects.",
      "projects.discover": "View the project",
      "projects.tablistAria": "Project categories",
      "projects.filterAria": "Filter university projects by teaching unit",

      "tab.uni": "University",
      "tab.pro": "Professional",
      "tab.perso": "Personal",

      "sub.tous": "All",
      "sub.comprendre": "Understand",
      "sub.concevoir": "Design",
      "sub.exprimer": "Express",
      "sub.entreprendre": "Undertake",
      "sub.developper": "Develop",

      "ue.comprendre": "Unit 1 – Understand",
      "ue.comprendre.desc": "Analyse ecosystems, user needs and communication strategies.",
      "ue.concevoir": "Unit 2 – Design",
      "ue.concevoir.desc": "Design digital systems and experiences.",
      "ue.exprimer": "Unit 3 – Express",
      "ue.exprimer.desc": "Produce visual, editorial and audiovisual content.",
      "ue.entreprendre": "Unit 5 – Undertake",
      "ue.entreprendre.desc": "Manage and lead digital projects within a professional ecosystem.",
      "ue.developper": "Unit 4 – Develop",
      "ue.developper.desc": "Develop for the web and digital media.",
      "ue.empty": "No project in this category yet.",

      "cv.title": "My Resume",
      "cv.text": "Discover my background and experience!",
      "cv.button": "View my resume",
      "cv.download": "Download",

      "contact.title": "Contact Me",
      "contact.name": "Name",
      "contact.email": "Email",
      "contact.message": "Message",
      "contact.send": "Send message",
      "contact.success": "Thank you! Your message has been sent successfully.",
      "contact.error": "Sorry! Something went wrong while sending your message. Please try again.",

      "footer.rights": "Naelly CREANTOR © 2025 - All rights reserved",
      "footer.legal": "Legal notice",
      "footer.cgu": "Terms of use",
      "modal.close": "Close",

      "card.hint": "view details",
      "theme.toDark": "Switch to dark mode",
      "theme.toLight": "Switch to light mode",
      "lang.switch": "Passer en français",
      "lang.label": "FR"
    }
  };

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function t(lang, key) {
    return (I18N[lang] && I18N[lang][key]) || (I18N.fr[key] || key);
  }

  /* ----------------------------------------------------------------------
     2. THÈME CLAIR / SOMBRE
     ---------------------------------------------------------------------- */
  let currentTheme = "light";

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", currentTheme);
    try { localStorage.setItem("portfolio-theme", currentTheme); } catch (e) {}
    updateThemeButton();
  }

  function updateThemeButton() {
    const btn = document.getElementById("theme-toggle");
    const icon = document.getElementById("theme-icon");
    if (!btn) return;
    const isDark = currentTheme === "dark";
    btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    btn.setAttribute("aria-label", t(currentLang, isDark ? "theme.toLight" : "theme.toDark"));
    if (icon) icon.textContent = isDark ? "☀️" : "🌙";
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem("portfolio-theme"); } catch (e) {}
    if (!saved) {
      saved = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(saved);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }
  }

  /* ----------------------------------------------------------------------
     3. LANGUE FR / EN
     ---------------------------------------------------------------------- */
  let currentLang = "fr";

  function applyLang(lang) {
    currentLang = (lang === "en") ? "en" : "fr";
    root.setAttribute("lang", currentLang);
    try { localStorage.setItem("portfolio-lang", currentLang); } catch (e) {}

    // Textes
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = t(currentLang, key);
      if (val) el.textContent = val;
    });
    // Attribut alt
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(currentLang, el.getAttribute("data-i18n-alt")));
    });
    // Attribut aria-label
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      el.setAttribute("aria-label", t(currentLang, el.getAttribute("data-i18n-aria-label")));
    });

    // Cartes projets : titre, légende, alt de l'image, nom accessible
    document.querySelectorAll(".polaroid").forEach(function (card) {
      const title = card.getAttribute("data-title-" + currentLang) || card.getAttribute("data-title-fr") || "";
      const caption = card.querySelector(".commentaire");
      if (caption) caption.textContent = title;
      const img = card.querySelector("img");
      const alt = card.getAttribute("data-alt-" + currentLang);
      if (img && alt) img.setAttribute("alt", alt);
      card.setAttribute("aria-label", title + " – " + t(currentLang, "card.hint"));
    });

    // Boutons d'en-tête
    updateThemeButton();
    const langLabel = document.getElementById("lang-label");
    const langBtn = document.getElementById("lang-toggle");
    if (langLabel) langLabel.textContent = t(currentLang, "lang.label");
    if (langBtn) langBtn.setAttribute("aria-label", t(currentLang, "lang.switch"));
  }

  function initLang() {
    let saved = null;
    try { saved = localStorage.getItem("portfolio-lang"); } catch (e) {}
    applyLang(saved || "fr");
    const btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        applyLang(currentLang === "fr" ? "en" : "fr");
      });
    }
  }

  /* ----------------------------------------------------------------------
     4. ONGLETS PRINCIPAUX (motif ARIA tabs : Universitaire / Pro / Perso)
     ---------------------------------------------------------------------- */
  function initMainTabs() {
    const tablist = document.querySelector(".main-tabs");
    if (!tablist) return;
    const tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

    function selectTab(tab, setFocus) {
      tabs.forEach(function (tb) {
        const selected = tb === tab;
        tb.setAttribute("aria-selected", selected ? "true" : "false");
        tb.setAttribute("tabindex", selected ? "0" : "-1");
        tb.classList.toggle("active", selected);
        const panel = document.getElementById(tb.getAttribute("aria-controls"));
        if (panel) {
          panel.classList.toggle("active", selected);
          if (selected) { panel.removeAttribute("hidden"); }
          else { panel.setAttribute("hidden", ""); }
        }
      });
      if (setFocus) tab.focus();
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () { selectTab(tab, false); });
      tab.addEventListener("keydown", function (e) {
        let newIndex = null;
        switch (e.key) {
          case "ArrowRight":
          case "ArrowDown": newIndex = (index + 1) % tabs.length; break;
          case "ArrowLeft":
          case "ArrowUp": newIndex = (index - 1 + tabs.length) % tabs.length; break;
          case "Home": newIndex = 0; break;
          case "End": newIndex = tabs.length - 1; break;
          default: return;
        }
        e.preventDefault();
        selectTab(tabs[newIndex], true);
      });
    });
  }

  /* ----------------------------------------------------------------------
     5. SOUS-FILTRES UE (Tous / Comprendre / ... ) dans Universitaire
     ---------------------------------------------------------------------- */
  function initSubFilter() {
    const bar = document.querySelector(".ue-subtabs");
    if (!bar) return;
    const buttons = Array.prototype.slice.call(bar.querySelectorAll(".ue-subtab"));
    const groups = Array.prototype.slice.call(document.querySelectorAll("#panel-uni .ue-group"));

    function applyFilter(filter) {
      groups.forEach(function (g) {
        const show = (filter === "tous") || (g.getAttribute("data-ue") === filter);
        if (show) { g.removeAttribute("hidden"); }
        else { g.setAttribute("hidden", ""); }
      });
    }

    buttons.forEach(function (btn, index) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
          b.setAttribute("tabindex", active ? "0" : "-1");
        });
        applyFilter(btn.getAttribute("data-filter"));
      });
      btn.addEventListener("keydown", function (e) {
        let newIndex = null;
        switch (e.key) {
          case "ArrowRight":
          case "ArrowDown": newIndex = (index + 1) % buttons.length; break;
          case "ArrowLeft":
          case "ArrowUp": newIndex = (index - 1 + buttons.length) % buttons.length; break;
          case "Home": newIndex = 0; break;
          case "End": newIndex = buttons.length - 1; break;
          default: return;
        }
        e.preventDefault();
        buttons[newIndex].focus();
      });
    });
  }

  /* ----------------------------------------------------------------------
     6. DÉFILEMENT DOUX POUR LES ANCRES INTERNES
     ---------------------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start"
        });
        // Met le focus sur la cible pour la navigation clavier / lecteur d'écran
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });
  }

  /* ----------------------------------------------------------------------
     7. ÉTAT aria-expanded DU MENU MOBILE
     ---------------------------------------------------------------------- */
  function initMobileMenu() {
    const toggler = document.querySelector(".navbar-toggler");
    const menu = document.getElementById("navbar-collapse-toggle");
    if (!toggler || !menu) return;
    menu.addEventListener("shown.bs.collapse", function () {
      toggler.setAttribute("aria-expanded", "true");
    });
    menu.addEventListener("hidden.bs.collapse", function () {
      toggler.setAttribute("aria-expanded", "false");
    });
  }

  /* ----------------------------------------------------------------------
     INITIALISATION
     ---------------------------------------------------------------------- */
  function init() {
    initTheme();
    initLang();
    initMainTabs();
    initSubFilter();
    initSmoothScroll();
    initMobileMenu();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
