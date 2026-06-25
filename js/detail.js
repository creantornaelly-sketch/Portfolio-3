/* =========================================================================
   Pages détail / légales — thème clair/sombre + langue FR/EN (partagé).
   Synchronisé avec la page d'accueil via localStorage.
   ========================================================================= */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---- Dictionnaire de l'interface commune ---- */
  var UI = {
    fr: {
      "nav.home": "Accueil", "nav.projects": "Projets", "nav.about": "À propos", "nav.contact": "Contact",
      "back.projects": "← Retour aux projets", "back.portfolio": "← Retour au portfolio",
      "footer.rights": "Naelly CREANTOR © 2025 — Tous droits réservés",
      "title.project": "Le projet", "title.full": "Voir le projet complet",
      "btn.download": "⬇ Télécharger le PDF", "btn.linktree": "🔗 Voir sur Linktree", "btn.website": "🔗 Voir le site", "btn.youtube": "▶ Voir la vidéo sur YouTube",
      "theme.toDark": "Activer le mode sombre", "theme.toLight": "Activer le mode clair",
      "lang.switch": "Switch to English", "lang.label": "EN",
      "cgu.h1": "Conditions Générales d'Utilisation", "ml.h1": "Mentions légales"
    },
    en: {
      "nav.home": "Home", "nav.projects": "Projects", "nav.about": "About", "nav.contact": "Contact",
      "back.projects": "← Back to projects", "back.portfolio": "← Back to portfolio",
      "footer.rights": "Naelly CREANTOR © 2025 — All rights reserved",
      "title.project": "The project", "title.full": "See the full project",
      "btn.download": "⬇ Download the PDF", "btn.linktree": "🔗 View on Linktree", "btn.website": "🔗 View the site", "btn.youtube": "▶ Watch the video on YouTube",
      "theme.toDark": "Switch to dark mode", "theme.toLight": "Switch to light mode",
      "lang.switch": "Passer en français", "lang.label": "FR",
      "cgu.h1": "Terms of Use", "ml.h1": "Legal notice"
    }
  };

  /* ---- Traductions anglaises des descriptions, par page ---- */
  var DESC_EN = {
    wonderbreast: "Awareness poster created in the second year as part of an assignment for Pink October, dedicated to the fight against breast cancer. For this project, I imagined a heroine called Wonder Breast, a symbol of strength. The character was generated using a generative AI, then integrated and reworked into the final composition in Photoshop.",
    faithful: "Fictional brand creation project carried out in the second year. The assignment was to create a brand in a field of our choice, defining the target audience, tone and visual identity. I chose to design a stationery brand aimed at Christians, then developed its graphic universe and visual guidelines. Project created with Illustrator, Photoshop and Canva.",
    tropicana: "Advertising banner created in the second year as part of an assignment. The goal was to promote a Tropicana juice available at Super U through an attractive visual. The design and layout were created in Photoshop.",
    late: "Group project carried out in the 2nd year of the MMI degree. It involved designing an editorial strategy for a fictional Creole garden project, defining content themes, publication formats and an editorial line suited to the target audience.",
    ansanm: "Group project carried out at the start of the 2nd year of the MMI degree. The goal was to design a fictional coworking space by analysing the existing structures in the area, then developing a complete marketing strategy: defining targets and segmentation, creating offers, a communication plan and schedule, as well as designing visual materials. I contributed to the company's visual identity and storytelling, as well as to building the marketing strategy and the communication plan.",
    akabo: "Project carried out in the second year as part of my work-study program. The manager wanted to launch a new massage services business. I designed the complete visual identity (logo and graphic guidelines), taking into account her expectations, values and the image she wanted to convey. Created with Illustrator, Photoshop and Canva.",
    dwetaly: "Creation of the visual identity for Dwetaly Consulting, an HR and payroll outsourcing company where I work as part of my work-study program. I designed the logo and graphic guidelines in line with the manager's expectations. Project created with Illustrator, Photoshop and Canva.",
    alyans: "As part of creating a business network, I took part in the design meetings to understand the project's objectives and values. I proposed the network's name, then designed three logo proposals once it was approved. The designs were created with Affinity.",
    cleancold: "Creation of a logo for CleanCold, a company offering air-conditioning installation and cleaning services. This project was carried out for a client as part of my activities outside of school and my work-study program. After discussing his expectations and the desired image, I designed a logo available in colour and black-and-white versions. Project created with Affinity.",
    missrayon: "Creation of a logo for a stylist from Martinique. After a discussion to understand her expectations and her brand's universe, I created a logo available in colour and black-and-white, as well as several graphic elements and a banner. Project created with Illustrator, Photoshop and Canva.",
    flyer: "Poster created within my Christian youth association, where I am part of the communication team. It was designed to promote a youth meet-up day. The graphic design was created in Photoshop.",
    meshobbies: "In this section, I present various creative activities that I practise outside of my studies and work. You can find several forms of creation that allow me to explore other worlds and develop my creativity: crochet, scrapbooking, creating and customising stationery, sewing, as well as photo shoots with colour grading and image retouching. These personal practices allow me to experiment, test new ideas and continue developing my creative sense beyond the academic and professional setting.",
    dossierppp: "Document produced in the third year as part of the Personal and Professional Project module (R5.04). This reflective work allowed me to define my personal, professional and para-professional project: an assessment of my skills and experiences, the identification of the jobs and sectors I am interested in, and the setting of concrete objectives to build my path after the MMI degree.",
    lakansyel: "Creation of Lakansyèl Studio Custom, a personalised stationery brand for events, launched in October. I developed this project from A to Z: creating the visual identity and the colourful universe designed for my target audience, designing the packaging, calculating costs and setting prices. This first entrepreneurial experience also confronts me with the concrete realities of the field, particularly the difficulty of obtaining certain materials needed for production, as well as the logistical constraints of the activity. This pushes me to adapt, look for solutions and better understand the challenges of entrepreneurship.",
    culture: "As part of a first-year group project, carried out within the fictional agency Watermelon Agency, we designed and developed a website dedicated to promoting Guadeloupean culture, covering cuisine, traditional dances, local artists and the carnival. I mainly worked on the site’s design, while also contributing to its code.",
    lvmh: "Project carried out in pairs about the place of Lean Management at LVMH, the world leader in luxury. We sought to understand how a major luxury group adapts a method born in industry to streamline its organisation, cut waste and sustain a continuous-improvement approach. To do so, we drew on the group’s 2024 financial results, on concrete examples observed at Louis Vuitton, and on the Lean practices already in place within the group (Kaizen, just-in-time flows, a digitalised supply chain, and the LIFE programme).",
    fablab: "Discovery workshop held in a fablab, focused on 3D printing. During this session, I learned to use a 3D printer and to prepare a model with slicing software (PrusaSlicer): importing the file, configuring the print settings and launching it. I made my first printed object there, a heart-shaped keychain.",
    aromazone: "Group project focused on Aromazone, a company specialising in the sale of natural cosmetic products. We built its Business Model Canvas, modelling its entire economic model through the nine blocks. The work also includes a CSR analysis detailing the company’s environmental, social and economic impacts, and highlighting its main strategic points of attention.",
    jaden: "Documentary made at the beginning of my 3rd year in the MMI degree. JADEN explores the theme of Creole gardens and questions a society that pushes us to consume in supermarkets, at the expense of passing on certain cultural practices and knowledge. The film relies on two testimonies to carry this reflection. I handled this project from A to Z: writing, art direction, filming and editing."
  };

  /* ---- Traductions : type (hero-tag), badges, sous-titres ---- */
  var TAG_EN = {
    "Flyer": "Flyer",
    "Identité visuelle": "Visual identity",
    "Bannière": "Banner",
    "Stratégie éditoriale": "Editorial strategy",
    "Stratégie marketing": "Marketing strategy",
    "Propositions de logos": "Logo proposals",
    "Logo": "Logo",
    "Activités": "Activities",
    "Projet professionnel": "Professional project",
    "Marque": "Brand",
    "Site web": "Website",
    "Analyse stratégique": "Strategic analysis",
    "Atelier": "Workshop",
    "BMC & RSE": "BMC & CSR",
    "Documentaire": "Documentary"
  };
  var BADGE_EN = {
    "IA": "AI", "Photoshop": "Photoshop", "Canva": "Canva", "Illustrator": "Illustrator",
    "Affinity": "Affinity", "Marketing": "Marketing", "Communication": "Communication",
    "Logo": "Logo", "Hobbies": "Hobbies",
    "Identité visuelle": "Visual identity", "Charte graphique": "Graphic guidelines",
    "Bannière": "Banner", "Publicité": "Advertising", "Stratégie": "Strategy",
    "Personnels": "Personal", "Activités": "Activities",
    "Objectifs": "Objectives", "Bilan": "Assessment", "R5.04": "R5.04",
    "Packaging": "Packaging", "Entrepreneuriat": "Entrepreneurship",
    "Watermelon Agency": "Watermelon Agency", "HTML/CSS": "HTML/CSS", "Projet de groupe": "Group project",
    "Lean Management": "Lean Management", "LVMH": "LVMH", "Analyse": "Analysis",
    "Fablab": "Fablab", "Impression 3D": "3D printing", "PrusaSlicer": "PrusaSlicer",
    "Business Model Canvas": "Business Model Canvas", "RSE": "CSR",
    "DaVinci Resolve": "DaVinci Resolve", "Osmo Pocket 3": "Osmo Pocket 3", "Documentaire": "Documentary"
  };
  var SUB_EN = {
    "Création de flyer · BUT MMI 2ème année": "Flyer design · MMI degree, 2nd year",
    "Création de marque · BUT MMI 2ème année": "Brand creation · MMI degree, 2nd year",
    "Montage Photo · Universitaires": "Photo editing · University",
    "Stratégie · Universitaires": "Strategy · University",
    "Logo & Charte graphique · Alternance": "Logo & graphic guidelines · Work-study",
    "Logo · Alternance": "Logo · Work-study",
    "Logo · Personnel": "Logo · Personal",
    "Flyer · Personnel": "Flyer · Personal",
    "Activités · Personnel": "Activities · Personal",
    "PPP · Universitaire": "PPP · University",
    "Papeterie personnalisée · Personnel": "Custom stationery · Personal",
    "Développement web · Universitaire": "Web development · University",
    "Lean Management · Universitaire": "Lean Management · University",
    "Fablab · Universitaire": "Fablab · University",
    "Modèle économique · Universitaire": "Business model · University",
    "Audiovisuel · Universitaire": "Audiovisual · University",
    "Règles d'utilisation du site": "Terms of use of the website",
    "Informations légales du site": "Legal information of the website"
  };

  /* ---- Contenu traduit des pages légales (CGU / mentions) ---- */
  var LEGAL_EN = {
    "legal-cgu":
      '<div class="carte"><h2 class="carte-title">1. Purpose</h2><p>These Terms of Use (the "Terms") define the conditions of access to and use of CREANTOR Naelly\'s portfolio website. By browsing this site, the user fully accepts these Terms.</p></div>' +
      '<div class="carte"><h2 class="carte-title">2. Access to the site</h2><p>The site is freely accessible to any user with an Internet connection. The publisher strives to ensure the site\'s availability but cannot be held responsible in the event of unavailability, maintenance or interruption, whatever the cause.</p></div>' +
      '<div class="carte"><h2 class="carte-title">3. Intellectual property</h2><p>All content on this site (texts, visuals, projects, logos, layouts, code) is the exclusive property of CREANTOR Naelly, unless otherwise stated. Any reproduction, representation, modification or use, even partial, is prohibited without prior written authorisation.</p></div>' +
      '<div class="carte"><h2 class="carte-title">4. Liability</h2><p>The information published on this site is provided for information purposes only. The publisher cannot be held responsible for:</p><ul><li>errors or omissions in the content;</li><li>the use that could be made of the information presented;</li><li>any damage related to access to or use of the site.</li></ul></div>' +
      '<div class="carte"><h2 class="carte-title">5. External links</h2><p>This site may contain links to third-party sites (social media, video platforms, external services). The publisher has no control over these sites and accepts no responsibility for their content or privacy policy.</p></div>' +
      '<div class="carte"><h2 class="carte-title">6. Personal data</h2><p>The site does not collect any data for commercial purposes. The contact form only sends the information entered to the publisher\'s address in order to respond to requests. For more details, see the <a href="mentions-legales.html">legal notice</a>.</p></div>' +
      '<div class="carte"><h2 class="carte-title">7. Changes to the Terms</h2><p>The publisher reserves the right to modify these Terms at any time. Users are invited to consult them regularly. The applicable terms are those in force at the time the site is viewed.</p></div>' +
      '<div class="carte"><h2 class="carte-title">8. Applicable law</h2><p>These Terms are governed by French law. In the event of a dispute, and failing an amicable resolution, the French courts shall have sole jurisdiction. For any questions: <a href="mailto:creantornaelly@gmail.com">creantornaelly@gmail.com</a></p></div>',
    "legal-mentions":
      '<div class="carte"><div class="carte-title">Site publisher</div><ul><li><span class="label">Name:</span> CREANTOR Naelly</li><li><span class="label">Status:</span> Student in the MMI degree (Multimedia &amp; Internet)</li><li><span class="label">Email:</span> <a href="mailto:creantornaelly@gmail.com">creantornaelly@gmail.com</a></li><li><span class="label">Nature of the site:</span> Personal, non-commercial portfolio</li></ul></div>' +
      '<div class="carte"><div class="carte-title">Host</div><ul><li><span class="label">Name:</span> GitHub, Inc.</li><li><span class="label">Service:</span> GitHub Pages</li><li><span class="label">Address:</span> 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA</li><li><span class="label">Website:</span> <a href="https://pages.github.com" target="_blank">pages.github.com</a></li></ul></div>' +
      '<div class="carte"><div class="carte-title">Intellectual property</div><p>All the content of this site (texts, illustrations, visuals, projects, layouts) is the exclusive property of CREANTOR Naelly, unless otherwise stated. Any reproduction, even partial, is prohibited without prior authorisation.</p></div>' +
      '<div class="carte"><div class="carte-title">Personal data</div><p>This site does not collect any personal data for commercial purposes. The contact form, if used, only sends the information entered to the publisher\'s email address in order to respond to requests. No data is stored, shared or resold to third parties. In accordance with the GDPR, you have the right to access, rectify and delete your data by contacting: <a href="mailto:creantornaelly@gmail.com">creantornaelly@gmail.com</a></p></div>' +
      '<div class="carte"><div class="carte-title">Cookies</div><p>This site does not use tracking or advertising cookies. Technical cookies may be placed by the host GitHub Pages to ensure the proper functioning of the site. These cookies do not allow visitors to be personally identified.</p></div>'
  };

  var pageId = (document.body.getAttribute("data-page") || "").trim();
  var descEl = document.querySelector(".carte p");
  var descFR = descEl ? descEl.textContent.trim() : null;

  // Capture des valeurs françaises d'origine
  var tagEl = document.querySelector(".hero-tag");
  var tagFR = tagEl ? tagEl.textContent.trim() : null;
  var subEl = document.querySelector(".hero-sub");
  var subFR = subEl ? subEl.textContent.trim() : null;
  var badgeEls = Array.prototype.slice.call(document.querySelectorAll(".info-badge"));
  var badgeFR = badgeEls.map(function (b) { return b.textContent.trim(); });
  // Contenu des pages légales (CGU / mentions)
  var legalEl = document.querySelector(".mentions-container");
  var legalFR = legalEl ? legalEl.innerHTML : null;

  function setBadge(el, text) { el.innerHTML = '<span class="dot"></span> ' + text; }

  var currentTheme = "light";
  var currentLang = "fr";

  function tUI(lang, key) { return (UI[lang] && UI[lang][key]) || UI.fr[key] || key; }

  /* ---- THÈME ---- */
  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", currentTheme);
    try { localStorage.setItem("portfolio-theme", currentTheme); } catch (e) {}
    var icon = document.getElementById("pg-theme-icon");
    var btn = document.getElementById("pg-theme");
    if (icon) icon.textContent = currentTheme === "dark" ? "☀️" : "🌙";
    if (btn) {
      btn.setAttribute("aria-pressed", currentTheme === "dark" ? "true" : "false");
      btn.setAttribute("aria-label", tUI(currentLang, currentTheme === "dark" ? "theme.toLight" : "theme.toDark"));
    }
  }

  /* ---- LANGUE ---- */
  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "fr";
    root.setAttribute("lang", currentLang);
    try { localStorage.setItem("portfolio-lang", currentLang); } catch (e) {}

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = tUI(currentLang, key);
      if (val) el.textContent = val;
    });

    // Description du projet
    if (descEl && pageId && DESC_EN[pageId]) {
      descEl.textContent = (currentLang === "en") ? DESC_EN[pageId] : (descFR || descEl.textContent);
    }

    var en = (currentLang === "en");
    // Type (étiquette)
    if (tagEl && tagFR) tagEl.textContent = en ? (TAG_EN[tagFR] || tagFR) : tagFR;
    // Sous-titre
    if (subEl && subFR) subEl.textContent = en ? (SUB_EN[subFR] || subFR) : subFR;
    // Badges d'info (sauf noms propres)
    badgeEls.forEach(function (b, i) {
      var fr = badgeFR[i];
      setBadge(b, en ? (BADGE_EN[fr] || fr) : fr);
    });
    // Contenu des pages légales
    if (legalEl && LEGAL_EN[pageId]) {
      legalEl.innerHTML = en ? LEGAL_EN[pageId] : legalFR;
    }

    var lbl = document.getElementById("pg-lang-label");
    var lbtn = document.getElementById("pg-lang");
    if (lbl) lbl.textContent = tUI(currentLang, "lang.label");
    if (lbtn) lbtn.setAttribute("aria-label", tUI(currentLang, "lang.switch"));
    // met à jour l'aria du bouton thème (dépend de la langue)
    applyThemeAria();
  }

  function applyThemeAria() {
    var btn = document.getElementById("pg-theme");
    if (btn) btn.setAttribute("aria-label", tUI(currentLang, currentTheme === "dark" ? "theme.toLight" : "theme.toDark"));
  }

  /* ---- Contrôles flottants ---- */
  function buildControls() {
    var box = document.createElement("div");
    box.className = "page-controls";
    box.innerHTML =
      '<button id="pg-lang" class="pg-ctrl-btn" type="button" aria-label="Switch to English">' +
        '<span aria-hidden="true">🌐</span><span id="pg-lang-label">EN</span></button>' +
      '<button id="pg-theme" class="pg-ctrl-btn" type="button" aria-pressed="false" aria-label="Activer le mode sombre">' +
        '<span id="pg-theme-icon" aria-hidden="true">🌙</span></button>';
    document.body.appendChild(box);
    document.getElementById("pg-theme").addEventListener("click", function () {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
    document.getElementById("pg-lang").addEventListener("click", function () {
      applyLang(currentLang === "fr" ? "en" : "fr");
    });
  }

  function init() {
    var savedTheme = null, savedLang = null;
    try { savedTheme = localStorage.getItem("portfolio-theme"); } catch (e) {}
    try { savedLang = localStorage.getItem("portfolio-lang"); } catch (e) {}
    if (!savedTheme) savedTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    buildControls();
    applyTheme(savedTheme);
    applyLang(savedLang || "fr");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
