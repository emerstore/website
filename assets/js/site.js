const SUPPORTED_LANGS = ["en", "pt", "es", "fr", "de", "it"];

const LANG_PATHS = {
  en: "/",
  pt: "/pt/",
  es: "/es/",
  fr: "/fr/",
  de: "/de/",
  it: "/it/"
};

const translations = {
  en: {
    meta_title: "EMER STORE | International Shopping",
    meta_description: "Discover carefully selected products at EMER STORE. Explore our international shopping collection.",
    og_title: "EMER STORE | International Shopping",
    og_description: "Discover a carefully selected international collection.",
    announcement: "A world of great finds, thoughtfully selected.",
    nav_collection: "Collection",
    nav_about: "About",
    nav_contact: "Contact",
    lang_label: "Language",
    eyebrow: "A MORE THOUGHTFUL WAY TO SHOP",
    hero_title: "Discover something<br><em>worth keeping.</em>",
    hero_description: "Explore a curated collection of products selected to bring value, inspiration and convenience to everyday life.",
    hero_cta: "Explore the collection",
    art_small: "DISCOVER MORE",
    collection_eyebrow: "THE EMER EDIT",
    collection_title: "A collection with purpose.",
    collection_description: "Explore our curated selection of daily wellness and lifestyle finds from trusted partners.",
    featured_tag: "FEATURED SELECTION",
    featured_title: "Daily Nerve Comfort & Calm Support",
    featured_description: "A thoughtful plant-based daily formula selected to help support everyday nerve comfort, relaxation, and balanced rest.",
    featured_cta: "Read Overview & Details →",
    promise_one_title: "Carefully selected",
    promise_one_text: "Products chosen with attention to quality and usefulness.",
    promise_two_title: "Clear information",
    promise_two_text: "Straightforward product details and transparent links to our partners.",
    promise_three_title: "International outlook",
    promise_three_text: "A shopping experience designed for visitors around the world.",
    footer_about: "About",
    footer_contact: "Contact",
    footer_privacy: "Privacy",
    footer_terms: "Terms",
    footer_disclaimer: "Disclaimer",
    rights: "All rights reserved."
  },
  pt: {
    meta_title: "EMER STORE | Compras Internacionais",
    meta_description: "Descubra produtos cuidadosamente selecionados na EMER STORE. Explore nossa coleção internacional de compras.",
    og_title: "EMER STORE | Compras Internacionais",
    og_description: "Descubra uma coleção internacional cuidadosamente selecionada.",
    announcement: "Uma seleção especial de boas descobertas.",
    nav_collection: "Coleção",
    nav_about: "Sobre",
    nav_contact: "Contato",
    lang_label: "Idioma",
    eyebrow: "UMA NOVA FORMA DE DESCOBRIR",
    hero_title: "Descubra algo<br><em>que vale a pena.</em>",
    hero_description: "Explore uma seleção cuidadosa de produtos escolhidos para trazer valor, inspiração e praticidade ao dia a dia.",
    hero_cta: "Explorar a coleção",
    art_small: "DESCUBRA MAIS",
    collection_eyebrow: "A SELEÇÃO EMER",
    collection_title: "Uma coleção com propósito.",
    collection_description: "Explore nossa seleção curada de descobertas de bem-estar e estilo de vida de parceiros confiáveis.",
    featured_tag: "DESTAQUE DA COLEÇÃO",
    featured_title: "Suporte Diário para Conforto e Calma dos Nervos",
    featured_description: "Uma fórmula diária à base de extratos botânicos selecionada para apoiar o conforto dos nervos, o relaxamento e o bem-estar.",
    featured_cta: "Ver Apresentação e Detalhes →",
    promise_one_title: "Escolha cuidadosa",
    promise_one_text: "Produtos selecionados com atenção à qualidade e utilidade.",
    promise_two_title: "Informação clara",
    promise_two_text: "Detalhes objetivos e links transparentes para nossos parceiros.",
    promise_three_title: "Visão internacional",
    promise_three_text: "Uma experiência de compras pensada para visitantes do mundo todo.",
    footer_about: "Sobre",
    footer_contact: "Contato",
    footer_privacy: "Privacidade",
    footer_terms: "Termos",
    footer_disclaimer: "Aviso legal",
    rights: "Todos os direitos reservados."
  },
  es: {
    meta_title: "EMER STORE | Compras Internacionales",
    meta_description: "Descubre productos cuidadosamente seleccionados en EMER STORE. Explora nuestra colección internacional de compras.",
    og_title: "EMER STORE | Compras Internacionales",
    og_description: "Descubre una colección internacional cuidadosamente seleccionada.",
    announcement: "Un mundo de buenos hallazgos, cuidadosamente seleccionados.",
    nav_collection: "Colección",
    nav_about: "Nosotros",
    nav_contact: "Contacto",
    lang_label: "Idioma",
    eyebrow: "UNA FORMA MÁS CUIDADOSA DE COMPRAR",
    hero_title: "Descubre algo<br><em>que vale la pena.</em>",
    hero_description: "Explora una selección de productos elegidos para aportar valor, inspiración y comodidad a la vida cotidiana.",
    hero_cta: "Explorar la colección",
    art_small: "DESCUBRE MÁS",
    collection_eyebrow: "LA SELECCIÓN EMER",
    collection_title: "Una colección con propósito.",
    collection_description: "Explora nuestra selección curada de bienestar y estilo de vida de socios confiables.",
    featured_tag: "SELECCIÓN DESTACADA",
    featured_title: "Apoyo Diario para el Confort y la Calma Nerviosa",
    featured_description: "Una fórmula diaria de origen botánico seleccionada para apoyar el confort nervioso, la relajación y el descanso equilibrado.",
    featured_cta: "Ver Resumen y Detalles →",
    promise_one_title: "Selección cuidadosa",
    promise_one_text: "Productos elegidos con atención a la calidad y utilidad.",
    promise_two_title: "Información clara",
    promise_two_text: "Detalles sencillos y enlaces transparentes a nuestros socios.",
    promise_three_title: "Visión internacional",
    promise_three_text: "Una experiencia de compra diseñada para visitantes de todo el mundo.",
    footer_about: "Nosotros",
    footer_contact: "Contacto",
    footer_privacy: "Privacidad",
    footer_terms: "Términos",
    footer_disclaimer: "Aviso legal",
    rights: "Todos os derechos reservados."
  },
  fr: {
    meta_title: "EMER STORE | Shopping International",
    meta_description: "Découvrez des produits soigneusement sélectionnés chez EMER STORE. Explorez notre collection internationale.",
    og_title: "EMER STORE | Shopping International",
    og_description: "Découvrez une collection internationale soigneusement sélectionnée.",
    announcement: "Un monde de belles découvertes, sélectionnées avec soin.",
    nav_collection: "Collection",
    nav_about: "À propos",
    nav_contact: "Contact",
    lang_label: "Langue",
    eyebrow: "UNE FAÇON PLUS RÉFLÉCHIE D'ACHETER",
    hero_title: "Découvrez quelque chose<br><em>qui mérite d'être gardé.</em>",
    hero_description: "Explorez une collection de produits choisis pour apporter valeur, inspiration et praticité au quotidien.",
    hero_cta: "Explorer la collection",
    art_small: "DÉCOUVRIR PLUS",
    collection_eyebrow: "LA SÉLECTION EMER",
    collection_title: "Une collection qui a du sens.",
    collection_description: "Découvrez notre sélection dédiée au bien-être quotidien et au style de vie auprès de partenaires de confiance.",
    featured_tag: "SÉLECTION VEDETTE",
    featured_title: "Soutien Quotidien pour le Confort et le Calme Nerveux",
    featured_description: "Une formule quotidienne à base de plantes sélectionnée pour favoriser le confort nerveux, la détente et l’équilibre au quotidien.",
    featured_cta: "Découvrir la Présentation →",
    promise_one_title: "Sélection rigoureuse",
    promise_one_text: "Des produits choisis avec une attention particulière à la qualité et à l'utilité.",
    promise_two_title: "Information claire",
    promise_two_text: "Des détails simples et des liens transparents vers nos partenaires.",
    promise_three_title: "Ouverture internationale",
    promise_three_text: "Une expérience d'achat pensée pour les visiteurs du monde entier.",
    footer_about: "À propos",
    footer_contact: "Contact",
    footer_privacy: "Confidentialité",
    footer_terms: "Conditions",
    footer_disclaimer: "Mentions légales",
    rights: "Tous droits réservés."
  },
  de: {
    meta_title: "EMER STORE | Internationales Einkaufen",
    meta_description: "Entdecken Sie sorgfältig ausgewählte Produkte bei EMER STORE. Erkunden Sie unsere internationale Kollektion.",
    og_title: "EMER STORE | Internationales Einkaufen",
    og_description: "Entdecken Sie eine sorgfältig ausgewählte internationale Kollektion.",
    announcement: "Eine Welt großartiger Fundstücke, mit Bedacht ausgewählt.",
    nav_collection: "Kollektion",
    nav_about: "Über uns",
    nav_contact: "Kontakt",
    lang_label: "Sprache",
    eyebrow: "EINE BEWUSSTERE ART EINZUKAUFEN",
    hero_title: "Entdecken Sie etwas,<br><em>das es wert ist, behalten zu werden.</em>",
    hero_description: "Erkunden Sie eine kuratierte Auswahl an Produkten, die Mehrwert, Inspiration und Komfort in den Alltag bringen.",
    hero_cta: "Kollektion entdecken",
    art_small: "MEHR ENTDECKEN",
    collection_eyebrow: "DIE EMER-AUSWAHL",
    collection_title: "Eine Kollektion mit Anspruch.",
    collection_description: "Entdecken Sie unsere kuratierte Auswahl für tägliches Wohlbefinden und Lebensqualität von vertrauenswürdigen Partnern.",
    featured_tag: "AUSGEWÄHLTES PRODUKT",
    featured_title: "Tägliche Unterstützung für Nervenkomfort & Ruhe",
    featured_description: "Eine sorgfältig ausgewählte pflanzliche Tagesformel zur Unterstützung von Nervenkomfort, Entspannung und erholsamer Ruhe.",
    featured_cta: "Übersicht & Details ansehen →",
    promise_one_title: "Sorgfältig ausgewählt",
    promise_one_text: "Produkte, die mit Blick auf Qualität und Nutzen ausgewählt wurden.",
    promise_two_title: "Klare Informationen",
    promise_two_text: "Verständliche Produktdetails und transparente Links zu unseren Partnern.",
    promise_three_title: "Internationale Ausrichtung",
    promise_three_text: "Ein Einkaufserlebnis für Besucher aus der ganzen Welt.",
    footer_about: "Über uns",
    footer_contact: "Kontakt",
    footer_privacy: "Datenschutz",
    footer_terms: "AGB",
    footer_disclaimer: "Haftungsausschluss",
    rights: "Alle Rechte vorbehalten."
  },
  it: {
    meta_title: "EMER STORE | Shopping Internazionale",
    meta_description: "Scopri prodotti accuratamente selezionati su EMER STORE. Esplora la nostra collezione internazionale.",
    og_title: "EMER STORE | Shopping Internazionale",
    og_description: "Scopri una collezione internazionale accuratamente selezionata.",
    announcement: "Un mondo di grandi scoperte, selezionate con cura.",
    nav_collection: "Collezione",
    nav_about: "Chi siamo",
    nav_contact: "Contatti",
    lang_label: "Lingua",
    eyebrow: "UN MODO PIÙ CONSAPEVOLE DI ACQUISTARE",
    hero_title: "Scopri qualcosa<br><em>che vale la pena conservare.</em>",
    hero_description: "Esplora una selezione curata di prodotti scelti per portare valore, ispirazione e praticità nella vita quotidiana.",
    hero_cta: "Esplora la collezione",
    art_small: "SCOPRI DI PIÙ",
    collection_eyebrow: "LA SELEZIONE EMER",
    collection_title: "Una collezione con uno scopo.",
    collection_description: "Esplora la nostra selezione curata per il benessere quotidiano e lo stile di vita da partner affidabili.",
    featured_tag: "SELEZIONE IN EVIDENZA",
    featured_title: "Supporto Quotidiano per Comfort e Calma dei Nervi",
    featured_description: "Una formula botanica quotidiana selezionata per favorire il comfort dei nervi, il rilassamento e il riposo equilibrato.",
    featured_cta: "Scopri Dettagli e Panoramica →",
    promise_one_title: "Selezione accurata",
    promise_one_text: "Prodotti scelti con attenzione alla qualità e all'utilità.",
    promise_two_title: "Informazioni chiare",
    promise_two_text: "Dettagli semplici e link trasparenti verso i nostri partner.",
    promise_three_title: "Visione internazionale",
    promise_three_text: "Un'esperienza di acquisto pensata per i visitatori di tutto il mondo.",
    footer_about: "Chi siamo",
    footer_contact: "Contatti",
    footer_privacy: "Privacy",
    footer_terms: "Termini",
    footer_disclaimer: "Note legali",
    rights: "Tutti i diritti riservati."
  }
};

// Fix typo in es rights
translations.es.rights = "Todos los derechos reservados.";

function getLangFromPath() {
  const path = window.location.pathname.toLowerCase();
  for (const lang of SUPPORTED_LANGS) {
    if (lang !== "en" && (path === `/${lang}` || path.startsWith(`/${lang}/`))) {
      return lang;
    }
  }
  return null;
}

function getInitialLanguage() {
  // 1. Se o visitante entrou diretamente em uma URL de idioma (/pt/, /es/, /fr/, /de/, /it/), respeita a URL
  const pathLang = getLangFromPath();
  if (pathLang) {
    localStorage.setItem("emer-language", pathLang);
    return pathLang;
  }

  // 2. Se já escolheu um idioma anteriormente na sessão/navegação, mantém a escolha
  const saved = localStorage.getItem("emer-language");
  if (saved && SUPPORTED_LANGS.includes(saved)) {
    return saved;
  }

  // 3. Regra obrigatória: NUNCA usar navigator.language. Sempre abrir em inglês ("en") por padrão.
  return "en";
}

function getCurrentSubRoute() {
  const managedRoutes = ["/about/", "/contact/", "/privacy-policy/", "/terms/", "/disclaimer/"];
  let path = window.location.pathname.toLowerCase();
  if (!path.endsWith("/")) path += "/";
  for (const l of SUPPORTED_LANGS) {
    if (l !== "en" && path.startsWith(`/${l}/`)) {
      path = path.slice(l.length + 1);
      break;
    }
  }
  return managedRoutes.includes(path) ? path : null;
}

function updateInternalLinks(lang) {
  const prefix = lang === "en" ? "" : `/${lang}`;
  const managedRoutes = ["/about/", "/contact/", "/privacy-policy/", "/terms/", "/disclaimer/"];

  document.querySelectorAll("a[href]").forEach((anchor) => {
    const rawHref = anchor.getAttribute("href");
    if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("http") || rawHref.startsWith("mailto:")) {
      return;
    }

    // Normaliza links da marca/home e âncora #collection
    if (rawHref === "/#collection" || SUPPORTED_LANGS.some((l) => l !== "en" && rawHref === `/${l}/#collection`)) {
      anchor.setAttribute("href", `${LANG_PATHS[lang]}#collection`);
      return;
    }

    if (rawHref === "/" || SUPPORTED_LANGS.some((l) => l !== "en" && (rawHref === `/${l}` || rawHref === `/${l}/`))) {
      anchor.setAttribute("href", LANG_PATHS[lang]);
      return;
    }

    // Preserva o idioma ao navegar para páginas internas
    for (const route of managedRoutes) {
      if (rawHref === route || SUPPORTED_LANGS.some((l) => l !== "en" && rawHref === `/${l}${route}`)) {
        anchor.setAttribute("href", `${prefix}${route}`);
        break;
      }
    }
  });
}

function applyTranslations(lang) {
  const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  const dict = translations[activeLang];
  const isSubPage = Boolean(getCurrentSubRoute());

  document.documentElement.lang = activeLang;

  // Atualiza textos visíveis com data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  // Atualiza SEO meta tags dinâmicas apenas na Home para não sobrescrever subpáginas
  if (!isSubPage) {
    if (dict.meta_title) document.title = dict.meta_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta_description) metaDesc.setAttribute("content", dict.meta_description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && dict.og_title) ogTitle.setAttribute("content", dict.og_title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && dict.og_description) ogDesc.setAttribute("content", dict.og_description);
  }

  const select = document.getElementById("language-select");
  if (select) select.value = activeLang;

  localStorage.setItem("emer-language", activeLang);
  updateInternalLinks(activeLang);
  if (!getCookieConsent() && document.getElementById("emer-cookie-banner")) {
    renderCookieBanner(activeLang);
  }
}

function handleLanguageChange(newLang) {
  const targetLang = SUPPORTED_LANGS.includes(newLang) ? newLang : "en";
  localStorage.setItem("emer-language", targetLang);

  const subRoute = getCurrentSubRoute();
  const targetPrefix = targetLang === "en" ? "" : `/${targetLang}`;

  if (subRoute) {
    const targetSubUrl = `${targetPrefix}${subRoute}`;
    if (window.location.pathname !== targetSubUrl) {
      window.location.assign(targetSubUrl);
    }
    return;
  }

  applyTranslations(targetLang);

  const targetPath = LANG_PATHS[targetLang];
  if (window.location.pathname !== targetPath) {
    const isHome = window.location.pathname === "/" || SUPPORTED_LANGS.some(
      (l) => l !== "en" && (window.location.pathname === `/${l}` || window.location.pathname === `/${l}/`)
    );
    if (isHome) {
      window.location.assign(targetPath);
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const initialLang = getInitialLanguage();
  applyTranslations(initialLang);

  const select = document.getElementById("language-select");
  if (select) {
    select.addEventListener("change", (e) => handleLanguageChange(e.target.value));
  }

  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  initCookieConsent(initialLang);
});

const COOKIE_TEXTS = {
  en: {
    eyebrow: "PRIVACY & COOKIES",
    text: "We use essential storage for language preferences and security, and may use partner analytics or affiliate cookies to improve your experience. Read our ",
    link: "Privacy Policy",
    essential: "Essential only",
    accept: "Accept all"
  },
  pt: {
    eyebrow: "PRIVACIDADE E COOKIES",
    text: "Utilizamos armazenamento essencial para idioma e segurança, e podemos usar cookies de parceiros e afiliados para melhorar sua experiência. Leia nossa ",
    link: "Política de Privacidade",
    essential: "Apenas essenciais",
    accept: "Aceitar todos"
  },
  es: {
    eyebrow: "PRIVACIDAD Y COOKIES",
    text: "Utilizamos almacenamiento esencial para idioma y seguridad, y podemos emplear cookies de socios y afiliados para mejorar tu experiencia. Consulta nuestra ",
    link: "Política de Privacidad",
    essential: "Solo esenciales",
    accept: "Aceptar todas"
  },
  fr: {
    eyebrow: "CONFIDENTIALITÉ & COOKIES",
    text: "Nous utilisons un stockage essentiel pour la langue et la sécurité, ainsi que d'éventuels cookies partenaires et d'affiliation pour améliorer votre expérience. Consultez notre ",
    link: "Politique de Confidentialité",
    essential: "Essentiels uniquement",
    accept: "Tout accepter"
  },
  de: {
    eyebrow: "DATENSCHUTZ & COOKIES",
    text: "Wir verwenden essenziellen Speicher für Sprache und Sicherheit sowie ggf. Partner- und Affiliate-Cookies zur Verbesserung Ihres Erlebnisses. Lesen Sie unsere ",
    link: "Datenschutzerklärung",
    essential: "Nur essenzielle",
    accept: "Alle akzeptieren"
  },
  it: {
    eyebrow: "PRIVACY E COOKIE",
    text: "Utilizziamo archiviazione essenziale per lingua e sicurezza e potremmo usare cookie di partner e affiliazione per migliorare la tua esperienza. Leggi la nostra ",
    link: "Informativa sulla Privacy",
    essential: "Solo essenziali",
    accept: "Accetta tutti"
  }
};

function getCookieConsent() {
  try {
    const raw = localStorage.getItem("emer-cookie-consent");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function saveCookieConsent(level) {
  const payload = {
    level: level, // "all" or "essential"
    timestamp: new Date().toISOString()
  };
  try {
    localStorage.setItem("emer-cookie-consent", JSON.stringify(payload));
  } catch (e) {}
  window.dispatchEvent(new CustomEvent("emer:consent", { detail: payload }));
  const banner = document.getElementById("emer-cookie-banner");
  if (banner) banner.setAttribute("hidden", "");
}

function renderCookieBanner(lang) {
  const activeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  const copy = COOKIE_TEXTS[activeLang];
  const prefix = activeLang === "en" ? "" : `/${activeLang}`;
  const privacyHref = `${prefix}/privacy-policy/`;

  let banner = document.getElementById("emer-cookie-banner");
  if (!banner) {
    banner = document.createElement("aside");
    banner.id = "emer-cookie-banner";
    banner.className = "cookie-banner";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", copy.eyebrow);
    document.body.appendChild(banner);
  }

  banner.innerHTML = `
    <div class="cookie-copy">
      <span class="cookie-eyebrow">${copy.eyebrow}</span>
      <p>${copy.text}<a href="${privacyHref}">${copy.link}</a>.</p>
    </div>
    <div class="cookie-actions">
      <button type="button" class="cookie-btn cookie-btn-essential" id="cookie-essential-btn">${copy.essential}</button>
      <button type="button" class="cookie-btn cookie-btn-accept" id="cookie-accept-btn">${copy.accept}</button>
    </div>
  `;

  document.getElementById("cookie-essential-btn").addEventListener("click", () => saveCookieConsent("essential"));
  document.getElementById("cookie-accept-btn").addEventListener("click", () => saveCookieConsent("all"));
}

function initCookieConsent(lang) {
  const existing = getCookieConsent();
  if (!existing) {
    renderCookieBanner(lang);
  }
}
